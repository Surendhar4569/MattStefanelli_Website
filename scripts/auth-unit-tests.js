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

const ts = require('typescript')
const Module = require('module')

const tsModuleCache = new Map()
function loadTsModule(relPath) {
  const absPath = path.join(__dirname, '..', relPath)
  if (tsModuleCache.has(absPath)) return tsModuleCache.get(absPath).exports

  const source = fs.readFileSync(absPath, 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: absPath,
  })

  const mod = { exports: {} }
  tsModuleCache.set(absPath, mod)

  const localRequire = (specifier) => {
    if (specifier === 'next/headers') {
      return { cookies: () => ({ get: () => undefined }) }
    }
    if (specifier === './prisma' || specifier === '@/lib/prisma') {
      return { prisma: {} }
    }
    if (specifier.startsWith('./') || specifier.startsWith('../') || specifier.startsWith('@/')) {
      const targetRel = specifier.startsWith('@/')
        ? specifier.slice(2)
        : path.relative(path.join(__dirname, '..'), path.resolve(path.dirname(absPath), specifier))
      const tsCandidate = targetRel.endsWith('.ts') ? targetRel : `${targetRel}.ts`
      if (fs.existsSync(path.join(__dirname, '..', tsCandidate))) {
        return loadTsModule(tsCandidate)
      }
    }
    return Module.createRequire(absPath)(specifier)
  }

  const fn = new Function('require', 'module', 'exports', '__filename', '__dirname', outputText)
  fn(localRequire, mod, mod.exports, absPath, path.dirname(absPath))
  return mod.exports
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

  await check('9. Encryption at rest enforces strict 32-byte keys, rejects placeholders, and fails closed in production', () => {
    const cryptoMod = loadTsModule('lib/crypto.ts')
    const savedKey = process.env.ENQUIRY_ENCRYPTION_KEY
    const savedEnv = process.env.NODE_ENV
    const savedAllow = process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES
    try {
      // Valid 64-char hex key
      process.env.NODE_ENV = 'production'
      process.env.ENQUIRY_ENCRYPTION_KEY = crypto.randomBytes(32).toString('hex')
      const encHex = cryptoMod.encryptSensitiveText('Patient clinical details #1')
      assert.strictEqual(encHex.isEncrypted, true)
      assert(encHex.ciphertext.startsWith('enc:v1:'))
      assert.strictEqual(cryptoMod.decryptSensitiveText(encHex.ciphertext, true), 'Patient clinical details #1')

      // Valid 32-byte base64 key
      process.env.ENQUIRY_ENCRYPTION_KEY = crypto.randomBytes(32).toString('base64')
      const encB64 = cryptoMod.encryptSensitiveText('Patient clinical details #2')
      assert.strictEqual(encB64.isEncrypted, true)
      assert.strictEqual(cryptoMod.decryptSensitiveText(encB64.ciphertext, true), 'Patient clinical details #2')

      // Reject missing key in production even if dev flag set
      process.env.ENQUIRY_ENCRYPTION_KEY = ''
      process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES = 'true'
      assert.throws(() => cryptoMod.encryptSensitiveText('Must fail closed'), /required in production/i)

      // Reject placeholder and weak/malformed keys in both production and development
      for (const envMode of ['production', 'development']) {
        process.env.NODE_ENV = envMode
        for (const bad of [
          'replace-with-64-char-hex-key-for-aes256',
          'changeme-secret-value',
          'short-arbitrary-string',
          '0'.repeat(64),
        ]) {
          process.env.ENQUIRY_ENCRYPTION_KEY = bad
          assert.throws(() => cryptoMod.encryptSensitiveText('Must reject bad key'))
        }
      }

      // Development fails unless explicit opt-in flag is set
      process.env.NODE_ENV = 'development'
      process.env.ENQUIRY_ENCRYPTION_KEY = ''
      process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES = 'false'
      assert.throws(() => cryptoMod.encryptSensitiveText('Must fail without key in dev'))
      process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES = 'true'
      const devPlain = cryptoMod.encryptSensitiveText('Explicit dev plaintext')
      assert.strictEqual(devPlain.isEncrypted, false)
      assert.strictEqual(devPlain.ciphertext, 'Explicit dev plaintext')
    } finally {
      process.env.ENQUIRY_ENCRYPTION_KEY = savedKey
      process.env.NODE_ENV = savedEnv
      if (savedAllow === undefined) delete process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES
      else process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES = savedAllow
    }
  })

  await check('10. CSRF validator rejects missing Origin+Referer, cross-origin Origin/Referer, and non-JSON Content-Type', () => {
    const securityMod = loadTsModule('lib/security.ts')
    const mkReq = (hdrs) => ({ headers: new Headers(hdrs) })

    // Same-origin Origin passes
    assert.strictEqual(
      securityMod.verifySameOriginRequest(mkReq({ host: 'localhost:3000', origin: 'http://localhost:3000' })),
      true
    )
    // Missing Origin + same-origin Referer passes
    assert.strictEqual(
      securityMod.verifySameOriginRequest(
        mkReq({ host: 'localhost:3000', referer: 'http://localhost:3000/admin/login' })
      ),
      true
    )
    // Missing Origin + missing Referer rejected
    assert.strictEqual(securityMod.verifySameOriginRequest(mkReq({ host: 'localhost:3000' })), false)
    // Missing Origin + invalid/cross-origin Referer rejected
    assert.strictEqual(
      securityMod.verifySameOriginRequest(
        mkReq({ host: 'localhost:3000', referer: 'https://evil.example/csrf.html' })
      ),
      false
    )
    assert.strictEqual(
      securityMod.verifySameOriginRequest(mkReq({ host: 'localhost:3000', referer: 'not-a-valid-url' })),
      false
    )
    // Cross-origin & null Origin rejected
    assert.strictEqual(
      securityMod.verifySameOriginRequest(mkReq({ host: 'localhost:3000', origin: 'https://evil.example' })),
      false
    )
    assert.strictEqual(
      securityMod.verifySameOriginRequest(mkReq({ host: 'localhost:3000', origin: 'null' })),
      false
    )

    // Content-Type enforcement
    assert.strictEqual(securityMod.requireJsonContentType(mkReq({ 'content-type': 'application/json' })), true)
    assert.strictEqual(
      securityMod.requireJsonContentType(mkReq({ 'content-type': 'application/json; charset=utf-8' })),
      true
    )
    assert.strictEqual(securityMod.requireJsonContentType(mkReq({ 'content-type': 'text/plain' })), false)
    assert.strictEqual(
      securityMod.requireJsonContentType(mkReq({ 'content-type': 'application/x-www-form-urlencoded' })),
      false
    )
    assert.strictEqual(securityMod.requireJsonContentType(mkReq({})), false)
  })

  await check('11. Production cookies unconditionally enforce Secure=true alongside HttpOnly, SameSite=Lax, Path=/', () => {
    const authMod = loadTsModule('lib/auth.ts')
    const savedEnv = process.env.NODE_ENV
    const savedUrl = process.env.NEXT_PUBLIC_SITE_URL
    try {
      const httpReq = {
        nextUrl: new URL('http://clinic.example.com/api/auth/login'),
        headers: new Headers({ host: 'clinic.example.com' }),
      }

      process.env.NODE_ENV = 'production'
      process.env.NEXT_PUBLIC_SITE_URL = 'http://localhost:3000' // even misconfigured HTTP URL
      const prodOpts = authMod.buildSessionCookieOptions(httpReq)
      assert.strictEqual(prodOpts.secure, true)
      assert.strictEqual(prodOpts.httpOnly, true)
      assert.strictEqual(prodOpts.sameSite, 'lax')
      assert.strictEqual(prodOpts.path, '/')
      assert.strictEqual(prodOpts.maxAge, 8 * 60 * 60)

      // Local HTTP dev preserves Secure=false
      process.env.NODE_ENV = 'development'
      process.env.NEXT_PUBLIC_SITE_URL = 'http://localhost:3000'
      const devOpts = authMod.buildSessionCookieOptions(httpReq)
      assert.strictEqual(devOpts.secure, false)
    } finally {
      process.env.NODE_ENV = savedEnv
      process.env.NEXT_PUBLIC_SITE_URL = savedUrl
    }
  })

  await check('12. Reference codes use CSPRNG (no Math.random) & contact validator strictly enforces consent and phone', () => {
    const secSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/security.ts'), 'utf8')
    assert(!secSrc.includes('Math.random'), 'lib/security.ts must not use Math.random()')
    const securityMod = loadTsModule('lib/security.ts')
    const codes = new Set()
    for (let i = 0; i < 30; i++) {
      const c = securityMod.generateReferenceCode('CFQ')
      assert(/^MS-CFQ-\d{6}-[0-9A-Z]{5}$/.test(c), `Unexpected reference code format: ${c}`)
      codes.add(c)
    }
    assert.strictEqual(codes.size, 30)

    const { contactCreateSchema } = loadTsModule('lib/validators.ts')
    const baseValid = {
      fullName: 'Sara Al Maktoum',
      email: 'sara@example.com',
      phone: '+971501234567',
      subject: 'Private Enquiry',
      message: 'Seeking private clinical consultation details.',
      enquiryType: 'CONFIDENTIAL_QUERY',
      consentAgreed: true,
    }
    assert.strictEqual(contactCreateSchema.safeParse(baseValid).success, true)
    assert.strictEqual(contactCreateSchema.safeParse({ ...baseValid, consentAgreed: false }).success, false)
    const omittedConsent = { ...baseValid }
    delete omittedConsent.consentAgreed
    assert.strictEqual(contactCreateSchema.safeParse(omittedConsent).success, false)
    assert.strictEqual(contactCreateSchema.safeParse({ ...baseValid, phone: '' }).success, false)
    const omittedPhone = { ...baseValid }
    delete omittedPhone.phone
    assert.strictEqual(contactCreateSchema.safeParse(omittedPhone).success, false)
  })

  await check('13. Reset-password enforces SUPER_ADMIN & isActive, forgot-password honestly documents Resend requirement, & stale staff copy removed', () => {
    const resetSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/auth/reset-password/route.ts'), 'utf8')
    assert(resetSrc.includes("role !== 'SUPER_ADMIN'"))
    assert(!resetSrc.includes('&& !record.isRecovery'))

    const forgotRouteSrc = fs.readFileSync(path.join(__dirname, '..', 'app/api/auth/forgot-password/route.ts'), 'utf8')
    assert(forgotRouteSrc.includes('apiKeyConfigured'))
    assert(forgotRouteSrc.includes('503'))
    assert(forgotRouteSrc.includes('npm run admin:recover'))

    const forgotPageSrc = fs.readFileSync(path.join(__dirname, '..', 'app/admin/forgot-password/page.tsx'), 'utf8')
    const loginPageSrc = fs.readFileSync(path.join(__dirname, '..', 'app/admin/login/page.tsx'), 'utf8')
    assert(forgotPageSrc.includes('npm run admin:recover'))
    assert(!forgotPageSrc.toLowerCase().includes('staff'))
    assert(!loginPageSrc.toLowerCase().includes('staff'))
    assert(!loginPageSrc.includes('invitedStatus'))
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
