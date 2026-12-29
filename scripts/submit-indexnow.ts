/**
 * 🚀 Henotic Diagnostics — IndexNow Automated Search Engine Submission (Unified 5-Level Architecture)
 *
 * Instantly notifies Bing, Yandex, Seznam, and Naver of new/updated canonical URLs.
 * Spec: https://www.indexnow.org/documentation
 *
 * Usage:
 *   npx tsx scripts/submit-indexnow.ts                         # Submits canonical core + 21 hubs + upgraded silos + cities
 *   npx tsx scripts/submit-indexnow.ts --phase6 --verify-live  # Submits Phase 6 priority routes (filters non-200 live URLs)
 *   npx tsx scripts/submit-indexnow.ts --cities                # Submits only city hubs + core commercial routes
 *   npx tsx scripts/submit-indexnow.ts --all                   # Submits every <loc> across all 25 unified XML shards
 *   npx tsx scripts/submit-indexnow.ts --url /pay-online       # Submits a single URL
 *   npx tsx scripts/submit-indexnow.ts --dry-run               # Preview without sending
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  INDEXNOW_KEY,
  INDEXNOW_HOST,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_ENDPOINTS,
} from '../src/config/indexnow';
import { CITIES } from '../src/config/cities';
import {
  GENERIC_SILO_CATEGORY_SLUGS,
  GENERIC_SILO_SERVICES,
  STATIC_GENERIC_SILO_GUIDES,
} from '../src/config/generic-silos';
import {
  INTERVENTIONAL_COMPARISON_GUIDE,
  INTERVENTIONAL_SILO_BASE_PATH,
  STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES,
} from '../src/config/interventional-cardiology';
import {
  LIVER_COMPARISON_GUIDE,
  LIVER_HEALTH_HUB_PATH,
  LIVER_SILO_BASE_PATH,
  STATIC_LIVER_FIBROSCAN_PAGES,
} from '../src/config/liver-fibroscan';
import { getCategorySlugs } from '../src/lib/pseo/engine';
import { buildSitemapShardXml, listSitemapShards } from '../src/lib/pseo/sitemaps';

const BASE_URL = `https://${INDEXNOW_HOST}`;

function extractLocUrls(xml: string): string[] {
  const matches = xml.match(/<loc>(.*?)<\/loc>/g) || [];
  return matches
    .map((m) => m.replace(/<\/?loc>/g, '').trim())
    .filter(Boolean);
}

/**
 * Collects canonical unified 5-level URLs for IndexNow submission.
 * Exported for Vitest verification — never emits retired legacy flat service URLs.
 */
