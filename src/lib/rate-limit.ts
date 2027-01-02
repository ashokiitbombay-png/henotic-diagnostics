import crypto from 'crypto';
import { Ratelimit } from '@upstash/ratelimit';
import { getRedis, isLocalRedisAdapter, type LocalRedisAdapter } from '@/lib/cache/redis';

/**
 * Rate limiter for API routes.
 * - `rateLimitDistributed()` uses local Redis (`REDIS_URL` atomic Lua Sorted-Set sliding window) OR
 *   Upstash Redis (`@upstash/ratelimit` sliding window) across PM2 workers when configured,
 *   and falls back seamlessly to the in-memory sliding window limiter when Redis is unavailable.
 * - `rateLimit()` remains available for synchronous callers using a true timestamp sliding window.
 */

/**
 * Atomic Redis Sorted-Set (ZSET) sliding-window Lua script.
 * Keeps `ARGV[1]` as `windowMs` for compatibility with lightweight Lua mock adapters.
 *
 * KEYS[1] = rate limit key
 * ARGV[1] = windowMs
 * ARGV[2] = nowMs
 * ARGV[3] = limit
 * ARGV[4] = unique member id
 *
 * Returns `{currentCount, resetMs}` where `resetMs` is milliseconds until oldest hit expires.
 */
export const SLIDING_WINDOW_LUA = `
local key = KEYS[1]
local windowMs = tonumber(ARGV[1])
local nowMs = tonumber(ARGV[2]) or 0
local limit = tonumber(ARGV[3]) or 10
local member = ARGV[4] or tostring(nowMs)
local minScore = nowMs - windowMs

redis.call('ZREMRANGEBYSCORE', key, '-inf', minScore)
local current = redis.call('ZCARD', key)

if current >= limit then
  local oldest = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
  local resetMs = windowMs
  if oldest and #oldest >= 2 then
    resetMs = math.max(1, (tonumber(oldest[2]) + windowMs) - nowMs)
  end
  redis.call('PEXPIRE', key, windowMs)
  return {current + 1, resetMs}
end

redis.call('ZADD', key, nowMs, member)
redis.call('PEXPIRE', key, windowMs)
local newCount = current + 1
local oldest = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
local resetMs = windowMs
if oldest and #oldest >= 2 then
  resetMs = math.max(1, (tonumber(oldest[2]) + windowMs) - nowMs)
end
return {newCount, resetMs}
`;

export type RateLimitBackendKind =
  | 'local-redis-sliding-window-lua'
  | 'upstash-sliding-window'
  | 'memory-sliding-window';

interface SlidingWindowEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, SlidingWindowEntry>();
const distributedLimitersByClient = new WeakMap<object, Map<string, Ratelimit>>();

// Periodic cleanup to prevent memory growth (every 60s)
const CLEANUP_INTERVAL = 60_000;
let lastCleanup = Date.now();

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;
  for (const [key, entry] of rateLimitStore) {
    if (entry.timestamps.length === 0 || now - entry.timestamps[entry.timestamps.length - 1] > CLEANUP_INTERVAL * 15) {
      rateLimitStore.delete(key);
    }
  }
}

/** Clear the in-memory rate limit store (primarily for unit tests). */
export function resetRateLimitMemoryStore(): void {
  rateLimitStore.clear();
}

/** Reports which distributed rate-limiter backend is currently active. */
export function getRateLimitBackendInfo(): { backend: RateLimitBackendKind } {
  const redis = getRedis();
  if (!redis) return { backend: 'memory-sliding-window' };
  if (isLocalRedisAdapter(redis)) return { backend: 'local-redis-sliding-window-lua' };
  return { backend: 'upstash-sliding-window' };
}

