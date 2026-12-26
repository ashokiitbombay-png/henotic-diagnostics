import { describe, it, expect } from 'vitest';
import {
  ALL_PREGNANCY_SERVICES,
  FEATURED_OBSTETRIC_PACKAGES,
  PREGNANCY_CORE_PILLAR_SLUGS,
  PREGNANCY_LEGACY_REDIRECT_MAP,
  PREGNANCY_LOCATION_ALIASES,
  PREGNANCY_MACRO_REGIONS,
  PREGNANCY_SILO_BASE_PATH,
  PREGNANCY_SITEMAP_REGIONS,
  PRIMARY_PREGNANCY_SLUG,
  STATIC_PREGNANCY_GUIDES,
  STATIC_PREGNANCY_PAGES,
  STATIC_PREGNANCY_TRUST_CONTENT,
  getAllCanonicalPregnancyLocalities,
  isPregnancyAuthoritySlug,
  isPregnancyPillarSlug,
  isPregnancySiloService,
  localizePregnancyPageData,
  resolveCanonicalPregnancyPillarSlug,
  toAbsolutePregnancyImageUrl,
} from '@/config/pregnancy-scan';
import { services } from '@/config/services';
import { computePregnancyHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluatePregnancyDoorwayGuard } from '@/lib/pseo/quality-gate';
import { buildPregnancyCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const EXPECTED_PILLARS = [
  'pregnancy-sonography',
  'early-pregnancy-dating-viability-scan',
  'nt-scan',
  'anomaly-level-2-scan',
  'fetal-growth-wellbeing-scan',
  'cervical-length-scan',
  'fetal-doppler-study',
  'fetal-echocardiography',
  'biophysical-profile-bpp-scan',
  'high-risk-twin-fetal-medicine-scan',
];

const EXPECTED_LEGACY_31 = [
  'pregnancy-sonography',
  'obstetric-ultrasound',
  'early-pregnancy-scan',
  'pregnancy-dating-scan',
  'dating-scan',
  'viability-scan',
  'first-trimester-scan',
  'second-trimester-scan',
  'third-trimester-scan',
  'nt-scan',
  'anomaly-scan',
  'target-scan',
  'targeted-anomaly-scan',
  'level-2-scan',
  'growth-scan',
  'fetal-growth-scan',
  'fetal-wellbeing-scan',
  'fetal-weight-estimation',
  'cervical-length-scan',
  'fetal-doppler',
  'fetal-doppler-study',
  'fetal-echocardiography',
  'fetal-echo',
  'fetal-bpp',
  'biophysical-profile',
  'bpp-scan',
  'high-risk-pregnancy-scan',
  'multiple-pregnancy-scan',
  'twin-pregnancy-scan',
  'antenatal-scan',
  'fetal-medicine-scan',
];

describe('Pregnancy & Fetal Medicine 4-level physical silo config', () => {
  it('defines 10 canonical non-cannibalizing clinical pillars, 30 unique scans, and 4 packages', () => {
    expect(PREGNANCY_SILO_BASE_PATH).toBe('/services/pregnancy-fetal-medicine');
    expect(PRIMARY_PREGNANCY_SLUG).toBe('pregnancy-sonography');
    expect(PREGNANCY_CORE_PILLAR_SLUGS).toEqual(EXPECTED_PILLARS);
    expect(STATIC_PREGNANCY_PAGES).toHaveLength(10);
    expect(ALL_PREGNANCY_SERVICES).toHaveLength(30);
    expect(FEATURED_OBSTETRIC_PACKAGES).toHaveLength(4);

    for (const slug of EXPECTED_PILLARS) {
      expect(isPregnancyPillarSlug(slug), slug).toBe(true);
      expect(isPregnancyAuthoritySlug(slug), slug).toBe(true);
      expect(isPregnancySiloService(slug), slug).toBe(true);
      expect(services).toContain(slug);
    }
    expect(services).toContain('pregnancy-fetal-medicine');
    expect(isPregnancyPillarSlug('mri-scan')).toBe(false);
    expect(isPregnancyPillarSlug('anomaly-scan')).toBe(false);
  });

  it('maps all 31 legacy flat slugs in 1 hop to canonical pillar URLs', () => {
    expect(Object.keys(PREGNANCY_LEGACY_REDIRECT_MAP).sort()).toEqual(
      [...EXPECTED_LEGACY_31].sort(),
    );
    for (const [legacy, dest] of Object.entries(PREGNANCY_LEGACY_REDIRECT_MAP)) {
      expect(dest, legacy).toMatch(/^\/services\/pregnancy-fetal-medicine\/[a-z0-9-]+$/);
      const pillar = dest.replace('/services/pregnancy-fetal-medicine/', '');
      expect(EXPECTED_PILLARS, `${legacy}→${dest}`).toContain(pillar);
      expect(resolveCanonicalPregnancyPillarSlug(legacy), legacy).toBe(pillar);
    }
  });

  it('has unique titles/descriptions/H1s, valid lengths, primary keywords, PCPNDT compliance, and zero GCS/av-scan leakage', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
      const vals = STATIC_PREGNANCY_PAGES.map((p) => p[field]);
      expect(new Set(vals).size, field).toBe(vals.length);
    }

    for (const p of STATIC_PREGNANCY_PAGES) {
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
      expect(
        p.primaryImage.url.startsWith('/images/pregnancy/') ||
          p.primaryImage.url.startsWith('https://cdn.henoticdiagnostics.com/'),
        p.slug,
      ).toBe(true);
      expect(toAbsolutePregnancyImageUrl(p.primaryImage.url), p.slug).toMatch(
        /^https:\/\/(www\.|cdn\.)henoticdiagnostics\.com\//,
      );
    }

    const serialized = JSON.stringify({
      pages: STATIC_PREGNANCY_PAGES,
      services: ALL_PREGNANCY_SERVICES,
      packages: FEATURED_OBSTETRIC_PACKAGES,
      trust: STATIC_PREGNANCY_TRUST_CONTENT,
      guides: STATIC_PREGNANCY_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized.toLowerCase()).not.toContain('av scan');
    expect(serialized).toMatch(/PCPNDT/i);
    expect(serialized).toMatch(/Form F/i);
  });

  it('covers 9 macro-hubs, 8 sitemap shards, 349 canonical localities, zero Pune Sion–Panvel leakage, and blocks variant×locality', () => {
    expect(PREGNANCY_MACRO_REGIONS).toHaveLength(9);
    expect(PREGNANCY_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(PREGNANCY_LOCATION_ALIASES)).toEqual(
      expect.arrayContaining([
        'pune-city',
        'central-suburbs',
        'western-suburbs',
        'eastern-suburbs',
        'mumbai-suburban',
      ]),
    );
    expect(getAllCanonicalPregnancyLocalities()).toHaveLength(349);

    const bavdhan = computePregnancyHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);

    const kharghar = computePregnancyHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.location.pincode).toBe('410210');

    const localized = localizePregnancyPageData(
      {
        routeSlug: PRIMARY_PREGNANCY_SLUG,
        page: STATIC_PREGNANCY_PAGES[0],
        packages: FEATURED_OBSTETRIC_PACKAGES,
        services: ALL_PREGNANCY_SERVICES,
        trust: STATIC_PREGNANCY_TRUST_CONTENT,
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

    const pass = evaluatePregnancyDoorwayGuard({
      pregnancySlug: PRIMARY_PREGNANCY_SLUG,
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

    const blocked = evaluatePregnancyDoorwayGuard({
      pregnancySlug: 'invalid-variant-alias',
      locationSlug: 'kharghar',
      latitude: kharghar!.location.latitude,
      longitude: kharghar!.location.longitude,
      pincode: '410210',
    });
    expect(blocked.isIndexable).toBe(false);
    expect(
      blocked.reasons.some((r) => r.includes('variant-location-multiplication-blocked')),
    ).toBe(true);
  });

  it('includes the 14-row comparison guide and machine-readable JSON-LD DataCatalog', () => {
    expect(STATIC_PREGNANCY_GUIDES).toHaveLength(1);
    const guide = STATIC_PREGNANCY_GUIDES[0];
    expect(guide.slug).toBe('nt-scan-vs-level-2-anomaly-scan-vs-growth-doppler-bpp');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs.length).toBeGreaterThanOrEqual(6);

    const catalog = buildPregnancyCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    const serializedCatalog = JSON.stringify(catalog);
    expect(serializedCatalog).not.toContain('storage.googleapis.com');
    expect(serializedCatalog.toLowerCase()).not.toContain('av scan');
  });
});
