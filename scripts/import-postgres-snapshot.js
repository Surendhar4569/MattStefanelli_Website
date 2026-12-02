/**
 * Idempotent PostgreSQL Snapshot Importer
 * Imports exported patient enquiry & governance records into PostgreSQL via DATABASE_URL.
 *
 * Usage:
 *   node scripts/import-postgres-snapshot.js <snapshot.json>
 */
const fs = require('fs')
const path = require('path')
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

async function importIntoPostgres(inFile) {
  if (!process.env.DATABASE_URL || !process.env.DATABASE_URL.startsWith('postgres')) {
    throw new Error('DATABASE_URL must point to a PostgreSQL database (postgresql://...) for import.')
  }
  const snapshot = JSON.parse(fs.readFileSync(inFile, 'utf8'))
  const target = new PrismaClient()

  try {
    for (const r of snapshot.roles || []) {
      await target.role.upsert({ where: { id: r.id }, update: r, create: r })
    }
    for (const p of snapshot.permissions || []) {
      await target.permission.upsert({ where: { id: p.id }, update: p, create: p })
    }
    for (const rp of snapshot.rolePermissions || []) {
      await target.rolePermission.upsert({ where: { id: rp.id }, update: rp, create: rp })
    }
    for (const u of snapshot.adminUsers || []) {
      await target.adminUser.upsert({ where: { id: u.id }, update: u, create: u })
    }
    for (const e of snapshot.appointmentEnquiries || []) {
      await target.appointmentEnquiry.upsert({ where: { id: e.id }, update: e, create: e })
    }
    for (const m of snapshot.contactMessages || []) {
      await target.contactMessage.upsert({ where: { id: m.id }, update: m, create: m })
    }
    for (const a of snapshot.enquiryAssignments || []) {
      await target.enquiryAssignment.upsert({ where: { id: a.id }, update: a, create: a })
    }
    for (const n of snapshot.enquiryNotes || []) {
      await target.enquiryNote.upsert({ where: { id: n.id }, update: n, create: n })
    }
    for (const f of snapshot.followUps || []) {
      await target.followUp.upsert({ where: { id: f.id }, update: f, create: f })
    }
    for (const c of snapshot.consultationAppointments || []) {
      await target.consultationAppointment.upsert({ where: { id: c.id }, update: c, create: c })
    }
    for (const l of snapshot.emailNotificationLogs || []) {
      await target.emailNotificationLog.upsert({ where: { id: l.id }, update: l, create: l })
    }
    for (const s of snapshot.websiteSettings || []) {
      await target.websiteSetting.upsert({ where: { id: s.id }, update: s, create: s })
    }
    for (const log of snapshot.auditLogs || []) {
      await target.auditLog.upsert({ where: { id: log.id }, update: log, create: log })
    }
    console.log('Successfully imported snapshot data into PostgreSQL.')
  } finally {
    await target.$disconnect()
  }
}

const filePath = process.argv[2]
if (!filePath) {
  console.log('Usage: node scripts/import-postgres-snapshot.js <snapshot.json>')
  process.exit(1)
}

importIntoPostgres(path.resolve(filePath)).catch((err) => {
  console.error(err)
  process.exit(1)
})
