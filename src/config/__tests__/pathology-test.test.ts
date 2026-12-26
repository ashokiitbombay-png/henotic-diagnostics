import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  ALL_PATHOLOGY_SERVICES,
  FEATURED_LAB_PACKAGES,
  PATHOLOGY_CORE_PILLAR_SLUGS,
  PATHOLOGY_LEGACY_REDIRECT_MAP,
  PATHOLOGY_LOCATION_ALIASES,
  PATHOLOGY_MACRO_REGIONS,
  PATHOLOGY_SILO_BASE_PATH,
  PATHOLOGY_SITEMAP_REGIONS,
  PRIMARY_PATHOLOGY_SLUG,
  STATIC_PATHOLOGY_GUIDES,
  STATIC_PATHOLOGY_PAGES,
  STATIC_PATHOLOGY_TRUST_CONTENT,
  getAllCanonicalPathologyLocalities,
  isPathologyAuthoritySlug,
  isPathologyPillarSlug,
  isPathologySiloService,
  localizePathologyPageData,
  resolveCanonicalPathologyPillarSlug,
  toAbsolutePathologyImageUrl,
} from '@/config/pathology-test';
import { services } from '@/config/services';
import { computePathologyHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluatePathologyDoorwayGuard } from '@/lib/pseo/quality-gate';
import { buildPathologyCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const EXPECTED_PILLARS = [
  'blood-test',
  'cbc-test',
  'lipid-profile',
  'thyroid-test',
  'liver-function-test',
  'kidney-function-test',
  'hba1c-test',
  'vitamin-d-b12-iron-profile',
  'urine-stool-microscopy-test',
  'hormone-tumor-marker-test',
  'fever-infection-blood-test',
];

const EXPECTED_LEGACY_24 = [
  'blood-test',
  'lab-test',
  'pathology-test',
  'home-blood-collection',
  'cbc-test',
  'lipid-profile',
  'thyroid-test',
  'thyroid-profile',
  'liver-function-test',
  'kidney-function-test',
  'hba1c-test',
  'diabetes-test',
  'vitamin-d-test',
  'vitamin-b12-test',
  'iron-profile',
  'urine-test',
  'stool-test',
  'hormone-test',
  'tumor-marker-test',
  'infection-test',
  'covid-test',
  'dengue-test',
  'malaria-test',
  'typhoid-test',
];

const EXPECTED_IMAGES = [
  'cold-chain-sample-logistics.jpg',
  'endocrinology-biomarker-analyzer.jpg',
  'hematology-microscopy-station.jpg',
  'hero-automated-biochemistry.jpg',
  'home-phlebotomy-collection.jpg',
  'molecular-infection-pcr-lab.jpg',
];

describe('Pathology & Lab Tests 4-level physical silo config', () => {
  it('defines 11 canonical non-cannibalizing clinical pillars, 24 unique tests, 4 packages, and 6 local JPGs', () => {
    expect(PATHOLOGY_SILO_BASE_PATH).toBe('/services/pathology-lab-tests');
    expect(PRIMARY_PATHOLOGY_SLUG).toBe('blood-test');
    expect(PATHOLOGY_CORE_PILLAR_SLUGS).toEqual(EXPECTED_PILLARS);
    expect(STATIC_PATHOLOGY_PAGES).toHaveLength(11);
    expect(ALL_PATHOLOGY_SERVICES).toHaveLength(24);
    expect(FEATURED_LAB_PACKAGES).toHaveLength(4);

    for (const slug of EXPECTED_PILLARS) {
      expect(isPathologyPillarSlug(slug), slug).toBe(true);
      expect(isPathologyAuthoritySlug(slug), slug).toBe(true);
      expect(isPathologySiloService(slug), slug).toBe(true);
      expect(services).toContain(slug);
    }
    expect(services).toContain('pathology-lab-tests');
    expect(isPathologyPillarSlug('mri-scan')).toBe(false);
    expect(isPathologyPillarSlug('thyroid-profile')).toBe(false);

    for (const img of EXPECTED_IMAGES) {
      const full = path.join(process.cwd(), 'public', 'images', 'pathology', img);
      expect(fs.existsSync(full), img).toBe(true);
    }
  });

  it('maps all 24 legacy flat slugs in 1 hop to canonical pillar URLs with zero cannibalization', () => {
    expect(Object.keys(PATHOLOGY_LEGACY_REDIRECT_MAP).sort()).toEqual(
      [...EXPECTED_LEGACY_24].sort(),
    );
    expect(PATHOLOGY_LEGACY_REDIRECT_MAP).not.toHaveProperty('pathology-lab-tests');
    for (const [legacy, dest] of Object.entries(PATHOLOGY_LEGACY_REDIRECT_MAP)) {
      expect(dest, legacy).toMatch(/^\/services\/pathology-lab-tests\/[a-z0-9-]+$/);
      const pillar = dest.replace('/services/pathology-lab-tests/', '');
      expect(EXPECTED_PILLARS, `${legacy}->${dest}`).toContain(pillar);
      expect(resolveCanonicalPathologyPillarSlug(legacy), legacy).toBe(pillar);
    }
    for (const svc of ALL_PATHOLOGY_SERVICES) {
      expect(svc.href, svc.slug).toBe(`/services/pathology-lab-tests/${svc.pillarSlug}`);
    }
  });

  it('has unique titles/descriptions/H1s, valid lengths, primary keywords, and zero GCS/av-scan leakage', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
      const vals = STATIC_PATHOLOGY_PAGES.map((p) => p[field]);
      expect(new Set(vals).size, field).toBe(vals.length);
    }

    for (const p of STATIC_PATHOLOGY_PAGES) {
      expect(p.metaTitle.length, `${p.slug} title: ${p.metaTitle}`).toBeLessThanOrEqual(65);
      expect(p.metaDescription.length, `${p.slug} desc`).toBeGreaterThanOrEqual(110);
      expect(p.metaDescription.length, `${p.slug} desc`).toBeLessThanOrEqual(175);
      expect(p.h1.toLowerCase(), p.slug).toContain(p.keyword.toLowerCase());
      expect(p.quickAnswer.toLowerCase(), p.slug).toContain(p.keyword.toLowerCase());
      const words = p.quickAnswer.split(/\s+/).length;
      expect(words, p.slug).toBeGreaterThanOrEqual(30);
      expect(words, p.slug).toBeLessThanOrEqual(80);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(6);
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(3);
      for (const rel of p.relatedSlugs) {
        expect(EXPECTED_PILLARS, `${p.slug}->${rel}`).toContain(rel);
        expect(rel).not.toBe(p.slug);
      }
      expect(
        p.primaryImage.url.startsWith('/images/pathology/') ||
          p.primaryImage.url.startsWith('https://cdn.henoticdiagnostics.com/'),
        p.slug,
      ).toBe(true);
      expect(toAbsolutePathologyImageUrl(p.primaryImage.url), p.slug).toMatch(
        /^https:\/\/(www\.|cdn\.)henoticdiagnostics\.com\//,
      );
    }

    expect(STATIC_PATHOLOGY_GUIDES).toHaveLength(1);
    expect(STATIC_PATHOLOGY_GUIDES[0].comparisonRows).toHaveLength(14);
    expect(STATIC_PATHOLOGY_GUIDES[0].decisionCards).toHaveLength(4);
    expect(STATIC_PATHOLOGY_GUIDES[0].faqs.length).toBeGreaterThanOrEqual(6);

    const serialized = JSON.stringify({
      pages: STATIC_PATHOLOGY_PAGES,
      services: ALL_PATHOLOGY_SERVICES,
      packages: FEATURED_LAB_PACKAGES,
      trust: STATIC_PATHOLOGY_TRUST_CONTENT,
      guides: STATIC_PATHOLOGY_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized.toLowerCase()).not.toContain('av scan');
  });

  it('covers 9 macro-hubs, 8 shards, 349 canonical localities, zero Pune Sion–Panvel leakage, and blocks variant×locality', () => {
    expect(PATHOLOGY_MACRO_REGIONS).toHaveLength(9);
    expect(PATHOLOGY_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(PATHOLOGY_LOCATION_ALIASES)).toEqual(
      expect.arrayContaining([
        'pune-city',
        'central-suburbs',
        'western-suburbs',
        'eastern-suburbs',
        'mumbai-suburban',
      ]),
    );
    expect(getAllCanonicalPathologyLocalities()).toHaveLength(349);

    const bavdhan = computePathologyHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);

    const kharghar = computePathologyHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.location.pincode).toBe('410210');

    const localized = localizePathologyPageData(
      {
        routeSlug: PRIMARY_PATHOLOGY_SLUG,
        page: STATIC_PATHOLOGY_PAGES[0],
        packages: FEATURED_LAB_PACKAGES,
        services: ALL_PATHOLOGY_SERVICES,
        trust: STATIC_PATHOLOGY_TRUST_CONTENT,
        source: { page: 'static', packages: 'static', trust: 'static' },
      },
      {
        regionSlug: 'navi-mumbai',
        regionName: 'Navi Mumbai',
        macroRegionSlug: 'navi-mumbai',
        macroRegionName: 'Navi Mumbai',
        locationSlug: 'kharghar',
        locationName: 'Kharghar',
        pincode: '410210',
        latitude: kharghar!.location.latitude,
        longitude: kharghar!.location.longitude,
        coldChainEta: kharghar!.coldChainEtaMinutes,
        nearestPartnerHub: kharghar!.nearestHubName,
        distanceToNearestHubKm: kharghar!.distanceToNearestHubKm,
        corridorSummary: kharghar!.corridorSummary,
        microNeighborhoods: kharghar!.microNeighborhoods,
        nearestSiblings: kharghar!.nearestSiblings,
      },
    );

    const allowed = evaluatePathologyDoorwayGuard({
      pathologySlug: PRIMARY_PATHOLOGY_SLUG,
      locationSlug: 'kharghar',
      latitude: kharghar!.location.latitude,
      longitude: kharghar!.location.longitude,
      pincode: '410210',
      distanceToNearestHubKm: kharghar!.distanceToNearestHubKm,
      coldChainEta: kharghar!.coldChainEtaMinutes,
      corridorSummary: kharghar!.corridorSummary,
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: kharghar!.nearestSiblings.length,
      microNeighborhoodCount: kharghar!.microNeighborhoods.length,
      exactPincodePartnersCount: kharghar!.exactPincodePartnersCount,
    });
    expect(allowed.isIndexable).toBe(true);
    expect(allowed.score).toBe(100);

    const blockedVariant = evaluatePathologyDoorwayGuard({
      pathologySlug: 'invalid-variant-alias',
      locationSlug: 'kharghar',
      latitude: kharghar!.location.latitude,
      longitude: kharghar!.location.longitude,
      pincode: '410210',
      distanceToNearestHubKm: kharghar!.distanceToNearestHubKm,
      coldChainEta: kharghar!.coldChainEtaMinutes,
      corridorSummary: kharghar!.corridorSummary,
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: kharghar!.nearestSiblings.length,
    });
    expect(blockedVariant.isIndexable).toBe(false);

    const blockedAlias = evaluatePathologyDoorwayGuard({
      pathologySlug: PRIMARY_PATHOLOGY_SLUG,
      locationSlug: 'pune-city',
    });
    expect(blockedAlias.isIndexable).toBe(false);

    const catalog = buildPathologyCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    expect(JSON.stringify(catalog)).not.toContain('storage.googleapis.com');
  });
});
