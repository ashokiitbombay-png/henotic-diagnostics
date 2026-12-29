import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { services } from '@/config/services';
import { getFAQsForService, UNIVERSAL_FAQS } from '@/config/faqs';
import { SERVICE_PRICING } from '@/config/pricing';
import { CITY_MICRO_NEIGHBORHOODS, LOCATION_DATABASE } from '@/config/locations';
import { PAYLOAD_INDEXES } from '@/lib/payload/indexes';
import { normalizeCdnAssetUrl, rewriteLegacyBucketUrls } from '@/lib/utils';
import { getBlogImageUrl } from '@/lib/blog-image-helper';

const ROOT = process.cwd();

function walkCodeFiles(dir: string, exts: string[] = ['.tsx'], out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkCodeFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const walkTsxFiles = (dir: string, out: string[] = []) => walkCodeFiles(dir, ['.tsx'], out);

describe('P3 Content Depth, Accessibility & Hygiene', () => {
  it('removes mock-trashed-service from failsafe-cache.json and keeps valid JSON', () => {
    const cachePath = path.join(ROOT, 'src/lib/wordpress/failsafe-cache.json');
    const raw = fs.readFileSync(cachePath, 'utf8');
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    expect(parsed).not.toHaveProperty('mock-trashed-service');
    expect(Object.keys(parsed).length).toBeGreaterThanOrEqual(40);
  });

  it('matches every service in services (399/399) to a category-specific FAQ template', () => {
    const unmatched: string[] = [];
    for (const slug of services) {
      const faqs = getFAQsForService(slug, slug.replace(/-/g, ' '));
      if (faqs.length <= UNIVERSAL_FAQS.length) {
        unmatched.push(slug);
      }
    }
    expect(unmatched).toEqual([]);
  });

  it('aligns FAQ pricing answers with SERVICE_PRICING with zero stale contradictions', () => {
    const text = (slug: string) =>
      getFAQsForService(slug, slug)
        .map((f) => `${f.question} ${f.answer}`)
        .join(' ');

    const fibro = text('fibroscan');
    expect(fibro).toContain('₹4,500');
    expect(fibro).not.toContain('₹2,000');

    const dexa = text('dexa-bone-scan');
    expect(dexa).toContain('₹4,500');
    expect(dexa).not.toContain('₹1,200');

    const echo = text('2d-echo');
    expect(echo).toContain('₹3,000');
    expect(echo).toContain('₹2,800');
    expect(echo).toContain('₹6,500');

    const anomaly = text('anomaly-scan');
    expect(anomaly).toContain('₹2,000');
    expect(anomaly).toContain('₹3,000');
    expect(anomaly).toContain('₹4,000');
    expect(anomaly).toContain('₹4,500');

    const ctBrain = text('ct-brain');
    expect(ctBrain).toContain('₹3,500');

    const usg = text('ultrasound');
    expect(usg).toContain('₹2,000');
    expect(usg).toContain('₹2,200');
    expect(usg).toContain('₹2,500');
    expect(usg).toContain('₹3,200');

    const carotid = text('carotid-doppler');
    expect(carotid).toContain('₹3,500');

    const colorDoppler = text('color-doppler');
    expect(colorDoppler).toContain('₹3,000');

    const mammography = text('mammography');
    expect(mammography).toContain('₹2,500');
    expect(mammography).toContain('₹3,500');

    const pet = text('pet-ct');
    expect(pet).toContain('₹14,500');

    const hsg = text('hsg-test');
    expect(hsg).toContain('₹5,500');
    expect(hsg).not.toContain('₹2,800');

    const ssg = text('ssg-test');
    expect(ssg).toContain('SSG (Sonosalpingography) is ₹9,500');
    expect(ssg).not.toContain('SSG (Sonosalpingography) is ₹3,000');
    expect(ssg).not.toContain('₹3,199');

    const guidedFnac = text('guided-fnac');
    expect(guidedFnac).toContain('₹6,500');
    expect(guidedFnac).not.toContain('₹2,500');

    const priceBySlug = new Map(SERVICE_PRICING.map((p) => [p.serviceSlug, p]));
    // Preserved explicit tariffs
    expect(priceBySlug.get('hsg-test')?.henoticPrice).toBe(5500);
    expect(priceBySlug.get('ssg-test')?.henoticPrice).toBe(9500);
    expect(priceBySlug.get('guided-fnac')?.henoticPrice).toBe(6500);
    expect(priceBySlug.get('ultrasound-guided-fnac-biopsy')?.henoticPrice).toBe(6500);
    // DEXA rates strictly unchanged
    expect(priceBySlug.get('dexa-bone-scan')?.henoticPrice).toBe(4500);
    expect(priceBySlug.get('lumbar-spine-hip-dexa-scan')?.henoticPrice).toBe(4950);
    expect(priceBySlug.get('dexa-scan-body-fat')?.henoticPrice).toBe(6000);
    // Phase 3 Sonography, Pregnancy, Doppler, Breast & PFT tariffs
    expect(priceBySlug.get('whole-abdomen-ultrasound')?.henoticPrice).toBe(2200);
    expect(priceBySlug.get('abdominal-ultrasound')?.henoticPrice).toBe(2200);
    expect(priceBySlug.get('kub-ultrasound')?.henoticPrice).toBe(2000);
    expect(priceBySlug.get('kub-kidney-prostate-ultrasound')?.henoticPrice).toBe(2000);
    expect(priceBySlug.get('pelvic-ultrasound')?.henoticPrice).toBe(2000);
    expect(priceBySlug.get('pregnancy-sonography')?.henoticPrice).toBe(2000);
    expect(priceBySlug.get('nt-scan')?.henoticPrice).toBe(3000);
    expect(priceBySlug.get('anomaly-scan')?.henoticPrice).toBe(4000);
    expect(priceBySlug.get('anomaly-level-2-scan')?.henoticPrice).toBe(4000);
    expect(priceBySlug.get('small-parts-ultrasound')?.henoticPrice).toBe(2500);
    expect(priceBySlug.get('thyroid-ultrasound')?.henoticPrice).toBe(2500);
    expect(priceBySlug.get('breast-ultrasound')?.henoticPrice).toBe(2500);
    expect(priceBySlug.get('scrotal-groin-hernia-ultrasound')?.henoticPrice).toBe(2500);
    expect(priceBySlug.get('scrotal-doppler')?.henoticPrice).toBe(3200);
    expect(priceBySlug.get('carotid-doppler')?.henoticPrice).toBe(3500);
    expect(priceBySlug.get('renal-doppler')?.henoticPrice).toBe(3500);
    expect(priceBySlug.get('fetal-doppler')?.henoticPrice).toBe(3500);
    expect(priceBySlug.get('pregnancy-obstetric-doppler')?.henoticPrice).toBe(3500);
    expect(priceBySlug.get('mammography')?.henoticPrice).toBe(2500);
    expect(priceBySlug.get('digital-mammography')?.henoticPrice).toBe(2500);
    expect(priceBySlug.get('sonomammography')?.henoticPrice).toBe(3500);
    expect(priceBySlug.get('color-doppler')?.henoticPrice).toBe(3000);
    expect(priceBySlug.get('pft-test')?.henoticPrice).toBe(1000);
  });

  it('expands SERVICE_PRICING cleanly with exact mathematical savings', () => {
    const slugs = SERVICE_PRICING.map((item) => item.serviceSlug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(SERVICE_PRICING.length);
    expect(SERVICE_PRICING.length).toBeGreaterThanOrEqual(150);

    for (const item of SERVICE_PRICING) {
      expect(item.henoticPrice).toBeLessThan(item.marketPrice);
      const expectedSavings = Math.round(
        ((item.marketPrice - item.henoticPrice) / item.marketPrice) * 100
      );
      expect(item.savings).toBe(expectedSavings);
    }

    const categories = new Set(SERVICE_PRICING.map((item) => item.category));
    expect(categories.has('Urology & Urodynamics')).toBe(true);
    expect(categories.has('Genomic Sequencing')).toBe(true);
    expect(categories.has('Gut Microbiome')).toBe(true);
    expect(categories.has('Interventional Diagnostics')).toBe(true);
  });

  it('expands CITY_MICRO_NEIGHBORHOODS cleanly without breaking LOCATION_DATABASE integrity', () => {
    const keys = Object.keys(CITY_MICRO_NEIGHBORHOODS);
    expect(keys.length).toBeGreaterThanOrEqual(140);

    const locationSlugs = new Set(LOCATION_DATABASE.map((loc) => loc.slug));
    for (const key of keys) {
      expect(locationSlugs.has(key)).toBe(true);
      expect(CITY_MICRO_NEIGHBORHOODS[key].length).toBeGreaterThanOrEqual(3);
    }

    for (const loc of LOCATION_DATABASE) {
      if (loc.region === 'eastern-suburbs' || loc.region === 'raigad') {
        expect(CITY_MICRO_NEIGHBORHOODS[loc.slug]?.length ?? 0).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('ensures only root layout.tsx contains a <main> landmark across app and components', () => {
    const files = [
      ...walkTsxFiles(path.join(ROOT, 'src/app')),
      ...walkTsxFiles(path.join(ROOT, 'src/components')),
    ];
    const filesWithMain = files
      .filter((file) => {
        const stripped = fs
          .readFileSync(file, 'utf8')
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .replace(/^\s*\/\/.*$/gm, '');
        return /<main[\s>]/.test(stripped);
      })
      .map((file) => path.relative(ROOT, file).replace(/\\/g, '/'))
      .sort();

    expect(filesWithMain).toEqual(['src/app/layout.tsx']);
  });

  it('rewrites /seo-image-optimizer and /seo-image-optimizer/ to index.html and ships its static assets', async () => {
    const nextConfigModule = await import('../next.config');
    const nextConfig = (nextConfigModule.default || nextConfigModule) as {
      rewrites: () => Promise<Array<{ source: string; destination: string }>>;
    };
    const rewrites = await nextConfig.rewrites();

    expect(rewrites).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: '/seo-image-optimizer',
          destination: '/seo-image-optimizer/index.html',
        }),
        expect.objectContaining({
          source: '/seo-image-optimizer/',
          destination: '/seo-image-optimizer/index.html',
        }),
      ])
    );

    expect(fs.existsSync(path.join(ROOT, 'public/seo-image-optimizer/index.html'))).toBe(true);
    expect(
      fs.existsSync(path.join(ROOT, 'public/seo-image-optimizer/seo-optimizer-tailwind.css'))
    ).toBe(true);
  });

  it('removes 301-redirect legacy policy links from SiteFooter and keeps canonical policy links', () => {
    const footerSrc = fs.readFileSync(path.join(ROOT, 'src/components/layout/SiteFooter.tsx'), 'utf8');
    expect(footerSrc).not.toContain('href="/disclaimers"');
    expect(footerSrc).not.toContain('href="/refund-returns"');
    expect(footerSrc).not.toContain('href="/return-policy"');
    for (const canonical of [
      '/cancellation-policy',
      '/delivery-policy',
      '/grievance-policy',
      '/medical-disclaimer',
      '/refund-policy',
    ]) {
      expect(footerSrc, canonical).toContain(`href="${canonical}"`);
    }
  });

  it('has zero hardcoded storage.googleapis.com/wp-media-henoticbucket URLs across app code, failsafe cache, next.config, and Payload CMS', () => {
    const payloadSrcDir = path.join(ROOT, 'payload-cms/src');
    const files = [
      ...walkCodeFiles(path.join(ROOT, 'src/app'), ['.ts', '.tsx']),
      ...walkCodeFiles(path.join(ROOT, 'src/config'), ['.ts', '.tsx']),
      ...walkCodeFiles(path.join(ROOT, 'src/components'), ['.ts', '.tsx']),
      path.join(ROOT, 'src/lib/wordpress/failsafe-cache.json'),
      path.join(ROOT, 'next.config.ts'),
      ...(fs.existsSync(payloadSrcDir) ? walkCodeFiles(payloadSrcDir, ['.ts', '.tsx']) : []),
    ];
    const offending = files
      .filter((file) =>
        fs.readFileSync(file, 'utf8').includes('storage.googleapis.com/wp-media-henoticbucket'),
      )
      .map((file) => path.relative(ROOT, file).replace(/\\/g, '/'));
    expect(offending).toEqual([]);
  });

  it('rewrites legacy GCS bucket URLs to canonical Cloud CDN format in helpers', () => {
    expect(
      normalizeCdnAssetUrl(
        'https://storage.googleapis.com/wp-media-henoticbucket/MRI%20SCAN/Hero/test image.webp',
      ),
    ).toBe('https://cdn.henoticdiagnostics.com/MRI%20SCAN/Hero/test%20image.webp');

    expect(
      rewriteLegacyBucketUrls(
        '<img src="https://storage.googleapis.com/wp-media-henoticbucket/a/b.webp">',
      ),
    ).toBe('<img src="https://cdn.henoticdiagnostics.com/a/b.webp">');

    expect(
      getBlogImageUrl({
        featuredImage: {
          node: {
            sourceUrl: 'https://storage.googleapis.com/wp-media-henoticbucket/blog/hero.webp',
          },
        },
      }),
    ).toBe('https://cdn.henoticdiagnostics.com/blog/hero.webp');
  });

  it('defaults inline DEXA, Allergy, Liquid Biopsy, and WES sample PDF viewers to Visual Preview ("summary")', () => {
    const dexaViewer = fs.readFileSync(
      path.join(ROOT, 'src/components/dexa-scan/DexaResultsAndReport.tsx'),
      'utf8',
    );
    const allergyViewer = fs.readFileSync(
      path.join(ROOT, 'src/components/allergy-test/AllergyResultsAndReport.tsx'),
      'utf8',
    );
    const lbViewer = fs.readFileSync(
      path.join(ROOT, 'src/components/liquid-biopsy/LiquidBiopsyResultsAndReport.tsx'),
      'utf8',
    );
    const wesViewer = fs.readFileSync(
      path.join(ROOT, 'src/components/wes-test/WesResultsAndReport.tsx'),
      'utf8',
    );
    expect(dexaViewer).toContain("isFullScreen ? 'gdocs' : 'summary'");
    expect(allergyViewer).toContain("isFullScreen ? 'gdocs' : 'summary'");
    expect(lbViewer).toContain("isFullScreen ? 'gdocs' : 'summary'");
    expect(wesViewer).toContain("isFullScreen ? 'gdocs' : 'summary'");
  });

  it('covers all authority clusters in PAYLOAD_INDEXES and ships allergy, dexa, liquid-biopsy & wes seed scripts', () => {
    const indexedCollections = new Set(PAYLOAD_INDEXES.map((c) => c.payloadSlug));
    for (const slug of [
      'health-packages',
      'health-checkup-pages',
      'nipt-panels',
      'nipt-pages',
      'dexa-panels',
      'dexa-pages',
      'allergy-panels',
      'allergy-pages',
      'liquid-biopsy-panels',
      'liquid-biopsy-pages',
      'wes-panels',
      'wes-pages',
      'ultrasound-panels',
      'ultrasound-pages',
      'pregnancy-panels',
      'pregnancy-pages',
      'doppler-panels',
      'doppler-pages',
      'diagnostic-panels',
      'diagnostic-pages',
      'mri-scans',
      'mri-pages',
      'ct-scans',
      'ct-pages',
      'pet-ct-scans',
      'pet-ct-pages',
    ]) {
      expect(indexedCollections.has(slug), slug).toBe(true);
    }
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-allergy.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-dexa.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-liquid-biopsy.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-wes.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-ultrasound.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-pregnancy.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-doppler.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-diagnostic.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-pathology.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-breast.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-fertility.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-mri.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-ct.ts'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'scripts/payload-seed-pet-ct.ts'))).toBe(true);
  });

  it('has zero legacy GCS bucket URLs in static booking and optimizer HTML portals', () => {
    for (const rel of [
      'public/booking-system/index.html',
      'public/seo-image-optimizer/index.html',
    ]) {
      const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      expect(html, rel).not.toContain('storage.googleapis.com/wp-media-henoticbucket');
    }
  });

  it('keeps build-priorities.json free of deprecated regions and redirected slugs', () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/config/build-priorities.json'), 'utf8'),
    ) as {
      service: Array<{ service: string; tier: number }>;
      region: Array<{ service: string; region: string; tier: number }>;
      location: Array<{ service: string; region: string; location: string; tier: number }>;
    };

    const serviceSet = new Set(manifest.service.map((s) => s.service));
    expect(serviceSet.has('allergy-test')).toBe(true);
    expect(serviceSet.has('dexa-scan')).toBe(true);

    for (const badSlug of ['pet-scan', 'nip-t-test', 'ecg-test']) {
      expect(serviceSet.has(badSlug), badSlug).toBe(false);
    }
    expect(manifest.region.some((r) => r.service === 'angioplasty')).toBe(false);
    expect(manifest.location.some((l) => l.service === 'angioplasty')).toBe(false);
    expect(manifest.region.some((r) => r.region === 'mumbai-suburban')).toBe(false);
    expect(manifest.location.some((l) => l.region === 'mumbai-suburban')).toBe(false);
  });

  it('keeps llms.txt and llms-full.txt synchronized on 57,206 URLs, 25 unified XML shards, /pay-online, all 16 5-level silos + Interventional Cardiology, pricing, and audit-links clean exit', () => {
    expect(fs.existsSync(path.join(ROOT, 'public/llms.txt'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'public/llms-full.txt'))).toBe(false);
    const llms = fs.readFileSync(path.join(ROOT, 'src/config/llms/llms.txt'), 'utf8');
    const llmsFull = fs.readFileSync(path.join(ROOT, 'src/config/llms/llms-full.txt'), 'utf8');

    for (const [label, body] of [
      ['llms.txt', llms],
      ['llms-full.txt', llmsFull],
    ]) {
      expect(body, label).toContain('57,206');
      expect(body, label).toContain('/pay-online');
      expect(body, label).toContain('25 unified XML shards');
      expect(body, label).toContain('/services/cardiology/interventional-cardiology');
      expect(body, label).toContain('/api/schema/interventional-cardiology');
      expect(body, label).toContain('/services/{category}/{service}/{region}/{locality}');
      expect(body, label).not.toContain('50,111');
      expect(body, label).not.toContain('13 authority sitemaps');
      expect(body, label).not.toContain('genetics-core.xml');
      expect(body, label).not.toContain('4-level physical silo');
      expect(body, label).not.toContain('4-Level Silo Hub');
      expect(body, label).toContain('/services/allergy-testing');
      expect(body, label).toContain('/services/liquid-biopsy');
      expect(body, label).toContain('/api/schema/allergy-testing');
      expect(body, label).toContain('/services/prenatal-testing');
      expect(body, label).toContain('/api/schema/prenatal-testing');
      expect(body, label).toContain('/services/bone-health');
      expect(body, label).toContain('/api/schema/bone-health');
      expect(body, label).toContain('/services/liquid-biopsy/liquid-biopsy-ngs');
      expect(body, label).toContain('/api/schema/liquid-biopsy');
      expect(body, label).toContain('/services/health-checkups');
      expect(body, label).toContain('/api/schema/health-checkups');
      expect(body, label).toContain('/services/ultrasound-sonography');
      expect(body, label).toContain('/services/ultrasound-sonography/ultrasound-scan');
      expect(body, label).toContain('/api/schema/ultrasound-sonography');
      expect(body, label).toContain('/services/pregnancy-fetal-medicine');
      expect(body, label).toContain('/services/pregnancy-fetal-medicine/pregnancy-sonography');
      expect(body, label).toContain('/api/schema/pregnancy-fetal-medicine');
      expect(body, label).toContain('/services/doppler-studies');
      expect(body, label).toContain('/services/doppler-studies/color-doppler');
      expect(body, label).toContain('/api/schema/doppler-studies');
      expect(body, label).toContain('/services/diagnostic-services');
      expect(body, label).toContain('/services/diagnostic-services/diagnostic-center');
      expect(body, label).toContain('/api/schema/diagnostic-services');
      expect(body, label).toContain('/services/pathology-lab-tests');
      expect(body, label).toContain('/services/pathology-lab-tests/blood-test');
      expect(body, label).toContain('/api/schema/pathology-lab-tests');
      expect(body, label).toContain('/services/breast-imaging');
      expect(body, label).toContain('/services/breast-imaging/mammography');
      expect(body, label).toContain('/api/schema/breast-imaging');
      expect(body, label).toContain('/services/womens-fertility');
      expect(body, label).toContain('/services/womens-fertility/follicular-study');
      expect(body, label).toContain('/api/schema/womens-fertility');
      expect(body, label).toContain('/services/mri-services');
      expect(body, label).toContain('/services/mri-services/mri-scan');
      expect(body, label).toContain('/api/schema/mri-services');
      expect(body, label).toContain('/services/ct-scans');
      expect(body, label).toContain('/services/ct-scans/ct-scan');
      expect(body, label).toContain('/api/schema/ct-scans');
      expect(body, label).toContain('/guides/128-slice-ct-scan-vs-hrct-vs-mri-vs-ultrasound');
      expect(body, label).toContain('/services/pet-ct-scans');
      expect(body, label).toContain('/services/pet-ct-scans/pet-ct');
      expect(body, label).toContain('/api/schema/pet-ct-scans');
      expect(body, label).toContain('/guides/digital-tof-pet-ct-vs-spect-gamma-vs-ct-mri');
      expect(body, label).toContain('/services/genetic-testing');
      expect(body, label).toContain('/api/schema/genetic-testing');
    }
    expect(llmsFull).toContain('| DEXA Bone Scan | ₹4,500 |');
    expect(llmsFull).not.toContain('| DEXA Bone Scan | ₹4,000 |');
    expect(llmsFull).toContain('| Liquid Biopsy NGS (ctDNA Profiling) | ₹45,000 |');
    expect(llmsFull).toContain('| Whole Exome Sequencing (Singleton WES) | ₹40,000 |');
    expect(llmsFull).toContain('| Trio Whole Exome Sequencing (Family) | ₹85,000 |');

    const auditLinksSrc = fs.readFileSync(path.join(ROOT, 'src/workers/audit-links.ts'), 'utf8');
    expect(auditLinksSrc).toContain('process.exit(process.exitCode ?? 0)');
    expect(auditLinksSrc).toContain("'/sitemaps/services-ct-scans.xml'");
    expect(auditLinksSrc).toContain("'/sitemaps/services-pet-ct-scans.xml'");
  });
});
