import { Redis } from '@upstash/redis';

// ── Redis Pub/Sub Channels & Coordination Keys ──────────────────────────
export const REDIS_CHANNELS = {
  LEADS_LIVE: 'henotic:leads:live',
  CACHE_FLUSH: 'henotic:cache:flush',
} as const;

export const REDIS_KEYS = {
  LEADS_LIVE_LOG: 'henotic:leads:live:events',
  CACHE_FLUSH_EPOCH: 'henotic:cache:flush:epoch',
} as const;

const LIVE_LEAD_LOG_MAX = 100;
const LIVE_LEAD_LOG_TTL_SECONDS = 300;

/**
 * Minimal structural subset of `@upstash/redis` used for Pub/Sub broadcasts,
 * live lead event fanout, and cross-worker cache-flush epochs.
 */
export interface RedisPubSubClient {
  publish: (channel: string, message: unknown) => Promise<number>;
  lpush: (key: string, ...elements: unknown[]) => Promise<number>;
  ltrim: (key: string, start: number, stop: number) => Promise<unknown>;
  lrange: <TData = string>(key: string, start: number, stop: number) => Promise<TData[]>;
  expire: (key: string, seconds: number) => Promise<number>;
  incr: (key: string) => Promise<number>;
  get: <TData = unknown>(key: string) => Promise<TData | null>;
  set: (key: string, value: unknown, opts?: Record<string, unknown>) => Promise<unknown>;
}

// ── Singleton Redis Client ───────────────────────────────────────────────
// Gracefully degrades: returns null if Upstash credentials are not configured.
// All consumers MUST handle the null case (cache-through utilities do this).

let _redis: Redis | null | undefined;
let _testOverride: RedisPubSubClient | null | undefined = undefined;

/** Injects a mock Redis client in unit tests without network calls. */
export function setRedisClientForTests(client: RedisPubSubClient | null | undefined): void {
  _testOverride = client;
}

/** Clears any test Redis client override and restores normal env resolution. */
export function resetRedisClientForTests(): void {
  _testOverride = undefined;
}

/**
 * Returns the singleton Upstash Redis client, or null if credentials
 * are not configured. Safe to call in any environment.
 */
export function getRedis(): Redis | null {
  if (_testOverride !== undefined) {
    return _testOverride as unknown as Redis | null;
  }
  if (_redis !== undefined) return _redis;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    console.warn('[Redis] UPSTASH credentials not configured — Redis cache layer disabled.');
    _redis = null;
    return null;
  }

  _redis = new Redis({ url, token });
  return _redis;
}

/**
 * Publishes an event payload to a Redis Pub/Sub channel (Upstash REST compatible).
 * - On `henotic:leads:live`: also pushes onto a capped 300s Redis list so stateless
 *   PM2 web workers polling REST endpoints never miss cross-instance lead updates.
 * - On `henotic:cache:flush`: also increments `henotic:cache:flush:epoch` so every
 *   PM2 worker detects and flushes its local L1 LRU `route-action-cache`.
 */
export async function publishRedisChannel(
  channel: string,
  payload: Record<string, unknown>,
): Promise<{ published: boolean; epoch?: number }> {
  const redis = getRedis() as unknown as RedisPubSubClient | null;
  if (!redis) return { published: false };

  try {
    const serialized = JSON.stringify({
      ...payload,
      _publishedAt: Date.now(),
    });

    await redis.publish(channel, serialized);

    if (channel === REDIS_CHANNELS.LEADS_LIVE) {
      await redis.lpush(REDIS_KEYS.LEADS_LIVE_LOG, serialized);
      await redis.ltrim(REDIS_KEYS.LEADS_LIVE_LOG, 0, LIVE_LEAD_LOG_MAX - 1);
      await redis.expire(REDIS_KEYS.LEADS_LIVE_LOG, LIVE_LEAD_LOG_TTL_SECONDS);
      return { published: true };
    }

    if (channel === REDIS_CHANNELS.CACHE_FLUSH) {
      const epoch = await redis.incr(REDIS_KEYS.CACHE_FLUSH_EPOCH);
      return { published: true, epoch: typeof epoch === 'number' ? epoch : undefined };
    }

    return { published: true };
  } catch (err) {
    console.warn(
      `[Redis] Pub/Sub publish failed on ${channel}:`,
      err instanceof Error ? err.message : String(err),
    );
    return { published: false };
  }
}

/** Reads the current cross-worker cache flush epoch from Redis, or `null` if unavailable. */
export async function getRedisCacheFlushEpoch(): Promise<number | null> {
  const redis = getRedis() as unknown as RedisPubSubClient | null;
  if (!redis) return null;

  try {
    const raw = await redis.get<number | string | null>(REDIS_KEYS.CACHE_FLUSH_EPOCH);
    if (raw === null || raw === undefined) return 0;
    const parsed = typeof raw === 'number' ? raw : Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/** Reads recent serialized live lead events from the capped Redis fanout list. */
export async function readRedisLiveLeadEvents(limit = 25): Promise<string[]> {
  const redis = getRedis() as unknown as RedisPubSubClient | null;
  if (!redis) return [];

  try {
    const rows = await redis.lrange<unknown>(REDIS_KEYS.LEADS_LIVE_LOG, 0, Math.max(0, limit - 1));
    if (!Array.isArray(rows)) return [];
    return rows.map((entry) => (typeof entry === 'string' ? entry : JSON.stringify(entry)));
  } catch {
    return [];
  }
}
