import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { generateSecureToken, hashOneTimeToken } from '@/lib/crypto'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { dispatchPasswordResetEmail } from '@/lib/email'

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'users.manage')
  if (!guard.authorized) return guard.response

  try {
    const target = await prisma.adminUser.findUnique({ where: { id: params.id } })
    if (!target) {
      return NextResponse.json({ error: 'Staff account not found.' }, { status: 404 })
    }
    if (!target.isActive) {
      return NextResponse.json(
        { error: 'Cannot issue a standard password reset for an inactive or unactivated account.' },
        { status: 400 }
      )
    }

    const rawToken = generateSecureToken(32)
    const tokenHash = hashOneTimeToken(rawToken)
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hour
    const ip = extractClientIp(req)

    await prisma.$transaction(async (tx) => {
      await tx.passwordResetToken.updateMany({
        where: { userId: target.id, usedAt: null, revokedAt: null },
        data: { revokedAt: new Date() },
      })
      await tx.passwordResetToken.create({
        data: {
          userId: target.id,
          tokenHash,
          isRecovery: false,
          expiresAt,
          requestedIp: ip,
        },
      })
      await tx.auditLog.create({
        data: {
          action: 'ADMIN_ISSUED_PASSWORD_RESET',
          entity: 'AdminUser',
          entityId: target.id,
          performedBy: guard.user.userId,
          details: `Super Admin generated single-use password reset link for ${target.email}`,
          ipAddress: ip,
        },
      })
    })

    const emailResult = await dispatchPasswordResetEmail({
      recipientName: target.name,
      recipientEmail: target.email,
      resetToken: rawToken,
      expiresAt,
      isRecovery: false,
    }).catch(() => ({ status: 'FAILED' as const }))

    const emailDelivered = emailResult.status === 'SENT'

    return NextResponse.json({
      success: true,
      emailDelivered,
      emailStatus: emailResult.status,
      expiresAt: expiresAt.toISOString(),
      ...(emailDelivered
        ? {}
        : { fallbackResetPath: `/admin/reset-password?token=${rawToken}` }),
    })
  } catch (err) {
    console.error('Admin Reset Link Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to initiate password reset.' }, { status: 500 })
  }
}
