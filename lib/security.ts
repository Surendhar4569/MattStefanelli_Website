import crypto from 'crypto'
import { NextRequest } from 'next/server'
import { prisma } from './prisma'

export function extractClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for')
  if (xff) {
    return xff.split(',')[0].trim()
  }
  return req.headers.get('x-real-ip')?.trim() || '127.0.0.1'
}

function getAllowedHosts(req: NextRequest): string[] {
  const hosts = new Set<string>()
  const host = req.headers.get('host')?.trim().toLowerCase()
  const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim().toLowerCase()
  if (host) hosts.add(host)
  if (forwardedHost) hosts.add(forwardedHost)

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (siteUrl) {
    try {
      hosts.add(new URL(siteUrl).host.toLowerCase())
    } catch {
      // Ignore malformed NEXT_PUBLIC_SITE_URL
    }
  }
  return Array.from(hosts)
}

function matchesAllowedOriginUrl(rawUrl: string, allowedHosts: string[]): boolean {
  if (!rawUrl || rawUrl === 'null' || allowedHosts.length === 0) {
    return false
  }
  try {
    const parsed = new URL(rawUrl)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false
    }
    return allowedHosts.includes(parsed.host.toLowerCase())
  } catch {
    return false
  }
}

export function verifySameOriginRequest(req: NextRequest): boolean {
  const allowedHosts = getAllowedHosts(req)
  const origin = req.headers.get('origin')?.trim()
  if (origin) {
    return matchesAllowedOriginUrl(origin, allowedHosts)
  }

  // Fallback when browsers omit Origin: require a valid same-origin Referer
  const referer = req.headers.get('referer')?.trim()
  if (referer) {
    return matchesAllowedOriginUrl(referer, allowedHosts)
  }

  // Reject state-changing requests missing both Origin and Referer
  return false
}

export function requireJsonContentType(req: NextRequest): boolean {
  const contentType = req.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase() || ''
  return contentType === 'application/json'
}

const REF_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function generateReferenceCode(prefix: 'CON' | 'CFQ' | 'CNT'): string {
  const now = new Date()
  const ym = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}`
  let rand = ''
  for (let i = 0; i < 5; i++) {
    rand += REF_ALPHABET[crypto.randomInt(0, REF_ALPHABET.length)]
  }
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
