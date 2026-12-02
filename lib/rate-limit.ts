interface RateLimitEntry {
  timestamps: number[]
}

const globalStore = globalThis as unknown as {
  __medicalRateLimitStore?: Map<string, RateLimitEntry>
}

function getStore(): Map<string, RateLimitEntry> {
  if (!globalStore.__medicalRateLimitStore) {
    globalStore.__medicalRateLimitStore = new Map<string, RateLimitEntry>()
  }
  return globalStore.__medicalRateLimitStore
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

export function checkRateLimit(
  bucketKey: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const store = getStore()
  const now = Date.now()
  const cutoff = now - windowMs
  const existing = store.get(bucketKey)
  const validTimestamps = existing ? existing.timestamps.filter((t) => t > cutoff) : []

  if (validTimestamps.length >= limit) {
    const oldest = validTimestamps[0] || now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    store.set(bucketKey, { timestamps: validTimestamps })
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    }
  }

  validTimestamps.push(now)
  store.set(bucketKey, { timestamps: validTimestamps })

  // Opportunistic bound to avoid unbounded growth in long-running processes
  if (store.size > 5000) {
    store.forEach((v, k) => {
      const fresh = v.timestamps.filter((t) => t > cutoff)
      if (fresh.length === 0) store.delete(k)
    })
  }

  return {
    allowed: true,
    remaining: Math.max(0, limit - validTimestamps.length),
    retryAfterSeconds: 0,
  }
}

export function resetRateLimitsForTest(): void {
  getStore().clear()
}
