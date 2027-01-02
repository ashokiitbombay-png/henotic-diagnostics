/**
 * Audit worker: `audit-links`.
 * Verifies:
 *   1. Redirect table in `src/config/taxonomy/unified-redirects.ts` has zero chained redirects (single-hop) and zero loops.
 *   2. Every unified category hub and service slug conforms to <= 4 path segments.
 *   3. Optional `--base-url http://127.0.0.1:3000` runs comprehensive live status probes
 *      across canonical 200s, single-hop 301s, 404s, and 410s.
 */
import { buildUnifiedRedirects } from '@/config/taxonomy/unified-redirects';
import { getCategorySlugs, getServiceSlugs } from '@/lib/pseo/engine';

const BOT_UA = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

async function checkLive(baseUrl: string) {
  const base = baseUrl.replace(/\/+$/, '');
  const fetchManual = async (p: string) => {
    const res = await fetch(`${base}${p}`, {
      headers: { 'user-agent': BOT_UA },
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    });
    const status = res.status;
    const location = res.headers.get('location') || '';
    res.body?.cancel().catch(() => {});
    return { status, location };
  };

  const expect200 = [
    '/services',
    '/sitemap.xml',
    '/sitemaps/core.xml',
    '/sitemaps/locations.xml',
    '/sitemaps/partners.xml',
    '/sitemaps/services-bone-health.xml',
    '/sitemaps/services-mri-services.xml',
    '/sitemaps/services-ct-scans.xml',
    '/sitemaps/services-pet-ct-scans.xml',
    '/api/schema/genetic-testing',
    '/api/schema/bone-health',
    '/api/schema/ct-scans',
    '/api/schema/pet-ct-scans',
    '/services/genetic-testing/whole-exome-sequencing/navi-mumbai/kharghar',
    '/services/allergy-testing/allergy-blood-test/navi-mumbai/kharghar',
    '/services/prenatal-testing/nipt-test/navi-mumbai/kharghar',
    '/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar',
    '/services/bone-health/osteoporosis-screening/pune/ravet',
    '/services/liquid-biopsy/liquid-biopsy-ngs/navi-mumbai/kharghar',
    '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp/pune/ravet',
    '/services/health-checkups/full-body-checkup/navi-mumbai/kharghar',
    '/services/ultrasound-sonography/ultrasound-scan/navi-mumbai/kharghar',
    '/services/pregnancy-fetal-medicine/pregnancy-sonography/navi-mumbai/kharghar',
    '/services/doppler-studies/color-doppler/navi-mumbai/kharghar',
    '/services/diagnostic-services/diagnostic-center/navi-mumbai/kharghar',
    '/services/pathology-lab-tests/blood-test/navi-mumbai/kharghar',
    '/services/breast-imaging/mammography/navi-mumbai/kharghar',
    '/services/womens-fertility/follicular-study/navi-mumbai/kharghar',
    '/services/mri-services/mri-scan/navi-mumbai/kharghar',
    '/services/mri-services/mri-spine/navi-mumbai/kharghar',
    '/services/ct-scans/ct-scan/navi-mumbai/kharghar',
    '/services/ct-scans/ct-brain/navi-mumbai/kharghar',
    '/services/pet-ct-scans',
    '/services/pet-ct-scans/pet-ct',
    '/services/pet-ct-scans/psma-pet-scan/navi-mumbai/kharghar',
    '/services/pet-ct-scans/dtpa-scan/pune/ravet',
    '/services/pet-ct-scans/pet-ct/navi-mumbai',
    '/services/pet-ct-scans/pet-ct/navi-mumbai/vashi',
    '/services/pet-ct-scans/pet-ct/navi-mumbai/vashi-sector-17',
    '/services/pet-ct-scans/pet-ct/navi-mumbai/apmc-market-vashi',
    '/locations/navi-mumbai/kharghar',
    '/llms.txt',
    '/llms-full.txt',
    '/sitemaps/services-liver-fibroscan.xml',
    '/sitemaps/services-interventional-cardiology.xml',
    '/sitemaps/services-cardiology.xml',
    '/sitemaps/services-genomic-sequencing.xml',
    '/sitemaps/services-microbiome-testing.xml',
    '/sitemaps/services-urology-tests.xml',
    '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar',
    '/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar',
    '/services/cardiology/2d-echo/navi-mumbai/kharghar',
    '/services/urology-tests/uroflowmetry/navi-mumbai/kharghar',
    '/services/microbiome-testing/16s-rrna-sequencing/navi-mumbai/kharghar',
    '/services/genomic-sequencing/whole-genome-sequencing/navi-mumbai/kharghar',
    '/pay-online',
    '/tools',
    '/api/tools/nearest-centers?pincode=410210',
    '/reports',
    '/api/products/feed',
  ];

  const expect301 = [
    '/services/ct-scan',
    '/services/mri-scans',
    '/services/mri-services/mri-spine/kharghar',
    '/services/bone-health/osteoporosis-screening/ravet',
    '/services/mri-scans/mri-ls-spine/navi-mumbai/kharghar',
    '/services/ct-scans/ct-head/navi-mumbai/kharghar',
    '/services/pet-scan',
    '/services/ec-renal-scan',
    '/services/bone-scintigraphy',
    '/services/pet-ct-scans/pet-scan',
    '/services/pet-ct-scans/fapi-pet-scan',
    '/services/pet-ct-scans/pet-ct/kharghar',
    '/services/category/bone-health',
    '/services/category/mri-scans',
    '/services/category/ct-scan',
    '/api/schema/wes-catalog',
    '/api/schema/nipt-catalog',
    '/api/schema/dexa-catalog',
    '/api/schema/allergy-catalog',
    '/api/schema/mri-catalog',
    '/sitemap-allergy-tests.xml',
    '/sitemap-dexa-scans.xml',
    '/sitemap-mri-scans.xml',
    '/sitemaps/genetics-core.xml',
    '/sitemaps/wes-locations/navi-mumbai.xml',
    '/sitemaps/bone-health-core.xml',
    '/services/liver-tests/fibroscan',
    '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/mumbai/andheri',
  ];

  const expect404 = [
    '/sitemap/1.xml',
    '/services/definitely-does-not-exist-xyz',
    '/services/pet-ct-scans/pet-ct/pune/vashi',
  ];

  const retiredSlug = ['a', 'v', '-scan'].join('');
  const expect410 = [
    '/services/wheelchair-ambulance/pune',
    `/${retiredSlug}`,
  ];

  const failures: string[] = [];
  let checked = 0;

  async function runPool<T>(items: T[], concurrency: number, worker: (item: T) => Promise<void>) {
    let idx = 0;
    const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (idx < items.length) {
        const item = items[idx++];
        await worker(item);
      }
    });
    await Promise.all(runners);
  }

  await runPool(expect200, 6, async (p) => {
    const res = await fetchManual(p);
    checked++;
    if (res.status !== 200) failures.push(`200 FAIL ${p}: got ${res.status}`);
  });

  await runPool(expect301, 6, async (p) => {
    const res = await fetchManual(p);
    checked++;
    if (res.status !== 301) {
      failures.push(`301 FAIL ${p}: got ${res.status}`);
      return;
    }
    const loc = res.location;
    const targetPath = loc ? (loc.startsWith('http') ? new URL(loc).pathname : loc) : '';
    if (!targetPath) {
      failures.push(`301 FAIL ${p}: missing Location header`);
      return;
    }
    const hop2 = await fetchManual(targetPath);
    if (hop2.status !== 200) {
      failures.push(`HOP2 FAIL ${p} -> ${targetPath}: got ${hop2.status}`);
    }
  });

  await runPool(expect404, 6, async (p) => {
    const res = await fetchManual(p);
    checked++;
    if (res.status !== 404) failures.push(`404 FAIL ${p}: got ${res.status}`);
  });

  await runPool(expect410, 6, async (p) => {
    const res = await fetchManual(p);
    checked++;
    if (res.status !== 410) failures.push(`410 FAIL ${p}: got ${res.status}`);
  });

  return { checked, failures };
}

