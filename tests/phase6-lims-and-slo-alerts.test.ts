import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as postLimsWebhook } from '@/app/api/reports/lims-webhook/route';
import { POST as postPseoOps } from '@/app/api/admin/pseo-ops/route';
import { POST as postSession } from '@/app/api/leads/session/route';
import { CSRF_COOKIE_NAME } from '@/lib/auth/csrf';
import { recordLead, getLeadByIdAsync } from '@/lib/leads/lead-service';
import { readStaffAuditLogs } from '@/lib/leads/audit-log';
import { LEAD_SESSION_COOKIE } from '@/lib/leads/lead-auth';
import { resetSessionRevocationStoreForTests } from '@/lib/auth/session-revocation';
import { recordWebVitalSamplesAsync, resetWebVitalsStoreForTests } from '@/lib/performance/web-vitals-store';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';
import { readPatientReportPdfAsync } from '@/lib/reports/lims-reports';
import {
  listRecentSecurityEventsAsync,
  recordSecurityEvent,
  resetSecurityTelemetryForTests,
} from '@/lib/security/abuse-telemetry';
import {
  evaluateSloStatus,
  getSreResilienceSnapshotAsync,
  type SreResilienceSnapshot,
} from '@/lib/sre/resilience';
import {
  dispatchSreSloAlertIfNeededAsync,
  resetSreAlertCooldownForTests,
} from '@/lib/sre/slo-alerts';
import {
  signOutboundWebhookPayload,
  verifyOutboundWebhookSignature,
} from '@/lib/webhook/outbound-dispatcher';

const MINIMAL_VALID_PDF = Buffer.from(
  '%PDF-1.4\n1 0 obj << /Type /Catalog >> endobj\ntrailer << /Root 1 0 R >>\n%%EOF\n',
  'utf8',
);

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

function makeSignedRequest(body: unknown, secret: string, tsOverride?: string, sigOverride?: string) {
  const rawBody = typeof body === 'string' ? body : JSON.stringify(body);
  const timestamp = tsOverride ?? String(Math.floor(Date.now() / 1000));
  const signature = sigOverride ?? signOutboundWebhookPayload(timestamp, rawBody, secret);
  return new NextRequest('http://localhost:3000/api/reports/lims-webhook', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-henotic-lims-timestamp': timestamp,
      'x-henotic-lims-signature': signature,
      'x-forwarded-for': '203.0.113.50',
    },
    body: rawBody,
  });
}

