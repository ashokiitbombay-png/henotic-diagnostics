import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  PET_CT_COMPARISON_GUIDE,
  PET_CT_CORE_PILLAR_SLUGS,
  PET_CT_DIRECTORY_CATEGORIES,
  PET_CT_MACRO_HUBS,
  PET_CT_SCAN_CATALOG,
  PET_CT_SILO_BASE_PATH,
  PET_CT_SUITES,
  PET_SCAN_ITEM_MAP,
  PET_SCAN_SHORTHAND_ALIASES,
  PRIMARY_PET_CT_SLUG,
  STATIC_PET_CT_PAGES,
  getAllCanonicalPetCtLocalities,
  localizePetCtPageData,
} from '@/config/pet-ct-scans';
import { STATIC_PET_CT_TRUST_CONTENT } from '@/config/pet-ct-scans/trust';
import { computePetCtLocalityLogistics } from '@/lib/pseo/haversine-hub';
import {
  computeTokenJaccardSimilarity,
  evaluatePetCtLocationGate,
} from '@/lib/pseo/quality-gate';
import {
  buildPetCtCatalogSchemaJsonLd,
  buildPetCtCategoryHubSchemaGraph,
  buildPetCtGuideSchemaGraph,
  buildPetCtPillarSchemaGraph,
} from '@/lib/pseo/schema-graph';
import { locationPairExists, macroRegionExists } from '@/lib/pseo/engine';
import { getRouteStatus } from '@/lib/queries/published-pages';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';
import { isSiloLocationEnabled, serviceLocationPath } from '@/lib/pseo/urls';

const ROOT = process.cwd();

