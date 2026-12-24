import { describe, expect, it } from 'vitest';
import {
  ALL_BREAST_SERVICES,
  BREAST_CARE_PACKAGES,
  BREAST_CORE_PILLAR_SLUGS,
  BREAST_LEGACY_REDIRECT_MAP,
  BREAST_LOCATION_ALIASES,
  BREAST_MACRO_REGIONS,
  BREAST_SILO_BASE_PATH,
  BREAST_SITEMAP_REGIONS,
  PRIMARY_BREAST_SLUG,
  STATIC_BREAST_GUIDES,
  STATIC_BREAST_PAGES,
  STATIC_BREAST_TRUST_CONTENT,
  getAllCanonicalBreastLocalities,
  localizeBreastPageData,
  toAbsoluteBreastImageUrl,
  type BreastPageData,
} from '@/config/breast-imaging';
import { getCategoryById } from '@/config/categories';
import { evaluateBreastDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeBreastHubLogistics } from '@/lib/pseo/haversine-hub';
import { buildBreastCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

describe('Breast Imaging & 3D Mammography 4-level physical silo', () => {
  it('defines 5 non-cannibalizing clinical pillars and 9 legacy 301 redirects (hub excluded)', () => {
    expect(BREAST_CORE_PILLAR_SLUGS).toEqual([
      'mammography',
      '3d-mammography',
      'sonomammography',
      'breast-cancer-screening',
      'breast-diagnostics',
    ]);
    expect(Object.keys(BREAST_LEGACY_REDIRECT_MAP)).toHaveLength(9);
    expect('breast-imaging' in BREAST_LEGACY_REDIRECT_MAP).toBe(false);
    expect(ALL_BREAST_SERVICES).toHaveLength(10);
    expect(BREAST_CARE_PACKAGES).toHaveLength(4);
    expect(BREAST_MACRO_REGIONS).toHaveLength(9);
    expect(BREAST_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(BREAST_LOCATION_ALIASES)).toHaveLength(5);

    const cat = getCategoryById('breast-imaging');
    expect(cat?.services).toHaveLength(5);
    expect(cat?.services).toEqual(BREAST_CORE_PILLAR_SLUGS);
  });

  it('enforces SEO metadata length, quickAnswer word count, sections, FAQs, and strictly in-center mode', () => {
    for (const page of STATIC_BREAST_PAGES) {
      expect(page.collectionMode, page.slug).toBe('center');
      expect(page.metaTitle.length, page.slug).toBeLessThanOrEqual(65);
      expect(page.metaDescription.length, page.slug).toBeGreaterThanOrEqual(110);
      expect(page.metaDescription.length, page.slug).toBeLessThanOrEqual(175);
      const words = page.quickAnswer.trim().split(/\s+/).length;
      expect(words, `${page.slug} quickAnswer`).toBeGreaterThanOrEqual(30);
      expect(words, `${page.slug} quickAnswer`).toBeLessThanOrEqual(80);
      expect(page.sections.length, page.slug).toBeGreaterThanOrEqual(3);
      expect(page.faqs.length, page.slug).toBeGreaterThanOrEqual(6);
      expect(page.primaryImage.url, page.slug).toMatch(/^\/images\/breast\/.+\.jpg$/);
    }
  });

  it('has zero legacy GCS bucket URLs and zero AV Scan mentions in config and trust data', () => {
    const serialized = JSON.stringify({
      pages: STATIC_BREAST_PAGES,
      services: ALL_BREAST_SERVICES,
      packages: BREAST_CARE_PACKAGES,
      guides: STATIC_BREAST_GUIDES,
      trust: STATIC_BREAST_TRUST_CONTENT,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized.toLowerCase()).not.toContain('av scan');
  });

  it('localizes 349 Maharashtra localities cleanly with zero Pune Sion-Panvel leakage and doorway guard passing', () => {
    const localities = getAllCanonicalBreastLocalities();
    expect(localities.length).toBe(349);

    const basePage = STATIC_BREAST_PAGES.find((p) => p.slug === PRIMARY_BREAST_SLUG)!;
    const baseData: BreastPageData = {
      routeSlug: PRIMARY_BREAST_SLUG,
      page: basePage,
      packages: BREAST_CARE_PACKAGES,
      services: ALL_BREAST_SERVICES,
      trust: STATIC_BREAST_TRUST_CONTENT,
      source: { page: 'static', packages: 'static', trust: 'static' },
    };

    const bavdhan = computeBreastHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.corridorSummary).not.toContain('Sion');
    expect(bavdhan!.corridorSummary).not.toContain('Panvel');

    const localized = localizeBreastPageData(baseData, {
      regionSlug: bavdhan!.location.region,
      regionName: bavdhan!.location.regionName,
      macroRegionSlug: bavdhan!.macroRegionSlug,
      macroRegionName: bavdhan!.macroRegionName,
      locationSlug: bavdhan!.location.slug,
      locationName: bavdhan!.location.name,
      pincode: bavdhan!.location.pincode,
      latitude: bavdhan!.location.latitude,
      longitude: bavdhan!.location.longitude,
      coldChainEta: bavdhan!.coldChainEtaMinutes,
      nearestPartnerHub: bavdhan!.nearestHubName,
      distanceToNearestHubKm: bavdhan!.distanceToNearestHubKm,
      corridorSummary: bavdhan!.corridorSummary,
      microNeighborhoods: bavdhan!.microNeighborhoods,
      nearestSiblings: bavdhan!.nearestSiblings,
    });

    const guard = evaluateBreastDoorwayGuard({
      breastSlug: PRIMARY_BREAST_SLUG,
      locationSlug: 'bavdhan',
      latitude: bavdhan!.location.latitude,
      longitude: bavdhan!.location.longitude,
      pincode: bavdhan!.location.pincode,
      distanceToNearestHubKm: bavdhan!.distanceToNearestHubKm,
      coldChainEta: bavdhan!.coldChainEtaMinutes,
      corridorSummary: bavdhan!.corridorSummary,
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: bavdhan!.nearestSiblings.length,
      microNeighborhoodCount: bavdhan!.microNeighborhoods.length,
      exactPincodePartnersCount: bavdhan!.exactPincodePartnersCount,
    });
    expect(guard.isIndexable).toBe(true);
    expect(localized.page.collectionMode).toBe('center');

    // Variant x locality MUST be blocked by doorway guard
    const variantGuard = evaluateBreastDoorwayGuard({
      breastSlug: '3d-mammography',
      locationSlug: 'kharghar',
    });
    expect(variantGuard.isIndexable).toBe(false);
  });

  it('produces valid 14-row comparison guide, absolute URLs, and DataCatalog JSON-LD', () => {
    const guide = STATIC_BREAST_GUIDES[0];
    expect(guide.slug).toBe('2d-digital-mammography-vs-3d-dbt-vs-sonomammography');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs).toHaveLength(6);

    expect(toAbsoluteBreastImageUrl('/images/breast/hero-3d-mammography-suite.jpg')).toBe(
      'https://www.henoticdiagnostics.com/images/breast/hero-3d-mammography-suite.jpg',
    );

    const catalog = buildBreastCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    expect(catalog['@id']).toBe('https://www.henoticdiagnostics.com/api/schema/breast-imaging-catalog');
    expect(catalog.url).toBe(`https://www.henoticdiagnostics.com${BREAST_SILO_BASE_PATH}`);
  });
});
