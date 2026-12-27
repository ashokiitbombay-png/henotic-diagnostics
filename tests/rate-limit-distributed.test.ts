import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const { mockGetRedis, mockLimit, MockRatelimit } = vi.hoisted(() => {
  const limitFn = vi.fn();
  const getRedisFn = vi.fn();
  class FakeRatelimit {
    static slidingWindow = vi.fn(() => 'sliding-window-config');
    limit = limitFn;
  }
  return {
    mockGetRedis: getRedisFn,
    mockLimit: limitFn,
    MockRatelimit: FakeRatelimit,
  };
});

vi.mock('@/lib/cache/redis', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/cache/redis')>();
  return {
    ...actual,
    getRedis: mockGetRedis,
  };
});

vi.mock('@upstash/ratelimit', () => ({
  Ratelimit: MockRatelimit,
}));

import { createIoRedisAdapter, isLocalRedisAdapter, type IoRedisLike } from '@/lib/cache/redis';
import { rateLimitDistributed, resetRateLimitMemoryStore } from '@/lib/rate-limit';

function createFakeIoRedis(): IoRedisLike {
  const kv = new Map<string, string>();
  const lists = new Map<string, string[]>();
  const sets = new Map<string, Set<string>>();
  const evalCounts = new Map<string, number>();

  return {
    async get(key) {
      return kv.has(key) ? kv.get(key)! : null;
    },
    async set(key, value, ...args) {
      const hasNx = args.includes('NX');
      if (hasNx && kv.has(String(key))) return null;
      kv.set(String(key), String(value));
      return 'OK';
    },
    async del(...keys) {
      let n = 0;
      for (const k of keys) {
        if (kv.delete(k)) n++;
      }
      return n;
    },
    async incr(key) {
      const next = Number(kv.get(key) ?? 0) + 1;
      kv.set(key, String(next));
      return next;
    },
    async expire() {
      return 1;
    },
    async pexpire() {
      return 1;
    },
    async pttl() {
      return 45_000;
    },
    async publish() {
      return 1;
    },
    async lpush(key, ...els) {
      const arr = lists.get(key) ?? [];
      arr.unshift(...els);
      lists.set(key, arr);
      return arr.length;
    },
    async ltrim(key, start, stop) {
      const arr = lists.get(key) ?? [];
      lists.set(key, arr.slice(start, stop + 1));
      return 'OK';
    },
    async lrange(key, start, stop) {
      const arr = lists.get(key) ?? [];
      return arr.slice(start, stop + 1);
    },
    async sadd(key, ...members) {
      const set = sets.get(key) ?? new Set<string>();
      let added = 0;
      for (const m of members) {
        if (!set.has(m)) {
          set.add(m);
          added++;
        }
      }
      sets.set(key, set);
      return added;
    },
    async scard(key) {
      return (sets.get(key) ?? new Set()).size;
    },
    async smembers(key) {
      return [...(sets.get(key) ?? new Set())];
    },
    async scan(_cursor, ...args) {
      const matchIdx = args.indexOf('MATCH');
      const pattern = matchIdx >= 0 ? String(args[matchIdx + 1]) : '*';
      const prefix = pattern.replace(/\*$/, '');
      const keys = [...kv.keys()].filter((k) => k.startsWith(prefix));
      return ['0', keys];
    },
    async ping() {
      return 'PONG';
    },
    async eval(_script, _numKeys, key, windowMs) {
      const k = String(key);
      const next = (evalCounts.get(k) ?? 0) + 1;
      evalCounts.set(k, next);
      return [next, Number(windowMs)];
    },
    async quit() {
      return 'OK';
    },
  };
}

