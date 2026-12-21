import { NextResponse } from 'next/server';
import {
  PRIMARY_WES_SLUG,
  STATIC_GENETIC_GUIDES,
  STATIC_WES_PAGES,
  STATIC_WES_PANELS,
  WES_HERO_SERP_IMAGE,
  WES_MACRO_REGIONS,
  orderWesPanelsForPage,
} from '@/config/wes-test';

/**
 * Core Genetic Testing & Whole Exome Sequencing (WES) XML Sitemap.
 * Includes:
 * - /services/genetic-testing (Category Hub)
 * - 5 Core WES/CES Clinical Pillars
 * - /guides and /guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs
 * - 9 Regional Macro-Hubs at the 4th physical silo level
 *
 * All image URLs serve strictly from https://cdn.henoticdiagnostics.com/.
 */
export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const HUB_IMAGE =
  'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-molecular-diagnostics-lab-team-mobile-with-bg.webp';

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
    STATIC_WES_PAGES.map((p) => p.lastReviewed).sort().at(-1) || '2026-12-21';

  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // 1. Category Silo Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}/services/genetic-testing</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>weekly</changefreq>');
  parts.push('<priority>0.95</priority>');
  parts.push(`<image:image><image:loc>${xmlEscape(HUB_IMAGE)}</image:loc></image:image>`);
  parts.push(`<image:image><image:loc>${xmlEscape(WES_HERO_SERP_IMAGE)}</image:loc></image:image>`);
  parts.push('</url>');

  // 2. Core WES / CES Clinical Pillars (5)
  for (const page of STATIC_WES_PAGES) {
    const orderedPanels = orderWesPanelsForPage(STATIC_WES_PANELS, page.featuredPanelCodes);
    const images = Array.from(
      new Set([
        page.primaryImage.url,
        WES_HERO_SERP_IMAGE,
        ...orderedPanels.map((p) => p.imageUrl),
      ]),
    );
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}/services/genetic-testing/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(`<priority>${page.slug === PRIMARY_WES_SLUG ? '0.95' : '0.90'}</priority>`);
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  // 3. Guides Index
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}/guides</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push('<changefreq>monthly</changefreq>');
  parts.push('<priority>0.80</priority>');
  parts.push(`<image:image><image:loc>${xmlEscape(WES_HERO_SERP_IMAGE)}</image:loc></image:image>`);
  parts.push('</url>');

  // 4. Comparison Guides
  for (const guide of STATIC_GENETIC_GUIDES) {
    const images = Array.from(new Set([guide.heroImage, WES_HERO_SERP_IMAGE]));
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

  // 5. 9 Regional Macro-Hubs (4th physical silo level, WES primary pillar only)
  const primaryPage = STATIC_WES_PAGES.find((p) => p.slug === PRIMARY_WES_SLUG) || STATIC_WES_PAGES[0];
  for (const hub of WES_MACRO_REGIONS) {
    const images = Array.from(new Set([primaryPage.primaryImage.url, WES_HERO_SERP_IMAGE]));
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}/services/genetic-testing/${PRIMARY_WES_SLUG}/${hub.slug}</loc>`);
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
