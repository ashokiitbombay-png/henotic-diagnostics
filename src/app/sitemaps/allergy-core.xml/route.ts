import { NextResponse } from 'next/server';
import {
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_MACRO_REGIONS,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_GUIDES,
  STATIC_ALLERGY_PAGES,
  STATIC_ALLERGY_PANELS,
  orderAllergyPanelsForPage,
} from '@/config/allergy-test';

/**
 * Core Allergy Testing & Specific IgE XML Sitemap.
 * Includes:
 * - /services/allergy-testing (Category Hub)
 * - 5 Core Non-Cannibalizing Allergy Pillars
 * - /guides/allergy-blood-test-vs-skin-prick-test-vs-total-ige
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
    STATIC_ALLERGY_PAGES.map((p) => p.lastReviewed).sort().at(-1) || '2026-12-22';

  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // 1. Category Silo Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}${ALLERGY_SILO_BASE_PATH}</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>weekly</changefreq>');
  parts.push('<priority>0.95</priority>');
  parts.push(`<image:image><image:loc>${xmlEscape(ALLERGY_HERO_SERP_IMAGE)}</image:loc></image:image>`);
  parts.push('</url>');

  // 2. Core Allergy Clinical Pillars (5)
  for (const page of STATIC_ALLERGY_PAGES) {
    const orderedPanels = orderAllergyPanelsForPage(STATIC_ALLERGY_PANELS, page.featuredPanelCodes);
    const images = Array.from(
      new Set([
        page.primaryImage.url,
        ALLERGY_HERO_SERP_IMAGE,
        ...orderedPanels.map((p) => p.imageUrl),
      ]),
    );
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(`<priority>${page.slug === PRIMARY_ALLERGY_SLUG ? '0.95' : '0.90'}</priority>`);
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  // 3. Comparison Guides
  for (const guide of STATIC_ALLERGY_GUIDES) {
    const images = Array.from(new Set([guide.heroImage, ALLERGY_HERO_SERP_IMAGE]));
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

  // 4. 9 Regional Macro-Hubs (4th physical silo level, allergy-blood-test primary pillar only)
  const primaryPage =
    STATIC_ALLERGY_PAGES.find((p) => p.slug === PRIMARY_ALLERGY_SLUG) || STATIC_ALLERGY_PAGES[0];
  for (const hub of ALLERGY_MACRO_REGIONS) {
    const images = Array.from(new Set([primaryPage.primaryImage.url, ALLERGY_HERO_SERP_IMAGE]));
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${hub.slug}</loc>`);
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
