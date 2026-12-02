import crypto from 'crypto'

const PREFIX = 'enc:v1:'

function getEncryptionKey(): Buffer | null {
  const raw = process.env.ENQUIRY_ENCRYPTION_KEY?.trim()
  if (!raw) return null
  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    return Buffer.from(raw, 'hex')
  }
  try {
    const b64 = Buffer.from(raw, 'base64')
    if (b64.length === 32) return b64
  } catch {
    // fallback handled below
  }
  return crypto.createHash('sha256').update(raw).digest()
}

export function isEncryptionConfigured(): boolean {
  return getEncryptionKey() !== null
}

export function encryptSensitiveText(plaintext: string): { ciphertext: string; isEncrypted: boolean } {
  const key = getEncryptionKey()
  if (!key || !plaintext) {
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
  const key = getEncryptionKey()
  if (!key) {
    return '[Encrypted content unavailable: encryption key missing]'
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
