import { Redis } from '@upstash/redis';
import IORedis from 'ioredis';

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
const ERROR_LOG_THROTTLE_MS = 15_000;

export type RedisBackend = 'local-redis' | 'upstash' | 'none';

export interface RedisSetOptions {
  ex?: number;
  px?: number;
  nx?: boolean;
}

/**
 * Minimal structural subset of a dedicated `ioredis` subscriber connection
 * (separate from the command client because subscribed Redis connections cannot run GET/SET).
 */
export interface RedisSubscriberLike {
  subscribe: (channel: string) => Promise<unknown>;
  unsubscribe?: (channel: string) => Promise<unknown>;
  on: {
    (event: 'message', listener: (channel: string, message: string) => void): unknown;
    (event: 'ready', listener: () => void): unknown;
    (event: 'error', listener: (err: Error) => void): unknown;
  };
  quit?: () => Promise<unknown>;
}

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

/**
 * Structural subset of `ioredis` wrapped by `createIoRedisAdapter()`.
 * Allows unit tests to pass lightweight mock clients without real TCP sockets.
 */
export interface IoRedisLike {
  get: (key: string) => Promise<string | null>;
  set: (...args: Array<string | number>) => Promise<string | null>;
  del: (...keys: string[]) => Promise<number>;
  incr: (key: string) => Promise<number>;
  expire: (key: string, seconds: number) => Promise<number>;
  pexpire: (key: string, ms: number) => Promise<number>;
  pttl: (key: string) => Promise<number>;
  publish: (channel: string, message: string) => Promise<number>;
  lpush: (key: string, ...elements: string[]) => Promise<number>;
  ltrim: (key: string, start: number, stop: number) => Promise<string>;
  lrange: (key: string, start: number, stop: number) => Promise<string[]>;
  sadd: (key: string, ...members: string[]) => Promise<number>;
  scard: (key: string) => Promise<number>;
  smembers: (key: string) => Promise<string[]>;
  scan: (...args: Array<string | number>) => Promise<[string, string[]]>;
  ping: () => Promise<string>;
  eval: (...args: Array<string | number>) => Promise<unknown>;
  quit?: () => Promise<string>;
}

/** Upstash-compatible adapter backed by a local/standard `REDIS_URL` (`ioredis`). */
export interface LocalRedisAdapter {
  readonly __localRedisAdapter: true;
  get: <TData = unknown>(key: string) => Promise<TData | null>;
  set: (key: string, value: unknown, opts?: RedisSetOptions) => Promise<string | null>;
  del: (...keys: string[]) => Promise<number>;
  incr: (key: string) => Promise<number>;
  expire: (key: string, seconds: number) => Promise<number>;
  pexpire: (key: string, ms: number) => Promise<number>;
  pttl: (key: string) => Promise<number>;
  publish: (channel: string, message: unknown) => Promise<number>;
  lpush: (key: string, ...elements: unknown[]) => Promise<number>;
  ltrim: (key: string, start: number, stop: number) => Promise<unknown>;
  lrange: <TData = string>(key: string, start: number, stop: number) => Promise<TData[]>;
  sadd: (key: string, ...members: unknown[]) => Promise<number>;
  scard: (key: string) => Promise<number>;
  smembers: (key: string) => Promise<string[]>;
  scan: (
    cursor: number | string,
    opts?: { match?: string; count?: number },
  ) => Promise<[string, string[]]>;
  ping: () => Promise<string>;
  eval: <TResult = unknown>(
    script: string,
    keys: string[],
    args: Array<string | number>,
  ) => Promise<TResult>;
  quit: () => Promise<string>;
}

function serializeValue(value: unknown): string {
  return typeof value === 'string' ? value : JSON.stringify(value);
}

function deserializeValue<TData>(raw: string | null): TData | null {
  if (raw === null || raw === undefined) return null;
  try {
    return JSON.parse(raw) as TData;
  } catch {
    return raw as unknown as TData;
  }
}

/** Type guard identifying an `ioredis`-backed `LocalRedisAdapter` instance. */
export function isLocalRedisAdapter(client: unknown): client is LocalRedisAdapter {
  return (
    typeof client === 'object' &&
    client !== null &&
    (client as { __localRedisAdapter?: unknown }).__localRedisAdapter === true
  );
}

