import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  CSP_REPORT_URI,
  buildBookingPortalCsp,
  buildImageOptimizerCsp,
  buildPublicStaticCsp,
  buildStrictAdminNonceCsp,
  generateCspNonce,
  isStrictNonceRoute,
} from '@/lib/security/csp';
import { proxy } from '@/proxy';
import {
  buildTotpUri,
  generateTotpCode,
  generateTotpSecret,
  resetTotpReplayCacheForTests,
  verifyTotpCode,
} from '@/lib/auth/totp';
import {
  CSRF_COOKIE_NAME,
  CSRF_HEADER_NAME,
  extractCookieFromHeader,
} from '@/lib/auth/csrf';
import { resetSessionRevocationStoreForTests } from '@/lib/auth/session-revocation';
import {
  resetSecurityTelemetryForTests,
  listRecentSecurityEventsAsync,
} from '@/lib/security/abuse-telemetry';
import {
  SLIDING_WINDOW_LUA,
  rateLimit,
  resetRateLimitMemoryStore,
  runLocalRedisSlidingWindow,
} from '@/lib/rate-limit';
import { createIoRedisAdapter, type IoRedisLike } from '@/lib/cache/redis';
import { POST as cspReportPost } from '@/app/api/security/csp-report/route';
import {
  GET as getSessionRoute,
  POST as postSessionRoute,
  DELETE as deleteSessionRoute,
} from '@/app/api/leads/session/route';
import { GET as getAdminLeads } from '@/app/api/admin/leads/route';
import { POST as verifyAdminPayment } from '@/app/api/admin/payments/verify/route';
import { PATCH as patchLeadRoute } from '@/app/api/leads/[id]/route';
import { GET as getAdminSecurity, POST as postAdminSecurity } from '@/app/api/admin/security/route';
import { GET as getLeadsStream } from '@/app/api/leads/stream/route';
import { GET as getPrescription } from '@/app/api/leads/prescriptions/[filename]/route';
import { LEAD_SESSION_COOKIE } from '@/lib/leads/lead-auth';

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

function createZsetFakeIoRedis(): IoRedisLike {
  const zsets = new Map<string, Array<{ score: number; member: string }>>();

  return {
    async get() {
      return null;
    },
    async set() {
      return 'OK';
    },
    async del() {
      return 1;
    },
    async incr() {
      return 1;
    },
    async expire() {
      return 1;
    },
    async pexpire() {
      return 1;
    },
    async pttl() {
      return 60_000;
    },
    async publish() {
      return 1;
    },
    async lpush() {
      return 1;
    },
    async ltrim() {
      return 'OK';
    },
    async lrange() {
      return [];
    },
    async sadd() {
      return 1;
    },
    async scard() {
      return 0;
    },
    async smembers() {
      return [];
    },
    async scan() {
      return ['0', []];
    },
    async ping() {
      return 'PONG';
    },
    async eval(_script, _numKeys, key, windowMsRaw, nowMsRaw, limitRaw, memberRaw) {
      const k = String(key);
      const windowMs = Number(windowMsRaw);
      const nowMs = Number(nowMsRaw);
      const limit = Number(limitRaw);
      const member = String(memberRaw);
      const minScore = nowMs - windowMs;

      const pruned = (zsets.get(k) ?? []).filter((entry) => entry.score > minScore);
      if (pruned.length >= limit) {
        const oldest = pruned[0]?.score ?? nowMs;
        zsets.set(k, pruned);
        return [pruned.length + 1, Math.max(1, oldest + windowMs - nowMs)];
      }

      pruned.push({ score: nowMs, member });
      pruned.sort((a, b) => a.score - b.score);
      zsets.set(k, pruned);
      const oldest = pruned[0]?.score ?? nowMs;
      return [pruned.length, Math.max(1, oldest + windowMs - nowMs)];
    },
    async quit() {
      return 'OK';
    },
  };
}

