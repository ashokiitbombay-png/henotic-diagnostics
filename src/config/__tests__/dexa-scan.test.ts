import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  DEXA_COMPARISON_GUIDE_SLUG,
  DEXA_LEGACY_REDIRECT_MAP,
  DEXA_MACRO_REGIONS,
  DEXA_PILLAR_SLUGS,
  DEXA_SILO_BASE_PATH,
  DEXA_SITEMAP_REGIONS,
  PRIMARY_DEXA_SLUG,
  STATIC_DEXA_GUIDES,
  STATIC_DEXA_PAGES,
  STATIC_DEXA_PANELS,
  STATIC_DEXA_TRUST_CONTENT,
  buildDexaTokenResolver,
  getAllCanonicalDexaLocalities,
  isDexaPillarSlug,
  localizeDexaPageData,
  orderDexaPanelsForPage,
  resolveDexaPageTokens,
  type DexaPageData,
} from '@/config/dexa-scan';
import { services, getHeroImageForService } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import {
  mapServiceSlugToCategory,
  selectUniqueLocationPartners,
} from '@/config/certified-partners';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';
import { computeDexaHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateDexaDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { buildDexaCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const ROOT = process.cwd();

const EXPECTED_PILLAR_SLUGS = [
  'dexa-bone-scan',
  'lumbar-spine-hip-dexa-scan',
  'osteoporosis-screening',
  'dexa-scan-body-fat',
  'single-site-bmd-dexa-scan',
];

const resolved = STATIC_DEXA_PAGES.map((p) =>
  resolveDexaPageTokens(p, buildDexaTokenResolver(STATIC_DEXA_PANELS, p.featuredPanelCodes)),
);
const panelCodes = new Set(STATIC_DEXA_PANELS.map((p) => p.code));

describe('Bone Health & DEXA Scan 4-Level Physical Silo & Config Integrity', () => {
  it('defines 5 canonical non-cannibalizing pillars, 9 macro-hubs, 8 shards, 349 canonical localities, 47 legacy redirects & 1 guide', () => {
    expect(DEXA_SILO_BASE_PATH).toBe('/services/bone-health');
    expect(PRIMARY_DEXA_SLUG).toBe('dexa-bone-scan');
    expect(DEXA_PILLAR_SLUGS).toEqual(EXPECTED_PILLAR_SLUGS);
    expect(STATIC_DEXA_PAGES).toHaveLength(5);
    expect(DEXA_MACRO_REGIONS).toHaveLength(9);
    expect(DEXA_SITEMAP_REGIONS).toHaveLength(8);
    expect(STATIC_DEXA_GUIDES).toHaveLength(1);
    expect(STATIC_DEXA_GUIDES[0].slug).toBe(DEXA_COMPARISON_GUIDE_SLUG);
    expect(getAllCanonicalDexaLocalities()).toHaveLength(349);
    expect(Object.keys(DEXA_LEGACY_REDIRECT_MAP)).toHaveLength(47);
  });

  it('registers all 5 canonical pillars across services, bone-health category, pricing, partner category & marks DEXA as in-center only', () => {
    const boneCat = getCategoryById('bone-health');
    expect(boneCat).toBeDefined();
    expect(boneCat?.services).toEqual(EXPECTED_PILLAR_SLUGS);

    for (const slug of EXPECTED_PILLAR_SLUGS) {
      expect(services, slug).toContain(slug);
      expect(isDexaPillarSlug(slug), slug).toBe(true);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(mapServiceSlugToCategory(slug), slug).toBe('dexa');
      expect(isHomeCollectionService(slug), slug).toBe(false);
      expect(getHeroImageForService(slug), slug).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
    }

    expect(mapServiceSlugToCategory('bone-health')).toBe('dexa');
    expect(mapServiceSlugToCategory('bone-scan')).toBe('pet-ct');
    expect(isDexaPillarSlug('bmd-test')).toBe(false);
    expect(isDexaPillarSlug('mri-scan')).toBe(false);
  });

  it('ships exact 3 DEXA panels (4500, 4950, 6000) and zero legacy GCS URLs', () => {
    expect(STATIC_DEXA_PANELS).toHaveLength(3);
    expect(STATIC_DEXA_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['DEXA-SINGLE', 4500, 5800],
      ['DEXA-3SITE', 4950, 6400],
      ['DEXA-WHOLE', 6000, 7800],
    ]);

    const serialized = JSON.stringify({
      pages: STATIC_DEXA_PAGES,
      panels: STATIC_DEXA_PANELS,
      trust: STATIC_DEXA_TRUST_CONTENT,
      guides: STATIC_DEXA_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/');
  });

  it('enforces unique meta titles, descriptions, H1s, intros, and distinct CDN hero banners across all 5 pillars', () => {
    const heroSet = new Set<string>();
    for (const field of ['metaTitle', 'metaDescription', 'h1', 'intro'] as const) {
      const values = resolved.map((p) => p[field]);
      expect(new Set(values).size, field).toBe(values.length);
    }

    for (const p of resolved) {
      expect(p.metaTitle.length, `${p.slug}: ${p.metaTitle}`).toBeLessThanOrEqual(65);
      expect(p.metaDescription.length, `${p.slug} desc (${p.metaDescription.length})`).toBeGreaterThanOrEqual(115);
      expect(p.metaDescription.length, `${p.slug} desc (${p.metaDescription.length})`).toBeLessThanOrEqual(170);
      expect(JSON.stringify(p), p.slug).not.toMatch(
        /\{(minPrice|threeSitePrice|wholeBodyPrice|maxPrice|panelCount|maxDiscount)\}/,
      );

      const kw = p.keyword.toLowerCase();
      expect(p.metaTitle.toLowerCase(), p.slug).toContain(kw);
      expect(p.h1.toLowerCase(), p.slug).toContain(kw);
      expect(p.quickAnswer.toLowerCase(), p.slug).toContain(kw);

      const words = p.quickAnswer.split(/\s+/).filter(Boolean).length;
      expect(words, `${p.slug} words=${words}`).toBeGreaterThanOrEqual(35);
      expect(words, `${p.slug} words=${words}`).toBeLessThanOrEqual(75);

      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(8);
      expect(heroSet.has(p.primaryImage.url), `dup hero ${p.slug}`).toBe(false);
      heroSet.add(p.primaryImage.url);

      for (const code of p.featuredPanelCodes) {
        expect(panelCodes.has(code), `${p.slug}->${code}`).toBe(true);
      }
      for (const rel of p.relatedSlugs) {
        expect(isDexaPillarSlug(rel), `${p.slug}->${rel}`).toBe(true);
        expect(rel, p.slug).not.toBe(p.slug);
      }
    }
  });

  it('orders featured panels first without dropping any', () => {
    const ordered = orderDexaPanelsForPage(STATIC_DEXA_PANELS, ['DEXA-WHOLE', 'DEXA-3SITE']);
    expect(ordered.map((p) => p.code)).toEqual(['DEXA-WHOLE', 'DEXA-3SITE', 'DEXA-SINGLE']);
  });

  it('computes Haversine in-center DEXA hub logistics with 5 nearest siblings and zero Pune Sion–Panvel leakage', () => {
    const kharghar = computeDexaHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.nearestSiblings).toHaveLength(5);
    expect(kharghar!.macroRegionSlug).toBe('navi-mumbai');

    const bavdhan = computeDexaHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.corridorSummary).not.toContain('Sion-Panvel');
  });

  it('passes doorway guard across localized macro-hubs & localities and emits DataCatalog JSON-LD', () => {
    const baseData: DexaPageData = {
      routeSlug: PRIMARY_DEXA_SLUG,
      page: resolved.find((p) => p.slug === PRIMARY_DEXA_SLUG) ?? resolved[0],
      panels: STATIC_DEXA_PANELS,
      trust: STATIC_DEXA_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    const khargharLog = computeDexaHubLogistics('kharghar')!;
    const localized = localizeDexaPageData(baseData, {
      regionSlug: 'navi-mumbai',
      regionName: 'Navi Mumbai',
      macroRegionSlug: 'navi-mumbai',
      macroRegionName: 'Navi Mumbai',
      isMacroHub: false,
      locationSlug: 'kharghar',
      locationName: 'Kharghar',
      pincode: '410210',
      latitude: 19.0473,
      longitude: 73.0699,
      coldChainEta: khargharLog.coldChainEtaMinutes,
      nearestPartnerHub: khargharLog.nearestHubName,
      distanceToNearestHubKm: khargharLog.distanceToNearestHubKm,
      corridorSummary: khargharLog.corridorSummary,
      microNeighborhoods: khargharLog.microNeighborhoods,
      nearestSiblings: khargharLog.nearestSiblings,
    });

    expect(localized.page.h1).toContain('Kharghar');
    expect(localized.page.metaDescription).toContain('410210');

    const guard = evaluateDexaDoorwayGuard({
      dexaScanSlug: PRIMARY_DEXA_SLUG,
      locationSlug: 'kharghar',
      latitude: 19.0473,
      longitude: 73.0699,
      pincode: '410210',
      distanceToNearestHubKm: khargharLog.distanceToNearestHubKm,
      coldChainEta: khargharLog.coldChainEtaMinutes,
      corridorSummary: khargharLog.corridorSummary,
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: khargharLog.nearestSiblings.length,
      microNeighborhoodCount: khargharLog.microNeighborhoods.length,
      exactPincodePartnersCount: khargharLog.exactPincodePartnersCount,
    });
    expect(guard.isIndexable).toBe(true);
    expect(guard.reasons).toEqual([]);

    const catalog = buildDexaCatalogSchemaJsonLd() as { '@type': string; hasPart: unknown[] };
    expect(catalog['@type']).toBe('DataCatalog');
    expect(catalog.hasPart.length).toBeGreaterThanOrEqual(4);
  });

  it('selects 3 unique PIN-matched Partner Rate Cards for every macro-hub & locality and excludes them from Hub/Pillar L1 pages', () => {
    for (const hub of DEXA_MACRO_REGIONS) {
      const cards = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_DEXA_SLUG,
        regionSlug: hub.primaryLegacyRegion,
        locationSlug: hub.slug,
        pincode: hub.dispatchHubPincode,
        limit: 3,
      });
      expect(cards, hub.slug).toHaveLength(3);
      expect(new Set(cards.map((c) => c.partner.id)).size, `unique ${hub.slug}`).toBe(3);
    }

    for (const loc of getAllCanonicalDexaLocalities()) {
      const cards = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_DEXA_SLUG,
        regionSlug: loc.region,
        locationSlug: loc.slug,
        pincode: loc.pincode,
        limit: 3,
      });
      expect(cards, loc.slug).toHaveLength(3);
      expect(new Set(cards.map((c) => c.partner.id)).size, `unique ${loc.slug}`).toBe(3);
    }

    const hubPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/bone-health/page.tsx'),
      'utf8',
    );
    const pillarPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/bone-health/[dexaScanSlug]/page.tsx'),
      'utf8',
    );
    const locPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/bone-health/[dexaScanSlug]/[locationSlug]/page.tsx'),
      'utf8',
    );

    expect(hubPageSrc).not.toContain('<PartnerCenters');
    expect(pillarPageSrc).not.toContain('<PartnerCenters');
    expect(locPageSrc).toContain('<PartnerCenters');
  });
});
