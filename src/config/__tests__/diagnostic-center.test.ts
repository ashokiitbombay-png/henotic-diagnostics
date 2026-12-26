import { describe, it, expect } from 'vitest';
import {
  ALL_DIAGNOSTIC_SERVICES,
  DIAGNOSTIC_CORE_PILLAR_SLUGS,
  DIAGNOSTIC_LEGACY_REDIRECT_MAP,
  DIAGNOSTIC_LOCATION_ALIASES,
  DIAGNOSTIC_MACRO_REGIONS,
  DIAGNOSTIC_SILO_BASE_PATH,
  DIAGNOSTIC_SITEMAP_REGIONS,
  FEATURED_DIAGNOSTIC_PACKAGES,
  PRIMARY_DIAGNOSTIC_SLUG,
  STATIC_DIAGNOSTIC_GUIDES,
  STATIC_DIAGNOSTIC_PAGES,
  STATIC_DIAGNOSTIC_TRUST_CONTENT,
  getAllCanonicalDiagnosticLocalities,
  isDiagnosticAuthoritySlug,
  isDiagnosticPillarSlug,
  isDiagnosticSiloService,
  localizeDiagnosticPageData,
  resolveCanonicalDiagnosticPillarSlug,
  toAbsoluteDiagnosticImageUrl,
} from '@/config/diagnostic-center';
import { services } from '@/config/services';
import { computeDiagnosticHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateDiagnosticDoorwayGuard } from '@/lib/pseo/quality-gate';
import { buildDiagnosticCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const EXPECTED_PILLARS = [
  'diagnostic-center',
  'radiology-center',
  'medical-imaging-center',
  'pathology-lab',
  'diagnostic-lab',
];

const EXPECTED_LEGACY_9 = [
  'diagnostic-center',
  'medical-diagnostics',
  'radiology-center',
  'radiology-services',
  'medical-imaging-center',
  'diagnostic-imaging',
  'medical-imaging',
  'pathology-lab',
  'diagnostic-lab',
];

describe('Diagnostic Services 4-level physical silo config', () => {
  it('defines 5 canonical non-cannibalizing clinical pillars, 10 unique services, and 4 packages', () => {
    expect(DIAGNOSTIC_SILO_BASE_PATH).toBe('/services/diagnostic-services');
    expect(PRIMARY_DIAGNOSTIC_SLUG).toBe('diagnostic-center');
    expect(DIAGNOSTIC_CORE_PILLAR_SLUGS).toEqual(EXPECTED_PILLARS);
    expect(STATIC_DIAGNOSTIC_PAGES).toHaveLength(5);
    expect(ALL_DIAGNOSTIC_SERVICES).toHaveLength(10);
    expect(FEATURED_DIAGNOSTIC_PACKAGES).toHaveLength(4);

    for (const slug of EXPECTED_PILLARS) {
      expect(isDiagnosticPillarSlug(slug), slug).toBe(true);
      expect(isDiagnosticAuthoritySlug(slug), slug).toBe(true);
      expect(isDiagnosticSiloService(slug), slug).toBe(true);
      expect(services).toContain(slug);
    }
    expect(services).toContain('diagnostic-services');
    expect(isDiagnosticPillarSlug('mri-scan')).toBe(false);
    expect(isDiagnosticPillarSlug('medical-diagnostics')).toBe(false);
  });

  it('maps all 9 legacy flat slugs (excluding hub diagnostic-services) in 1 hop to canonical pillar URLs', () => {
    expect(Object.keys(DIAGNOSTIC_LEGACY_REDIRECT_MAP).sort()).toEqual(
      [...EXPECTED_LEGACY_9].sort(),
    );
    expect(DIAGNOSTIC_LEGACY_REDIRECT_MAP).not.toHaveProperty('diagnostic-services');
    for (const [legacy, dest] of Object.entries(DIAGNOSTIC_LEGACY_REDIRECT_MAP)) {
      expect(dest, legacy).toMatch(/^\/services\/diagnostic-services\/[a-z0-9-]+$/);
      const pillar = dest.replace('/services/diagnostic-services/', '');
      expect(EXPECTED_PILLARS, `${legacy}→${dest}`).toContain(pillar);
      expect(resolveCanonicalDiagnosticPillarSlug(legacy), legacy).toBe(pillar);
    }
  });

  it('has unique titles/descriptions/H1s, valid lengths, primary keywords, PCPNDT compliance, and zero GCS/av-scan leakage', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
      const vals = STATIC_DIAGNOSTIC_PAGES.map((p) => p[field]);
      expect(new Set(vals).size, field).toBe(vals.length);
    }

    for (const p of STATIC_DIAGNOSTIC_PAGES) {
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
        p.primaryImage.url.startsWith('/images/diagnostics/') ||
          p.primaryImage.url.startsWith('https://cdn.henoticdiagnostics.com/'),
        p.slug,
      ).toBe(true);
      expect(toAbsoluteDiagnosticImageUrl(p.primaryImage.url), p.slug).toMatch(
        /^https:\/\/(www\.|cdn\.)henoticdiagnostics\.com\//,
      );
    }

    const serialized = JSON.stringify({
      pages: STATIC_DIAGNOSTIC_PAGES,
      services: ALL_DIAGNOSTIC_SERVICES,
      packages: FEATURED_DIAGNOSTIC_PACKAGES,
      trust: STATIC_DIAGNOSTIC_TRUST_CONTENT,
      guides: STATIC_DIAGNOSTIC_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized.toLowerCase()).not.toContain('av scan');
    expect(serialized).toMatch(/PCPNDT/i);
    expect(serialized).toMatch(/Form F/i);
  });

  it('covers 9 macro-hubs, 8 sitemap shards, 349 canonical localities, zero Pune Sion–Panvel leakage, and blocks variant×locality', () => {
    expect(DIAGNOSTIC_MACRO_REGIONS).toHaveLength(9);
    expect(DIAGNOSTIC_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(DIAGNOSTIC_LOCATION_ALIASES)).toEqual(
      expect.arrayContaining([
        'pune-city',
        'central-suburbs',
        'western-suburbs',
        'eastern-suburbs',
        'mumbai-suburban',
      ]),
    );
    expect(getAllCanonicalDiagnosticLocalities()).toHaveLength(349);

    const bavdhan = computeDiagnosticHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);

    const kharghar = computeDiagnosticHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.location.pincode).toBe('410210');

    const localized = localizeDiagnosticPageData(
      {
        routeSlug: PRIMARY_DIAGNOSTIC_SLUG,
        page: STATIC_DIAGNOSTIC_PAGES[0],
        packages: FEATURED_DIAGNOSTIC_PACKAGES,
        services: ALL_DIAGNOSTIC_SERVICES,
        trust: STATIC_DIAGNOSTIC_TRUST_CONTENT,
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

    const pass = evaluateDiagnosticDoorwayGuard({
      diagnosticSlug: PRIMARY_DIAGNOSTIC_SLUG,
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

    const blocked = evaluateDiagnosticDoorwayGuard({
      diagnosticSlug: 'invalid-variant-alias',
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
    expect(STATIC_DIAGNOSTIC_GUIDES).toHaveLength(1);
    const guide = STATIC_DIAGNOSTIC_GUIDES[0];
    expect(guide.slug).toBe('diagnostic-center-vs-pathology-lab-vs-radiology-center');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs.length).toBeGreaterThanOrEqual(6);

    const catalog = buildDiagnosticCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    const serializedCatalog = JSON.stringify(catalog);
    expect(serializedCatalog).not.toContain('storage.googleapis.com');
    expect(serializedCatalog.toLowerCase()).not.toContain('av scan');
  });
});
