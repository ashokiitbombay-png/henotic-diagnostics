import { NextResponse } from 'next/server';
import {
  DOPPLER_HERO_SERP_IMAGE,
  DOPPLER_SILO_BASE_PATH,
  FEATURED_DOPPLER_PACKAGES,
  PRIMARY_DOPPLER_SLUG,
  STATIC_DOPPLER_GUIDES,
  STATIC_DOPPLER_PAGES,
  toAbsoluteDopplerImageUrl,
} from '@/config/doppler-scan';

/**
 * Image sitemap for the Doppler Studies 4-level silo
 * (Category Hub + 9 Canonical Pillars + Comparison Guide).
 * All image URLs are absolute HTTPS URLs via toAbsoluteDopplerImageUrl().
 */
export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const latestLastMod =
    STATIC_DOPPLER_PAGES.map((p) => p.lastReviewed).sort().at(-1) || '2026-12-24';

  const heroAbs = toAbsoluteDopplerImageUrl(DOPPLER_HERO_SERP_IMAGE);

  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // 1. Category Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}${DOPPLER_SILO_BASE_PATH}</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>weekly</changefreq>');
  parts.push('<priority>0.95</priority>');
  parts.push(`<image:image><image:loc>${xmlEscape(heroAbs)}</image:loc></image:image>`);
  parts.push('</url>');

  // 2. 9 Canonical Pillars
  for (const page of STATIC_DOPPLER_PAGES) {
    const images = Array.from(
      new Set([
        toAbsoluteDopplerImageUrl(page.primaryImage.url),
        ...FEATURED_DOPPLER_PACKAGES.map((p) => toAbsoluteDopplerImageUrl(p.imageUrl)),
      ]),
    );
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${DOPPLER_SILO_BASE_PATH}/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(
      `<priority>${page.slug === PRIMARY_DOPPLER_SLUG ? '0.95' : '0.90'}</priority>`,
    );
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  // 3. Comparison Guide
  for (const guide of STATIC_DOPPLER_GUIDES) {
    const images = Array.from(
      new Set([toAbsoluteDopplerImageUrl(guide.heroImage), heroAbs]),
    );
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}/guides/${guide.slug}</loc>`);
    parts.push(`<lastmod>${guide.lastReviewed}</lastmod>`);
    parts.push('<changefreq>monthly</changefreq>');
    parts.push('<priority>0.85</priority>');
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  parts.push('</urlset>');

  return new NextResponse(parts.join('\n'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
