import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  HEALTH_CHECKUP_CORE_PILLAR_SLUGS,
  HEALTH_CHECKUP_LEGACY_REDIRECT_MAP,
  HEALTH_CHECKUP_LOCATION_ALIASES,
  HEALTH_CHECKUP_MACRO_REGIONS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  HEALTH_CHECKUP_SITEMAP_REGIONS,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  STATIC_HEALTH_CHECKUP_GUIDES,
  STATIC_HEALTH_CHECKUP_PAGES,
  STATIC_HEALTH_PACKAGES,
  buildTokenResolver,
  getAllCanonicalHealthCheckupLocalities,
  isHealthCheckupAuthoritySlug,
  isHealthCheckupPillarSlug,
  isHealthCheckupSiloService,
  localizeHealthCheckupPageData,
  orderPackagesForPage,
  resolveCanonicalHealthCheckupPillarSlug,
  resolvePageTokens,
  STATIC_TRUST_CONTENT,
} from '@/config/health-checkup';
import { services } from '@/config/services';
import { cdnSrcSet, optimisedUrl } from '@/components/health-checkup/image-utils';
import { computeHealthCheckupHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateHealthCheckupDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { buildHealthCheckupCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const EXPECTED_CANONICAL_PILLARS = [
  'full-body-checkup',
  'master-health-checkup',
  'women-health-checkup',
  'men-health-checkup',
  'senior-citizen-health-checkup',
  'corporate-health-checkup',
  'heart-health-checkup',
  'diabetes-health-checkup',
  'cancer-screening',
];

const EXPECTED_LEGACY_SLUGS = [
  'health-checkup', 'full-body-check-up', 'master-health-checkup', 'executive-health-checkup',
  'executive-health-screening', 'preventive-health-checkup', 'preventive-health-screening',
  'annual-health-checkup', 'corporate-health-checkup', 'employee-health-checkup',
  'pre-employment-health-checkup', 'wellness-screening', 'health-screening', 'women-health-checkup',
  'women-health-screening', 'men-health-checkup', 'men-health-screening',
  'senior-citizen-health-checkup', 'senior-health-checkup', 'family-health-checkup',
  'heart-health-checkup', 'cardiac-health-checkup', 'diabetes-health-checkup',
  'diabetes-health-screening', 'cancer-screening', 'cancer-screening-package',
];

const resolved = STATIC_HEALTH_CHECKUP_PAGES.map((p) =>
  resolvePageTokens(p, buildTokenResolver(STATIC_HEALTH_PACKAGES, p.featuredPackageCodes)),
);
const packageCodes = new Set(STATIC_HEALTH_PACKAGES.map((p) => p.code));

describe('Health Checkups 4-level physical silo config', () => {
  it('defines exactly 9 non-cannibalizing canonical clinical pillars', () => {
    expect(HEALTH_CHECKUP_SILO_BASE_PATH).toBe('/services/health-checkups');
    expect(PRIMARY_HEALTH_CHECKUP_SLUG).toBe('full-body-checkup');
    expect(HEALTH_CHECKUP_CORE_PILLAR_SLUGS).toEqual(EXPECTED_CANONICAL_PILLARS);
    expect(STATIC_HEALTH_CHECKUP_PAGES).toHaveLength(9);

    for (const slug of EXPECTED_CANONICAL_PILLARS) {
      expect(isHealthCheckupPillarSlug(slug), slug).toBe(true);
      expect(isHealthCheckupAuthoritySlug(slug), slug).toBe(true);
      expect(isHealthCheckupSiloService(slug), slug).toBe(true);
    }
    expect(isHealthCheckupPillarSlug('mri-scan')).toBe(false);
    expect(isHealthCheckupPillarSlug('full-body-check-up')).toBe(false);
    expect(services).toContain('health-checkups');
    expect(services).toContain('full-body-checkup');
  });

  it('maps all 26 legacy flat slugs in 1 hop to canonical silo pillar URLs', () => {
    expect(Object.keys(HEALTH_CHECKUP_LEGACY_REDIRECT_MAP).sort()).toEqual(
      [...EXPECTED_LEGACY_SLUGS].sort(),
    );
    for (const [legacy, dest] of Object.entries(HEALTH_CHECKUP_LEGACY_REDIRECT_MAP)) {
      expect(dest, legacy).toMatch(/^\/services\/health-checkups\/[a-z-]+$/);
      const targetPillar = dest.replace('/services/health-checkups/', '');
      expect(EXPECTED_CANONICAL_PILLARS, `${legacy}→${dest}`).toContain(targetPillar);
      expect(resolveCanonicalHealthCheckupPillarSlug(legacy), legacy).toBe(targetPillar);
    }
  });

  it('has unique meta titles, descriptions and H1s across all 9 pillars', () => {
    for (const field of ['metaTitle', 'metaDescription', 'h1'] as const) {
      const values = resolved.map((p) => p[field]);
      expect(new Set(values).size, field).toBe(values.length);
    }
  });

  it('keeps meta titles ≤ 65 chars and descriptions 110–175 chars after token resolution', () => {
    for (const p of resolved) {
      expect(p.metaTitle.length, `${p.slug} title: ${p.metaTitle}`).toBeLessThanOrEqual(65);
      expect(p.metaDescription.length, `${p.slug} desc`).toBeGreaterThanOrEqual(110);
      expect(p.metaDescription.length, `${p.slug} desc`).toBeLessThanOrEqual(175);
    }
  });

  it('includes the primary keyword in title, H1 and quick answer (case-insensitive)', () => {
    for (const p of resolved) {
      const kw = p.keyword.toLowerCase();
      expect(p.metaTitle.toLowerCase(), p.slug).toContain(kw);
      expect(p.h1.toLowerCase(), p.slug).toContain(kw);
      expect(p.quickAnswer.toLowerCase(), p.slug).toContain(kw);
    }
  });

  it('resolves all copy tokens and keeps quick answers in AEO range', () => {
    for (const p of resolved) {
      expect(JSON.stringify(p), p.slug).not.toMatch(/\{(minPrice|packageCount|maxDiscount)\}/);
      const words = p.quickAnswer.split(/\s+/).length;
      expect(words, p.slug).toBeGreaterThanOrEqual(30);
      expect(words, p.slug).toBeLessThanOrEqual(75);
    }
  });

  it('has ≥ 6 FAQs, ≥ 3 sections, valid canonical relatedSlugs and CDN images only', () => {
    for (const p of STATIC_HEALTH_CHECKUP_PAGES) {
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(6);
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(3);
      for (const code of p.featuredPackageCodes) {
        expect(packageCodes.has(code), `${p.slug}→${code}`).toBe(true);
      }
      for (const rel of p.relatedSlugs) {
        expect(EXPECTED_CANONICAL_PILLARS, `${p.slug}→${rel}`).toContain(rel);
        expect(rel, p.slug).not.toBe(p.slug);
      }
      expect(p.primaryImage.url, p.slug).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
      expect(p.primaryImage.url, p.slug).not.toContain('storage.googleapis.com');
      expect(p.primaryImage.width, p.slug).toBeGreaterThanOrEqual(600);
      expect(p.primaryImage.height, p.slug).toBeGreaterThanOrEqual(500);
      expect(p.primaryImage.alt.length, p.slug).toBeGreaterThan(30);
      expect(p.primaryImage.caption.length, p.slug).toBeGreaterThan(20);
    }
  });

  it('covers 9 macro-hubs, 8 sitemap shards, 349 canonical localities, and zero Pune Sion–Panvel leakage', () => {
    expect(HEALTH_CHECKUP_MACRO_REGIONS).toHaveLength(9);
    expect(HEALTH_CHECKUP_SITEMAP_REGIONS).toHaveLength(8);
    expect(Object.keys(HEALTH_CHECKUP_LOCATION_ALIASES)).toEqual(
      expect.arrayContaining(['pune-city', 'central-suburbs', 'western-suburbs', 'eastern-suburbs', 'mumbai-suburban']),
    );

    const canonical = getAllCanonicalHealthCheckupLocalities();
    expect(canonical).toHaveLength(349);

    const bavdhan = computeHealthCheckupHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.nearestHubName).toContain('Pune');
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);

    const kharghar = computeHealthCheckupHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.location.pincode).toBe('410210');

    // Verify doorway guard accepts canonical localities and rejects variant×location multiplication
    const primaryBase = resolved[0];
    const localized = localizeHealthCheckupPageData(
      {
        routeSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
        page: primaryBase,
        packages: STATIC_HEALTH_PACKAGES,
        trust: STATIC_TRUST_CONTENT,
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
        coldChainEtaMinutes: kharghar!.coldChainEtaMinutes,
        nearestHubName: kharghar!.nearestHubName,
        nearestHubDistanceKm: kharghar!.distanceToNearestHubKm,
        corridorSummary: kharghar!.corridorSummary,
        microNeighborhoods: kharghar!.microNeighborhoods,
        nearestSiblings: kharghar!.nearestSiblings,
      },
    );

    const passGuard = evaluateHealthCheckupDoorwayGuard({
      healthCheckupSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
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
    expect(passGuard.isIndexable).toBe(true);
    expect(passGuard.score).toBe(100);

    const blockedVariant = evaluateHealthCheckupDoorwayGuard({
      healthCheckupSlug: 'women-health-checkup',
      locationSlug: 'kharghar',
      latitude: kharghar!.location.latitude,
      longitude: kharghar!.location.longitude,
      pincode: '410210',
    });
    expect(blockedVariant.isIndexable).toBe(false);
    expect(blockedVariant.reasons.some((r) => r.includes('variant-location-multiplication-blocked'))).toBe(true);
  });

  it('includes the 14-row comparison guide and machine-readable JSON-LD DataCatalog', () => {
    expect(STATIC_HEALTH_CHECKUP_GUIDES).toHaveLength(1);
    const guide = STATIC_HEALTH_CHECKUP_GUIDES[0];
    expect(guide.slug).toBe('full-body-checkup-vs-master-health-checkup-vs-executive-screening');
    expect(guide.comparisonRows).toHaveLength(14);
    expect(guide.decisionCards).toHaveLength(4);
    expect(guide.faqs.length).toBeGreaterThanOrEqual(6);

    const catalog = buildHealthCheckupCatalogSchemaJsonLd();
    expect(catalog['@type']).toBe('DataCatalog');
    expect(JSON.stringify(catalog)).not.toContain('storage.googleapis.com');
  });
});

describe('health packages config', () => {
  it('has 17 packages with unique codes and valid pricing', () => {
    expect(STATIC_HEALTH_PACKAGES).toHaveLength(17);
    expect(packageCodes.size).toBe(17);
    for (const p of STATIC_HEALTH_PACKAGES) {
      expect(p.offerPrice, p.code).toBeGreaterThan(0);
      expect(p.offerPrice, p.code).toBeLessThan(p.mrp);
      expect(p.imageWidth * p.imageHeight, p.code).toBeGreaterThan(0);
    }
  });

  it('flags non-fasting panels correctly', () => {
    for (const p of STATIC_HEALTH_PACKAGES) {
      const saysNoFasting = p.notes.some((n) => /fasting not mandatory/i.test(n));
      expect(p.fastingRequired, p.code).toBe(!saysNoFasting);
    }
  });

  it('orders featured packages first without dropping any', () => {
    const ordered = orderPackagesForPage(STATIC_HEALTH_PACKAGES, ['TUMOR-M', 'CHP-85']);
    expect(ordered.map((p) => p.code).slice(0, 2)).toEqual(['TUMOR-M', 'CHP-85']);
    expect(ordered).toHaveLength(STATIC_HEALTH_PACKAGES.length);
  });

  it('uses absolute https CDN image URLs across all 17 packages', () => {
    for (const p of STATIC_HEALTH_PACKAGES) {
      expect(p.imageUrl, p.code).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
    }
  });
});

describe('health checkup image optimization safeguards', () => {
  it('serves direct CDN URLs instead of disabled /_next/image optimizer URLs', () => {
    const sampleUrl = 'https://cdn.henoticdiagnostics.com/health-checkup/advanced-health-profile-henotic-diagnostics.webp';
    expect(optimisedUrl(sampleUrl, 640)).toBe(sampleUrl);
    expect(optimisedUrl(sampleUrl, 640)).not.toContain('/_next/image');
    expect(cdnSrcSet(sampleUrl, 1374)).toBeUndefined();
  });

  it('keeps all health-checkup TSX components free of /_next/image or cdnSrcSet', () => {
    const componentsDir = path.resolve(process.cwd(), 'src/components/health-checkup');
    const files = fs.readdirSync(componentsDir).filter((file) => file.endsWith('.tsx'));
    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const source = fs.readFileSync(path.join(componentsDir, file), 'utf8');
      expect(source, file).not.toContain('/_next/image');
      expect(source, file).not.toContain('cdnSrcSet');
    }
  });
});
