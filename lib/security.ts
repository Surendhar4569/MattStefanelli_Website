import { NextRequest } from 'next/server'
import { prisma } from './prisma'

export function extractClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for')
  if (xff) {
    return xff.split(',')[0].trim()
  }
  return req.headers.get('x-real-ip')?.trim() || '127.0.0.1'
}

export function verifySameOriginRequest(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  const host = req.headers.get('host')
  if (!origin) {
    // Allow direct server/test curl/Node calls that omit Origin when SameSite cookie + Content-Type checks apply
    return true
  }
  try {
    const originHost = new URL(origin).host
    if (!host) return true
    if (originHost === host) return true
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    if (siteUrl && new URL(siteUrl).host === originHost) return true
    return false
  } catch {
    return false
  }
}

export function generateReferenceCode(prefix: 'CON' | 'CFQ' | 'CNT'): string {
  const now = new Date()
  const ym = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `MS-${prefix}-${ym}-${rand}`
}

export async function writeAuditLog(params: {
  action: string
  entity: string
  entityId: string
  performedBy?: string | null
  details?: string | null
  ipAddress?: string | null
}) {
  try {
    await prisma.auditLog.create({
      data: {
        action: params.action,
        entity: params.entity,
        entityId: params.entityId,
        performedBy: params.performedBy || null,
        details: params.details ? params.details.slice(0, 1000) : null,
        ipAddress: params.ipAddress || null,
      },
    })
  } catch (err) {
    console.error('AuditLog write failure:', err instanceof Error ? err.message : 'unknown')
  }
}