export async function collectIndexNowUrls(
  mode: string,
  customUrl?: string,
): Promise<string[]> {
  if (customUrl) {
    return [customUrl.startsWith('http') ? customUrl : `${BASE_URL}${customUrl}`];
  }

  const urlSet = new Set<string>();

  if (mode === 'cities') {
    for (const route of ['/city', '/pricing', '/locations', '/pay-online']) {
      urlSet.add(`${BASE_URL}${route}`);
    }
    for (const city of CITIES) {
      urlSet.add(`${BASE_URL}/city/${city.slug}`);
    }
    return Array.from(urlSet);
  }

  if (mode === 'phase6' || mode === 'silos') {
    // Core discovery hubs + payment page (unreleased routes filtered safely by --verify-live)
    for (const route of ['/', '/services', '/pricing', '/locations', '/guides', '/sitemap', '/pay-online']) {
      urlSet.add(`${BASE_URL}${route}`);
    }

    // 5 Phase-4 upgraded generic authority silos: 5 hubs + 79 services + 5 guides
    for (const cat of GENERIC_SILO_CATEGORY_SLUGS) {
      urlSet.add(`${BASE_URL}/services/${cat}`);
    }
    for (const svc of GENERIC_SILO_SERVICES) {
      urlSet.add(`${BASE_URL}/services/${svc.category}/${svc.slug}`);
    }
    for (const guide of STATIC_GENERIC_SILO_GUIDES) {
      urlSet.add(`${BASE_URL}/guides/${guide.slug}`);
    }

    // Interventional Cardiology nested silo: hub + 26 procedures + comparison guide
    urlSet.add(`${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}`);
    for (const proc of STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES) {
      urlSet.add(`${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${proc.slug}`);
    }
    urlSet.add(`${BASE_URL}/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}`);

    // Liver Health -> Liver Fibrosis Assessment & FibroScan® nested silo: hubs + 10 pillars + guide
    urlSet.add(`${BASE_URL}${LIVER_HEALTH_HUB_PATH}`);
    urlSet.add(`${BASE_URL}${LIVER_SILO_BASE_PATH}`);
    for (const svc of STATIC_LIVER_FIBROSCAN_PAGES) {
      urlSet.add(`${BASE_URL}${LIVER_SILO_BASE_PATH}/${svc.slug}`);
    }
    urlSet.add(`${BASE_URL}/guides/${LIVER_COMPARISON_GUIDE.slug}`);

    return Array.from(urlSet);
  }

  if (mode === 'all') {
    const shards = listSitemapShards();
    for (const shard of shards) {
      const xml = buildSitemapShardXml(shard);
      if (!xml) continue;
      for (const u of extractLocUrls(xml)) {
        urlSet.add(u);
      }
    }

    // Fallback to static public/sitemaps/*.xml if dynamic builder returned nothing
    if (urlSet.size === 0) {
      const sitemapsDir = path.resolve(process.cwd(), 'public/sitemaps');
      if (fs.existsSync(sitemapsDir)) {
        const files = fs.readdirSync(sitemapsDir).filter((f) => f.endsWith('.xml'));
        for (const file of files) {
          const content = fs.readFileSync(path.join(sitemapsDir, file), 'utf8');
          for (const u of extractLocUrls(content)) {
            urlSet.add(u);
          }
        }
      }
    }
    return Array.from(urlSet);
  }

  // Default mode: single-source-of-truth core.xml + 21 category hubs + generic silos + IC + cities
  const coreXml = buildSitemapShardXml('core.xml');
  if (coreXml) {
    for (const u of extractLocUrls(coreXml)) {
      urlSet.add(u);
    }
  }
  urlSet.add(`${BASE_URL}/pay-online`);

  for (const cat of getCategorySlugs()) {
    urlSet.add(`${BASE_URL}/services/${cat}`);
  }
  for (const svc of GENERIC_SILO_SERVICES) {
    urlSet.add(`${BASE_URL}/services/${svc.category}/${svc.slug}`);
  }
  for (const guide of STATIC_GENERIC_SILO_GUIDES) {
    urlSet.add(`${BASE_URL}/guides/${guide.slug}`);
  }

  urlSet.add(`${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}`);
  for (const proc of STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES) {
    urlSet.add(`${BASE_URL}${INTERVENTIONAL_SILO_BASE_PATH}/${proc.slug}`);
  }
  urlSet.add(`${BASE_URL}/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}`);

  urlSet.add(`${BASE_URL}${LIVER_HEALTH_HUB_PATH}`);
  urlSet.add(`${BASE_URL}${LIVER_SILO_BASE_PATH}`);
  for (const svc of STATIC_LIVER_FIBROSCAN_PAGES) {
    urlSet.add(`${BASE_URL}${LIVER_SILO_BASE_PATH}/${svc.slug}`);
  }
  urlSet.add(`${BASE_URL}/guides/${LIVER_COMPARISON_GUIDE.slug}`);

  for (const city of CITIES) {
    urlSet.add(`${BASE_URL}/city/${city.slug}`);
  }

  return Array.from(urlSet);
}

/**
 * Concurrently probes URLs and keeps only HTTP 200 responses so unreleased routes
 * (e.g. /pay-online prior to deployment) are never pinged to IndexNow as 404s.
 */
async function filterLiveUrls(
  urls: string[],
  concurrency = 12,
): Promise<{ live: string[]; skipped: Array<{ url: string; status: number }> }> {
  const live: string[] = [];
  const skipped: Array<{ url: string; status: number }> = [];
  let cursor = 0;

  async function probeOne(url: string): Promise<number> {
    try {
      const head = await fetch(url, {
        method: 'HEAD',
        redirect: 'manual',
        signal: AbortSignal.timeout(8000),
      });
      if (head.status === 200) return 200;
      if (head.status !== 405 && head.status !== 403) return head.status;
    } catch {
      // Fallback to GET below
    }
    try {
      const get = await fetch(url, {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(8000),
      });
      return get.status;
    } catch {
      return 0;
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, urls.length) }, async () => {
    while (cursor < urls.length) {
      const idx = cursor++;
      const url = urls[idx];
      const status = await probeOne(url);
      if (status === 200) {
        live.push(url);
      } else {
        skipped.push({ url, status });
      }
    }
  });

  await Promise.all(workers);
  return { live, skipped };
}

