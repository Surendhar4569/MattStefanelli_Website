import { NextRequest, NextResponse } from 'next/server'
import { requireAdminApi } from '@/lib/auth'
import { ROLE_DEFINITIONS } from '@/lib/rbac'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req)
  if (!guard.authorized) return guard.response

  const permissions = ROLE_DEFINITIONS[guard.user.role]?.permissions || []
  return NextResponse.json({
    success: true,
    user: {
      ...guard.user,
      permissions,
    },
  })
}
