import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CT_CATEGORIES,
  CT_COMPARISON_GUIDE,
  CT_CORE_PILLAR_SLUGS,
  CT_MACRO_HUBS,
  CT_SCAN_CATALOG,
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  SCAN_ITEM_MAP,
  SCAN_SHORTHAND_ALIASES,
  STATIC_CT_PAGES,
  getAllCanonicalCtLocalities,
  localizeCtPageData,
} from '@/config/ct-scans';
import { STATIC_CT_TRUST_CONTENT } from '@/config/ct-scans/trust';
import { computeCtLocalityLogistics } from '@/lib/pseo/haversine-hub';
import {
  computeTokenJaccardSimilarity,
  evaluateCtLocationGate,
} from '@/lib/pseo/quality-gate';
import {
  buildCtCatalogSchemaJsonLd,
  buildCtCategoryHubSchemaGraph,
  buildCtGuideSchemaGraph,
  buildCtPillarSchemaGraph,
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

describe('CT Scan Services 5-Level Physical Silo (/services/ct-scans)', () => {
  it('validates unified 89-scan catalog, category examples, and shorthand aliases', () => {
    expect(CT_SCAN_CATALOG.length).toBeGreaterThanOrEqual(80);
    for (const item of CT_SCAN_CATALOG) {
      expect(item.price, item.name).toBeGreaterThan(0);
      expect(item.mrp, item.name).toBeGreaterThan(item.price);
    }
    for (const cat of CT_CATEGORIES) {
      for (const ex of cat.examples) {
        expect(SCAN_ITEM_MAP.has(ex), `${cat.id}: missing ${ex}`).toBe(true);
      }
    }
    for (const [alias, target] of Object.entries(SCAN_SHORTHAND_ALIASES)) {
      expect(SCAN_ITEM_MAP.has(target), `alias ${alias} -> ${target}`).toBe(true);
    }
  });

  it('provides 27 unique non-duplicate canonical CT pillars with valid highlighted scans and meta bounds', () => {
    expect(STATIC_CT_PAGES).toHaveLength(27);
    expect(new Set(CT_CORE_PILLAR_SLUGS).size).toBe(27);

    const titles = new Set<string>();
    const h1s = new Set<string>();
    const quickAnswers = new Set<string>();

    for (const p of STATIC_CT_PAGES) {
      expect(p.metaTitle.length, `${p.slug} metaTitle len`).toBeLessThanOrEqual(65);
      expect(titles.has(p.metaTitle), `dup metaTitle ${p.metaTitle}`).toBe(false);
      expect(h1s.has(p.h1), `dup h1 ${p.h1}`).toBe(false);
      expect(quickAnswers.has(p.quickAnswer), `dup quickAnswer ${p.slug}`).toBe(false);
      titles.add(p.metaTitle);
      h1s.add(p.h1);
      quickAnswers.add(p.quickAnswer);

      expect(p.whoShouldBook.length, `${p.slug} whoShouldBook`).toBeGreaterThanOrEqual(4);
      expect(p.sections.length, `${p.slug} sections`).toBe(3);
      expect(p.faqs.length, `${p.slug} faqs`).toBeGreaterThanOrEqual(4);
      expect(SCAN_ITEM_MAP.has(p.defaultQuickScan), `${p.slug} defaultQuickScan`).toBe(true);
      for (const name of p.highlightedScanNames) {
        expect(SCAN_ITEM_MAP.has(name), `${p.slug} highlighted ${name}`).toBe(true);
      }
    }

    // Pairwise Jaccard similarity check across all 27 pillars
    for (let i = 0; i < STATIC_CT_PAGES.length; i++) {
      const a = STATIC_CT_PAGES[i];
      const textA = `${a.h1} ${a.quickAnswer} ${a.sections.map((s) => s.body).join(' ')}`;
      for (let j = i + 1; j < STATIC_CT_PAGES.length; j++) {
        const b = STATIC_CT_PAGES[j];
        const textB = `${b.h1} ${b.quickAnswer} ${b.sections.map((s) => s.body).join(' ')}`;
        const sim = computeTokenJaccardSimilarity(textA, textB);
        expect(sim, `too similar: ${a.slug} vs ${b.slug} (${sim.toFixed(3)})`).toBeLessThan(0.55);
      }
    }
  });

  it('contains zero storage.googleapis.com URLs, zero retired partner tokens, and zero <main> tags in CT silo files', () => {
    const files = [
      ...collectFiles(path.join(ROOT, 'src/config/ct-scans')),
      ...collectFiles(path.join(ROOT, 'src/components/ct-scans')),
      ...collectFiles(path.join(ROOT, 'src/components/silos/ct-scans')),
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
      if (file.endsWith('.tsx')) {
        expect(txt, `<main> tag in ${file}`).not.toMatch(/<main[\s>]/);
      }
    }
  });

  it('keeps Pune CT localization free of Sion–Panvel leakage and enforces doorway guard rules', () => {
    const puneLoc = computeCtLocalityLogistics('ravet');
    expect(puneLoc).not.toBeNull();
    const localized = localizeCtPageData(
      {
        routeSlug: 'ct-brain',
        page: STATIC_CT_PAGES.find((p) => p.slug === 'ct-brain')!,
        catalog: CT_SCAN_CATALOG,
        trust: STATIC_CT_TRUST_CONTENT,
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

    // Valid L5 check passes
    const validGate = evaluateCtLocationGate({
      ctSlug: 'hrct-chest',
      locationSlug: 'kharghar',
      isMacroHub: false,
      latitude: 19.033,
      longitude: 73.065,
      pincode: '410210',
      distanceToNearestHubKm: 1.2,
      coldChainEta: 'Flagship 128-Slice CT',
      corridorSummary: 'Direct Sector 15 Kharghar flagship access',
      metaTitle: 'HRCT Chest in Kharghar | Henotic',
      metaDescription: 'Book 128-slice HRCT Chest in Kharghar from ₹4,500 at Henotic Diagnostics.',
      h1: 'HRCT Chest in Kharghar — 128-Slice MDCT',
      quickAnswer: 'HRCT Chest Plain starts at ₹4,500 in Kharghar with same-day DICOM.',
      faqCount: 6,
      nearestSiblingCount: 5,
    });
    expect(validGate.isIndexable).toBe(true);

    // Alias blocked
    const aliasGate = evaluateCtLocationGate({
      ctSlug: 'ct-scan',
      locationSlug: 'pune-city',
      isMacroHub: true,
    });
    expect(aliasGate.isIndexable).toBe(false);

    // Disallowed non-canonical slug blocked
    const badSlugGate = evaluateCtLocationGate({
      ctSlug: 'brain-ct-scan',
      locationSlug: 'kharghar',
      isMacroHub: false,
    });
    expect(badSlugGate.isIndexable).toBe(false);
  });

  it('builds valid Schema.org JSON-LD graphs and publishes 5-segment URLs in XML sitemap shards', () => {
    expect(CT_MACRO_HUBS).toHaveLength(9);
    expect(getAllCanonicalCtLocalities().length).toBeGreaterThanOrEqual(340);

    for (const slug of CT_CORE_PILLAR_SLUGS) {
      expect(isSiloLocationEnabled('ct-scans', slug)).toBe(true);
    }

    expect(serviceLocationPath('ct-scan', 'navi-mumbai', 'kharghar')).toBe(
      `${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/navi-mumbai/kharghar`,
    );
    expect(serviceLocationPath('hrct-chest', 'navi-mumbai', 'kharghar')).toBe(
      `${CT_SILO_BASE_PATH}/hrct-chest/navi-mumbai/kharghar`,
    );
    expect(macroRegionExists('ct-scans', 'ct-scan', 'navi-mumbai')).toBe(true);
    expect(locationPairExists('ct-scans', 'hrct-chest', 'navi-mumbai', 'kharghar')).toBe(true);
    expect(getRouteStatus('ct-scans', 'ct-scan', 'pune', 'vashi')).toBeNull();

    const hubSchema = buildCtCategoryHubSchemaGraph([{ question: 'Q', answer: 'A' }]);
    expect(hubSchema['@context']).toBe('https://schema.org');
    expect(JSON.stringify(hubSchema)).not.toContain('storage.googleapis.com');

    const guideSchema = buildCtGuideSchemaGraph(CT_COMPARISON_GUIDE);
    expect(JSON.stringify(guideSchema)).not.toContain('storage.googleapis.com');

    const pillarSchema = buildCtPillarSchemaGraph({
      data: {
        routeSlug: 'ct-scan',
        page: STATIC_CT_PAGES[0],
        catalog: CT_SCAN_CATALOG,
        trust: STATIC_CT_TRUST_CONTENT,
        source: { page: 'static', catalog: 'static', trust: 'static' },
      },
      canonicalUrl: `https://www.henoticdiagnostics.com${CT_SILO_BASE_PATH}/ct-scan`,
      breadcrumbs: [{ name: 'Home', item: 'https://www.henoticdiagnostics.com/' }],
    });
    expect(JSON.stringify(pillarSchema)).toContain('MedicalProcedure');
    expect(JSON.stringify(pillarSchema)).not.toContain('storage.googleapis.com');

    const catalogJsonLd = buildCtCatalogSchemaJsonLd();
    expect(catalogJsonLd['@type']).toBe('DataCatalog');
    expect(JSON.stringify(catalogJsonLd)).not.toContain('storage.googleapis.com');

    const ctXml = buildSitemapShardXml('services-ct-scans.xml') || '';
    expect(ctXml).toContain('<loc>https://www.henoticdiagnostics.com/services/ct-scans</loc>');
    expect(ctXml).toContain('<loc>https://www.henoticdiagnostics.com/services/ct-scans/ct-scan/navi-mumbai</loc>');
    expect(ctXml).toContain('<loc>https://www.henoticdiagnostics.com/services/ct-scans/ct-scan/navi-mumbai/kharghar</loc>');
    expect(ctXml).toContain('<loc>https://www.henoticdiagnostics.com/services/ct-scans/hrct-chest/navi-mumbai/kharghar</loc>');
    expect(ctXml).not.toContain('storage.googleapis.com');
  });
});
