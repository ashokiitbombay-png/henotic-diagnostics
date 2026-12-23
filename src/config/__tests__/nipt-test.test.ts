import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  NIPT_LEGACY_REDIRECT_MAP,
  NIPT_MACRO_REGIONS,
  NIPT_PILLAR_SLUGS,
  NIPT_SILO_BASE_PATH,
  NIPT_SITEMAP_REGIONS,
  PRIMARY_NIPT_SLUG,
  STATIC_NIPT_GUIDES,
  STATIC_NIPT_PAGES,
  STATIC_NIPT_PANELS,
  STATIC_NIPT_TRUST_CONTENT,
  buildNiptTokenResolver,
  getAllCanonicalNiptLocalities,
  isNiptPillarSlug,
  localizeNiptPageData,
  orderPanelsForPage,
  resolveNiptPageTokens,
  type NiptPageData,
} from '@/config/nipt-test';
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
import { computeNiptHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateNiptDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { buildNiptCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

const ROOT = process.cwd();

const EXPECTED_PILLAR_SLUGS = [
  'nipt-test',
  'nipt-basic-trisomy-screening',
  'comprehensive-nipt-genome-wide',
  'advanced-nipt-microdeletion-panel',
  'nipt-twin-ivf-screening',
];

const resolved = STATIC_NIPT_PAGES.map((p) =>
  resolveNiptPageTokens(p, buildNiptTokenResolver(STATIC_NIPT_PANELS, p.featuredPanelCodes)),
);
const panelCodes = new Set(STATIC_NIPT_PANELS.map((p) => p.code));

describe('NIPT & Prenatal Genetic Screening 4-Level Physical Silo & Config Integrity', () => {
  it('defines 5 canonical non-cannibalizing pillars, 9 macro-hubs, 8 shards, 349 canonical localities & 1 guide', () => {
    expect(NIPT_SILO_BASE_PATH).toBe('/services/prenatal-testing');
    expect(PRIMARY_NIPT_SLUG).toBe('nipt-test');
    expect(NIPT_PILLAR_SLUGS).toEqual(EXPECTED_PILLAR_SLUGS);
    expect(STATIC_NIPT_PAGES).toHaveLength(5);
    expect(NIPT_MACRO_REGIONS).toHaveLength(9);
    expect(NIPT_SITEMAP_REGIONS).toHaveLength(8);
    expect(STATIC_NIPT_GUIDES).toHaveLength(1);
    expect(STATIC_NIPT_GUIDES[0].slug).toBe('nipt-vs-double-marker-vs-amniocentesis');
    expect(getAllCanonicalNiptLocalities()).toHaveLength(349);
    expect(Object.keys(NIPT_LEGACY_REDIRECT_MAP)).toHaveLength(22);
  });

  it('registers all 5 canonical pillars across services, prenatal-testing category, pricing, faqs, home collection & partner category', () => {
    const prenatalCat = getCategoryById('prenatal-testing');
    expect(prenatalCat).toBeDefined();
    expect(prenatalCat?.services).toEqual(EXPECTED_PILLAR_SLUGS);

    const geneticsCat = getCategoryById('genetics');
    expect(geneticsCat).toBeDefined();
    expect(geneticsCat?.services.some((s) => s.includes('nipt') || s.includes('nips'))).toBe(false);

    for (const slug of EXPECTED_PILLAR_SLUGS) {
      expect(services, slug).toContain(slug);
      expect(isNiptPillarSlug(slug), slug).toBe(true);
      expect(isValidServiceSlug(slug), slug).toBe(true);
      expect(getPricingForService(slug), slug).toBeDefined();
      expect(getFAQsForService(slug, slug).length, slug).toBeGreaterThan(0);
      expect(mapServiceSlugToCategory(slug), slug).toBe('blood-test');
      expect(isHomeCollectionService(slug), slug).toBe(true);
      expect(getHeroImageForService(slug), slug).toContain('https://cdn.henoticdiagnostics.com/NIPT/');
    }

    expect(isNiptPillarSlug('nips-test')).toBe(false);
    expect(isNiptPillarSlug('mri-scan')).toBe(false);
  });

  it('ships exact 3 NIPT panels (10000, 12500, 15000) and zero legacy GCS URLs', () => {
    expect(STATIC_NIPT_PANELS).toHaveLength(3);
    expect(STATIC_NIPT_PANELS.map((p) => [p.code, p.offerPrice, p.mrp])).toEqual([
      ['NIPT-BASIC', 10000, 12500],
      ['NIPT-COMP', 12500, 15500],
      ['NIPT-ADV', 15000, 18500],
    ]);

    const serialized = JSON.stringify({
      pages: STATIC_NIPT_PAGES,
      panels: STATIC_NIPT_PANELS,
      trust: STATIC_NIPT_TRUST_CONTENT,
      guides: STATIC_NIPT_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/NIPT/');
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
        /\{(minPrice|basicPrice|compPrice|advPrice|panelCount|maxDiscount)\}/,
      );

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
        expect(isNiptPillarSlug(rel), `${p.slug}->${rel}`).toBe(true);
        expect(rel, p.slug).not.toBe(p.slug);
      }
    }
  });

  it('orders featured panels first without dropping any', () => {
    const ordered = orderPanelsForPage(STATIC_NIPT_PANELS, ['NIPT-COMP', 'NIPT-BASIC']);
    expect(ordered.map((p) => p.code)).toEqual(['NIPT-COMP', 'NIPT-BASIC', 'NIPT-ADV']);
  });

  it('computes Haversine hub logistics with 5 nearest siblings and zero Pune Sion–Panvel leakage', () => {
    const kharghar = computeNiptHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.nearestSiblings).toHaveLength(5);
    expect(kharghar!.exactPincodePartnersCount).toBeGreaterThanOrEqual(1);
    expect(kharghar!.macroRegionSlug).toBe('navi-mumbai');

    const bavdhan = computeNiptHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
    expect(bavdhan!.corridorSummary).not.toContain('Sion-Panvel');
  });

  it('passes doorway guard across localized macro-hubs & localities and emits DataCatalog JSON-LD', () => {
    const baseData: NiptPageData = {
      routeSlug: PRIMARY_NIPT_SLUG,
      page: resolved.find((p) => p.slug === PRIMARY_NIPT_SLUG) ?? resolved[0],
      panels: STATIC_NIPT_PANELS,
      trust: STATIC_NIPT_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    const khargharLog = computeNiptHubLogistics('kharghar')!;
    const localized = localizeNiptPageData(baseData, {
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

    const guard = evaluateNiptDoorwayGuard({
      niptTestSlug: PRIMARY_NIPT_SLUG,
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

    const catalog = buildNiptCatalogSchemaJsonLd() as { '@type': string; hasPart: unknown[] };
    expect(catalog['@type']).toBe('DataCatalog');
    expect(catalog.hasPart.length).toBeGreaterThanOrEqual(4);
  });

  it('selects 3 unique PIN-matched Partner Rate Cards for every macro-hub & locality and excludes them from Hub/Pillar L1 pages', () => {
    for (const hub of NIPT_MACRO_REGIONS) {
      const cards = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_NIPT_SLUG,
        regionSlug: hub.primaryLegacyRegion,
        locationSlug: hub.slug,
        pincode: hub.dispatchHubPincode,
        limit: 3,
      });
      expect(cards, hub.slug).toHaveLength(3);
      expect(new Set(cards.map((c) => c.partner.id)).size, `unique ${hub.slug}`).toBe(3);
    }

    for (const loc of getAllCanonicalNiptLocalities()) {
      const cards = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_NIPT_SLUG,
        regionSlug: loc.region,
        locationSlug: loc.slug,
        pincode: loc.pincode,
        limit: 3,
      });
      expect(cards, loc.slug).toHaveLength(3);
      expect(new Set(cards.map((c) => c.partner.id)).size, `unique ${loc.slug}`).toBe(3);
    }

    const hubPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/prenatal-testing/page.tsx'),
      'utf8',
    );
    const pillarPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/prenatal-testing/[niptTestSlug]/page.tsx'),
      'utf8',
    );
    const locPageSrc = fs.readFileSync(
      path.join(ROOT, 'src/app/services/prenatal-testing/[niptTestSlug]/[locationSlug]/page.tsx'),
      'utf8',
    );

    expect(hubPageSrc).not.toContain('<PartnerCenters');
    expect(pillarPageSrc).not.toContain('<PartnerCenters');
    expect(locPageSrc).toContain('<PartnerCenters');
  });
});
