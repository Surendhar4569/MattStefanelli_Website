import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE_NAME } from './lib/constants'

async function verifyEdgeJwt(token: string, secret: string): Promise<boolean> {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    const [headerB64, payloadB64, sigB64] = parts

    const enc = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    )

    const normalizeB64 = (str: string) => {
      const pad = '='.repeat((4 - (str.length % 4)) % 4)
      return str.replace(/-/g, '+').replace(/_/g, '/') + pad
    }

    const sigBytes = Uint8Array.from(atob(normalizeB64(sigB64)), (c) => c.charCodeAt(0))
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      enc.encode(`${headerB64}.${payloadB64}`)
    )
    if (!valid) return false

    const payloadJson = atob(normalizeB64(payloadB64))
    const payload = JSON.parse(payloadJson) as {
      exp?: number
      userId?: string
      role?: string
      sessionId?: string
    }
    if (!payload.userId || !payload.role || !payload.sessionId) return false
    if (payload.exp && Date.now() >= payload.exp * 1000) return false
    return true
  } catch {
    return false
  }
}

const PUBLIC_ADMIN_AUTH_PATHS = new Set([
  '/admin/login',
  '/admin/setup',
  '/admin/accept-invite',
  '/admin/forgot-password',
  '/admin/reset-password',
])

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (pathname.startsWith('/admin') && !PUBLIC_ADMIN_AUTH_PATHS.has(pathname)) {
    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value
    const secret = process.env.JWT_SECRET?.trim()

    if (!token || !secret) {
      const loginUrl = new URL('/admin/login', req.url)
      loginUrl.searchParams.set('next', pathname)
      return NextResponse.redirect(loginUrl)
    }

    const ok = await verifyEdgeJwt(token, secret)
    if (!ok) {
      const loginUrl = new URL('/admin/login', req.url)
      loginUrl.searchParams.set('next', pathname)
      const res = NextResponse.redirect(loginUrl)
      res.cookies.delete(ADMIN_COOKIE_NAME)
      return res
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
