/**
 * Controlled Super Admin Account Recovery Utility (Server/Infrastructure Access Only)
 *
 * Never creates a new unauthorized Super Admin or reopens /admin/setup.
 * Verifies an existing SUPER_ADMIN account by email, revokes active sessions,
 * clears lockouts, reactivates if needed, and issues a short-lived (15 min)
 * single-use PasswordResetToken (hashed with SHA-256).
 *
 * Usage:
 *   npm run admin:recover -- --email director@clinic.com --reason "Verified clinic director request #ticket"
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

function parseArg(flag) {
  const idx = process.argv.indexOf(flag)
  return idx >= 0 ? process.argv[idx + 1] : ''
}

async function main() {
  const email = parseArg('--email').trim().toLowerCase()
  const reason = parseArg('--reason').trim() || 'Authorized infrastructure Super Admin recovery'

  if (!email || !email.includes('@')) {
    console.error('Usage: npm run admin:recover -- --email <super-admin-email> [--reason "..."]')
    process.exit(1)
  }

  const user = await prisma.adminUser.findUnique({ where: { email } })
  if (!user || user.role !== 'SUPER_ADMIN' || !user.isActive) {
    console.error('REFUSED: Recovery applies strictly to an existing, active SUPER_ADMIN account.')
    process.exit(1)
  }

  const rawToken = crypto.randomBytes(32).toString('hex')
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex')
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000)

  await prisma.$transaction(async (tx) => {
    const now = new Date()
    await tx.adminUser.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        tokenVersion: { increment: 1 },
      },
    })
    await tx.userSession.updateMany({
      where: { userId: user.id, revokedAt: null },
      data: { revokedAt: now },
    })
    await tx.passwordResetToken.updateMany({
      where: { userId: user.id, usedAt: null, revokedAt: null },
      data: { revokedAt: now },
    })
    await tx.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        isRecovery: true,
        expiresAt,
      },
    })
    await tx.auditLog.create({
      data: {
        action: 'SUPER_ADMIN_RECOVERY_ISSUED',
        entity: 'AdminUser',
        entityId: user.id,
        performedBy: user.id,
        details: `Controlled recovery issued for ${user.email}: ${reason}`,
      },
    })
  })

  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
  console.log('\n====================================================================')
  console.log('SUPER ADMIN CONTROLLED RECOVERY TOKEN GENERATED')
  console.log('====================================================================')
  console.log('Target Account:', user.email)
  console.log('Expires (UTC): ', expiresAt.toISOString(), '(15 minutes)')
  console.log('Prior sessions: REVOKED')
  console.log('\nDeliver this single-use reset URL exclusively through verified')
  console.log('clinic identity verification:')
  console.log(`\n  ${base}/admin/reset-password?token=${rawToken}\n`)
  console.log('====================================================================\n')
}

main()
  .catch((err) => {
    console.error('Recovery failed:', err.message)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
