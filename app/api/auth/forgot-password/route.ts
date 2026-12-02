import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateSecureToken, hashOneTimeToken } from '@/lib/crypto'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, requireJsonContentType, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { forgotPasswordSchema } from '@/lib/validators'
import { dispatchPasswordResetEmail, getEmailConfigSummary } from '@/lib/email'

const GENERIC_RESPONSE =
  'If an active Super Admin account matches that email address, password reset instructions have been issued.'

export async function GET() {
  const { apiKeyConfigured } = getEmailConfigSummary()
  return NextResponse.json({
    emailConfigured: apiKeyConfigured,
    recoveryCommand: 'npm run admin:recover',
  })
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }
  if (!requireJsonContentType(req)) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 })
  }

  const { apiKeyConfigured } = getEmailConfigSummary()
  if (!apiKeyConfigured) {
    return NextResponse.json(
      {
        error:
          'Self-service email recovery is unavailable while Resend email delivery is unconfigured. Use the authorized server-side recovery command instead: npm run admin:recover',
        emailConfigured: false,
      },
      { status: 503 }
    )
  }

  const ip = extractClientIp(req)
  const ipLimit = checkRateLimit(`pwreset:ip:${ip}`, 10, 15 * 60 * 1000)
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many password reset requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    )
  }

  try {
    const body = await req.json().catch(() => null)
    const parsed = forgotPasswordSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
    }

    const { email } = parsed.data
    const emailLimit = checkRateLimit(`pwreset:email:${email}`, 5, 15 * 60 * 1000)
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: 'Reset requests for this account are temporarily throttled. Please wait.' },
        { status: 429, headers: { 'Retry-After': String(emailLimit.retryAfterSeconds) } }
      )
    }

    const user = await prisma.adminUser.findUnique({ where: { email } })

    if (user && user.isActive && user.role === 'SUPER_ADMIN') {
      const rawToken = generateSecureToken(32)
      const tokenHash = hashOneTimeToken(rawToken)
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

      await prisma.$transaction(async (tx) => {
        await tx.passwordResetToken.updateMany({
          where: { userId: user.id, usedAt: null, revokedAt: null },
          data: { revokedAt: new Date() },
        })
        await tx.passwordResetToken.create({
          data: {
            userId: user.id,
            tokenHash,
            isRecovery: false,
            expiresAt,
            requestedIp: ip,
          },
        })
        await tx.auditLog.create({
          data: {
            action: 'PASSWORD_RESET_REQUESTED',
            entity: 'AdminUser',
            entityId: user.id,
            performedBy: user.id,
            details: `Self-service password reset requested for ${user.email}`,
            ipAddress: ip,
          },
        })
      })

      await dispatchPasswordResetEmail({
        recipientName: user.name,
        recipientEmail: user.email,
        resetToken: rawToken,
        expiresAt,
        isRecovery: false,
      }).catch(() => {})
    } else {
      await writeAuditLog({
        action: 'PASSWORD_RESET_IGNORED',
        entity: 'AdminUser',
        entityId: user ? user.id : email,
        details: user ? 'Reset ignored for inactive or non-Super-Admin account' : 'Reset requested for unknown email',
        ipAddress: ip,
      })
    }

    return NextResponse.json({ success: true, message: GENERIC_RESPONSE })
  } catch (err) {
    console.error('Forgot Password Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to process password reset request.' }, { status: 500 })
  }
}
