import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, revokeAllUserSessions } from '@/lib/auth'
import { hashOneTimeToken } from '@/lib/crypto'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { resetPasswordSchema } from '@/lib/validators'
import { dispatchSecurityAccountAlert } from '@/lib/email'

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
      user: { select: { isActive: true, email: true } },
    },
  })

  if (
    !record ||
    record.usedAt ||
    record.revokedAt ||
    record.expiresAt.getTime() <= Date.now() ||
    (!record.user.isActive && !record.isRecovery)
  ) {
    return NextResponse.json({ valid: false, error: 'Reset link is invalid or has expired.' }, { status: 400 })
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
        include: { user: { select: { id: true, name: true, email: true, isActive: true } } },
      })

      if (
        !record ||
        record.usedAt ||
        record.revokedAt ||
        record.expiresAt.getTime() <= now.getTime()
      ) {
        throw new Error('ERR_INVALID_RESET')
      }

      if (!record.user.isActive && !record.isRecovery) {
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
          isActive: true,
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

    await dispatchSecurityAccountAlert({
      recipientName: updatedUser.name,
      recipientEmail: updatedUser.email,
      eventType: updatedUser.isRecovery ? 'RECOVERY_COMPLETED' : 'PASSWORD_CHANGED',
      summaryText: updatedUser.isRecovery
        ? 'Your Super Admin recovery password reset has been completed and all earlier sessions were signed out.'
        : 'Your Clinic CRM Portal password was changed and all previous active sessions were revoked.',
      dedupeId: `${updatedUser.id}:${now.getTime()}`,
    }).catch(() => {})

    return NextResponse.json({
      success: true,
      message: 'Password updated cleanly. All previous sessions have been revoked.',
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : ''
    if (msg === 'ERR_INVALID_RESET') {
      return NextResponse.json({ error: 'Password reset token is invalid, expired, or already used.' }, { status: 400 })
    }
    if (msg === 'ERR_INACTIVE_ACCOUNT') {
      return NextResponse.json({ error: 'Cannot reset password for a deactivated staff account.' }, { status: 403 })
    }
    console.error('Reset Password Error:', msg || 'unknown')
    return NextResponse.json({ error: 'Unable to complete password reset.' }, { status: 500 })
  }
}
