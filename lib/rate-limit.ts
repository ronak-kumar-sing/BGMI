// Sliding-window limit kept in memory. Serverless hosts run several instances and
// recycle them, so this slows abuse of the API key but is not a hard quota.

const WINDOW_MS = 60_000
export const REQUESTS_PER_WINDOW = 5
const MAX_TRACKED_KEYS = 5_000

const hits = new Map<string, number[]>()

/** Records one request. Returns 0 if allowed, otherwise the seconds to wait. */
export function takeToken(key: string, now = Date.now()): number {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= REQUESTS_PER_WINDOW) {
    return Math.ceil((recent[0] + WINDOW_MS - now) / 1000)
  }
  if (hits.size >= MAX_TRACKED_KEYS) hits.clear()
  hits.set(key, [...recent, now])
  return 0
}

export const resetRateLimit = () => hits.clear()
