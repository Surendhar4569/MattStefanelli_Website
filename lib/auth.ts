import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { prisma } from './prisma'
import { AdminRoleName, PermissionCode, hasPermission, normalizeRole } from './rbac'

import { ADMIN_COOKIE_NAME, SESSION_TTL_SECONDS } from './constants'

export { ADMIN_COOKIE_NAME }

export interface AdminSession {
  userId: string
  email: string
  role: AdminRoleName
  name: string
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
    const role = normalizeRole(decoded.role)
    if (!role || !decoded.userId || !decoded.email) return null
    return { ...decoded, role }
  } catch {
    return null
  }
}

export function buildSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  }
}

export type AuthGuardResult =
  | { authorized: true; user: AdminSession }
  | { authorized: false; response: NextResponse }

export async function requireAdminApi(
  req: NextRequest,
  requiredPermission?: PermissionCode
): Promise<AuthGuardResult> {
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

    const dbUser = await prisma.adminUser.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, role: true, isActive: true },
    })

    if (!dbUser || !dbUser.isActive) {
      return {
        authorized: false,
        response: NextResponse.json({ error: 'Account disabled or unavailable.' }, { status: 401 }),
      }
    }

    const role = normalizeRole(dbUser.role)
    if (!role) {
      return {
        authorized: false,
        response: NextResponse.json({ error: 'Invalid staff role.' }, { status: 403 }),
      }
    }

    if (requiredPermission && !hasPermission(role, requiredPermission)) {
      return {
        authorized: false,
        response: NextResponse.json({ error: 'Insufficient permissions for this action.' }, { status: 403 }),
      }
    }

    return {
      authorized: true,
      user: {
        userId: dbUser.id,
        email: dbUser.email,
        name: dbUser.name,
        role,
      },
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

    const dbUser = await prisma.adminUser.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, role: true, isActive: true },
    })

    if (!dbUser || !dbUser.isActive) return null
    const role = normalizeRole(dbUser.role)
    if (!role) return null

    return {
      userId: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      role,
    }
  } catch {
    return null
  }
}
