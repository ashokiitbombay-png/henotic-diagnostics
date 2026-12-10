import { describe, it, expect } from 'vitest';
import {
  STATIC_LIQUID_BIOPSY_PAGES,
  STATIC_LIQUID_BIOPSY_PANELS,
  STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
  LIQUID_BIOPSY_AUTHORITY_SLUGS,
  LIQUID_BIOPSY_NEW_AUTHORITY_SLUGS,
  LIQUID_BIOPSY_LEGACY_SLUGS,
  isLiquidBiopsyService,
  isNewLiquidBiopsyAuthoritySlug,
  buildLiquidBiopsyTokenResolver,
  resolveLiquidBiopsyPageTokens,
  orderLiquidBiopsyPanelsForPage,
  localizeLiquidBiopsyPageData,
  type LiquidBiopsyPageData,
} from '@/config/liquid-biopsy';
import { services, getHeroImageForService } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import { mapServiceSlugToCategory, selectPartnersForPseo } from '@/config/certified-partners';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';

const EXPECTED_NEW_LIQUID_BIOPSY_SLUGS = [
  'liquid-biopsy-test',
  'liquid-biopsy-test-cost',
  'liquid-biopsy-test-price',
  'liquid-biopsy-blood-test',
  'liquid-biopsy-for-cancer',
  'liquid-biopsy-testing-laboratory',
  'liquid-biopsy-test-near-me',
  'liquid-biopsy-diagnostic-services',
  'advanced-liquid-biopsy-test',
  'liquid-biopsy-test-booking',
  'liquid-biopsy-cancer-test-price',
  'liquid-biopsy-sample-collection',
  'liquid-biopsy-test-centre',
  'liquid-biopsy-molecular-testing',
  'liquid-biopsy-lab-near-me',
];

const ALL_EXPECTED_SLUGS = [...LIQUID_BIOPSY_LEGACY_SLUGS, ...EXPECTED_NEW_LIQUID_BIOPSY_SLUGS];

const resolved = STATIC_LIQUID_BIOPSY_PAGES.map((p) =>
  resolveLiquidBiopsyPageTokens(
    p,
    buildLiquidBiopsyTokenResolver(STATIC_LIQUID_BIOPSY_PANELS, p.featuredPanelCodes),
  ),
);
const panelCodes = new Set(STATIC_LIQUID_BIOPSY_PANELS.map((p) => p.code));

