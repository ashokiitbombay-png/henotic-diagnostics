import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  ALLERGY_LEGACY_REDIRECT_MAP,
  ALLERGY_MACRO_REGIONS,
  ALLERGY_PILLAR_SLUGS,
  ALLERGY_SILO_BASE_PATH,
  ALLERGY_SITEMAP_REGIONS,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_GUIDES,
  STATIC_ALLERGY_PAGES,
  STATIC_ALLERGY_PANELS,
  STATIC_ALLERGY_TRUST_CONTENT,
  buildAllergyTokenResolver,
  getAllCanonicalAllergyLocalities,
  isAllergyPillarSlug,
  localizeAllergyPageData,
  orderAllergyPanelsForPage,
  resolveAllergyPageTokens,
  type AllergyPageData,
} from '@/config/allergy-test';
import { services, getHeroImageForService } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import { getFAQsForService } from '@/config/faqs';
import {
  mapServiceSlugToCategory,
  selectUniqueLocationPartners,
} from '@/config/certified-partners';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';
import { computeAllergyHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateAllergyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { buildAllergyCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const ROOT = process.cwd();

const EXPECTED_PILLAR_SLUGS = [
  'allergy-blood-test',
  'comprehensive-allergy-panel',
  'food-allergy-test',
  'drug-allergy-test',
  'respiratory-inhalant-allergy-test',
];

const resolved = STATIC_ALLERGY_PAGES.map((p) =>
  resolveAllergyPageTokens(p, buildAllergyTokenResolver(STATIC_ALLERGY_PANELS, p.featuredPanelCodes)),
);
const panelCodes = new Set(STATIC_ALLERGY_PANELS.map((p) => p.code));

describe('Allergy Testing & Specific IgE 4-Level Physical Silo & Config Integrity', () => {
  it('defines 5 canonical non-cannibalizing pillars, 9 macro-hubs, 8 shards, 349 canonical localities & 1 guide', () => {
    expect(ALLERGY_SILO_BASE_PATH).toBe('/services/allergy-testing');
    expect(PRIMARY_ALLERGY_SLUG).toBe('allergy-blood-test');
    expect(ALLERGY_PILLAR_SLUGS).toEqual(EXPECTED_PILLAR_SLUGS);
    expect(STATIC_ALLERGY_PAGES).toHaveLength(5);
    expect(ALLERGY_MACRO_REGIONS).toHaveLength(9);
    expect(ALLERGY_SITEMAP_REGIONS).toHaveLength(8);
    expect(STATIC_ALLERGY_GUIDES).toHaveLength(1);
    expect(STATIC_ALLERGY_GUIDES[0].slug).toBe('allergy-blood-test-vs-skin-prick-test-vs-total-ige');
    expect(getAllCanonicalAllergyLocalities()).toHaveLength(349);
    expect(Object.keys(ALLERGY_LEGACY_REDIRECT_MAP)).toHaveLength(11);
  });

  it('registers all 5 canonical pillars across services, allergy-testing category, pathology (11 pillars), pricing, faqs, home collection & partner category', () => {
    const allergyCat = getCategoryById('allergy-testing');
    expect(allergyCat).toBeDefined();
    expect(allergyCat?.services).toEqual(EXPECTED_PILLAR_SLUGS);

    const pathologyCat = getCategoryById('pathology');
    expect(pathologyCat).toBeDefined();
    expect(pathologyCat?.services).toHaveLength(11);
    expect(pathologyCat?.services.some((s) => s.includes('allergy'))).toBe(false);

    for (const slug of EXPECTED_PILLAR_SLUGS) {
      expect(services, slug).toContain(slug);
      expect(isAllergyPillarSlug(slug), slug).toBe(true);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(getFAQsForService(slug, slug).length, slug).toBeGreaterThan(0);
      expect(mapServiceSlugToCategory(slug), slug).toBe('blood-test');
      expect(isHomeCollectionService(slug), slug).toBe(true);
      expect(getHeroImageForService(slug), slug).toContain('https://cdn.henoticdiagnostics.com/Allergy/');
    }

    expect(isAllergyPillarSlug('allergy-test')).toBe(false);
    expect(isAllergyPillarSlug('mri-scan')).toBe(false);
  });

  it('ships exact 4 Allergy panels (7500, 7500, 7500, 12500) and zero legacy GCS URLs', () => {
    expect(STATIC_ALLERGY_PANELS).toHaveLength(4);
    expect(STATIC_ALLERGY_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['ALLERGY-VEG', 7500, 9500],
      ['ALLERGY-NONVEG', 7500, 9500],
      ['ALLERGY-DRUG', 7500, 9800],
      ['ALLERGY-COMP200', 12500, 17500],
    ]);

    const serialized = JSON.stringify({
      pages: STATIC_ALLERGY_PAGES,
      panels: STATIC_ALLERGY_PANELS,
      trust: STATIC_ALLERGY_TRUST_CONTENT,
      guides: STATIC_ALLERGY_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/Allergy/');
  });

  it('enforces unique meta titles, descriptions, H1s, intros, and distinct CDN hero banners across all 5 pillars', () => {
    const heroSet = new Set<string>();
    for (const field of ['metaTitle', 'metaDescription', 'h1', 'intro'] as const) {
      const values = resolved.map((p) => p[field]);
      expect(new Set(values).size, field).toBe(values.length);
    }

    for (const p of resolved) {
      expect(p.metaTitle.length, `${p.slug}: ${p.metaTitle}`).toBeLessThanOrEqual(65);
      expect(p.metaDescription.length, `${p.slug} desc (${p.metaDescription.length})`).toBeGreaterThanOrEqual(110);
      expect(p.metaDescription.length, `${p.slug} desc (${p.metaDescription.length})`).toBeLessThanOrEqual(175);
      expect(JSON.stringify(p), p.slug).not.toMatch(
        /\{(minPrice|vegPrice|nonVegPrice|drugPrice|compPrice|maxPrice|panelCount|maxDiscount)\}/,
      );

      const words = p.quickAnswer.split(/\s+/).filter(Boolean).length;
      expect(words, `${p.slug} words=${words}`).toBeGreaterThanOrEqual(30);
      expect(words, `${p.slug} words=${words}`).toBeLessThanOrEqual(80);

      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(8);
      expect(heroSet.has(p.primaryImage.url), `dup hero ${p.slug}`).toBe(false);
      heroSet.add(p.primaryImage.url);

      for (const code of p.featuredPanelCodes) {
        expect(panelCodes.has(code), `${p.slug}->${code}`).toBe(true);
      }
      for (const rel of p.relatedSlugs) {
        expect(isAllergyPillarSlug(rel), `${p.slug}->${rel}`).toBe(true);
        expect(rel, p.slug).not.toBe(p.slug);
      }
    }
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

  it('computes Haversine hub logistics with 5 nearest siblings and zero Pune Sion–Panvel leakage', () => {
    const kharghar = computeAllergyHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.nearestSiblings).toHaveLength(5);
    expect(kharghar!.exactPincodePartnersCount).toBeGreaterThanOrEqual(1);
    expect(kharghar!.macroRegionSlug).toBe('navi-mumbai');

    const bavdhan = computeAllergyHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.corridorSummary).not.toContain('Sion-Panvel');
  });

  it('passes doorway guard across localized macro-hubs & localities and emits DataCatalog JSON-LD', () => {
    const baseData: AllergyPageData = {
      routeSlug: PRIMARY_ALLERGY_SLUG,
      page: resolved.find((p) => p.slug === PRIMARY_ALLERGY_SLUG) ?? resolved[0],
      panels: STATIC_ALLERGY_PANELS,
      trust: STATIC_ALLERGY_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    const khargharLog = computeAllergyHubLogistics('kharghar')!;
    const localized = localizeAllergyPageData(baseData, {
      regionSlug: 'navi-mumbai',
      regionName: 'Navi Mumbai',
      macroRegionSlug: 'navi-mumbai',
      macroRegionName: 'Navi Mumbai',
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

    const guard = evaluateAllergyDoorwayGuard({
      allergyTestSlug: PRIMARY_ALLERGY_SLUG,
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

    const catalog = buildAllergyCatalogSchemaJsonLd() as { '@type': string; hasPart: unknown[] };
    expect(catalog['@type']).toBe('DataCatalog');
    expect(catalog.hasPart.length).toBeGreaterThanOrEqual(2);
  });

  it('selects 3 unique PIN-matched Partner Rate Cards for every macro-hub & locality and excludes them from Hub/Pillar L1 pages', () => {
    for (const hub of ALLERGY_MACRO_REGIONS) {
      const cards = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_ALLERGY_SLUG,
        regionSlug: hub.primaryLegacyRegion,
        locationSlug: hub.slug,
        pincode: hub.hubPincode,
        limit: 3,
      });
      expect(cards, hub.slug).toHaveLength(3);
      expect(new Set(cards.map((c) => c.partner.id)).size, `unique ${hub.slug}`).toBe(3);
    }

    for (const loc of getAllCanonicalAllergyLocalities()) {
      const cards = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_ALLERGY_SLUG,
        regionSlug: loc.region,
        locationSlug: loc.slug,
        pincode: loc.pincode,
        limit: 3,
      });
      expect(cards, loc.slug).toHaveLength(3);
      expect(new Set(cards.map((c) => c.partner.id)).size, `unique ${loc.slug}`).toBe(3);
    }

    const hubPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/allergy-testing/page.tsx'),
      'utf8',
    );
    const pillarPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/allergy-testing/[allergyTestSlug]/page.tsx'),
      'utf8',
    );
    const locPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/allergy-testing/[allergyTestSlug]/[locationSlug]/page.tsx'),
      'utf8',
    );

    expect(hubPageSrc).not.toContain('<PartnerCenters');
    expect(pillarPageSrc).not.toContain('<PartnerCenters');
    expect(locPageSrc).toContain('<PartnerCenters');
  });
});
