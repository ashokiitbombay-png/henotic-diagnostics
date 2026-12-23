import { NextResponse } from 'next/server';
import {
  LIQUID_BIOPSY_HERO_SERP_IMAGE,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_GUIDES,
  STATIC_LIQUID_BIOPSY_PAGES,
  STATIC_LIQUID_BIOPSY_PANELS,
  orderLiquidBiopsyPanelsForPage,
} from '@/config/liquid-biopsy';

/**
 * Canonical Liquid Biopsy NGS Authority XML Sitemap (`/sitemap-liquid-biopsy.xml`).
 * Emits ONLY canonical 4-level silo URLs (Category Hub + 5 Clinical Pillars + Comparison Guide)
 * with verified https://cdn.henoticdiagnostics.com/ images (zero legacy flat URLs).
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
    STATIC_LIQUID_BIOPSY_PAGES.map((p) => p.lastReviewed).sort().at(-1) || '2026-12-23';

  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // Category Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>weekly</changefreq>');
  parts.push('<priority>0.95</priority>');
  parts.push(
    `<image:image><image:loc>${xmlEscape(LIQUID_BIOPSY_HERO_SERP_IMAGE)}</image:loc></image:image>`,
  );
  parts.push('</url>');

  // 5 Canonical Clinical Pillars
  for (const page of STATIC_LIQUID_BIOPSY_PAGES) {
    const orderedPanels = orderLiquidBiopsyPanelsForPage(
      STATIC_LIQUID_BIOPSY_PANELS,
      page.featuredPanelCodes,
    );
    const images = Array.from(
      new Set([
        page.primaryImage.url,
        LIQUID_BIOPSY_HERO_SERP_IMAGE,
        ...orderedPanels.map((p) => p.imageUrl),
      ]),
    );
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(
      `<priority>${page.slug === PRIMARY_LIQUID_BIOPSY_SLUG ? '0.95' : '0.90'}</priority>`,
    );
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  // Comparison Guide
  for (const guide of STATIC_LIQUID_BIOPSY_GUIDES) {
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}/guides/${guide.slug}</loc>`);
    parts.push(`<lastmod>${guide.lastReviewed}</lastmod>`);
    parts.push('<changefreq>monthly</changefreq>');
    parts.push('<priority>0.85</priority>');
    parts.push(
      `<image:image><image:loc>${xmlEscape(guide.heroImage)}</image:loc></image:image>`,
    );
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
