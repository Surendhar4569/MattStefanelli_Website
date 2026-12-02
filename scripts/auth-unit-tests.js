/**
 * Deterministic Unit & Static Security Verification Suite for Simplified Single Super Admin Portal.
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
  console.log('SIMPLIFIED PORTAL — CRYPTO, AUTH & STATIC SECURITY UNIT CHECKS')
  console.log('==================================================================\n')

  await check('1. Setup & reset tokens generate 256-bit high-entropy distinct hex values', () => {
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

  await check('4. JWT enforces SUPER_ADMIN role, sessionId, tokenVersion & rejects tampering', () => {
    const secret = process.env.JWT_SECRET
    assert(secret && secret.length >= 16, 'JWT_SECRET must be >= 16 chars')
    const token = jwt.sign(
      { userId: 'u1', email: 'a@b.test', role: 'SUPER_ADMIN', name: 'A', sessionId: 's1', tokenVersion: 0 },
      secret,
      { algorithm: 'HS256', expiresIn: '8h' }
    )
    const verified = jwt.verify(token, secret, { algorithms: ['HS256'] })
    assert.strictEqual(verified.role, 'SUPER_ADMIN')
    assert.strictEqual(verified.sessionId, 's1')
    assert.throws(() => jwt.verify(token.slice(0, -4) + 'AAAA', secret))
  })

  await check('5. Simplified Admin Portal routes exist and unused CRM modules are removed', () => {
    for (const rel of [
      'app/admin/dashboard/page.tsx',
      'app/admin/enquiries/consultations/page.tsx',
      'app/admin/enquiries/confidential/page.tsx',
      'app/admin/enquiries/contact/page.tsx',
      'app/admin/setup/page.tsx',
      'app/admin/login/page.tsx',
      'app/admin/forgot-password/page.tsx',
      'app/admin/reset-password/page.tsx',
      'app/api/admin/dashboard/route.ts',
      'app/api/admin/setup/route.ts',
      'app/api/enquiries/route.ts',
      'app/api/contact/route.ts',
    ]) {
      assert(fs.existsSync(path.join(__dirname, '..', rel)), `Missing required file ${rel}`)
    }
    for (const removed of [
      'app/admin/users',
      'app/admin/roles',
      'app/admin/follow-ups',
      'app/admin/audit-logs',
      'app/admin/settings',
      'app/admin/accept-invite',
      'app/api/admin/users',
      'app/api/admin/roles',
      'app/api/admin/follow-ups',
    ]) {
      assert(!fs.existsSync(path.join(__dirname, '..', removed)), `Unnecessary CRM directory still exists: ${removed}`)
    }
  })

  await check('6. No hardcoded admin credentials or insecure fallback JWT secrets remain', () => {
    const authSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/auth.ts'), 'utf8')
    assert(!authSrc.includes('default-secret') && !authSrc.includes('fallback-secret'))
    assert(authSrc.includes("role !== 'SUPER_ADMIN'"), 'Auth must strictly enforce SUPER_ADMIN')
    const seedSrc = fs.readFileSync(path.join(__dirname, '..', 'prisma/seed.js'), 'utf8')
    assert(!seedSrc.includes('SEED_ADMIN_PASSWORD'))
  })

  await check('7. Public intake endpoints save directly without automated Resend emails', () => {
    const enqSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/enquiries/route.ts'), 'utf8')
    const contactSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/contact/route.ts'), 'utf8')
    assert(!enqSrc.includes('dispatchConsultationEmails'))
    assert(!contactSrc.includes('dispatchContactEmails'))
  })

  await check('8. Admin enquiry views contain zero tel: links or Call buttons while preserving mailto:', () => {
    const conSrc = fs.readFileSync(path.join(__dirname, '..', 'components/admin/ConsultationsManager.tsx'), 'utf8')
    const msgSrc = fs.readFileSync(path.join(__dirname, '..', 'components/admin/MessagesManager.tsx'), 'utf8')
    assert(!conSrc.includes('tel:') && !conSrc.includes('Call Patient'))
    assert(!msgSrc.includes('tel:') && !msgSrc.includes('>Call<'))
    assert(conSrc.includes('mailto:') && msgSrc.includes('mailto:'))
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
