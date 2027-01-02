/**
 * SEO Moat Validation Script (Unified 5-Level Architecture)
 * Tests all 3 components: Sitemaps & Redirects, Middleware Security, JSON-LD Schemas
 * Run against a deployed URL or local server (`http://127.0.0.1:3002`).
 */

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');

interface TestResult {
  name: string;
  status: 'PASS' | 'FAIL' | 'WARN';
  details: string;
  latencyMs?: number;
}

const results: TestResult[] = [];

const BROWSER_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  Accept: 'text/html,application/xhtml+xml',
  'Accept-Language': 'en-US,en;q=0.9',
};

async function timedFetch(url: string, opts?: RequestInit): Promise<{ res: Response; ms: number }> {
  const start = performance.now();
  const res = await fetch(url, opts);
  const ms = Math.round(performance.now() - start);
  return { res, ms };
}

function collectJsonLdTypes(html: string): { count: number; types: Set<string> } {
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const matches = [...html.matchAll(re)];
  const types = new Set<string>();
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    const obj = node as Record<string, unknown>;
    const t = obj['@type'];
    if (typeof t === 'string') types.add(t);
    else if (Array.isArray(t)) t.forEach((v) => typeof v === 'string' && types.add(v));
    Object.values(obj).forEach(walk);
  };
  for (const m of matches) {
    try {
      walk(JSON.parse(m[1]));
    } catch {
      // ignore unparseable script block
    }
  }
  return { count: matches.length, types };
}

// ── 1. SITEMAP INDEX, SHARDS & LEGACY REDIRECTS ────────────────────────────
async function testSitemapIndex() {
  try {
    const { res, ms } = await timedFetch(`${BASE}/sitemap.xml`);
    const body = await res.text();

    if (res.status !== 200) {
      results.push({ name: 'Sitemap Index HTTP', status: 'FAIL', details: `Status ${res.status}`, latencyMs: ms });
      return;
    }

    results.push({ name: 'Sitemap Index HTTP', status: 'PASS', details: '200 OK', latencyMs: ms });

    const ct = res.headers.get('content-type') || '';
    results.push({
      name: 'Sitemap Index Content-Type',
      status: ct.includes('xml') ? 'PASS' : 'FAIL',
      details: ct,
    });

    const cc = res.headers.get('cache-control') || '';
    results.push({
      name: 'Sitemap Index Cache-Control',
      status: cc.includes('s-maxage') ? 'PASS' : 'WARN',
      details: cc,
    });

    const chunkMatches = body.match(/<sitemap>/g);
    const chunkCount = chunkMatches?.length || 0;
    results.push({
      name: 'Sitemap Chunk Count',
      status: chunkCount > 0 ? 'PASS' : 'FAIL',
      details: `${chunkCount} chunks found`,
    });

    results.push({
      name: 'Sitemap Index XML Valid',
      status: body.includes('<?xml') && body.includes('<sitemapindex') && body.includes('</sitemapindex>') ? 'PASS' : 'FAIL',
      details: body.includes('<sitemapindex') ? 'Valid XML structure' : 'Missing sitemapindex tag',
    });

    // Canonical core shard
    const { res: coreRes, ms: coreMs } = await timedFetch(`${BASE}/sitemaps/core.xml`);
    const coreBody = await coreRes.text();
    const urlCount = (coreBody.match(/<url>/g) || []).length;

    results.push({
      name: 'Core Sitemap HTTP (/sitemaps/core.xml)',
      status: coreRes.status === 200 ? 'PASS' : 'FAIL',
      details: `Status ${coreRes.status}, ${urlCount} URLs`,
      latencyMs: coreMs,
    });

    results.push({
      name: 'Core Sitemap URL Count',
      status: urlCount > 0 && urlCount <= 10000 ? 'PASS' : 'FAIL',
      details: `${urlCount} URLs (max 10,000)`,
    });

    const hasHomepage =
      coreBody.includes('<loc>https://www.henoticdiagnostics.com</loc>') ||
      coreBody.includes('<loc>https://www.henoticdiagnostics.com/</loc>');
    results.push({
      name: 'Core Sitemap Homepage URL',
      status: hasHomepage ? 'PASS' : 'FAIL',
      details: hasHomepage ? 'Homepage found in core.xml' : 'Homepage missing from core.xml',
    });

    // Deprecated numbered sitemap returns 404
    const { res: legacyRes } = await timedFetch(`${BASE}/sitemap/0.xml`);
    results.push({
      name: 'Deprecated Numbered Sitemap 404',
      status: legacyRes.status === 404 ? 'PASS' : 'FAIL',
      details: `Status ${legacyRes.status} (expected 404)`,
    });

    // Canonical unified silo XML shards
    for (const shard of [
      '/sitemaps/services-ct-scans.xml',
      '/sitemaps/services-mri-services.xml',
      '/sitemaps/services-health-checkups.xml',
      '/sitemaps/services-prenatal-testing.xml',
      '/sitemaps/services-bone-health.xml',
      '/sitemaps/services-allergy-testing.xml',
      '/sitemaps/services-interventional-cardiology.xml',
      '/sitemaps/services-cardiology.xml',
    ]) {
      const { res: sRes, ms: sMs } = await timedFetch(`${BASE}${shard}`);
      const sText = await sRes.text();
      const sCount = (sText.match(/<loc>/g) || []).length;
      const ok = sRes.status === 200 && sText.includes('<urlset') && sCount > 0;
      results.push({
        name: `Unified Shard ${shard}`,
        status: ok ? 'PASS' : 'FAIL',
        details: `Status ${sRes.status}, ${sCount} URLs`,
        latencyMs: sMs,
      });
    }

    // Legacy sitemap URLs must 301 redirect cleanly (manual check)
    for (const [legacy, expected] of [
      ['/sitemaps/sitemap-core.xml', '/sitemap.xml'],
      ['/sitemap-health-checkups.xml', '/sitemaps/services-health-checkups.xml'],
    ]) {
      const { res: rRes } = await timedFetch(`${BASE}${legacy}`, { redirect: 'manual' });
      const loc = rRes.headers.get('location') || '';
      const normLoc = loc.startsWith('http') ? new URL(loc).pathname : loc;
      const ok = rRes.status === 301 && normLoc === expected;
      results.push({
        name: `Legacy Sitemap 301 ${legacy}`,
        status: ok ? 'PASS' : 'FAIL',
        details: `Status ${rRes.status} -> ${normLoc} (expected 301 -> ${expected})`,
      });
    }

    results.push({
      name: 'Sitemap Index Latency',
      status: ms < 5000 ? 'PASS' : 'WARN',
      details: `${ms}ms (threshold: <5000ms)`,
      latencyMs: ms,
    });
  } catch (err: unknown) {
    results.push({ name: 'Sitemap Index', status: 'FAIL', details: `Error: ${err instanceof Error ? err.message : String(err)}` });
  }
}