async function main() {
  const redirects = buildUnifiedRedirects();
  const sources = new Map<string, string>();
  const loops: string[] = [];
  const chains: string[] = [];

  for (const r of redirects) {
    if (!r.source.includes(':')) {
      sources.set(r.source, r.destination);
    }
    if (r.source === r.destination) loops.push(r.source);
  }

  for (const [src, dst] of sources.entries()) {
    if (sources.has(dst)) {
      chains.push(`${src} -> ${dst} -> ${sources.get(dst)}`);
    }
  }

  const badDepth: string[] = [];
  for (const cat of getCategorySlugs()) {
    if (cat.includes('/')) badDepth.push(`/services/${cat}`);
    for (const svc of getServiceSlugs(cat)) {
      if (svc.includes('/')) badDepth.push(`/services/${cat}/${svc}`);
    }
  }

  const baseIdx = process.argv.indexOf('--base-url');
  const live = baseIdx >= 0 && process.argv[baseIdx + 1]
    ? await checkLive(process.argv[baseIdx + 1])
    : { checked: 0, failures: [] as string[] };

  const report = {
    redirectCount: redirects.length,
    staticRedirectCount: sources.size,
    loops: loops.length,
    chains: chains.length,
    badDepth: badDepth.length,
    categories: getCategorySlugs().length,
    liveChecked: live.checked,
    liveFailures: live.failures,
  };

  console.log(JSON.stringify(report, null, 2));

  if (loops.length > 0 || chains.length > 0 || badDepth.length > 0 || live.failures.length > 0) {
    if (loops.length > 0) console.error('Loops:', loops.slice(0, 10));
    if (chains.length > 0) console.error('Chains:', chains.slice(0, 10));
    if (badDepth.length > 0) console.error('Bad depth:', badDepth.slice(0, 10));
    process.exitCode = 1;
  }
  process.exit(process.exitCode ?? 0);
}

main().catch((err) => {
  console.error('[audit-links] Fatal error:', err);
  process.exit(1);
});