function collectFiles(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectFiles(full, out);
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('PET-CT & Nuclear Medicine 5-Level Physical Silo (/services/pet-ct-scans)', () => {
  it('validates unified 63-protocol catalog (50 PET-CT + 13 Gamma/SPECT), categories, and shorthand aliases', () => {
    expect(PET_CT_SCAN_CATALOG).toHaveLength(63);
    for (const item of PET_CT_SCAN_CATALOG) {
      expect(item.price, item.name).toBeGreaterThan(0);
      expect(item.mrp, item.name).toBeGreaterThan(item.price);
    }
    for (const cat of PET_CT_DIRECTORY_CATEGORIES) {
      if (cat === 'All') continue;
      expect(
        PET_CT_SCAN_CATALOG.some((item) => item.category === cat),
        `category has >=1 protocol: ${cat}`,
      ).toBe(true);
    }
    for (const suite of PET_CT_SUITES) {
      expect(
        PET_SCAN_ITEM_MAP.has(suite.primaryScanName),
        `suite ${suite.id}: missing ${suite.primaryScanName}`,
      ).toBe(true);
    }
    for (const [alias, target] of Object.entries(PET_SCAN_SHORTHAND_ALIASES)) {
      expect(PET_SCAN_ITEM_MAP.has(target), `alias ${alias} -> ${target}`).toBe(true);
    }
  });

  it('provides 28 unique non-duplicate canonical pillars with 3-image SERP galleries and meta bounds', () => {
    expect(STATIC_PET_CT_PAGES).toHaveLength(28);
    expect(new Set(PET_CT_CORE_PILLAR_SLUGS).size).toBe(28);

    const titles = new Set<string>();
    const h1s = new Set<string>();
    const quickAnswers = new Set<string>();

    for (const p of STATIC_PET_CT_PAGES) {
      expect(p.metaTitle.length, `${p.slug} metaTitle len`).toBeLessThanOrEqual(65);
      expect(titles.has(p.metaTitle), `dup metaTitle ${p.metaTitle}`).toBe(false);
      expect(h1s.has(p.h1), `dup h1 ${p.h1}`).toBe(false);
      expect(quickAnswers.has(p.quickAnswer), `dup quickAnswer ${p.slug}`).toBe(false);
      titles.add(p.metaTitle);
      h1s.add(p.h1);
      quickAnswers.add(p.quickAnswer);

      expect(p.serpGallery, `${p.slug} serpGallery`).toHaveLength(3);
      for (const img of p.serpGallery) {
        expect(img.url, `${p.slug} img url`).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
        expect(img.alt.length, `${p.slug} img alt`).toBeGreaterThan(10);
        expect(img.caption.length, `${p.slug} img caption`).toBeGreaterThan(10);
      }

      expect(p.whoShouldBook.length, `${p.slug} whoShouldBook`).toBeGreaterThanOrEqual(4);
      expect(p.sections.length, `${p.slug} sections`).toBe(3);
      expect(p.faqs.length, `${p.slug} faqs`).toBeGreaterThanOrEqual(4);
      expect(PET_SCAN_ITEM_MAP.has(p.defaultQuickScan), `${p.slug} defaultQuickScan`).toBe(true);
      for (const name of p.highlightedScanNames) {
        expect(PET_SCAN_ITEM_MAP.has(name), `${p.slug} highlighted ${name}`).toBe(true);
      }
    }

    for (let i = 0; i < STATIC_PET_CT_PAGES.length; i++) {
      const a = STATIC_PET_CT_PAGES[i];
      const textA = `${a.h1} ${a.quickAnswer} ${a.sections.map((s) => s.body).join(' ')}`;
      for (let j = i + 1; j < STATIC_PET_CT_PAGES.length; j++) {
        const b = STATIC_PET_CT_PAGES[j];
        const textB = `${b.h1} ${b.quickAnswer} ${b.sections.map((s) => s.body).join(' ')}`;
        const sim = computeTokenJaccardSimilarity(textA, textB);
        expect(sim, `too similar: ${a.slug} vs ${b.slug} (${sim.toFixed(3)})`).toBeLessThan(0.55);
      }
    }
  });

  it('contains zero storage.googleapis.com URLs, zero retired partner tokens, zero <main> tags, and zero raw wa.me links', () => {
    const files = [
      ...collectFiles(path.join(ROOT, 'src/config/pet-ct-scans')),
      ...collectFiles(path.join(ROOT, 'src/components/pet-ct-scans')),
      ...collectFiles(path.join(ROOT, 'src/components/silos/pet-ct-scans')),
    ];
    expect(files.length).toBeGreaterThan(10);
    const retiredPartnerRe = new RegExp(
      [['av', '\\s*', 'scan'].join(''), ['sono', 'view'].join('')].join('|'),
      'i',
    );
    for (const file of files) {
      const txt = fs.readFileSync(file, 'utf8');
      expect(txt, `GCS URL in ${file}`).not.toContain('storage.googleapis.com');
      expect(txt, `retired partner in ${file}`).not.toMatch(retiredPartnerRe);
      expect(txt, `raw wa.me in ${file}`).not.toContain('wa.me/');
      if (file.endsWith('.tsx')) {
        expect(txt, `<main> tag in ${file}`).not.toMatch(/<main[\s>]/);
      }
    }
  });

  it('renders PartnerCenters strictly ONLY on L4/L5 location pages (never on L2 hub or L3 pillar)', () => {
    const hubSrc = fs.readFileSync(
      path.join(ROOT, 'src/components/silos/pet-ct-scans/hub.tsx'),
      'utf8',
    );
    const serviceSrc = fs.readFileSync(
      path.join(ROOT, 'src/components/silos/pet-ct-scans/service.tsx'),
      'utf8',
    );
    const locationSrc = fs.readFileSync(
      path.join(ROOT, 'src/components/silos/pet-ct-scans/location.tsx'),
      'utf8',
    );
    expect(hubSrc).not.toContain('PartnerCenters');
    expect(serviceSrc).not.toContain('PartnerCenters');
    expect(locationSrc).toContain('PartnerCenters');
    expect(locationSrc).toContain('uniqueTriplet');
  });

  it('keeps Pune PET-CT localization free of Sion–Panvel leakage and enforces doorway guard rules', () => {
    const puneLoc = computePetCtLocalityLogistics('ravet');
    expect(puneLoc).not.toBeNull();
    const localized = localizePetCtPageData(
      {
        routeSlug: 'dtpa-scan',
        page: STATIC_PET_CT_PAGES.find((p) => p.slug === 'dtpa-scan')!,
        catalog: PET_CT_SCAN_CATALOG,
        trust: STATIC_PET_CT_TRUST_CONTENT,
        source: { page: 'static', catalog: 'static', trust: 'static' },
      },
      {
        regionSlug: 'pune',
        regionName: 'Pune',
        macroRegionSlug: 'pune',
        macroRegionName: 'Pune',
        locationSlug: 'ravet',
        locationName: 'Ravet',
        pincode: puneLoc!.location.pincode,
        corridorSummary: puneLoc!.corridorSummary,
        nearestPartnerHub: puneLoc!.nearestHubName,
        distanceToNearestHubKm: puneLoc!.distanceToNearestHubKm,
      },
    );
    expect(JSON.stringify(localized.page)).not.toMatch(/sion[\s–-]*panvel/i);

    const validGate = evaluatePetCtLocationGate({
      petSlug: 'psma-pet-scan',
      locationSlug: 'kharghar',
      isMacroHub: false,
      latitude: 19.033,
      longitude: 73.065,
      pincode: '410210',
      distanceToNearestHubKm: 1.2,
      coldChainEta: 'Flagship Digital ToF PET-CT',
      corridorSummary: 'Direct Sector 15 Kharghar flagship access',
      metaTitle: 'PSMA PET Scan in Kharghar | Henotic',
      metaDescription: 'Book 68Ga-PSMA PET-CT scan in Kharghar at Henotic Diagnostics.',
      h1: 'PSMA PET Scan in Kharghar — Rates & Booking',
      quickAnswer: 'Book 68Ga-PSMA PET-CT near Kharghar with dual-MD reporting.',
      faqCount: 6,
      nearestSiblingCount: 5,
    });
    expect(validGate.isIndexable).toBe(true);

    const aliasGate = evaluatePetCtLocationGate({
      petSlug: 'pet-ct',
      locationSlug: 'pune-city',
      isMacroHub: true,
    });
    expect(aliasGate.isIndexable).toBe(false);

    const badSlugGate = evaluatePetCtLocationGate({
      petSlug: 'pet-scan',
      locationSlug: 'kharghar',
      isMacroHub: false,
    });
    expect(badSlugGate.isIndexable).toBe(false);
  });

  it('builds valid Schema.org JSON-LD graphs, 5-seg routing, and multi-<image:image> XML sitemap shards', () => {
    expect(PET_CT_MACRO_HUBS).toHaveLength(9);
    const locs = getAllCanonicalPetCtLocalities();
    expect(locs.length).toBeGreaterThanOrEqual(340);
    expect(locs.some((l) => l.slug === 'vashi-sector-17')).toBe(true);
    expect(locs.some((l) => l.slug === 'apmc-market-vashi')).toBe(true);

    for (const slug of PET_CT_CORE_PILLAR_SLUGS) {
      expect(isSiloLocationEnabled('pet-ct-scans', slug)).toBe(true);
    }

    expect(serviceLocationPath('pet-ct', 'navi-mumbai', 'kharghar')).toBe(
      `${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/navi-mumbai/kharghar`,
    );
    expect(serviceLocationPath('psma-pet-scan', 'navi-mumbai', 'kharghar')).toBe(
      `${PET_CT_SILO_BASE_PATH}/psma-pet-scan/navi-mumbai/kharghar`,
    );
    expect(macroRegionExists('pet-ct-scans', 'pet-ct', 'navi-mumbai')).toBe(true);
    expect(locationPairExists('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'vashi-sector-17')).toBe(true);
    expect(locationPairExists('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'apmc-market-vashi')).toBe(true);
    expect(getRouteStatus('pet-ct-scans', 'pet-ct', 'pune', 'vashi')).toBeNull();

    const hubSchema = buildPetCtCategoryHubSchemaGraph([{ question: 'Q', answer: 'A' }]);
    expect(hubSchema['@context']).toBe('https://schema.org');
    expect(JSON.stringify(hubSchema)).not.toContain('storage.googleapis.com');

    const guideSchema = buildPetCtGuideSchemaGraph(PET_CT_COMPARISON_GUIDE);
    expect(JSON.stringify(guideSchema)).not.toContain('storage.googleapis.com');

    const pillarSchema = buildPetCtPillarSchemaGraph({
      data: {
        routeSlug: 'pet-ct',
        page: STATIC_PET_CT_PAGES[0],
        catalog: PET_CT_SCAN_CATALOG,
        trust: STATIC_PET_CT_TRUST_CONTENT,
        source: { page: 'static', catalog: 'static', trust: 'static' },
      },
      canonicalUrl: `https://www.henoticdiagnostics.com${PET_CT_SILO_BASE_PATH}/pet-ct`,
      breadcrumbs: [{ name: 'Home', item: 'https://www.henoticdiagnostics.com/' }],
    });
    const pillarJson = JSON.stringify(pillarSchema);
    expect(pillarJson).toContain('MedicalProcedure');
    expect(pillarJson).toContain('ImageGallery');
    expect(pillarJson).not.toContain('storage.googleapis.com');

    const catalogJsonLd = buildPetCtCatalogSchemaJsonLd();
    expect(catalogJsonLd['@type']).toBe('DataCatalog');
    expect(JSON.stringify(catalogJsonLd)).not.toContain('storage.googleapis.com');

    const petXml = buildSitemapShardXml('services-pet-ct-scans.xml') || '';
    expect(petXml).toContain('<loc>https://www.henoticdiagnostics.com/services/pet-ct-scans</loc>');
    expect(petXml).toContain('<loc>https://www.henoticdiagnostics.com/services/pet-ct-scans/pet-ct/navi-mumbai</loc>');
    expect(petXml).toContain('<loc>https://www.henoticdiagnostics.com/services/pet-ct-scans/pet-ct/navi-mumbai/vashi-sector-17</loc>');
    expect(petXml).toContain('<loc>https://www.henoticdiagnostics.com/services/pet-ct-scans/psma-pet-scan/navi-mumbai/kharghar</loc>');
    expect(petXml).toContain('<image:caption>');
    const imageTagCount = (petXml.match(/<image:image>/g) || []).length;
    expect(imageTagCount).toBeGreaterThanOrEqual(80);
    expect(petXml).not.toContain('storage.googleapis.com');
  });
});