describe('Phase 6 — LIMS Ingestion Webhook & CWV/CSP SLO Alerting', () => {
  const originalEnv = { ...process.env };
  const LIMS_SECRET = 'lims_test_hmac_secret_64_chars_ok';
  const ADMIN_TOKEN = 'phase6_admin_token_xyz';
  let tempDir = '';

  beforeEach(() => {
    resetRateLimitMemoryStore();
    resetSessionRevocationStoreForTests();
    resetWebVitalsStoreForTests();
    resetSecurityTelemetryForTests();
    resetSreAlertCooldownForTests();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase6-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.LIMS_WEBHOOK_SECRET = LIMS_SECRET;
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.PAYLOAD_SECRET = 'phase6_signing_secret';
    process.env.PRESCRIPTION_ENCRYPTION_KEY = 'hn_rxk_phase6_test_encryption_key_32b';
    delete process.env.PRESCRIPTION_GCS_BUCKET;
    delete process.env.DATABASE_URL;
    delete process.env.REDIS_URL;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.SRE_ALERT_WEBHOOK_URL;
    delete process.env.WEBHOOK_SIGNING_SECRET;
    delete process.env.OUTBOUND_WEBHOOK_SECRET;
    delete process.env.MONGODB_URI;
    delete process.env.PAYLOAD_CMS_URL;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnv };
    resetRateLimitMemoryStore();
    resetWebVitalsStoreForTests();
    resetSecurityTelemetryForTests();
    resetSreAlertCooldownForTests();
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('fails closed (503) when LIMS_WEBHOOK_SECRET is unset or placeholder', async () => {
    delete process.env.LIMS_WEBHOOK_SECRET;
    const resUnset = await postLimsWebhook(makeSignedRequest({ labId: 'LAB-1' }, LIMS_SECRET));
    expect(resUnset.status).toBe(503);

    process.env.LIMS_WEBHOOK_SECRET = 'your-lims-webhook-hmac-secret';
    const resPlaceholder = await postLimsWebhook(
      makeSignedRequest({ labId: 'LAB-1' }, 'your-lims-webhook-hmac-secret'),
    );
    expect(resPlaceholder.status).toBe(503);
  });

  it('rejects missing, invalid, and expired HMAC signatures (401) and records auth_failure telemetry', async () => {
    const missingRes = await postLimsWebhook(
      new NextRequest('http://localhost:3000/api/reports/lims-webhook', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.51' },
        body: JSON.stringify({ labId: 'LAB-2' }),
      }),
    );
    expect(missingRes.status).toBe(401);

    const badSigRes = await postLimsWebhook(
      makeSignedRequest({ labId: 'LAB-2' }, LIMS_SECRET, undefined, 'sha256=deadbeef'),
    );
    expect(badSigRes.status).toBe(401);

    const expiredTs = String(Math.floor(Date.now() / 1000) - 600);
    const expiredRes = await postLimsWebhook(makeSignedRequest({ labId: 'LAB-2' }, LIMS_SECRET, expiredTs));
    expect(expiredRes.status).toBe(401);

    const telemetry = await listRecentSecurityEventsAsync(20);
    expect(telemetry.events.filter((e) => e.eventType === 'auth_failure').length).toBeGreaterThanOrEqual(3);
  });

  it('returns 400 on invalid payload or non-PDF pdfBase64 bytes', async () => {
    const badSchemaRes = await postLimsWebhook(
      makeSignedRequest({ labId: 'LAB-3' }, LIMS_SECRET),
    );
    expect(badSchemaRes.status).toBe(400);

    const badPdfRes = await postLimsWebhook(
      makeSignedRequest(
        {
          labId: 'LAB-3',
          patientPhone: '9876543210',
          testName: 'CBC Panel',
          pdfBase64: Buffer.from('not-a-pdf-file').toString('base64'),
        },
        LIMS_SECRET,
      ),
    );
    expect(badPdfRes.status).toBe(400);
  });

  it('ingests signed LIMS report + encrypted PDF, promotes linked lead, audits DPDP access, and omits phone', async () => {
    const lead = await recordLead({
      name: 'Phase 6 Test Patient',
      phone: '9876543210',
      service: 'Complete Blood Count',
      location: 'Kharghar',
      source: 'unit-test',
    });

    const payload = {
      id: 'rpt_phase6_lims_01',
      labId: 'HN-2027-001',
      leadId: lead.id,
      patientPhone: '9876543210',
      patientName: 'Phase 6 Test Patient',
      testName: 'Complete Blood Count',
      biomarkers: [{ code: 'HB', name: 'Hemoglobin', value: 13.8, unit: 'g/dL', refLow: 12, refHigh: 16 }],
      pdfBase64: `data:application/pdf;base64,${MINIMAL_VALID_PDF.toString('base64')}`,
    };

    const res = await postLimsWebhook(makeSignedRequest(payload, LIMS_SECRET));
    expect(res.status).toBe(201);
    const rawText = await res.text();
    expect(rawText).not.toContain('9876543210');

    const json = JSON.parse(rawText);
    expect(json.success).toBe(true);
    expect(json.report).toMatchObject({
      id: 'rpt_phase6_lims_01',
      labId: 'HN-2027-001',
      leadId: lead.id,
      status: 'Ready',
      storageBackend: 'local-encrypted',
      biomarkerCount: 1,
    });
    expect(json.report.sha256).toMatch(/^[a-f0-9]{64}$/);

    const updatedLead = await getLeadByIdAsync(lead.id);
    expect(updatedLead?.workflowStatus).toBe('completed');

    const decryptedPdf = await readPatientReportPdfAsync('rpt_phase6_lims_01');
    expect(decryptedPdf?.buffer.equals(MINIMAL_VALID_PDF)).toBe(true);

    const audits = readStaffAuditLogs(10);
    expect(audits.some((a) => a.action === 'ingest_lims_report' && a.targetId === 'rpt_phase6_lims_01')).toBe(
      true,
    );
  });

  it('evaluates CWV & CSP SLO thresholds with sample-floor protection and last-hour CSP filtering', async () => {
    // Below minimum sample floor (9 samples) -> zero CWV alert noise
    const underFloor = evaluateSloStatus({
      postgresConfigured: false,
      postgresPingOk: null,
      redisConfigured: false,
      redisPingOk: null,
      deadLetterWebhooks: 0,
      cwv: { lcpP75: 5500, inpP75: 700, clsP75: 0.4, lcpSamples: 9, inpSamples: 9, clsSamples: 9 },
      cspViolationsLastHour: 5,
    });
    expect(underFloor.status).toBe('healthy');
    expect(underFloor.alerts).toEqual([]);

    // Degraded thresholds
    const degraded = evaluateSloStatus({
      postgresConfigured: false,
      postgresPingOk: null,
      redisConfigured: false,
      redisPingOk: null,
      deadLetterWebhooks: 0,
      cwv: { lcpP75: 3100, inpP75: 250, clsP75: 0.14, lcpSamples: 12, inpSamples: 10, clsSamples: 10 },
      cspViolationsLastHour: 15,
    });
    expect(degraded.status).toBe('degraded');
    expect(degraded.alerts.map((a) => a.code)).toEqual(
      expect.arrayContaining([
        'CWV_LCP_DEGRADED',
        'CWV_INP_DEGRADED',
        'CWV_CLS_DEGRADED',
        'CSP_VIOLATION_SPIKE',
      ]),
    );

    // Critical thresholds
    const critical = evaluateSloStatus({
      postgresConfigured: false,
      postgresPingOk: null,
      redisConfigured: false,
      redisPingOk: null,
      deadLetterWebhooks: 0,
      cwv: { lcpP75: 4300, inpP75: 620, clsP75: 0.31, lcpSamples: 10, inpSamples: 10, clsSamples: 10 },
      cspViolationsLastHour: 50,
    });
    expect(critical.status).toBe('critical');
    expect(critical.alerts.map((a) => a.code)).toEqual(
      expect.arrayContaining([
        'CWV_LCP_CRITICAL',
        'CWV_INP_CRITICAL',
        'CWV_CLS_CRITICAL',
        'CSP_VIOLATION_SPIKE',
      ]),
    );

    // Integration snapshot filters only recent CSP events and reads CWV store
    await recordWebVitalSamplesAsync(
      Array.from({ length: 12 }, () => ({
        name: 'LCP' as const,
        value: 4200,
        pathname: '/services/mri-services/mri-brain',
        deviceType: 'mobile' as const,
      })),
    );
    await recordSecurityEvent({ eventType: 'csp_violation', route: '/booking-system' });
    const oldFile = path.join(tempDir, 'security-events.jsonl');
    const oldEvt = {
      id: 'sec_old_csp',
      eventType: 'csp_violation',
      severity: 'info',
      route: '/old',
      createdAt: new Date(Date.now() - 2 * 3600_000).toISOString(),
    };
    fs.appendFileSync(oldFile, `${JSON.stringify(oldEvt)}\n`, 'utf8');

    const snapshot = await getSreResilienceSnapshotAsync({ dataDir: tempDir, backupDir: tempDir });
    expect(snapshot.telemetry.cwv.lcpSamples).toBe(12);
    expect(snapshot.telemetry.cwv.lcpP75).toBe(4200);
    expect(snapshot.telemetry.cspViolationsLastHour).toBe(1);
    expect(snapshot.slo.alerts.some((a) => a.code === 'CWV_LCP_CRITICAL')).toBe(true);
  });

  it('dispatches HMAC-signed SLO webhook alerts with cooldown and supports force override', async () => {
    const baseSnapshot: SreResilienceSnapshot = {
      disk: null,
      backups: { latestPgBackup: null, latestLeadsBackup: null },
      workers: {
        coverageSnapshot: { exists: false, modifiedAt: null, ageHours: null, stale: false },
        pageStatus: { exists: false, modifiedAt: null, ageHours: null, stale: false },
        partnerExpiry: { exists: false, modifiedAt: null, ageHours: null, stale: false },
      },
      postgresConfigured: false,
      postgresPingOk: null,
      redisConfigured: false,
      redisPingOk: null,
      deadLetterWebhooks: 0,
      telemetry: {
        cwv: {
          windowHours: 24,
          totalSamples: 12,
          lcpP75: 4300,
          inpP75: null,
          clsP75: null,
          lcpSamples: 12,
          inpSamples: 0,
          clsSamples: 0,
        },
        cspViolationsLastHour: 0,
      },
      slo: { status: 'healthy', alerts: [] },
    };

    const healthyRes = await dispatchSreSloAlertIfNeededAsync(baseSnapshot, {
      webhookUrl: 'https://ops.example.in/sre',
    });
    expect(healthyRes).toMatchObject({ dispatched: false, reason: 'healthy' });

    const degradedSnapshot: SreResilienceSnapshot = {
      ...baseSnapshot,
      slo: {
        status: 'critical',
        alerts: [{ code: 'CWV_LCP_CRITICAL', severity: 'critical', message: 'LCP > 4000ms' }],
      },
    };

    const unconfiguredRes = await dispatchSreSloAlertIfNeededAsync(degradedSnapshot);
    expect(unconfiguredRes).toMatchObject({ dispatched: false, reason: 'webhook_unconfigured' });

    const fetchMock = vi.fn(async () => new Response('ok', { status: 200 }));
    const sent = await dispatchSreSloAlertIfNeededAsync(degradedSnapshot, {
      webhookUrl: 'https://ops.henotic-alerts.in/sre',
      signingSecret: 'sre_sign_secret_123',
      fetchImpl: fetchMock as unknown as typeof fetch,
      cooldownMs: 60_000,
    });
    expect(sent).toMatchObject({ dispatched: true, reason: 'sent', httpStatus: 200 });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const callArgs = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const reqHeaders = callArgs[1].headers as Record<string, string>;
    expect(
      verifyOutboundWebhookSignature(
        reqHeaders['X-Henotic-Timestamp'],
        String(callArgs[1].body),
        reqHeaders['X-Henotic-Signature'],
        'sre_sign_secret_123',
      ),
    ).toBe(true);

    const suppressed = await dispatchSreSloAlertIfNeededAsync(degradedSnapshot, {
      webhookUrl: 'https://ops.henotic-alerts.in/sre',
      signingSecret: 'sre_sign_secret_123',
      fetchImpl: fetchMock as unknown as typeof fetch,
      cooldownMs: 60_000,
    });
    expect(suppressed).toMatchObject({ dispatched: false, reason: 'cooldown_active' });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const forced = await dispatchSreSloAlertIfNeededAsync(degradedSnapshot, {
      webhookUrl: 'https://ops.henotic-alerts.in/sre',
      signingSecret: 'sre_sign_secret_123',
      fetchImpl: fetchMock as unknown as typeof fetch,
      force: true,
    });
    expect(forced).toMatchObject({ dispatched: true, reason: 'sent' });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('supports POST /api/admin/pseo-ops { action: dispatch_slo_alert } with admin session + CSRF + audit log', async () => {
    const loginRes = await postSession(
      new NextRequest('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    expect(loginRes.status).toBe(200);
    const sessionPair = extractCookiePair(loginRes, LEAD_SESSION_COOKIE);
    const csrfPair = extractCookiePair(loginRes, CSRF_COOKIE_NAME);
    const csrfToken = csrfPair.split('=')[1] || '';

    const res = await postPseoOps(
      new NextRequest('http://localhost:3000/api/admin/pseo-ops', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          cookie: `${sessionPair}; ${csrfPair}`,
          'x-csrf-token': csrfToken,
          origin: 'http://localhost:3000',
        },
        body: JSON.stringify({ action: 'dispatch_slo_alert', force: true }),
      }),
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.sre?.telemetry).toBeDefined();
    expect(json.dispatch).toBeDefined();

    const audits = readStaffAuditLogs(10);
    expect(audits.some((a) => a.action === 'dispatch_sre_slo_alert')).toBe(true);
  });
});
