import { NextResponse } from 'next/server';
import {
  DIAGNOSTIC_HERO_SERP_IMAGE,
  DIAGNOSTIC_MACRO_REGIONS,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  STATIC_DIAGNOSTIC_GUIDES,
  STATIC_DIAGNOSTIC_PAGES,
  toAbsoluteDiagnosticImageUrl,
} from '@/config/diagnostic-center';

/**
 * Core Diagnostic Services XML Sitemap:
 * Hub + 5 Canonical Pillars + Comparison Guide + 9 Regional Macro-Hubs.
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
    STATIC_DIAGNOSTIC_PAGES.map((p) => p.lastReviewed).sort().at(-1) || '2026-12-24';

  const heroAbs = toAbsoluteDiagnosticImageUrl(DIAGNOSTIC_HERO_SERP_IMAGE);

  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>weekly</changefreq>');
  parts.push('<priority>0.95</priority>');
  parts.push(`<image:image><image:loc>${xmlEscape(heroAbs)}</image:loc></image:image>`);
  parts.push('</url>');

  // 5 Pillars
  for (const page of STATIC_DIAGNOSTIC_PAGES) {
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(
      `<priority>${page.slug === PRIMARY_DIAGNOSTIC_SLUG ? '0.95' : '0.90'}</priority>`,
    );
    parts.push(
      `<image:image><image:loc>${xmlEscape(toAbsoluteDiagnosticImageUrl(page.primaryImage.url))}</image:loc></image:image>`,
    );
    parts.push('</url>');
  }

  // Guide
  for (const guide of STATIC_DIAGNOSTIC_GUIDES) {
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}/guides/${guide.slug}</loc>`);
    parts.push(`<lastmod>${guide.lastReviewed}</lastmod>`);
    parts.push('<changefreq>monthly</changefreq>');
    parts.push('<priority>0.85</priority>');
    parts.push(
      `<image:image><image:loc>${xmlEscape(toAbsoluteDiagnosticImageUrl(guide.heroImage))}</image:loc></image:image>`,
    );
    parts.push('</url>');
  }

  // 9 Macro-Hubs
  for (const hub of DIAGNOSTIC_MACRO_REGIONS) {
    parts.push('<url>');
    parts.push(
      `<loc>${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${hub.slug}</loc>`,
    );
    parts.push(`<lastmod>${latestLastMod}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(`<priority>${hub.isComposite ? '0.90' : '0.85'}</priority>`);
    parts.push(`<image:image><image:loc>${xmlEscape(heroAbs)}</image:loc></image:image>`);
    parts.push('</url>');
  }

  parts.push('</urlset>');

  return new NextResponse(parts.join('\n'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
