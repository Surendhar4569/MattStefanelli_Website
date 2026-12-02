/**
 * Comprehensive Authentication, Enquiries, RBAC Security & Mocked Email Test Suite
 * Tests live Next.js API routes against local PostgreSQL + local HTTP mock Resend endpoint
 * without sending real emails or leaving test records in the database.
 */
const assert = require('assert')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const http = require('http')
const { spawn } = require('child_process')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')

// Load .env.local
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
const PORT = 3012
const BASE = `http://127.0.0.1:${PORT}`

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${BASE}/admin/login`)
      if (res.status < 500) return
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('Test server failed to start')
}

async function run() {
  console.log('==================================================================')
  console.log('DR. MATT STEFANELLI CRM — AUTH, SECURITY, WORKFLOW & EMAIL TESTS')
  console.log('==================================================================\n')

  // Spin up local HTTP mock Resend endpoint
  const sentEmails = []
  let failNextAttempts = 0
  const mockResend = http.createServer((req, res) => {
    let raw = ''
    req.on('data', (c) => (raw += c))
    req.on('end', () => {
      const json = JSON.parse(raw || '{}')
      if (failNextAttempts > 0) {
        failNextAttempts--
        res.writeHead(500, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ message: 'Simulated transient provider error' }))
        return
      }
      sentEmails.push(json)
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ id: `mock_${sentEmails.length}` }))
    })
  })
  await new Promise((resolve) => mockResend.listen(0, '127.0.0.1', resolve))
  const mockPort = mockResend.address().port

  const nextBin = path.join(__dirname, '..', 'node_modules', 'next', 'dist', 'bin', 'next')
  const server = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
    cwd: path.join(__dirname, '..'),
    env: {
      ...process.env,
      EMAIL_API_KEY: 're_mock_test_key_never_real',
      EMAIL_API_URL_OVERRIDE: `http://127.0.0.1:${mockPort}/emails`,
      CLINIC_EMAIL: 'clinic.test@example.test',
    },
    shell: false,
    stdio: 'ignore',
  })

  const createdUserIds = []
  const createdEnquiryIds = []
  const createdContactIds = []

  let passed = 0
  let failed = 0

  async function test(name, fn) {
    try {
      await fn()
      console.log(`[PASS] ${name}`)
      passed++
    } catch (err) {
      console.error(`[FAIL] ${name}`)
      console.error(err)
      failed++
    }
  }

  try {
    await waitForServer()

    const testPass = 'SecureTest#2026!Pass'
    const passHash = await bcrypt.hash(testPass, 10)
    const runTag = crypto.randomBytes(4).toString('hex')

    const superUser = await prisma.adminUser.create({
      data: {
        email: `test.super.${runTag}@example.test`,
        passwordHash: passHash,
        name: 'Test Super Admin',
        role: 'SUPER_ADMIN',
        isActive: true,
      },
    })
    const coordUser = await prisma.adminUser.create({
      data: {
        email: `test.coord.${runTag}@example.test`,
        passwordHash: passHash,
        name: 'Test Coordinator',
        role: 'COORDINATOR',
        isActive: true,
      },
    })
    const docUser = await prisma.adminUser.create({
      data: {
        email: `test.doctor.${runTag}@example.test`,
        passwordHash: passHash,
        name: 'Test Doctor',
        role: 'DOCTOR',
        isActive: true,
      },
    })
    createdUserIds.push(superUser.id, coordUser.id, docUser.id)

    async function loginAs(email, password) {
      const res = await fetch(`${BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const setCookie = res.headers.get('set-cookie') || ''
      const cookieMatch = setCookie.match(/ms_admin_session=([^;]+)/)
      return { res, cookie: cookieMatch ? `ms_admin_session=${cookieMatch[1]}` : '' }
    }

    // 1. SECURITY: Public access to all enquiry/admin APIs MUST be rejected (401)
    await test('1. Security: Unauthenticated access to protected endpoints rejected (401 + 307)', async () => {
      const endpoints = [
        '/api/enquiries',
        '/api/contact',
        '/api/admin/dashboard',
        '/api/admin/follow-ups',
        '/api/admin/consultations',
        '/api/admin/users',
        '/api/admin/roles',
        '/api/admin/audit-logs',
        '/api/admin/email-logs',
        '/api/auth/me',
      ]
      for (const ep of endpoints) {
        const res = await fetch(`${BASE}${ep}`)
        assert.strictEqual(res.status, 401, `Expected 401 on public GET ${ep}, got ${res.status}`)
      }
      const pageRes = await fetch(`${BASE}/admin/dashboard`, { redirect: 'manual' })
      assert.strictEqual(pageRes.status, 307, 'Unauthenticated /admin/dashboard must redirect to /admin/login')
      assert((pageRes.headers.get('location') || '').includes('/admin/login'))
    })

    // 2. AUTH: Valid login, invalid login, expired session, role cookies
    let superCookie = ''
    let coordCookie = ''
    let docCookie = ''

    await test('2. Authentication: Valid login sets HttpOnly cookie & rejects invalid/expired credentials', async () => {
      const bad = await loginAs(superUser.email, 'WrongPassword!123')
      assert.strictEqual(bad.res.status, 401)
      assert(!bad.cookie)

      const s = await loginAs(superUser.email, testPass)
      assert.strictEqual(s.res.status, 200)
      assert((s.res.headers.get('set-cookie') || '').toLowerCase().includes('httponly'))
      superCookie = s.cookie

      const c = await loginAs(coordUser.email, testPass)
      assert.strictEqual(c.res.status, 200)
      coordCookie = c.cookie

      const d = await loginAs(docUser.email, testPass)
      assert.strictEqual(d.res.status, 200)
      docCookie = d.cookie

      const expiredJwt = jwt.sign(
        { userId: superUser.id, email: superUser.email, role: 'SUPER_ADMIN', name: superUser.name },
        process.env.JWT_SECRET,
        { expiresIn: -10 }
      )
      const expRes = await fetch(`${BASE}/api/auth/me`, {
        headers: { Cookie: `ms_admin_session=${expiredJwt}` },
      })
      assert.strictEqual(expRes.status, 401)
    })

    // 3. ENQUIRIES + MOCKED EMAIL RETRY + CONFIDENTIAL REDACTION
    let consultId = ''
    let confId = ''

    await test('3. Submissions validate, encrypt at rest, prevent duplicates & send redacted clinic + patient ack emails (with retry)', async () => {
      const noConsent = await fetch(`${BASE}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Test Patient',
          email: `pat.${runTag}@example.test`,
          phone: '+971500001111',
          consentAgreed: false,
        }),
      })
      assert.strictEqual(noConsent.status, 400)

      // Force 1 transient email error to test automatic retry inside dispatchConsultationEmails
      failNextAttempts = 1
      const consultSecret = `Confidential medical history ${runTag}`
      const okConsult = await fetch(`${BASE}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Test Patient One',
          email: `pat.${runTag}@example.test`,
          phone: '+971500001111',
          treatmentId: 'facelift',
          consultationType: 'IN_PERSON_DUBAI',
          preferredLanguage: 'en',
          message: consultSecret,
          consentAgreed: true,
        }),
      })
      assert.strictEqual(okConsult.status, 201)
      const consultJson = await okConsult.json()
      consultId = consultJson.enquiryId
      createdEnquiryIds.push(consultId)
      assert.strictEqual(consultJson.notifications.clinicStatus, 'SENT')
      assert.strictEqual(consultJson.notifications.patientStatus, 'SENT')

      // Check encryption at rest
      const rawEnq = await prisma.appointmentEnquiry.findUnique({ where: { id: consultId } })
      assert.strictEqual(rawEnq.isMessageEncrypted, true)
      assert(!rawEnq.message.includes(consultSecret))

      // Duplicate 409 guard
      const dupConsult = await fetch(`${BASE}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Test Patient One',
          email: `pat.${runTag}@example.test`,
          phone: '+971500001111',
          treatmentId: 'facelift',
          consentAgreed: true,
        }),
      })
      assert.strictEqual(dupConsult.status, 409)

      // Confidential query submission while email provider permanently fails twice -> DB MUST STILL SUCCEED (201)
      failNextAttempts = 5 // cause clinic & patient attempts to fail
      const confSecret = `Top secret surgical scar inquiry ${runTag}`
      const okConf = await fetch(`${BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Confidential Sender',
          email: `conf.${runTag}@example.test`,
          phone: '+971500002222',
          enquiryType: 'CONFIDENTIAL_QUERY',
          subject: 'Private clinical topic',
          message: confSecret,
          consentAgreed: true,
        }),
      })
      assert.strictEqual(okConf.status, 201, 'DB save MUST succeed even when email provider fails')
      const confJson = await okConf.json()
      confId = confJson.messageId
      createdContactIds.push(confId)
      assert.strictEqual(confJson.notifications.clinicStatus, 'FAILED')
      failNextAttempts = 0

      const rawConf = await prisma.contactMessage.findUnique({ where: { id: confId } })
      assert.strictEqual(rawConf.isEncrypted, true)
      assert(!rawConf.message.includes(confSecret))

      // Retry failed confidential clinic email now -> verify sent payload NEVER leaks confidential body!
      const failedLogs = await prisma.emailNotificationLog.findMany({
        where: { contactMessageId: confId, status: 'FAILED' },
      })
      assert.strictEqual(failedLogs.length, 2)

      // Check sent consultation emails never leaked free-text patient note
      for (const em of sentEmails) {
        assert(!em.html.includes(consultSecret), 'Consultation alert must not expose free-text message')
      }
    })

    // 4. WORKFLOW & RBAC
    await test('4. RBAC & CRM Workflow: Role enforcement, assignments, notes, follow-ups & verified slots', async () => {
      const docBlocked = await fetch(`${BASE}/api/enquiries/${consultId}`, { headers: { Cookie: docCookie } })
      assert.strictEqual(docBlocked.status, 403)

      const coordUsers = await fetch(`${BASE}/api/admin/users`, { headers: { Cookie: coordCookie } })
      assert.strictEqual(coordUsers.status, 403)

      const patchRes = await fetch(`${BASE}/api/enquiries/${consultId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({ status: 'CONTACTED', assignedToId: docUser.id }),
      })
      assert.strictEqual(patchRes.status, 200)

      const docAllowed = await fetch(`${BASE}/api/enquiries/${consultId}`, { headers: { Cookie: docCookie } })
      assert.strictEqual(docAllowed.status, 200)
      const docJson = await docAllowed.json()
      assert(docJson.data.message.includes(`Confidential medical history ${runTag}`))

      const coordClin = await fetch(`${BASE}/api/admin/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({ targetType: 'CONSULTATION', targetId: consultId, content: 'x', isClinical: true }),
      })
      assert.strictEqual(coordClin.status, 403)

      const docClin = await fetch(`${BASE}/api/admin/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: docCookie },
        body: JSON.stringify({
          targetType: 'CONSULTATION',
          targetId: consultId,
          content: 'Clinical suitability reviewed cleanly.',
          isClinical: true,
        }),
      })
      assert.strictEqual(docClin.status, 201)

      const unverifiedConf = await fetch(`${BASE}/api/admin/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({
          enquiryId: consultId,
          scheduledStart: new Date(Date.now() + 86400000).toISOString(),
          consultationFormat: 'IN_PERSON_DUBAI',
          status: 'CONFIRMED',
          verifiedBooked: false,
        }),
      })
      assert.strictEqual(unverifiedConf.status, 400)

      const verifiedBook = await fetch(`${BASE}/api/admin/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({
          enquiryId: consultId,
          scheduledStart: new Date(Date.now() + 86400000).toISOString(),
          consultationFormat: 'IN_PERSON_DUBAI',
          verifiedBooked: true,
          bookingReference: `FMC-${runTag}`,
          status: 'CONFIRMED',
        }),
      })
      assert.strictEqual(verifiedBook.status, 201)

      const fuRes = await fetch(`${BASE}/api/admin/follow-ups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({
          targetType: 'CONSULTATION',
          targetId: consultId,
          scheduledAt: new Date(Date.now() + 43200000).toISOString(),
          contactMethod: 'WhatsApp',
          notes: 'Confirm visit details',
        }),
      })
      assert.strictEqual(fuRes.status, 201)

      const readRes = await fetch(`${BASE}/api/contact/${confId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
        body: JSON.stringify({ isRead: true, assignedToId: docUser.id }),
      })
      assert.strictEqual(readRes.status, 200)
    })

    // 5. ADMIN USER MANAGEMENT & DEACTIVATION (Invitation Flow)
    await test('5. Admin User Invitation, Activation & Deactivation terminates active session immediately', async () => {
      const createRes = await fetch(`${BASE}/api/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({
          name: 'Temp Nurse',
          email: `temp.nurse.${runTag}@example.test`,
          role: 'COORDINATOR',
        }),
      })
      assert.strictEqual(createRes.status, 201)
      const created = await createRes.json()
      createdUserIds.push(created.data.id)
      assert.strictEqual(created.data.isActive, false)

      // Accept invite via captured mock email link (no permanent plaintext password set by admin)
      const inviteEmail = sentEmails.find(
        (e) => Array.isArray(e.to) && e.to.includes(created.data.email) && e.subject.includes('Invitation')
      )
      assert(inviteEmail, 'Staff invitation email must be dispatched')
      const tokenMatch = inviteEmail.text.match(/token=([a-f0-9]+)/i)
      assert(tokenMatch, 'Invite email must include activation token URL')

      const acceptRes = await fetch(`${BASE}/api/auth/accept-invite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: tokenMatch[1],
          password: 'TempNurse#2026!Secure',
          confirmPassword: 'TempNurse#2026!Secure',
        }),
      })
      assert.strictEqual(acceptRes.status, 200)

      const nurseLogin = await loginAs(created.data.email, 'TempNurse#2026!Secure')
      assert.strictEqual(nurseLogin.res.status, 200)

      const deact = await fetch(`${BASE}/api/admin/users/${created.data.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ isActive: false }),
      })
      assert.strictEqual(deact.status, 200)

      const blockedMe = await fetch(`${BASE}/api/auth/me`, {
        headers: { Cookie: nurseLogin.cookie },
      })
      assert.strictEqual(blockedMe.status, 401)
    })

    // 6. EMAIL RETRY & DEDUPLICATION VERIFICATION
    await test('6. Email Notification Retry succeeds & enforces duplicate notification prevention', async () => {
      const failedClinicLog = await prisma.emailNotificationLog.findFirst({
        where: { contactMessageId: confId, recipientRole: 'CLINIC' },
      })
      assert(failedClinicLog && failedClinicLog.status === 'FAILED')

      const preCount = sentEmails.length
      const retryRes = await fetch(`${BASE}/api/admin/email-logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ logId: failedClinicLog.id }),
      })
      assert.strictEqual(retryRes.status, 200)
      const retryJson = await retryRes.json()
      assert.strictEqual(retryJson.result.status, 'SENT')
      assert.strictEqual(sentEmails.length, preCount + 1)

      // Check delivered alert omits confidential body!
      const deliveredClinicEmail = sentEmails[sentEmails.length - 1]
      assert(
        !deliveredClinicEmail.html.includes(`Top secret surgical scar inquiry ${runTag}`),
        'Confidential query alert email must NOT include full confidential message body'
      )

      // Calling retry again MUST NOT dispatch a duplicate email
      const dedupeRes = await fetch(`${BASE}/api/admin/email-logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: superCookie },
        body: JSON.stringify({ logId: failedClinicLog.id }),
      })
      const dedupeJson = await dedupeRes.json()
      assert.strictEqual(dedupeJson.result.status, 'ALREADY_SENT')
      assert.strictEqual(sentEmails.length, preCount + 1, 'Duplicate notification prevented cleanly')
    })
  } finally {
    if (createdEnquiryIds.length) {
      await prisma.appointmentEnquiry.deleteMany({ where: { id: { in: createdEnquiryIds } } })
    }
    if (createdContactIds.length) {
      await prisma.contactMessage.deleteMany({ where: { id: { in: createdContactIds } } })
    }
    if (createdUserIds.length) {
      await prisma.auditLog.deleteMany({ where: { performedBy: { in: createdUserIds } } })
      await prisma.adminUser.deleteMany({ where: { id: { in: createdUserIds } } })
    }
    await prisma.$disconnect()
    server.kill('SIGTERM')
    await new Promise((resolve) => mockResend.close(resolve))
  }

  console.log('\n------------------------------------------------------------------')
  console.log(`CRM INTEGRATION TESTS: TOTAL=${passed + failed} | PASSED=${passed} | FAILED=${failed}`)
  console.log('------------------------------------------------------------------\n')
  if (failed > 0) process.exit(1)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