async function submitBatch(
  endpoint: string,
  urls: string[],
  dryRun: boolean,
): Promise<{ endpoint: string; status: number; message: string }> {
  if (dryRun) {
    return { endpoint, status: 200, message: `[DRY-RUN] ${urls.length} URLs ready to submit` };
  }

  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urls,
  };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'User-Agent': 'Henotic-Diagnostics-IndexNow-Bot/2.0',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30_000),
    });
    const text = await res.text().catch(() => '');
    return {
      endpoint,
      status: res.status,
      message:
        res.status === 200
          ? 'OK - Submitted'
          : res.status === 202
            ? 'Accepted for indexing'
            : `HTTP ${res.status}: ${text.slice(0, 120)}`,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { endpoint, status: 0, message: `Network error: ${msg}` };
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const verifyLive = args.includes('--verify-live');
  const isCitiesOnly = args.includes('--cities');
  const isAll = args.includes('--all');
  const isPhase6 = args.includes('--phase6') || args.includes('--silos');

  let customUrl: string | undefined;
  const urlIdx = args.indexOf('--url');
  if (urlIdx !== -1 && args[urlIdx + 1]) {
    customUrl = args[urlIdx + 1];
  }

  const mode = isPhase6
    ? 'phase6'
    : isCitiesOnly
      ? 'cities'
      : isAll
        ? 'all'
        : 'default';

  console.log(`\n🚀 HENOTIC DIAGNOSTICS — INDEXNOW SUBMISSION (5-Level Unified)`);
  console.log(`══════════════════════════════════════════════════════════════`);
  console.log(`🌐 Host:         ${INDEXNOW_HOST}`);
  console.log(`📄 Key Location: ${INDEXNOW_KEY_LOCATION}`);
  console.log(
    `⚙️ Mode:         ${mode.toUpperCase()}${verifyLive ? ' + VERIFY-LIVE' : ''}${dryRun ? ' (DRY RUN)' : ''}`,
  );
  console.log(`══════════════════════════════════════════════════════════════\n`);

  const collected = await collectIndexNowUrls(mode, customUrl);
  console.log(`📊 Total canonical URLs collected: ${collected.length.toLocaleString()}`);

  let urlsToSubmit = collected;
  if (verifyLive) {
    console.log(`🔎 Verifying live HTTP 200 status before submitting...`);
    const { live, skipped } = await filterLiveUrls(collected);
    console.log(`   ✅ Live HTTP 200: ${live.length}`);
    if (skipped.length > 0) {
      console.log(`   ⏭️  Skipped non-200 (${skipped.length}):`);
      for (const s of skipped) {
        console.log(`      • [${s.status || 'ERR'}] ${s.url}`);
      }
    }
    urlsToSubmit = live;
  }

  if (urlsToSubmit.length === 0) {
    console.log(`⚠️ No live URLs to submit.`);
    return;
  }

  // IndexNow allows max 10,000 URLs per batch
  const BATCH_SIZE = 10_000;
  const batches: string[][] = [];
  for (let i = 0; i < urlsToSubmit.length; i += BATCH_SIZE) {
    batches.push(urlsToSubmit.slice(i, i + BATCH_SIZE));
  }

  console.log(`\n📦 Split into ${batches.length} batch(es) (max ${BATCH_SIZE} URLs/batch).\n`);

  for (let b = 0; b < batches.length; b++) {
    const batch = batches[b];
    console.log(`── Batch ${b + 1}/${batches.length} (${batch.length.toLocaleString()} URLs) ──`);
    batch.slice(0, 5).forEach((u) => console.log(`  • ${u}`));
    if (batch.length > 5) {
      console.log(`  ... and ${batch.length - 5} more`);
    }

    for (const endpoint of INDEXNOW_ENDPOINTS) {
      const result = await submitBatch(endpoint, batch, dryRun);
      const icon = result.status === 200 || result.status === 202 ? '✅' : dryRun ? '🔍' : '⚠️';
      console.log(`${icon} [${result.status || 'ERR'}] ${result.endpoint} → ${result.message}`);
    }
    console.log('');
  }

  console.log(`🎉 IndexNow submission completed!`);
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  main().catch((err) => {
    console.error('Fatal IndexNow submission error:', err);
    process.exit(1);
  });
}
