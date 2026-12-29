import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';

const revalidateTagMock = vi.fn();
const revalidatePathMock = vi.fn();

vi.mock('next/cache', () => ({
  revalidateTag: (...args: unknown[]) => revalidateTagMock(...args),
  revalidatePath: (...args: unknown[]) => revalidatePathMock(...args),
}));

import {
  createIoRedisAdapter,
  resetRedisClientForTests,
  setRedisClientForTests,
  type IoRedisLike,
} from '@/lib/cache/redis';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { POST as revalidatePost } from '@/app/api/revalidate/route';
import { flushAndProcess } from '@/lib/webhook/queue';

function globToRegex(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${escaped}$`);
}

function createInMemoryIoRedis() {
  const kv = new Map<string, string>();
  const sets = new Map<string, Set<string>>();
  const lists = new Map<string, string[]>();

  const io: IoRedisLike = {
    get: vi.fn(async (key: string) => (kv.has(key) ? kv.get(key)! : null)),
    set: vi.fn(async (...args: Array<string | number>) => {
      const key = String(args[0]);
      const val = String(args[1]);
      const hasNx = args.slice(2).some((a) => String(a).toUpperCase() === 'NX');
      if (hasNx && kv.has(key)) return null;
      kv.set(key, val);
      return 'OK';
    }),
    del: vi.fn(async (...keys: string[]) => {
      let count = 0;
      for (const k of keys) {
        if (kv.delete(k)) count += 1;
        if (sets.delete(k)) count += 1;
        if (lists.delete(k)) count += 1;
      }
      return count;
    }),
    incr: vi.fn(async (key: string) => {
      const next = (Number(kv.get(key)) || 0) + 1;
      kv.set(key, String(next));
      return next;
    }),
    expire: vi.fn(async () => 1),
    pexpire: vi.fn(async () => 1),
    pttl: vi.fn(async () => 60000),
    publish: vi.fn(async () => 1),
    lpush: vi.fn(async (key: string, ...elements: string[]) => {
      const existing = lists.get(key) ?? [];
      for (const el of elements) existing.unshift(el);
      lists.set(key, existing);
      return existing.length;
    }),
    ltrim: vi.fn(async (key: string, start: number, stop: number) => {
      const existing = lists.get(key) ?? [];
      lists.set(key, existing.slice(start, stop + 1));
      return 'OK';
    }),
    lrange: vi.fn(async (key: string, start: number, stop: number) => {
      const existing = lists.get(key) ?? [];
      return existing.slice(start, stop + 1);
    }),
    sadd: vi.fn(async (key: string, ...members: string[]) => {
      const set = sets.get(key) ?? new Set<string>();
      let added = 0;
      for (const m of members) {
        if (!set.has(m)) {
          set.add(m);
          added += 1;
        }
      }
      sets.set(key, set);
      return added;
    }),
    scard: vi.fn(async (key: string) => sets.get(key)?.size ?? 0),
    smembers: vi.fn(async (key: string) => Array.from(sets.get(key) ?? [])),
    scan: vi.fn(async (...args: Array<string | number>) => {
      let match = '*';
      for (let i = 1; i < args.length; i += 2) {
        if (String(args[i]).toUpperCase() === 'MATCH') {
          match = String(args[i + 1] ?? '*');
        }
      }
      const rx = globToRegex(match);
      const keys = Array.from(kv.keys()).filter((k) => rx.test(k));
      return ['0', keys] as [string, string[]];
    }),
    ping: vi.fn(async () => 'PONG'),
    eval: vi.fn(async () => 1),
  };

  return { adapter: createIoRedisAdapter(io), kv, sets, lists };
}

describe('Payload CMS Redis cache purging', () => {
  const ORIGINAL_SECRET = process.env.REVALIDATION_SECRET;
  const TEST_SECRET = 'test-revalidate-secret-payload-cache';

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.REVALIDATION_SECRET = TEST_SECRET;
  });

  afterEach(() => {
    resetRedisClientForTests();
    if (ORIGINAL_SECRET === undefined) {
      delete process.env.REVALIDATION_SECRET;
    } else {
      process.env.REVALIDATION_SECRET = ORIGINAL_SECRET;
    }
  });

  it('purges wp:payload:* keys and revalidates silo tags on purge: true while preserving live lead keys', async () => {
    const { adapter, kv, lists } = createInMemoryIoRedis();
    setRedisClientForTests(adapter);

    kv.set('wp:payload:fertility-pages:slug:ssg-test', '{"price":3199}');
    kv.set(
      'wp:payload:fertility-packages:fertility-packages:{"limit":50}',
      '{"docs":[{"code":"FER-PKG-03"}]}',
    );
    kv.set('wp:payload:globals:fertility-trust', '{"googleRating":{}}');
    kv.set('henotic:leads:live:events', 'keep-me');
    lists.set('henotic:leads:live:events', ['{"lead":1}']);

    const req = new NextRequest('http://localhost:3000/api/revalidate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '127.0.0.1',
      },
      body: JSON.stringify({ secret: TEST_SECRET, purge: true }),
    });

    const res = await revalidatePost(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.mode).toBe('full-purge');
    expect(json.redis.payload).toBeGreaterThanOrEqual(2);
    expect(kv.has('wp:payload:fertility-pages:slug:ssg-test')).toBe(false);
    expect(kv.has('wp:payload:fertility-packages:fertility-packages:{"limit":50}')).toBe(false);
    expect(kv.has('wp:payload:globals:fertility-trust')).toBe(false);
    expect(kv.has('henotic:leads:live:events')).toBe(true);
    expect(lists.get('henotic:leads:live:events')).toEqual(['{"lead":1}']);
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.fertilityServices, 'max');
  });

  it('purges fertility Payload Redis collections and trust global on fertilitySilo cascade', async () => {
    const { adapter, kv } = createInMemoryIoRedis();
    setRedisClientForTests(adapter);

    kv.set('wp:payload:fertility-pages:slug:ssg-test', '{"price":3199}');
    kv.set('wp:payload:fertility-packages:all', '{"docs":[]}');
    kv.set('wp:payload:globals:fertility-trust', '{"ok":true}');
    kv.set('wp:payload:dexa-pages:slug:dexa-bone-scan', '{"price":4500}');

    const req = new NextRequest('http://localhost:3000/api/revalidate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '127.0.0.2',
      },
      body: JSON.stringify({
        secret: TEST_SECRET,
        fertilitySilo: true,
        fertilitySlug: 'ssg-test',
      }),
    });

    const res = await revalidatePost(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.mode).toBe('fertility-silo-cascade');
    expect(kv.has('wp:payload:fertility-pages:slug:ssg-test')).toBe(false);
    expect(kv.has('wp:payload:fertility-packages:all')).toBe(false);
    expect(kv.has('wp:payload:globals:fertility-trust')).toBe(false);
    expect(kv.has('wp:payload:dexa-pages:slug:dexa-bone-scan')).toBe(true);
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.fertilityServices, 'max');
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.service('ssg-test'), 'max');
  });

  it('flushAndProcess("fertility-page") purges fertility-pages Redis cache and revalidates tags', async () => {
    const { adapter, kv, sets } = createInMemoryIoRedis();
    setRedisClientForTests(adapter);

    kv.set('wp:payload:fertility-pages:slug:ssg-test', '{"price":3199}');
    kv.set('wp:payload:globals:fertility-trust', '{"ok":true}');
    kv.set('wp:payload:dexa-pages:slug:dexa-bone-scan', '{"price":4500}');
    sets.set('revalidate:queue:fertility-page', new Set(['ssg-test']));

    const result = await flushAndProcess('fertility-page');

    expect(result.mode).toBe('tag-invalidate');
    expect(result.processed).toBe(1);
    expect(result.slugs).toEqual(['ssg-test']);
    expect(kv.has('wp:payload:fertility-pages:slug:ssg-test')).toBe(false);
    expect(kv.has('wp:payload:globals:fertility-trust')).toBe(false);
    expect(kv.has('wp:payload:dexa-pages:slug:dexa-bone-scan')).toBe(true);
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.fertilityServices, 'max');
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.fertilitySilo, 'max');
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.service('ssg-test'), 'max');
  });
});
