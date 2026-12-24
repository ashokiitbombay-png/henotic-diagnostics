import { describe, it, expect } from 'vitest';
import {
  ALL_SONOGRAPHY_SERVICES,
  FEATURED_SONOGRAPHY_PACKAGES,
  PRIMARY_ULTRASOUND_SLUG,
  STATIC_ULTRASOUND_GUIDES,
  STATIC_ULTRASOUND_PAGES,
  STATIC_ULTRASOUND_TRUST_CONTENT,
  ULTRASOUND_CORE_PILLAR_SLUGS,
  ULTRASOUND_LEGACY_REDIRECT_MAP,
  ULTRASOUND_LOCATION_ALIASES,
  ULTRASOUND_MACRO_REGIONS,
  ULTRASOUND_SILO_BASE_PATH,
  ULTRASOUND_SITEMAP_REGIONS,
  getAllCanonicalUltrasoundLocalities,
  isUltrasoundAuthoritySlug,
  isUltrasoundPillarSlug,
  isUltrasoundSiloService,
  localizeUltrasoundPageData,
  resolveCanonicalUltrasoundPillarSlug,
} from '@/config/ultrasound-scan';
import { services } from '@/config/services';
import { computeUltrasoundHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateUltrasoundDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { buildUltrasoundCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const EXPECTED_PILLARS = [
  'ultrasound-scan',
  'whole-abdomen-ultrasound',
  'pelvic-ultrasound',
  'kub-kidney-prostate-ultrasound',
  'scrotal-groin-hernia-ultrasound',
  'thyroid-neck-parotid-ultrasound',
  'breast-axilla-ultrasound',
  'msk-soft-tissue-vascular-ultrasound',
  'ultrasound-guided-fnac-biopsy',
];

const EXPECTED_LEGACY_34 = [
  'ultrasound', 'sonography', 'usg-scan',
  'abdominal-ultrasound', 'pelvic-ultrasound', 'abdomen-pelvis-ultrasound',
  'whole-abdomen-ultrasound', 'whole-abdomen-sonography', 'upper-abdomen-sonography', 'lower-abdomen-sonography',
  'kidney-ultrasound', 'kub-ultrasound', 'prostate-ultrasound',
  'scrotal-ultrasound', 'testicular-ultrasound', 'groin-ultrasound', 'inguinal-ultrasound',
  'thyroid-ultrasound', 'breast-ultrasound', 'neck-ultrasound', 'neck-sonography',
  'parotid-ultrasound', 'salivary-gland-ultrasound', 'axilla-ultrasound',
  'soft-tissue-ultrasound', 'musculoskeletal-ultrasound', 'vascular-ultrasound',
  'small-parts-ultrasound', 'transvaginal-ultrasound', 'transrectal-ultrasound',
  'guided-ultrasound', 'guided-fnac', 'guided-biopsy', 'ultrasound-guided-procedure',
];

describe('Ultrasound & Sonography 4-level physical silo config', () => {
  it('defines 9 canonical non-cannibalizing clinical pillars and 34 unique scans', () => {
    expect(ULTRASOUND_SILO_BASE_PATH).toBe('/services/ultrasound-sonography');
    expect(PRIMARY_ULTRASOUND_SLUG).toBe('ultrasound-scan');
    expect(ULTRASOUND_CORE_PILLAR_SLUGS).toEqual(EXPECTED_PILLARS);
    expect(STATIC_ULTRASOUND_PAGES).toHaveLength(9);
    expect(ALL_SONOGRAPHY_SERVICES).toHaveLength(34);
    expect(FEATURED_SONOGRAPHY_PACKAGES).toHaveLength(4);

    for (const slug of EXPECTED_PILLARS) {
      expect(isUltrasoundPillarSlug(slug), slug).toBe(true);
      expect(isUltrasoundAuthoritySlug(slug), slug).toBe(true);
      expect(isUltrasoundSiloService(slug), slug).toBe(true);
      expect(services).toContain(slug);
    }
    expect(services).toContain('ultrasound-sonography');
    expect(isUltrasoundPillarSlug('mri-scan')).toBe(false);
    expect(isUltrasoundPillarSlug('thyroid-ultrasound')).toBe(false);
  });

  it('maps all 34 legacy flat slugs in 1 hop to canonical pillar URLs', () => {
    expect(Object.keys(ULTRASOUND_LEGACY_REDIRECT_MAP).sort()).toEqual(
      [...EXPECTED_LEGACY_34].sort(),
    );
    for (const [legacy, dest] of Object.entries(ULTRASOUND_LEGACY_REDIRECT_MAP)) {
      expect(dest, legacy).toMatch(/^\/services\/ultrasound-sonography\/[a-z-]+$/);
      const pillar = dest.replace('/services/ultrasound-sonography/', '');
      expect(EXPECTED_PILLARS, `${legacy}→${dest}`).toContain(pillar);
      expect(resolveCanonicalUltrasoundPillarSlug(legacy), legacy).toBe(pillar);
    }
  });

  it('has unique titles/descriptions/H1s, valid lengths, primary keywords, CDN images, and zero GCS/av-scan leakage', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
      const vals = STATIC_ULTRASOUND_PAGES.map((p) => p[field]);
      expect(new Set(vals).size, field).toBe(vals.length);
    }

    for (const p of STATIC_ULTRASOUND_PAGES) {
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
        expect(EXPECTED_PILLARS, `${p.slug}→${rel}`).toContain(rel);
        expect(rel).not.toBe(p.slug);
      }
      expect(p.primaryImage.url, p.slug).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
      expect(p.primaryImage.url, p.slug).not.toContain('storage.googleapis.com');
    }

    const serialized = JSON.stringify({
      pages: STATIC_ULTRASOUND_PAGES,
      services: ALL_SONOGRAPHY_SERVICES,
      packages: FEATURED_SONOGRAPHY_PACKAGES,
      trust: STATIC_ULTRASOUND_TRUST_CONTENT,
      guides: STATIC_ULTRASOUND_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized.toLowerCase()).not.toContain('av scan');
  });

  it('covers 9 macro-hubs, 8 sitemap shards, 349 canonical localities, zero Pune Sion–Panvel leakage, and blocks variant×locality', () => {
    expect(ULTRASOUND_MACRO_REGIONS).toHaveLength(9);
    expect(ULTRASOUND_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(ULTRASOUND_LOCATION_ALIASES)).toEqual(
      expect.arrayContaining(['pune-city', 'central-suburbs', 'western-suburbs', 'eastern-suburbs', 'mumbai-suburban']),
    );
    expect(getAllCanonicalUltrasoundLocalities()).toHaveLength(349);

    const bavdhan = computeUltrasoundHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);

    const kharghar = computeUltrasoundHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.location.pincode).toBe('410210');

    const localized = localizeUltrasoundPageData(
      {
        routeSlug: PRIMARY_ULTRASOUND_SLUG,
        page: STATIC_ULTRASOUND_PAGES[0],
        packages: FEATURED_SONOGRAPHY_PACKAGES,
        services: ALL_SONOGRAPHY_SERVICES,
        trust: STATIC_ULTRASOUND_TRUST_CONTENT,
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

    const pass = evaluateUltrasoundDoorwayGuard({
      ultrasoundSlug: PRIMARY_ULTRASOUND_SLUG,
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
    expect(pass.isIndexable).toBe(true);
    expect(pass.score).toBe(100);

    const blocked = evaluateUltrasoundDoorwayGuard({
      ultrasoundSlug: 'thyroid-neck-parotid-ultrasound',
      locationSlug: 'kharghar',
      latitude: kharghar!.location.latitude,
      longitude: kharghar!.location.longitude,
      pincode: '410210',
    });
    expect(blocked.isIndexable).toBe(false);
    expect(blocked.reasons.some((r) => r.includes('variant-location-multiplication-blocked'))).toBe(true);
  });

  it('includes the 14-row comparison guide and machine-readable JSON-LD DataCatalog', () => {
    expect(STATIC_ULTRASOUND_GUIDES).toHaveLength(1);
    const guide = STATIC_ULTRASOUND_GUIDES[0];
    expect(guide.slug).toBe('ultrasound-vs-sonography-vs-doppler-vs-ct-mri');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs.length).toBeGreaterThanOrEqual(6);

    const catalog = buildUltrasoundCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    expect(JSON.stringify(catalog)).not.toContain('storage.googleapis.com');
  });
});
