import { Prisma } from '@prisma/client'
import { prisma } from './prisma'
import { constantTimeEqualHex, hashOneTimeToken } from './crypto'

export interface SetupStatusResult {
  isInitialized: boolean
  superAdminCount: number
}

export async function getSetupStatus(): Promise<SetupStatusResult> {
  const [state, superAdminCount] = await Promise.all([
    prisma.systemSetupState.findUnique({ where: { id: 'primary' } }),
    prisma.adminUser.count({ where: { role: 'SUPER_ADMIN' } }),
  ])

  const isInitialized = Boolean(state?.isInitialized || superAdminCount > 0)
  return { isInitialized, superAdminCount }
}

/**
 * Validates a one-time setup token inside a database transaction.
 * Supports:
 * 1) DB-persisted SetupToken rows (hashed with SHA-256 via npm run admin:setup-token)
 * 2) Optional server env ADMIN_SETUP_TOKEN_HASH (or raw ADMIN_SETUP_TOKEN) for headless provisioning,
 *    consuming it into SetupToken on first use so it can never be reused.
 */
export async function validateAndConsumeSetupToken(
  tx: Prisma.TransactionClient,
  rawToken: string,
  usedByEmail: string
): Promise<{ valid: true } | { valid: false; reason: string }> {
  const candidateHash = hashOneTimeToken(rawToken)
  const now = new Date()

  // 1. Check DB-persisted one-time tokens
  const dbToken = await tx.setupToken.findUnique({
    where: { tokenHash: candidateHash },
  })

  if (dbToken) {
    if (!constantTimeEqualHex(dbToken.tokenHash, candidateHash)) {
      return { valid: false, reason: 'Invalid setup authorization token.' }
    }
    if (dbToken.usedAt || dbToken.revokedAt) {
      return { valid: false, reason: 'This one-time setup token has already been used or revoked.' }
    }
    if (dbToken.expiresAt.getTime() <= now.getTime()) {
      return { valid: false, reason: 'This one-time setup token has expired. Request a fresh token.' }
    }

    // Atomically mark token as used inside the transaction
    const consumed = await tx.setupToken.updateMany({
      where: {
        id: dbToken.id,
        usedAt: null,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: {
        usedAt: now,
        usedByEmail,
      },
    })

    if (consumed.count !== 1) {
      return { valid: false, reason: 'This one-time setup token has already been used.' }
    }
    return { valid: true }
  }

  // 2. Check optional environment-configured setup token hash (strictly one-time & never stored raw)
  const envHash =
    process.env.ADMIN_SETUP_TOKEN_HASH?.trim().toLowerCase() ||
    (process.env.ADMIN_SETUP_TOKEN?.trim()
      ? hashOneTimeToken(process.env.ADMIN_SETUP_TOKEN.trim())
      : '')

  if (envHash && constantTimeEqualHex(candidateHash, envHash)) {
    try {
      await tx.setupToken.create({
        data: {
          tokenHash: candidateHash,
          label: 'ENV_PROVISIONED',
          expiresAt: new Date(now.getTime() + 60_000),
          usedAt: now,
          usedByEmail,
        },
      })
      return { valid: true }
    } catch {
      // Unique constraint hit -> concurrent/duplicate consumption attempt
      return { valid: false, reason: 'This setup token has already been consumed.' }
    }
  }

  return { valid: false, reason: 'Invalid or expired one-time setup token.' }
}
