/**
 * In-memory fixed-window rate limiter.
 *
 * Limitation: this store lives in a single Node process. On serverless hosts
 * such as Vercel, each instance keeps its own counters, and those counters
 * disappear when the instance shuts down or cold-starts. The limit is therefore
 * not globally consistent across instances or restarts. It is a basic abuse
 * brake for v1, not production-grade distributed protection. Replace
 * `consumeRateLimit` with a shared store (Redis, KV, or the host's firewall)
 * when that consistency is required.
 */

export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const MAX_TRACKED_KEYS = 5000;

const buckets = new Map<string, number[]>();

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
}

export function resetRateLimitStore(): void {
  buckets.clear();
}

export function consumeRateLimit(
  key: string,
  now = Date.now(),
  options?: { max?: number; windowMs?: number }
): RateLimitDecision {
  const max = options?.max ?? RATE_LIMIT_MAX;
  const windowMs = options?.windowMs ?? RATE_LIMIT_WINDOW_MS;
  const recent = (buckets.get(key) ?? []).filter((ts) => now - ts < windowMs);

  if (recent.length >= max) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    buckets.set(key, recent);
    return { allowed: false, retryAfterSeconds, remaining: 0 };
  }

  recent.push(now);
  if (!buckets.has(key) && buckets.size >= MAX_TRACKED_KEYS) {
    const oldestKey = buckets.keys().next().value;
    if (typeof oldestKey === "string") buckets.delete(oldestKey);
  }
  buckets.set(key, recent);

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: max - recent.length,
  };
}
