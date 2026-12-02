import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { generateSecureToken, hashOneTimeToken } from '@/lib/crypto'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { dispatchStaffInviteEmail } from '@/lib/email'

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
    if (target.activatedAt) {
      return NextResponse.json(
        { error: 'This staff account is already activated; use Password Reset instead.' },
        { status: 400 }
      )
    }

    const rawInviteToken = generateSecureToken(32)
    const tokenHash = hashOneTimeToken(rawInviteToken)
    const now = new Date()
    const expiresAt = new Date(now.getTime() + 48 * 60 * 60 * 1000)
    const ip = extractClientIp(req)

    await prisma.$transaction(async (tx) => {
      await tx.userInvitation.updateMany({
        where: { userId: target.id, acceptedAt: null, revokedAt: null },
        data: { revokedAt: now },
      })
      await tx.userInvitation.create({
        data: {
          userId: target.id,
          email: target.email,
          role: target.role,
          tokenHash,
          expiresAt,
          invitedById: guard.user.userId,
        },
      })
      await tx.adminUser.update({
        where: { id: target.id },
        data: { invitedAt: now },
      })
      await tx.auditLog.create({
        data: {
          action: 'STAFF_INVITE_RESENT',
          entity: 'AdminUser',
          entityId: target.id,
          performedBy: guard.user.userId,
          details: `Re-issued 48h invitation token for ${target.email}`,
          ipAddress: ip,
        },
      })
    })

    const emailResult = await dispatchStaffInviteEmail({
      recipientName: target.name,
      recipientEmail: target.email,
      role: target.role,
      inviteToken: rawInviteToken,
      expiresAt,
    }).catch(() => ({ status: 'FAILED' as const }))

    const emailDelivered = emailResult.status === 'SENT'

    return NextResponse.json({
      success: true,
      emailDelivered,
      emailStatus: emailResult.status,
      expiresAt: expiresAt.toISOString(),
      ...(emailDelivered
        ? {}
        : { fallbackActivationPath: `/admin/accept-invite?token=${rawInviteToken}` }),
    })
  } catch (err) {
    console.error('Resend Invite Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to regenerate staff invitation.' }, { status: 500 })
  }
}
