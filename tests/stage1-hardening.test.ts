import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  computeTokenJaccardSimilarity,
  evaluateWesDoorwayGuard,
} from '@/lib/pseo/quality-gate';
import {
  broadcastRouteCacheFlush,
  flushRouteActionCache,
  resetRouteCacheEpochForTests,
  resolveRouteAction,
  syncRouteCacheFlushFromRedis,
} from '@/lib/pseo/route-action-cache';
import {
  REDIS_CHANNELS,
  REDIS_KEYS,
  resetRedisClientForTests,
  setRedisClientForTests,
  type RedisPubSubClient,
} from '@/lib/cache/redis';
import { CATEGORY_TEMPLATE_BLOCK_MAP, getTemplateBlockForCategory } from '@/components/silos/registry';
import { getCategorySlugs } from '@/lib/pseo/engine';
import { normalizePatientPhone } from '@/lib/validations/bookingSchema';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import { getAllMergedLeads, savePrescriptionFile } from '@/lib/leads/lead-service';
import { readStaffAuditLogs, hashClientIp } from '@/lib/leads/audit-log';
import {
  chunkRevalidateTags,
  computeAdvisoryLockKey,
  postRevalidateTagsBatched,
  withWorkerAdvisoryLock,
  type AdvisoryLockSqlRunner,
} from '@/lib/pseo/worker-lock';
import { scanExpiringPartnerVerifications } from '@/lib/pseo/partner-expiry';
import { StaffAuditLogs, canReadStaffAuditLogs } from '@/collections/StaffAuditLogs';
import { POST as submitLeadRoute } from '@/app/api/leads/submit/route';
import { POST as bookingRoute } from '@/app/api/booking/route';
import { GET as getPrescriptionRoute } from '@/app/api/leads/prescriptions/[filename]/route';
import { GET as exportCsvRoute } from '@/app/api/leads/export-csv/route';
import { GET as getLeadByIdRoute } from '@/app/api/leads/[id]/route';
import { GET as getPartnerExpiryRoute } from '@/app/api/admin/partner-expiry/route';

function createMockRedis() {
  const published: Array<{ channel: string; message: string }> = [];
  const lists = new Map<string, string[]>();
  const kv = new Map<string, unknown>();

  const client: RedisPubSubClient = {
    publish: vi.fn(async (channel: string, message: unknown) => {
      published.push({ channel, message: String(message) });
      return 1;
    }),
    lpush: vi.fn(async (key: string, ...elements: unknown[]) => {
      const existing = lists.get(key) ?? [];
      for (const el of elements) existing.unshift(String(el));
      lists.set(key, existing);
      return existing.length;
    }),
    ltrim: vi.fn(async (key: string, start: number, stop: number) => {
      const existing = lists.get(key) ?? [];
      lists.set(key, existing.slice(start, stop + 1));
      return 'OK';
    }),
    lrange: vi.fn(async <TData = string>(key: string, start: number, stop: number) => {
      const existing = lists.get(key) ?? [];
      return existing.slice(start, stop + 1) as unknown as TData[];
    }),
    expire: vi.fn(async () => 1),
    incr: vi.fn(async (key: string) => {
      const next = (Number(kv.get(key)) || 0) + 1;
      kv.set(key, next);
      return next;
    }),
    get: vi.fn(async <TData = unknown>(key: string) => {
      return (kv.has(key) ? kv.get(key) : null) as TData | null;
    }),
    set: vi.fn(async (key: string, value: unknown) => {
      kv.set(key, value);
      return 'OK';
    }),
  };

  return { client, published, lists, kv };
}

