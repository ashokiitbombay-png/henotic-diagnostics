import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { services } from '@/config/services';
import { getCategoryById } from '@/config/categories';
import { getPricingForService } from '@/config/pricing';
import { getFAQsForService } from '@/config/faqs';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';
import {
  mapServiceSlugToCategory,
  selectPartnersForPseo,
  selectUniqueLocationPartners,
} from '@/config/certified-partners';
import {
  PRIMARY_WES_SLUG,
  STATIC_GENETIC_GUIDES,
  STATIC_WES_PAGES,
  STATIC_WES_PANELS,
  STATIC_WES_TRUST_CONTENT,
  WES_MACRO_REGIONS,
  WES_PILLAR_SLUGS,
  WES_SITEMAP_REGIONS,
  buildWesTokenResolver,
  getAllCanonicalWesLocalities,
  localizeWesPageData,
  orderWesPanelsForPage,
  resolveWesPageTokens,
  type WesPageData,
} from '@/config/wes-test';
import { computeWesHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateWesDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { buildWesCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

describe('Whole Exome Sequencing (WES) 4-Level Physical Silo & Config Integrity', () => {
  it('registers all 5 WES pillars across services, genetics category, pricing, faqs, slug-validator & partner category', () => {
    expect(WES_PILLAR_SLUGS).toHaveLength(5);
    expect(STATIC_WES_PAGES).toHaveLength(5);
    expect(WES_MACRO_REGIONS).toHaveLength(9);
    expect(WES_SITEMAP_REGIONS).toHaveLength(8);
    expect(STATIC_GENETIC_GUIDES.length).toBeGreaterThanOrEqual(1);

    const geneticsCategory = getCategoryById('genetics');
    expect(geneticsCategory).toBeDefined();

    const genomicCategory = getCategoryById('genomic-sequencing');
    expect(genomicCategory?.services).toHaveLength(19);

    for (const slug of WES_PILLAR_SLUGS) {
      expect(services, `${slug} in services`).toContain(slug);
      expect(geneticsCategory!.services, `${slug} in genetics`).toContain(slug);
      expect(getPricingForService(slug), `${slug} pricing`).toBeDefined();
      expect(getFAQsForService(slug, slug).length, `${slug} faqs`).toBeGreaterThan(0);
      expect(isValidServiceSlug(slug), `${slug} valid`).toBe(true);
      expect(isHomeCollectionService(slug), `${slug} home collection`).toBe(true);
      expect(mapServiceSlugToCategory(slug), `${slug} partner category`).toBe('blood-test');
    }
  });

  it('ships exact 3 WES panel tariffs and zero legacy GCS bucket URLs across config', () => {
    expect(STATIC_WES_PANELS).toHaveLength(3);
    const byCode = new Map(STATIC_WES_PANELS.map((p) => [p.code, p]));
    expect(byCode.get('WES-SINGLETON')).toMatchObject({ offerPrice: 40000, mrp: 50000 });
    expect(byCode.get('WES-MTDNA-CNV')).toMatchObject({ offerPrice: 60000, mrp: 75000 });
    expect(byCode.get('WES-TRIO-FAMILY')).toMatchObject({ offerPrice: 85000, mrp: 106250 });

    const serialized = JSON.stringify({
      pages: STATIC_WES_PAGES,
      panels: STATIC_WES_PANELS,
      trust: STATIC_WES_TRUST_CONTENT,
      guides: STATIC_GENETIC_GUIDES,
    });
    expect(serialized).not.toContain('storage.googleapis.com');
    expect(serialized).not.toContain('/services/pet-scan');
    expect(serialized).toContain('https://cdn.henoticdiagnostics.com/');
  });

  it('enforces unique SEO metadata, distinct hero banners, resolved tokens, >=9 FAQs and >=3 sections per pillar', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const h1s = new Set<string>();
    const intros = new Set<string>();
    const heroes = new Set<string>();

    for (const raw of STATIC_WES_PAGES) {
      const resolved = resolveWesPageTokens(
        raw,
        buildWesTokenResolver(STATIC_WES_PANELS, raw.featuredPanelCodes),
      );
      expect(JSON.stringify(resolved), raw.slug).not.toMatch(/\{(singletonPrice|extendedPrice|trioPrice)\}/);
      expect(resolved.metaTitle.length, `${raw.slug} metaTitle len`).toBeLessThanOrEqual(65);
      expect(resolved.metaDescription.length, `${raw.slug} metaDesc min`).toBeGreaterThanOrEqual(115);
      expect(resolved.metaDescription.length, `${raw.slug} metaDesc max`).toBeLessThanOrEqual(170);

      const quickAnswerWords = resolved.quickAnswer.trim().split(/\s+/).filter(Boolean).length;
      expect(quickAnswerWords, `${raw.slug} quickAnswer words`).toBeGreaterThanOrEqual(35);
      expect(quickAnswerWords, `${raw.slug} quickAnswer words`).toBeLessThanOrEqual(70);

      expect(resolved.sections.length, `${raw.slug} sections`).toBeGreaterThanOrEqual(3);
      expect(resolved.faqs.length, `${raw.slug} faqs`).toBeGreaterThanOrEqual(9);

      expect(titles.has(resolved.metaTitle), `dup metaTitle ${raw.slug}`).toBe(false);
      expect(descriptions.has(resolved.metaDescription), `dup metaDesc ${raw.slug}`).toBe(false);
      expect(h1s.has(resolved.h1), `dup h1 ${raw.slug}`).toBe(false);
      expect(intros.has(resolved.intro), `dup intro ${raw.slug}`).toBe(false);
      expect(heroes.has(resolved.primaryImage.url), `dup hero ${raw.slug}`).toBe(false);

      titles.add(resolved.metaTitle);
      descriptions.add(resolved.metaDescription);
      h1s.add(resolved.h1);
      intros.add(resolved.intro);
      heroes.add(resolved.primaryImage.url);
    }
  });

  it('computes Haversine hub logistics with 5 nearest siblings and zero Pune Sion–Panvel leakage', () => {
    const kharghar = computeWesHubLogistics('kharghar');
    expect(kharghar).not.toBeNull();
    expect(kharghar!.nearestSiblings).toHaveLength(5);
    expect(kharghar!.exactPincodePartnersCount).toBeGreaterThanOrEqual(1);

    const bavdhan = computeWesHubLogistics('bavdhan');
    expect(bavdhan).not.toBeNull();
    expect(bavdhan!.macroRegionSlug).toBe('pune');
    expect(bavdhan!.nearestSiblings).toHaveLength(5);
    expect(bavdhan!.corridorSummary).not.toContain('Sion–Panvel');
  });

  it('gates indexability properly via evaluateWesDoorwayGuard', () => {
    const basePage = STATIC_WES_PAGES.find((p) => p.slug === PRIMARY_WES_SLUG)!;
    const baseData: WesPageData = {
      routeSlug: PRIMARY_WES_SLUG,
      page: resolveWesPageTokens(basePage, buildWesTokenResolver(STATIC_WES_PANELS, basePage.featuredPanelCodes)),
      panels: orderWesPanelsForPage(STATIC_WES_PANELS, basePage.featuredPanelCodes),
      trust: STATIC_WES_TRUST_CONTENT,
      source: { page: 'static', panels: 'static', trust: 'static' },
    };

    for (const slug of ['kharghar', 'dadar', 'bavdhan']) {
      const logistics = computeWesHubLogistics(slug)!;
      const localized = localizeWesPageData(baseData, {
        regionSlug: logistics.location.region,
        regionName: logistics.location.regionName,
        macroRegionSlug: logistics.macroRegionSlug,
        macroRegionName: logistics.macroRegionName,
        locationSlug: slug,
        locationName: logistics.location.name,
        cityName: logistics.location.city,
        pincode: logistics.location.pincode,
        latitude: logistics.location.latitude,
        longitude: logistics.location.longitude,
        coldChainEta: logistics.coldChainEtaMinutes,
        corridorSummary: logistics.corridorSummary,
        nearestPartnerHub: logistics.nearestHubName,
        nearestHubLocality: logistics.nearestHubLocality,
        nearestHubPincode: logistics.nearestHubPincode,
        distanceToNearestHubKm: logistics.distanceToNearestHubKm,
        distanceToFlagshipKm: logistics.distanceToFlagshipKm,
        microNeighborhoods: logistics.microNeighborhoods,
        nearestSiblings: logistics.nearestSiblings,
      });

      const res = evaluateWesDoorwayGuard({
        geneticTestSlug: PRIMARY_WES_SLUG,
        locationSlug: slug,
        latitude: logistics.location.latitude,
        longitude: logistics.location.longitude,
        pincode: logistics.location.pincode,
        distanceToNearestHubKm: logistics.distanceToNearestHubKm,
        coldChainEta: logistics.coldChainEtaMinutes,
        corridorSummary: logistics.corridorSummary,
        metaTitle: localized.page.metaTitle,
        metaDescription: localized.page.metaDescription,
        h1: localized.page.h1,
        quickAnswer: localized.page.quickAnswer,
        faqCount: localized.page.faqs.length,
        nearestSiblingCount: logistics.nearestSiblings.length,
        microNeighborhoodCount: logistics.microNeighborhoods.length,
        exactPincodePartnersCount: logistics.exactPincodePartnersCount,
      });
      expect(res.isIndexable, `${slug}: ${res.reasons.join(', ')}`).toBe(true);
    }

    // Alias slug `pune-city` MUST NOT be indexable
    const aliasResult = evaluateWesDoorwayGuard({
      geneticTestSlug: PRIMARY_WES_SLUG,
      locationSlug: 'pune-city',
      latitude: 18.5204,
      longitude: 73.8567,
      pincode: '411001',
      distanceToNearestHubKm: 2,
      coldChainEta: '60–90 mins',
      corridorSummary: 'Pune corridor',
      metaTitle: 'WES in Pune City | Henotic Diagnostics',
      metaDescription: 'Book Whole Exome Sequencing in Pune City with doorstep EDTA pickup and ACMG reporting.',
      h1: 'Whole Exome Sequencing in Pune City',
      quickAnswer: baseData.page.quickAnswer,
      faqCount: 9,
      nearestSiblingCount: 5,
    });
    expect(aliasResult.isIndexable).toBe(false);

    // Variant × location multiplication MUST NOT be indexable
    const variantResult = evaluateWesDoorwayGuard({
      geneticTestSlug: 'trio-whole-exome-sequencing',
      locationSlug: 'kharghar',
      latitude: 19.04,
      longitude: 73.06,
      pincode: '410210',
      distanceToNearestHubKm: 1,
      coldChainEta: '30–45 mins',
      corridorSummary: 'Navi Mumbai corridor',
      metaTitle: 'Trio WES in Kharghar | Henotic Diagnostics',
      metaDescription: 'Book Trio Whole Exome Sequencing in Kharghar with doorstep EDTA pickup and ACMG reporting.',
      h1: 'Trio Whole Exome Sequencing in Kharghar',
      quickAnswer: baseData.page.quickAnswer,
      faqCount: 9,
      nearestSiblingCount: 5,
    });
    expect(variantResult.isIndexable).toBe(false);
  });

  it('builds machine-readable WES JSON-LD catalog and enforces strict PIN matching for Kharghar 410210', () => {
    const catalog = buildWesCatalogSchemaJsonLd() as {
      '@type': string;
      hasPart: Array<{ itemListElement: unknown[] }>;
    };
    expect(catalog['@type']).toBe('DataCatalog');
    expect(catalog.hasPart).toHaveLength(4);
    expect(catalog.hasPart[0].itemListElement).toHaveLength(3); // 3 packages
    expect(catalog.hasPart[1].itemListElement).toHaveLength(5); // 5 pillars
    expect(catalog.hasPart[2].itemListElement).toHaveLength(9); // 9 macro-hubs
    expect(catalog.hasPart[3].itemListElement).toHaveLength(STATIC_GENETIC_GUIDES.length);

    const strictKharghar = selectPartnersForPseo({
      serviceSlug: PRIMARY_WES_SLUG,
      regionSlug: 'navi-mumbai',
      locationSlug: 'kharghar',
      pincode: '410210',
      strictPincodeOnly: true,
      limit: 6,
    });
    expect(strictKharghar.length).toBeGreaterThanOrEqual(1);
    expect(strictKharghar.every((m) => m.partner.pincode === '410210')).toBe(true);
  });

  it('returns exactly 3 unique physical partner rate cards for all 349 localities & 9 macro-hubs while keeping L1 authority pages free of PartnerCenters', () => {
    const allLocalities = getAllCanonicalWesLocalities();
    expect(allLocalities.length).toBe(349);

    const tripletSignatures = new Set<string>();
    for (const loc of allLocalities) {
      const picked = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_WES_SLUG,
        regionSlug: loc.region,
        locationSlug: loc.slug,
        locationName: loc.name,
        pincode: loc.pincode,
        limit: 3,
      });
      expect(picked, loc.slug).toHaveLength(3);
      const ids = picked.map((p) => p.partner.masterId);
      expect(new Set(ids).size, `${loc.slug} unique ids`).toBe(3);
      tripletSignatures.add(ids.join(','));
    }
    expect(tripletSignatures.size).toBeGreaterThanOrEqual(40);

    // Exact-PIN localities must place exact-PIN center(s) first
    for (const [slug, region, pin] of [
      ['kharghar', 'navi-mumbai', '410210'],
      ['mangaon', 'raigad', '402104'],
      ['panvel', 'navi-mumbai', '410206'],
      ['kharadi', 'pune', '411014'],
      ['ghatkopar-west', 'central-suburbs', '400086'],
    ]) {
      const picked = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_WES_SLUG,
        regionSlug: region,
        locationSlug: slug,
        pincode: pin,
        limit: 3,
      });
      expect(picked, slug).toHaveLength(3);
      expect(picked[0].matchType, `${slug} matchType`).toBe('exact-pincode');
      expect(picked[0].partner.pincode, `${slug} pin`).toBe(pin);
    }

    // Non-exact-PIN localities must still receive 3 nearby physical centers
    for (const [slug, region, pin] of [
      ['karanjade', 'navi-mumbai', '410206'],
      ['taloja', 'navi-mumbai', '410208'],
      ['ulwe', 'navi-mumbai', '410206'],
      ['alibag', 'raigad', '402201'],
      ['bavdhan', 'pune', '411021'],
    ]) {
      const picked = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_WES_SLUG,
        regionSlug: region,
        locationSlug: slug,
        pincode: pin,
        limit: 3,
      });
      expect(picked, slug).toHaveLength(3);
      expect(new Set(picked.map((p) => p.partner.masterId)).size, slug).toBe(3);
    }

    // All 9 macro-hubs must return 3 distinct partner cards with unique combinations
    const macroSignatures = new Set<string>();
    for (const hub of WES_MACRO_REGIONS) {
      const picked = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_WES_SLUG,
        regionSlug: hub.primaryLegacyRegion,
        locationSlug: hub.slug,
        locationName: hub.name,
        pincode: hub.dispatchHubPincode,
        limit: 3,
      });
      expect(picked, hub.slug).toHaveLength(3);
      const ids = picked.map((p) => p.partner.masterId);
      expect(new Set(ids).size, `${hub.slug} unique ids`).toBe(3);
      macroSignatures.add(ids.join(','));
    }
    expect(macroSignatures.size).toBe(9);

    // L1 Service Authority Pages MUST NOT render PartnerCenters
    const root = process.cwd();
    for (const rel of [
      'src/app/services/genetic-testing/[geneticTestSlug]/page.tsx',
      'src/app/services/genetic-testing/page.tsx',
      'src/app/services/[service]/page.tsx',
    ]) {
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      expect(src, rel).not.toContain('<PartnerCenters');
      expect(src, rel).not.toContain("from '@/components/blocks/PartnerCenters'");
    }
  });
});
