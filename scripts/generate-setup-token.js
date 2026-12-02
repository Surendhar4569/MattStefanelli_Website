/**
 * Developer CLI Utility: Issue a cryptographically secure one-time Super Admin Setup Token.
 * Stores ONLY the SHA-256 hash inside SetupToken (24-hour validity).
 * Refuses execution once initial Super Admin setup is completed.
 *
 * Usage:
 *   npm run admin:setup-token -- "Clinic Lead Initial Setup"
 */
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const { PrismaClient } = require('@prisma/client')

const envLocalPath = path.join(__dirname, '..', '.env.local')
if (fs.existsSync(envLocalPath)) {
  for (const line of fs.readFileSync(envLocalPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim()
    if (!t || t.startsWith('#')) continue
    const eq = t.indexOf('=')
    if (eq > 0) {
      const k = t.slice(0, eq).trim()
      const v = t.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '')
      if (!process.env[k]) process.env[k] = v
    }
  }
}

const prisma = new PrismaClient()

async function main() {
  const [state, superCount] = await Promise.all([
    prisma.systemSetupState.findUnique({ where: { id: 'primary' } }),
    prisma.adminUser.count({ where: { role: 'SUPER_ADMIN' } }),
  ])

  if (state?.isInitialized || superCount > 0) {
    console.error('REFUSED: Initial Super Admin setup is already completed and permanently closed.')
    console.error('Use the controlled Super Admin recovery procedure (npm run admin:recover) if access was lost.')
    process.exit(1)
  }

  const label = process.argv.slice(2).join(' ').trim() || 'Initial Clinic Setup'
  const rawToken = crypto.randomBytes(32).toString('hex')
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex')
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)

  await prisma.$transaction(async (tx) => {
    await tx.systemSetupState.upsert({
      where: { id: 'primary' },
      update: {},
      create: { id: 'primary', isInitialized: false },
    })
    await tx.setupToken.updateMany({
      where: { usedAt: null, revokedAt: null },
      data: { revokedAt: new Date() },
    })
    await tx.setupToken.create({
      data: {
        tokenHash,
        label,
        expiresAt,
      },
    })
    await tx.auditLog.create({
      data: {
        action: 'SETUP_TOKEN_ISSUED',
        entity: 'SetupToken',
        entityId: tokenHash.slice(0, 12),
        details: `One-time setup token generated (${label}); expires ${expiresAt.toISOString()}`,
      },
    })
  })

  console.log('\n====================================================================')
  console.log('ONE-TIME SUPER ADMIN SETUP TOKEN GENERATED')
  console.log('====================================================================')
  console.log('Expires (UTC):', expiresAt.toISOString())
  console.log('Setup Page:   ', `${(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')}/admin/setup`)
  console.log('\nProvide this token to the authorized clinic administrator through')
  console.log('an encrypted channel (never via Git, logs, or URL query strings):')
  console.log('\n  ' + rawToken + '\n')
  console.log('====================================================================\n')
}

main()
  .catch((err) => {
    console.error('Failed to generate setup token:', err.message)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
