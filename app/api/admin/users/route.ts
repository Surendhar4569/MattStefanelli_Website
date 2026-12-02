import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, requireAdminApi } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { createUserSchema } from '@/lib/validators'

export async function GET(req: NextRequest) {
  const mode = new URL(req.url).searchParams.get('mode')

  // Allow coordinators/doctors holding enquiry assignment/read access to fetch active staff names ONLY for assignment selectors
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
        { error: parsed.error.issues[0]?.message || 'Invalid user payload.' },
        { status: 400 }
      )
    }

    const { name, email, password, role, isActive } = parsed.data
    const existing = await prisma.adminUser.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json(
        { error: 'An admin account with this email already exists.' },
        { status: 409 }
      )
    }

    const roleDef = await prisma.role.findUnique({ where: { name: role } })
    const passwordHash = await hashPassword(password)

    const created = await prisma.adminUser.create({
      data: {
        name,
        email,
        passwordHash,
        role,
        roleId: roleDef?.id || null,
        isActive,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    })

    await writeAuditLog({
      action: 'CREATE_STAFF_USER',
      entity: 'AdminUser',
      entityId: created.id,
      performedBy: guard.user.userId,
      details: `Created ${role} account (${email})`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, data: created }, { status: 201 })
  } catch (err) {
    console.error('Create User Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to create staff account.' }, { status: 500 })
  }
}
