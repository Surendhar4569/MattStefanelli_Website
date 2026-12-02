import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, 'roles.manage')
  if (!guard.authorized) return guard.response

  try {
    const roles = await prisma.role.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { users: true } },
        permissions: {
          include: { permission: true },
        },
      },
    })

    const permissions = await prisma.permission.findMany({
      orderBy: [{ category: 'asc' }, { code: 'asc' }],
    })

    return NextResponse.json({ success: true, roles, permissions })
  } catch (err) {
    console.error('Roles Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load roles.' }, { status: 500 })
  }
}
