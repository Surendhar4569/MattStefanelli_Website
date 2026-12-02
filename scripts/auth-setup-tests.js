/**
 * Automated Test Suite for First-Time Super Admin Setup, Authentication,
 * Session Revocation, Invitation Onboarding, RBAC & Password Recovery (35 Cases).
 *
 * Uses live Next.js App Router API endpoints + Prisma PostgreSQL + local mocked Resend HTTP server.
 * Zero real external emails are sent and all created test rows are cleaned up cleanly.
 */
const assert = require('assert')
const crypto = require('crypto')
const fs = require('fs')
const http = require('http')
const path = require('path')
const { spawn } = require('child_process')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const { PrismaClient } = require('@prisma/client')

// Load .env.local without printing secrets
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
const PORT = 3014
const BASE = `http://127.0.0.1:${PORT}`

function sha256(raw) {
  return crypto.createHash('sha256').update(raw).digest('hex')
}

async function waitForServer() {
  for (let i = 0; i < 45; i++) {
    try {
      const res = await fetch(`${BASE}/api/admin/setup`)
      if (res.status < 500) return
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('Test server on port 3014 did not respond')
}

function getSetCookieValue(res) {
  const arr = res.headers.getSetCookie ? res.headers.getSetCookie() : []
  const raw = arr.find((c) => c.startsWith('ms_admin_session=')) || res.headers.get('set-cookie') || ''
  return raw
}

function cookiePair(setCookieStr) {
  return (setCookieStr || '').split(';')[0]
}

async function loginApi(email, password, ipHeader) {
  const headers = { 'Content-Type': 'application/json' }
  if (ipHeader) headers['x-forwarded-for'] = ipHeader
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ email, password }),
  })
  const rawCookie = getSetCookieValue(res)
  const data = await res.json().catch(() => ({}))
  return { res, data, rawCookie, cookie: cookiePair(rawCookie) }
}

