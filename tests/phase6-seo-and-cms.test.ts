import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { collectIndexNowUrls } from '../scripts/submit-indexnow';
import {
  GENERIC_SILO_CATEGORY_SLUGS,
  GENERIC_SILO_SERVICES,
  STATIC_GENERIC_SILO_GUIDES,
} from '@/config/generic-silos';
import {
  INTERVENTIONAL_COMPARISON_GUIDE,
  INTERVENTIONAL_SILO_BASE_PATH,
  STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES,
} from '@/config/interventional-cardiology';
import {
  LIVER_COMPARISON_GUIDE,
  LIVER_HEALTH_HUB_PATH,
  LIVER_SILO_BASE_PATH,
  STATIC_LIVER_FIBROSCAN_PAGES,
} from '@/config/liver-fibroscan';
import { CITIES } from '@/config/cities';

const ROOT = process.cwd();

describe('Phase 6 — Unified IndexNow & Payload CMS Generic Silo Parity', () => {
  it('collects canonical 5-level Phase 6 URLs with zero retired flat legacy service URLs', async () => {
    const urls = await collectIndexNowUrls('phase6');
    const urlSet = new Set(urls);

    expect(urlSet.has('https://www.henoticdiagnostics.com/pay-online')).toBe(true);
    expect(urlSet.has('https://www.henoticdiagnostics.com/services')).toBe(true);
    expect(urlSet.has('https://www.henoticdiagnostics.com/pricing')).toBe(true);

    // 5 generic silo hubs + all 79 services + 5 comparison guides
    for (const cat of GENERIC_SILO_CATEGORY_SLUGS) {
      expect(urlSet.has(`https://www.henoticdiagnostics.com/services/${cat}`)).toBe(true);
    }
    for (const svc of GENERIC_SILO_SERVICES) {
      expect(
        urlSet.has(`https://www.henoticdiagnostics.com/services/${svc.category}/${svc.slug}`),
      ).toBe(true);
    }
    for (const guide of STATIC_GENERIC_SILO_GUIDES) {
      expect(urlSet.has(`https://www.henoticdiagnostics.com/guides/${guide.slug}`)).toBe(true);
    }

    // Interventional Cardiology hub + 26 procedures + comparison guide
    expect(urlSet.has(`https://www.henoticdiagnostics.com${INTERVENTIONAL_SILO_BASE_PATH}`)).toBe(
      true,
    );
    for (const proc of STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES) {
      expect(
        urlSet.has(
          `https://www.henoticdiagnostics.com${INTERVENTIONAL_SILO_BASE_PATH}/${proc.slug}`,
        ),
      ).toBe(true);
    }
    expect(
      urlSet.has(
        `https://www.henoticdiagnostics.com/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}`,
      ),
    ).toBe(true);

    // Liver Health -> Liver Fibrosis Assessment & FibroScan® hubs + 10 pillars + guide
    expect(urlSet.has(`https://www.henoticdiagnostics.com${LIVER_HEALTH_HUB_PATH}`)).toBe(true);
    expect(urlSet.has(`https://www.henoticdiagnostics.com${LIVER_SILO_BASE_PATH}`)).toBe(true);
    for (const svc of STATIC_LIVER_FIBROSCAN_PAGES) {
      expect(
        urlSet.has(`https://www.henoticdiagnostics.com${LIVER_SILO_BASE_PATH}/${svc.slug}`),
      ).toBe(true);
    }
    expect(
      urlSet.has(`https://www.henoticdiagnostics.com/guides/${LIVER_COMPARISON_GUIDE.slug}`),
    ).toBe(true);

    // No retired legacy flat service URLs
    expect(urlSet.has('https://www.henoticdiagnostics.com/services/mri-scan')).toBe(false);
    expect(urlSet.has('https://www.henoticdiagnostics.com/services/ct-scan')).toBe(false);
    expect(urlSet.has('https://www.henoticdiagnostics.com/services/whole-exome-sequencing')).toBe(
      false,
    );
  });

  it('includes /pay-online and all 9 city hubs in default IndexNow collection', async () => {
    const urls = await collectIndexNowUrls('default');
    const urlSet = new Set(urls);
    expect(urlSet.has('https://www.henoticdiagnostics.com/pay-online')).toBe(true);
    for (const city of CITIES) {
      expect(urlSet.has(`https://www.henoticdiagnostics.com/city/${city.slug}`)).toBe(true);
    }
  });

  it('registers the 3 generic authority silo collections in Payload CMS and ships their seed script', () => {
    const payloadConfig = fs.readFileSync(
      path.join(ROOT, 'payload-cms/src/payload.config.ts'),
      'utf8',
    );
    expect(payloadConfig).toContain('SpecialtySiloCategories');
    expect(payloadConfig).toContain('SpecialtySiloServices');
    expect(payloadConfig).toContain('SpecialtySiloGuides');

    const seedPath = path.join(ROOT, 'scripts/payload-seed-generic-silos.ts');
    expect(fs.existsSync(seedPath)).toBe(true);
  });

  it('registers the Liver & FibroScan® nested silo collections, trust global, DDL & seeder', () => {
    const payloadConfig = fs.readFileSync(
      path.join(ROOT, 'payload-cms/src/payload.config.ts'),
      'utf8',
    );
    expect(payloadConfig).toContain('LiverFibroscanPanels');
    expect(payloadConfig).toContain('LiverFibroscanPages');
    expect(payloadConfig).toContain('LiverFibroscanTrust');

    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-liver-fibroscan.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'deploy/gcp-vm/sql/005-liver-fibroscan.sql'))).toBe(true);
  });
});
