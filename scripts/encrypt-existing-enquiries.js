/**
 * Safe, Transactional, Idempotent AES-256-GCM Encryption Backfill & Verification
 * for existing AppointmentEnquiry and ContactMessage records in PostgreSQL.
 *
 * Usage:
 *   node scripts/encrypt-existing-enquiries.js              # runs backfill + verification
 *   node scripts/encrypt-existing-enquiries.js --verify-only
 *
 * Security guarantees:
 * - Strictly validates ENQUIRY_ENCRYPTION_KEY (rejects missing/placeholder/malformed keys).
 * - Never prints keys, tokens, PII, or plaintext patient messages.
 * - Never double-encrypts already encrypted values (`enc:v1:` or flag=true).
 * - Preserves id, referenceCode, createdAt, updatedAt, status, enquiryType, name, email, phone.
 */
const crypto = require('crypto')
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

const PREFIX = 'enc:v1:'
const PLACEHOLDER_PATTERNS = [/replace-with/i, /changeme/i, /placeholder/i, /your[_-]?.*key/i, /example/i]

function parseStrictKey() {
  const raw = (process.env.ENQUIRY_ENCRYPTION_KEY || '').trim()
  if (!raw) {
    throw new Error('ENQUIRY_ENCRYPTION_KEY is missing.')
  }
  if (PLACEHOLDER_PATTERNS.some((re) => re.test(raw))) {
    throw new Error('ENQUIRY_ENCRYPTION_KEY cannot use a placeholder value.')
  }
  let buf = null
  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    buf = Buffer.from(raw, 'hex')
  } else if (/^[A-Za-z0-9+/]{42,43}={0,2}$/.test(raw)) {
    const b64 = Buffer.from(raw, 'base64')
    if (b64.length === 32 && b64.toString('base64').replace(/=+$/, '') === raw.replace(/=+$/, '')) {
      buf = b64
    }
  }
  if (!buf || buf.length !== 32 || buf.every((b) => b === buf[0])) {
    throw new Error('ENQUIRY_ENCRYPTION_KEY must be a non-trivial 32-byte key (64-hex or 32-byte base64).')
  }
  return buf
}

function encryptAesGcm(key, plaintext) {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()])
  const authTag = cipher.getAuthTag()
  return `${PREFIX}${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`
}

function decryptAesGcm(key, payload) {
  const raw = payload.startsWith(PREFIX) ? payload.slice(PREFIX.length) : payload
  const parts = raw.split(':')
  if (parts.length !== 3) {
    throw new Error('Malformed encrypted payload')
  }
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(parts[0], 'hex'))
  decipher.setAuthTag(Buffer.from(parts[1], 'hex'))
  return Buffer.concat([decipher.update(Buffer.from(parts[2], 'hex')), decipher.final()]).toString('utf8')
}

function digest(str) {
  return crypto.createHash('sha256').update(String(str)).digest('hex')
}

function metadataFingerprint(row, fields) {
  return digest(JSON.stringify(fields.map((f) => (row[f] instanceof Date ? row[f].toISOString() : row[f]))))
}

