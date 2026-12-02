import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, verifySameOriginRequest } from '@/lib/security'
import { initialSetupSchema } from '@/lib/validators'
import { getSetupStatus, validateAndConsumeSetupToken } from '@/lib/setup'
import { ROLE_DEFINITIONS } from '@/lib/rbac'
import { dispatchSecurityAccountAlert } from '@/lib/email'

export async function GET() {
  try {
    const status = await getSetupStatus()
    return NextResponse.json({
      isInitialized: status.isInitialized,
    })
  } catch (err) {
    console.error('Setup Status Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to determine initialization state.' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const ip = extractClientIp(req)
  const ipLimit = checkRateLimit(`setup:ip:${ip}`, 10, 15 * 60 * 1000)
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many setup attempts. Please wait before trying again.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    )
  }

  try {
    // Fast pre-check before hashing
    const preStatus = await getSetupStatus()
    if (preStatus.isInitialized) {
      return NextResponse.json(
        { error: 'Initial setup has already been completed and is permanently disabled.' },
        { status: 403 }
      )
    }

    const body = await req.json().catch(() => null)
    const parsed = initialSetupSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid setup details.' },
        { status: 400 }
      )
    }

    const { name, email, password, setupToken } = parsed.data
    const passwordHash = await hashPassword(password)

    const result = await prisma.$transaction(
      async (tx) => {
        // Check existing SUPER_ADMIN inside serializable transaction
        const existingSuperCount = await tx.adminUser.count({
          where: { role: 'SUPER_ADMIN' },
        })
        if (existingSuperCount > 0) {
          throw new Error('ERR_ALREADY_INITIALIZED')
        }

        // Ensure singleton state row exists, then atomically claim initialization lock
        await tx.systemSetupState.upsert({
          where: { id: 'primary' },
          update: {},
          create: { id: 'primary', isInitialized: false },
        })

        const now = new Date()
        const claim = await tx.systemSetupState.updateMany({
          where: { id: 'primary', isInitialized: false },
          data: { isInitialized: true, initializedAt: now },
        })

        if (claim.count !== 1) {
          throw new Error('ERR_ALREADY_INITIALIZED')
        }

        // Validate and consume the one-time setup token inside the same transaction
        const tokenCheck = await validateAndConsumeSetupToken(tx, setupToken, email)
        if (!tokenCheck.valid) {
          throw new Error(`ERR_TOKEN:${tokenCheck.reason}`)
        }

        // Prevent duplicate email address
        const existingEmail = await tx.adminUser.findUnique({ where: { email } })
        if (existingEmail) {
          throw new Error('ERR_DUPLICATE_EMAIL')
        }

        // Ensure SUPER_ADMIN role record exists cleanly
        const def = ROLE_DEFINITIONS.SUPER_ADMIN
        const roleRec = await tx.role.upsert({
          where: { name: 'SUPER_ADMIN' },
          update: {},
          create: {
            name: 'SUPER_ADMIN',
            label: def.label,
            description: def.description,
            isSystem: true,
          },
        })

        const createdAdmin = await tx.adminUser.create({
          data: {
            name,
            email,
            passwordHash,
            role: 'SUPER_ADMIN',
            roleId: roleRec.id,
            isActive: true,
            activatedAt: now,
          },
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            isActive: true,
            createdAt: true,
          },
        })

        await tx.systemSetupState.update({
          where: { id: 'primary' },
          data: { initializedByUserId: createdAdmin.id },
        })

        await tx.auditLog.create({
          data: {
            action: 'INITIAL_SUPER_ADMIN_CREATED',
            entity: 'AdminUser',
            entityId: createdAdmin.id,
            performedBy: createdAdmin.id,
            details: `Initial clinic Super Admin initialized for ${createdAdmin.email}; setup permanently closed.`,
            ipAddress: ip,
          },
        })

        return createdAdmin
      },
      { isolationLevel: 'Serializable' }
    )

    await dispatchSecurityAccountAlert({
      recipientName: result.name,
      recipientEmail: result.email,
      eventType: 'SUPER_ADMIN_INITIALIZED',
      summaryText:
        'Your initial Super Admin account for the Dr. Matt Stefanelli Clinic CRM Portal was created and initial setup has been permanently closed.',
      dedupeId: result.id,
    }).catch(() => {})

    return NextResponse.json(
      {
        success: true,
        message: 'Initial Super Admin created successfully. Setup is now permanently locked.',
        data: result,
      },
      { status: 201 }
    )
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : ''
    if (msg === 'ERR_ALREADY_INITIALIZED') {
      return NextResponse.json(
        { error: 'Initial setup has already been completed and is permanently disabled.' },
        { status: 409 }
      )
    }
    if (msg.startsWith('ERR_TOKEN:')) {
      return NextResponse.json({ error: msg.slice('ERR_TOKEN:'.length) }, { status: 403 })
    }
    if (msg === 'ERR_DUPLICATE_EMAIL') {
      return NextResponse.json(
        { error: 'An administrator account with this email address already exists.' },
        { status: 409 }
      )
    }
    // Prisma serialization conflict (P2034) or unique constraint (P2002) under concurrent race
    const code = typeof err === 'object' && err !== null && 'code' in err ? String((err as { code?: unknown }).code) : ''
    if (code === 'P2034' || code === 'P2002') {
      return NextResponse.json(
        { error: 'Initial setup was completed concurrently by another request.' },
        { status: 409 }
      )
    }

    console.error('Initial Setup Error:', msg || 'unknown')
    return NextResponse.json({ error: 'Unable to complete initial setup.' }, { status: 500 })
  }
}
