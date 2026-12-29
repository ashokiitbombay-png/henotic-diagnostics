import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import {
  LIVER_CATALOG_BY_NAME,
  LIVER_CORE_PILLAR_SLUGS,
  LIVER_FIBROSIS_SUBHUB_CONTENT,
  LIVER_FIBROSCAN_CATALOG,
  LIVER_SHORTHAND_ALIASES,
  LIVER_SILO_BASE_PATH,
  LIVER_SUITES,
  LIVER_VARIANT_PAIRS,
  PRIMARY_LIVER_SLUG,
  STATIC_LIVER_FIBROSCAN_PAGES,
  STATIC_LIVER_TRUST_CONTENT,
  getLiverPageBySlug,
  type LiverPageData,
} from '@/config/liver-fibroscan';
import {
  mapServiceSlugToCategory,
  selectPartnersForPseo,
  selectUniqueLocationPartners,
} from '@/config/certified-partners';
import {
  buildLiverCatalogSchemaJsonLd,
  buildLiverHubSchemaGraph,
  buildLiverPageSchemaGraph,
} from '@/lib/pseo/schema-graph';
import { buildSitemapShardXml, listSitemapShards } from '@/lib/pseo/sitemaps';
import { resolveRouteAction } from '@/lib/pseo/route-action-cache';
import { resolvePathsForContent } from '@/lib/cache/nginx-purge';

const require = createRequire(import.meta.url);
const { pathToRegexp, compile } = require(
  path.join(process.cwd(), 'node_modules/next/dist/compiled/path-to-regexp'),
);

const ROOT = process.cwd();

const REQUIRED_10_PILLARS = [
  'liver-fibroscan',
  'liver-elastography',
  'fatty-liver-assessment',
  'fatty-liver-screening',
  'fatty-liver-scan',
  'liver-health-assessment',
  'liver-screening',
  'liver-stiffness-test',
  'cirrhosis-screening',
  'chronic-liver-disease-screening',
] as const;

function collectFiles(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectFiles(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) results.push(full);
  }
  return results;
}

