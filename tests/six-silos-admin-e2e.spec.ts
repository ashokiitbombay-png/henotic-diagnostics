import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';

interface SiloDef {
  name: string;
  hub: string;
  pillar: string;
  locality: string;
  bookingSelector?: string;
  isCenterOnly?: boolean;
}

const EIGHT_SILOS: SiloDef[] = [
  {
    name: 'Health Checkups',
    hub: '/services/health-checkups',
    pillar: '/services/health-checkups/full-body-checkup',
    locality: '/services/health-checkups/full-body-checkup/navi-mumbai/kharghar',
  },
  {
    name: 'Genetic Testing (WES)',
    hub: '/services/genetic-testing',
    pillar: '/services/genetic-testing/whole-exome-sequencing',
    locality: '/services/genetic-testing/whole-exome-sequencing/navi-mumbai/kharghar',
  },
  {
    name: 'Allergy Testing',
    hub: '/services/allergy-testing',
    pillar: '/services/allergy-testing/allergy-blood-test',
    locality: '/services/allergy-testing/allergy-blood-test/navi-mumbai/kharghar',
  },
  {
    name: 'Prenatal Testing (NIPT)',
    hub: '/services/prenatal-testing',
    pillar: '/services/prenatal-testing/nipt-test',
    locality: '/services/prenatal-testing/nipt-test/navi-mumbai/kharghar',
  },
  {
    name: 'Bone Health & DEXA',
    hub: '/services/bone-health',
    pillar: '/services/bone-health/dexa-bone-scan',
    locality: '/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar',
    isCenterOnly: true,
  },
  {
    name: 'Liquid Biopsy NGS',
    hub: '/services/liquid-biopsy',
    pillar: '/services/liquid-biopsy/liquid-biopsy-ngs',
    locality: '/services/liquid-biopsy/liquid-biopsy-ngs/navi-mumbai/kharghar',
  },
  {
    name: 'MRI Services',
    hub: '/services/mri-services',
    pillar: '/services/mri-services/mri-scan',
    locality: '/services/mri-services/mri-spine/navi-mumbai/kharghar',
    bookingSelector: '#book-mri-lead',
    isCenterOnly: true,
  },
  {
    name: 'CT Scan Services',
    hub: '/services/ct-scans',
    pillar: '/services/ct-scans/ct-scan',
    locality: '/services/ct-scans/hrct-chest/navi-mumbai/kharghar',
    bookingSelector: '#book-ct-lead',
    isCenterOnly: true,
  },
];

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

test.describe('Eight 5-Level Silos Canonical Rendering & Invariants', () => {
  for (const silo of EIGHT_SILOS) {
    const urls: Array<{ kind: 'hub' | 'pillar' | 'locality'; url: string }> = [
      { kind: 'hub', url: silo.hub },
      { kind: 'pillar', url: silo.pillar },
      { kind: 'locality', url: silo.locality },
    ];

    for (const { kind, url } of urls) {
      test(`${silo.name} [${kind}] -> ${url}`, async ({ page }) => {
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

        const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
        expect(response?.status(), `${url} should return 200`).toBe(200);
        expect(hydrationErrors, `${url} hydration errors`).toHaveLength(0);

        await expect(page.locator('main')).toHaveCount(1);

        const canonicalHref = await page.locator('link[rel="canonical"]').getAttribute('href');
        expect(canonicalHref, `${url} canonical`).toBeTruthy();
        expect(canonicalHref?.startsWith('https://www.henoticdiagnostics.com/')).toBe(true);

        const jsonLdCount = await page.locator('script[type="application/ld+json"]').count();
        expect(jsonLdCount, `${url} JSON-LD`).toBeGreaterThanOrEqual(1);

        const html = await page.content();
        expect(html).not.toContain('storage.googleapis.com/wp-media-henoticbucket');

        if (kind === 'pillar' || kind === 'locality') {
          const bookingSection = page.locator(silo.bookingSelector ?? '#book-online');
          await expect(bookingSection).toBeVisible();
          await expect(
            bookingSection.getByRole('button', { name: /Confirm Booking Request/i }),
          ).toBeVisible();

          if (kind === 'locality' && silo.isCenterOnly) {
            const homeOptCount = await bookingSection
              .locator('select option[value="Home Sample Collection"]')
              .count();
            expect(homeOptCount, `${silo.name} must not offer Home Sample Collection`).toBe(0);
            const centerOptCount = await bookingSection
              .locator('select option[value="Center Visit"]')
              .count();
            expect(centerOptCount).toBe(1);
          }
        }

        if (kind === 'pillar') {
          await expect(page.locator('#partner-centers, #certified-partner-centers')).toHaveCount(0);
          expect(html).not.toContain('Partner Fulfillment Centers near');
        }

        if (kind === 'locality') {
          await expect(page.locator('#certified-partner-centers')).toHaveCount(1);
        }
      });
    }
  }

  test('CT Scan Pune locality renders PIN 412101 PartnerCenters with zero Sion-Panvel leakage', async ({
    page,
  }) => {
    const url = '/services/ct-scans/ct-brain/pune/ravet';
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('main')).toHaveCount(1);
    const partnerSection = page.locator('#certified-partner-centers');
    await expect(partnerSection).toHaveCount(1);
    await expect(partnerSection).toContainText('412101');
    const html = await page.content();
    expect(html).not.toContain('storage.googleapis.com/wp-media-henoticbucket');
    expect(html).not.toMatch(/sion[\s\u2013-]+panvel/i);
  });
});

