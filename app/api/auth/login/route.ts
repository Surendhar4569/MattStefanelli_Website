import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  ADMIN_COOKIE_NAME,
  buildSessionCookieOptions,
  createSessionAndToken,
  verifyPassword,
} from '@/lib/auth'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, requireJsonContentType, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { loginSchema } from '@/lib/validators'

const MAX_FAILED_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60 * 1000
const GENERIC_LOGIN_ERROR = 'Invalid credentials or inactive Super Admin account.'

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOriginRequest(req)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
    }
    if (!requireJsonContentType(req)) {
      return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 })
    }

    const ip = extractClientIp(req)
    const ipLimit = checkRateLimit(`login:ip:${ip}`, 15, 15 * 60 * 1000)
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please wait before trying again.' },
        { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
      )
    }

    const body = await req.json().catch(() => null)
    const parsed = loginSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid email or password format.' }, { status: 400 })
    }

    const { email, password } = parsed.data
    const emailLimit = checkRateLimit(`login:email:${email}`, 8, 15 * 60 * 1000)
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: 'Login temporarily throttled due to repeated attempts.' },
        { status: 429, headers: { 'Retry-After': String(emailLimit.retryAfterSeconds) } }
      )
    }

    const user = await prisma.adminUser.findUnique({ where: { email } })
    if (!user) {
      await writeAuditLog({
        action: 'LOGIN_FAILED',
        entity: 'AdminUser',
        entityId: email,
        details: 'Unknown email login attempt',
        ipAddress: ip,
      })
      return NextResponse.json({ error: GENERIC_LOGIN_ERROR }, { status: 401 })
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      return NextResponse.json(
        { error: 'Account temporarily locked due to repeated failed attempts. Try again later.' },
        { status: 429 }
      )
    }

    const validPassword = await verifyPassword(password, user.passwordHash)
    if (!validPassword) {
      const nextAttempts = user.failedLoginAttempts + 1
      const lockAccount = nextAttempts >= MAX_FAILED_ATTEMPTS
      await prisma.adminUser.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: nextAttempts,
          lockedUntil: lockAccount ? new Date(Date.now() + LOCKOUT_MS) : null,
        },
      })
      await writeAuditLog({
        action: lockAccount ? 'LOGIN_LOCKED' : 'LOGIN_FAILED',
        entity: 'AdminUser',
        entityId: user.id,
        performedBy: user.id,
        details: `Failed attempt #${nextAttempts}`,
        ipAddress: ip,
      })
      return NextResponse.json({ error: GENERIC_LOGIN_ERROR }, { status: 401 })
    }

    if (!user.isActive || user.role !== 'SUPER_ADMIN') {
      await writeAuditLog({
        action: 'LOGIN_BLOCKED_INACTIVE',
        entity: 'AdminUser',
        entityId: user.id,
        performedBy: user.id,
        details: 'Attempted login on inactive or non-Super-Admin account',
        ipAddress: ip,
      })
      return NextResponse.json({ error: GENERIC_LOGIN_ERROR }, { status: 401 })
    }

    const updatedUser = await prisma.adminUser.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        tokenVersion: true,
      },
    })

    const { token } = await createSessionAndToken({
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        role: 'SUPER_ADMIN',
        tokenVersion: updatedUser.tokenVersion,
      },
      ipAddress: ip,
      userAgent: req.headers.get('user-agent'),
    })

    await writeAuditLog({
      action: 'LOGIN_SUCCESS',
      entity: 'AdminUser',
      entityId: updatedUser.id,
      performedBy: updatedUser.id,
      details: 'Super Admin signed in',
      ipAddress: ip,
    })

    const res = NextResponse.json({
      success: true,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        role: 'SUPER_ADMIN',
      },
    })
    res.cookies.set(ADMIN_COOKIE_NAME, token, buildSessionCookieOptions(req))
    return res
  } catch (err) {
    console.error('Auth Login Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Authentication service unavailable.' }, { status: 500 })
  }
}