/** Wraps an `ioredis` client with Upstash-compatible method signatures. */
export function createIoRedisAdapter(io: IoRedisLike): LocalRedisAdapter {
  return {
    __localRedisAdapter: true,
    async get<TData = unknown>(key: string): Promise<TData | null> {
      const raw = await io.get(key);
      return deserializeValue<TData>(raw);
    },
    async set(key: string, value: unknown, opts?: RedisSetOptions): Promise<string | null> {
      const args: Array<string | number> = [key, serializeValue(value)];
      if (opts?.ex !== undefined) {
        args.push('EX', Math.max(1, Math.floor(opts.ex)));
      } else if (opts?.px !== undefined) {
        args.push('PX', Math.max(1, Math.floor(opts.px)));
      }
      if (opts?.nx) {
        args.push('NX');
      }
      return io.set(...args);
    },
    del: (...keys: string[]) => (keys.length === 0 ? Promise.resolve(0) : io.del(...keys)),
    incr: (key: string) => io.incr(key),
    expire: (key: string, seconds: number) => io.expire(key, seconds),
    pexpire: (key: string, ms: number) => io.pexpire(key, ms),
    pttl: (key: string) => io.pttl(key),
    publish: (channel: string, message: unknown) => io.publish(channel, serializeValue(message)),
    lpush: (key: string, ...elements: unknown[]) =>
      elements.length === 0 ? Promise.resolve(0) : io.lpush(key, ...elements.map(serializeValue)),
    ltrim: (key: string, start: number, stop: number) => io.ltrim(key, start, stop),
    async lrange<TData = string>(key: string, start: number, stop: number): Promise<TData[]> {
      const rows = await io.lrange(key, start, stop);
      return rows.map((row) => deserializeValue<TData>(row) as TData);
    },
    sadd: (key: string, ...members: unknown[]) =>
      members.length === 0 ? Promise.resolve(0) : io.sadd(key, ...members.map(serializeValue)),
    scard: (key: string) => io.scard(key),
    smembers: (key: string) => io.smembers(key),
    async scan(
      cursor: number | string,
      opts?: { match?: string; count?: number },
    ): Promise<[string, string[]]> {
      const args: Array<string | number> = [String(cursor)];
      if (opts?.match) {
        args.push('MATCH', opts.match);
      }
      if (opts?.count !== undefined) {
        args.push('COUNT', opts.count);
      }
      return io.scan(...args);
    },
    ping: () => io.ping(),
    async eval<TResult = unknown>(
      script: string,
      keys: string[],
      args: Array<string | number>,
    ): Promise<TResult> {
      return (await io.eval(script, keys.length, ...keys, ...args)) as TResult;
    },
    quit: () => (io.quit ? io.quit() : Promise.resolve('OK')),
  };
}

// ── Singleton Redis Client ───────────────────────────────────────────────
// Resolution order:
//   1. Unit test override (`_testOverride`)
//   2. `REDIS_URL` (`redis://` or `rediss://`) -> loopback/local `ioredis`
//   3. `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` -> Upstash REST
//   4. Otherwise gracefully degrades to `null`.

let _redis: Redis | null | undefined;
let _backend: RedisBackend = 'none';
let _testOverride: RedisPubSubClient | null | undefined = undefined;
let _testSubscriberOverride: RedisSubscriberLike | null | undefined = undefined;
let _subClient: RedisSubscriberLike | null = null;
let _lastRedisErrorLogAt = 0;
let _lastSubErrorLogAt = 0;
const _subListeners = new Map<string, Set<(message: string) => void>>();

/** Injects a mock Redis client in unit tests without network calls. */
export function setRedisClientForTests(client: RedisPubSubClient | null | undefined): void {
  _testOverride = client;
}

/** Injects a mock dedicated Redis Pub/Sub subscriber for unit tests. */
export function setRedisSubscriberForTests(sub: RedisSubscriberLike | null | undefined): void {
  _testSubscriberOverride = sub;
  _subClient = null;
  _subListeners.clear();
  if (sub) {
    attachSubscriberHandlers(sub);
  }
}

/** Clears any test Redis client override and resets singleton env resolution. */
export function resetRedisClientForTests(): void {
  _testOverride = undefined;
  _testSubscriberOverride = undefined;
  _redis = undefined;
  if (_subClient && typeof _subClient.quit === 'function') {
    void _subClient.quit().catch(() => undefined);
  }
  _subClient = null;
  _subListeners.clear();
  _backend = 'none';
  _lastRedisErrorLogAt = 0;
  _lastSubErrorLogAt = 0;
}

function attachSubscriberHandlers(sub: RedisSubscriberLike): void {
  sub.on('message', (channel: string, message: string) => {
    const handlers = _subListeners.get(channel);
    if (!handlers || handlers.size === 0) return;
    for (const fn of handlers) {
      try {
        fn(message);
      } catch {
        // Isolate subscriber listener errors
      }
    }
  });

  sub.on('ready', () => {
    for (const channel of _subListeners.keys()) {
      void Promise.resolve(sub.subscribe(channel)).catch(() => undefined);
    }
  });

  sub.on('error', (err: Error) => {
    const now = Date.now();
    if (now - _lastSubErrorLogAt >= ERROR_LOG_THROTTLE_MS) {
      _lastSubErrorLogAt = now;
      console.warn('[Redis] Subscriber error:', err?.message || String(err));
    }
  });
}

