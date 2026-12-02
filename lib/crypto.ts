import crypto from 'crypto'

const PREFIX = 'enc:v1:'

const PLACEHOLDER_PATTERNS = [
  /replace-with/i,
  /changeme/i,
  /placeholder/i,
  /your[_-]?.*key/i,
  /example/i,
]

function isTrivialBuffer(buf: Buffer): boolean {
  if (buf.length !== 32) return true
  const first = buf[0]
  return buf.every((byte) => byte === first)
}

export function parseEncryptionKey(rawInput?: string): Buffer | null {
  const raw = (rawInput ?? process.env.ENQUIRY_ENCRYPTION_KEY ?? '').trim()
  const isProduction = process.env.NODE_ENV === 'production'

  if (!raw) {
    if (isProduction) {
      throw new Error('ENQUIRY_ENCRYPTION_KEY is required in production.')
    }
    if (process.env.ALLOW_DEV_PLAINTEXT_ENQUIRIES === 'true') {
      return null
    }
    throw new Error(
      'ENQUIRY_ENCRYPTION_KEY is missing. Configure a 64-char hex or 32-byte base64 key, or set ALLOW_DEV_PLAINTEXT_ENQUIRIES="true" in local development.'
    )
  }

  if (PLACEHOLDER_PATTERNS.some((re) => re.test(raw))) {
    throw new Error('ENQUIRY_ENCRYPTION_KEY rejects placeholder values.')
  }

  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    const hexBuf = Buffer.from(raw, 'hex')
    if (isTrivialBuffer(hexBuf)) {
      throw new Error('ENQUIRY_ENCRYPTION_KEY must not be a trivial repeated-byte key.')
    }
    return hexBuf
  }

  if (/^[A-Za-z0-9+/]{42,43}={0,2}$/.test(raw)) {
    const b64Buf = Buffer.from(raw, 'base64')
    if (b64Buf.length === 32 && b64Buf.toString('base64').replace(/=+$/, '') === raw.replace(/=+$/, '')) {
      if (isTrivialBuffer(b64Buf)) {
        throw new Error('ENQUIRY_ENCRYPTION_KEY must not be a trivial repeated-byte key.')
      }
      return b64Buf
    }
  }

  throw new Error(
    'ENQUIRY_ENCRYPTION_KEY must be a valid 32-byte key (64-character hex or 32-byte base64).'
  )
}

export function isEncryptionConfigured(): boolean {
  try {
    return parseEncryptionKey() !== null
  } catch {
    return false
  }
}

export function encryptSensitiveText(plaintext: string): { ciphertext: string; isEncrypted: boolean } {
  const key = parseEncryptionKey()
  if (!key) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Refusing plaintext sensitive storage in production.')
    }
    return { ciphertext: plaintext, isEncrypted: false }
  }
  if (!plaintext) {
    return { ciphertext: plaintext, isEncrypted: false }
  }
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()])
  const authTag = cipher.getAuthTag()
  const payload = `${PREFIX}${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`
  return { ciphertext: payload, isEncrypted: true }
}

export function decryptSensitiveText(stored: string, isEncryptedFlag = false): string {
  if (!stored) return stored
  if (!isEncryptedFlag && !stored.startsWith(PREFIX)) {
    return stored
  }
  let key: Buffer | null = null
  try {
    key = parseEncryptionKey()
  } catch {
    key = null
  }
  if (!key) {
    return '[Encrypted content unavailable: encryption key missing or invalid]'
  }
  try {
    const raw = stored.startsWith(PREFIX) ? stored.slice(PREFIX.length) : stored
    const parts = raw.split(':')
    if (parts.length !== 3) return stored
    const iv = Buffer.from(parts[0], 'hex')
    const authTag = Buffer.from(parts[1], 'hex')
    const encrypted = Buffer.from(parts[2], 'hex')
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv)
    decipher.setAuthTag(authTag)
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()])
    return decrypted.toString('utf8')
  } catch {
    return '[Encrypted content could not be decrypted]'
  }
}

export function hashIpForConsent(ip: string): string {
  const salt = process.env.JWT_SECRET || 'clinic-ip-privacy-salt'
  return crypto.createHmac('sha256', salt).update(ip).digest('hex').slice(0, 24)
}

export function generateSecureToken(byteLength = 32): string {
  return crypto.randomBytes(byteLength).toString('hex')
}

export function hashOneTimeToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken.trim()).digest('hex')
}

export function constantTimeEqualHex(a: string, b: string): boolean {
  try {
    const bufA = Buffer.from(a.trim().toLowerCase(), 'utf8')
    const bufB = Buffer.from(b.trim().toLowerCase(), 'utf8')
    if (bufA.length === 0 || bufA.length !== bufB.length) return false
    return crypto.timingSafeEqual(bufA, bufB)
  } catch {
    return false
  }
}
