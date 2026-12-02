import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ADMIN_COOKIE_NAME, buildSessionCookieOptions, createToken, verifyPassword } from '@/lib/auth'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { loginSchema } from '@/lib/validators'
import { normalizeRole } from '@/lib/rbac'

const MAX_FAILED_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60 * 1000

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOriginRequest(req)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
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
        details: 'Unknown staff email login attempt',
        ipAddress: ip,
      })
      return NextResponse.json({ error: 'Invalid medical portal credentials.' }, { status: 401 })
    }

    if (!user.isActive) {
      await writeAuditLog({
        action: 'LOGIN_BLOCKED_INACTIVE',
        entity: 'AdminUser',
        entityId: user.id,
        performedBy: user.id,
        details: 'Attempted login on deactivated staff account',
        ipAddress: ip,
      })
      return NextResponse.json({ error: 'This staff account is deactivated.' }, { status: 403 })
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
      return NextResponse.json({ error: 'Invalid medical portal credentials.' }, { status: 401 })
    }

    const role = normalizeRole(user.role)
    if (!role) {
      return NextResponse.json({ error: 'Staff account role configuration is invalid.' }, { status: 403 })
    }

    await prisma.adminUser.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
      },
    })

    const token = createToken({
      userId: user.id,
      email: user.email,
      role,
      name: user.name,
    })

    await writeAuditLog({
      action: 'LOGIN_SUCCESS',
      entity: 'AdminUser',
      entityId: user.id,
      performedBy: user.id,
      details: `Signed in with role ${role}`,
      ipAddress: ip,
    })

    const res = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role,
      },
    })
    res.cookies.set(ADMIN_COOKIE_NAME, token, buildSessionCookieOptions())
    return res
  } catch (err) {
    console.error('Auth Login Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Authentication service unavailable.' }, { status: 500 })
  }
}
