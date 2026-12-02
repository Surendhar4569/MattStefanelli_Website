import { NextRequest, NextResponse } from 'next/server'
import { requireAdminApi } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req)
  if (!guard.authorized) return guard.response

  return NextResponse.json({
    success: true,
    user: guard.user,
  })
}
