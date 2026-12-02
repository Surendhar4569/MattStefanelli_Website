import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { Prisma } from '@prisma/client'
import { prisma } from './prisma'
import { ADMIN_COOKIE_NAME, SESSION_TTL_SECONDS } from './constants'

export { ADMIN_COOKIE_NAME }

export interface AdminSession {
  userId: string
  email: string
  role: 'SUPER_ADMIN'
  name: string
  sessionId: string
  tokenVersion: number
  iat?: number
  exp?: number
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim()
  if (!secret || secret.length < 16) {
    throw new Error('JWT_SECRET environment variable must be configured (minimum 16 characters).')
  }
  return secret
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function createToken(payload: Omit<AdminSession, 'iat' | 'exp'>): string {
  return jwt.sign(payload, getJwtSecret(), {
    algorithm: 'HS256',
    expiresIn: SESSION_TTL_SECONDS,
  })
}

export function verifyToken(token: string): AdminSession | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] }) as AdminSession
    if (
      decoded.role !== 'SUPER_ADMIN' ||
      !decoded.userId ||
      !decoded.email ||
      !decoded.sessionId ||
      typeof decoded.tokenVersion !== 'number'
    ) {
      return null
    }
    return decoded
  } catch {
    return null
  }
}

export async function createSessionAndToken(params: {
  user: {
    id: string
    email: string
    name: string
    role: 'SUPER_ADMIN'
    tokenVersion: number
  }
  ipAddress?: string | null
  userAgent?: string | null
}): Promise<{ token: string; sessionId: string; expiresAt: Date }> {
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000)
  const session = await prisma.userSession.create({
    data: {
      userId: params.user.id,
      expiresAt,
      ipAddress: params.ipAddress || null,
      userAgent: params.userAgent ? params.userAgent.slice(0, 250) : null,
    },
  })

  const token = createToken({
    userId: params.user.id,
    email: params.user.email,
    role: 'SUPER_ADMIN',
    name: params.user.name,
    sessionId: session.id,
    tokenVersion: params.user.tokenVersion,
  })

  return { token, sessionId: session.id, expiresAt }
}

export async function revokeSessionById(sessionId: string): Promise<void> {
  await prisma.userSession
    .updateMany({
      where: { id: sessionId, revokedAt: null },
      data: { revokedAt: new Date() },
    })
    .catch(() => {})
}

export async function revokeAllUserSessions(
  userId: string,
  tx: Prisma.TransactionClient | typeof prisma = prisma
): Promise<void> {
  const now = new Date()
  await tx.adminUser.update({
    where: { id: userId },
    data: { tokenVersion: { increment: 1 } },
  })
  await tx.userSession.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: now },
  })
}

/**
 * Determines whether the session cookie requires the `Secure` attribute.
 *
 * Production policy:
 * - When `NODE_ENV === 'production'`, `Secure: true` is ALWAYS enforced regardless of headers
 *   or `NEXT_PUBLIC_SITE_URL`. Production deployments MUST terminate TLS (HTTPS) directly or
 *   behind a reverse proxy forwarding `X-Forwarded-Proto: https` to the browser over HTTPS.
 * - In local HTTP development (`NODE_ENV !== 'production'`), `Secure` is enabled only when
 *   accessed over HTTPS, `X-Forwarded-Proto: https`, or an `https://` `NEXT_PUBLIC_SITE_URL`.
 */
export function isSecureCookieContext(req?: NextRequest): boolean {
  if (process.env.NODE_ENV === 'production') {
    return true
  }
  if (req) {
    if (req.nextUrl.protocol === 'https:') return true
    if (req.headers.get('x-forwarded-proto')?.toLowerCase().includes('https')) return true
  }
  return (process.env.NEXT_PUBLIC_SITE_URL || '').trim().toLowerCase().startsWith('https://')
}

export function buildSessionCookieOptions(req?: NextRequest) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isSecureCookieContext(req),
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  }
}

export type AuthGuardResult =
  | { authorized: true; user: AdminSession }
  | { authorized: false; response: NextResponse }

async function validateLiveSession(decoded: AdminSession): Promise<AdminSession | null> {
  const [dbUser, dbSession] = await Promise.all([
    prisma.adminUser.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, role: true, isActive: true, tokenVersion: true },
    }),
    prisma.userSession.findUnique({
      where: { id: decoded.sessionId },
      select: { id: true, userId: true, revokedAt: true, expiresAt: true },
    }),
  ])

  if (!dbUser || !dbUser.isActive || dbUser.role !== 'SUPER_ADMIN') return null
  if (dbUser.tokenVersion !== decoded.tokenVersion) return null
  if (!dbSession || dbSession.userId !== dbUser.id || dbSession.revokedAt !== null) return null
  if (dbSession.expiresAt.getTime() <= Date.now()) return null

  return {
    userId: dbUser.id,
    email: dbUser.email,
    name: dbUser.name,
    role: 'SUPER_ADMIN',
    sessionId: dbSession.id,
    tokenVersion: dbUser.tokenVersion,
  }
}

export async function requireAdminApi(req: NextRequest): Promise<AuthGuardResult> {
  try {
    let token = req.cookies.get(ADMIN_COOKIE_NAME)?.value
    if (!token) {
      const authHeader = req.headers.get('authorization')
      if (authHeader?.startsWith('Bearer ')) {
        token = authHeader.slice(7).trim()
      }
    }

    if (!token) {
      return {
        authorized: false,
        response: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
      }
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return {
        authorized: false,
        response: NextResponse.json({ error: 'Invalid or expired session.' }, { status: 401 }),
      }
    }

    const activeUser = await validateLiveSession(decoded)
    if (!activeUser) {
      return {
        authorized: false,
        response: NextResponse.json({ error: 'Session revoked or unauthorized.' }, { status: 401 }),
      }
    }

    return {
      authorized: true,
      user: activeUser,
    }
  } catch {
    return {
      authorized: false,
      response: NextResponse.json({ error: 'Authentication check failed.' }, { status: 500 }),
    }
  }
}

export async function getServerAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value
    if (!token) return null
    const decoded = verifyToken(token)
    if (!decoded) return null
    return await validateLiveSession(decoded)
  } catch {
    return null
  }
}
