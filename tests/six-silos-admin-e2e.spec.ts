import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';

interface SiloDef {
  name: string;
  hub: string;
  pillar: string;
  locality: string;
  isCenterOnly?: boolean;
}

const SIX_SILOS: SiloDef[] = [
  {
    name: 'Health Checkups',
    hub: '/services/health-checkups',
    pillar: '/services/health-checkups/full-body-checkup',
    locality: '/services/health-checkups/full-body-checkup/kharghar',
  },
  {
    name: 'Genetic Testing (WES)',
    hub: '/services/genetic-testing',
    pillar: '/services/genetic-testing/whole-exome-sequencing',
    locality: '/services/genetic-testing/whole-exome-sequencing/kharghar',
  },
  {
    name: 'Allergy Testing',
    hub: '/services/allergy-testing',
    pillar: '/services/allergy-testing/allergy-blood-test',
    locality: '/services/allergy-testing/allergy-blood-test/kharghar',
  },
  {
    name: 'Prenatal Testing (NIPT)',
    hub: '/services/prenatal-testing',
    pillar: '/services/prenatal-testing/nipt-test',
    locality: '/services/prenatal-testing/nipt-test/kharghar',
  },
  {
    name: 'Bone Health & DEXA',
    hub: '/services/bone-health',
    pillar: '/services/bone-health/dexa-bone-scan',
    locality: '/services/bone-health/dexa-bone-scan/kharghar',
    isCenterOnly: true,
  },
  {
    name: 'Liquid Biopsy NGS',
    hub: '/services/liquid-biopsy',
    pillar: '/services/liquid-biopsy/liquid-biopsy-ngs',
    locality: '/services/liquid-biopsy/liquid-biopsy-ngs/kharghar',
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

test.describe('Six 4-Level Silos Canonical Rendering & Invariants', () => {
  for (const silo of SIX_SILOS) {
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
          const bookingSection = page.locator('#book-online');
          await expect(bookingSection).toBeVisible();
          await expect(
            bookingSection.getByRole('button', { name: /Confirm Booking Request/i }),
          ).toBeVisible();
        }

        if (kind === 'pillar') {
          await expect(page.locator('#partner-centers')).toHaveCount(0);
          expect(html).not.toContain('Partner Fulfillment Centers near');
        }

        if (kind === 'locality' && silo.isCenterOnly) {
          const homeOptCount = await page
            .locator('#book-online select option[value="Home Sample Collection"]')
            .count();
          expect(homeOptCount, 'DEXA must not offer Home Sample Collection').toBe(0);
          const centerOptCount = await page
            .locator('#book-online select option[value="Center Visit"]')
            .count();
          expect(centerOptCount).toBe(1);
        }
      });
    }
  }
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
      '/services/health-checkups/full-body-checkup/kharghar?utm_source=playwright_e2e&utm_campaign=phase2_hygiene',
      { waitUntil: 'domcontentloaded' },
    );

    const booking = page.locator('#book-online');
    await booking.scrollIntoViewIfNeeded();
    await booking.locator('input[id$="-name"]').fill('Phase2 E2E Patient');
    await booking.locator('input[id$="-phone"]').fill('9820198201');
    await booking.getByRole('button', { name: /Confirm Booking Request/i }).click();

    await expect(booking).toContainText(/HN-[A-Z0-9-]+/, { timeout: 15000 });
  });
});

test.describe('Unified /admin -> /admin/leads-dashboard HttpOnly Cookie SSO', () => {
  test('signs in once on /admin, shares cookie with /admin/leads-dashboard, and clears session', async ({
    page,
  }) => {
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

    // Navigate directly to /admin/leads-dashboard in the same browser context (no re-login)
    await page.goto('/admin/leads-dashboard', { waitUntil: 'domcontentloaded' });
    await expect(
      page.getByRole('heading', { name: /Patient Booking & Lead Generation Analytics/i }),
    ).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('heading', { name: /Leads Analytics Login/i })).toHaveCount(0);

    // Return to /admin and sign out cleanly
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