describe('Liver Health → Liver Fibrosis Assessment & FibroScan® Nested Silo', () => {
  it('defines 107 verified protocols across 4 suites (33+33+21+20) with valid suite, alias & variant mappings', () => {
    expect(LIVER_FIBROSCAN_CATALOG).toHaveLength(107);
    const counts = LIVER_SUITES.map(
      (s) => LIVER_FIBROSCAN_CATALOG.filter((p) => p.category === s.filterKey).length,
    );
    expect(counts).toEqual([33, 33, 21, 20]);

    for (const suite of LIVER_SUITES) {
      expect(LIVER_CATALOG_BY_NAME.has(suite.primaryProcedureName), suite.primaryProcedureName).toBe(true);
      for (const param of suite.parameters) {
        expect(LIVER_CATALOG_BY_NAME.has(param.procedureName), param.procedureName).toBe(true);
      }
    }
    for (const [a, b] of Object.entries(LIVER_VARIANT_PAIRS)) {
      expect(LIVER_CATALOG_BY_NAME.has(a), `variant key ${a}`).toBe(true);
      expect(LIVER_CATALOG_BY_NAME.has(b), `variant val ${b}`).toBe(true);
    }
    for (const [alias, target] of Object.entries(LIVER_SHORTHAND_ALIASES)) {
      expect(LIVER_CATALOG_BY_NAME.has(target), `alias ${alias} -> ${target}`).toBe(true);
    }
  });

  it('defines 10 unique non-cannibalizing L3 pillars + L2.5 sub-hub with 3 full-bleed with-bg CDN images each', () => {
    expect(LIVER_CORE_PILLAR_SLUGS).toEqual(REQUIRED_10_PILLARS);
    const allPages = [LIVER_FIBROSIS_SUBHUB_CONTENT, ...STATIC_LIVER_FIBROSCAN_PAGES];

    const seenSlugs = new Set<string>();
    const seenTitles = new Set<string>();
    const seenH1s = new Set<string>();
    const seenDescs = new Set<string>();
    const seenQuick = new Set<string>();

    for (const p of allPages) {
      expect(seenSlugs.has(p.slug), `dup slug ${p.slug}`).toBe(false);
      expect(seenTitles.has(p.metaTitle), `dup metaTitle ${p.slug}`).toBe(false);
      expect(seenH1s.has(p.h1), `dup h1 ${p.slug}`).toBe(false);
      expect(seenDescs.has(p.metaDescription), `dup metaDescription ${p.slug}`).toBe(false);
      expect(seenQuick.has(p.quickAnswer), `dup quickAnswer ${p.slug}`).toBe(false);

      seenSlugs.add(p.slug);
      seenTitles.add(p.metaTitle);
      seenH1s.add(p.h1);
      seenDescs.add(p.metaDescription);
      seenQuick.add(p.quickAnswer);

      expect(p.metaTitle.length, `${p.slug} metaTitle len`).toBeLessThanOrEqual(65);
      expect(p.faqs.length, `${p.slug} faqs`).toBeGreaterThanOrEqual(6);
      expect(p.sections.length, `${p.slug} sections`).toBeGreaterThanOrEqual(3);
      expect(p.whoShouldBook.length, `${p.slug} whoShouldBook`).toBeGreaterThanOrEqual(4);
      expect(p.serpGallery).toHaveLength(3);

      const galleryUrls = new Set<string>();
      for (const img of p.serpGallery) {
        expect(img.url).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
        expect(img.url).not.toContain('no-bg');
        expect(img.url).toContain('with-bg');
        expect(img.caption.length).toBeGreaterThan(15);
        galleryUrls.add(img.url);
      }
      expect(galleryUrls.size, `${p.slug} 3 distinct SERP images`).toBe(3);
    }
  });

  it('has ZERO <main> tags, ZERO duplicate <footer> tags, ZERO GCS URLs, and ZERO retired partner names', () => {
    const files = [
      ...collectFiles(path.join(ROOT, 'src/config/liver-fibroscan')),
      ...collectFiles(path.join(ROOT, 'src/components/liver-fibroscan')),
      ...collectFiles(path.join(ROOT, 'src/app/services/liver-health')),
    ];
    expect(files.length).toBeGreaterThanOrEqual(15);

    const legacyBucket = ['storage', 'googleapis', 'com/wp-media-henoticbucket'].join('.');
    const retiredAv = ['av', 'scan'].join(' ');
    const retiredSv = ['sono', 'view'].join('');
    const retiredDr = ['prabha', 'ranjana'].join(' ');

    for (const file of files) {
      const text = fs.readFileSync(file, 'utf8');
      const stripped = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      expect(stripped, `${file} <main>`).not.toMatch(/<main[\s>]/i);
      expect(stripped, `${file} <footer>`).not.toMatch(/<footer[\s>]/i);
      expect(text, `${file} gcs bucket`).not.toContain(legacyBucket);
      expect(text.toLowerCase(), `${file} retired partner 1`).not.toContain(retiredAv);
      expect(text.toLowerCase(), `${file} retired partner 2`).not.toContain(retiredSv);
      expect(text.toLowerCase(), `${file} retired doctor name`).not.toContain(retiredDr);
    }
  });

  it('emits valid Schema.org @graph & DataCatalog JSON-LD with ImageGallery and 107 protocols', () => {
    const hubSchema = buildLiverHubSchemaGraph([]) as { '@graph': Array<Record<string, unknown>> };
    const hubTypes = hubSchema['@graph'].map((n) => n['@type']);
    expect(hubTypes).toContain('CollectionPage');
    expect(hubTypes).toContain('ImageGallery');
    expect(hubTypes).toContain('BreadcrumbList');
    expect(hubTypes).toContain('MedicalClinic');
    expect(hubTypes).toContain('ItemList');
    expect(hubTypes).toContain('FAQPage');

    const basePage = getLiverPageBySlug(PRIMARY_LIVER_SLUG)!;
    const data: LiverPageData = {
      routeSlug: PRIMARY_LIVER_SLUG,
      page: basePage,
      catalog: LIVER_FIBROSCAN_CATALOG,
      trust: STATIC_LIVER_TRUST_CONTENT,
      source: { page: 'static', catalog: 'static', trust: 'static' },
    };
    const pageSchema = buildLiverPageSchemaGraph({
      data,
      canonicalUrl: `https://www.henoticdiagnostics.com${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}`,
      breadcrumbs: [
        { name: 'Home', item: 'https://www.henoticdiagnostics.com/' },
        { name: 'Liver Fibrosis Assessment', item: `https://www.henoticdiagnostics.com${LIVER_SILO_BASE_PATH}` },
      ],
    }) as { '@graph': Array<Record<string, unknown>> };
    const pageTypes = pageSchema['@graph'].map((n) => n['@type']);
    expect(pageTypes).toContain('MedicalWebPage');
    expect(pageTypes).toContain('MedicalProcedure');
    expect(pageTypes).toContain('ImageGallery');
    expect(pageTypes).toContain('FAQPage');

    const catalogSchema = buildLiverCatalogSchemaJsonLd() as {
      hasPart: Array<{ numberOfItems: number }>;
    };
    expect(catalogSchema.hasPart[0].numberOfItems).toBe(107);
    expect(catalogSchema.hasPart[1].numberOfItems).toBe(10);
    expect(catalogSchema.hasPart[2].numberOfItems).toBe(9);
  });

  it('publishes services-liver-fibroscan.xml with >=3 <image:image> tags and all key localities', () => {
    expect(listSitemapShards()).toContain('services-liver-fibroscan.xml');
    const xml = buildSitemapShardXml('services-liver-fibroscan.xml') || '';
    expect(xml).toContain('/services/liver-health</loc>');
    expect(xml).toContain('/services/liver-health/liver-fibrosis-assessment</loc>');
    for (const slug of REQUIRED_10_PILLARS) {
      expect(xml).toContain(`/services/liver-health/liver-fibrosis-assessment/${slug}</loc>`);
    }
    expect(xml).toContain('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar</loc>');
    expect(xml).toContain('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/vashi</loc>');
    expect(xml).toContain('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/pune/baner</loc>');
    expect(xml).toContain('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/western-suburbs-mumbai/andheri</loc>');

    const urlBlocks = xml.split('<url>').slice(1);
    const pillarBlock = urlBlocks.find((b) =>
      b.includes('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan</loc>'),
    );
    expect(pillarBlock).toBeDefined();
    expect((pillarBlock!.match(/<image:image>/g) || []).length).toBeGreaterThanOrEqual(3);
    expect((pillarBlock!.match(/<image:caption>/g) || []).length).toBeGreaterThanOrEqual(3);
  });

  it('maps all 10 canonical liver slugs to fibroscan category and returns PIN-matched partners', () => {
    for (const slug of ['liver-fibrosis-assessment', ...REQUIRED_10_PILLARS]) {
      expect(mapServiceSlugToCategory(slug), slug).toBe('fibroscan');
    }
    for (const [regionSlug, locationSlug, pincode] of [
      ['navi-mumbai', 'kharghar', '410210'],
      ['navi-mumbai', 'vashi', '400703'],
      ['western-suburbs', 'andheri', '400058'],
      ['pune', 'baner', '411045'],
    ] as const) {
      const partners = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_LIVER_SLUG,
        regionSlug,
        locationSlug,
        pincode,
        limit: 3,
      });
      expect(partners.length, `${locationSlug} (${pincode})`).toBeGreaterThanOrEqual(1);
    }
    const khargharStrict = selectPartnersForPseo({
      serviceSlug: PRIMARY_LIVER_SLUG,
      regionSlug: 'navi-mumbai',
      locationSlug: 'kharghar',
      pincode: '410210',
      strictPincodeOnly: true,
      limit: 3,
    });
    expect(khargharStrict.length).toBeGreaterThanOrEqual(1);
    expect(khargharStrict.every((p) => p.partner.pincode === '410210')).toBe(true);
    expect(resolvePathsForContent('liver-fibroscan', '')).toContain('/services/liver-health/liver-fibrosis-assessment');
    expect(resolvePathsForContent('liver-fibroscan-page', 'cirrhosis-screening')).toEqual([
      '/services/liver-health/liver-fibrosis-assessment/cirrhosis-screening',
    ]);
  });

  it('redirects legacy /services/liver-tests/*, aliases & /mumbai/andheri in 1 hop 301', async () => {
    const mod = await import('../../../next.config');
    const nextConfig = (mod.default || mod) as {
      redirects: () => Promise<Array<{ source: string; destination: string; statusCode: number }>>;
    };
    const rules = await nextConfig.redirects();
    const compiled = rules.map((r) => {
      const keys: Array<{ name: string }> = [];
      return { ...r, keys, re: pathToRegexp(r.source, keys), toPath: compile(r.destination) };
    });
    const matchOnce = (pathname: string) => {
      for (const r of compiled) {
        const m = r.re.exec(pathname);
        if (!m) continue;
        const params: Record<string, string> = {};
        r.keys.forEach((k, idx) => {
          if (m[idx + 1] !== undefined) params[k.name] = m[idx + 1];
        });
        return { statusCode: r.statusCode, destination: r.toPath(params) as string };
      }
      return null;
    };

    const cases: Array<[string, string]> = [
      ['/services/liver-tests', '/services/liver-health/liver-fibrosis-assessment'],
      ['/services/liver-tests/fibroscan', '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan'],
      ['/services/fibroscan', '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan'],
      ['/services/liver-fibroscan', '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan'],
      ['/services/hepatic-elastography', '/services/liver-health/liver-fibrosis-assessment/liver-elastography'],
      ['/services/liver-tests/cirrhosis-screening/navi-mumbai/kharghar', '/services/liver-health/liver-fibrosis-assessment/cirrhosis-screening/navi-mumbai/kharghar'],
      ['/sitemaps/services-liver-tests.xml', '/sitemaps/services-liver-fibroscan.xml'],
      ['/api/schema/liver-tests', '/api/schema/liver-fibroscan'],
    ];

    for (const [src, expected] of cases) {
      const hop1 = matchOnce(src);
      expect(hop1, src).not.toBeNull();
      expect(hop1!.statusCode, src).toBe(301);
      expect(hop1!.destination, src).toBe(expected);
      expect(matchOnce(hop1!.destination), `${src} 2nd hop`).toBeNull();
    }

    expect(
      resolveRouteAction('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/mumbai/andheri'),
    ).toEqual({
      action: '301',
      destination: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/western-suburbs-mumbai/andheri',
    });
  }, 15000);
});
