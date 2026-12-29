import { describe, it, expect } from 'vitest';
import { pathToRegexp } from 'next/dist/compiled/path-to-regexp';
import { checkCustomRoutes } from 'next/dist/lib/load-custom-routes';
import nextConfig from '../next.config';

const IMMUTABLE_CACHE = 'public, max-age=31536000, immutable';

type HeaderEntry = {
  source: string;
  headers: Array<{ key: string; value: string }>;
};

async function resolveCacheControl(pathname: string): Promise<string | undefined> {
  const rules = (await nextConfig.headers!()) as HeaderEntry[];
  let value: string | undefined;
  for (const rule of rules) {
    const re = pathToRegexp(rule.source);
    if (!re.test(pathname)) continue;
    const cc = rule.headers.find((h) => h.key.toLowerCase() === 'cache-control');
    if (cc) value = cc.value;
  }
  return value;
}

describe('Static asset Cache-Control headers & image cache TTL', () => {
  it('sets images.minimumCacheTTL to 31536000 (1 year)', () => {
    expect(nextConfig.images?.minimumCacheTTL).toBe(31536000);
  });

  it('produces valid Next.js header routes', async () => {
    const rules = (await nextConfig.headers!()) as HeaderEntry[];
    expect(() => checkCustomRoutes(rules, 'header')).not.toThrow();
  });

  it('serves immutable 1-year Cache-Control for static asset paths and extensions', async () => {
    const staticAssets = [
      '/images/fertility/hero.webp',
      '/icons/logo.svg',
      '/fonts/inter.woff2',
      '/patterns/cubes.png',
      '/favicon.ico',
      '/icon-192.png',
      '/apple-touch-icon.png',
      '/nested/gallery/photo.avif',
    ];

    for (const asset of staticAssets) {
      expect(await resolveCacheControl(asset), asset).toBe(IMMUTABLE_CACHE);
    }
  });

  it('never applies immutable public caching to dynamic HTML/RSC, API, private prescriptions, sw.js, manifest, or tool routes', async () => {
    const nonImmutablePaths = [
      '/',
      '/services/mri-services/mri-brain',
      '/services/prenatal-testing/nipt-test',
      '/api/leads/prescriptions/rx-123.png',
      '/api/og',
      '/sw.js',
      '/manifest.json',
      '/sitemap.xml',
      '/sitemaps/core.xml',
      '/booking-system/index.html',
      '/booking-system/booking-tailwind.css',
      '/seo-image-optimizer/index.html',
    ];

    for (const path of nonImmutablePaths) {
      expect(await resolveCacheControl(path), path).not.toBe(IMMUTABLE_CACHE);
    }
  });
});
