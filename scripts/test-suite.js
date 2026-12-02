const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const assert = require('assert')
const fs = require('fs')
const path = require('path')

// Load .env.local cleanly without exposing secret values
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
const JWT_SECRET = process.env.JWT_SECRET

async function runTestSuite() {
  console.log('====================================================')
  console.log('DR. MATT STEFANELLI WEBSITE — CORE TEST SUITE')
  console.log('====================================================\n')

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

  // 1. Database Connection & RBAC Schema Verification
  await test('1. Database connectivity, admin user & RBAC roles verification', async () => {
    assert(JWT_SECRET && JWT_SECRET.length >= 16, 'JWT_SECRET must be set in environment')
    const admins = await prisma.adminUser.findMany({ take: 5 })
    assert(admins.length >= 1, 'At least one staff account must exist')
    const roles = await prisma.role.findMany({ include: { permissions: true } })
    assert.strictEqual(roles.length, 3, 'SUPER_ADMIN, COORDINATOR, and DOCTOR roles must exist')
  })

  // 2. All 14 Research Publications Verification
  await test('2. All 14 Publications present with valid PMIDs and links', async () => {
    const publications = await prisma.publication.findMany({
      orderBy: { year: 'asc' },
    })
    assert.strictEqual(publications.length, 14, 'Must have exactly 14 peer-reviewed publications')

    const requiredPMIDs = [
      '15754711', // 2005 Forearm melanoma
      '18037220', // 2008 Dorsal distal skin defects
      '18433080', // 2008 Scaphoid K-wire
      '24025673', // 2015 MNT flap
      '25003418', // 2016 PHAT flap
      '33026745', // 2020 COVID-19 frontline workers
      '36776584', // 2023 Dynamic Definition Part I: Back
      '36733949', // 2023 Dynamic Definition Part II: Lower Limb
      '36733948', // 2023 Dynamic Definition Part III: Arms
      '38444188', // 2024 PDO necklines
      '38525493', // 2024 Ultrasound-guided jawline fat transfer
      '40874068', // 2025 Back contour definition
      '40800044', // 2025 Adipose graft infection prevention
      '42044304', // 2026 GRAFT Score
    ]

    for (const pmid of requiredPMIDs) {
      const found = publications.find((p) => p.pmid === pmid)
      assert(found, `Publication with PMID ${pmid} must exist in database`)
      assert(
        found.pubmedUrl.includes(pmid),
        `PubMed URL must point to https://pubmed.ncbi.nlm.nih.gov/${pmid}/`
      )
    }
  })

  // 3. Treatment Catalogue Completeness (All 10 Categories)
  await test('3. Complete Treatment Catalogue with all 10 categories', async () => {
    const categories = await prisma.treatmentCategory.findMany()
    assert.strictEqual(categories.length, 10, 'Must have all 10 clinical treatment categories')

    const expectedCategorySlugs = [
      'face-surgery',
      'non-surgical-facial',
      'breast-surgery',
      'buttock-surgery',
      'body-contouring',
      'body-fillers-contouring',
      'female-intimate-surgery',
      'male-intimate-surgery',
      'energy-based-treatments',
      'reconstructive-surgery',
    ]

    for (const slug of expectedCategorySlugs) {
      const found = categories.find((c) => c.slug === slug)
      assert(found, `Category ${slug} must be present in database`)
    }

    const treatments = await prisma.treatment.findMany()
    assert(treatments.length >= 48, 'Must have at least 48 documented procedures')

    // Verify key landmark procedures
    const signatureSlugs = [
      'french-butt-reshaping-dubai',
      'high-definition-liposculpture-dubai',
      'facelift-dubai',
      'mnt-flap-reconstruction-dubai',
      'phat-flap-reconstruction-dubai',
    ]
    for (const sigSlug of signatureSlugs) {
      const found = treatments.find((t) => t.slug === sigSlug)
      assert(found, `Signature procedure ${sigSlug} must be present`)
    }
  })

  // 4. Appointment Enquiry Processing & Workflow Validation
  await test('4. Appointment Enquiry creation, validation and status flow', async () => {
    const testEnquiry = await prisma.appointmentEnquiry.create({
      data: {
        fullName: 'Test Verification Patient',
        email: 'patient.test@drstefanelli.com',
        phone: '+971 50 999 8888',
        country: 'United Arab Emirates',
        preferredContactMethod: 'WhatsApp',
        treatmentName: 'Deep Plane & SMAS Facelift',
        categorySlug: 'face-surgery',
        consultationType: 'IN_PERSON_DUBAI',
        preferredDate: '2026-12-15',
        preferredTime: 'Morning (10:00 - 13:00)',
        message: 'Automated test enquiry for clinical triage',
        consentAgreed: true,
        status: 'PENDING_REVIEW',
      },
    })

    assert(testEnquiry.id, 'Enquiry should have generated cuid')
    assert.strictEqual(testEnquiry.status, 'PENDING_REVIEW')

    // Update status to CONTACTED
    const updated = await prisma.appointmentEnquiry.update({
      where: { id: testEnquiry.id },
      data: {
        status: 'CONTACTED',
        coordinatorNotes: 'Patient contacted via WhatsApp; medical history requested.',
      },
    })
    assert.strictEqual(updated.status, 'CONTACTED')

    // Clean up test entry
    await prisma.appointmentEnquiry.delete({ where: { id: testEnquiry.id } })
  })

  // 5. Auth Token Creation & Verification
  await test('5. Admin JWT Token generation and verification', () => {
    const payload = {
      userId: 'test-admin-id',
      email: 'admin@drstefanelli.com',
      role: 'SUPER_ADMIN',
      name: 'Medical Concierge',
    }
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' })
    const decoded = jwt.verify(token, JWT_SECRET)
    assert.strictEqual(decoded.email, payload.email)
    assert.strictEqual(decoded.role, payload.role)
  })

  // 6. Verified Patient Reviews & Consent Record Check
  await test('6. Patient Testimonials check with consent flags', async () => {
    const stories = await prisma.patientStory.findMany()
    assert(stories.length >= 2, 'Verified reviews from Clinics on Call must be present')
    for (const story of stories) {
      assert(story.hasWrittenConsent, 'Patient stories must have consent flag true')
      assert(story.isApprovedForWeb, 'Patient stories must be approved for web')
    }
  })

  // 7. Clinic Settings & Address Verification
  await test('7. Clinic address and contact information verification', async () => {
    const clinicAddress = await prisma.websiteSetting.findUnique({
      where: { key: 'clinic_address' },
    })
    assert(clinicAddress, 'Clinic address setting must exist')
    assert(clinicAddress.value.includes('Villa 5, Al Wasl Road, Umm Suqeim 3'))

    const clinicWhatsApp = await prisma.websiteSetting.findUnique({
      where: { key: 'clinic_whatsapp' },
    })
    assert(clinicWhatsApp, 'Clinic WhatsApp setting must exist')
    assert.strictEqual(clinicWhatsApp.value, '+971 52 210 0080')
  })

  console.log('\n----------------------------------------------------')
  console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`)
  console.log('----------------------------------------------------\n')

  await prisma.$disconnect()

  if (failed > 0) {
    process.exit(1)
  }
}

runTestSuite().catch((err) => {
  console.error('Test suite runner crashed:', err)
  process.exit(1)
})
