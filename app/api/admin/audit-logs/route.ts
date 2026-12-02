import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, 'audit.read')
  if (!guard.authorized) return guard.response

  try {
    const { searchParams } = new URL(req.url)
    const entity = searchParams.get('entity')?.trim() || ''
    const where: Record<string, unknown> = {}
    if (entity && entity !== 'ALL') where.entity = entity

    const logs = await prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 150,
      include: {
        user: { select: { id: true, name: true, email: true, role: true } },
      },
    })

    return NextResponse.json({ success: true, count: logs.length, data: logs })
  } catch (err) {
    console.error('Audit Logs Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load audit logs.' }, { status: 500 })
  }
}
