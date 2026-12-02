import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, requireAdminApi } from '@/lib/auth'
import { generateSecureToken, hashOneTimeToken } from '@/lib/crypto'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { createUserSchema } from '@/lib/validators'
import { dispatchStaffInviteEmail } from '@/lib/email'

export async function GET(req: NextRequest) {
  const mode = new URL(req.url).searchParams.get('mode')

  // Allow active staff with dashboard access to list assignee names/roles only
  if (mode === 'assignees') {
    const guard = await requireAdminApi(req, 'dashboard.view')
    if (!guard.authorized) return guard.response

    const staff = await prisma.adminUser.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
      select: { id: true, name: true, role: true },
    })
    return NextResponse.json({ success: true, data: staff })
  }

  // Full staff listing & management strictly restricted to SUPER_ADMIN
  const guard = await requireAdminApi(req, 'users.manage')
  if (!guard.authorized) return guard.response

  try {
    const users = await prisma.adminUser.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        invitedAt: true,
        activatedAt: true,
        lastLoginAt: true,
        failedLoginAttempts: true,
        lockedUntil: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            assignedEnquiries: true,
            assignedContacts: true,
            auditLogs: true,
          },
        },
        invitations: {
          where: { acceptedAt: null, revokedAt: null },
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: { id: true, expiresAt: true, createdAt: true },
        },
      },
    })

    return NextResponse.json({ success: true, count: users.length, data: users })
  } catch (err) {
    console.error('List Users Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load staff accounts.' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'users.manage')
  if (!guard.authorized) return guard.response

  try {
    const body = await req.json().catch(() => null)
    const parsed = createUserSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid staff user payload.' },
        { status: 400 }
      )
    }

    const { name, email, role } = parsed.data
    const existing = await prisma.adminUser.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json(
        { error: 'An admin or staff account with this email address already exists.' },
        { status: 409 }
      )
    }

    const roleDef = await prisma.role.findUnique({ where: { name: role } })
    // Generate an unguessable lock password hash until staff member activates via invite token
    const lockedSentinelHash = await hashPassword(generateSecureToken(32))
    const rawInviteToken = generateSecureToken(32)
    const inviteTokenHash = hashOneTimeToken(rawInviteToken)
    const now = new Date()
    const expiresAt = new Date(now.getTime() + 48 * 60 * 60 * 1000) // 48 hours
    const ip = extractClientIp(req)

    const created = await prisma.$transaction(async (tx) => {
      const user = await tx.adminUser.create({
        data: {
          name,
          email,
          passwordHash: lockedSentinelHash,
          role,
          roleId: roleDef?.id || null,
          isActive: false, // Becomes active strictly after staff accepts invitation and sets password
          invitedAt: now,
        },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          invitedAt: true,
          createdAt: true,
        },
      })

      await tx.userInvitation.create({
        data: {
          userId: user.id,
          email: user.email,
          role: user.role,
          tokenHash: inviteTokenHash,
          expiresAt,
          invitedById: guard.user.userId,
        },
      })

      await tx.auditLog.create({
        data: {
          action: 'STAFF_USER_INVITED',
          entity: 'AdminUser',
          entityId: user.id,
          performedBy: guard.user.userId,
          details: `Provisioned pending ${role} invitation for ${user.email} (expires ${expiresAt.toISOString()})`,
          ipAddress: ip,
        },
      })

      return user
    })

    const emailResult = await dispatchStaffInviteEmail({
      recipientName: created.name,
      recipientEmail: created.email,
      role: created.role,
      inviteToken: rawInviteToken,
      expiresAt,
    }).catch(() => ({ status: 'FAILED' as const }))

    const emailDelivered = emailResult.status === 'SENT'

    return NextResponse.json(
      {
        success: true,
        data: created,
        emailDelivered,
        emailStatus: emailResult.status,
        invitationExpiresAt: expiresAt.toISOString(),
        // Provide controlled single-use activation path ONLY to the authenticated Super Admin if email provider is unconfigured/failed
        ...(emailDelivered
          ? {}
          : { fallbackActivationPath: `/admin/accept-invite?token=${rawInviteToken}` }),
      },
      { status: 201 }
    )
  } catch (err) {
    console.error('Create User Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to provision staff invitation.' }, { status: 500 })
  }
}
