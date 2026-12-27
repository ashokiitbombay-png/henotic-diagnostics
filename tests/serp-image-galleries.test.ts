import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SILO_CATEGORY_SLUGS } from '@/config/taxonomy/generic-categories';
import {
  SILO_SERP_GALLERIES,
  buildOpenGraphSerpImages,
  buildSerpGalleryJsonLd,
  getSerpGalleryForSilo,
  type SerpGallerySiloSlug,
} from '@/config/seo/serp-galleries';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';

const ROOT = process.cwd();

const AUTHORITY_PAGE_FILES = [
  'src/components/health-checkup/HealthCheckupAuthorityPage.tsx',
  'src/components/mri-services/MriAuthorityPage.tsx',
  'src/components/ct-scans/CtAuthorityPage.tsx',
  'src/components/ultrasound-scan/UltrasoundAuthorityPage.tsx',
  'src/components/pregnancy-scan/PregnancyAuthorityPage.tsx',
  'src/components/nipt-test/NiptAuthorityPage.tsx',
  'src/components/dexa-scan/DexaAuthorityPage.tsx',
  'src/components/allergy-test/AllergyAuthorityPage.tsx',
  'src/components/pathology-test/PathologyAuthorityPage.tsx',
  'src/components/doppler-scan/DopplerAuthorityPage.tsx',
  'src/components/breast-imaging/BreastAuthorityPage.tsx',
  'src/components/womens-fertility/FertilityAuthorityPage.tsx',
  'src/components/diagnostic-center/DiagnosticAuthorityPage.tsx',
  'src/components/liquid-biopsy/LiquidBiopsyAuthorityPage.tsx',
  'src/components/wes-test/WesAuthorityPage.tsx',
];

const RETIRED_PARTNER_RE = new RegExp(
  [['av', '\\s*', 'scan'].join(''), ['sono', 'view'].join('')].join('|'),
  'i',
);

describe('Phase 3 — 3-Image Google Organic SERP Gallery Rollout (16/16 Silos)', () => {
  it('covers all 15 non-PET-CT silos in SILO_SERP_GALLERIES (16/16 together with pet-ct-scans)', () => {
    const nonPetSilos = SILO_CATEGORY_SLUGS.filter((s) => s !== 'pet-ct-scans');
    expect(nonPetSilos).toHaveLength(15);
    expect(Object.keys(SILO_SERP_GALLERIES).sort()).toEqual([...nonPetSilos].sort());
  });

  it('defines 3 distinct verified images per silo with zero legacy bucket URLs or retired partners', () => {
    const registrySrc = fs.readFileSync(
      path.join(ROOT, 'src/config/seo/serp-galleries.ts'),
      'utf8',
    );
    expect(registrySrc).not.toContain('storage.googleapis.com');
    expect(registrySrc).not.toMatch(RETIRED_PARTNER_RE);

    const componentSrc = fs.readFileSync(
      path.join(ROOT, 'src/components/seo/SerpImageGalleryStrip.tsx'),
      'utf8',
    );
    expect(componentSrc).not.toContain('storage.googleapis.com');
    expect(componentSrc).not.toMatch(/<main[\s>]/);

    for (const [slug, cfg] of Object.entries(SILO_SERP_GALLERIES) as Array<
      [SerpGallerySiloSlug, (typeof SILO_SERP_GALLERIES)[SerpGallerySiloSlug]]
    >) {
      expect(cfg.images, `${slug} count`).toHaveLength(3);
      const urls = new Set<string>();
      for (const img of cfg.images) {
        expect(urls.has(img.url), `${slug} dup url ${img.url}`).toBe(false);
        urls.add(img.url);
        expect(img.alt.length, `${slug} alt`).toBeGreaterThan(15);
        expect(img.caption.length, `${slug} caption`).toBeGreaterThan(15);
        if (img.url.startsWith('/images/')) {
          const diskPath = path.join(ROOT, 'public', img.url.replace(/^\/+/, ''));
          expect(fs.existsSync(diskPath), `missing local file ${diskPath}`).toBe(true);
        } else {
          expect(img.url, `${slug} cdn`).toMatch(/^https:\/\/cdn\.henoticdiagnostics\.com\//);
        }
      }
    }
  });

  it('builds localized galleries, deduplicated >=3 openGraph.images, and ImageGallery JSON-LD', () => {
    const localized = getSerpGalleryForSilo('mri-services', {
      keyword: 'MRI Brain',
      locationLabel: 'Kharghar',
      primaryImageOverride: {
        url: 'https://cdn.henoticdiagnostics.com/MRI%20SCAN/Content/brain-no-bg.webp',
        alt: 'No-bg graphic',
      },
    });
    // no-bg override is ignored so slot 0 remains full-bleed
    expect(localized.images[0].url).not.toContain('no-bg');
    expect(localized.images[0].alt).toContain('MRI Brain in Kharghar');

    const og = buildOpenGraphSerpImages(localized.images);
    expect(og.length).toBeGreaterThanOrEqual(3);
    expect(new Set(og.map((o) => o.url)).size).toBe(og.length);

    const jsonLd = buildSerpGalleryJsonLd(
      'https://www.henoticdiagnostics.com/services/mri-services/mri-brain',
      localized.heading,
      localized.images,
    ) as { '@graph': Array<{ '@type': string }> };
    expect(jsonLd['@graph'].filter((n) => n['@type'] === 'ImageGallery')).toHaveLength(1);
    expect(jsonLd['@graph'].filter((n) => n['@type'] === 'ImageObject')).toHaveLength(3);
  });

  it('wires SerpImageGalleryStrip and buildOpenGraphSerpImages across all 15 hubs and 15 authority pages', () => {
    const stripComments = (code: string) =>
      code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
    const nonPetSilos = SILO_CATEGORY_SLUGS.filter((s) => s !== 'pet-ct-scans');
    for (const silo of nonPetSilos) {
      const hubPath = path.join(ROOT, 'src/components/silos', silo, 'hub.tsx');
      const src = fs.readFileSync(hubPath, 'utf8');
      expect(src, `${silo} hub SerpImageGalleryStrip`).toContain('SerpImageGalleryStrip');
      expect(src, `${silo} hub buildOpenGraphSerpImages`).toContain('buildOpenGraphSerpImages');
      expect(stripComments(src), `${silo} hub no <main>`).not.toMatch(/<main[\s>]/);
    }
    for (const rel of AUTHORITY_PAGE_FILES) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      expect(src, `${rel} SerpImageGalleryStrip`).toContain('SerpImageGalleryStrip');
      expect(src, `${rel} buildOpenGraphSerpImages`).toContain('buildOpenGraphSerpImages');
      expect(stripComments(src), `${rel} no <main>`).not.toMatch(/<main[\s>]/);
    }
  });

  it('emits >=3 <image:image> entries with <image:caption> across ALL 16 bespoke silo XML shards', () => {
    for (const silo of SILO_CATEGORY_SLUGS) {
      const shardFile = `services-${silo}.xml`;
      const xml = buildSitemapShardXml(shardFile) || '';
      const imgCount = (xml.match(/<image:image>/g) || []).length;
      expect(imgCount, `${shardFile} <image:image>`).toBeGreaterThanOrEqual(3);
      expect(xml, `${shardFile} <image:caption>`).toContain('<image:caption>');
      expect(xml, `${shardFile} no GCS`).not.toContain('storage.googleapis.com');
    }
  });
});
