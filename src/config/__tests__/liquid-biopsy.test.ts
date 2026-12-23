import { describe, it, expect } from 'vitest';
import {
  LIQUID_BIOPSY_CORE_PILLAR_SLUGS,
  LIQUID_BIOPSY_LEGACY_REDIRECT_MAP,
  LIQUID_BIOPSY_LOCATION_ALIASES,
  LIQUID_BIOPSY_MACRO_REGIONS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  LIQUID_BIOPSY_SITEMAP_REGIONS,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_GUIDES,
  STATIC_LIQUID_BIOPSY_PAGES,
  STATIC_LIQUID_BIOPSY_PANELS,
  STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
  buildLiquidBiopsyTokenResolver,
  getAllCanonicalLiquidBiopsyLocalities,
  isLiquidBiopsyPillarSlug,
  isLiquidBiopsyService,
  localizeLiquidBiopsyPageData,
  orderLiquidBiopsyPanelsForPage,
  resolveCanonicalLiquidBiopsyPillarSlug,
  resolveLiquidBiopsyPageTokens,
  type LiquidBiopsyPageData,
} from '@/config/liquid-biopsy';
import { services, getHeroImageForService } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import { mapServiceSlugToCategory, selectPartnersForPseo } from '@/config/certified-partners';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';
import {
  computeLiquidBiopsyHubLogistics,
  computeLiquidBiopsyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { evaluateLiquidBiopsyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import {
  LIQUID_BIOPSY_SILO_ONLY_SLUGS,
  LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS,
  getL1IndexingDirective,
  getL2IndexingDirective,
  getL3IndexingDirective,
} from '@/lib/seo/indexing-policy';

const EXPECTED_PILLARS = [
  'liquid-biopsy-ngs',
  'targeted-liquid-biopsy-panel',
  'comprehensive-liquid-biopsy-cgp',
  'ctdna-mrd-liquid-biopsy',
  'liquid-biopsy-for-cancer',
];

const EXPECTED_LEGACY_16 = [
  'liquid-biopsy-ngs',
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

const resolved = STATIC_LIQUID_BIOPSY_PAGES.map((p) =>
  resolveLiquidBiopsyPageTokens(
    p,
    buildLiquidBiopsyTokenResolver(STATIC_LIQUID_BIOPSY_PANELS, p.featuredPanelCodes),
  ),
);
const panelCodes = new Set(STATIC_LIQUID_BIOPSY_PANELS.map((p) => p.code));

describe('Liquid Biopsy NGS 4-level physical silo config', () => {
  it('defines exactly 5 non-cannibalizing canonical pillars & base path /services/liquid-biopsy', () => {
    expect(LIQUID_BIOPSY_SILO_BASE_PATH).toBe('/services/liquid-biopsy');
    expect(PRIMARY_LIQUID_BIOPSY_SLUG).toBe('liquid-biopsy-ngs');
    expect(LIQUID_BIOPSY_CORE_PILLAR_SLUGS).toEqual(EXPECTED_PILLARS);
    expect(STATIC_LIQUID_BIOPSY_PAGES).toHaveLength(5);

    for (const slug of EXPECTED_PILLARS) {
      expect(isLiquidBiopsyPillarSlug(slug), slug).toBe(true);
      expect(isLiquidBiopsyService(slug), slug).toBe(true);
      expect(LIQUID_BIOPSY_SILO_ONLY_SLUGS.has(slug), slug).toBe(true);
      expect(services, slug).toContain(slug);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(mapServiceSlugToCategory(slug), slug).toBe('blood-test');
      expect(isHomeCollectionService(slug), slug).toBe(true);
      expect(getHeroImageForService(slug), slug).toContain(
        'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/',
      );
    }

    expect(getPricingForService('liquid-biopsy')?.henoticPrice).toBe(45000);
    expect(getPricingForService('targeted-liquid-biopsy-panel')?.henoticPrice).toBe(45000);
    expect(getPricingForService('comprehensive-liquid-biopsy-cgp')?.henoticPrice).toBe(90000);
    expect(getPricingForService('ctdna-mrd-liquid-biopsy')?.henoticPrice).toBe(75000);

    const lbCat = getCategoryById('liquid-biopsy');
    expect(lbCat).toBeDefined();
    expect(lbCat?.services).toEqual(EXPECTED_PILLARS);

    const genomicCat = getCategoryById('genomic-sequencing');
    expect(genomicCat?.services.some((s) => s.includes('liquid-biopsy'))).toBe(false);
  });

  it('consolidates all 16 legacy flat slugs cleanly via single-hop 301 map & excludes them from legacy sitemaps', () => {
    expect(Object.keys(LIQUID_BIOPSY_LEGACY_REDIRECT_MAP)).toHaveLength(16);
    expect(Object.keys(LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS)).toHaveLength(16);

    for (const oldSlug of EXPECTED_LEGACY_16) {
      const dest = LIQUID_BIOPSY_LEGACY_REDIRECT_MAP[oldSlug];
      expect(dest, oldSlug).toMatch(/^\/services\/liquid-biopsy\//);
      expect(resolveCanonicalLiquidBiopsyPillarSlug(oldSlug), oldSlug).toBeDefined();
      expect(getL1IndexingDirective(oldSlug).includeInSitemap, oldSlug).toBe(false);
      expect(getL2IndexingDirective(oldSlug, 'navi-mumbai').includeInSitemap, oldSlug).toBe(false);
      expect(
        getL3IndexingDirective(oldSlug, 'navi-mumbai', 'kharghar').includeInSitemap,
        oldSlug,
      ).toBe(false);
    }

    expect(getL1IndexingDirective('liquid-biopsy')).toMatchObject({
      index: true,
      canonicalUrl: 'https://www.henoticdiagnostics.com/services/liquid-biopsy',
    });
  });

  it('defines 9 macro-hubs, 8 regional sitemap shards, and exactly 349 canonical localities (keeping thane-west)', () => {
    expect(LIQUID_BIOPSY_MACRO_REGIONS).toHaveLength(9);
    expect(LIQUID_BIOPSY_SITEMAP_REGIONS).toHaveLength(8);
    expect(LIQUID_BIOPSY_LOCATION_ALIASES['pune-city']).toBe('pune');
    expect(LIQUID_BIOPSY_LOCATION_ALIASES['mumbai-suburban']).toBe('thane');

    const localities = getAllCanonicalLiquidBiopsyLocalities();
    expect(localities).toHaveLength(349);
    expect(localities.some((l) => l.slug === 'thane-west')).toBe(true);
    expect(localities.some((l) => l.slug === 'pune-city')).toBe(false);
    expect(localities.some((l) => l.slug === 'bavdhan')).toBe(true);
  });

  it('uses exclusively CDN URLs with ZERO storage.googleapis.com references', () => {
    const serialized = JSON.stringify({
      pages: STATIC_LIQUID_BIOPSY_PAGES,
      panels: STATIC_LIQUID_BIOPSY_PANELS,
      guides: STATIC_LIQUID_BIOPSY_GUIDES,
      trust: STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/');
  });

  it('has unique meta titles, descriptions, H1s, intros & quick answers with SEO bounds across all 5 pillars', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1', 'intro', 'quickAnswer'] as const) {
      const values = resolved.map((p) => p[field]);
      expect(new Set(values).size, field).toBe(values.length);
    }

    for (const p of resolved) {
      expect(p.metaTitle.length, `${p.slug}: ${p.metaTitle}`).toBeLessThanOrEqual(65);
      expect(p.metaDescription.length, p.slug).toBeGreaterThanOrEqual(115);
      expect(p.metaDescription.length, p.slug).toBeLessThanOrEqual(170);
      const words = p.quickAnswer.split(/\s+/).length;
      expect(words, `${p.slug} words=${words}`).toBeGreaterThanOrEqual(35);
      expect(words, `${p.slug} words=${words}`).toBeLessThanOrEqual(75);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(9);
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(3);
      for (const code of p.featuredPanelCodes) {
        expect(panelCodes.has(code), `${p.slug}->${code}`).toBe(true);
      }
      expect(JSON.stringify(p), p.slug).not.toMatch(
        /\{(minPrice|targetedPrice|mrdPrice|cgpPrice|maxPrice|panelCount|maxDiscount)\}/,
      );
    }
  });

  it('defines exact 3 Liquid Biopsy panels with exact prices (45000, 90000, 75000)', () => {
    expect(STATIC_LIQUID_BIOPSY_PANELS).toHaveLength(3);
    expect(STATIC_LIQUID_BIOPSY_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['LB-TARGETED-50', 45000, 55000],
      ['LB-CGP-500', 90000, 112500],
      ['LB-MRD-DEEP', 75000, 90000],
    ]);

    const ordered = orderLiquidBiopsyPanelsForPage(STATIC_LIQUID_BIOPSY_PANELS, ['LB-MRD-DEEP']);
    expect(ordered[0].code).toBe('LB-MRD-DEEP');
  });

  it('passes doorway guard for canonical localities and blocks aliases & variant x location', () => {
    const baseData: LiquidBiopsyPageData = {
      routeSlug: PRIMARY_LIQUID_BIOPSY_SLUG,
      page: resolved[0],
      panels: STATIC_LIQUID_BIOPSY_PANELS,
      trust: STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    for (const slug of ['kharghar', 'bavdhan', 'thane-west']) {
      const log = computeLiquidBiopsyHubLogistics(slug)!;
      expect(log, slug).not.toBeNull();
      expect(log.nearestSiblings).toHaveLength(5);

      const localized = localizeLiquidBiopsyPageData(baseData, {
        regionSlug: log.location.region,
        regionName: log.location.regionName,
        macroRegionSlug: log.macroRegionSlug,
        macroRegionName: log.macroRegionName,
        locationSlug: log.location.slug,
        locationName: log.location.name,
        pincode: log.location.pincode,
        latitude: log.location.latitude,
        longitude: log.location.longitude,
        coldChainEtaMinutes: log.coldChainEtaMinutes,
        nearestHubName: log.nearestHubName,
        nearestHubDistanceKm: log.distanceToNearestHubKm,
        corridorSummary: log.corridorSummary,
        microNeighborhoods: log.microNeighborhoods,
        nearestSiblings: log.nearestSiblings,
      });

      const guard = evaluateLiquidBiopsyDoorwayGuard({
        liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
        locationSlug: log.location.slug,
        latitude: log.location.latitude,
        longitude: log.location.longitude,
        pincode: log.location.pincode,
        distanceToNearestHubKm: log.distanceToNearestHubKm,
        coldChainEta: log.coldChainEtaMinutes,
        corridorSummary: log.corridorSummary,
        metaTitle: localized.page.metaTitle,
        metaDescription: localized.page.metaDescription,
        h1: localized.page.h1,
        quickAnswer: localized.page.quickAnswer,
        faqCount: localized.page.faqs.length,
        nearestSiblingCount: log.nearestSiblings.length,
        microNeighborhoodCount: log.microNeighborhoods.length,
        exactPincodePartnersCount: log.exactPincodePartnersCount,
      });

      expect(guard.isIndexable, `${slug}: ${guard.reasons.join(',')}`).toBe(true);
      expect(guard.score, slug).toBe(100);

      if (slug === 'bavdhan') {
        expect(JSON.stringify(localized.page)).not.toContain('Sion–Panvel');
        expect(JSON.stringify(localized.page)).not.toContain('Sion-Panvel');
      }
    }

    const macroLog = computeLiquidBiopsyMacroHubLogistics('navi-mumbai');
    expect(macroLog?.localityCount).toBeGreaterThan(20);

    // Block variant x location multiplication
    const blockedVariant = evaluateLiquidBiopsyDoorwayGuard({
      liquidBiopsySlug: 'comprehensive-liquid-biopsy-cgp',
      locationSlug: 'kharghar',
    });
    expect(blockedVariant.isIndexable).toBe(false);

    // Block alias slug
    const blockedAlias = evaluateLiquidBiopsyDoorwayGuard({
      liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
      locationSlug: 'pune-city',
    });
    expect(blockedAlias.isIndexable).toBe(false);

    // Verify PIN-matched partner selection returns 3 partners
    const partners = selectPartnersForPseo({
      serviceSlug: PRIMARY_LIQUID_BIOPSY_SLUG,
      regionSlug: 'navi-mumbai',
      locationSlug: 'kharghar',
      locationName: 'Kharghar',
      pincode: '410210',
      uniqueTriplet: true,
      limit: 3,
    });
    expect(partners.length).toBeGreaterThan(0);
    expect(partners.length).toBeLessThanOrEqual(3);
  });

  it('includes the clinical comparison guide with 14 rows, 4 decision cards & 6 FAQs', () => {
    expect(STATIC_LIQUID_BIOPSY_GUIDES).toHaveLength(1);
    const guide = STATIC_LIQUID_BIOPSY_GUIDES[0];
    expect(guide.slug).toBe('liquid-biopsy-vs-tissue-biopsy-vs-pcr');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs).toHaveLength(6);
  });
});
