import { describe, expect, it } from 'vitest';
import {
  ALL_MRI_LOCALITY_SLUGS,
  MRI_COMPARISON_GUIDE,
  MRI_CORE_PILLAR_SLUGS,
  MRI_LEGACY_REDIRECT_MAP,
  MRI_MACRO_HUBS,
  MRI_REGION_ALIASES,
  MRI_REGION_SHARD_KEYS,
  MRI_SCAN_CATALOG,
  MRI_SILO_BASE_PATH,
  MRI_VARIANT_ALIAS_REDIRECT_MAP,
  PRIMARY_MRI_SLUG,
  STATIC_MRI_PAGES,
  STATIC_MRI_TRUST_CONTENT,
  getMriLocalitiesByShard,
  getMriLocationDetails,
  getMriPageBySlug,
  isMriAuthoritySlug,
  isMriPillarSlug,
  isMriSiloService,
  localizeMriPageData,
} from '@/config/mri-services';
import { computeMriLocalityLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateMriLocationGate } from '@/lib/pseo/doorway-guard';

describe('MRI Services 4-Level Physical Silo (/services/mri-services)', () => {
  it('consolidates all 39 legacy flat MRI URLs into 14 canonical non-cannibalizing pillars', () => {
    expect(MRI_SILO_BASE_PATH).toBe('/services/mri-services');
    expect(PRIMARY_MRI_SLUG).toBe('mri-scan');
    expect(MRI_CORE_PILLAR_SLUGS).toHaveLength(14);
    expect(Object.keys(MRI_LEGACY_REDIRECT_MAP)).toHaveLength(39);
    expect('mri-services' in MRI_LEGACY_REDIRECT_MAP).toBe(false);
    expect(Object.keys(MRI_VARIANT_ALIAS_REDIRECT_MAP).length).toBeGreaterThanOrEqual(25);

    for (const [oldSlug, dest] of Object.entries(MRI_LEGACY_REDIRECT_MAP)) {
      expect(dest.startsWith('/services/mri-services/'), oldSlug).toBe(true);
      const pillar = dest.replace('/services/mri-services/', '');
      expect(isMriPillarSlug(pillar), `${oldSlug} -> ${pillar}`).toBe(true);
    }

    expect(isMriPillarSlug('mri-scan')).toBe(true);
    expect(isMriPillarSlug('mri-head-neck-ent')).toBe(true);
    expect(isMriPillarSlug('mri-joints-msk')).toBe(true);
    expect(isMriPillarSlug('mri-abdomen-pelvis')).toBe(true);
    expect(isMriPillarSlug('blood-test')).toBe(false);
    expect(isMriAuthoritySlug('whole-body-mri')).toBe(true);
    expect(isMriSiloService('mri-services')).toBe(true);
  });

  it('maintains complete 92-examination MRI catalog with exact key tariffs (₹2,500–₹27,000)', () => {
    expect(MRI_SCAN_CATALOG).toHaveLength(92);
    const categories = new Set(MRI_SCAN_CATALOG.map((i) => i.category));
    expect(categories).toEqual(new Set(['Brain & Head', 'Spine', 'Joints', 'Abdomen & Pelvis']));

    const byName = new Map(MRI_SCAN_CATALOG.map((i) => [i.name, i.price]));
    expect(byName.get('MRI Brain Plain')).toBe(7700);
    expect(byName.get('MRI Brain with Contrast')).toBe(10700);
    expect(byName.get('MRI Lumbosacral Spine with Whole Spine Screening')).toBe(10200);
    expect(byName.get('MRI Both Hip Plain')).toBe(13500);
    expect(byName.get('MRI Multiparametric Prostate with Contrast')).toBe(11500);
    expect(byName.get('MRI Cardiac')).toBe(25000);
    expect(byName.get('MRI Whole Spine Dedicated')).toBe(23100);
    expect(byName.get('Whole Body MRI Plain')).toBe(27000);
    expect(byName.get('Whole Spine Screening (Add-On)')).toBe(2500);
    expect(byName.get('MRI Intravenous Contrast (Add-On)')).toBe(3000);

    for (const item of MRI_SCAN_CATALOG) {
      expect(item.price, item.name).toBeGreaterThanOrEqual(2500);
      expect(item.price, item.name).toBeLessThanOrEqual(27000);
    }
  });

  it('ensures unique SEO metadata, CDN-only URLs, in-center mode & rich clinical copy across all 14 pillars', () => {
    const titles = new Set<string>();
    const h1s = new Set<string>();
    const qas = new Set<string>();

    for (const page of STATIC_MRI_PAGES) {
      expect(page.metaTitle.length, page.slug).toBeLessThanOrEqual(65);
      expect(titles.has(page.metaTitle), `duplicate metaTitle: ${page.slug}`).toBe(false);
      titles.add(page.metaTitle);

      expect(h1s.has(page.h1), `duplicate h1: ${page.slug}`).toBe(false);
      h1s.add(page.h1);

      expect(qas.has(page.quickAnswer), `duplicate quickAnswer: ${page.slug}`).toBe(false);
      qas.add(page.quickAnswer);

      expect(page.collectionMode).toBe('center');
      expect(page.sections.length).toBeGreaterThanOrEqual(3);
      expect(page.faqs.length).toBeGreaterThanOrEqual(6);
      expect(page.primaryImage.url).toContain('https://cdn.henoticdiagnostics.com/');
      expect(page.primaryImage.url).not.toContain('storage.googleapis.com');
    }

    const trustJson = JSON.stringify(STATIC_MRI_TRUST_CONTENT);
    expect(trustJson).not.toContain('storage.googleapis.com');
    expect(trustJson.toLowerCase()).not.toContain('av scan');
  });

  it('covers 9 macro-hubs, 5 aliases, 8 shards & 349 localities with zero Pune Sion–Panvel leakage', () => {
    expect(MRI_MACRO_HUBS).toHaveLength(9);
    expect(Object.keys(MRI_REGION_ALIASES)).toHaveLength(5);
    expect(MRI_REGION_SHARD_KEYS).toHaveLength(8);
    expect(ALL_MRI_LOCALITY_SLUGS.length).toBe(349);

    let shardSum = 0;
    for (const shard of MRI_REGION_SHARD_KEYS) {
      shardSum += getMriLocalitiesByShard(shard).length;
    }
    expect(shardSum).toBe(349);

    const baner = getMriLocationDetails('baner');
    expect(baner).toBeDefined();
    const banerLogistics = computeMriLocalityLogistics('baner');
    expect(banerLogistics).not.toBeNull();
    expect(banerLogistics!.corridorSummary).not.toContain('Sion–Panvel');

    const basePage = getMriPageBySlug('mri-scan')!;
    const localized = localizeMriPageData(
      {
        routeSlug: 'mri-scan',
        page: basePage,
        catalog: MRI_SCAN_CATALOG,
        trust: STATIC_MRI_TRUST_CONTENT,
        source: { page: 'static', catalog: 'static', trust: 'static' },
      },
      {
        regionSlug: baner!.region,
        regionName: baner!.regionName,
        macroRegionSlug: banerLogistics!.macroRegionSlug,
        macroRegionName: banerLogistics!.macroRegionName,
        locationSlug: baner!.slug,
        locationName: baner!.name,
        pincode: baner!.pincode,
        latitude: baner!.latitude,
        longitude: baner!.longitude,
        coldChainEta: banerLogistics!.coldChainEtaMinutes,
        nearestPartnerHub: banerLogistics!.nearestHubName,
        distanceToNearestHubKm: banerLogistics!.distanceToNearestHubKm,
        corridorSummary: banerLogistics!.corridorSummary,
      },
    );
    expect(localized.page.metaTitle.length).toBeLessThanOrEqual(65);
    expect(JSON.stringify(localized.page)).not.toContain('Sion–Panvel');

    const gate = evaluateMriLocationGate({
      mriSlug: 'mri-scan',
      locationSlug: 'baner',
      isMacroHub: false,
      latitude: baner!.latitude,
      longitude: baner!.longitude,
      pincode: baner!.pincode,
      distanceToNearestHubKm: banerLogistics!.distanceToNearestHubKm,
      coldChainEta: banerLogistics!.coldChainEtaMinutes,
      corridorSummary: banerLogistics!.corridorSummary,
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: banerLogistics!.nearestSiblings.length,
      microNeighborhoodCount: banerLogistics!.microNeighborhoods.length,
      exactPincodePartnersCount: banerLogistics!.exactPincodePartnersCount,
    });
    expect(gate.isIndexable).toBe(true);

    const blockedVariant = evaluateMriLocationGate({
      mriSlug: 'mri-brain',
      locationSlug: 'baner',
    });
    expect(blockedVariant.isIndexable).toBe(false);
  });

  it('ships complete 14-row 3T vs 1.5T vs CT Scan comparison guide', () => {
    expect(MRI_COMPARISON_GUIDE.slug).toBe('3-tesla-mri-vs-1-5-tesla-mri-vs-ct-scan');
    expect(MRI_COMPARISON_GUIDE.comparisonRows).toHaveLength(14);
    expect(MRI_COMPARISON_GUIDE.decisionCards).toHaveLength(4);
    expect(MRI_COMPARISON_GUIDE.faqs).toHaveLength(6);
    expect(MRI_COMPARISON_GUIDE.heroImage).not.toContain('storage.googleapis.com');
  });
});
