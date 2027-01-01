import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';

function readAdminToken(): string {
  if (process.env.ADMIN_EXPORT_TOKEN) return process.env.ADMIN_EXPORT_TOKEN;
  const envPath = path.join(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('ADMIN_EXPORT_TOKEN=')) continue;
      return trimmed.slice('ADMIN_EXPORT_TOKEN='.length).trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return 'henotic_admin_lead_export';
}

function collectJsonLdTypesFromHtml(html: string): Set<string> {
  const types = new Set<string>();
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    const obj = node as Record<string, unknown>;
    const t = obj['@type'];
    if (typeof t === 'string') types.add(t);
    else if (Array.isArray(t)) t.forEach((v) => typeof v === 'string' && types.add(v));
    Object.values(obj).forEach(walk);
  };
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const m of html.matchAll(re)) {
    try {
      walk(JSON.parse(m[1]));
    } catch {
      // ignore unparseable blocks
    }
  }
  return types;
}

const LEGACY_GCS_BUCKET = ['storage.googleapis.com', 'wp-media-henoticbucket'].join('/');

test.describe('Phase 5 — Interventional Cardiology 5-Level Silo & Interactive Modal -> WhatsApp E2E', () => {
  test.afterAll(() => {
    const leadsFile = path.join(process.cwd(), 'data', 'leads.jsonl');
    if (!fs.existsSync(leadsFile)) return;
    const kept = fs
      .readFileSync(leadsFile, 'utf8')
      .split(/\r?\n/)
      .filter(
        (line) =>
          line.trim().length > 0 &&
          !line.includes('playwright_e2e') &&
          !line.includes('Phase5 IC E2E Patient'),
      );
    fs.writeFileSync(leadsFile, kept.length > 0 ? `${kept.join('\n')}\n` : '', 'utf8');
  });

  const icRoutes: Array<{
    label: string;
    url: string;
    noPartners?: boolean;
    expectPin?: string;
    forbidSionPanvel?: boolean;
    expectedSchemaTypes?: string[];
  }> = [
    {
      label: 'L2 Hub',
      url: '/services/cardiology/interventional-cardiology',
      noPartners: true,
    },
    {
      label: 'L3 Pillar',
      url: '/services/cardiology/interventional-cardiology/coronary-angioplasty',
      noPartners: true,
    },
    {
      label: 'L4 Macro-Hub',
      url: '/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai',
    },
    {
      label: 'L5 Kharghar Locality',
      url: '/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar',
      expectPin: '410210',
    },
    {
      label: 'L5 Hinjewadi Pune Locality',
      url: '/services/cardiology/interventional-cardiology/coronary-angioplasty/pune/hinjewadi',
      expectPin: '411057',
      forbidSionPanvel: true,
    },
    {
      label: 'Comparison Guide',
      url: '/guides/coronary-angioplasty-vs-stenting-vs-ffr-ivus-tavr-guide',
      noPartners: true,
      expectedSchemaTypes: ['Article', 'ImageObject', 'FAQPage'],
    },
  ];

  for (const r of icRoutes) {
    test(`Interventional Cardiology [${r.label}] -> ${r.url}`, async ({ page }) => {
      const hydrationErrors: string[] = [];
      page.on('pageerror', (err) => {
        if (
          err.message.includes('Hydration') ||
          err.message.includes('Text content does not match') ||
          err.message.includes('Minified React error')
        ) {
          hydrationErrors.push(err.message);
        }
      });

      const response = await page.goto(r.url, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `${r.url} status`).toBe(200);
      expect(hydrationErrors, `${r.url} hydration errors`).toHaveLength(0);
      await expect(page.locator('main')).toHaveCount(1);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical?.startsWith('https://www.henoticdiagnostics.com/')).toBe(true);

      const html = await page.content();
      expect(html).not.toContain(LEGACY_GCS_BUCKET);

      const schemaTypes = collectJsonLdTypesFromHtml(html);
      for (const reqType of r.expectedSchemaTypes ?? ['ImageGallery']) {
        expect(schemaTypes.has(reqType), `${r.url} ${reqType} JSON-LD`).toBe(true);
      }

      if (r.noPartners) {
        await expect(page.locator('#partner-centers, #certified-partner-centers')).toHaveCount(0);
      }

      if (r.expectPin) {
        const partnerSection = page.locator('#certified-partner-centers');
        await expect(partnerSection).toHaveCount(1);
        await expect(partnerSection).toContainText(r.expectPin);
      }

      if (r.forbidSionPanvel) {
        expect(html).not.toMatch(/sion[\s\u2013-]+panvel/i);
      }
    });
  }

  test('opens Book Suite modal -> POST /api/leads/submit -> opens unified WhatsApp URL', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      (window as unknown as { __capturedWaUrl?: string }).__capturedWaUrl = '';
      window.open = ((url?: string | URL) => {
        (window as unknown as { __capturedWaUrl?: string }).__capturedWaUrl = String(url ?? '');
        return null;
      }) as typeof window.open;
    });

    await page.goto(
      '/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar?utm_source=playwright_e2e&utm_campaign=phase5_ic',
      { waitUntil: 'load' },
    );

    const bookSuiteBtn = page.getByRole('button', { name: /^Book Suite$/i }).first();
    await bookSuiteBtn.scrollIntoViewIfNeeded();
    await bookSuiteBtn.click();

    await expect(
      page.getByRole('heading', { name: /Book \/ Request Verified Quote/i }),
    ).toBeVisible();

    await page.locator('input[placeholder="Full Name"]').fill('Phase5 IC E2E Patient');
    await page.locator('input[placeholder="10-digit mobile"]').fill('9820198205');

    const [submitRes] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/leads/submit') && res.request().method() === 'POST',
      ),
      page.getByRole('button', { name: /Confirm & Send via WhatsApp/i }).click(),
    ]);

    expect([200, 201]).toContain(submitRes.status());
    const payload = (await submitRes.json()) as { success?: boolean; appointmentId?: string };
    expect(payload.success).toBe(true);
    expect(payload.appointmentId).toMatch(/^HN-/);

    await expect(
      page.getByText(/Request saved & WhatsApp confirmation opened!/i),
    ).toBeVisible({ timeout: 10000 });

    const capturedUrl = await page.evaluate(
      () => (window as unknown as { __capturedWaUrl?: string }).__capturedWaUrl || '',
    );
    expect(
      capturedUrl.startsWith('https://api.whatsapp.com/send?phone=918879327184&text='),
      `Expected emoji-safe api.whatsapp.com URL, got: ${capturedUrl.slice(0, 120)}`,
    ).toBe(true);

    const waUrlObj = new URL(capturedUrl);
    const decodedText = waUrlObj.searchParams.get('text') || '';
    expect(decodedText).toContain('NEW INTERVENTIONAL CARDIOLOGY BOOKING REQUEST');
    expect(decodedText).toContain('Phase5 IC E2E Patient');
    expect(decodedText).toContain('9820198205');
    expect(decodedText).toContain('Kharghar');
  });
});

