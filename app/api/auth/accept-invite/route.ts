import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, revokeAllUserSessions } from '@/lib/auth'
import { hashOneTimeToken } from '@/lib/crypto'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { acceptInviteSchema } from '@/lib/validators'
import { dispatchSecurityAccountAlert } from '@/lib/email'

export async function GET(req: NextRequest) {
  const token = new URL(req.url).searchParams.get('token')?.trim()
  if (!token || token.length < 16) {
    return NextResponse.json({ valid: false, error: 'Missing or invalid invitation token.' }, { status: 400 })
  }

  const tokenHash = hashOneTimeToken(token)
  const invite = await prisma.userInvitation.findUnique({
    where: { tokenHash },
    select: {
      email: true,
      role: true,
      expiresAt: true,
      acceptedAt: true,
      revokedAt: true,
      user: { select: { name: true } },
    },
  })

  if (!invite || invite.acceptedAt || invite.revokedAt || invite.expiresAt.getTime() <= Date.now()) {
    return NextResponse.json({ valid: false, error: 'Invitation is invalid or has expired.' }, { status: 400 })
  }

  return NextResponse.json({
    valid: true,
    name: invite.user.name,
    email: invite.email,
    role: invite.role,
    expiresAt: invite.expiresAt,
  })
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const ip = extractClientIp(req)
  const ipLimit = checkRateLimit(`invite:accept:${ip}`, 15, 15 * 60 * 1000)
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many activation attempts. Please wait.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    )
  }

  try {
    const body = await req.json().catch(() => null)
    const parsed = acceptInviteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid invitation submission.' },
        { status: 400 }
      )
    }

    const { token, password } = parsed.data
    const tokenHash = hashOneTimeToken(token)
    const passwordHash = await hashPassword(password)
    const now = new Date()

    const activatedUser = await prisma.$transaction(async (tx) => {
      const invite = await tx.userInvitation.findUnique({
        where: { tokenHash },
        include: { user: { select: { id: true, name: true, email: true, role: true } } },
      })

      if (!invite || invite.acceptedAt || invite.revokedAt || invite.expiresAt.getTime() <= now.getTime()) {
        throw new Error('ERR_INVALID_INVITE')
      }

      const claimed = await tx.userInvitation.updateMany({
        where: {
          id: invite.id,
          acceptedAt: null,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: { acceptedAt: now },
      })
      if (claimed.count !== 1) {
        throw new Error('ERR_INVALID_INVITE')
      }

      // Revoke any other open invites for the same user
      await tx.userInvitation.updateMany({
        where: { userId: invite.userId, id: { not: invite.id }, acceptedAt: null, revokedAt: null },
        data: { revokedAt: now },
      })

      const updated = await tx.adminUser.update({
        where: { id: invite.userId },
        data: {
          passwordHash,
          isActive: true,
          activatedAt: now,
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
        select: { id: true, name: true, email: true, role: true },
      })

      await revokeAllUserSessions(invite.userId, tx)

      await tx.auditLog.create({
        data: {
          action: 'STAFF_INVITE_ACCEPTED',
          entity: 'AdminUser',
          entityId: updated.id,
          performedBy: updated.id,
          details: `Staff user ${updated.email} activated account (${updated.role})`,
          ipAddress: ip,
        },
      })

      return updated
    })

    await dispatchSecurityAccountAlert({
      recipientName: activatedUser.name,
      recipientEmail: activatedUser.email,
      eventType: 'ACCOUNT_ACTIVATED',
      summaryText: `Your staff account (${activatedUser.role}) is now active on the Dr. Matt Stefanelli Clinic CRM Portal.`,
      dedupeId: `${activatedUser.id}:${now.getTime()}`,
    }).catch(() => {})

    return NextResponse.json({
      success: true,
      message: 'Account activated successfully. You may now sign in.',
    })
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'ERR_INVALID_INVITE') {
      return NextResponse.json({ error: 'Invitation link is invalid, expired, or already used.' }, { status: 400 })
    }
    console.error('Accept Invite Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to activate account.' }, { status: 500 })
  }
}
