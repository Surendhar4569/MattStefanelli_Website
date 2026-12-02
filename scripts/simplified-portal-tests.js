/**
 * Complete End-to-End Integration & Browser UI Test Suite (17 Section-15 Cases)
 * for Simplified Single-Super-Admin Portal against live PostgreSQL + Next.js production server.
 *
 * Preserves all existing historical enquiry records cleanly and restores initial pre-setup state.
 */
const assert = require('assert')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const { spawn } = require('child_process')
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
const PORT = 3015
const BASE = `http://localhost:${PORT}`
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'

// Refuse accidental execution against the live clinic database
const activeDbUrl = process.env.DATABASE_URL || ''
if (!/[_\/-]test(?:\?|$)/i.test(activeDbUrl)) {
  console.error('REFUSED: Integration suite must run ONLY against a disposable test database (database name ending with _test/-test).')
  process.exit(1)
}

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
  throw new Error('Test server failed to respond on port 3015')
}

async function waitForPortJson(port, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`)
      if (res.ok) return await res.json()
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('Edge CDP did not respond')
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl)
    this.nextId = 1
    this.pending = new Map()
    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = resolve
      this.ws.onerror = reject
    })
    this.ws.onmessage = (evt) => {
      const msg = JSON.parse(evt.data)
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) reject(new Error(msg.error.message))
        else resolve(msg.result)
      }
    }
  }
  async send(method, params = {}) {
    await this.ready
    const id = this.nextId++
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }
  close() {
    this.ws.close()
  }
}

async function run() {
  console.log('========================================================================')
  console.log('SIMPLIFIED ADMIN PORTAL — 17-CASE POSTGRESQL & BROWSER VERIFICATION')
  console.log('========================================================================\n')

  const initialEnqCount = await prisma.appointmentEnquiry.count({ where: { deletedAt: null } })
  const initialMsgCount = await prisma.contactMessage.count({ where: { deletedAt: null } })
  const preExistingSuperCount = await prisma.adminUser.count({ where: { role: 'SUPER_ADMIN' } })

  if (preExistingSuperCount > 0) {
    console.error('REFUSED: Existing SUPER_ADMIN found. Run against a pre-setup database or clean test DB.')
    process.exit(1)
  }

  const runTag = crypto.randomBytes(4).toString('hex')
  const superEmail = `portal.super.${runTag}@test.example`
  const superPass = 'PortalSuper#2026!Pass'
  const newPass = 'PortalReset#2026!Pass'

  const createdEnqIds = []
  const createdMsgIds = []
  let nextServer
  let edgeProcess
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
    const nextBin = path.join(__dirname, '..', 'node_modules', 'next', 'dist', 'bin', 'next')
    nextServer = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
      cwd: path.join(__dirname, '..'),
      env: { ...process.env, NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: BASE, EMAIL_API_KEY: '' },
      shell: false,
      stdio: 'ignore',
    })
    await waitForServer()

    const rawSetup = crypto.randomBytes(32).toString('hex')
    await prisma.setupToken.create({
      data: { tokenHash: sha256(rawSetup), label: 'portal-test', expiresAt: new Date(Date.now() + 600_000) },
    })

    // 1. Setup + Super Admin Login + Production Cookie Security
    let sessionCookie = ''
    let rawCookieHeader = ''
    await test('1. First-time Super Admin setup, Login & Production Secure Cookie flags succeed cleanly', async () => {
      const setupRes = await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({
          name: 'Clinic Director',
          email: superEmail,
          password: superPass,
          confirmPassword: superPass,
          setupToken: rawSetup,
        }),
      })
      assert.strictEqual(setupRes.status, 201)

      const loginRes = await fetch(`${BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ email: superEmail, password: superPass }),
      })
      assert.strictEqual(loginRes.status, 200)
      rawCookieHeader = (loginRes.headers.getSetCookie?.()[0] || loginRes.headers.get('set-cookie') || '')
      assert(/HttpOnly/i.test(rawCookieHeader), 'Must include HttpOnly flag')
      assert(/SameSite=Lax/i.test(rawCookieHeader), 'Must include SameSite=Lax flag')
      assert(/;\s*Secure(?:;|$)/i.test(rawCookieHeader), 'Production cookie must enforce Secure flag')
      assert(/Path=\//i.test(rawCookieHeader), 'Must include Path=/')
      sessionCookie = rawCookieHeader.split(';')[0]
    })

    // 2 & 13. Unauthorized access redirection & protection
    await test('2 & 13. Unauthorized access redirects /admin/dashboard & rejects confidential/enquiry APIs (401)', async () => {
      const dashPage = await fetch(`${BASE}/admin/dashboard`, { redirect: 'manual' })
      assert.strictEqual(dashPage.status, 307)
      assert(dashPage.headers.get('location').includes('/admin/login'))

      for (const ep of ['/api/admin/dashboard', '/api/enquiries', '/api/contact']) {
        const res = await fetch(`${BASE}${ep}`)
        assert.strictEqual(res.status, 401)
      }
    })

    // 4, 5, 6, 17. Public form submissions (no Resend needed, saved as NEW)
    let newConsultId = ''
    let newConfId = ''
    let newGeneralId = ''

    await test('4, 5, 6 & 17. Public Consultation, Confidential & General Contact forms enforce strict validation & encrypt sensitive messages at rest', async () => {
      const badConsentRes = await fetch(`${BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({
          fullName: `Bad Consent ${runTag}`,
          email: `bad.${runTag}@patient.test`,
          phone: '+971504445566',
          enquiryType: 'CONFIDENTIAL_QUERY',
          subject: 'Consent Check',
          message: 'Should be rejected when consentAgreed is false',
          consentAgreed: false,
        }),
      })
      assert.strictEqual(badConsentRes.status, 400)

      const conRes = await fetch(`${BASE}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({
          fullName: `Layla Consult ${runTag}`,
          email: `layla.${runTag}@patient.test`,
          phone: '+971501112233',
          treatmentId: 'facelift-dubai',
          preferredDate: '2026-12-20',
          message: 'Consultation question from patient',
          consentAgreed: true,
        }),
      })
      assert.strictEqual(conRes.status, 201)
      const conJson = await conRes.json()
      assert(/^MS-CON-\d{6}-[0-9A-Z]{5}$/.test(conJson.referenceCode))
      newConsultId = conJson.enquiryId
      createdEnqIds.push(newConsultId)

      const confRes = await fetch(`${BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({
          fullName: `Amira Conf ${runTag}`,
          email: `amira.${runTag}@patient.test`,
          phone: '+971504445566',
          enquiryType: 'CONFIDENTIAL_QUERY',
          subject: 'Private Medical Question',
          message: 'Strictly confidential post-op query secret',
          consentAgreed: true,
        }),
      })
      assert.strictEqual(confRes.status, 201)
      const confJson = await confRes.json()
      assert(/^MS-CFQ-\d{6}-[0-9A-Z]{5}$/.test(confJson.referenceCode))
      newConfId = confJson.messageId
      createdMsgIds.push(newConfId)

      const genRes = await fetch(`${BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({
          fullName: `Omar Contact ${runTag}`,
          email: `omar.${runTag}@patient.test`,
          phone: '+971507778899',
          enquiryType: 'GENERAL_CONTACT',
          subject: 'Clinic Parking Hours',
          message: 'Asking about Thursday evening reception timing',
          consentAgreed: true,
        }),
      })
      assert.strictEqual(genRes.status, 201)
      const genJson = await genRes.json()
      assert(/^MS-CNT-\d{6}-[0-9A-Z]{5}$/.test(genJson.referenceCode))
      newGeneralId = genJson.messageId
      createdMsgIds.push(newGeneralId)

      // Verify stored ciphertext at rest in DB
      const dbEnq = await prisma.appointmentEnquiry.findUnique({ where: { id: newConsultId } })
      const dbConf = await prisma.contactMessage.findUnique({ where: { id: newConfId } })
      assert.strictEqual(dbEnq.isMessageEncrypted, true)
      assert(dbEnq.message.startsWith('enc:v1:') && !dbEnq.message.includes('Consultation question'))
      assert.strictEqual(dbConf.isEncrypted, true)
      assert(dbConf.message.startsWith('enc:v1:') && !dbConf.message.includes('Strictly confidential'))

      // Public pages return 200
      for (const pubRoute of ['/', '/treatments', '/book-consultation', '/contact']) {
        const pubRes = await fetch(`${BASE}${pubRoute}`)
        assert.strictEqual(pubRes.status, 200)
      }
    })

    // 3 & 14. Super Admin dashboard counts & existing records preserved
    await test('3 & 14. Dashboard returns accurate PostgreSQL card totals, preserves historical rows, and hides confidential body text', async () => {
      const dashRes = await fetch(`${BASE}/api/admin/dashboard`, { headers: { Cookie: sessionCookie } })
      assert.strictEqual(dashRes.status, 200)
      const dashText = await dashRes.text()
      assert(!dashText.includes('Strictly confidential post-op query secret'), 'Confidential body must never appear in dashboard preview')
      const dash = JSON.parse(dashText)
      assert.strictEqual(dash.cards.consultations.total, initialEnqCount + 1)
      assert.strictEqual(dash.cards.confidential.total + dash.cards.generalContact.total, initialMsgCount + 2)
    })

    // 7 & 10. Enquiry details, separation by type & search by name/email/phone
    await test('7 & 10. Details load properly, Confidential & General never mix, and Name/Email/Phone search works', async () => {
      const byPhone = await fetch(`${BASE}/api/enquiries?q=${encodeURIComponent('+971501112233')}`, {
        headers: { Cookie: sessionCookie },
      })
      const phoneJson = await byPhone.json()
      assert.strictEqual(phoneJson.count, 1)
      assert.strictEqual(phoneJson.data[0].id, newConsultId)
      assert.strictEqual(phoneJson.data[0].status, 'NEW')

      const confOnly = await fetch(`${BASE}/api/contact?enquiryType=CONFIDENTIAL_QUERY&q=${encodeURIComponent(runTag)}`, {
        headers: { Cookie: sessionCookie },
      })
      const confJson = await confOnly.json()
      assert.strictEqual(confJson.data.length, 1)
      assert.strictEqual(confJson.data[0].id, newConfId)

      const genOnly = await fetch(`${BASE}/api/contact?enquiryType=GENERAL_CONTACT&q=${encodeURIComponent(runTag)}`, {
        headers: { Cookie: sessionCookie },
      })
      const genJson = await genOnly.json()
      assert.strictEqual(genJson.data.length, 1)
      assert.strictEqual(genJson.data[0].id, newGeneralId)

      const confDetail = await fetch(`${BASE}/api/contact/${newConfId}`, { headers: { Cookie: sessionCookie } })
      const confDetJson = await confDetail.json()
      assert.strictEqual(confDetJson.data.message, 'Strictly confidential post-op query secret')
    })

    // 11 & 12. CSRF enforcement + Status transitions NEW -> CONTACTED -> CLOSED & historical CLOSED lookup
    await test('11 & 12. CSRF & Content-Type guards reject bad Origin/Referer/MIME & status transitions succeed', async () => {
      // Missing Origin & Referer -> 403
      const noOriginRes = await fetch(`${BASE}/api/enquiries/${newConsultId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
        body: JSON.stringify({ status: 'CONTACTED' }),
      })
      assert.strictEqual(noOriginRes.status, 403)

      // Cross-origin Origin -> 403
      const crossOriginRes = await fetch(`${BASE}/api/enquiries/${newConsultId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example', Cookie: sessionCookie },
        body: JSON.stringify({ status: 'CONTACTED' }),
      })
      assert.strictEqual(crossOriginRes.status, 403)

      // Missing Origin + invalid Referer -> 403
      const badRefRes = await fetch(`${BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Referer: 'https://evil.example/phish' },
        body: JSON.stringify({ email: superEmail, password: superPass }),
      })
      assert.strictEqual(badRefRes.status, 403)

      // Missing Origin + valid Referer -> passes CSRF check cleanly
      const validRefRes = await fetch(`${BASE}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Referer: `${BASE}/admin/forgot-password` },
        body: JSON.stringify({ email: superEmail }),
      })
      assert.strictEqual(validRefRes.status, 503) // reaches unconfigured-Resend guard, not 403 CSRF

      // Invalid Content-Type -> 415
      const badMimeRes = await fetch(`${BASE}/api/enquiries/${newConsultId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'text/plain', Origin: BASE, Cookie: sessionCookie },
        body: JSON.stringify({ status: 'CONTACTED' }),
      })
      assert.strictEqual(badMimeRes.status, 415)

      const badStatus = await fetch(`${BASE}/api/enquiries/${newConsultId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Origin: BASE, Cookie: sessionCookie },
        body: JSON.stringify({ status: 'CONSULTATION_SCHEDULED' }),
      })
      assert.strictEqual(badStatus.status, 400)

      for (const nextStatus of ['CONTACTED', 'CLOSED']) {
        const p1 = await fetch(`${BASE}/api/enquiries/${newConsultId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Origin: BASE, Cookie: sessionCookie },
          body: JSON.stringify({ status: nextStatus }),
        })
        assert.strictEqual(p1.status, 200)
        assert.strictEqual((await p1.json()).data.status, nextStatus)

        const p2 = await fetch(`${BASE}/api/contact/${newConfId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Origin: BASE, Cookie: sessionCookie },
          body: JSON.stringify({ status: nextStatus }),
        })
        assert.strictEqual(p2.status, 200)
        assert.strictEqual((await p2.json()).data.status, nextStatus)
      }

      const closedQuery = await fetch(`${BASE}/api/enquiries?status=CLOSED&q=${encodeURIComponent(runTag)}`, {
        headers: { Cookie: sessionCookie },
      })
      assert.strictEqual((await closedQuery.json()).data.length, 1)
    })

    // 8 & 9. Browser UI verification across Consultations, Confidential & General Contact (desktop + mobile)
    await test('8 & 9. Admin UI renders plain phone numbers, mailto links & ZERO tel:/Call buttons across all 3 enquiry sections', async () => {
      const userDataDir = path.join('C:\\Users\\raven\\.gemini\\antigravity\\brain\\683ed978-4856-4da6-bec7-dc8746da58a8\\scratch', 'edge-simple-' + runTag)
      fs.mkdirSync(userDataDir, { recursive: true })
      edgeProcess = spawn(
        EDGE_PATH,
        ['--headless=new', '--disable-gpu', '--remote-debugging-port=9233', `--user-data-dir=${userDataDir}`, '--no-first-run', 'about:blank'],
        { stdio: 'ignore' }
      )
      try {
        const pages = await waitForPortJson(9233)
        const target = pages.find((p) => p.type === 'page') || pages[0]
        const cdp = new CdpClient(target.webSocketDebuggerUrl)
        await cdp.send('Page.enable')
        await cdp.send('Network.enable')
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
        await cdp.send('Page.navigate', { url: `${BASE}/admin/login` })
        await new Promise((r) => setTimeout(r, 1200))
        await cdp.send('Runtime.evaluate', {
          awaitPromise: true,
          expression: `(async () => {
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            const e = document.querySelector('#login-email');
            const p = document.querySelector('#login-password');
            setter.call(e, ${JSON.stringify(superEmail)});
            e.dispatchEvent(new Event('input', { bubbles: true }));
            setter.call(p, ${JSON.stringify(superPass)});
            p.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('form button[type="submit"]').click();
          })()`,
        })
        for (let w = 0; w < 30; w++) {
          const chk = await cdp.send('Runtime.evaluate', { returnByValue: true, expression: 'location.pathname + "|" + document.querySelectorAll("aside nav a").length' })
          if (chk.result.value.startsWith('/admin/dashboard|4')) break
          await new Promise((r) => setTimeout(r, 250))
        }
        const dashUi = await cdp.send('Runtime.evaluate', {
          returnByValue: true,
          expression: `(() => ({
            path: location.pathname,
            navCount: document.querySelectorAll('aside nav a').length,
            cards: document.querySelectorAll('main a.group').length,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
          }))()`,
        })
        assert.strictEqual(dashUi.result.value.path, '/admin/dashboard')
        assert.strictEqual(dashUi.result.value.navCount, 4)
        assert.strictEqual(dashUi.result.value.cards, 3)
        assert.strictEqual(dashUi.result.value.overflow, false)

        const sectionChecks = [
          {
            url: `${BASE}/admin/enquiries/consultations?selected=${encodeURIComponent(newConsultId)}`,
            expectedPhone: '+971501112233',
            expectedEmail: `layla.${runTag}@patient.test`,
            shotName: 'verify_simple_consultations.png',
          },
          {
            url: `${BASE}/admin/enquiries/confidential?selected=${encodeURIComponent(newConfId)}`,
            expectedPhone: '+971504445566',
            expectedEmail: `amira.${runTag}@patient.test`,
          },
          {
            url: `${BASE}/admin/enquiries/contact?selected=${encodeURIComponent(newGeneralId)}`,
            expectedPhone: '+971507778899',
            expectedEmail: `omar.${runTag}@patient.test`,
          },
        ]

        for (const sec of sectionChecks) {
          await cdp.send('Page.navigate', { url: sec.url })
          await new Promise((r) => setTimeout(r, 1400))
          const secUi = await cdp.send('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              const bodyText = document.querySelector('main')?.innerText || '';
              const telCount = document.querySelectorAll('a[href^="tel:"]').length;
              const callBtns = Array.from(document.querySelectorAll('a, button')).filter(el => /^\\s*call(\\s+patient)?\\s*$/i.test(el.textContent || '')).length;
              const mailtoHref = document.querySelector('a[href^="mailto:"]')?.getAttribute('href') || '';
              return { bodyText, telCount, callBtns, mailtoHref, overflow: document.documentElement.scrollWidth > window.innerWidth };
            })()`,
          })
          assert.strictEqual(secUi.result.value.telCount, 0, `Expected 0 tel: links on ${sec.url}`)
          assert.strictEqual(secUi.result.value.callBtns, 0, `Expected 0 Call buttons on ${sec.url}`)
          assert(secUi.result.value.bodyText.includes(sec.expectedPhone), `Phone ${sec.expectedPhone} missing on ${sec.url}`)
          assert(secUi.result.value.mailtoHref.startsWith(`mailto:${sec.expectedEmail}?subject=`), `Invalid mailto on ${sec.url}`)
          assert.strictEqual(secUi.result.value.overflow, false, `Overflow detected on ${sec.url}`)

          if (sec.shotName) {
            const shot = await cdp.send('Page.captureScreenshot', { format: 'png' })
            fs.writeFileSync(`C:\\Users\\raven\\.gemini\\antigravity\\brain\\683ed978-4856-4da6-bec7-dc8746da58a8\\${sec.shotName}`, Buffer.from(shot.data, 'base64'))
          }
        }

        // Verify mobile responsive layout preserves readable phone without overflow
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })
        await cdp.send('Page.navigate', { url: `${BASE}/admin/enquiries/consultations?selected=${encodeURIComponent(newConsultId)}` })
        await new Promise((r) => setTimeout(r, 1200))
        const mobileCheck = await cdp.send('Runtime.evaluate', {
          returnByValue: true,
          expression: `(() => ({
            hasPhone: (document.querySelector('main')?.innerText || '').includes('+971501112233'),
            telCount: document.querySelectorAll('a[href^="tel:"]').length,
            mailtoOk: (document.querySelector('a[href^="mailto:"]')?.getAttribute('href') || '').startsWith('mailto:'),
            overflow: document.documentElement.scrollWidth > window.innerWidth,
          }))()`,
        })
        assert.strictEqual(mobileCheck.result.value.hasPhone, true)
        assert.strictEqual(mobileCheck.result.value.telCount, 0)
        assert.strictEqual(mobileCheck.result.value.mailtoOk, true)
        assert.strictEqual(mobileCheck.result.value.overflow, false)

        cdp.close()
      } finally {
        if (edgeProcess) edgeProcess.kill()
        try { fs.rmSync(userDataDir, { recursive: true, force: true }) } catch {}
      }
    })

    // 15 & 16. Logout, Forgot-Password Unconfigured Behavior, Role Enforcement & Recovery
    await test('15 & 16. Logout revokes session, reset-password rejects non-SUPER_ADMIN/inactive accounts, & recovery works without Resend', async () => {
      const logoutRes = await fetch(`${BASE}/api/auth/logout`, {
        method: 'POST',
        headers: { Origin: BASE, Cookie: sessionCookie },
      })
      assert.strictEqual(logoutRes.status, 200)
      const afterLogout = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: sessionCookie } })
      assert.strictEqual(afterLogout.status, 401)

      // Forgot-password reports Resend unavailable cleanly (503) instead of pretending email was sent
      const forgotCfgRes = await fetch(`${BASE}/api/auth/forgot-password`)
      assert.strictEqual(forgotCfgRes.status, 200)
      assert.strictEqual((await forgotCfgRes.json()).emailConfigured, false)

      const forgotRes = await fetch(`${BASE}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ email: superEmail }),
      })
      assert.strictEqual(forgotRes.status, 503)

      // New login before recovery
      const login2 = await fetch(`${BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ email: superEmail, password: superPass }),
      })
      const cookie2 = (login2.headers.getSetCookie?.()[0] || login2.headers.get('set-cookie') || '').split(';')[0]

      // Non-SUPER_ADMIN reset token must be rejected even with valid token record
      const coordUser = await prisma.adminUser.create({
        data: {
          email: `coord.${runTag}@test.example`,
          passwordHash: 'not-used',
          name: 'Coordinator',
          role: 'COORDINATOR',
          isActive: true,
        },
      })
      const rawCoordReset = crypto.randomBytes(32).toString('hex')
      await prisma.passwordResetToken.create({
        data: { userId: coordUser.id, tokenHash: sha256(rawCoordReset), isRecovery: true, expiresAt: new Date(Date.now() + 600_000) },
      })
      const coordResetGet = await fetch(`${BASE}/api/auth/reset-password?token=${rawCoordReset}`)
      assert.strictEqual(coordResetGet.status, 403)
      const coordResetPost = await fetch(`${BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ token: rawCoordReset, password: newPass, confirmPassword: newPass }),
      })
      assert.strictEqual(coordResetPost.status, 403)

      // Inactive SUPER_ADMIN token must be rejected
      const superRec = await prisma.adminUser.findUnique({ where: { email: superEmail } })
      const rawReset = crypto.randomBytes(32).toString('hex')
      await prisma.passwordResetToken.create({
        data: { userId: superRec.id, tokenHash: sha256(rawReset), isRecovery: true, expiresAt: new Date(Date.now() + 600_000) },
      })
      await prisma.adminUser.update({ where: { id: superRec.id }, data: { isActive: false } })
      const inactiveResetRes = await fetch(`${BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ token: rawReset, password: newPass, confirmPassword: newPass }),
      })
      assert.strictEqual(inactiveResetRes.status, 403)
      await prisma.adminUser.update({ where: { id: superRec.id }, data: { isActive: true } })

      const resetRes = await fetch(`${BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ token: rawReset, password: newPass, confirmPassword: newPass }),
      })
      assert.strictEqual(resetRes.status, 200)

      // Earlier session cookie2 is immediately revoked
      const postResetCheck = await fetch(`${BASE}/api/auth/me`, { headers: { Cookie: cookie2 } })
      assert.strictEqual(postResetCheck.status, 401)

      // Sign in cleanly with new password
      const login3 = await fetch(`${BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: BASE },
        body: JSON.stringify({ email: superEmail, password: newPass }),
      })
      assert.strictEqual(login3.status, 200)
    })
  } finally {
    try { if (nextServer) nextServer.kill() } catch {}
    try {
      if (createdEnqIds.length) await prisma.appointmentEnquiry.deleteMany({ where: { id: { in: createdEnqIds } } })
      if (createdMsgIds.length) await prisma.contactMessage.deleteMany({ where: { id: { in: createdMsgIds } } })
      await prisma.setupToken.deleteMany({})
      await prisma.auditLog.deleteMany({})
      await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@test.example' } } })
      await prisma.systemSetupState.upsert({
        where: { id: 'primary' },
        update: { isInitialized: false, initializedAt: null, initializedByUserId: null },
        create: { id: 'primary', isInitialized: false },
      })
    } catch {}
    await prisma.$disconnect()
  }

  console.log('\n------------------------------------------------------------------------')
  console.log(`SIMPLIFIED PORTAL TEST SUITE: PASSED=${passed} | FAILED=${failed}`)
  console.log('------------------------------------------------------------------------')
  if (failed > 0) process.exit(1)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
