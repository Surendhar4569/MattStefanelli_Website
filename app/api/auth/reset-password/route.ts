import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, revokeAllUserSessions } from '@/lib/auth'
import { hashOneTimeToken } from '@/lib/crypto'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, requireJsonContentType, verifySameOriginRequest } from '@/lib/security'
import { resetPasswordSchema } from '@/lib/validators'

export async function GET(req: NextRequest) {
  const token = new URL(req.url).searchParams.get('token')?.trim()
  if (!token || token.length < 16) {
    return NextResponse.json({ valid: false, error: 'Invalid password reset token.' }, { status: 400 })
  }

  const tokenHash = hashOneTimeToken(token)
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    select: {
      expiresAt: true,
      usedAt: true,
      revokedAt: true,
      isRecovery: true,
      user: { select: { isActive: true, email: true, role: true } },
    },
  })

  if (
    !record ||
    record.usedAt ||
    record.revokedAt ||
    record.expiresAt.getTime() <= Date.now()
  ) {
    return NextResponse.json({ valid: false, error: 'Reset link is invalid or has expired.' }, { status: 400 })
  }

  if (!record.user.isActive || record.user.role !== 'SUPER_ADMIN') {
    return NextResponse.json(
      { valid: false, error: 'Password reset is strictly restricted to an active Super Admin account.' },
      { status: 403 }
    )
  }

  return NextResponse.json({
    valid: true,
    isRecovery: record.isRecovery,
    emailHint: record.user.email,
  })
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }
  if (!requireJsonContentType(req)) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 })
  }

  const ip = extractClientIp(req)
  const ipLimit = checkRateLimit(`pwreset:submit:${ip}`, 15, 15 * 60 * 1000)
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many reset attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    )
  }

  try {
    const body = await req.json().catch(() => null)
    const parsed = resetPasswordSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid password reset request.' },
        { status: 400 }
      )
    }

    const { token, password } = parsed.data
    const tokenHash = hashOneTimeToken(token)
    const passwordHash = await hashPassword(password)
    const now = new Date()

    const updatedUser = await prisma.$transaction(async (tx) => {
      const record = await tx.passwordResetToken.findUnique({
        where: { tokenHash },
        include: { user: { select: { id: true, name: true, email: true, isActive: true, role: true } } },
      })

      if (
        !record ||
        record.usedAt ||
        record.revokedAt ||
        record.expiresAt.getTime() <= now.getTime()
      ) {
        throw new Error('ERR_INVALID_RESET')
      }

      if (record.user.role !== 'SUPER_ADMIN') {
        throw new Error('ERR_ROLE_FORBIDDEN')
      }

      if (!record.user.isActive) {
        throw new Error('ERR_INACTIVE_ACCOUNT')
      }

      const claimed = await tx.passwordResetToken.updateMany({
        where: {
          id: record.id,
          usedAt: null,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: { usedAt: now },
      })
      if (claimed.count !== 1) {
        throw new Error('ERR_INVALID_RESET')
      }

      // Revoke all other unused reset tokens for user
      await tx.passwordResetToken.updateMany({
        where: { userId: record.userId, id: { not: record.id }, usedAt: null, revokedAt: null },
        data: { revokedAt: now },
      })

      await tx.adminUser.update({
        where: { id: record.userId },
        data: {
          passwordHash,
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
      })

      await revokeAllUserSessions(record.userId, tx)

      await tx.auditLog.create({
        data: {
          action: record.isRecovery ? 'SUPER_ADMIN_RECOVERY_COMPLETED' : 'PASSWORD_RESET_COMPLETED',
          entity: 'AdminUser',
          entityId: record.userId,
          performedBy: record.userId,
          details: `Password updated and active sessions revoked for ${record.user.email}`,
          ipAddress: ip,
        },
      })

      return { ...record.user, isRecovery: record.isRecovery }
    })

    return NextResponse.json({
      success: true,
      message: 'Password updated cleanly. All previous sessions have been revoked.',
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : ''
    if (msg === 'ERR_INVALID_RESET') {
      return NextResponse.json({ error: 'Password reset token is invalid, expired, or already used.' }, { status: 400 })
    }
    if (msg === 'ERR_ROLE_FORBIDDEN') {
      return NextResponse.json(
        { error: 'Password reset is restricted strictly to the active Super Admin account.' },
        { status: 403 }
      )
    }
    if (msg === 'ERR_INACTIVE_ACCOUNT') {
      return NextResponse.json({ error: 'Cannot reset password for a deactivated account.' }, { status: 403 })
    }
    console.error('Reset Password Error:', msg || 'unknown')
    return NextResponse.json({ error: 'Unable to complete password reset.' }, { status: 500 })
  }
}
