import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GENERIC_CATEGORIES } from '@/config/taxonomy/generic-categories';
import {
  GENERIC_SILO_CATEGORIES,
  GENERIC_SILO_CATEGORY_SLUGS,
  GENERIC_SILO_SERVICES,
  STATIC_GENERIC_SILO_GUIDES,
  getGenericSiloService,
} from '@/config/generic-silos';
import {
  GENERIC_CATEGORY_SERP_GALLERIES,
  getSerpGalleryForCategory,
  isSerpGalleryCategorySlug,
} from '@/config/seo/serp-galleries';
import { getFAQsForService } from '@/config/faqs';
import { getPricingForService } from '@/config/pricing';
import { mapServiceSlugToCategory } from '@/config/certified-partners';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';

const ROOT = process.cwd();

const RETIRED_PARTNER_RE = new RegExp(
  [
    ['av', '\\s*', 'scan'].join(''),
    ['sono', 'view'].join(''),
    ['prabha', '\\s+', 'ranjana'].join(''),
  ].join('|'),
  'i',
);

describe('Phase 4 — Generic Authority Silos (4 Categories + 68 Unique Services + 4 Guides)', () => {
  it('defines all 4 generic categories with 3 distinct verified full-bleed CDN images each', () => {
    expect(GENERIC_SILO_CATEGORY_SLUGS).toEqual([
      'cardiology',
      'genomic-sequencing',
      'microbiome-testing',
      'urology-tests',
    ]);

    for (const slug of GENERIC_SILO_CATEGORY_SLUGS) {
      const cfg = GENERIC_SILO_CATEGORIES[slug];
      expect(cfg, slug).toBeDefined();
      expect(cfg.metaTitle.length, `${slug} metaTitle len`).toBeLessThanOrEqual(60);
      expect(cfg.metaDescription.length, `${slug} metaDescription len`).toBeLessThanOrEqual(155);
      expect(cfg.modalityComparisonRows.length, `${slug} comp rows`).toBeGreaterThanOrEqual(5);
      expect(cfg.prepProtocolCards.length, `${slug} prep cards`).toBe(4);
      expect(cfg.faqs.length, `${slug} faqs`).toBe(6);

      expect(isSerpGalleryCategorySlug(slug)).toBe(true);
      const gal = GENERIC_CATEGORY_SERP_GALLERIES[slug];
      expect(gal.images, `${slug} image count`).toHaveLength(3);
      const seen = new Set<string>();
      for (const img of gal.images) {
        expect(seen.has(img.url), `${slug} dup url ${img.url}`).toBe(false);
        seen.add(img.url);
        expect(img.url).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
        expect(img.url).not.toContain('storage.googleapis.com');
        expect(img.url).not.toMatch(/no[-_]?bg/i);
        expect(img.alt.length).toBeGreaterThan(15);
        expect(img.caption.length).toBeGreaterThan(15);
      }

      const localized = getSerpGalleryForCategory(slug, {
        keyword: cfg.h1,
        locationLabel: 'Kharghar',
      });
      expect(localized.images[0].alt).toContain('Kharghar');
    }
  });

  it('covers all 68 generic services with unique metadata, copy, indications, prep & FAQs', () => {
    const expectedSlugs = GENERIC_CATEGORIES.flatMap((c) => c.services);
    expect(expectedSlugs).toHaveLength(68);
    expect(GENERIC_SILO_SERVICES).toHaveLength(68);

    const titles = new Set<string>();
    const descs = new Set<string>();
    const h1s = new Set<string>();
    const quickAnswers = new Set<string>();

    for (const slug of expectedSlugs) {
      const profile = getGenericSiloService(slug);
      expect(profile, `missing profile for ${slug}`).toBeDefined();
      if (!profile) continue;

      expect(profile.metaTitle.length, `${slug} metaTitle len (${profile.metaTitle})`).toBeLessThanOrEqual(60);
      expect(profile.metaDescription.length, `${slug} metaDescription len (${profile.metaDescription})`).toBeLessThanOrEqual(155);
      expect(profile.metaDescription, `${slug} boilerplate check`).not.toContain('Looking for a reliable');
      expect(profile.quickAnswer, `${slug} quickAnswer`).not.toContain('Looking for a reliable');

      expect(titles.has(profile.metaTitle), `dup metaTitle: ${profile.metaTitle}`).toBe(false);
      expect(descs.has(profile.metaDescription), `dup metaDescription: ${profile.metaDescription}`).toBe(false);
      expect(h1s.has(profile.h1), `dup h1: ${profile.h1}`).toBe(false);
      expect(quickAnswers.has(profile.quickAnswer), `dup quickAnswer on ${slug}`).toBe(false);

      titles.add(profile.metaTitle);
      descs.add(profile.metaDescription);
      h1s.add(profile.h1);
      quickAnswers.add(profile.quickAnswer);

      expect(profile.clinicalIndications.length, `${slug} indications`).toBeGreaterThanOrEqual(4);
      expect(profile.preparationSteps.length, `${slug} prep`).toBeGreaterThanOrEqual(3);
      expect(profile.faqs, `${slug} faqs`).toHaveLength(4);

      const faqsFromHelper = getFAQsForService(slug, profile.displayName);
      expect(faqsFromHelper, `${slug} getFAQsForService count`).toHaveLength(6);
      expect(faqsFromHelper.slice(0, 4), `${slug} getFAQsForService parity`).toEqual(profile.faqs);
    }
  });

  it('defines 4 valid clinical comparison guides included in core.xml', () => {
    expect(STATIC_GENERIC_SILO_GUIDES).toHaveLength(4);
    const coreXml = buildSitemapShardXml('core.xml') || '';

    for (const g of STATIC_GENERIC_SILO_GUIDES) {
      expect(g.metaTitle.length, `${g.slug} metaTitle`).toBeLessThanOrEqual(60);
      expect(g.metaDescription.length, `${g.slug} metaDescription`).toBeLessThanOrEqual(155);
      expect(g.comparisonRows.length, `${g.slug} rows`).toBeGreaterThanOrEqual(5);
      expect(g.decisionCards.length, `${g.slug} cards`).toBeGreaterThanOrEqual(3);
      expect(g.sections.length, `${g.slug} sections`).toBeGreaterThanOrEqual(4);
      expect(g.faqs.length, `${g.slug} faqs`).toBeGreaterThanOrEqual(5);
      expect(g.heroImage).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
      expect(coreXml).toContain(`/guides/${g.slug}</loc>`);
    }
  });

  it('emits >=3 <image:image> entries with <image:caption> across all 4 upgraded XML shards', () => {
    for (const slug of GENERIC_SILO_CATEGORY_SLUGS) {
      const xml = buildSitemapShardXml(`services-${slug}.xml`) || '';
      expect(xml.length, `empty shard ${slug}`).toBeGreaterThan(200);
      const urlBlocks = xml.split('<url>').slice(1);
      const l2l3Blocks = urlBlocks.filter((b) => {
        const m = b.match(/<loc>([^<]+)<\/loc>/);
        if (!m) return false;
        const rel = m[1].replace(/^https:\/\/www\.henoticdiagnostics\.com/, '');
        return rel.split('/').filter(Boolean).length <= 3;
      });
      expect(l2l3Blocks.length, `${slug} L2/L3 entries`).toBeGreaterThanOrEqual(2);
      for (const block of l2l3Blocks) {
        const imgCount = (block.match(/<image:image>/g) || []).length;
        const capCount = (block.match(/<image:caption>/g) || []).length;
        expect(imgCount, `${slug} image count`).toBeGreaterThanOrEqual(3);
        expect(capCount, `${slug} caption count`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('keeps generic silo templates clean (no <main>, no PartnerCenters on L2/L3, no banned tokens)', () => {
    const stripComments = (code: string) =>
      code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

    const files = [
      'src/components/silos/generic/category-hub.tsx',
      'src/components/silos/generic/service.tsx',
      'src/components/silos/generic/region.tsx',
      'src/components/silos/generic/location.tsx',
      'src/components/silos/generic/SpecialtyInteractiveSuite.tsx',
      'src/components/silos/generic/SpecialtyServiceInteractiveBar.tsx',
      'src/lib/payload/generic-silos.ts',
      'src/config/generic-silos/categories.ts',
      'src/config/generic-silos/guides.ts',
      'src/config/generic-silos/services-part1.ts',
      'src/config/generic-silos/services-part2.ts',
    ];

    for (const rel of files) {
      const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      expect(raw, `${rel} storage bucket`).not.toContain('storage.googleapis.com');
      expect(raw, `${rel} retired partner`).not.toMatch(RETIRED_PARTNER_RE);
      expect(stripComments(raw), `${rel} <main>`).not.toMatch(/<main[\s>]/);
    }

    const l2Src = fs.readFileSync(path.join(ROOT, 'src/components/silos/generic/category-hub.tsx'), 'utf8');
    const l3Src = fs.readFileSync(path.join(ROOT, 'src/components/silos/generic/service.tsx'), 'utf8');
    const suiteSrc = fs.readFileSync(path.join(ROOT, 'src/components/silos/generic/SpecialtyInteractiveSuite.tsx'), 'utf8');
    const barSrc = fs.readFileSync(path.join(ROOT, 'src/components/silos/generic/SpecialtyServiceInteractiveBar.tsx'), 'utf8');
    expect(l2Src).not.toContain('PartnerCenters');
    expect(l3Src).not.toContain('PartnerCenters');
    expect(suiteSrc).not.toContain('PartnerCenters');
    expect(barSrc).not.toContain('PartnerCenters');
  });

  it('maintains 100% transparent pricing and non-default partner category parity across all 68 specialty services', () => {
    expect(GENERIC_SILO_SERVICES).toHaveLength(68);
    for (const svc of GENERIC_SILO_SERVICES) {
      const pricing = getPricingForService(svc.slug);
      expect(pricing, `missing pricing for ${svc.slug}`).toBeDefined();
      if (!pricing) continue;
      expect(pricing.henoticPrice, `${svc.slug} henoticPrice`).toBeGreaterThan(0);
      expect(pricing.marketPrice, `${svc.slug} marketPrice`).toBeGreaterThanOrEqual(pricing.henoticPrice);
      const expectedSavings = Math.round(
        ((pricing.marketPrice - pricing.henoticPrice) / pricing.marketPrice) * 100,
      );
      expect(pricing.savings, `${svc.slug} savings math`).toBe(expectedSavings);

      const partnerCat = mapServiceSlugToCategory(svc.slug);
      expect(partnerCat, `${svc.slug} partner category`).not.toBe('default');
      if (svc.category === 'urology-tests') expect(partnerCat, svc.slug).toBe('urology');
      else if (svc.category === 'cardiology') expect(partnerCat, svc.slug).toBe('2d-echo');
      else expect(partnerCat, svc.slug).toBe('blood-test');
    }
  });
});