describe('Phase 4 — Zero-Trust Security Hardening', () => {
  const originalEnv = { ...process.env };
  const ADMIN_TOKEN = 'phase4_admin_token_abc123';
  const COORD_TOKEN = 'phase4_coord_token_def456';
  let tempDir = '';

  beforeEach(() => {
    vi.useRealTimers();
    resetRateLimitMemoryStore();
    resetTotpReplayCacheForTests();
    resetSessionRevocationStoreForTests();
    resetSecurityTelemetryForTests();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-phase4-sec-'));
    process.env.LEAD_DATA_DIR = tempDir;
    process.env.ADMIN_EXPORT_TOKEN = ADMIN_TOKEN;
    process.env.COORDINATOR_TOKEN = COORD_TOKEN;
    process.env.PAYLOAD_SECRET = 'phase4_payload_signing_secret_xyz789';
    delete process.env.ADMIN_TOTP_SECRET;
    delete process.env.COORDINATOR_TOTP_SECRET;
    delete process.env.PHLEBOTOMY_TOTP_SECRET;
    delete process.env.ALLOW_LEGACY_QUERY_TOKEN;
    delete process.env.DATABASE_URL;
    delete process.env.REDIS_URL;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    vi.useRealTimers();
    process.env = { ...originalEnv };
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('builds hardened dual-tier CSP policies and injects per-request nonces only on /admin/*', () => {
    const publicProdCsp = buildPublicStaticCsp({ isDev: false });
    expect(publicProdCsp).not.toContain("'unsafe-eval'");
    expect(publicProdCsp).not.toContain('cdn.tailwindcss.com');
    expect(publicProdCsp).not.toContain('cdnjs.cloudflare.com');
    expect(publicProdCsp).not.toContain('cdn.jsdelivr.net');
    expect(publicProdCsp).toContain(`report-uri ${CSP_REPORT_URI}`);
    expect(publicProdCsp).toContain("frame-ancestors 'none'");
    expect(publicProdCsp).toContain("object-src 'none'");

    const directiveMap = new Map(
      publicProdCsp
        .split(';')
        .map((d) => d.trim())
        .filter(Boolean)
        .map((d) => {
          const idx = d.indexOf(' ');
          return [d.slice(0, idx), d.slice(idx + 1)] as const;
        }),
    );
    expect(directiveMap.get('img-src')).toContain('https://www.googletagmanager.com');
    expect(directiveMap.get('connect-src')).toContain('https://*.google.ae');
    expect(directiveMap.get('connect-src')).toContain('https://*.google.com.sg');
    expect(directiveMap.get('connect-src')).toContain('https://cct.google');
    expect(directiveMap.get('connect-src')).toContain('https://*.analytics.google.com');
    expect(directiveMap.get('media-src')).toContain('data:');

    const publicDevCsp = buildPublicStaticCsp({ isDev: true });
    expect(publicDevCsp).toContain("'unsafe-eval'");

    const bookingCsp = buildBookingPortalCsp({ isDev: false });
    expect(bookingCsp).toContain('https://cdnjs.cloudflare.com');
    expect(bookingCsp).toContain('https://cdn.jsdelivr.net');
    expect(bookingCsp).toContain("worker-src 'self' blob:");
    expect(bookingCsp).not.toContain("'unsafe-eval'");

    const optimizerCsp = buildImageOptimizerCsp({ isDev: false });
    expect(optimizerCsp).toContain("'wasm-unsafe-eval'");
    expect(optimizerCsp).toContain('https://staticimgly.com');
    expect(optimizerCsp).toContain("worker-src 'self' blob:");

    const nonce = generateCspNonce();
    expect(nonce.length).toBeGreaterThanOrEqual(16);
    const adminCsp = buildStrictAdminNonceCsp(nonce, { isDev: false });
    const scriptDirective = adminCsp
      .split(';')
      .map((d) => d.trim())
      .find((d) => d.startsWith('script-src '));
    expect(scriptDirective).toContain(`'nonce-${nonce}'`);
    expect(scriptDirective).toContain("'strict-dynamic'");
    expect(scriptDirective).not.toContain("'unsafe-inline'");
    expect(scriptDirective).not.toContain("'unsafe-eval'");
    expect(adminCsp).not.toContain('googletagmanager.com');

    expect(isStrictNonceRoute('/admin')).toBe(true);
    expect(isStrictNonceRoute('/admin/leads-dashboard')).toBe(true);
    expect(isStrictNonceRoute('/services/mri-services/mri-brain')).toBe(false);

    // proxy.ts injects nonce CSP on /admin and /admin/leads-dashboard, NOT on /
    const ua = 'Mozilla/5.0 TestBrowser';
    const adminRes = proxy(
      new NextRequest('https://www.henoticdiagnostics.com/admin', {
        headers: { 'user-agent': ua },
      }),
    );
    const adminNonce = adminRes.headers.get('x-nonce') || '';
    expect(adminNonce.length).toBeGreaterThanOrEqual(16);
    expect(adminRes.headers.get('content-security-policy')).toContain(`'nonce-${adminNonce}'`);
    expect(adminRes.headers.get('cache-control')).toContain('no-store');

    const homeRes = proxy(
      new NextRequest('https://www.henoticdiagnostics.com/', {
        headers: { 'user-agent': ua },
      }),
    );
    expect(homeRes.headers.get('x-nonce')).toBeNull();
  });

  it('ingests legacy and Reporting API CSP violation payloads with 204 and hashes client IPs', async () => {
    const legacyRes = await cspReportPost(
      new NextRequest('http://localhost:3000/api/security/csp-report', {
        method: 'POST',
        headers: { 'content-type': 'application/csp-report', 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({
          'csp-report': {
            'document-uri': 'https://www.henoticdiagnostics.com/admin?secret=abc',
            'violated-directive': 'script-src-elem',
            'blocked-uri': 'https://evil.example/payload.js?k=1',
          },
        }),
      }),
    );
    expect(legacyRes.status).toBe(204);

    const v1Res = await cspReportPost(
      new NextRequest('http://localhost:3000/api/security/csp-report', {
        method: 'POST',
        headers: { 'content-type': 'application/reports+json', 'x-forwarded-for': '203.0.113.11' },
        body: JSON.stringify([
          {
            type: 'csp-violation',
            body: {
              documentURL: 'https://www.henoticdiagnostics.com/services/mri-brain',
              effectiveDirective: 'img-src',
              blockedURL: 'https://tracker.invalid/pixel.gif',
              lineNumber: 42,
            },
          },
        ]),
      }),
    );
    expect(v1Res.status).toBe(204);

    const telemetry = await listRecentSecurityEventsAsync(10);
    expect(telemetry.total).toBe(2);
    expect(telemetry.events[0].eventType).toBe('csp_violation');
    expect(JSON.stringify(telemetry.events)).not.toContain('203.0.113.10');
    expect(JSON.stringify(telemetry.events)).not.toContain('secret=abc');
    expect(telemetry.events[0].ipHash).toMatch(/^[0-9a-f]{16}$/);
  });

  it('implements RFC 6238 TOTP 2FA with drift window, replay prevention, and session route enforcement', async () => {
    const secret = generateTotpSecret(20);
    expect(secret).toMatch(/^[A-Z2-7]+$/);

    const uri = buildTotpUri({ secret, accountName: 'admin@henoticdiagnostics.com' });
    expect(uri.startsWith('otpauth://totp/')).toBe(true);
    expect(uri).toContain(`secret=${secret}`);

    const nowMs = 1_700_000_000_000;
    const codeNow = generateTotpCode(secret, nowMs);
    expect(codeNow).toMatch(/^\d{6}$/);

    // Drift window accepts previous step (-30s)
    const codePrev = generateTotpCode(secret, nowMs - 30_000);
    expect(verifyTotpCode(secret, codePrev, { nowMs })).toBe(true);
    // Replay of the exact same step is rejected
    expect(verifyTotpCode(secret, codePrev, { nowMs })).toBe(false);
    // Current step still works once
    expect(verifyTotpCode(secret, codeNow, { nowMs })).toBe(true);
    // Wrong code fails
    expect(verifyTotpCode(secret, '000000', { nowMs, preventReplay: false })).toBe(
      codeNow === '000000',
    );

    // Enforce ADMIN_TOTP_SECRET on POST /api/leads/session
    process.env.ADMIN_TOTP_SECRET = secret;
    resetTotpReplayCacheForTests();

    const missingTotp = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.20' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    expect(missingTotp.status).toBe(401);
    expect(await missingTotp.json()).toMatchObject({ authenticated: false, totpRequired: true });

    const validCode = generateTotpCode(secret);
    const badTotp = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.20' },
        body: JSON.stringify({ token: ADMIN_TOKEN, totpCode: validCode === '111111' ? '222222' : '111111' }),
      }),
    );
    expect(badTotp.status).toBe(401);
    expect(await badTotp.json()).toMatchObject({ authenticated: false, totpRequired: true });

    const okRes = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.20' },
        body: JSON.stringify({ token: ADMIN_TOKEN, totpCode: validCode }),
      }),
    );
    expect(okRes.status).toBe(200);
    expect(await okRes.json()).toEqual({ authenticated: true, role: 'admin' });
    expect(extractCookiePair(okRes, CSRF_COOKIE_NAME)).toContain(`${CSRF_COOKIE_NAME}=`);
  });

  it('revokes individual session jti on logout, supports emergency revoke-all, and blocks ?token= in prod', async () => {
    const loginRes = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.30' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    expect(loginRes.status).toBe(200);
    const sessionPair = extractCookiePair(loginRes, LEAD_SESSION_COOKIE);
    const csrfPair = extractCookiePair(loginRes, CSRF_COOKIE_NAME);
    const csrfVal = extractCookieFromHeader(csrfPair, CSRF_COOKIE_NAME);

    // Valid before logout
    const before = await getSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        headers: { cookie: `${sessionPair}; ${csrfPair}` },
      }),
    );
    expect(await before.json()).toEqual({ authenticated: true, role: 'admin' });

    // Logout revokes this jti immediately
    const logoutRes = await deleteSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'DELETE',
        headers: { cookie: `${sessionPair}; ${csrfPair}`, [CSRF_HEADER_NAME]: csrfVal },
      }),
    );
    expect(logoutRes.status).toBe(200);

    const afterLogout = await getAdminLeads(
      new NextRequest('http://localhost:3000/api/admin/leads', {
        headers: { cookie: sessionPair },
      }),
    );
    expect(afterLogout.status).toBe(401);

    // Issue a fresh session and revoke all sessions via /api/admin/security
    const loginRes2 = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.31' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    const sessionPair2 = extractCookiePair(loginRes2, LEAD_SESSION_COOKIE);
    const csrfPair2 = extractCookiePair(loginRes2, CSRF_COOKIE_NAME);
    const csrfVal2 = extractCookieFromHeader(csrfPair2, CSRF_COOKIE_NAME);

    const revokeAllRes = await postAdminSecurity(
      new NextRequest('http://localhost:3000/api/admin/security', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          cookie: `${sessionPair2}; ${csrfPair2}`,
          [CSRF_HEADER_NAME]: csrfVal2,
        },
        body: JSON.stringify({ action: 'revoke_all_sessions', role: 'admin' }),
      }),
    );
    expect(revokeAllRes.status).toBe(200);

    const afterRevokeAll = await getAdminLeads(
      new NextRequest('http://localhost:3000/api/admin/leads', {
        headers: { cookie: sessionPair2 },
      }),
    );
    expect(afterRevokeAll.status).toBe(401);

    // Production blocks ?token= query credentials on SSE and prescriptions
    vi.stubEnv('NODE_ENV', 'production');
    const sseBlocked = await getLeadsStream(
      new NextRequest(`http://localhost:3000/api/leads/stream?token=${ADMIN_TOKEN}`),
    );
    expect(sseBlocked.status).toBe(401);

    const rxBlocked = await getPrescription(
      new NextRequest(`http://localhost:3000/api/leads/prescriptions/test.pdf?token=${ADMIN_TOKEN}`),
      { params: Promise.resolve({ filename: 'test.pdf' }) },
    );
    expect(rxBlocked.status).toBe(401);
    vi.unstubAllEnvs();
  });

  it('enforces CSRF double-submit on cookie-authenticated mutations while bypassing header tokens', async () => {
    const loginRes = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.40' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    const sessionPair = extractCookiePair(loginRes, LEAD_SESSION_COOKIE);
    const csrfPair = extractCookiePair(loginRes, CSRF_COOKIE_NAME);
    const csrfVal = extractCookieFromHeader(csrfPair, CSRF_COOKIE_NAME);

    // Missing CSRF header -> 403
    const noCsrf = await verifyAdminPayment(
      new NextRequest('http://localhost:3000/api/admin/payments/verify', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          cookie: `${sessionPair}; ${csrfPair}`,
        },
        body: JSON.stringify({ id: 'pay_missing' }),
      }),
    );
    expect(noCsrf.status).toBe(403);

    // Mismatched CSRF header on PATCH /api/leads/[id] -> 403
    const badCsrfPatch = await patchLeadRoute(
      new NextRequest('http://localhost:3000/api/leads/lead_missing', {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json',
          cookie: `${sessionPair}; ${csrfPair}`,
          [CSRF_HEADER_NAME]: 'wrong_csrf_token_value_123456',
        },
        body: JSON.stringify({ workflowStatus: 'contacted' }),
      }),
      { params: Promise.resolve({ id: 'lead_missing' }) },
    );
    expect(badCsrfPatch.status).toBe(403);

    // Matching CSRF cookie + header passes guard (404 because record doesn't exist)
    const validCsrf = await verifyAdminPayment(
      new NextRequest('http://localhost:3000/api/admin/payments/verify', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'http://localhost:3000',
          cookie: `${sessionPair}; ${csrfPair}`,
          [CSRF_HEADER_NAME]: csrfVal,
        },
        body: JSON.stringify({ id: 'pay_missing' }),
      }),
    );
    expect(validCsrf.status).toBe(404);

    // Header-token machine client bypasses CSRF
    const headerTokenRes = await verifyAdminPayment(
      new NextRequest('http://localhost:3000/api/admin/payments/verify', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': ADMIN_TOKEN,
        },
        body: JSON.stringify({ id: 'pay_missing' }),
      }),
    );
    expect(headerTokenRes.status).toBe(404);
  });

  it('enforces atomic Redis Lua sliding-window expiration and progressive login lockout telemetry', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2027-01-01T00:00:00.000Z'));

    expect(SLIDING_WINDOW_LUA).toContain('ZREMRANGEBYSCORE');
    expect(SLIDING_WINDOW_LUA).toContain('ZADD');

    const adapter = createIoRedisAdapter(createZsetFakeIoRedis());
    const r1 = await runLocalRedisSlidingWindow(adapter, 'rl:test:sw', 2, 10_000);
    expect(r1.success).toBe(true);
    expect(r1.remaining).toBe(1);

    vi.advanceTimersByTime(6_000);
    const r2 = await runLocalRedisSlidingWindow(adapter, 'rl:test:sw', 2, 10_000);
    expect(r2.success).toBe(true);
    expect(r2.remaining).toBe(0);

    // Rejected request does not pollute sliding window
    const r3 = await runLocalRedisSlidingWindow(adapter, 'rl:test:sw', 2, 10_000);
    expect(r3.success).toBe(false);

    // After 4.5s more (10.5s since r1), r1 expires while r2 remains -> 1 slot opens!
    vi.advanceTimersByTime(4_500);
    const r4 = await runLocalRedisSlidingWindow(adapter, 'rl:test:sw', 2, 10_000);
    expect(r4.success).toBe(true);
    expect(r4.remaining).toBe(0);

    // In-memory sliding window matches identical rolling behavior
    const m1 = rateLimit('mem-sw', 2, 10_000);
    vi.advanceTimersByTime(6_000);
    const m2 = rateLimit('mem-sw', 2, 10_000);
    const m3 = rateLimit('mem-sw', 2, 10_000);
    expect(m1.success).toBe(true);
    expect(m2.success).toBe(true);
    expect(m3.success).toBe(false);
    vi.advanceTimersByTime(4_500);
    const m4 = rateLimit('mem-sw', 2, 10_000);
    expect(m4.success).toBe(true);

    vi.useRealTimers();

    // Progressive IP lockout after 5 failed login attempts
    for (let i = 0; i < 5; i += 1) {
      const fail = await postSessionRoute(
        new Request('http://localhost:3000/api/leads/session', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.99' },
          body: JSON.stringify({ token: 'wrong_token' }),
        }),
      );
      expect(fail.status).toBe(401);
    }

    const locked = await postSessionRoute(
      new Request('http://localhost:3000/api/leads/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.99' },
        body: JSON.stringify({ token: ADMIN_TOKEN }),
      }),
    );
    expect(locked.status).toBe(429);
    expect(Number(locked.headers.get('retry-after'))).toBeGreaterThan(0);

    // /api/admin/security reports telemetry & posture cleanly
    const secRes = await getAdminSecurity(
      new NextRequest('http://localhost:3000/api/admin/security', {
        headers: { 'x-admin-token': ADMIN_TOKEN },
      }),
    );
    expect(secRes.status).toBe(200);
    const secJson = await secRes.json();
    expect(secJson.ok).toBe(true);
    expect(secJson.security.cspMode).toBe('dual-tier-strict-nonce-admin');
    expect(secJson.summary.ip_locked_out).toBeGreaterThanOrEqual(1);
    expect(secJson.summary.auth_failure).toBeGreaterThanOrEqual(5);
  });
});