describe('Liquid Biopsy NGS & ctDNA authority pages config', () => {
  it('covers all 15 newly requested slugs + 1 canonical slug = 16 total without duplicates', () => {
    expect(new Set(LIQUID_BIOPSY_NEW_AUTHORITY_SLUGS)).toEqual(
      new Set(EXPECTED_NEW_LIQUID_BIOPSY_SLUGS),
    );
    expect(LIQUID_BIOPSY_NEW_AUTHORITY_SLUGS).toHaveLength(15);
    expect(LIQUID_BIOPSY_AUTHORITY_SLUGS).toHaveLength(16);
    expect(STATIC_LIQUID_BIOPSY_PAGES).toHaveLength(16);
    expect(new Set(ALL_EXPECTED_SLUGS).size).toBe(16);
  });

  it('registers all 16 slugs in services, genomic-sequencing category (35), pricing, home collection, partner mapping & hero map', () => {
    const genomicCat = getCategoryById('genomic-sequencing');
    expect(genomicCat).toBeDefined();
    expect(genomicCat?.services).toHaveLength(35);

    for (const slug of ALL_EXPECTED_SLUGS) {
      expect(services, slug).toContain(slug);
      expect(genomicCat?.services, slug).toContain(slug);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(isLiquidBiopsyService(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(mapServiceSlugToCategory(slug), slug).toBe('blood-test');
      expect(isHomeCollectionService(slug), slug).toBe(true);
      expect(getHeroImageForService(slug), slug).toBe(
        'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-advanced-ngs-sequencing-platform-mobile-with-bg.webp',
      );
    }

    for (const slug of EXPECTED_NEW_LIQUID_BIOPSY_SLUGS) {
      expect(isNewLiquidBiopsyAuthoritySlug(slug), slug).toBe(true);
    }
    expect(isNewLiquidBiopsyAuthoritySlug('liquid-biopsy-ngs')).toBe(false);
    expect(isLiquidBiopsyService('mri-scan')).toBe(false);
  });

  it('uses exclusively CDN URLs with ZERO storage.googleapis.com references', () => {
    const serialized = JSON.stringify({
      pages: STATIC_LIQUID_BIOPSY_PAGES,
      panels: STATIC_LIQUID_BIOPSY_PANELS,
      trust: STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/');
  });

  it('has unique meta titles, meta descriptions, H1s, intros & quick answers across all 16 pages', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1', 'intro', 'quickAnswer'] as const) {
      const values = resolved.map((p) => p[field]);
      expect(new Set(values).size, field).toBe(values.length);
    }
  });

  it('keeps meta titles <= 65 chars and descriptions 110-175 chars after token resolution', () => {
    for (const p of resolved) {
      expect(p.metaTitle.length, `${p.slug}: ${p.metaTitle}`).toBeLessThanOrEqual(65);
      expect(p.metaDescription.length, `${p.slug} desc (${p.metaDescription.length})`).toBeGreaterThanOrEqual(110);
      expect(p.metaDescription.length, `${p.slug} desc (${p.metaDescription.length})`).toBeLessThanOrEqual(175);
    }
  });

  it('includes the primary keyword in title, H1, and quick answer (case-insensitive)', () => {
    for (const p of resolved) {
      const kw = p.keyword.toLowerCase();
      expect(p.metaTitle.toLowerCase(), p.slug).toContain(kw);
      expect(p.h1.toLowerCase(), p.slug).toContain(kw);
      expect(p.quickAnswer.toLowerCase(), p.slug).toContain(kw);
    }
  });

  it('resolves all copy tokens cleanly', () => {
    for (const p of resolved) {
      expect(JSON.stringify(p), p.slug).not.toMatch(
        /\{(minPrice|targetedPrice|mrdPrice|cgpPrice|maxPrice|panelCount|maxDiscount)\}/,
      );
    }
  });

  it('keeps quick answers in the 30-75 word AEO range', () => {
    for (const p of resolved) {
      const words = p.quickAnswer.split(/\s+/).length;
      expect(words, `${p.slug} words=${words}`).toBeGreaterThanOrEqual(30);
      expect(words, `${p.slug} words=${words}`).toBeLessThanOrEqual(75);
    }
  });

  it('has >= 9 FAQs, >= 2 sections, and valid panel codes & related slugs', () => {
    const allSet = new Set(ALL_EXPECTED_SLUGS);
    for (const p of STATIC_LIQUID_BIOPSY_PAGES) {
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(9);
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(2);
      for (const code of p.featuredPanelCodes) {
        expect(panelCodes.has(code), `${p.slug}->${code}`).toBe(true);
      }
      for (const rel of p.relatedSlugs) {
        expect(allSet.has(rel), `${p.slug}->${rel}`).toBe(true);
        expect(rel, p.slug).not.toBe(p.slug);
      }
    }
  });
});

describe('Liquid Biopsy panels, multi-tier localization & PIN-matched partner hubs', () => {
  it('defines exact 3 Liquid Biopsy panels with exact prices (45000, 90000, 75000)', () => {
    expect(STATIC_LIQUID_BIOPSY_PANELS).toHaveLength(3);
    expect(STATIC_LIQUID_BIOPSY_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['LB-TARGETED-50', 45000, 55000],
      ['LB-CGP-500', 90000, 112500],
      ['LB-MRD-DEEP', 75000, 90000],
    ]);
  });

  it('orders featured panels first without dropping any', () => {
    const ordered = orderLiquidBiopsyPanelsForPage(STATIC_LIQUID_BIOPSY_PANELS, ['LB-MRD-DEEP', 'LB-TARGETED-50']);
    expect(ordered.map((p) => p.code)).toEqual([
      'LB-MRD-DEEP',
      'LB-TARGETED-50',
      'LB-CGP-500',
    ]);
  });

  it('dynamically localizes Tier 2 region hub and Tier 3 city/pincode data + matches PIN partner hubs', () => {
    const baseData: LiquidBiopsyPageData = {
      routeSlug: 'liquid-biopsy-test',
      page: resolved.find((p) => p.slug === 'liquid-biopsy-test') ?? resolved[0],
      panels: STATIC_LIQUID_BIOPSY_PANELS,
      trust: STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    const tier2 = localizeLiquidBiopsyPageData(baseData, {
      regionSlug: 'navi-mumbai',
      regionName: 'Navi Mumbai',
    });
    expect(tier2.page.h1).toContain('Navi Mumbai');
    expect(tier2.page.metaTitle).toContain('Navi Mumbai');

    const tier3 = localizeLiquidBiopsyPageData(baseData, {
      regionSlug: 'navi-mumbai',
      regionName: 'Navi Mumbai',
      locationSlug: 'kharghar',
      locationName: 'Kharghar',
      pincode: '410210',
      nearestPartnerHub: 'Henotic Diagnostics Flagship Center, Sector 15 Kharghar',
    });
    expect(tier3.page.h1).toContain('Kharghar');
    expect(tier3.page.metaDescription).toContain('410210');
    expect(tier3.page.quickAnswer).toContain('Kharghar');

    const khargharPartners = selectPartnersForPseo({
      serviceSlug: 'liquid-biopsy-test',
      regionSlug: 'navi-mumbai',
      locationSlug: 'kharghar',
      pincode: '410210',
      strictPincodeOnly: true,
      limit: 6,
    });
    expect(khargharPartners.length).toBeGreaterThanOrEqual(2);
    expect(khargharPartners.every((m) => m.partner.pincode === '410210')).toBe(true);
  });
});