describe('Stage 1 Hardening: Deduplication, Unified Leads, Redis Pub/Sub, Locks & DPDP', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'stage1_admin_token_001';
  const COORD_TOKEN = 'stage1_coord_token_002';
  let tempDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    resetRedisClientForTests();
    resetRouteCacheEpochForTests();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-stage1-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.PAGE_STATUS_FILE = path.join(tempDir, 'page-status.json');
    process.env.SLUG_REDIRECTS_FILE = path.join(tempDir, 'slug-redirects.json');
    process.env.WORKER_LOCK_DIR = path.join(tempDir, 'locks');
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.COORDINATOR_TOKEN = COORD_TOKEN;
    delete process.env.DATABASE_URL;
    delete process.env.MONGODB_URI;
    delete process.env.PAYLOAD_CMS_URL;
    delete process.env.PAYLOAD_API_KEY;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    flushRouteActionCache();
  });

  afterEach(() => {
    resetRedisClientForTests();
    resetRouteCacheEpochForTests();
    flushRouteActionCache();
    process.env = { ...originalEnv };
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('removes retired split-brain files and consolidates exports into quality-gate & silo registry', () => {
    expect(fs.existsSync(path.join(process.cwd(), 'src/lib/pseo/doorway-guard.ts'))).toBe(false);
    expect(fs.existsSync(path.join(process.cwd(), 'src/lib/pseo/page-status-store.ts'))).toBe(false);
    expect(fs.existsSync(path.join(process.cwd(), 'src/lib/cache/route-status.ts'))).toBe(false);

    // Merged doorway guard works from quality-gate.ts
    expect(computeTokenJaccardSimilarity('whole exome sequencing mumbai', 'whole exome sequencing mumbai')).toBe(1);
    const aliasCheck = evaluateWesDoorwayGuard({
      geneticTestSlug: 'whole-exome-sequencing',
      locationSlug: 'pune-city',
    });
    expect(aliasCheck.isIndexable).toBe(false);

    // Every active category is mapped to one of the 4 verified-data block types
    const validBlocks = new Set(['genetics', 'pathology_allergy', 'radiology_imaging', 'nuclear_pet_ct']);
    for (const cat of getCategorySlugs()) {
      expect(cat in CATEGORY_TEMPLATE_BLOCK_MAP, `missing category mapping: ${cat}`).toBe(true);
      expect(validBlocks.has(getTemplateBlockForCategory(cat))).toBe(true);
    }
  });

  it('broadcasts cache flushes on henotic:cache:flush and invalidates stale L1 LRU across workers', async () => {
    const mock = createMockRedis();
    setRedisClientForTests(mock.client);

    fs.writeFileSync(
      process.env.PAGE_STATUS_FILE!,
      JSON.stringify({ mode: 'report-only', pages: {}, removed: [] }),
    );
    flushRouteActionCache();
    expect(await syncRouteCacheFlushFromRedis()).toBe(false); // initialize epoch=0

    // Prime L1 LRU with 'pass'
    expect(resolveRouteAction('/services/ct-scans/ct-scan/navi-mumbai/kharghar')).toEqual({ action: 'pass' });

    // Update backing store to removed, simulate another worker broadcasting flush
    fs.writeFileSync(
      process.env.PAGE_STATUS_FILE!,
      JSON.stringify({
        mode: 'enforce',
        pages: {},
        removed: ['/services/ct-scans/ct-scan/navi-mumbai/kharghar'],
      }),
    );

    const flushRes = await broadcastRouteCacheFlush({ reason: 'test-flush', tags: ['route-status'] });
    expect(flushRes.flushedLocal).toBe(true);
    expect(flushRes.publishedRedis).toBe(true);
    expect(flushRes.epoch).toBe(1);
    expect(mock.published.some((p) => p.channel === REDIS_CHANNELS.CACHE_FLUSH)).toBe(true);

    // Simulate second PM2 worker behind at epoch 0 catching up via Redis epoch check
    resetRouteCacheEpochForTests();
    mock.kv.set(REDIS_KEYS.CACHE_FLUSH_EPOCH, 0);
    await syncRouteCacheFlushFromRedis();
    mock.kv.set(REDIS_KEYS.CACHE_FLUSH_EPOCH, 1);

    const synced = await syncRouteCacheFlushFromRedis();
    expect(synced).toBe(true);
    expect(resolveRouteAction('/services/ct-scans/ct-scan/navi-mumbai/kharghar')).toEqual({ action: '410' });
  });

  it('unifies /api/booking and /api/leads/submit with NRI phone, consentAcceptedAt, gclid, sourcePagePath & Redis Pub/Sub live fanout', async () => {
    const mock = createMockRedis();
    setRedisClientForTests(mock.client);

    // Phone normalization check
    expect(normalizePatientPhone('+91 98200 12345')).toBe('9820012345');
    expect(normalizePatientPhone('+1 (415) 555-2671')).toBe('+14155552671');
    expect(normalizePatientPhone('00971 50 123 4567')).toBe('+971501234567');
    expect(normalizePatientPhone('+91 12345')).toBe('');
    expect(normalizePatientPhone('12345')).toBe('');

    const consentIso = '2026-12-25T10:00:00.000Z';

    // 1. /api/leads/submit with NRI phone + full attribution
    const leadsRes = await submitLeadRoute(
      new Request('http://localhost:3000/api/leads/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.1.0.1' },
        body: JSON.stringify({
          name: 'Arjun Mehta',
          phone: '+1 415 555 2671',
          service: 'Whole Exome Sequencing',
          city: 'Kharghar',
          pincode: '410210',
          gclid: 'GCLID_SUBMIT_1',
          utm_source: 'google',
          pageUrl: 'https://www.henoticdiagnostics.com/services/genetic-testing/whole-exome-sequencing/kharghar',
          consentAcceptedAt: consentIso,
        }),
      }),
    );
    expect(leadsRes.status).toBe(201);
    const leadsJson = await leadsRes.json();
    expect(leadsJson.consentAcceptedAt).toBe(consentIso);

    // 2. /api/booking with NRI phone + consent rejection test
    const badConsentRes = await bookingRoute(
      new Request('http://localhost:3000/api/booking', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.1.0.2' },
        body: JSON.stringify({
          name: 'Sara Khan',
          phone: '+971 50 123 4567',
          service: 'Allergy Blood Test',
          consentAccepted: false,
        }),
      }),
    );
    expect(badConsentRes.status).toBe(400);

    const bookingRes = await bookingRoute(
      new Request('http://localhost:3000/api/booking', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.1.0.3' },
        body: JSON.stringify({
          name: 'Sara Khan',
          phone: '+971 50 123 4567',
          service: 'Allergy Blood Test',
          source: '/services/allergy-testing/allergy-blood-test/vashi',
          gclid: 'GCLID_BOOKING_2',
          channel: 'allergy_modal',
        }),
      }),
    );
    expect(bookingRes.status).toBe(200);

    // Wait one tick for fire-and-forget Redis publish promises
    await new Promise((r) => setTimeout(r, 25));

    const stored = getAllMergedLeads();
    expect(stored).toHaveLength(2);
    const nriLead1 = stored.find((l) => l.name === 'Arjun Mehta');
    const nriLead2 = stored.find((l) => l.name === 'Sara Khan');
    expect(nriLead1?.phone).toBe('+14155552671');
    expect(nriLead1?.gclid).toBe('GCLID_SUBMIT_1');
    expect(nriLead1?.sourcePagePath).toBe('/services/genetic-testing/whole-exome-sequencing/kharghar');
    expect(nriLead1?.consentAcceptedAt).toBe(consentIso);
    expect(nriLead2?.phone).toBe('+971501234567');
    expect(nriLead2?.gclid).toBe('GCLID_BOOKING_2');
    expect(nriLead2?.sourcePagePath).toBe('/services/allergy-testing/allergy-blood-test/vashi');
    expect(Number.isFinite(Date.parse(nriLead2?.consentAcceptedAt || ''))).toBe(true);

    // Both leads broadcast on henotic:leads:live
    const livePublishes = mock.published.filter((p) => p.channel === REDIS_CHANNELS.LEADS_LIVE);
    expect(livePublishes.length).toBeGreaterThanOrEqual(2);
  });

  it('enforces worker advisory locking (Postgres & file fallback) and 100-tag batching', async () => {
    // 1. Mock Postgres advisory lock contention + release on error
    const queries: string[] = [];
    let isLocked = false;
    const mockSql: AdvisoryLockSqlRunner = {
      query: async (sql: string) => {
        queries.push(sql);
        if (sql.includes('pg_try_advisory_lock')) {
          if (isLocked) return { rows: [{ locked: false }] };
          isLocked = true;
          return { rows: [{ locked: true }] };
        }
        if (sql.includes('pg_advisory_unlock')) {
          isLocked = false;
          return { rows: [{ pg_advisory_unlock: true }] };
        }
        return { rows: [] };
      },
    };

    const key = computeAdvisoryLockKey('henotic:worker:run-quality-gate');
    expect(typeof key).toBe('number');
    expect(key).toBe(computeAdvisoryLockKey('henotic:worker:run-quality-gate'));

    await expect(
      withWorkerAdvisoryLock(
        'pg-error-test',
        async () => {
          const nested = await withWorkerAdvisoryLock(
            'pg-error-test',
            async () => 'should-skip',
            { sqlRunner: mockSql },
          );
          expect(nested.acquired).toBe(false);
          throw new Error('simulated worker crash');
        },
        { sqlRunner: mockSql },
      ),
    ).rejects.toThrow('simulated worker crash');

    expect(isLocked).toBe(false);
    expect(queries.some((q) => q.includes('pg_advisory_unlock'))).toBe(true);

    // 2. File-lock fallback contention check
    const fileOutcome = await withWorkerAdvisoryLock('file-lock-test', async () => {
      const overlap = await withWorkerAdvisoryLock('file-lock-test', async () => 'nope');
      expect(overlap.acquired).toBe(false);
      return 'ok';
    });
    expect(fileOutcome.acquired).toBe(true);
    expect(fileOutcome.mode).toBe('file');

    // 3. 100-tag batching
    const tags = Array.from({ length: 250 }, (_, i) => `wp:service:test-${i}`);
    expect(chunkRevalidateTags(tags, 100).map((b) => b.length)).toEqual([100, 100, 50]);

    const sentSizes: number[] = [];
    const mockFetch = vi.fn(async (_url: string | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body)) as { tags: string[] };
      sentSizes.push(body.tags.length);
      return new Response(JSON.stringify({ revalidated: true }), { status: 200 });
    });
    const batchRes = await postRevalidateTagsBatched(tags, {
      siteUrl: 'https://www.henoticdiagnostics.com',
      secret: 'test-secret',
      chunkSize: 100,
      fetchImpl: mockFetch as unknown as typeof fetch,
    });
    expect(batchRes.totalTags).toBe(250);
    expect(batchRes.batchesSent).toBe(3);
    expect(sentSizes).toEqual([100, 100, 50]);
  });

  it('records append-only DPDP StaffAuditLogs on prescription, CSV & patient lead access', async () => {
    expect(StaffAuditLogs.slug).toBe('staff-audit-logs');
    expect(StaffAuditLogs.access.update()).toBe(false);
    expect(StaffAuditLogs.access.delete()).toBe(false);
    expect(canReadStaffAuditLogs({ req: { user: { role: 'admin' } } })).toBe(true);
    expect(canReadStaffAuditLogs({ req: { user: { role: 'front_desk_coordinator' } } })).toBe(false);

    // Seed a lead and prescription
    const createRes = await submitLeadRoute(
      new Request('http://localhost:3000/api/leads/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({
          name: 'Kavita Rao',
          phone: '9820998877',
          service: 'CBC Test',
          city: 'Vashi',
        }),
      }),
    );
    const created = await createRes.json();
    const rx = savePrescriptionFile(
      Buffer.from('%PDF-1.4 audit-test'),
      'rx.pdf',
      'application/pdf',
      'pdf',
    );

    // 1. Prescription view -> view_prescription + security headers
    const rxRes = await getPrescriptionRoute(
      new NextRequest(`http://localhost:3000/api/leads/prescriptions/${rx.filename}`, {
        headers: { 'x-admin-token': COORD_TOKEN, 'x-forwarded-for': '198.51.100.42' },
      }),
      { params: Promise.resolve({ filename: rx.filename }) },
    );
    expect(rxRes.status).toBe(200);
    expect(rxRes.headers.get('x-content-type-options')).toBe('nosniff');
    expect(rxRes.headers.get('cache-control')).toBe('private, no-store');

    // 2. CSV export -> export_leads_csv
    const csvRes = await exportCsvRoute(
      new NextRequest('http://localhost:3000/api/leads/export-csv?range=today', {
        headers: { 'x-admin-token': ADMIN_TOKEN, 'x-forwarded-for': '198.51.100.43' },
      }),
    );
    expect(csvRes.status).toBe(200);

    // 3. Lead GET -> view_patient_lead
    const viewLeadRes = await getLeadByIdRoute(
      new NextRequest(`http://localhost:3000/api/leads/${created.id}`, {
        headers: { 'x-admin-token': ADMIN_TOKEN, 'x-forwarded-for': '198.51.100.44' },
      }),
      { params: Promise.resolve({ id: created.id }) },
    );
    expect(viewLeadRes.status).toBe(200);

    const logs = readStaffAuditLogs(20);
    expect(logs.some((l) => l.action === 'view_prescription' && l.targetId === rx.filename && l.ipHash === hashClientIp('198.51.100.42'))).toBe(true);
    expect(logs.some((l) => l.action === 'export_leads_csv' && l.targetCollection === 'booking-leads' && l.ipHash === hashClientIp('198.51.100.43'))).toBe(true);
    expect(logs.some((l) => l.action === 'view_patient_lead' && l.targetId === created.id && l.ipHash === hashClientIp('198.51.100.44'))).toBe(true);
    expect(JSON.stringify(logs)).not.toContain('198.51.100.42');
  });

  it('detects 75–89 day expiring partner verifications and auth-gates /api/admin/partner-expiry', async () => {
    const now = new Date('2026-12-25T00:00:00.000Z');
    const daysAgoIso = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();

    const report = scanExpiringPartnerVerifications(
      [
        { slug: 'p-74', name: 'Healthy Hub', locality: 'Vashi', pincode: '400703', region: 'Navi Mumbai', verifiedAt: daysAgoIso(74), isActive: true },
        { slug: 'p-75', name: 'Warn 75 Hub', locality: 'Nerul', pincode: '400706', region: 'Navi Mumbai', verifiedAt: daysAgoIso(75), isActive: true },
        { slug: 'p-89', name: 'Warn 89 Hub', locality: 'Panvel', pincode: '410206', region: 'Raigad', verifiedAt: daysAgoIso(89), isActive: true },
        { slug: 'p-90', name: 'Expired 90 Hub', locality: 'Belapur', pincode: '400614', region: 'Navi Mumbai', verifiedAt: daysAgoIso(90), isActive: true },
        { slug: 'p-inactive', name: 'Inactive Hub', locality: 'Kharghar', pincode: '410210', region: 'Navi Mumbai', verifiedAt: daysAgoIso(95), isActive: false },
      ],
      now,
    );

    expect(report.totalActivePartners).toBe(4);
    expect(report.healthyCount).toBe(1);
    expect(report.expiringSoon.map((i) => ({ slug: i.slug, daysUntilExpiry: i.daysUntilExpiry }))).toEqual([
      { slug: 'p-89', daysUntilExpiry: 1 },
      { slug: 'p-75', daysUntilExpiry: 15 },
    ]);
    expect(report.expired.map((i) => i.slug)).toEqual(['p-90']);

    const unauth = await getPartnerExpiryRoute(
      new NextRequest('http://localhost:3000/api/admin/partner-expiry'),
    );
    expect(unauth.status).toBe(401);

    const authed = await getPartnerExpiryRoute(
      new NextRequest('http://localhost:3000/api/admin/partner-expiry', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(authed.status).toBe(200);
    const json = await authed.json();
    expect(json.warningWindowDays).toEqual([75, 89]);
    expect(json.cutoffDays).toBe(90);
    expect(typeof json.totalActivePartners).toBe('number');
  });
});
