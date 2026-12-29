import { describe, it, expect, afterEach } from 'vitest';
import { createRequire } from 'node:module';
import { NextRequest } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { flushRouteActionCache, lookupRouteAction } from '@/lib/pseo/route-action-cache';
import { proxy } from '@/proxy';

const require = createRequire(import.meta.url);
const { pathToRegexp, compile } = require(
  path.join(process.cwd(), 'node_modules/next/dist/compiled/path-to-regexp'),
);
const { checkCustomRoutes } = require(
  path.join(process.cwd(), 'node_modules/next/dist/lib/load-custom-routes'),
);
const { getPathMatch } = require(
  path.join(process.cwd(), 'node_modules/next/dist/shared/lib/router/utils/path-match'),
);
const { prepareDestination } = require(
  path.join(process.cwd(), 'node_modules/next/dist/shared/lib/router/utils/prepare-destination'),
);

describe('Unified single-hop 301/308 redirects (next.config.ts + proxy LRU)', () => {
  const originalEnv = { ...process.env };
  const tempDirs: string[] = [];

  afterEach(() => {
    process.env = { ...originalEnv };
    flushRouteActionCache();
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop()!;
      if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('enforces 301 (no 308, no loops, no 2-hop chains) for 1-, 2-, and 3-segment legacy URLs', async () => {
    const mod = await import('../next.config');
    const nextConfig = (mod.default || mod) as {
      redirects: () => Promise<Array<{ source: string; destination: string; permanent?: boolean; statusCode?: number }>>;
      headers: () => Promise<Array<{ source: string }>>;
      rewrites: () => Promise<Array<{ source: string; destination: string }>>;
    };
    const rules = await nextConfig.redirects();
    const [headers, rewrites] = await Promise.all([nextConfig.headers(), nextConfig.rewrites()]);
    expect(rules.length + headers.length + rewrites.length).toBeLessThanOrEqual(700);
    expect(() => checkCustomRoutes(rules, 'redirect')).not.toThrow();

    // Shadowed duplicate legal pages must be removed so 301s own them cleanly
    for (const removedDir of ['refund-returns', 'return-policy', 'disclaimers']) {
      expect(fs.existsSync(path.join(process.cwd(), 'src/app/(legal)', removedDir))).toBe(false);
    }

    for (const r of rules) {
      expect(r.permanent, r.source).toBeUndefined();
      expect(r.statusCode, r.source).toBe(301);
      expect(r.source, r.source).not.toBe(r.destination);
    }

    const compiled = rules.map((r) => {
      const keys: Array<{ name: string }> = [];
      const re = pathToRegexp(r.source, keys);
      const toPath = compile(r.destination);
      return { ...r, keys, re, toPath };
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
      ['/services/ct-scan', '/services/ct-scans/ct-scan'],
      ['/services/ct-scan/navi-mumbai', '/services/ct-scans/ct-scan/navi-mumbai'],
      ['/services/ct-scan/navi-mumbai/kharghar', '/services/ct-scans/ct-scan/navi-mumbai/kharghar'],
      ['/services/ct-scan/western-suburbs/andheri-west', '/services/ct-scans/ct-scan/western-suburbs-mumbai/andheri-west'],
      ['/services/pet-scan', '/services/pet-ct-scans/pet-ct'],
      ['/services/category/ct-scan', '/services/ct-scans'],
      ['/services/category/pet-ct', '/services/pet-ct-scans'],
      ['/sitemap-mri-scans.xml', '/sitemaps/services-mri-services.xml'],
      ['/api/schema/mri-catalog', '/api/schema/mri-services'],
      ['/services/genetic-testing/whole-exome-sequencing/pune-city', '/services/genetic-testing/whole-exome-sequencing/pune'],
      ['/services/dexa-bone-scan/navi-mumbai/kharghar', '/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar'],
      ['/services/bone-health/navi-mumbai/kharghar', '/services/bone-health/dexa-bone-scan/navi-mumbai/kharghar'],
      ['/services/mri-scans/mri-ls-spine/navi-mumbai/kharghar', '/services/mri-services/mri-spine/navi-mumbai/kharghar'],
      ['/services/ct-scans/ct-head/navi-mumbai/kharghar', '/services/ct-scans/ct-brain/navi-mumbai/kharghar'],
      ['/refund-returns', '/refund-policy'],
      ['/return-policy', '/refund-policy'],
      ['/disclaimers', '/medical-disclaimer'],
    ];

    for (const [src, expected] of cases) {
      const hop1 = matchOnce(src);
      expect(hop1, src).not.toBeNull();
      expect(hop1!.statusCode, src).toBe(301);
      expect(hop1!.destination, src).toBe(expected);
      expect(matchOnce(hop1!.destination), `${src} -> 2nd hop`).toBeNull();
    }

    // Verify Next.js runtime matcher + prepareDestination produce clean URLs with empty query strings
    const runtimeCases: Array<[string, string]> = [
      ['/services/cardiology/angioplasty/pune', '/services/cardiology/interventional-cardiology/coronary-angioplasty/pune'],
      ['/services/angioplasty/pune', '/services/cardiology/interventional-cardiology/coronary-angioplasty/pune'],
      ['/services/cardiology/ptca/navi-mumbai/kharghar', '/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar'],
      ['/services/cardiology/tmvr', '/services/cardiology/interventional-cardiology/transcatheter-mitral-valve-repair'],
      ['/services/tmvr', '/services/cardiology/interventional-cardiology/transcatheter-mitral-valve-repair'],
      ['/services/pet-scan/western-suburbs/mira-bhayandar', '/services/pet-ct-scans/pet-ct/thane/mira-road'],
      ['/services/pet-ct-scans/pet-scan/pune-city', '/services/pet-ct-scans/pet-ct/pune'],
      ['/services/pet-ct-scans/pet-scan/pune-city/wakad', '/services/pet-ct-scans/pet-ct/pune/wakad'],
      ['/sitemaps/bone-health-core.xml', '/sitemaps/services-bone-health.xml'],
      ['/sitemaps/bone-health-locations/mumbai', '/sitemaps/services-bone-health.xml'],
      ['/sitemaps/wes-core.xml', '/sitemaps/services-genetic-testing.xml'],
      ['/services/mri-services/mri-scan/mumbai-suburban', '/services/mri-services/mri-scan/western-suburbs-mumbai'],
      ['/services/mri-scan/mumbai-suburban/mumbra', '/services/mri-services/mri-scan/thane/mumbra'],
      ['/services/womens-fertility/follicular-study/south-central-mumbai', '/services/womens-fertility/follicular-study/south-mumbai'],
    ];
    const nextMatchers = rules.map((r) => ({ ...r, match: getPathMatch(r.source) }));
    for (const [src, expected] of runtimeCases) {
      let resolved: { pathname: string; query: Record<string, unknown> } | null = null;
      for (const r of nextMatchers) {
        const params = r.match(src);
        if (!params) continue;
        const prep = prepareDestination({ appendParamsToQuery: false, destination: r.destination, params, query: {} });
        resolved = { pathname: prep.parsedDestination.pathname, query: prep.parsedDestination.query };
        break;
      }
      expect(resolved, `runtime ${src}`).not.toBeNull();
      expect(resolved!.pathname, `runtime path ${src}`).toBe(expected);
      expect(resolved!.query, `runtime query ${src}`).toEqual({});
    }
    // Verify legacy 5- & 6-segment mumbai-suburban URLs resolve via lookupRouteAction to each locality's exact canonical region
    const mumbaiSuburbanCases: Array<[string, string]> = [
      ['/services/mri-services/mri-spine/mumbai-suburban/andheri-west', '/services/mri-services/mri-spine/western-suburbs-mumbai/andheri-west'],
      ['/services/ct-scans/ct-brain/mumbai-suburban/bandra', '/services/ct-scans/ct-brain/western-suburbs-mumbai/bandra'],
      ['/services/mri-services/mri-spine/mumbai-suburban/mumbra', '/services/mri-services/mri-spine/thane/mumbra'],
      ['/services/cardiology/interventional-cardiology/coronary-angioplasty/mumbai-suburban/andheri-west', '/services/cardiology/interventional-cardiology/coronary-angioplasty/western-suburbs-mumbai/andheri-west'],
    ];
    for (const [src, expected] of mumbaiSuburbanCases) {
      expect(matchOnce(src), `next.config.ts must not override ${src}`).toBeNull();
      expect(lookupRouteAction(src), `lookupRouteAction ${src}`).toEqual({
        action: '301',
        destination: expected,
      });
    }
  }, 15000);

  it('serves pre-stream 301 and 308 redirects from SLUG_REDIRECTS_FILE via lookupRouteAction and proxy()', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'henotic-slug-redirects-'));
    tempDirs.push(dir);
    const file = path.join(dir, 'slug-redirects.json');
    fs.writeFileSync(
      file,
      JSON.stringify([
        { fromPath: '/services/mri-ls-spine', toPath: '/services/mri-services/mri-spine', statusCode: 301 },
        { fromPath: '/services/legacy-bmd-alias/navi-mumbai/kharghar', toPath: '/services/bone-health/dexa-bone-scan/kharghar', statusCode: 308 },
      ]),
    );
    process.env.SLUG_REDIRECTS_FILE = file;
    flushRouteActionCache();

    expect(lookupRouteAction('/services/mri-ls-spine')).toEqual({
      action: '301',
      destination: '/services/mri-services/mri-spine',
    });
    expect(lookupRouteAction('/services/legacy-bmd-alias/navi-mumbai/kharghar')).toEqual({
      action: '308',
      destination: '/services/bone-health/dexa-bone-scan/kharghar',
    });

    const r301 = proxy(
      new NextRequest('https://www.henoticdiagnostics.com/services/mri-ls-spine', {
        headers: { 'user-agent': 'Googlebot/2.1' },
      }),
    );
    expect(r301.status).toBe(301);
    expect(r301.headers.get('location')).toBe('https://www.henoticdiagnostics.com/services/mri-services/mri-spine');

    const r308 = proxy(
      new NextRequest('https://www.henoticdiagnostics.com/services/legacy-bmd-alias/navi-mumbai/kharghar', {
        headers: { 'user-agent': 'Googlebot/2.1' },
      }),
    );
    expect(r308.status).toBe(308);
    expect(r308.headers.get('location')).toBe('https://www.henoticdiagnostics.com/services/bone-health/dexa-bone-scan/kharghar');
  });
});