test.describe('Phase 5 — Phase 4 Upgraded Generic Silos & 5 Comparison Guides E2E', () => {
  const genericHubs = [
    '/services/cardiology',
    '/services/liver-health',
    '/services/liver-health/liver-fibrosis-assessment',
    '/services/genomic-sequencing',
    '/services/microbiome-testing',
    '/services/urology-tests',
  ];

  for (const url of genericHubs) {
    test(`Generic L2 Hub -> ${url}`, async ({ page }) => {
      const hydrationErrors: string[] = [];
      page.on('pageerror', (err) => {
        if (err.message.includes('Hydration') || err.message.includes('Minified React error')) {
          hydrationErrors.push(err.message);
        }
      });

      const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
      expect(res?.status()).toBe(200);
      expect(hydrationErrors).toHaveLength(0);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('#partner-centers, #certified-partner-centers')).toHaveCount(0);

      const html = await page.content();
      expect(html).not.toContain(LEGACY_GCS_BUCKET);
      expect(collectJsonLdTypesFromHtml(html).has('ImageGallery')).toBe(true);

      if (url === '/services/cardiology') {
        const searchBox = page.getByRole('searchbox');
        await expect(searchBox).toBeVisible();
        await searchBox.fill('Holter');
        await expect(page.getByText(/Holter Monitoring/i).first()).toBeVisible();
        await expect(page.getByText('₹6,500').first()).toBeVisible();
      }
    });
  }

  const genericPillars = [
    '/services/cardiology/2d-echo',
    '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan',
    '/services/genomic-sequencing/whole-genome-sequencing',
    '/services/microbiome-testing/16s-rrna-sequencing',
    '/services/urology-tests/uroflowmetry',
    '/services/genetic-testing/karyotype-test',
  ];

  for (const url of genericPillars) {
    test(`Generic L3 Pillar -> ${url}`, async ({ page }) => {
      const hydrationErrors: string[] = [];
      page.on('pageerror', (err) => {
        if (err.message.includes('Hydration') || err.message.includes('Minified React error')) {
          hydrationErrors.push(err.message);
        }
      });

      const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
      expect(res?.status()).toBe(200);
      expect(hydrationErrors).toHaveLength(0);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('#partner-centers, #certified-partner-centers')).toHaveCount(0);

      const html = await page.content();
      expect(html).not.toContain('Looking for a reliable');
      expect(html).not.toContain(LEGACY_GCS_BUCKET);
      expect(collectJsonLdTypesFromHtml(html).has('ImageGallery')).toBe(true);
    });
  }

  test('Generic L5 Locality renders ImageGallery & PIN 410210 -> /services/cardiology/2d-echo/navi-mumbai/kharghar', async ({
    page,
  }) => {
    const res = await page.goto('/services/cardiology/2d-echo/navi-mumbai/kharghar', {
      waitUntil: 'domcontentloaded',
    });
    expect(res?.status()).toBe(200);
    await expect(page.locator('main')).toHaveCount(1);

    const html = await page.content();
    expect(html).toContain('410210');
    expect(html).toContain('2D Echocardiography');
    expect(html).not.toContain(LEGACY_GCS_BUCKET);
    expect(collectJsonLdTypesFromHtml(html).has('ImageGallery')).toBe(true);
  });

  test('Liver FibroScan L5 Localities render PIN-matched cards & zero Sion-Panvel in Pune', async ({
    page,
  }) => {
    const khargharRes = await page.goto(
      '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar',
      { waitUntil: 'domcontentloaded' },
    );
    expect(khargharRes?.status()).toBe(200);
    await expect(page.locator('main')).toHaveCount(1);
    const khargharHtml = await page.content();
    expect(khargharHtml).toContain('410210');
    expect(khargharHtml).not.toContain(LEGACY_GCS_BUCKET);
    expect(collectJsonLdTypesFromHtml(khargharHtml).has('ImageGallery')).toBe(true);

    const banerRes = await page.goto(
      '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/pune/baner',
      { waitUntil: 'domcontentloaded' },
    );
    expect(banerRes?.status()).toBe(200);
    await expect(page.locator('main')).toHaveCount(1);
    const banerHtml = await page.content();
    expect(banerHtml).toContain('411045');
    expect(banerHtml).not.toMatch(/sion[\s\u2013-]+panvel/i);
    expect(banerHtml).not.toContain(LEGACY_GCS_BUCKET);
  });

  const comparisonGuides = [
    '/guides/ecg-vs-2d-echo-vs-tmt-vs-holter-cardiac-test-guide',
    '/guides/fibroscan-vs-liver-ultrasound-vs-lft-fatty-liver-guide',
    '/guides/wgs-vs-wes-vs-targeted-gene-panel-vs-microarray-guide',
    '/guides/16s-rrna-vs-shotgun-metagenomic-gut-microbiome-guide',
    '/guides/uroflowmetry-vs-urodynamic-study-vs-video-urodynamics-guide',
  ];

  for (const url of comparisonGuides) {
    test(`Comparison Guide -> ${url}`, async ({ page }) => {
      const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
      expect(res?.status()).toBe(200);
      await expect(page.locator('main')).toHaveCount(1);

      const html = await page.content();
      const types = collectJsonLdTypesFromHtml(html);
      expect(types.has('Article'), `${url} Article JSON-LD`).toBe(true);
      expect(types.has('ImageGallery'), `${url} ImageGallery JSON-LD`).toBe(true);
      expect(types.has('FAQPage'), `${url} FAQPage JSON-LD`).toBe(true);
    });
  }
});