test.describe('Real Browser Inline PatientBookingForm Submission', () => {
  test.afterAll(() => {
    const leadsFile = path.join(process.cwd(), 'data', 'leads.jsonl');
    if (!fs.existsSync(leadsFile)) return;
    const kept = fs
      .readFileSync(leadsFile, 'utf8')
      .split(/\r?\n/)
      .filter((line) => line.trim().length > 0 && !line.includes('playwright_e2e'));
    fs.writeFileSync(leadsFile, kept.length > 0 ? `${kept.join('\n')}\n` : '', 'utf8');
  });

  test('submits inline booking form on Kharghar Full Body Checkup page', async ({ page }) => {
    await page.goto(
      '/services/health-checkups/full-body-checkup/navi-mumbai/kharghar?utm_source=playwright_e2e&utm_campaign=phase2_hygiene',
      { waitUntil: 'load' },
    );

    const booking = page.locator('#book-online');
    await booking.scrollIntoViewIfNeeded();
    await booking.locator('input[id$="-name"]').fill('Phase2 E2E Patient');
    await booking.locator('input[id$="-phone"]').fill('9820198201');
    await booking.getByRole('button', { name: /Confirm Booking Request/i }).click();

    await expect(booking).toContainText(/HN-[A-Z0-9-]+/, { timeout: 15000 });
  });
});

test.describe('Unified /admin -> /admin/leads-dashboard HttpOnly Cookie SSO & Auth Guards', () => {
  test('blocks unauthenticated stats/CSV APIs (401), signs in once on /admin, allows APIs (200), shares cookie, and clears session', async ({
    page,
  }) => {
    // 1. Unauthenticated API guards must return 401
    const unauthStats = await page.request.get('/api/leads/stats');
    expect(unauthStats.status(), 'unauth /api/leads/stats').toBe(401);
    const unauthCsv = await page.request.get('/api/leads/export-csv');
    expect(unauthCsv.status(), 'unauth /api/leads/export-csv').toBe(401);

    // 2. Authenticate once via /admin
    const adminToken = readAdminToken();
    await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    await page.locator('#ops-admin-token').fill(adminToken);
    await page.getByRole('button', { name: /Unlock Dashboard/i }).click();

    await expect(page.getByText(/Runtime Status/i)).toBeVisible({ timeout: 15000 });

    const cookies = await page.context().cookies();
    const sessionCookie = cookies.find((c) => c.name === 'henotic_ops_session');
    expect(sessionCookie, 'henotic_ops_session cookie should be set').toBeDefined();
    expect(sessionCookie?.httpOnly).toBe(true);

    const storedAdminToken = await page.evaluate(() =>
      sessionStorage.getItem('henotic_ops_admin_token'),
    );
    expect(storedAdminToken).toBeNull();

    // 3. Authenticated stats & CSV APIs must return 200 using shared browser HttpOnly cookie
    const authStatsStatus = await page.evaluate(
      async () => (await fetch('/api/leads/stats', { credentials: 'same-origin' })).status,
    );
    expect(authStatsStatus, 'auth /api/leads/stats').toBe(200);
    const authCsvStatus = await page.evaluate(
      async () => (await fetch('/api/leads/export-csv', { credentials: 'same-origin' })).status,
    );
    expect(authCsvStatus, 'auth /api/leads/export-csv').toBe(200);

    // 4. Navigate directly to /admin/leads-dashboard in the same browser context (no re-login)
    await page.goto('/admin/leads-dashboard', { waitUntil: 'domcontentloaded' });
    await expect(
      page.getByRole('heading', { name: /Patient Booking & Lead Generation Analytics/i }),
    ).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('heading', { name: /Leads Analytics Login/i })).toHaveCount(0);

    // 5. Return to /admin and sign out cleanly
    await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Clear Session/i }).click();
    await expect(page.getByRole('heading', { name: /Authenticate Session/i })).toBeVisible({
      timeout: 15000,
    });

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Authenticate Session/i })).toBeVisible({
      timeout: 15000,
    });
  });
});
