const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const fs = require('fs')
const path = require('path')

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding Dr. Matt Stefanelli Medical Database...')

  // 1. Seed Admin User
  const passwordHash = await bcrypt.hash('Stefanelli2026!#', 10)
  const admin = await prisma.adminUser.upsert({
    where: { email: 'admin@drstefanelli.com' },
    update: {},
    create: {
      email: 'admin@drstefanelli.com',
      passwordHash,
      name: 'Medical Concierge Admin',
      role: 'SUPER_ADMIN',
    },
  })
  console.log(`Created admin: ${admin.email}`)

  // 2. Seed Publications (All 14)
  const publicationsData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../data/publications.json'), 'utf8')
  )
  for (const pub of publicationsData) {
    await prisma.publication.upsert({
      where: { pmid: pub.pmid },
      update: {
        year: pub.year,
        title: pub.title,
        authors: pub.authors,
        journal: pub.journal,
        volume: pub.volume,
        pubmedUrl: pub.pubmedUrl,
        category: pub.category,
        tags: JSON.stringify(pub.tags),
        doctorAffiliationNote: pub.doctorAffiliationNote,
      },
      create: {
        id: pub.id,
        year: pub.year,
        title: pub.title,
        authors: pub.authors,
        journal: pub.journal,
        volume: pub.volume,
        pmid: pub.pmid,
        pubmedUrl: pub.pubmedUrl,
        category: pub.category,
        tags: JSON.stringify(pub.tags),
        doctorAffiliationNote: pub.doctorAffiliationNote,
      },
    })
  }
  console.log(`Seeded ${publicationsData.length} scientific publications`)

  // 3. Clear and Re-seed Treatment Categories and Treatments
  await prisma.treatment.deleteMany({})
  await prisma.treatmentCategory.deleteMany({})

  const treatmentsData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../data/treatments.json'), 'utf8')
  )
  let treatmentCount = 0
  for (let i = 0; i < treatmentsData.length; i++) {
    const cat = treatmentsData[i]
    await prisma.treatmentCategory.create({
      data: {
        id: cat.id,
        slug: cat.slug,
        name: cat.name,
        nameFr: cat.nameFr,
        tagline: cat.tagline,
        description: cat.description,
        sortOrder: i,
      },
    })

    for (const proc of cat.procedures) {
      treatmentCount++
      const uniqueId = `${cat.slug}__${proc.id}`
      await prisma.treatment.create({
        data: {
          id: uniqueId,
          slug: proc.slug,
          categorySlug: cat.slug,
          title: proc.title,
          titleFr: proc.titleFr,
          overview: proc.overview,
          addresses: proc.addresses,
          candidate: proc.candidate,
          consultationProcess: proc.consultationProcess,
          recovery: proc.recovery,
          risks: proc.risks,
          faqJson: JSON.stringify(proc.faq || []),
          isApprovedByDoctor: true,
        },
      })
    }
  }
  console.log(`Seeded all ${treatmentsData.length} categories and ${treatmentCount} procedures`)

  // 4. Seed Timeline Milestones
  const timelineData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../data/timeline.json'), 'utf8')
  )
  for (let i = 0; i < timelineData.length; i++) {
    const item = timelineData[i]
    const milestoneId = `milestone-${i + 1}`
    await prisma.professionalMilestone.upsert({
      where: { id: milestoneId },
      update: {
        year: item.year,
        title: item.title,
        organization: item.organization,
        location: item.location,
        category: item.category,
        description: item.description,
        isVerified: item.verified,
      },
      create: {
        id: milestoneId,
        year: item.year,
        title: item.title,
        organization: item.organization,
        location: item.location,
        category: item.category,
        description: item.description,
        isVerified: item.verified,
      },
    })
  }
  console.log(`Seeded ${timelineData.length} timeline milestones`)

  // 5. Seed Verified Reviews (Clinics on Call)
  const existingStories = await prisma.patientStory.count()
  if (existingStories === 0) {
    const patientStories = [
      {
        patientName: 'Sarah M.',
        patientLocation: 'Canada',
        procedureName: 'French Butt Reshaping / Buttock Contouring',
        procedureSlug: 'french-butt-reshaping-dubai',
        rating: 4.5,
        reviewText:
          'Traveled from Canada specifically to see Dr. Matt Stefanelli in Dubai. His anatomical explanation before surgery put all my anxieties at ease. The waist-to-hip contouring looks so natural and European.',
        storyType: 'CLINICS_ON_CALL',
        hasWrittenConsent: true,
        isApprovedForWeb: true,
        reviewDate: 'February 2024',
      },
      {
        patientName: 'Fatimah A.',
        patientLocation: 'United Arab Emirates',
        procedureName: 'Facial Harmonization & Dermal Fillers',
        procedureSlug: 'dermal-fillers-dubai',
        rating: 5.0,
        reviewText:
          'Dr. Matt has an incredible aesthetic eye. He explained where my facial fat had shifted and restored my cheeks and jawline without me looking overdone. True French Touch.',
        storyType: 'CLINICS_ON_CALL',
        hasWrittenConsent: true,
        isApprovedForWeb: true,
        reviewDate: 'January 2024',
      },
    ]
    for (const story of patientStories) {
      await prisma.patientStory.create({ data: story })
    }
    console.log(`Seeded verified patient reviews`)
  }

  // 6. Seed Clinic Settings
  const settings = [
    { key: 'clinic_name', value: 'FMC Medical Center' },
    { key: 'clinic_address', value: 'Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE' },
    { key: 'clinic_phone', value: '+971 52 210 0080' },
    { key: 'clinic_whatsapp', value: '+971 52 210 0080' },
    { key: 'clinic_email', value: 'drmattstefanelli@gmail.com' },
    { key: 'operating_hours', value: 'Saturday – Thursday: 10:00 – 20:00 | Friday: Closed' },
    { key: 'hospital_surgical_venue', value: 'Quttainah Specialized Hospital, Dubai' },
  ]
  for (const set of settings) {
    await prisma.websiteSetting.upsert({
      where: { key: set.key },
      update: { value: set.value },
      create: { key: set.key, value: set.value },
    })
  }
  console.log(`Seeded website settings`)

  console.log('Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
