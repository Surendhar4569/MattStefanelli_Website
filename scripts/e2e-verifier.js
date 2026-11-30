const assert = require('assert')

const BASE_URL = 'http://localhost:3000'

async function runE2EVerification() {
  console.log('====================================================')
  console.log('DR. MATT STEFANELLI WEBSITE — LIVE E2E VERIFICATION')
  console.log(`Target: ${BASE_URL}`)
  console.log('====================================================\n')

  let passed = 0
  let failed = 0

  async function checkRoute(name, path, expectedStrings = []) {
    try {
      const url = `${BASE_URL}${path}`
      const res = await fetch(url)
      assert.strictEqual(
        res.status,
        200,
        `Expected status 200 for ${path}, received ${res.status}`
      )
      const text = await res.text()

      for (const expected of expectedStrings) {
        // Accept either literal or HTML entity &amp;
        const altExpected = expected.replace('&', '&amp;')
        const found = text.includes(expected) || text.includes(altExpected)
        assert(
          found,
          `Route ${path} must include expected content: "${expected}"`
        )
      }

      console.log(`[PASS] ${name} (${path}) - 200 OK`)
      passed++
    } catch (err) {
      console.error(`[FAIL] ${name} (${path})`)
      console.error(err.message)
      failed++
    }
  }

  // 1. Public Pages Inspection
  await checkRoute('1. Homepage', '/', [
    'Dr. Matt Stefanelli',
    'French Aesthetic Mastery',
    'CFCPRE',
    'FEBOPRAS',
    'FMC Medical Center',
    'Villa 5, Al Wasl Road, Umm Suqeim 3',
    '+971 52 210 0080',
    'French Touch in Dubai',
  ])

  await checkRoute('2. About Page', '/about', [
    'Dr. Matt Stefanelli',
    'MD (France)',
    'CFCPRE',
    'FEBOPRAS',
    'Chronological Career Journey',
    '2005',
    '2026',
    'WORLDPLAST Charity Foundation',
  ])

  await checkRoute('3. Treatments Catalogue', '/treatments', [
    'Treatment Catalogue',
    'Face Surgery',
    'Non-Surgical Facial Treatments',
    'Breast Surgery',
    'Buttock Surgery',
    'Body Contouring',
    'Body Fillers and Contouring',
    'Female Intimate Surgery',
    'Male Intimate Surgery',
    'Energy-Based Treatments',
    'Reconstructive Surgery',
  ])

  await checkRoute('3b. Treatment Category Landing Page', '/treatments/face-surgery', [
    'Face Surgery',
    'Deep Plane & SMAS Facelift',
    'In-Depth Procedure Guide',
    'Consult Dr. Matt Stefanelli',
  ])

  await checkRoute('3c. Individual Procedure Deep-Dive Page', '/treatments/face-surgery/facelift-dubai', [
    'Deep Plane & SMAS Facelift',
    'Anatomical Approach',
    'Who is an Ideal Candidate',
    'Expected Recovery Timeline',
    'FAQs about',
  ])

  await checkRoute('4. Research & Publications', '/research-publications', [
    'Research & Publications',
    '15754711', // PMID 1
    '42044304', // PMID 14 (GRAFT Score)
    'Dynamic Definition Liposculpture',
    'PubMed',
    'Beustes-Stefanelli M',
  ])

  await checkRoute('5. Education & Global', '/education', [
    'Education & International Activities',
    'iClass Anatomy',
    'IDISSECT Dubai',
    'WORLDPLAST Charity Foundation',
  ])

  await checkRoute('6. Patient Stories', '/patient-stories', [
    'Patient Stories & Verified Reviews',
    'Clinics on Call',
    'Sarah M.',
    'Fatimah A.',
    'UAE Federal Decree-Law No. 45 of 2021',
  ])

  await checkRoute('7. Contact Page', '/contact', [
    'FMC Medical Center',
    'Villa 5, Al Wasl Road, Umm Suqeim 3',
    '+971 52 210 0080',
    'drmattstefanelli@gmail.com',
    '25.1379751',
    '55.203172',
  ])

  await checkRoute('8. Book Consultation Page', '/book-consultation', [
    'Consultation',
    'Full Legal Name',
    'Treatment of Interest',
    'In-Person Consultation (FMC Medical Center, Dubai)',
    'Online Video Consultation',
    'UAE Federal Decree-Law No. 45 of 2021',
  ])

  await checkRoute('9. Privacy Policy', '/privacy-policy', [
    'Privacy Policy',
    'Federal Decree-Law No. 45 of 2021',
    'FMC Medical Center',
  ])

  await checkRoute('10. Terms of Use', '/terms', [
    'Terms of Use & Medical Disclaimer',
    'Medical Disclaimer',
  ])

  await checkRoute('11. Patient Consent Protocol', '/consent', [
    'Patient Consent Protocol',
    'UAE PDPL',
  ])

  await checkRoute('12. XML Sitemap', '/sitemap.xml', [
    '<urlset',
    'https://drmattstefanelli.com',
    '/treatments',
    '/research-publications',
  ])

  await checkRoute('13. Robots Directives', '/robots.txt', [
    'User-Agent: *',
    'Disallow: /api/',
    'Sitemap:',
  ])

  // 14. Form Submission Verification: POST /api/enquiries
  try {
    const enqPayload = {
      fullName: 'Elena Vance (E2E Test)',
      email: 'elena.vance@example.com',
      phone: '+971 50 111 2222',
      whatsapp: '+971 50 111 2222',
      country: 'United Arab Emirates',
      preferredContactMethod: 'WhatsApp',
      preferredLanguage: 'en',
      treatmentId: 'facelift',
      consultationType: 'IN_PERSON_DUBAI',
      preferredDate: '2026-12-20',
      preferredTime: 'Morning (10:00 - 13:00)',
      message: 'Automated E2E test verifying appointment triage workflow.',
      consentAgreed: true,
    }

    const enqRes = await fetch(`${BASE_URL}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enqPayload),
    })

    assert.strictEqual(enqRes.status, 201, 'Enquiry submission must return 201')
    const enqData = await enqRes.json()
    assert(enqData.success === true, 'Response must indicate success: true')
    assert(enqData.enquiryId, 'Must return generated enquiryId')
    console.log(`[PASS] 14. Live Consultation Enquiry Submission (ID: ${enqData.enquiryId})`)
    passed++
  } catch (err) {
    console.error(`[FAIL] 15. Live Consultation Enquiry Submission: ${err.message}`)
    failed++
  }

  // 16. Contact Message Submission: POST /api/contact
  try {
    const contactPayload = {
      fullName: 'Dr. Jean Dupont',
      email: 'jean.dupont@academic.fr',
      phone: '+33 6 98 76 54 32',
      subject: 'iClass Anatomy Cadaver Workshop Inquiry',
      message: 'Inquiring regarding upcoming Paris / Dubai cadaver workshop dates.',
    }

    const contactRes = await fetch(`${BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactPayload),
    })

    assert.strictEqual(contactRes.status, 201, 'Contact submission must return 201')
    const contactData = await contactRes.json()
    assert(contactData.success === true, 'Contact response must indicate success: true')
    console.log(`[PASS] 16. Live Contact Form Submission (ID: ${contactData.messageId})`)
    passed++
  } catch (err) {
    console.error(`[FAIL] 15. Live Contact Form Submission: ${err.message}`)
    failed++
  }

  console.log('\n----------------------------------------------------')
  console.log(`TOTAL CHECKS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`)
  console.log('----------------------------------------------------\n')

  if (failed > 0) {
    process.exit(1)
  }
}

runE2EVerification().catch((err) => {
  console.error('Fatal E2E crash:', err)
  process.exit(1)
})
