import { describe, it, expect } from 'vitest';
import {
  STATIC_DEXA_PAGES,
  STATIC_DEXA_PANELS,
  STATIC_DEXA_TRUST_CONTENT,
  DEXA_AUTHORITY_SLUGS,
  DEXA_LEGACY_SLUGS,
  isDexaAuthoritySlug,
  isDexaService,
  buildDexaTokenResolver,
  resolveDexaPageTokens,
  orderDexaPanelsForPage,
  localizeDexaPageData,
  type DexaPageData,
} from '@/config/dexa-scan';
import { services, getHeroImageForService } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import { mapServiceSlugToCategory } from '@/config/certified-partners';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';

const EXPECTED_DEXA_AUTHORITY_SLUGS = [
  'dexa-scan',
  'bone-density-test',
  'bmd-test',
  'bone-mineral-density-test',
  'bone-density-scan',
  'dexa-scan-near-me',
  'dexa-near-me',
  'dxa-near-me',
  'dexa-scan-cost',
  'dexa-scan-price',
  'bone-density-test-cost',
  'bone-density-test-price',
  'bmd-test-price',
  'bmd-test-cost',
  'bone-mineral-density-test-price',
  'bone-mineral-density-test-cost',
  'dexa-test-cost',
  'dexa-test-price',
  'cost-of-dexa',
  'cost-of-dxa-scan',
  'dxa-cost',
  'bone-densitometry-test-cost',
  'dexa-scan-body-fat',
  'dexa-body-fat',
  'dexa-scan-for-visceral-fat',
  'dexa-test-for-body-fat',
  'dexa-scan-and-body-fat',
  'dxa-body-fat',
  'dexa-test',
  'dexa-scan-test',
  'bone-densitometry-test',
  'dexa-bone-density',
  'dxa-bone-density',
  'bmd-dexa-scan',
  'bmd-dexa',
  'bmd-dxa',
  'dexa-bone-densitometry',
  'bone-density-exam',
  'bone-scan-test',
  'dexa-scan-osteoporosis',
  'dexa-for-osteoporosis',
  'dexa-test-for-osteoporosis',
  'osteoporosis-on-dexa-scan',
  'osteoporosis-dxa-scan',
  'dxa-scan-osteoporosis',
];

const ALL_EXPECTED_DEXA_SLUGS = [...EXPECTED_DEXA_AUTHORITY_SLUGS, ...DEXA_LEGACY_SLUGS];

const resolved = STATIC_DEXA_PAGES.map((p) =>
  resolveDexaPageTokens(p, buildDexaTokenResolver(STATIC_DEXA_PANELS, p.featuredPanelCodes)),
);
const panelCodes = new Set(STATIC_DEXA_PANELS.map((p) => p.code));

describe('DEXA Scan & Bone Health authority pages config', () => {
  it('covers all 45 requested DEXA keyword slugs + 2 legacy slugs = 47 total without duplicates', () => {
    expect(new Set(DEXA_AUTHORITY_SLUGS)).toEqual(new Set(EXPECTED_DEXA_AUTHORITY_SLUGS));
    expect(DEXA_AUTHORITY_SLUGS).toHaveLength(45);
    expect(STATIC_DEXA_PAGES).toHaveLength(47);
    expect(new Set(ALL_EXPECTED_DEXA_SLUGS).size).toBe(47);
  });

  it('registers all 47 slugs in services, bone-health category, pricing, partner mapping & hero map', () => {
    const boneCat = getCategoryById('bone-health');
    expect(boneCat).toBeDefined();
    expect(boneCat?.services).toHaveLength(47);

    for (const slug of ALL_EXPECTED_DEXA_SLUGS) {
      expect(services, slug).toContain(slug);
      expect(boneCat?.services, slug).toContain(slug);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(isDexaService(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(mapServiceSlugToCategory(slug), slug).toBe('dexa');
      expect(getHeroImageForService(slug), slug).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
    }

    for (const slug of EXPECTED_DEXA_AUTHORITY_SLUGS) {
      expect(isDexaAuthoritySlug(slug), slug).toBe(true);
    }

    expect(isDexaService('dexa-bone-scan')).toBe(true);
    expect(isDexaService('osteoporosis-screening')).toBe(true);
    expect(isDexaService('mri-scan')).toBe(false);
    expect(mapServiceSlugToCategory('bone-scan')).toBe('pet-ct');
  });

  it('uses exclusively CDN URLs with ZERO storage.googleapis.com references', () => {
    const serialized = JSON.stringify({
      pages: STATIC_DEXA_PAGES,
      panels: STATIC_DEXA_PANELS,
      trust: STATIC_DEXA_TRUST_CONTENT,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/');
  });

  it('has unique meta titles, meta descriptions, and H1s across all 47 pages', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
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
      expect(JSON.stringify(p), p.slug).not.toMatch(/\{(minPrice|threeSitePrice|wholeBodyPrice|maxPrice|panelCount|maxDiscount)\}/);
    }
  });

  it('keeps quick answers in the 30-75 word AEO range', () => {
    for (const p of resolved) {
      const words = p.quickAnswer.split(/\s+/).length;
      expect(words, `${p.slug} words=${words}`).toBeGreaterThanOrEqual(30);
      expect(words, `${p.slug} words=${words}`).toBeLessThanOrEqual(75);
    }
  });

  it('has >= 6 FAQs, >= 2 sections, and valid panel codes & related slugs', () => {
    const allSet = new Set(ALL_EXPECTED_DEXA_SLUGS);
    for (const p of STATIC_DEXA_PAGES) {
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(6);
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

describe('DEXA panels & multi-tier localization', () => {
  it('defines exact 3 DEXA panels with exact prices (4500, 4950, 6000)', () => {
    expect(STATIC_DEXA_PANELS).toHaveLength(3);
    expect(STATIC_DEXA_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['DEXA-SINGLE', 4500, 5800],
      ['DEXA-3SITE', 4950, 6400],
      ['DEXA-WHOLE', 6000, 7800],
    ]);
  });

  it('orders featured panels first without dropping any', () => {
    const ordered = orderDexaPanelsForPage(STATIC_DEXA_PANELS, ['DEXA-WHOLE', 'DEXA-3SITE']);
    expect(ordered.map((p) => p.code)).toEqual(['DEXA-WHOLE', 'DEXA-3SITE', 'DEXA-SINGLE']);
  });

  it('dynamically localizes Tier 2 region hub and Tier 3 city/pincode data (MMR & Pune)', () => {
    const baseData: DexaPageData = {
      routeSlug: 'dexa-scan-osteoporosis',
      page: resolved.find((p) => p.slug === 'dexa-scan-osteoporosis') ?? resolved[0],
      panels: STATIC_DEXA_PANELS,
      trust: STATIC_DEXA_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    const tier2 = localizeDexaPageData(baseData, {
      regionSlug: 'navi-mumbai',
      regionName: 'Navi Mumbai',
    });
    expect(tier2.page.h1).toContain('Navi Mumbai');
    expect(tier2.page.metaTitle).toContain('Navi Mumbai');

    const tier3 = localizeDexaPageData(baseData, {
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

    const puneTier3 = localizeDexaPageData(baseData, {
      regionSlug: 'pune',
      regionName: 'Pune & PCMC',
      locationSlug: 'kalyani-nagar',
      locationName: 'Kalyani Nagar',
      pincode: '411006',
    });
    expect(puneTier3.page.h1).toContain('Kalyani Nagar');
    expect(puneTier3.page.metaDescription).toContain('411006');
  });
});