describe('Distributed Rate Limiter with Local Redis, Upstash & In-Memory Fallback', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetRateLimitMemoryStore();
  });

  afterEach(() => {
    resetRateLimitMemoryStore();
  });

  it('enforces limits via in-memory sliding window when Redis is unconfigured', async () => {
    mockGetRedis.mockReturnValue(null);

    const r1 = await rateLimitDistributed('test-fallback-key', 2, 60_000);
    expect(r1.success).toBe(true);
    expect(r1.remaining).toBe(1);

    const r2 = await rateLimitDistributed('test-fallback-key', 2, 60_000);
    expect(r2.success).toBe(true);
    expect(r2.remaining).toBe(0);

    const r3 = await rateLimitDistributed('test-fallback-key', 2, 60_000);
    expect(r3.success).toBe(false);
    expect(r3.remaining).toBe(0);
    expect(mockLimit).not.toHaveBeenCalled();
  });

  it('uses @upstash/ratelimit when Upstash Redis client is configured', async () => {
    const fakeRedisClient = { id: 'mock-redis-client' };
    mockGetRedis.mockReturnValue(fakeRedisClient);
    mockLimit.mockResolvedValue({
      success: true,
      remaining: 4,
      reset: 1790000000000,
    });

    const result = await rateLimitDistributed('booking:1.2.3.4', 5, 60_000);
    expect(MockRatelimit.slidingWindow).toHaveBeenCalledWith(5, '60 s');
    expect(mockLimit).toHaveBeenCalledWith('booking:1.2.3.4');
    expect(result).toEqual({
      success: true,
      remaining: 4,
      resetTime: 1790000000000,
    });
  });

  it('falls back cleanly to in-memory limiter if Upstash Redis throws at runtime', async () => {
    const fakeRedisClient = { id: 'mock-redis-failing' };
    mockGetRedis.mockReturnValue(fakeRedisClient);
    mockLimit.mockRejectedValue(new Error('Upstash connection timed out'));

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const res = await rateLimitDistributed('otp-ip:5.6.7.8', 1, 60_000);
    expect(res.success).toBe(true);
    expect(res.remaining).toBe(0);

    const blocked = await rateLimitDistributed('otp-ip:5.6.7.8', 1, 60_000);
    expect(blocked.success).toBe(false);
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it('wraps ioredis with Upstash-compatible semantics and enforces Lua fixed-window rate limits', async () => {
    const adapter = createIoRedisAdapter(createFakeIoRedis());
    expect(isLocalRedisAdapter(adapter)).toBe(true);

    expect(await adapter.set('wp:service:ct-scan', { price: 2500 }, { ex: 60, nx: true })).toBe('OK');
    expect(await adapter.set('wp:service:ct-scan', { price: 9999 }, { nx: true })).toBeNull();
    expect(await adapter.get<{ price: number }>('wp:service:ct-scan')).toEqual({ price: 2500 });
    expect(await adapter.scan(0, { match: 'wp:service:*', count: 10 })).toEqual(['0', ['wp:service:ct-scan']]);
    expect(await adapter.incr('henotic:cache:flush:epoch')).toBe(1);
    expect(await adapter.publish('henotic:cache:flush', { ok: true })).toBe(1);
    expect(await adapter.lpush('henotic:leads:live:events', { id: 'L1' })).toBe(1);
    expect(await adapter.lrange<{ id: string }>('henotic:leads:live:events', 0, 5)).toEqual([{ id: 'L1' }]);
    expect(await adapter.ping()).toBe('PONG');

    mockGetRedis.mockReturnValue(adapter);
    const a = await rateLimitDistributed('local-ip:10.0.0.1', 2, 60_000);
    const b = await rateLimitDistributed('local-ip:10.0.0.1', 2, 60_000);
    const c = await rateLimitDistributed('local-ip:10.0.0.1', 2, 60_000);
    expect(a.success).toBe(true);
    expect(a.remaining).toBe(1);
    expect(b.success).toBe(true);
    expect(b.remaining).toBe(0);
    expect(c.success).toBe(false);
    expect(c.remaining).toBe(0);
    expect(mockLimit).not.toHaveBeenCalled();
  });

  it('falls back cleanly to in-memory limiter if local Redis eval throws at runtime', async () => {
    const brokenIo = createFakeIoRedis();
    brokenIo.eval = vi.fn().mockRejectedValue(new Error('READONLY'));
    mockGetRedis.mockReturnValue(createIoRedisAdapter(brokenIo));

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const ok = await rateLimitDistributed('local-fallback:9.9.9.9', 1, 60_000);
    const blocked = await rateLimitDistributed('local-fallback:9.9.9.9', 1, 60_000);
    expect(ok.success).toBe(true);
    expect(blocked.success).toBe(false);
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });
});
