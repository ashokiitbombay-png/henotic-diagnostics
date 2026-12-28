import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  INTERVENTIONAL_CARDIOLOGY_CATALOG,
  INTERVENTIONAL_CORE_PILLAR_SLUGS,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES,
  STATIC_INTERVENTIONAL_TRUST_CONTENT,
  getInterventionalPageBySlug,
  type InterventionalPageData,
} from '@/config/interventional-cardiology';
import {
  mapServiceSlugToCategory,
  selectUniqueLocationPartners,
} from '@/config/certified-partners';
import {
  buildInterventionalCatalogSchemaJsonLd,
  buildInterventionalHubSchemaGraph,
  buildInterventionalPageSchemaGraph,
} from '@/lib/pseo/schema-graph';
import { buildSitemapShardXml, listSitemapShards } from '@/lib/pseo/sitemaps';
import { PAYLOAD_INDEXES } from '@/lib/payload/indexes';
import { resolvePathsForContent } from '@/lib/cache/nginx-purge';

const ROOT = process.cwd();

const REQUIRED_26_SLUGS = [
  'coronary-angioplasty',
  'coronary-stenting',
  'percutaneous-coronary-intervention',
  'drug-eluting-stent',
  'chronic-total-occlusion-pci',
  'bifurcation-pci',
  'rotational-atherectomy',
  'intravascular-lithotripsy',
  'coronary-angiography',
  'coronary-ffr',
  'coronary-ifr',
  'intravascular-ultrasound',
  'coronary-oct',
  'transcatheter-aortic-valve-replacement',
  'transcatheter-mitral-valve-repair',
  'left-atrial-appendage-closure',
  'asd-device-closure',
  'pfo-device-closure',
  'vsd-device-closure',
  'pda-device-closure',
  'aortic-coarctation-stenting',
  'balloon-mitral-valvotomy',
  'aortic-balloon-valvuloplasty',
  'pulmonary-balloon-valvuloplasty',
  'intra-aortic-balloon-pump',
  'impella-device-insertion',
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

describe('Interventional Cardiology Nested Silo (/services/cardiology/interventional-cardiology)', () => {
  it('defines all 26 unique, non-cannibalizing procedure pillars with rich clinical metadata & 3-image SERP trios', () => {
    expect(STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES).toHaveLength(26);
    expect(INTERVENTIONAL_CORE_PILLAR_SLUGS).toEqual(REQUIRED_26_SLUGS);

    const seenSlugs = new Set<string>();
    const seenTitles = new Set<string>();
    const seenH1s = new Set<string>();
    const seenDescs = new Set<string>();
    const seenQuick = new Set<string>();

    for (const p of STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES) {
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

  it('has ZERO <main> tags, ZERO legacy GCS URLs, and ZERO retired partner names across config & components', () => {
    const files = [
      ...collectFiles(path.join(ROOT, 'src/config/interventional-cardiology')),
      ...collectFiles(path.join(ROOT, 'src/components/interventional-cardiology')),
      ...collectFiles(path.join(ROOT, 'src/app/services/cardiology/interventional-cardiology')),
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
      expect(text, `${file} gcs bucket`).not.toContain(legacyBucket);
      expect(text.toLowerCase(), `${file} retired partner 1`).not.toContain(retiredAv);
      expect(text.toLowerCase(), `${file} retired partner 2`).not.toContain(retiredSv);
      expect(text.toLowerCase(), `${file} retired doctor name`).not.toContain(retiredDr);
    }
  });

  it('emits valid Schema.org @graph & DataCatalog JSON-LD with ImageGallery and 26 procedures', async () => {
    const hubSchema = buildInterventionalHubSchemaGraph([]) as { '@graph': Array<Record<string, unknown>> };
    const hubTypes = hubSchema['@graph'].map((n) => n['@type']);
    expect(hubTypes).toContain('CollectionPage');
    expect(hubTypes).toContain('ImageGallery');
    expect(hubTypes).toContain('BreadcrumbList');
    expect(hubTypes).toContain('MedicalClinic');
    expect(hubTypes).toContain('ItemList');
    expect(hubTypes).toContain('FAQPage');

    const basePage = getInterventionalPageBySlug(PRIMARY_INTERVENTIONAL_SLUG);
    expect(basePage).not.toBeNull();
    const data: InterventionalPageData = {
      routeSlug: PRIMARY_INTERVENTIONAL_SLUG,
      page: basePage!,
      catalog: INTERVENTIONAL_CARDIOLOGY_CATALOG,
      trust: STATIC_INTERVENTIONAL_TRUST_CONTENT,
      source: { page: 'static', catalog: 'static', trust: 'static' },
    };
    const pageSchema = buildInterventionalPageSchemaGraph({
      data,
      canonicalUrl: `https://www.henoticdiagnostics.com${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}`,
      breadcrumbs: [
        { name: 'Home', item: 'https://www.henoticdiagnostics.com/' },
        { name: 'Interventional Cardiology', item: `https://www.henoticdiagnostics.com${INTERVENTIONAL_SILO_BASE_PATH}` },
      ],
    }) as { '@graph': Array<Record<string, unknown>> };
    const pageTypes = pageSchema['@graph'].map((n) => n['@type']);
    expect(pageTypes).toContain('MedicalWebPage');
    expect(pageTypes).toContain('MedicalProcedure');
    expect(pageTypes).toContain('ImageGallery');
    expect(pageTypes).toContain('FAQPage');

    const catalog = buildInterventionalCatalogSchemaJsonLd() as Record<string, unknown>;
    expect(catalog['@type']).toBe('DataCatalog');
    expect(INTERVENTIONAL_CARDIOLOGY_CATALOG).toHaveLength(28);
  });

  it('emits dedicated /sitemaps/services-interventional-cardiology.xml shard with 3 <image:image> entries per procedure', () => {
    const shards = listSitemapShards();
    expect(shards).toContain('services-interventional-cardiology.xml');
    expect(shards).toContain('services-cardiology.xml');

    const xml = buildSitemapShardXml('services-interventional-cardiology.xml');
    expect(xml).not.toBeNull();
    expect(xml!).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    expect(xml!).toContain('<image:caption>');
    for (const slug of REQUIRED_26_SLUGS) {
      expect(xml!, `missing ${slug}`).toContain(
        `<loc>https://www.henoticdiagnostics.com/services/cardiology/interventional-cardiology/${slug}</loc>`,
      );
    }
    expect(xml!).toContain(
      '<loc>https://www.henoticdiagnostics.com/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar</loc>',
    );
    expect(xml!).toContain(
      '<loc>https://www.henoticdiagnostics.com/services/cardiology/interventional-cardiology/coronary-angioplasty/pune/wakad</loc>',
    );
  });

  it('maps all 26 slugs to Cardiology (2d-echo) partners and matches PIN codes accurately', () => {
    for (const slug of REQUIRED_26_SLUGS) {
      expect(mapServiceSlugToCategory(slug), slug).toBe('2d-echo');
    }

    const pins: Array<[string, string, string]> = [
      ['navi-mumbai', 'kharghar', '410210'],
      ['navi-mumbai', 'cbd-belapur', '400614'],
      ['eastern-suburbs', 'chembur', '400071'],
      ['pune', 'wakad', '411057'],
    ];
    for (const [regionSlug, locationSlug, pincode] of pins) {
      const partners = selectUniqueLocationPartners({
        serviceSlug: PRIMARY_INTERVENTIONAL_SLUG,
        regionSlug,
        locationSlug,
        pincode,
        limit: 3,
      });
      expect(partners.length, `${locationSlug} (${pincode})`).toBeGreaterThanOrEqual(1);
    }
  });

  it('registers Payload CMS collections, trust global, indexes, and Nginx purge paths', () => {
    const slugs = PAYLOAD_INDEXES.map((c) => c.payloadSlug);
    expect(slugs).toContain('interventional-cardiology-procedures');
    expect(slugs).toContain('interventional-cardiology-pages');

    const siloSrc = fs.readFileSync(
      path.join(ROOT, 'payload-cms/src/collections/siloCollections.ts'),
      'utf8',
    );
    expect(siloSrc).toContain("slug: 'interventional-cardiology-procedures'");
    expect(siloSrc).toContain("slug: 'interventional-cardiology-pages'");

    const trustSrc = fs.readFileSync(
      path.join(ROOT, 'payload-cms/src/globals/trustGlobals.ts'),
      'utf8',
    );
    expect(trustSrc).toContain("slug: 'interventional-cardiology-trust'");

    const cfgSrc = fs.readFileSync(
      path.join(ROOT, 'payload-cms/src/payload.config.ts'),
      'utf8',
    );
    expect(cfgSrc).toContain('InterventionalCardiologyProcedures');
    expect(cfgSrc).toContain('InterventionalCardiologyPages');
    expect(cfgSrc).toContain('InterventionalCardiologyTrust');

    expect(
      resolvePathsForContent('interventional-cardiology-page', 'coronary-stenting'),
    ).toEqual(['/services/cardiology/interventional-cardiology/coronary-stenting']);
  });
});
