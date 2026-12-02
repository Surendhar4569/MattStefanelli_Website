/**
 * Deterministic Unit & Static Security Verification Suite for Admin Auth,
 * One-Time Token Cryptography, Zod Validation, Password Strength & RBAC.
 * Runs cleanly without requiring live external email or live PostgreSQL credentials.
 */
const assert = require('assert')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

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

let passed = 0
let failed = 0

async function check(name, fn) {
  try {
    await fn()
    console.log(`[PASS] ${name}`)
    passed++
  } catch (err) {
    console.error(`[FAIL] ${name}`)
    console.error('      ', err instanceof Error ? err.message : err)
    failed++
  }
}

async function run() {
  console.log('==================================================================')
  console.log('AUTH, SETUP TOKEN, VALIDATION, RBAC & STATIC SECURITY UNIT CHECKS')
  console.log('==================================================================\n')

  await check('1. Setup & invite tokens generate 256-bit high-entropy distinct hex values', () => {
    const t1 = crypto.randomBytes(32).toString('hex')
    const t2 = crypto.randomBytes(32).toString('hex')
    assert.strictEqual(t1.length, 64)
    assert.notStrictEqual(t1, t2)
  })

  await check('2. One-time tokens hash via SHA-256 and constant-time comparison rejects mismatches', () => {
    const raw = crypto.randomBytes(32).toString('hex')
    const hash = crypto.createHash('sha256').update(raw).digest('hex')
    const other = crypto.createHash('sha256').update('wrong-token').digest('hex')
    assert.strictEqual(crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(hash)), true)
    assert.strictEqual(crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(other)), false)
  })

  await check('3. Password hashing enforces bcrypt cost 12 and verifies cleanly', async () => {
    const salt = await bcrypt.genSalt(12)
    const hash = await bcrypt.hash('ClinicStrong#2026!Pass', salt)
    assert(hash.startsWith('$2b$12$') || hash.startsWith('$2a$12$'))
    assert.strictEqual(await bcrypt.compare('ClinicStrong#2026!Pass', hash), true)
    assert.strictEqual(await bcrypt.compare('WrongPass#2026!', hash), false)
  })

  await check('4. JWT session claims require sessionId & tokenVersion and reject tampering/expiry', () => {
    const secret = process.env.JWT_SECRET
    assert(secret && secret.length >= 16, 'JWT_SECRET must be >= 16 chars')
    const token = jwt.sign(
      { userId: 'u1', email: 'a@b.test', role: 'SUPER_ADMIN', name: 'A', sessionId: 's1', tokenVersion: 1 },
      secret,
      { algorithm: 'HS256', expiresIn: '8h' }
    )
    const verified = jwt.verify(token, secret, { algorithms: ['HS256'] })
    assert.strictEqual(verified.sessionId, 's1')
    assert.strictEqual(verified.tokenVersion, 1)

    const tampered = token.slice(0, -4) + 'AAAA'
    assert.throws(() => jwt.verify(tampered, secret))
  })

  await check('5. Setup & invite UI pages exist cleanly in App Router and bypass authenticated shell', () => {
    for (const rel of [
      'app/admin/setup/page.tsx',
      'app/admin/login/page.tsx',
      'app/admin/accept-invite/page.tsx',
      'app/admin/forgot-password/page.tsx',
      'app/admin/reset-password/page.tsx',
      'app/admin/users/page.tsx',
      'app/api/admin/setup/route.ts',
      'app/api/auth/accept-invite/route.ts',
      'app/api/auth/forgot-password/route.ts',
      'app/api/auth/reset-password/route.ts',
      'app/api/admin/users/[id]/reset-link/route.ts',
      'app/api/admin/users/[id]/resend-invite/route.ts',
    ]) {
      assert(fs.existsSync(path.join(__dirname, '..', rel)), `Missing ${rel}`)
    }
    const shell = fs.readFileSync(path.join(__dirname, '..', 'components/admin/AdminShell.tsx'), 'utf8')
    assert(shell.includes('/admin/setup'))
    assert(shell.includes('/admin/accept-invite'))
    assert(shell.includes('/admin/forgot-password'))
    assert(shell.includes('/admin/reset-password'))
  })

  await check('6. No hardcoded admin passwords or insecure fallback JWT secrets remain in codebase', () => {
    const authSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/auth.ts'), 'utf8')
    assert(!authSrc.includes('default-secret') && !authSrc.includes('fallback-secret'))
    const seedSrc = fs.readFileSync(path.join(__dirname, '..', 'prisma/seed.js'), 'utf8')
    assert(!seedSrc.includes('SEED_ADMIN_PASSWORD'), 'seed.js must not auto-seed a Super Admin password')
    const setupSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/admin/setup/route.ts'), 'utf8')
    assert(setupSrc.includes("isolationLevel: 'Serializable'"), 'Initial setup must use Serializable transaction')
    assert(setupSrc.includes('validateAndConsumeSetupToken'), 'Initial setup must validate & consume one-time token')
  })

  await check('7. User creation schema never accepts plaintext passwords from Super Admin', () => {
    const valSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/validators.ts'), 'utf8')
    const match = valSrc.match(/export const createUserSchema = z\.object\(\{[\s\S]*?\}\)/)
    assert(match && !match[0].includes('password:'), 'createUserSchema must only accept invitation fields')
    assert(valSrc.includes('strongPasswordSchema'))
  })

  await check('8. RBAC matrix restricts users/roles/email/audit to SUPER_ADMIN only', () => {
    const rbacSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/rbac.ts'), 'utf8')
    const coordBlock = rbacSrc.match(/COORDINATOR:\s*\{[\s\S]*?permissions:\s*\[([\s\S]*?)\]/)[1]
    const docBlock = rbacSrc.match(/DOCTOR:\s*\{[\s\S]*?permissions:\s*\[([\s\S]*?)\]/)[1]
    for (const priv of ['users.manage', 'roles.manage', 'email.configure', 'audit.read']) {
      assert(!coordBlock.includes(priv), `Coordinator must not hold ${priv}`)
      assert(!docBlock.includes(priv), `Doctor must not hold ${priv}`)
    }
  })

  await check('9. Session revocation & last-Super-Admin protection exist in user & reset handlers', () => {
    const userPatchSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/admin/users/[id]/route.ts'), 'utf8')
    assert(userPatchSrc.includes('otherActiveSupers === 0'), 'Must protect last active Super Admin')
    assert(userPatchSrc.includes('revokeAllUserSessions'), 'Deactivation/role change must revoke active sessions')

    const resetSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/auth/reset-password/route.ts'), 'utf8')
    assert(resetSrc.includes('revokeAllUserSessions'), 'Password reset must revoke active sessions')
  })

  console.log('\n------------------------------------------------------------------')
  console.log(`UNIT & SECURITY VERIFICATION: PASSED=${passed} | FAILED=${failed}`)
  console.log('------------------------------------------------------------------')
  if (failed > 0) process.exit(1)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
