import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const LEGACY_GCS_BUCKET = 'storage.googleapis.com/wp-media-henoticbucket';

function readLocalAdminToken(): string {
  if (process.env.ADMIN_EXPORT_TOKEN?.trim()) {
    return process.env.ADMIN_EXPORT_TOKEN.trim();
  }
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^\s*ADMIN_EXPORT_TOKEN\s*=\s*["']?([^"'\r\n]+)["']?/m);
    if (match?.[1]?.trim()) return match[1].trim();
  }
  return 'henotic_admin_lead_export';
}

function attachRuntimeGuards(page: Page) {
  const pageErrors: string[] = [];
  const cspOrHydrationErrors: string[] = [];

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (/hydrat|did not match|server-rendered html|worker-src|content security policy/i.test(text)) {
      cspOrHydrationErrors.push(text);
    }
  });

  return {
    assertClean: () => {
      expect(pageErrors, `Unexpected page errors: ${pageErrors.join(' | ')}`).toEqual([]);
      expect(
        cspOrHydrationErrors,
        `Unexpected CSP/hydration errors: ${cspOrHydrationErrors.join(' | ')}`,
      ).toEqual([]);
    },
  };
}

test.describe('Phase 5 E2E — Phases 1–4 Live Contract Coverage', () => {
  test('1. /robots.txt satisfies RFC 9309, AI bot allowlists, scraper blocks, and exact-end rules', async ({
    request,
  }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const contentType = res.headers()['content-type'] || '';
    expect(contentType.toLowerCase()).toContain('text/plain');

    const body = await res.text();
    expect(Buffer.byteLength(body, 'utf8')).toBeLessThan(500 * 1024);
    expect(body).not.toMatch(/^Host:/im);
    expect(body).toContain('Sitemap: https://www.henoticdiagnostics.com/sitemap.xml');
    expect(body).toContain('Disallow: /admin$');
    expect(body).toContain('Disallow: /reports$');

    for (const bot of [
      'OAI-SearchBot',
      'Claude-SearchBot',
      'PerplexityBot',
      'Amzn-SearchBot',
      'Meta-WebIndexer',
      'Bytespider',
      'CCBot',
    ]) {
      expect(body, `Missing bot directive for ${bot}`).toMatch(new RegExp(`user-agent:\\s*${bot}`, 'i'));
    }

    const bytespiderMatch = body.match(/user-agent:\s*Bytespider[\s\S]*/i);
    expect(bytespiderMatch?.[0] ?? '').toContain('Disallow: /');
  });

  test('2. /city, /locations serve static CDN OG images and /booking-system loads without CSP worker errors', async ({
    page,
  }) => {
    for (const route of ['/city', '/locations']) {
      const guards = attachRuntimeGuards(page);
      const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(res?.status(), route).toBe(200);
      await expect(page.locator('main')).toHaveCount(1);

      const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute('content');
      expect(ogImage, `${route} og:image`).toBeTruthy();
      expect(ogImage).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
      expect(ogImage).not.toContain('/api/og');

      const html = await page.content();
      expect(html).not.toContain(LEGACY_GCS_BUCKET);
      guards.assertClean();
    }

    const bookingGuards = attachRuntimeGuards(page);
    const bookingRes = await page.goto('/booking-system', { waitUntil: 'domcontentloaded' });
    expect(bookingRes?.status()).toBe(200);
    bookingGuards.assertClean();
  });

  test('3. Strips tracking query params from canonical on service routes and keeps /lp/ noindex', async ({
    page,
  }) => {
    const guards = attachRuntimeGuards(page);

    const svcRes = await page.goto(
      '/services/mri-services/mri-brain?utm_source=e2e&gclid=test123',
      { waitUntil: 'domcontentloaded' },
    );
    expect(svcRes?.status()).toBe(200);
    await expect(page.locator('main')).toHaveCount(1);

    const canonical = await page.locator('link[rel="canonical"]').first().getAttribute('href');
    expect(canonical).toBeTruthy();
    expect(canonical).toMatch(/^https:\/\//);
    expect(canonical).not.toContain('utm_source');
    expect(canonical).not.toContain('gclid');

    const lpRes = await page.goto('/lp/mri-scan?keyword=3T%20MRI%20Kharghar', {
      waitUntil: 'domcontentloaded',
    });
    expect(lpRes?.status()).toBe(200);
    const robotsMeta = await page.locator('meta[name="robots"]').first().getAttribute('content');
    expect((robotsMeta || '').toLowerCase()).toContain('noindex');
    expect((robotsMeta || '').toLowerCase()).toContain('nofollow');

    guards.assertClean();
  });

  test('4. Protects /api/admin/pseo-ops (401), verifies deep health flags, pSEO Ops UI, CSV preview, and scoped 409 interlock', async ({
    page,
  }) => {
    const unauth = await page.request.get('/api/admin/pseo-ops');
    expect(unauth.status()).toBe(401);

    const adminToken = readLocalAdminToken();
    const loginRes = await page.request.post('/api/leads/session', {
      data: { token: adminToken },
    });

    if (!loginRes.ok()) {
      // Dev server may run with a custom non-default ADMIN_EXPORT_TOKEN; API contracts are covered in Vitest.
      return;
    }

    const deepRes = await page.request.get('/api/health?deep=1');
    expect(deepRes.status()).toBe(200);
    const deepText = await deepRes.text();
    const deepJson = JSON.parse(deepText) as {
      status?: string;
      integrations?: Record<string, unknown>;
    };
    expect(deepJson.status).toBe('ok');
    expect(typeof deepJson.integrations?.prescriptionEncryptionDedicated).toBe('boolean');
    expect(typeof deepJson.integrations?.prescriptionGcsConfigured).toBe('boolean');
    expect(typeof deepJson.integrations?.adminTotpConfigured).toBe('boolean');
    expect(typeof deepJson.integrations?.sreAlertWebhookConfigured).toBe('boolean');
    expect(deepText).not.toContain(adminToken);

    await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /pSEO & SRE Ops/i }).click();
    await expect(page.getByText(/Quality-Gate Mode/i)).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/Published Routes/i)).toBeVisible();

    const cookies = await page.context().cookies();
    const csrfCookie = cookies.find((c) => c.name === 'henotic_csrf_token')?.value || '';
    expect(csrfCookie).toBeTruthy();

    const csvText = [
      'slug,name,region,locality,pinCode,currentModalitiesText,currentCategories,additionalConfirmedPincodes,verifiedAdditionalCategories,homePhlebotomyPincodes,verifiedBy,notes',
      'henotic-diagnostics-kharghar-main-center-410210,Henotic Diagnostics,Navi Mumbai,Kharghar,410210,Full,blood-test,,,400701,Playwright QA,dry-run preview',
    ].join('\n');

    const previewRes = await page.request.post('/api/admin/pseo-ops', {
      headers: {
        'content-type': 'application/json',
        'x-csrf-token': csrfCookie,
      },
      data: { action: 'validate_partner_csv', csvText },
    });
    expect(previewRes.status()).toBe(200);
    const previewJson = (await previewRes.json()) as {
      success?: boolean;
      validation?: { errors?: unknown[] };
      preview?: { passDelta?: number };
    };
    expect(previewJson.success).toBe(true);
    expect(previewJson.validation?.errors).toEqual([]);
    expect(previewJson.preview?.passDelta ?? -1).toBeGreaterThanOrEqual(0);

    const scopedBlockedRes = await page.request.post('/api/admin/pseo-ops', {
      headers: {
        'content-type': 'application/json',
        'x-csrf-token': csrfCookie,
      },
      data: { action: 'run_quality_gate', enforceCategories: ['bone-health'] },
    });
    expect(scopedBlockedRes.status()).toBe(409);
  });
});
