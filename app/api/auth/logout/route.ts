import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE_NAME, isSecureCookieContext, revokeSessionById, verifyToken } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value
  const decoded = token ? verifyToken(token) : null

  if (decoded) {
    await revokeSessionById(decoded.sessionId)
    await writeAuditLog({
      action: 'LOGOUT',
      entity: 'AdminUser',
      entityId: decoded.userId,
      performedBy: decoded.userId,
      details: `Staff user logged out (session ${decoded.sessionId})`,
      ipAddress: extractClientIp(req),
    })
  }

  const res = NextResponse.json({ success: true, message: 'Logged out successfully.' })
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecureCookieContext(req),
    path: '/',
    maxAge: 0,
  })
  return res
}