/** Atomic Sorted-Set sliding-window limiter executed via Lua on a local `ioredis` adapter. */
export async function runLocalRedisSlidingWindow(
  client: LocalRedisAdapter,
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ success: boolean; remaining: number; resetTime: number }> {
  const safeWindowMs = Math.max(1000, Math.floor(windowMs));
  const safeLimit = Math.max(1, Math.floor(limit));
  const nowMs = Date.now();
  const member = `${nowMs}:${crypto.randomUUID()}`;

  const raw = await client.eval<[number | string, number | string]>(
    SLIDING_WINDOW_LUA,
    [key],
    [safeWindowMs, nowMs, safeLimit, member],
  );
  const current = Number(raw?.[0] ?? 0);
  const ttlMs = Math.max(0, Number(raw?.[1] ?? safeWindowMs));
  return {
    success: current <= safeLimit,
    remaining: Math.max(0, safeLimit - current),
    resetTime: nowMs + ttlMs,
  };
}

/**
 * Backward-compatible alias that delegates to the atomic Lua sliding-window limiter.
 */
export async function runLocalRedisFixedWindow(
  client: LocalRedisAdapter,
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ success: boolean; remaining: number; resetTime: number }> {
  return runLocalRedisSlidingWindow(client, key, limit, windowMs);
}

/**
 * Check if a request should be rate-limited using local Redis or Upstash Redis across workers,
 * falling back to the process-local in-memory sliding window if Redis is unconfigured or errors.
 */
export async function rateLimitDistributed(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60_000,
): Promise<{ success: boolean; remaining: number; resetTime: number }> {
  const redis = getRedis();
  if (redis) {
    if (isLocalRedisAdapter(redis)) {
      try {
        return await runLocalRedisSlidingWindow(redis, `rl:api:${identifier}`, limit, windowMs);
      } catch (err) {
        console.warn(
          '[Rate Limit] Local Redis limiter failed, falling back to in-memory:',
          err instanceof Error ? err.message : String(err),
        );
        return rateLimit(identifier, limit, windowMs);
      }
    }

    let clientLimiters = distributedLimitersByClient.get(redis);
    if (!clientLimiters) {
      clientLimiters = new Map();
      distributedLimitersByClient.set(redis, clientLimiters);
    }

    const cacheKey = `${limit}:${windowMs}`;
    let limiter = clientLimiters.get(cacheKey);
    if (!limiter) {
      const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));
      limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(limit, `${windowSeconds} s`),
        prefix: 'rl:api',
        analytics: false,
      });
      clientLimiters.set(cacheKey, limiter);
    }

    try {
      const { success, remaining, reset } = await limiter.limit(identifier);
      return {
        success,
        remaining: remaining ?? 0,
        resetTime: reset,
      };
    } catch (err) {
      console.warn(
        '[Rate Limit] Redis limiter failed, falling back to in-memory:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  return rateLimit(identifier, limit, windowMs);
}

/**
 * Synchronous in-memory sliding-window rate limiter.
 * Prunes timestamps older than `now - windowMs` on every check and does NOT pollute
 * the window with rejected requests.
 */
export function rateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60_000,
): { success: boolean; remaining: number; resetTime: number } {
  cleanup();
  const now = Date.now();
  const safeWindowMs = Math.max(1000, Math.floor(windowMs));
  const safeLimit = Math.max(1, Math.floor(limit));
  const cutoff = now - safeWindowMs;

  let entry = rateLimitStore.get(identifier);
  if (!entry) {
    entry = { timestamps: [now] };
    rateLimitStore.set(identifier, entry);
    return { success: true, remaining: Math.max(0, safeLimit - 1), resetTime: now + safeWindowMs };
  }

  // Drop timestamps outside the rolling window
  entry.timestamps = entry.timestamps.filter((ts) => ts > cutoff);

  if (entry.timestamps.length >= safeLimit) {
    const oldest = entry.timestamps[0] ?? now;
    return {
      success: false,
      remaining: 0,
      resetTime: Math.max(now + 1, oldest + safeWindowMs),
    };
  }

  entry.timestamps.push(now);
  const oldest = entry.timestamps[0] ?? now;
  return {
    success: true,
    remaining: Math.max(0, safeLimit - entry.timestamps.length),
    resetTime: oldest + safeWindowMs,
  };
}

/**
 * Helper to extract client IP from request headers.
 */
export function getClientIP(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}
