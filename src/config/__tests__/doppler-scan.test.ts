import { describe, it, expect } from 'vitest';
import {
  ALL_DOPPLER_SERVICES,
  DOPPLER_CORE_PILLAR_SLUGS,
  DOPPLER_LEGACY_REDIRECT_MAP,
  DOPPLER_LOCATION_ALIASES,
  DOPPLER_MACRO_REGIONS,
  DOPPLER_SILO_BASE_PATH,
  DOPPLER_SITEMAP_REGIONS,
  FEATURED_DOPPLER_PACKAGES,
  PRIMARY_DOPPLER_SLUG,
  STATIC_DOPPLER_GUIDES,
  STATIC_DOPPLER_PAGES,
  STATIC_DOPPLER_TRUST_CONTENT,
  getAllCanonicalDopplerLocalities,
  isDopplerAuthoritySlug,
  isDopplerPillarSlug,
  isDopplerSiloService,
  localizeDopplerPageData,
  resolveCanonicalDopplerPillarSlug,
  toAbsoluteDopplerImageUrl,
} from '@/config/doppler-scan';
import { services } from '@/config/services';
import { computeDopplerHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateDopplerDoorwayGuard } from '@/lib/pseo/quality-gate';
import { buildDopplerCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const EXPECTED_PILLARS = [
  'color-doppler',
  'carotid-doppler',
  'renal-doppler',
  'arterial-peripheral-doppler',
  'lower-limb-doppler',
  'upper-limb-doppler',
  'deep-vein-thrombosis-scan',
  'venous-doppler-insufficiency',
  'pregnancy-obstetric-doppler',
];

const EXPECTED_LEGACY_21 = [
  'color-doppler',
  'doppler-scan',
  'vascular-doppler',
  'vascular-color-doppler',
  'carotid-doppler',
  'carotid-artery-doppler',
  'renal-doppler',
  'arterial-doppler',
  'peripheral-arterial-doppler',
  'lower-limb-doppler',
  'upper-limb-doppler',
  'deep-vein-thrombosis-scan',
  'dvt-doppler',
  'venous-doppler',
  'venous-insufficiency-scan',
  'pregnancy-doppler',
  'obstetric-doppler',
  'uterine-artery-doppler',
  'uterine-doppler',
  'umbilical-artery-doppler',
  'middle-cerebral-artery-doppler',
];

describe('Doppler Studies 4-level physical silo config', () => {
  it('defines 9 canonical non-cannibalizing clinical pillars, 21 unique scans, and 4 packages', () => {
    expect(DOPPLER_SILO_BASE_PATH).toBe('/services/doppler-studies');
    expect(PRIMARY_DOPPLER_SLUG).toBe('color-doppler');
    expect(DOPPLER_CORE_PILLAR_SLUGS).toEqual(EXPECTED_PILLARS);
    expect(STATIC_DOPPLER_PAGES).toHaveLength(9);
    expect(ALL_DOPPLER_SERVICES).toHaveLength(21);
    expect(FEATURED_DOPPLER_PACKAGES).toHaveLength(4);

    for (const slug of EXPECTED_PILLARS) {
      expect(isDopplerPillarSlug(slug), slug).toBe(true);
      expect(isDopplerAuthoritySlug(slug), slug).toBe(true);
      expect(isDopplerSiloService(slug), slug).toBe(true);
      expect(services).toContain(slug);
    }
    expect(services).toContain('doppler-studies');
    expect(isDopplerPillarSlug('mri-scan')).toBe(false);
    expect(isDopplerPillarSlug('dvt-doppler')).toBe(false);
  });

  it('maps all 21 legacy flat slugs in 1 hop to canonical pillar URLs', () => {
    expect(Object.keys(DOPPLER_LEGACY_REDIRECT_MAP).sort()).toEqual(
      [...EXPECTED_LEGACY_21].sort(),
    );
    for (const [legacy, dest] of Object.entries(DOPPLER_LEGACY_REDIRECT_MAP)) {
      expect(dest, legacy).toMatch(/^\/services\/doppler-studies\/[a-z0-9-]+$/);
      const pillar = dest.replace('/services/doppler-studies/', '');
      expect(EXPECTED_PILLARS, `${legacy}→${dest}`).toContain(pillar);
      expect(resolveCanonicalDopplerPillarSlug(legacy), legacy).toBe(pillar);
    }
  });

  it('has unique titles/descriptions/H1s, valid lengths, primary keywords, PCPNDT compliance, and zero GCS/av-scan leakage', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
      const vals = STATIC_DOPPLER_PAGES.map((p) => p[field]);
      expect(new Set(vals).size, field).toBe(vals.length);
    }

    for (const p of STATIC_DOPPLER_PAGES) {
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
        p.primaryImage.url.startsWith('/images/doppler/') ||
          p.primaryImage.url.startsWith('https://cdn.henoticdiagnostics.com/'),
        p.slug,
      ).toBe(true);
      expect(toAbsoluteDopplerImageUrl(p.primaryImage.url), p.slug).toMatch(
        /^https:\/\/(www\.|cdn\.)henoticdiagnostics\.com\//,
      );
    }

    const serialized = JSON.stringify({
      pages: STATIC_DOPPLER_PAGES,
      services: ALL_DOPPLER_SERVICES,
      packages: FEATURED_DOPPLER_PACKAGES,
      trust: STATIC_DOPPLER_TRUST_CONTENT,
      guides: STATIC_DOPPLER_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized.toLowerCase()).not.toContain('av scan');
    expect(serialized).toMatch(/PCPNDT/i);
    expect(serialized).toMatch(/Form F/i);
  });

  it('covers 9 macro-hubs, 8 sitemap shards, 349 canonical localities, zero Pune Sion–Panvel leakage, and blocks variant×locality', () => {
    expect(DOPPLER_MACRO_REGIONS).toHaveLength(9);
    expect(DOPPLER_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(DOPPLER_LOCATION_ALIASES)).toEqual(
      expect.arrayContaining([
        'pune-city',
        'central-suburbs',
        'western-suburbs',
        'eastern-suburbs',
        'mumbai-suburban',
      ]),
    );
    expect(getAllCanonicalDopplerLocalities()).toHaveLength(349);

    const bavdhan = computeDopplerHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);

    const kharghar = computeDopplerHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.location.pincode).toBe('410210');

    const localized = localizeDopplerPageData(
      {
        routeSlug: PRIMARY_DOPPLER_SLUG,
        page: STATIC_DOPPLER_PAGES[0],
        packages: FEATURED_DOPPLER_PACKAGES,
        services: ALL_DOPPLER_SERVICES,
        trust: STATIC_DOPPLER_TRUST_CONTENT,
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

    const pass = evaluateDopplerDoorwayGuard({
      dopplerSlug: PRIMARY_DOPPLER_SLUG,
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

    const blocked = evaluateDopplerDoorwayGuard({
      dopplerSlug: 'invalid-variant-alias',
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
    expect(STATIC_DOPPLER_GUIDES).toHaveLength(1);
    const guide = STATIC_DOPPLER_GUIDES[0];
    expect(guide.slug).toBe('color-doppler-vs-ct-angiography-vs-mr-angiography');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs.length).toBeGreaterThanOrEqual(6);

    const catalog = buildDopplerCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    const serializedCatalog = JSON.stringify(catalog);
    expect(serializedCatalog).not.toContain('storage.googleapis.com');
    expect(serializedCatalog.toLowerCase()).not.toContain('av scan');
  });
});
