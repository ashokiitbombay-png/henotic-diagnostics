import { describe, it, expect } from 'vitest';
import {
  STATIC_ALLERGY_PAGES,
  STATIC_ALLERGY_PANELS,
  STATIC_ALLERGY_TRUST_CONTENT,
  ALLERGY_AUTHORITY_SLUGS,
  ALLERGY_NEW_AUTHORITY_SLUGS,
  ALLERGY_LEGACY_SLUGS,
  isAllergyService,
  isNewAllergyAuthoritySlug,
  buildAllergyTokenResolver,
  resolveAllergyPageTokens,
  orderAllergyPanelsForPage,
  localizeAllergyPageData,
  type AllergyPageData,
} from '@/config/allergy-test';
import { services, getHeroImageForService } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import { mapServiceSlugToCategory } from '@/config/certified-partners';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';

const EXPECTED_NEW_ALLERGY_SLUGS = [
  'allergy-testing',
  'allergy-blood-test',
  'allergy-test-cost',
  'allergy-test-price',
  'allergy-test-near-me',
  'allergy-testing-lab',
  'allergy-profile-test',
  'allergy-panel-test',
  'comprehensive-allergy-test',
  'allergy-screening-test',
  'allergy-diagnosis-test',
];

const ALL_EXPECTED_ALLERGY_SLUGS = [...ALLERGY_LEGACY_SLUGS, ...EXPECTED_NEW_ALLERGY_SLUGS];

const resolved = STATIC_ALLERGY_PAGES.map((p) =>
  resolveAllergyPageTokens(p, buildAllergyTokenResolver(STATIC_ALLERGY_PANELS, p.featuredPanelCodes)),
);
const panelCodes = new Set(STATIC_ALLERGY_PANELS.map((p) => p.code));

describe('Allergy Testing & Specific IgE authority pages config', () => {
  it('covers all 11 newly requested Allergy slugs + 1 legacy slug = 12 total without duplicates', () => {
    expect(new Set(ALLERGY_NEW_AUTHORITY_SLUGS)).toEqual(new Set(EXPECTED_NEW_ALLERGY_SLUGS));
    expect(ALLERGY_NEW_AUTHORITY_SLUGS).toHaveLength(11);
    expect(ALLERGY_AUTHORITY_SLUGS).toHaveLength(12);
    expect(STATIC_ALLERGY_PAGES).toHaveLength(12);
    expect(new Set(ALL_EXPECTED_ALLERGY_SLUGS).size).toBe(12);
  });

  it('registers all 12 slugs in services, pathology category (36), pricing, home collection, partner mapping & hero map', () => {
    const pathologyCat = getCategoryById('pathology');
    expect(pathologyCat).toBeDefined();
    expect(pathologyCat?.services).toHaveLength(36);

    for (const slug of ALL_EXPECTED_ALLERGY_SLUGS) {
      expect(services, slug).toContain(slug);
      expect(pathologyCat?.services, slug).toContain(slug);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(isAllergyService(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(mapServiceSlugToCategory(slug), slug).toBe('blood-test');
      expect(isHomeCollectionService(slug), slug).toBe(true);
      expect(getHeroImageForService(slug), slug).toBe(
        'https://cdn.henoticdiagnostics.com/Allergy/first-hero-image-non-vegetarian-food-allergy-panel-henotic-diagnostics.webp',
      );
    }

    for (const slug of EXPECTED_NEW_ALLERGY_SLUGS) {
      expect(isNewAllergyAuthoritySlug(slug), slug).toBe(true);
    }
    expect(isNewAllergyAuthoritySlug('allergy-test')).toBe(false);
    expect(isAllergyService('mri-scan')).toBe(false);
  });

  it('uses exclusively CDN URLs with ZERO storage.googleapis.com references', () => {
    const serialized = JSON.stringify({
      pages: STATIC_ALLERGY_PAGES,
      panels: STATIC_ALLERGY_PANELS,
      trust: STATIC_ALLERGY_TRUST_CONTENT,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/Allergy/');
  });

  it('has unique meta titles, meta descriptions, and H1s across all 12 pages', () => {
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
      expect(JSON.stringify(p), p.slug).not.toMatch(
        /\{(minPrice|vegPrice|nonVegPrice|drugPrice|compPrice|maxPrice|panelCount|maxDiscount)\}/,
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

  it('has >= 6 FAQs, >= 2 sections, and valid panel codes & related slugs', () => {
    const allSet = new Set(ALL_EXPECTED_ALLERGY_SLUGS);
    for (const p of STATIC_ALLERGY_PAGES) {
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

describe('Allergy panels & multi-tier localization', () => {
  it('defines exact 4 Allergy panels with exact prices (7500, 7500, 7500, 12500)', () => {
    expect(STATIC_ALLERGY_PANELS).toHaveLength(4);
    expect(STATIC_ALLERGY_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['ALLERGY-VEG', 7500, 9500],
      ['ALLERGY-NONVEG', 7500, 9500],
      ['ALLERGY-DRUG', 7500, 9800],
      ['ALLERGY-COMP200', 12500, 17500],
    ]);
  });

  it('orders featured panels first without dropping any', () => {
    const ordered = orderAllergyPanelsForPage(STATIC_ALLERGY_PANELS, ['ALLERGY-COMP200', 'ALLERGY-DRUG']);
    expect(ordered.map((p) => p.code)).toEqual([
      'ALLERGY-COMP200',
      'ALLERGY-DRUG',
      'ALLERGY-VEG',
      'ALLERGY-NONVEG',
    ]);
  });

  it('dynamically localizes Tier 2 region hub and Tier 3 city/pincode data (MMR & Pune)', () => {
    const baseData: AllergyPageData = {
      routeSlug: 'allergy-blood-test',
      page: resolved.find((p) => p.slug === 'allergy-blood-test') ?? resolved[0],
      panels: STATIC_ALLERGY_PANELS,
      trust: STATIC_ALLERGY_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    const tier2 = localizeAllergyPageData(baseData, {
      regionSlug: 'navi-mumbai',
      regionName: 'Navi Mumbai',
    });
    expect(tier2.page.h1).toContain('Navi Mumbai');
    expect(tier2.page.metaTitle).toContain('Navi Mumbai');

    const tier3 = localizeAllergyPageData(baseData, {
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

    const puneTier3 = localizeAllergyPageData(baseData, {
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
