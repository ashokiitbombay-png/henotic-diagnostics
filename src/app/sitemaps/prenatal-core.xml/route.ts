import { NextResponse } from 'next/server';
import {
  NIPT_HERO_BANNER_IMAGE,
  NIPT_MACRO_REGIONS,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  STATIC_NIPT_GUIDES,
  STATIC_NIPT_PAGES,
  STATIC_NIPT_PANELS,
  orderPanelsForPage,
} from '@/config/nipt-test';

/**
 * Core NIPT & Prenatal Genetic Screening XML Sitemap.
 * Includes:
 * - /services/prenatal-testing (Category Hub)
 * - 5 Core Non-Cannibalizing NIPT Pillars
 * - /guides/nipt-vs-double-marker-vs-amniocentesis
 * - 9 Regional Macro-Hubs at the 4th physical silo level
 *
 * All image URLs serve strictly from https://cdn.henoticdiagnostics.com/.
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
    STATIC_NIPT_PAGES.map((p) => p.lastReviewed).sort().at(-1) || '2026-12-22';

  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // 1. Category Silo Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}${NIPT_SILO_BASE_PATH}</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>weekly</changefreq>');
  parts.push('<priority>0.95</priority>');
  parts.push(`<image:image><image:loc>${xmlEscape(NIPT_HERO_BANNER_IMAGE)}</image:loc></image:image>`);
  parts.push('</url>');

  // 2. Core NIPT Clinical Pillars (5)
  for (const page of STATIC_NIPT_PAGES) {
    const orderedPanels = orderPanelsForPage(STATIC_NIPT_PANELS, page.featuredPanelCodes);
    const images = Array.from(
      new Set([
        page.primaryImage.url,
        NIPT_HERO_BANNER_IMAGE,
        ...orderedPanels.map((p) => p.imageUrl),
      ]),
    );
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${NIPT_SILO_BASE_PATH}/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(`<priority>${page.slug === PRIMARY_NIPT_SLUG ? '0.95' : '0.90'}</priority>`);
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  // 3. Comparison Guides
  for (const guide of STATIC_NIPT_GUIDES) {
    const images = Array.from(new Set([guide.heroImage, NIPT_HERO_BANNER_IMAGE]));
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

  // 4. 9 Regional Macro-Hubs (4th physical silo level, nipt-test primary pillar only)
  const primaryPage =
    STATIC_NIPT_PAGES.find((p) => p.slug === PRIMARY_NIPT_SLUG) || STATIC_NIPT_PAGES[0];
  for (const hub of NIPT_MACRO_REGIONS) {
    const images = Array.from(new Set([primaryPage.primaryImage.url, NIPT_HERO_BANNER_IMAGE]));
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${hub.slug}</loc>`);
    parts.push(`<lastmod>${primaryPage.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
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