test.describe('Phase 5 — Admin Ops Hygiene (Partner Expiry & Live SSE Stream)', () => {
  test('protects /api/admin/partner-expiry (401), verifies 136 healthy partners & SSE text/event-stream after /admin SSO', async ({
    page,
  }) => {
    const unauthExpiry = await page.request.get('/api/admin/partner-expiry');
    expect(unauthExpiry.status(), 'unauth /api/admin/partner-expiry').toBe(401);

    const adminToken = readAdminToken();
    await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    await page.locator('#ops-admin-token').fill(adminToken);
    await page.getByRole('button', { name: /Unlock Dashboard/i }).click();
    await expect(page.getByText(/Runtime Status/i)).toBeVisible({ timeout: 15000 });

    const cookies = await page.context().cookies();
    const sessionCookie = cookies.find((c) => c.name === 'henotic_ops_session');
    expect(sessionCookie?.httpOnly).toBe(true);

    const expiryCheck = await page.evaluate(async () => {
      const res = await fetch('/api/admin/partner-expiry', { credentials: 'same-origin' });
      return { status: res.status, data: await res.json() };
    });
    expect(expiryCheck.status).toBe(200);
    expect(expiryCheck.data.totalActivePartners).toBe(136);
    expect(expiryCheck.data.healthyCount).toBe(136);
    expect(expiryCheck.data.expired).toHaveLength(0);

    const sseCheck = await page.evaluate(async () => {
      const ctrl = new AbortController();
      const res = await fetch('/api/leads/stream', {
        credentials: 'same-origin',
        signal: ctrl.signal,
      });
      const contentType = res.headers.get('content-type') || '';
      const status = res.status;
      ctrl.abort();
      return { status, contentType };
    });
    expect(sseCheck.status).toBe(200);
    expect(sseCheck.contentType).toContain('text/event-stream');

    await page.goto('/admin/leads-dashboard', { waitUntil: 'domcontentloaded' });
    await expect(
      page.getByRole('heading', { name: /Patient Booking & Lead Generation Analytics/i }),
    ).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('heading', { name: /Leads Analytics Login/i })).toHaveCount(0);

    await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Clear Session/i }).click();
    await expect(page.getByRole('heading', { name: /Authenticate Session/i })).toBeVisible({
      timeout: 15000,
    });
  });
});
