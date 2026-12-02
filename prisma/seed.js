const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const fs = require('fs')
const path = require('path')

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

const RBAC_ROLES = [
  {
    name: 'SUPER_ADMIN',
    label: 'Super Admin',
    description: 'Full access to clinic CRM, staff accounts, roles, notification settings, and audit logs.',
    permissions: [
      'dashboard.view',
      'enquiries.read_all',
      'enquiries.read_assigned',
      'enquiries.update_status',
      'enquiries.assign',
      'enquiries.schedule_consultation',
      'enquiries.close',
      'enquiries.delete',
      'confidential.read',
      'confidential.manage',
      'followups.read',
      'followups.manage',
      'notes.internal',
      'notes.clinical',
      'users.manage',
      'roles.manage',
      'email.configure',
      'audit.read',
    ],
  },
  {
    name: 'COORDINATOR',
    label: 'Administrator / Clinic Coordinator',
    description: 'Manages incoming consultations, confidential triage, assignments, follow-ups, and verified scheduling.',
    permissions: [
      'dashboard.view',
      'enquiries.read_all',
      'enquiries.read_assigned',
      'enquiries.update_status',
      'enquiries.assign',
      'enquiries.schedule_consultation',
      'enquiries.close',
      'confidential.read',
      'confidential.manage',
      'followups.read',
      'followups.manage',
      'notes.internal',
    ],
  },
  {
    name: 'DOCTOR',
    label: 'Doctor',
    description: 'Reviews assigned consultation requests and confidential queries, adds clinical review notes, and updates consultation statuses.',
    permissions: [
      'dashboard.view',
      'enquiries.read_assigned',
      'enquiries.update_status',
      'enquiries.schedule_consultation',
      'confidential.read',
      'followups.read',
      'followups.manage',
      'notes.internal',
      'notes.clinical',
    ],
  },
]

const RBAC_PERMISSIONS = [
  { code: 'dashboard.view', label: 'View Dashboard', category: 'Dashboard' },
  { code: 'enquiries.read_all', label: 'View All Enquiries', category: 'Enquiries' },
  { code: 'enquiries.read_assigned', label: 'View Assigned Enquiries', category: 'Enquiries' },
  { code: 'enquiries.update_status', label: 'Update Enquiry Status', category: 'Enquiries' },
  { code: 'enquiries.assign', label: 'Assign Coordinators & Doctors', category: 'Enquiries' },
  { code: 'enquiries.schedule_consultation', label: 'Manage Consultations', category: 'Consultations' },
  { code: 'enquiries.close', label: 'Close Enquiries', category: 'Enquiries' },
  { code: 'enquiries.delete', label: 'Delete / Purge Enquiries', category: 'Privacy & Retention' },
  { code: 'confidential.read', label: 'View Confidential Messages', category: 'Confidential Queries' },
  { code: 'confidential.manage', label: 'Manage Confidential Queries', category: 'Confidential Queries' },
  { code: 'followups.read', label: 'View Follow-ups', category: 'Follow-ups' },
  { code: 'followups.manage', label: 'Record & Schedule Follow-ups', category: 'Follow-ups' },
  { code: 'notes.internal', label: 'Add Internal Coordinator Notes', category: 'Notes' },
  { code: 'notes.clinical', label: 'Add Clinical Review Notes', category: 'Notes' },
  { code: 'users.manage', label: 'Manage Staff Accounts', category: 'Administration' },
  { code: 'roles.manage', label: 'View Roles & Permissions', category: 'Administration' },
  { code: 'email.configure', label: 'View Email Delivery & Settings', category: 'Administration' },
  { code: 'audit.read', label: 'View Security Audit Logs', category: 'Administration' },
]