async function main() {
  const verifyOnly = process.argv.includes('--verify-only')
  const key = parseStrictKey()
  const prisma = new PrismaClient()

  try {
    const preConsultations = await prisma.appointmentEnquiry.findMany({ orderBy: { id: 'asc' } })
    const preContacts = await prisma.contactMessage.findMany({ orderBy: { id: 'asc' } })

    const consultFingerprints = new Map()
    const consultPlainDigests = new Map()
    for (const row of preConsultations) {
      consultFingerprints.set(
        row.id,
        metadataFingerprint(row, [
          'id',
          'referenceCode',
          'enquiryType',
          'fullName',
          'email',
          'phone',
          'status',
          'createdAt',
          'updatedAt',
        ])
      )
      if (row.message && row.message.length > 0) {
        const plain =
          row.isMessageEncrypted || row.message.startsWith(PREFIX)
            ? decryptAesGcm(key, row.message)
            : row.message
        consultPlainDigests.set(row.id, digest(plain))
      }
    }

    const contactFingerprints = new Map()
    const contactPlainDigests = new Map()
    for (const row of preContacts) {
      contactFingerprints.set(
        row.id,
        metadataFingerprint(row, [
          'id',
          'referenceCode',
          'enquiryType',
          'fullName',
          'email',
          'phone',
          'subject',
          'followUpStatus',
          'createdAt',
          'updatedAt',
        ])
      )
      if (row.message && row.message.length > 0) {
        const plain =
          row.isEncrypted || row.message.startsWith(PREFIX)
            ? decryptAesGcm(key, row.message)
            : row.message
        contactPlainDigests.set(row.id, digest(plain))
      }
    }

    let encryptedConsults = 0
    let skippedConsults = 0
    let encryptedContacts = 0
    let skippedContacts = 0

    if (!verifyOnly) {
      await prisma.$transaction(async (tx) => {
        for (const row of preConsultations) {
          if (!row.message || row.message.length === 0) {
            skippedConsults++
            continue
          }
          if (row.isMessageEncrypted || row.message.startsWith(PREFIX)) {
            if (!row.isMessageEncrypted && row.message.startsWith(PREFIX)) {
              await tx.$executeRaw`UPDATE "AppointmentEnquiry" SET "isMessageEncrypted" = true WHERE "id" = ${row.id}`
            }
            skippedConsults++
            continue
          }
          const ciphertext = encryptAesGcm(key, row.message)
          await tx.$executeRaw`UPDATE "AppointmentEnquiry" SET "message" = ${ciphertext}, "isMessageEncrypted" = true WHERE "id" = ${row.id}`
          encryptedConsults++
        }

        for (const row of preContacts) {
          if (!row.message || row.message.length === 0) {
            skippedContacts++
            continue
          }
          if (row.isEncrypted || row.message.startsWith(PREFIX)) {
            if (!row.isEncrypted && row.message.startsWith(PREFIX)) {
              await tx.$executeRaw`UPDATE "ContactMessage" SET "isEncrypted" = true WHERE "id" = ${row.id}`
            }
            skippedContacts++
            continue
          }
          const ciphertext = encryptAesGcm(key, row.message)
          await tx.$executeRaw`UPDATE "ContactMessage" SET "message" = ${ciphertext}, "isEncrypted" = true WHERE "id" = ${row.id}`
          encryptedContacts++
        }
      })
    }

    // Independent post-migration verification
    const postConsultations = await prisma.appointmentEnquiry.findMany({ orderBy: { id: 'asc' } })
    const postContacts = await prisma.contactMessage.findMany({ orderBy: { id: 'asc' } })

    if (postConsultations.length !== preConsultations.length || postContacts.length !== preContacts.length) {
      throw new Error('Record count mismatch after backfill!')
    }

    let consultVerifiedEncrypted = 0
    let consultNullOrEmpty = 0
    for (const row of postConsultations) {
      const postFp = metadataFingerprint(row, [
        'id',
        'referenceCode',
        'enquiryType',
        'fullName',
        'email',
        'phone',
        'status',
        'createdAt',
        'updatedAt',
      ])
      if (postFp !== consultFingerprints.get(row.id)) {
        throw new Error(`Metadata changed for consultation ${row.id}`)
      }
      if (!row.message || row.message.length === 0) {
        consultNullOrEmpty++
        continue
      }
      if (!row.isMessageEncrypted || !row.message.startsWith(PREFIX)) {
        throw new Error(`Consultation ${row.id} message is not properly encrypted`)
      }
      const decrypted = decryptAesGcm(key, row.message)
      if (digest(decrypted) !== consultPlainDigests.get(row.id)) {
        throw new Error(`Decryption digest mismatch for consultation ${row.id}`)
      }
      consultVerifiedEncrypted++
    }

    let contactVerifiedEncrypted = 0
    for (const row of postContacts) {
      const postFp = metadataFingerprint(row, [
        'id',
        'referenceCode',
        'enquiryType',
        'fullName',
        'email',
        'phone',
        'subject',
        'followUpStatus',
        'createdAt',
        'updatedAt',
      ])
      if (postFp !== contactFingerprints.get(row.id)) {
        throw new Error(`Metadata changed for contact message ${row.id}`)
      }
      if (!row.message || !row.message.length) {
        throw new Error(`Contact message ${row.id} has empty message`)
      }
      if (!row.isEncrypted || !row.message.startsWith(PREFIX)) {
        throw new Error(`Contact message ${row.id} is not properly encrypted`)
      }
      const decrypted = decryptAesGcm(key, row.message)
      if (digest(decrypted) !== contactPlainDigests.get(row.id)) {
        throw new Error(`Decryption digest mismatch for contact message ${row.id}`)
      }
      contactVerifiedEncrypted++
    }

    console.log(
      JSON.stringify(
        {
          mode: verifyOnly ? 'verify-only' : 'backfill-and-verify',
          consultations: {
            total: postConsultations.length,
            newlyEncrypted: encryptedConsults,
            skipped: skippedConsults,
            verifiedEncrypted: consultVerifiedEncrypted,
            emptyOrNullMessages: consultNullOrEmpty,
          },
          contactMessages: {
            total: postContacts.length,
            newlyEncrypted: encryptedContacts,
            skipped: skippedContacts,
            verifiedEncrypted: contactVerifiedEncrypted,
          },
          metadataIntegrityPreserved: true,
          roundTripDecryptionVerified: true,
        },
        null,
        2
      )
    )
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((err) => {
  console.error('Backfill failed:', err.message)
  process.exit(1)
})