function getOrCreateSubscriber(): RedisSubscriberLike | null {
  if (_testSubscriberOverride !== undefined) return _testSubscriberOverride;
  if (_subClient) return _subClient;

  const redisUrl = process.env.REDIS_URL?.trim();
  if (!redisUrl || !/^rediss?:\/\//i.test(redisUrl)) return null;

  const io = new IORedis(redisUrl, {
    maxRetriesPerRequest: null,
    enableReadyCheck: true,
    connectTimeout: 3000,
    retryStrategy: (times: number) => Math.min(times * 200, 3000),
  });

  const sub = io as unknown as RedisSubscriberLike;
  attachSubscriberHandlers(sub);
  _subClient = sub;
  return _subClient;
}

/**
 * Returns true when native push-based Redis Pub/Sub (`ioredis` SUBSCRIBE) is available
 * (either via injected test subscriber or `REDIS_URL`).
 */
export function hasNativeRedisPubSub(): boolean {
  if (_testSubscriberOverride !== undefined) return _testSubscriberOverride !== null;
  const redisUrl = process.env.REDIS_URL?.trim();
  return Boolean(redisUrl && /^rediss?:\/\//i.test(redisUrl));
}

/**
 * Subscribes a listener to a Redis Pub/Sub channel using one shared dedicated TCP
 * subscriber connection per Node worker. Returns an unsubscribe cleanup callback.
 */
export function subscribeRedisChannel(
  channel: string,
  listener: (message: string) => void,
): () => void {
  const sub = getOrCreateSubscriber();
  if (!sub) return () => undefined;

  let set = _subListeners.get(channel);
  const needsSubscribe = !set;
  if (!set) {
    set = new Set();
    _subListeners.set(channel, set);
  }
  set.add(listener);

  if (needsSubscribe) {
    void Promise.resolve(sub.subscribe(channel)).catch((err) => {
      console.warn(
        `[Redis] Failed to subscribe to ${channel}:`,
        err instanceof Error ? err.message : String(err),
      );
    });
  }

  return () => {
    const current = _subListeners.get(channel);
    if (!current) return;
    current.delete(listener);
    if (current.size === 0) {
      _subListeners.delete(channel);
      if (typeof sub.unsubscribe === 'function') {
        void Promise.resolve(sub.unsubscribe(channel)).catch(() => undefined);
      }
    }
  };
}

/** Returns the active Redis backend identifier based on env or initialized client. */
export function getRedisBackend(): RedisBackend {
  if (_testOverride !== undefined) {
    if (_testOverride === null) return 'none';
    return isLocalRedisAdapter(_testOverride) ? 'local-redis' : 'upstash';
  }
  if (_redis !== undefined) return _backend;

  const redisUrl = process.env.REDIS_URL?.trim();
  if (redisUrl && /^rediss?:\/\//i.test(redisUrl)) return 'local-redis';
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) return 'upstash';
  return 'none';
}

/** Returns `true` when either local `REDIS_URL` or Upstash REST credentials are configured. */
export function isRedisConfigured(): boolean {
  return getRedisBackend() !== 'none';
}

/**
 * Returns the singleton Redis client (local `ioredis` adapter or Upstash REST),
 * or `null` if neither backend is configured. Safe to call in any environment.
 */
export function getRedis(): Redis | null {
  if (_testOverride !== undefined) {
    return _testOverride as unknown as Redis | null;
  }
  if (_redis !== undefined) return _redis;

  const redisUrl = process.env.REDIS_URL?.trim();
  if (redisUrl && /^rediss?:\/\//i.test(redisUrl)) {
    const io = new IORedis(redisUrl, {
      maxRetriesPerRequest: 2,
      enableReadyCheck: true,
      connectTimeout: 3000,
      retryStrategy: (times: number) => Math.min(times * 200, 3000),
    });

    io.on('error', (err: Error) => {
      const now = Date.now();
      if (now - _lastRedisErrorLogAt >= ERROR_LOG_THROTTLE_MS) {
        _lastRedisErrorLogAt = now;
        console.warn('[Redis] Local Redis error:', err?.message || String(err));
      }
    });

    const adapter = createIoRedisAdapter(io as unknown as IoRedisLike);
    _redis = adapter as unknown as Redis;
    _backend = 'local-redis';
    return _redis;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    console.warn('[Redis] UPSTASH credentials not configured — Redis cache layer disabled.');
    _redis = null;
    _backend = 'none';
    return null;
  }

  _redis = new Redis({ url, token });
  _backend = 'upstash';
  return _redis;
}

/** Sends a bounded-timeout PING to the active Redis backend. Returns `null` if unconfigured. */
export async function pingRedis(timeoutMs = 1500): Promise<boolean | null> {
  const client = getRedis() as unknown as { ping?: () => Promise<string> } | null;
  if (!client || typeof client.ping !== 'function') return null;

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const res = await Promise.race([
      client.ping(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Redis PING timeout')), timeoutMs);
      }),
    ]);
    return typeof res === 'string' && res.toUpperCase() === 'PONG';
  } catch {
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Publishes an event payload to a Redis Pub/Sub channel (compatible with local Redis & Upstash REST).
 * - On `henotic:leads:live`: also pushes onto a capped 300s Redis list so stateless
 *   PM2 web workers polling endpoints never miss cross-instance lead updates.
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
