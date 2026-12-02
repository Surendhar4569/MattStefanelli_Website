import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, requireAdminApi } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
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

    // Prevent a Super Admin from locking themselves out cleanly
    if (target.id === guard.user.userId && input.isActive === false) {
      return NextResponse.json(
        { error: 'You cannot deactivate your own active Super Admin session.' },
        { status: 400 }
      )
    }

    let roleId = target.roleId
    if (input.role) {
      const rDef = await prisma.role.findUnique({ where: { name: input.role } })
      roleId = rDef?.id || null
    }

    const nextPasswordHash = input.newPassword
      ? await hashPassword(input.newPassword)
      : target.passwordHash

    const updated = await prisma.adminUser.update({
      where: { id: target.id },
      data: {
        name: input.name ?? target.name,
        role: input.role ?? target.role,
        roleId,
        isActive: input.isActive ?? target.isActive,
        passwordHash: nextPasswordHash,
        failedLoginAttempts: input.newPassword ? 0 : target.failedLoginAttempts,
        lockedUntil: input.newPassword || input.isActive ? null : target.lockedUntil,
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

    await writeAuditLog({
      action: input.newPassword ? 'RESET_STAFF_PASSWORD' : 'UPDATE_STAFF_USER',
      entity: 'AdminUser',
      entityId: target.id,
      performedBy: guard.user.userId,
      details: `role=${updated.role}; isActive=${updated.isActive}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('Update User Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update staff account.' }, { status: 500 })
  }
}
