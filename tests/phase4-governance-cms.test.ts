import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const revalidateTagMock = vi.fn();
const revalidatePathMock = vi.fn();

vi.mock('next/cache', () => ({
  revalidateTag: (...args: unknown[]) => revalidateTagMock(...args),
  revalidatePath: (...args: unknown[]) => revalidatePathMock(...args),
}));

import {
  Partners,
  PartnerServices,
  MedicalReviewers,
  SlugRedirects,
  PublishedPages,
  StaffAuditLogs,
} from '../payload-cms/src/collections/governanceCollections';
import {
  createIoRedisAdapter,
  resetRedisClientForTests,
  setRedisClientForTests,
  type IoRedisLike,
} from '@/lib/cache/redis';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { flushAndProcess } from '@/lib/webhook/queue';

const readRepoFile = (relPath: string) =>
  fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');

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

  return { adapter: createIoRedisAdapter(io), kv, sets };
}

describe('Phase 4 — Payload CMS Admin Parity for Governance Collections', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    resetRedisClientForTests();
  });

  it('registers all 6 governance collections in payload-cms/src/payload.config.ts', () => {
    const slugs = [
      Partners.slug,
      PartnerServices.slug,
      MedicalReviewers.slug,
      SlugRedirects.slug,
      PublishedPages.slug,
      StaffAuditLogs.slug,
    ];
    expect(slugs).toEqual([
      'partners',
      'partner-services',
      'medical-reviewers',
      'slug-redirects',
      'published-pages',
      'staff-audit-logs',
    ]);

    const configSrc = readRepoFile('payload-cms/src/payload.config.ts');
    for (const sym of [
      'Partners',
      'PartnerServices',
      'MedicalReviewers',
      'SlugRedirects',
      'PublishedPages',
      'StaffAuditLogs',
    ]) {
      expect(configSrc).toContain(sym);
    }
  });

  it('enforces DPDP append-only access rules and eventId mapping on StaffAuditLogs', () => {
    const readAccess = StaffAuditLogs.access?.read as (args: unknown) => boolean;
    const createAccess = StaffAuditLogs.access?.create as (args: unknown) => boolean;
    const updateAccess = StaffAuditLogs.access?.update as (args: unknown) => boolean;
    const deleteAccess = StaffAuditLogs.access?.delete as (args: unknown) => boolean;

    expect(readAccess({ req: { user: null } })).toBe(false);
    expect(readAccess({ req: { user: { role: 'editor' } } })).toBe(false);
    expect(readAccess({ req: { user: { role: 'front_desk_coordinator' } } })).toBe(false);
    expect(readAccess({ req: { user: { role: 'admin' } } })).toBe(true);

    expect(createAccess({ req: { user: null } })).toBe(false);
    expect(createAccess({ req: { user: { role: 'editor' } } })).toBe(false);
    expect(createAccess({ req: { user: { role: 'phlebotomy_dispatch' } } })).toBe(true);
    expect(createAccess({ req: { user: { role: 'front_desk_coordinator' } } })).toBe(true);
    expect(createAccess({ req: { user: { role: 'admin' } } })).toBe(true);

    expect(updateAccess({ req: { user: { role: 'admin' } } })).toBe(false);
    expect(deleteAccess({ req: { user: { role: 'admin' } } })).toBe(false);

    const beforeValidate = StaffAuditLogs.hooks?.beforeValidate?.[0] as (args: {
      data?: Record<string, unknown>;
    }) => Record<string, unknown>;
    const transformed = beforeValidate({
      data: { id: 'audit_1234_abcd', action: 'view_prescription' },
    });
    expect(transformed.id).toBeUndefined();
    expect(transformed.eventId).toBe('audit_1234_abcd');
  });

  it('defines idempotent additive SQL DDL for all 6 tables, rels, and locked_documents_rels columns', () => {
    const sql = readRepoFile('deploy/gcp-vm/sql/004-governance-collections.sql');
    for (const table of [
      'partners',
      'partner_services',
      'medical_reviewers',
      'slug_redirects',
      'published_pages',
      'published_pages_rels',
      'staff_audit_logs',
    ]) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
    for (const col of [
      'partners_id',
      'partner_services_id',
      'medical_reviewers_id',
      'slug_redirects_id',
      'published_pages_id',
      'staff_audit_logs_id',
    ]) {
      expect(sql).toContain(`ADD COLUMN IF NOT EXISTS ${col} integer`);
    }
    expect(sql).toContain('partner_services_partner_service_slug_uniq');
  });

  it('flushes governance-partners and governance-routes Redis caches and tags in queue worker', async () => {
    const { adapter, kv, sets } = createInMemoryIoRedis();
    setRedisClientForTests(adapter);

    kv.set('wp:payload:partners:all', '[]');
    kv.set('wp:payload:partner-services:all', '[]');
    kv.set('wp:payload:slug-redirects:all', '[]');
    kv.set('wp:payload:published-pages:all', '[]');
    kv.set('wp:payload:dexa-pages:slug:dexa-bone-scan', '{}');

    sets.set('revalidate:queue:governance-partners', new Set(['henotic-diagnostics-410210']));
    const partnersRes = await flushAndProcess('governance-partners');
    expect(partnersRes.mode).toBe('tag-invalidate');
    expect(kv.has('wp:payload:partners:all')).toBe(false);
    expect(kv.has('wp:payload:partner-services:all')).toBe(false);
    expect(kv.has('wp:payload:dexa-pages:slug:dexa-bone-scan')).toBe(true);
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.servicesList, 'max');
    expect(revalidateTagMock).toHaveBeenCalledWith(CACHE_TAGS.locationsList, 'max');

    sets.set('revalidate:queue:governance-routes', new Set(['/services/hsg-test']));
    const routesRes = await flushAndProcess('governance-routes');
    expect(routesRes.mode).toBe('tag-invalidate');
    expect(kv.has('wp:payload:slug-redirects:all')).toBe(false);
    expect(kv.has('wp:payload:published-pages:all')).toBe(false);
    expect(revalidateTagMock).toHaveBeenCalledWith('route-status', 'max');
    expect(revalidateTagMock).toHaveBeenCalledWith('sitemaps', 'max');
  });
});
