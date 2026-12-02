import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { getEmailConfigSummary, retryEmailLogById } from '@/lib/email'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, 'email.configure')
  if (!guard.authorized) return guard.response

  try {
    const logs = await prisma.emailNotificationLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    })

    const cfg = getEmailConfigSummary()

    return NextResponse.json({
      success: true,
      config: {
        provider: cfg.provider,
        apiKeyConfigured: cfg.apiKeyConfigured,
        clinicEmail: cfg.clinicEmail || null,
        emailFrom: cfg.emailFrom,
      },
      data: logs,
    })
  } catch (err) {
    console.error('Email Logs Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load email logs.' }, { status: 500 })
  }
}

const retrySchema = z.object({
  logId: z.string().min(1),
})

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'email.configure')
  if (!guard.authorized) return guard.response

  try {
    const body = await req.json().catch(() => null)
    const parsed = retrySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Valid notification logId required.' }, { status: 400 })
    }

    const result = await retryEmailLogById(parsed.data.logId)
    await writeAuditLog({
      action: 'RETRY_EMAIL_NOTIFICATION',
      entity: 'EmailNotificationLog',
      entityId: parsed.data.logId,
      performedBy: guard.user.userId,
      details: `Retry outcome: ${(result as { status?: string }).status || 'checked'}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, result })
  } catch (err) {
    console.error('Retry Email Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to retry email delivery.' }, { status: 500 })
  }
}
