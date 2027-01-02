import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  evaluateSafeEnforcementGate,
  readPseoOpsSnapshot,
} from '@/lib/pseo/ops-summary';
import {
  evaluateSloStatus,
  getDiskUsageSnapshot,
  getLatestBackupSnapshot,
} from '@/lib/sre/resilience';
import { GET as getPseoOps, POST as postPseoOps } from '@/app/api/admin/pseo-ops/route';
import { GET as getHealth } from '@/app/api/health/route';
import { POST as postSession } from '@/app/api/leads/session/route';
import { CSRF_COOKIE_NAME } from '@/lib/auth/csrf';
import { LEAD_SESSION_COOKIE } from '@/lib/leads/lead-auth';
import { resetSessionRevocationStoreForTests } from '@/lib/auth/session-revocation';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import {
  flushPageStatusCache,
  getEffectiveStatus,
} from '@/lib/pseo/route-action-cache';
import {
  getPartnerCoverageStats,
  listPartners,
  resetPartnerCoverageOverlay,
} from '@/lib/pseo/partner-coverage';
import { EXISTING_AUDIT_HEADERS } from '@/workers/partner-coverage-cli';

function extractCookiePair(response: Response, cookieName: string): string {
  const rawSetCookies =
    typeof response.headers.getSetCookie === 'function'
      ? response.headers.getSetCookie()
      : [response.headers.get('set-cookie') || ''];
  for (const header of rawSetCookies) {
    const firstPart = header.split(';')[0]?.trim() || '';
    if (firstPart.startsWith(`${cookieName}=`)) {
      return firstPart;
    }
  }
  return '';
}