async function run() {
  console.log('========================================================================')
  console.log('DR. MATT STEFANELLI — 35-CASE AUTH, SETUP, RBAC & RECOVERY TEST SUITE')
  console.log('========================================================================\n')

  try {
    await prisma.$connect()
  } catch (err) {
    console.error('DATABASE CONNECTION FAILED:', err.message)
    console.error('Ensure PostgreSQL is running and .env.local contains valid DATABASE_URL credentials before running npm run test:auth.')
    process.exit(1)
  }

  const existingSuperCount = await prisma.adminUser.count({ where: { role: 'SUPER_ADMIN' } })
  if (existingSuperCount > 0 && process.env.ALLOW_DESTRUCTIVE_SETUP_TEST !== '1') {
    console.error(
      'REFUSED: Live database already has existing SUPER_ADMIN account(s). Point DATABASE_URL to a clean test PostgreSQL database (or run with ALLOW_DESTRUCTIVE_SETUP_TEST=1 only on disposable test databases) so production setup state is never disturbed.'
    )
    await prisma.$disconnect()
    process.exit(1)
  }

  const runTag = crypto.randomBytes(4).toString('hex')
  const capturedEmails = []
  let mockEmailServer
  let nextServer

  const createdUserEmails = []
  const createdEnquiryIds = []
  const createdContactIds = []
  let passed = 0
  let failed = 0

  async function test(label, fn) {
    try {
      await fn()
      console.log(`[PASS] ${label}`)
      passed++
    } catch (err) {
      console.error(`[FAIL] ${label}`)
      console.error('      ', err instanceof Error ? err.message : err)
      failed++
    }
  }

  try {
    // Local Mock Email Transport
    mockEmailServer = http.createServer((req, res) => {
      let body = ''
      req.on('data', (c) => (body += c))
      req.on('end', () => {
        try {
          capturedEmails.push(JSON.parse(body))
        } catch {}
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ id: `mock-msg-${Date.now()}` }))
      })
    })
    await new Promise((resolve) => mockEmailServer.listen(0, '127.0.0.1', resolve))
    const mockPort = mockEmailServer.address().port

    const nextBin = path.join(__dirname, '..', 'node_modules', 'next', 'dist', 'bin', 'next')
    const stderrChunks = []
    nextServer = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
      cwd: path.join(__dirname, '..'),
      shell: false,
      env: {
        ...process.env,
        NODE_ENV: 'production',
        NEXT_PUBLIC_SITE_URL: BASE,
        EMAIL_API_URL_OVERRIDE: `http://127.0.0.1:${mockPort}/emails`,
        EMAIL_API_KEY: 're_mock_auth_suite_key',
        CLINIC_EMAIL: `clinic.${runTag}@auth-test.example`,
        EMAIL_FROM: 'Test Clinic <noreply@auth-test.example>',
      },
      stdio: ['ignore', 'ignore', 'pipe'],
    })
    nextServer.stderr.on('data', (d) => stderrChunks.push(d.toString()))
    try {
      await waitForServer()
    } catch (e) {
      if (stderrChunks.length) console.error('Next.js stderr:', stderrChunks.join(''))
      throw e
    }

    const superEmail = `super.${runTag}@auth-test.example`
    const superPass = 'ClinicSuper#2026!Secure'
    const coordEmail = `coord.${runTag}@auth-test.example`
    const coordPass = 'ClinicCoord#2026!Secure'
    const docEmail = `doc.${runTag}@auth-test.example`
    const docPass = 'ClinicDoctor#2026!Secure'
    createdUserEmails.push(superEmail, coordEmail, docEmail)

    const expiredSetupRaw = crypto.randomBytes(32).toString('hex')
    const validSetupRaw = crypto.randomBytes(32).toString('hex')
    const concurrentTokenA = crypto.randomBytes(32).toString('hex')
    const concurrentTokenB = crypto.randomBytes(32).toString('hex')

    await prisma.setupToken.createMany({
      data: [
        { tokenHash: sha256(expiredSetupRaw), label: 'expired-test', expiresAt: new Date(Date.now() - 60_000) },
        { tokenHash: sha256(validSetupRaw), label: 'valid-test', expiresAt: new Date(Date.now() + 600_000) },
        { tokenHash: sha256(concurrentTokenA), label: 'conc-a', expiresAt: new Date(Date.now() + 600_000) },
        { tokenHash: sha256(concurrentTokenB), label: 'conc-b', expiresAt: new Date(Date.now() + 600_000) },
      ],
    })

    // ================= INITIAL SETUP TESTS (1-10) =================
    await test('1. No Super Admin exists — authorized setup is available', async () => {
      const res = await fetch(`${BASE}/api/admin/setup`)
      assert.strictEqual(res.status, 200)
      const json = await res.json()
      assert.strictEqual(json.isInitialized, false)
    })

    await test('3. Invalid setup token — creation rejected', async () => {
      const res = await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.3' },
        body: JSON.stringify({
          name: 'Invalid Try',
          email: superEmail,
          password: superPass,
          confirmPassword: superPass,
          setupToken: crypto.randomBytes(32).toString('hex'),
        }),
      })
      assert.strictEqual(res.status, 403)
    })

    await test('4. Expired setup token — creation rejected', async () => {
      const res = await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.4' },
        body: JSON.stringify({
          name: 'Expired Try',
          email: superEmail,
          password: superPass,
          confirmPassword: superPass,
          setupToken: expiredSetupRaw,
        }),
      })
      assert.strictEqual(res.status, 403)
    })

    await test('8 & 2. Two simultaneous initial setup requests — strictly one succeeds (valid token)', async () => {
      const [resA, resB] = await Promise.all([
        fetch(`${BASE}/api/admin/setup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.81' },
          body: JSON.stringify({
            name: 'First Super Admin',
            email: superEmail,
            password: superPass,
            confirmPassword: superPass,
            setupToken: validSetupRaw,
          }),
        }),
        fetch(`${BASE}/api/admin/setup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.82' },
          body: JSON.stringify({
            name: 'Race Competitor',
            email: `race.${runTag}@auth-test.example`,
            password: superPass,
            confirmPassword: superPass,
            setupToken: concurrentTokenA,
          }),
        }),
      ])
      const statuses = [resA.status, resB.status].sort()
      assert.strictEqual(statuses.filter((s) => s === 201).length, 1, `Expected 1x201, got ${statuses}`)
      assert.strictEqual(statuses.filter((s) => s >= 400).length, 1)
    })

    await test('5, 6 & 7. Existing Super Admin, reused token, & repeat setup attempt — all rejected', async () => {
      const statusRes = await fetch(`${BASE}/api/admin/setup`)
      const statusJson = await statusRes.json()
      assert.strictEqual(statusJson.isInitialized, true)

      const reuseRes = await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.5' },
        body: JSON.stringify({
          name: 'Duplicate Super',
          email: `dup.${runTag}@auth-test.example`,
          password: superPass,
          confirmPassword: superPass,
          setupToken: validSetupRaw,
        }),
      })
      assert(reuseRes.status === 403 || reuseRes.status === 409)

      const freshTokRes = await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.6' },
        body: JSON.stringify({
          name: 'Another Super',
          email: `dup2.${runTag}@auth-test.example`,
          password: superPass,
          confirmPassword: superPass,
          setupToken: concurrentTokenB,
        }),
      })
      assert(freshTokRes.status === 403 || freshTokRes.status === 409)
    })

    await test('9. Public visitor cannot register an administrator', async () => {
      const res = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Hacker', email: 'hacker@bad.test', role: 'SUPER_ADMIN' }),
      })
      assert.strictEqual(res.status, 401)
    })

    await test('10. Password is stored strictly as bcrypt hash', async () => {
      const superRow = await prisma.adminUser.findFirst({ where: { role: 'SUPER_ADMIN' } })
      assert(superRow && superRow.passwordHash.startsWith('$2'))
      assert.notStrictEqual(superRow.passwordHash, superPass)
    })

    // Ensure Super Admin email is known from race
    const actualSuper = await prisma.adminUser.findFirst({ where: { role: 'SUPER_ADMIN' } })
    const activeSuperEmail = actualSuper.email
    createdUserEmails.push(activeSuperEmail)

    // ================= AUTHENTICATION TESTS (11-18) =================
    let superCookie = ''
    let superRawCookie = ''

    await test('11 & 15. Valid credentials login succeeds & cookie sets HttpOnly + SameSite=Lax flags', async () => {
      const login = await loginApi(activeSuperEmail, superPass, '10.0.1.11')
      assert.strictEqual(login.res.status, 200)
      superCookie = login.cookie
      superRawCookie = login.rawCookie
      assert(/HttpOnly/i.test(superRawCookie), 'Missing HttpOnly')
      assert(/SameSite=Lax/i.test(superRawCookie), 'Missing SameSite=Lax')
      assert(/Path=\//i.test(superRawCookie), 'Missing Path=/')
    })

    await test('12 & 13. Invalid password & unknown email return identical generic 401 error', async () => {
      const badPass = await loginApi(activeSuperEmail, 'WrongPassword#123!', '10.0.1.12')
      const badEmail = await loginApi(`unknown.${runTag}@auth-test.example`, 'WrongPassword#123!', '10.0.1.13')
      assert.strictEqual(badPass.res.status, 401)
      assert.strictEqual(badEmail.res.status, 401)
      assert.strictEqual(badPass.data.error, badEmail.data.error)
    })

    await test('17. Expired session JWT is rejected cleanly', async () => {
      const expiredJwt = jwt.sign(
        {
          userId: actualSuper.id,
          email: activeSuperEmail,
          role: 'SUPER_ADMIN',
          name: actualSuper.name,
          sessionId: 'fake-expired-session',
          tokenVersion: actualSuper.tokenVersion,
        },
        process.env.JWT_SECRET,
        { algorithm: 'HS256', expiresIn: -10 }
      )
      const meRes = await fetch(`${BASE}/api/auth/me`, {
        headers: { Cookie: `ms_admin_session=${expiredJwt}` },
      })
      assert.strictEqual(meRes.status, 401)
    })

    await test('16. Logout invalidates active DB session cookie immediately', async () => {
      const tempLogin = await loginApi(activeSuperEmail, superPass, '10.0.1.16')
      assert.strictEqual(tempLogin.res.status, 200)
      const beforeLogout = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: tempLogin.cookie } })
      assert.strictEqual(beforeLogout.status, 200)

      const logoutRes = await fetch(`${BASE}/api/auth/logout`, {
        method: 'POST',
        headers: { Cookie: tempLogin.cookie },
      })
      assert.strictEqual(logoutRes.status, 200)

      // Replay exact previous cookie -> must be rejected now!
      const afterLogout = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: tempLogin.cookie } })
      assert.strictEqual(afterLogout.status, 401)
    })

    await test('18. Login rate limiting works (returns 429 after repeated failed attempts)', async () => {
      let lastStatus = 0
      for (let i = 0; i < 16; i++) {
        const attempt = await loginApi(`ratelimit.${runTag}@auth-test.example`, 'WrongPassword!1', '10.0.1.99')
        lastStatus = attempt.res.status
        if (lastStatus === 429) break
      }
      assert.strictEqual(lastStatus, 429)
    })

    // ================= USER MANAGEMENT & RBAC TESTS (19-25) =================
    let coordUserId = ''
    let docUserId = ''
    let coordCookie = ''
    let docCookie = ''

    await test('19. Super Admin invites Coordinator & Doctor; staff set own password & activate', async () => {
      const invCoord = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ name: 'Clinic Coordinator', email: coordEmail, role: 'COORDINATOR' }),
      })
      assert.strictEqual(invCoord.status, 201)
      const coordJson = await invCoord.json()
      coordUserId = coordJson.data.id
      assert.strictEqual(coordJson.data.isActive, false)

      const invDoc = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ name: 'Clinic Doctor', email: docEmail, role: 'DOCTOR' }),
      })
      assert.strictEqual(invDoc.status, 201)
      docUserId = (await invDoc.json()).data.id

      // Extract invitation tokens from captured emails
      const coordMail = capturedEmails.find((m) => m.to.includes(coordEmail))
      const docMail = capturedEmails.find((m) => m.to.includes(docEmail))
      assert(coordMail && docMail, 'Both invite emails must be captured')
      const coordToken = coordMail.text.match(/token=([a-f0-9]+)/i)[1]
      const docToken = docMail.text.match(/token=([a-f0-9]+)/i)[1]

      const acc1 = await fetch(`${BASE}/api/auth/accept-invite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: coordToken, password: coordPass, confirmPassword: coordPass }),
      })
      const acc2 = await fetch(`${BASE}/api/auth/accept-invite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: docToken, password: docPass, confirmPassword: docPass }),
      })
      assert.strictEqual(acc1.status, 200)
      assert.strictEqual(acc2.status, 200)

      coordCookie = (await loginApi(coordEmail, coordPass, '10.0.2.1')).cookie
      docCookie = (await loginApi(docEmail, docPass, '10.0.2.2')).cookie
      assert(coordCookie && docCookie)
    })

    await test('22. Duplicate email staff invitation is rejected (409)', async () => {
      const dup = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ name: 'Dup Coord', email: coordEmail.toUpperCase(), role: 'COORDINATOR' }),
      })
      assert.strictEqual(dup.status, 409)
    })

    await test('20 & 21. Coordinator cannot create admin accounts; Doctor cannot access user management', async () => {
      const coordPost = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({ name: 'Escalate', email: `esc.${runTag}@auth-test.example`, role: 'SUPER_ADMIN' }),
      })
      const docGet = await fetch(`${BASE}/api/admin/users`, { headers: { Cookie: docCookie } })
      const docPost = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: docCookie },
        body: JSON.stringify({ name: 'Escalate', email: `esc2.${runTag}@auth-test.example`, role: 'DOCTOR' }),
      })
      assert.strictEqual(coordPost.status, 403)
      assert.strictEqual(docGet.status, 403)
      assert.strictEqual(docPost.status, 403)
    })

    // Seed sample consultation & confidential enquiry for RBAC & data tests
    const enqA = await prisma.appointmentEnquiry.create({
      data: {
        referenceCode: `MS-TEST-${runTag}-A`,
        fullName: 'Assigned Patient',
        email: `pA.${runTag}@example.test`,
        phone: '+971500000001',
        treatmentName: 'Deep Plane & SMAS Facelift',
        categorySlug: 'face-surgery',
        assignedToId: docUserId,
      },
    })
    const enqB = await prisma.appointmentEnquiry.create({
      data: {
        referenceCode: `MS-TEST-${runTag}-B`,
        fullName: 'Unassigned Patient',
        email: `pB.${runTag}@example.test`,
        phone: '+971500000002',
        treatmentName: 'Rhinoplasty',
        categorySlug: 'face-surgery',
      },
    })
    createdEnquiryIds.push(enqA.id, enqB.id)

    const confMsg = await prisma.contactMessage.create({
      data: {
        referenceCode: `MS-CFQ-${runTag}`,
        enquiryType: 'CONFIDENTIAL_QUERY',
        fullName: 'Confidential Patient',
        email: `pC.${runTag}@example.test`,
        subject: 'Private Inquiry',
        message: 'Strictly confidential body secret',
      },
    })
    createdContactIds.push(confMsg.id)

    await test('25. Role permissions are enforced server-side (Doctor isolation + Coordinator limits)', async () => {
      // Doctor can see assigned enquiry A, blocked from unassigned enquiry B & unassigned confidential message
      const docAllowed = await fetch(`${BASE}/api/enquiries/${enqA.id}`, { headers: { Cookie: docCookie } })
      const docBlockedEnq = await fetch(`${BASE}/api/enquiries/${enqB.id}`, { headers: { Cookie: docCookie } })
      const docBlockedConf = await fetch(`${BASE}/api/contact/${confMsg.id}`, { headers: { Cookie: docCookie } })
      const coordBlockedAudit = await fetch(`${BASE}/api/admin/audit-logs`, { headers: { Cookie: coordCookie } })
      const coordBlockedRoles = await fetch(`${BASE}/api/admin/roles`, { headers: { Cookie: coordCookie } })
      const coordBlockedEmail = await fetch(`${BASE}/api/admin/email-logs`, { headers: { Cookie: coordCookie } })

      assert.strictEqual(docAllowed.status, 200)
      assert.strictEqual(docBlockedEnq.status, 403)
      assert.strictEqual(docBlockedConf.status, 403)
      assert.strictEqual(coordBlockedAudit.status, 403)
      assert.strictEqual(coordBlockedRoles.status, 403)
      assert.strictEqual(coordBlockedEmail.status, 403)
    })

    await test('14, 23 & 24. Deactivated user cannot log in & existing sessions are revoked immediately', async () => {
      const preCheck = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: docCookie } })
      assert.strictEqual(preCheck.status, 200)

      const deact = await fetch(`${BASE}/api/admin/users/${docUserId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ isActive: false }),
      })
      assert.strictEqual(deact.status, 200)

      const revokedMe = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: docCookie } })
      assert.strictEqual(revokedMe.status, 401)

      const deactLogin = await loginApi(docEmail, docPass, '10.0.2.24')
      assert.strictEqual(deactLogin.res.status, 401)
    })

    // ================= PASSWORD RECOVERY TESTS (26-30) =================
    await test('26, 27, 28 & 29. Password reset single-use token, expiry check, reuse block & session revocation', async () => {
      // Create an active session for Coordinator before reset
      const coordPreSession = await loginApi(coordEmail, coordPass, '10.0.3.1')
      assert.strictEqual(coordPreSession.res.status, 200)

      const expiredResetRaw = crypto.randomBytes(32).toString('hex')
      await prisma.passwordResetToken.create({
        data: {
          userId: coordUserId,
          tokenHash: sha256(expiredResetRaw),
          expiresAt: new Date(Date.now() - 60_000),
        },
      })

      // Request real reset email via API
      const forgotRes = await fetch(`${BASE}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.3.2' },
        body: JSON.stringify({ email: coordEmail }),
      })
      assert.strictEqual(forgotRes.status, 200)

      const resetMail = capturedEmails.find((m) => m.to.includes(coordEmail) && m.subject.includes('Password Reset'))
      assert(resetMail, 'Reset email must be captured')
      const validResetRaw = resetMail.text.match(/token=([a-f0-9]+)/i)[1]

      const newCoordPass = 'ClinicCoordNew#2026!Pass'

      // Test 27: Expired reset token rejected
      const expRes = await fetch(`${BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: expiredResetRaw, password: newCoordPass, confirmPassword: newCoordPass }),
      })
      assert.strictEqual(expRes.status, 400)

      // Test 26: Valid reset token succeeds once
      const okRes = await fetch(`${BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: validResetRaw, password: newCoordPass, confirmPassword: newCoordPass }),
      })
      assert.strictEqual(okRes.status, 200)

      // Test 28: Reused reset token is rejected
      const reuseRes = await fetch(`${BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: validResetRaw, password: 'Another#2026!Password', confirmPassword: 'Another#2026!Password' }),
      })
      assert.strictEqual(reuseRes.status, 400)

      // Test 29: Earlier session was revoked immediately
      const oldSessionMe = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: coordPreSession.cookie } })
      assert.strictEqual(oldSessionMe.status, 401)

      // Confirm login works with new password
      const postResetLogin = await loginApi(coordEmail, newCoordPass, '10.0.3.3')
      assert.strictEqual(postResetLogin.res.status, 200)
    })

    await test('30. Cannot deactivate last Super Admin or use recovery to promote unauthorized Super Admin', async () => {
      const selfDeact = await fetch(`${BASE}/api/admin/users/${actualSuper.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ isActive: false }),
      })
      assert.strictEqual(selfDeact.status, 400)

      // Confirm setup remains permanently blocked
      const reopenTry = await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Unauthorized',
          email: `unauth.${runTag}@auth-test.example`,
          password: superPass,
          confirmPassword: superPass,
          setupToken: crypto.randomBytes(32).toString('hex'),
        }),
      })
      assert(reopenTry.status === 403 || reopenTry.status === 409)
    })

    // ================= DATA SECURITY & AUDIT LOGS (31-35) =================
    await test('31, 32 & 33. Unauthenticated endpoints reject all sensitive & admin API requests (401)', async () => {
      const endpoints = [
        '/api/enquiries',
        '/api/contact',
        '/api/admin/dashboard',
        '/api/admin/users',
        '/api/admin/roles',
        '/api/admin/audit-logs',
        '/api/admin/email-logs',
        '/api/admin/follow-ups',
        '/api/admin/consultations',
      ]
      for (const ep of endpoints) {
        const res = await fetch(`${BASE}${ep}`)
        assert.strictEqual(res.status, 401, `Expected 401 on ${ep}, got ${res.status}`)
      }
    })

    await test('34. Sensitive fields (passwordHash, tokenHash, JWT_SECRET) never leak in API responses', async () => {
      const usersRes = await fetch(`${BASE}/api/admin/users`, { headers: { Cookie: superCookie } })
      const usersText = await usersRes.text()
      assert(!usersText.includes('passwordHash'), 'passwordHash leaked in /api/admin/users')
      assert(!usersText.includes('tokenHash'), 'tokenHash leaked')
      assert(!usersText.includes(process.env.JWT_SECRET), 'JWT_SECRET leaked')
    })

    await test('35. Privileged administrative & security actions are persisted in AuditLog', async () => {
      const logsRes = await fetch(`${BASE}/api/admin/audit-logs?limit=100`, {
        headers: { Cookie: superCookie },
      })
      assert.strictEqual(logsRes.status, 200)
      const logsJson = await logsRes.json()
      const actions = new Set((logsJson.data || []).map((l) => l.action))
      for (const expectedAction of [
        'INITIAL_SUPER_ADMIN_CREATED',
        'LOGIN_SUCCESS',
        'LOGOUT',
        'STAFF_USER_INVITED',
        'STAFF_INVITE_ACCEPTED',
        'DEACTIVATE_STAFF_USER',
        'PASSWORD_RESET_COMPLETED',
      ]) {
        assert(actions.has(expectedAction), `Missing audit log action: ${expectedAction}`)
      }
    })
  } finally {
    try {
      if (nextServer) nextServer.kill()
    } catch {}
    try {
      if (mockEmailServer) mockEmailServer.close()
    } catch {}
    // Clean up all ephemeral test entities cleanly
    try {
      if (createdEnquiryIds.length) {
        await prisma.appointmentEnquiry.deleteMany({ where: { id: { in: createdEnquiryIds } } })
      }
      if (createdContactIds.length) {
        await prisma.contactMessage.deleteMany({ where: { id: { in: createdContactIds } } })
      }
      if (existingSuperCount === 0) {
        await prisma.setupToken.deleteMany({})
        await prisma.emailNotificationLog.deleteMany({})
        await prisma.auditLog.deleteMany({})
        await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@auth-test.example' } } })
        await prisma.systemSetupState.upsert({
          where: { id: 'primary' },
          update: { isInitialized: false, initializedAt: null, initializedByUserId: null },
          create: { id: 'primary', isInitialized: false },
        })
      }
    } catch {}
    await prisma.$disconnect()
  }

  console.log('\n------------------------------------------------------------------------')
  console.log(`AUTH & SECURITY SUITE SUMMARY: PASSED=${passed} | FAILED=${failed}`)
  console.log('------------------------------------------------------------------------\n')
  if (failed > 0) process.exit(1)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