// ── 2. MIDDLEWARE BOT DETECTION & SECURITY HEADERS ─────────────────────────
async function testMiddleware() {
  try {
    const { res, ms } = await timedFetch(`${BASE}/services/mri-services/mri-scan`, {
      headers: BROWSER_HEADERS,
    });
    results.push({
      name: 'Middleware: Normal Browser (MRI)',
      status: res.status === 200 ? 'PASS' : 'FAIL',
      details: `Status ${res.status}`,
      latencyMs: ms,
    });
  } catch (err: unknown) {
    results.push({ name: 'Middleware: Normal Browser (MRI)', status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
  }

  try {
    const { res, ms } = await timedFetch(`${BASE}/services/ct-scans/ct-scan`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        Accept: '*/*',
      },
    });
    results.push({
      name: 'Middleware: Googlebot Whitelist (CT)',
      status: res.status === 200 ? 'PASS' : 'FAIL',
      details: `Status ${res.status} (should be 200)`,
      latencyMs: ms,
    });
  } catch (err: unknown) {
    results.push({ name: 'Middleware: Googlebot Whitelist (CT)', status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
  }

  try {
    const { res, ms } = await timedFetch(`${BASE}/services/pathology-lab-tests/blood-test`, {
      headers: { 'User-Agent': 'python-requests/2.28.0' },
    });
    results.push({
      name: 'Middleware: Block python-requests',
      status: res.status === 403 ? 'PASS' : 'FAIL',
      details: `Status ${res.status} (expected 403)`,
      latencyMs: ms,
    });
  } catch (err: unknown) {
    results.push({ name: 'Middleware: Block python-requests', status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
  }

  try {
    const { res, ms } = await timedFetch(`${BASE}/services/ultrasound-sonography/ultrasound-scan`, {
      headers: { 'User-Agent': '' },
    });
    results.push({
      name: 'Middleware: Block Empty UA',
      status: res.status === 403 ? 'PASS' : 'FAIL',
      details: `Status ${res.status} (expected 403)`,
      latencyMs: ms,
    });
  } catch (err: unknown) {
    results.push({ name: 'Middleware: Block Empty UA', status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
  }

  try {
    const { res, ms } = await timedFetch(`${BASE}/services/_trap/test`, {
      headers: BROWSER_HEADERS,
    });
    results.push({
      name: 'Middleware: Honeypot Trap',
      status: res.status === 403 ? 'PASS' : 'FAIL',
      details: `Status ${res.status} (expected 403)`,
      latencyMs: ms,
    });
  } catch (err: unknown) {
    results.push({ name: 'Middleware: Honeypot Trap', status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
  }

  try {
    const { res } = await timedFetch(`${BASE}/`, { headers: BROWSER_HEADERS });
    const xCTO = res.headers.get('x-content-type-options');
    const xFO = res.headers.get('x-frame-options');
    results.push({
      name: 'Middleware: Security Headers',
      status: xCTO === 'nosniff' && (xFO === 'DENY' || xFO === 'SAMEORIGIN') ? 'PASS' : 'FAIL',
      details: `X-Content-Type-Options: ${xCTO}, X-Frame-Options: ${xFO}`,
    });
  } catch (err: unknown) {
    results.push({ name: 'Middleware: Security Headers', status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
  }
}

// ── 3. JSON-LD SCHEMA VALIDATION ───────────────────────────────────────────
async function testJsonLdSchemas() {
  // Dedicated CT Scan Pillar & L5 Locality
  for (const [label, path] of [
    ['CT Pillar', '/services/ct-scans/ct-scan'],
    ['CT L5 Locality', '/services/ct-scans/hrct-chest/navi-mumbai/kharghar'],
  ]) {
    try {
      const { res, ms } = await timedFetch(`${BASE}${path}`, { headers: BROWSER_HEADERS });
      const html = await res.text();
      const { count, types } = collectJsonLdTypes(html);

      results.push({
        name: `Schema (${label}): JSON-LD Block Count`,
        status: count >= 3 ? 'PASS' : 'FAIL',
        details: `${count} JSON-LD blocks (expected >=3)`,
        latencyMs: ms,
      });

      for (const reqType of [
        'MedicalProcedure',
        'MedicalWebPage',
        'BreadcrumbList',
        'DiagnosticLab',
        'FAQPage',
      ]) {
        results.push({
          name: `Schema (${label}): ${reqType}`,
          status: types.has(reqType) ? 'PASS' : 'FAIL',
          details: types.has(reqType) ? 'Found' : 'Missing',
        });
      }

      results.push({
        name: `Schema (${label}): Latency`,
        status: ms < 3000 ? 'PASS' : 'WARN',
        details: `${ms}ms`,
        latencyMs: ms,
      });
    } catch (err: unknown) {
      results.push({ name: `Schema (${label})`, status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
    }
  }

  // Dedicated bespoke 5-level silos: PET-CT L5, Interventional Cardiology L3 & Phase 4 Generic L3
  const bespokeChecks: Array<{ label: string; path: string; requiredTypes: string[] }> = [
    {
      label: 'PET-CT L5',
      path: '/services/pet-ct-scans/pet-ct/navi-mumbai/vashi',
      requiredTypes: ['MedicalProcedure', 'DiagnosticLab', 'MedicalWebPage', 'BreadcrumbList', 'FAQPage', 'ImageGallery', 'MedicalTest'],
    },
    {
      label: 'Interventional Cardiology L3',
      path: '/services/cardiology/interventional-cardiology/coronary-angioplasty',
      requiredTypes: ['MedicalProcedure', 'MedicalWebPage', 'BreadcrumbList', 'FAQPage', 'ImageGallery'],
    },
    {
      label: 'Liver FibroScan L3',
      path: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan',
      requiredTypes: ['MedicalProcedure', 'MedicalWebPage', 'BreadcrumbList', 'FAQPage', 'ImageGallery'],
    },
  ];

  for (const check of bespokeChecks) {
    try {
      const { res, ms } = await timedFetch(`${BASE}${check.path}`, { headers: BROWSER_HEADERS });
      const html = await res.text();
      const { count, types } = collectJsonLdTypes(html);

      results.push({
        name: `Schema (${check.label}): JSON-LD Block Count`,
        status: count >= 3 ? 'PASS' : 'FAIL',
        details: `${count} JSON-LD blocks (expected >=3)`,
        latencyMs: ms,
      });

      for (const reqType of check.requiredTypes) {
        results.push({
          name: `Schema (${check.label}): ${reqType}`,
          status: types.has(reqType) ? 'PASS' : 'FAIL',
          details: types.has(reqType) ? 'Found' : 'Missing',
        });
      }

      results.push({
        name: `Schema (${check.label}): Latency`,
        status: ms < 3000 ? 'PASS' : 'WARN',
        details: `${ms}ms`,
        latencyMs: ms,
      });
    } catch (err: unknown) {
      results.push({ name: `Schema (${check.label})`, status: 'FAIL', details: err instanceof Error ? err.message : String(err) });
    }
  }
}

// ── MAIN ───────────────────────────────────────────────────────────────────
async function main() {
  console.log(`\nSEO MOAT VALIDATION — ${BASE}`);
  console.log('='.repeat(70));

  await testSitemapIndex();
  await testMiddleware();
  await testJsonLdSchemas();

  console.log('\n' + '-'.repeat(70));
  console.log('RESULTS:');
  console.log('-'.repeat(70));

  let pass = 0;
  let fail = 0;
  let warn = 0;

  for (const r of results) {
    const icon = r.status === 'PASS' ? 'PASS' : r.status === 'FAIL' ? 'FAIL' : 'WARN';
    const latency = r.latencyMs ? ` [${r.latencyMs}ms]` : '';
    console.log(`[${icon}] ${r.name}: ${r.details}${latency}`);
    if (r.status === 'PASS') pass++;
    else if (r.status === 'FAIL') fail++;
    else warn++;
  }

  console.log('\n' + '-'.repeat(70));
  console.log(`SUMMARY: ${pass} PASS | ${fail} FAIL | ${warn} WARN`);

  const latencies = results.filter((r) => r.latencyMs).map((r) => r.latencyMs!);
  if (latencies.length > 0) {
    const avg = Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length);
    const max = Math.max(...latencies);
    console.log(`LATENCY: avg=${avg}ms, max=${max}ms`);
  }

  console.log('='.repeat(70));

  if (fail > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
