import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi, revokeAllUserSessions } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { updateUserSchema } from '@/lib/validators'

export async function PATCH(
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

    const body = await req.json().catch(() => null)
    const parsed = updateUserSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid user update payload.' },
        { status: 400 }
      )
    }

    const input = parsed.data
    const nextIsActive = input.isActive ?? target.isActive
    const nextRole = input.role ?? target.role

    // Prevent a Super Admin from locking themselves out or removing their own Super Admin privileges
    if (target.id === guard.user.userId && input.isActive === false) {
      return NextResponse.json(
        { error: 'You cannot deactivate your own active Super Admin session.' },
        { status: 400 }
      )
    }
    if (target.id === guard.user.userId && input.role && input.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'You cannot demote your own active Super Admin role.' },
        { status: 400 }
      )
    }

    // Prevent leaving zero active SUPER_ADMIN accounts
    const removingSuperStatus =
      target.role === 'SUPER_ADMIN' &&
      target.isActive &&
      (nextIsActive === false || nextRole !== 'SUPER_ADMIN')

    if (removingSuperStatus) {
      const otherActiveSupers = await prisma.adminUser.count({
        where: {
          id: { not: target.id },
          role: 'SUPER_ADMIN',
          isActive: true,
        },
      })
      if (otherActiveSupers === 0) {
        return NextResponse.json(
          { error: 'Cannot deactivate or demote the last active Super Admin account.' },
          { status: 400 }
        )
      }
    }

    // Do not allow activating an account that has never set its own password via setup or invite
    if (input.isActive === true && !target.activatedAt && target.invitedAt) {
      return NextResponse.json(
        { error: 'Staff member must complete their own password setup via their activation invitation first.' },
        { status: 400 }
      )
    }

    let roleId = target.roleId
    if (input.role) {
      const rDef = await prisma.role.findUnique({ where: { name: input.role } })
      roleId = rDef?.id || null
    }

    const shouldRevokeSessions =
      input.isActive === false || (input.role !== undefined && input.role !== target.role)
    const ip = extractClientIp(req)

    const updated = await prisma.$transaction(async (tx) => {
      const rec = await tx.adminUser.update({
        where: { id: target.id },
        data: {
          name: input.name ?? target.name,
          role: nextRole,
          roleId,
          isActive: nextIsActive,
          failedLoginAttempts: input.unlockAccount || input.isActive === true ? 0 : target.failedLoginAttempts,
          lockedUntil: input.unlockAccount || input.isActive === true ? null : target.lockedUntil,
        },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          lastLoginAt: true,
          updatedAt: true,
        },
      })

      if (shouldRevokeSessions) {
        await revokeAllUserSessions(target.id, tx)
      }

      const actionName =
        input.isActive === false
          ? 'DEACTIVATE_STAFF_USER'
          : input.isActive === true && !target.isActive
            ? 'ACTIVATE_STAFF_USER'
            : 'UPDATE_STAFF_USER'

      await tx.auditLog.create({
        data: {
          action: actionName,
          entity: 'AdminUser',
          entityId: target.id,
          performedBy: guard.user.userId,
          details: `role=${rec.role}; isActive=${rec.isActive}; sessionsRevoked=${shouldRevokeSessions}`,
          ipAddress: ip,
        },
      })

      return rec
    })

    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('Update User Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update staff account.' }, { status: 500 })
  }
}