describe('Phase 7 — pSEO Quality-Gate Enforcement, Coverage Ops & SRE Resilience', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'phase7_admin_token_xyz';
  const COORD_TOKEN = 'phase7_coord_token_abc';
  let tempDir = '';
  let backupDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    resetSessionRevocationStoreForTests();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase7-data-'));
    backupDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase7-bkp-'));
    process.env.LEAD_DATA_DIR = tempDir;
    delete process.env.PG_BACKUP_DIR;
    process.env.BACKUP_DIR = backupDir;
    process.env.PAGE_STATUS_FILE = path.join(tempDir, 'page-status.json');
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.COORDINATOR_TOKEN = COORD_TOKEN;
    process.env.PAYLOAD_SECRET = 'phase7_signing_secret_123';
    delete process.env.PAYLOAD_CMS_URL;
    delete process.env.DATABASE_URL;
    delete process.env.REDIS_URL;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    if (tempDir && fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
    if (backupDir && fs.existsSync(backupDir)) fs.rmSync(backupDir, { recursive: true, force: true });
  });

  it('enforces safe pSEO enforcement interlock and reads quality-gate & coverage snapshots', () => {
    expect(evaluateSafeEnforcementGate({ enforce: true, draftCount: 5 }).allowed).toBe(false);
    expect(
      evaluateSafeEnforcementGate({ enforce: true, draftCount: 5, allowDraftDemotions: true }).allowed,
    ).toBe(true);
    expect(evaluateSafeEnforcementGate({ enforce: true, draftCount: 0 }).allowed).toBe(true);
    expect(evaluateSafeEnforcementGate({ enforce: false, draftCount: 12 }).allowed).toBe(true);

    fs.writeFileSync(
      path.join(tempDir, 'page-status.json'),
      JSON.stringify({
        mode: 'report-only',
        generatedAt: new Date().toISOString(),
        pages: {
          '/services/mri-services/mri-brain': { status: 'published' },
          '/services/mri-services/mri-knee/pune/baner': {
            status: 'draft',
            failedRules: ['verified-price', 'partner-pincode'],
          },
        },
        removed: ['/services/retired-test'],
      }),
    );

    fs.writeFileSync(
      path.join(tempDir, 'coverage-snapshot.json'),
      JSON.stringify({
        generatedAt: new Date().toISOString(),
        coverageSource: 'static',
        categories: 20,
        totalRoutes: 20890,
        newDrafts: 0,
        churnedToRemoved: 0,
        byLevel: { category: 20, service: 300 },
      }),
    );

    const snap = readPseoOpsSnapshot(tempDir);
    expect(snap.qualityGate.mode).toBe('report-only');
    expect(snap.qualityGate.publishedCount).toBe(1);
    expect(snap.qualityGate.draftCount).toBe(1);
    expect(snap.qualityGate.removedCount).toBe(1);
    expect(snap.qualityGate.failedRuleCounts).toEqual({
      'verified-price': 1,
      'partner-pincode': 1,
    });
    expect(snap.coverage?.totalRoutes).toBe(20890);
    expect(snap.enforcementReadiness.readyToEnforce).toBe(false);
  });

  it('falls back to quality-gate-report.json when page-status.json has lean pages: {} in report-only mode', async () => {
    fs.writeFileSync(
      path.join(tempDir, 'page-status.json'),
      JSON.stringify({
        mode: 'report-only',
        generatedAt: new Date().toISOString(),
        pages: {},
        removed: [],
      }),
    );

    fs.writeFileSync(
      path.join(tempDir, 'quality-gate-report.json'),
      JSON.stringify({
        generatedAt: new Date().toISOString(),
        mode: 'report-only',
        totalEvaluated: 81154,
        passed: 20890,
        failed: 60264,
        failedRuleCounts: {
          'active-partner': 60264,
          'partner-address-pin': 60264,
        },
        sampleFailedPaths: [
          {
            path: '/services/mri-services/mri-brain/pune/baner',
            status: 'draft',
            failedRules: ['active-partner', 'partner-address-pin'],
          },
        ],
      }),
    );

    const snap = readPseoOpsSnapshot(tempDir);
    expect(snap.qualityGate.mode).toBe('report-only');
    expect(snap.qualityGate.totalEvaluated).toBe(81154);
    expect(snap.qualityGate.publishedCount).toBe(20890);
    expect(snap.qualityGate.draftCount).toBe(60264);
    expect(snap.qualityGate.failedRuleCounts).toEqual({
      'active-partner': 60264,
      'partner-address-pin': 60264,
    });
    expect(snap.qualityGate.sampleFailedPaths).toHaveLength(1);
    expect(snap.enforcementReadiness.readyToEnforce).toBe(false);
    expect(snap.enforcementReadiness.blockingReasons[0]).toContain('60264');

    const blockedEnforce = await postPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': ADMIN_TOKEN,
        },
        body: JSON.stringify({ action: 'run_quality_gate', enforce: true }),
      }),
    );
    expect(blockedEnforce.status).toBe(409);
  });

  it('guards /api/admin/pseo-ops by admin RBAC + CSRF and blocks unsafe enforce POST with 409', async () => {
    fs.writeFileSync(
      path.join(tempDir, 'page-status.json'),
      JSON.stringify({
        mode: 'report-only',
        generatedAt: new Date().toISOString(),
        pages: {
          '/services/test/draft-page': { status: 'draft', failedRules: ['verified-price'] },
        },
        removed: [],
      }),
    );

    const unauth = await getPseoOps(new NextRequest('http://localhost:3000/api/admin/pseo-ops'));
    expect(unauth.status).toBe(401);

    const coord = await getPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        headers: { 'x-admin-token': COORD_TOKEN },
      }),
    );
    expect(coord.status).toBe(403);

    const adminGet = await getPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(adminGet.status).toBe(200);
    const getJson = await adminGet.json();
    expect(getJson.ok).toBe(true);
    expect(getJson.snapshot.qualityGate.draftCount).toBe(1);
    expect(getJson.sre.slo).toBeDefined();

    // Unsafe enforce without allowDraftDemotions returns 409 Conflict
    const blockedEnforce = await postPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': ADMIN_TOKEN,
        },
        body: JSON.stringify({ action: 'run_quality_gate', enforce: true }),
      }),
    );
    expect(blockedEnforce.status).toBe(409);

    // Cookie-authenticated POST without CSRF token returns 403
    const loginRes = await postSession(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.70' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    const sessionPair = extractCookiePair(loginRes, LEAD_SESSION_COOKIE);
    const csrfPair = extractCookiePair(loginRes, CSRF_COOKIE_NAME);
    const noCsrfPost = await postPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          cookie: `${sessionPair}; ${csrfPair}`,
        },
        body: JSON.stringify({ action: 'run_coverage_audit', dryRun: true }),
      }),
    );
    expect(noCsrfPost.status).toBe(403);
  });

  it('evaluates disk, backup freshness, SLO status, and exposes sre inside /api/health?deep=1', async () => {
    const disk = getDiskUsageSnapshot();
    if (disk) {
      expect(disk.totalGb).toBeGreaterThan(0);
      expect(disk.usedPct).toBeGreaterThanOrEqual(0);
    }

    const dumpFile = path.join(backupDir, 'postgres-20270102-030000.dump');
    fs.writeFileSync(dumpFile, 'dummy-dump-bytes');
    const bkpFresh = getLatestBackupSnapshot(backupDir);
    expect(bkpFresh.latestPgBackup?.filename).toBe('postgres-20270102-030000.dump');
    expect(bkpFresh.latestPgBackup?.stale).toBe(false);

    // Backdate mtime by 48h -> stale
    const oldTime = new Date(Date.now() - 48 * 3600_000);
    fs.utimesSync(dumpFile, oldTime, oldTime);
    const bkpStale = getLatestBackupSnapshot(backupDir);
    expect(bkpStale.latestPgBackup?.stale).toBe(true);

    // PG_BACKUP_DIR takes precedence over BACKUP_DIR when no override is passed
    const pgOnlyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase7-pg-'));
    try {
      const pgDump = path.join(pgOnlyDir, 'postgres-20270102-090000.dump');
      fs.writeFileSync(pgDump, 'fresh-pg-dump');
      process.env.PG_BACKUP_DIR = pgOnlyDir;
      process.env.BACKUP_DIR = backupDir;
      const fromPgEnv = getLatestBackupSnapshot();
      expect(fromPgEnv.latestPgBackup?.filename).toBe('postgres-20270102-090000.dump');
      expect(fromPgEnv.latestPgBackup?.stale).toBe(false);
    } finally {
      delete process.env.PG_BACKUP_DIR;
      fs.rmSync(pgOnlyDir, { recursive: true, force: true });
    }

    // Sibling ../backups next to LEAD_DATA_DIR is used when both env vars are unset
    const appRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase7-app-'));
    try {
      const appData = path.join(appRoot, 'data');
      const appBackups = path.join(appRoot, 'backups');
      fs.mkdirSync(appData, { recursive: true });
      fs.mkdirSync(appBackups, { recursive: true });
      fs.writeFileSync(path.join(appBackups, 'postgres-20270102-100000.dump'), 'sibling-pg-dump');
      delete process.env.PG_BACKUP_DIR;
      delete process.env.BACKUP_DIR;
      process.env.LEAD_DATA_DIR = appData;
      const fromSibling = getLatestBackupSnapshot();
      expect(fromSibling.latestPgBackup?.filename).toBe('postgres-20270102-100000.dump');
      expect(fromSibling.latestPgBackup?.stale).toBe(false);
    } finally {
      process.env.LEAD_DATA_DIR = tempDir;
      process.env.BACKUP_DIR = backupDir;
      fs.rmSync(appRoot, { recursive: true, force: true });
    }

    expect(
      evaluateSloStatus({
        diskUsedPct: 40,
        postgresConfigured: true,
        postgresPingOk: true,
        redisConfigured: true,
        redisPingOk: true,
        deadLetterWebhooks: 0,
      }).status,
    ).toBe('healthy');

    expect(
      evaluateSloStatus({
        diskUsedPct: 82,
        postgresConfigured: true,
        postgresPingOk: true,
        redisConfigured: true,
        redisPingOk: true,
        deadLetterWebhooks: 2,
      }).status,
    ).toBe('degraded');

    expect(
      evaluateSloStatus({
        diskUsedPct: 95,
        postgresConfigured: true,
        postgresPingOk: false,
        redisConfigured: true,
        redisPingOk: true,
        deadLetterWebhooks: 0,
      }).status,
    ).toBe('critical');

    const healthRes = await getHealth(
      new NextRequest('http://localhost:3000/api/health?deep=1', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(healthRes.status).toBe(200);
    const healthJson = await healthRes.json();
    expect(healthJson.sre).toBeDefined();
    expect(healthJson.sre.slo.status).toMatch(/^(healthy|degraded|critical)$/);
  });

  it('keeps all deploy/gcp-vm shell, SQL, and Nginx files strictly LF-only with Phase 7 crons wired', () => {
    const deployDir = path.resolve('deploy/gcp-vm');
    const sqlDir = path.join(deployDir, 'sql');
    const files: string[] = [
      ...fs.readdirSync(deployDir).filter((f) => f.endsWith('.sh') || f === 'nginx-henotic.conf').map((f) => path.join(deployDir, f)),
      ...fs.readdirSync(sqlDir).filter((f) => f.endsWith('.sql')).map((f) => path.join(sqlDir, f)),
    ];

    expect(files.length).toBeGreaterThanOrEqual(10);
    for (const f of files) {
      expect(fs.readFileSync(f, 'utf8'), f).not.toContain('\r');
    }

    const deploySh = fs.readFileSync(path.join(deployDir, 'deploy.sh'), 'utf8');
    expect(deploySh).toContain('src/workers/run-quality-gate.ts');
    expect(deploySh).toContain('verify-pg-backup.sh');
    expect(deploySh).toContain('sre-watchdog.sh');
    expect(deploySh).toContain('/tools');
  });

  it('supports category-scoped enforcement, populates coverageGaps, guards scoped POST, and previews partner CSV without mutating state', async () => {
    fs.writeFileSync(
      path.join(tempDir, 'page-status.json'),
      JSON.stringify({
        mode: 'report-only',
        enforcedCategories: ['bone-health'],
        generatedAt: new Date().toISOString(),
        pages: {
          '/services/bone-health/dexa-bone-scan/pune/baner': {
            status: 'draft',
            failedRules: ['active-partner'],
          },
          '/services/mri-services/mri-brain/pune/baner': {
            status: 'draft',
            failedRules: ['active-partner'],
          },
        },
        removed: [],
      }),
    );
    flushPageStatusCache();

    expect(getEffectiveStatus('/services/bone-health/dexa-bone-scan/pune/baner')).toBe('draft');
    expect(getEffectiveStatus('/services/mri-services/mri-brain/pune/baner')).toBe('published');

    // Lean report-only status + full quality-gate-report.json gap intelligence
    fs.writeFileSync(
      path.join(tempDir, 'page-status.json'),
      JSON.stringify({
        mode: 'report-only',
        generatedAt: new Date().toISOString(),
        pages: {},
        removed: [],
      }),
    );
    fs.writeFileSync(
      path.join(tempDir, 'quality-gate-report.json'),
      JSON.stringify({
        generatedAt: new Date().toISOString(),
        mode: 'report-only',
        coverageSource: 'payload',
        coverageStats: {
          activePartners: 136,
          uniqueConfirmedPins: 74,
          partnersWithMultiPin: 0,
          partnersWithServiceScopedPins: 1,
        },
        totalEvaluated: 81154,
        passed: 20890,
        failed: 60264,
        failedRuleCounts: { 'active-partner': 60264 },
        partnerCoverageGapSummary: {
          unmappedPinCount: 102,
          modalityGapPinCount: 63,
          byCategory: {
            'bone-health': { pass: 146, fail: 1650, total: 1796 },
          },
          topUnmappedPincodes: [
            {
              pincode: '400701',
              region: 'navi-mumbai',
              failedRoutes: 1356,
              sampleLocalities: ['ghansoli', 'rabale'],
            },
          ],
          topModalityGapPincodes: [
            {
              pincode: '400706',
              region: 'navi-mumbai',
              failedRoutes: 2268,
              missingCategories: ['pet-ct-scans'],
            },
          ],
        },
      }),
    );
    flushPageStatusCache();

    const snap = readPseoOpsSnapshot(tempDir);
    expect(snap.coverageGaps?.unmappedPinCount).toBe(102);
    expect(snap.coverageGaps?.modalityGapPinCount).toBe(63);
    expect(snap.coverageGaps?.activePartners).toBe(136);
    expect(snap.coverageGaps?.topUnmappedPincodes[0]?.pincode).toBe('400701');
    expect(snap.coverageGaps?.byCategory['bone-health']?.fail).toBe(1650);

    // Scoped enforce POST blocked with 409 Conflict
    const blockedScoped = await postPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': ADMIN_TOKEN,
        },
        body: JSON.stringify({
          action: 'run_quality_gate',
          enforceCategories: ['bone-health'],
        }),
      }),
    );
    expect(blockedScoped.status).toBe(409);

    // Read-only partner CSV validation preview leaves coverage stats untouched
    resetPartnerCoverageOverlay({ disableFileOverlay: true });
    const beforeStats = getPartnerCoverageStats();
    const sampleSlug = listPartners()[0]!.slug;
    const csvText = [
      EXISTING_AUDIT_HEADERS.join(','),
      `${sampleSlug},Test,Navi Mumbai,Kharghar,410210,Lab,blood-test,,,400701,QA Reviewer,preview test`,
    ].join('\n');

    const previewRes = await postPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': ADMIN_TOKEN,
        },
        body: JSON.stringify({ action: 'validate_partner_csv', csvText }),
      }),
    );
    expect(previewRes.status).toBe(200);
    const previewJson = await previewRes.json();
    expect(previewJson.success).toBe(true);
    expect(previewJson.validation.errors).toHaveLength(0);
    expect(previewJson.preview.passDelta).toBeGreaterThan(0);

    const afterStats = getPartnerCoverageStats();
    expect(afterStats.uniqueConfirmedPins).toBe(beforeStats.uniqueConfirmedPins);
    expect(afterStats.partnersWithServiceScopedPins).toBe(beforeStats.partnersWithServiceScopedPins);
  }, 30_000);
});