async function main() {
  console.log('Seeding Dr. Matt Stefanelli Medical Database...')

  // 1. Seed RBAC Permissions and Roles
  const permMap = {}
  for (const p of RBAC_PERMISSIONS) {
    const rec = await prisma.permission.upsert({
      where: { code: p.code },
      update: { label: p.label, category: p.category },
      create: p,
    })
    permMap[p.code] = rec.id
  }

  const roleMap = {}
  for (const r of RBAC_ROLES) {
    const roleRec = await prisma.role.upsert({
      where: { name: r.name },
      update: { label: r.label, description: r.description },
      create: { name: r.name, label: r.label, description: r.description, isSystem: true },
    })
    roleMap[r.name] = roleRec.id

    await prisma.rolePermission.deleteMany({ where: { roleId: roleRec.id } })
    for (const permCode of r.permissions) {
      if (permMap[permCode]) {
        await prisma.rolePermission.create({
          data: { roleId: roleRec.id, permissionId: permMap[permCode] },
        })
      }
    }
  }
  console.log('Seeded RBAC roles and permissions')

  // 2. Seed initial Admin User ONLY from environment variables (no committed hardcoded default credentials)
  const seedEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase()
  const seedPassword = process.env.SEED_ADMIN_PASSWORD?.trim()
  if (seedEmail && seedPassword) {
    const passwordHash = await bcrypt.hash(seedPassword, 12)
    await prisma.adminUser.upsert({
      where: { email: seedEmail },
      update: { roleId: roleMap.SUPER_ADMIN },
      create: {
        email: seedEmail,
        passwordHash,
        name: process.env.SEED_ADMIN_NAME?.trim() || 'Super Admin',
        role: 'SUPER_ADMIN',
        roleId: roleMap.SUPER_ADMIN,
        isActive: true,
      },
    })
    console.log(`Configured bootstrap admin account for ${seedEmail}`)
  } else {
    // Link any existing AdminUser rows to their normalized Role record without altering passwords
    const existingAdmins = await prisma.adminUser.findMany()
    for (const a of existingAdmins) {
      if (!a.roleId && roleMap[a.role]) {
        await prisma.adminUser.update({
          where: { id: a.id },
          data: { roleId: roleMap[a.role] },
        })
      }
    }
    console.log(`Preserved ${existingAdmins.length} existing admin account(s); set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create a new bootstrap admin.`)
  }

  // Backfill reference codes cleanly for any existing AppointmentEnquiry & ContactMessage rows
  const enqNoRef = await prisma.appointmentEnquiry.findMany({ where: { referenceCode: null } })
  for (let i = 0; i < enqNoRef.length; i++) {
    const item = enqNoRef[i]
    await prisma.appointmentEnquiry.update({
      where: { id: item.id },
      data: { referenceCode: `MS-CON-LEGACY-${String(i + 1).padStart(4, '0')}` },
    })
  }
  const msgNoRef = await prisma.contactMessage.findMany({ where: { referenceCode: null } })
  for (let i = 0; i < msgNoRef.length; i++) {
    const item = msgNoRef[i]
    await prisma.contactMessage.update({
      where: { id: item.id },
      data: {
        referenceCode: `MS-CFQ-LEGACY-${String(i + 1).padStart(4, '0')}`,
        isRead: item.status !== 'UNREAD',
        followUpStatus: item.status === 'REPLIED' ? 'CONTACTED' : item.status === 'READ' ? 'PENDING_REVIEW' : 'NEW',
      },
    })
  }

  // 3. Seed Publications (All 14)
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

  // 4. Re-seed Treatment Categories and Treatments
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
  console.log(`Seeded ${treatmentsData.length} categories and ${treatmentCount} procedures`)

  // 5. Seed Timeline Milestones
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

  // 6. Seed Clinic Settings
  const settings = [
    { key: 'clinic_name', value: 'FMC Medical Center' },
    { key: 'clinic_address', value: 'Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE' },
    { key: 'clinic_phone', value: '+971 52 210 0080' },
    { key: 'clinic_whatsapp', value: '+971 52 210 0080' },
    { key: 'clinic_email', value: process.env.CLINIC_EMAIL || 'drmattstefanelli@gmail.com' },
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
  console.log('Seeded clinic settings successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
