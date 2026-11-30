import { NextResponse } from 'next/server';
import {
  DEXA_HERO_SERP_IMAGE,
  STATIC_DEXA_PAGES,
  STATIC_DEXA_PANELS,
  orderDexaPanelsForPage,
} from '@/config/dexa-scan';
import { TYPO_REDIRECT_SLUGS } from '@/lib/seo/indexing-policy';

/**
 * Image & Authority Sitemap for all 47 canonical DEXA Bone Scan & Osteoporosis L1 pages.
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
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const page of STATIC_DEXA_PAGES) {
    if (page.slug in TYPO_REDIRECT_SLUGS) continue;
    const orderedPanels = orderDexaPanelsForPage(STATIC_DEXA_PANELS, page.featuredPanelCodes);
    const images = Array.from(
      new Set([
        page.primaryImage.url,
        DEXA_HERO_SERP_IMAGE,
        ...orderedPanels.map((p) => p.imageUrl),
      ]),
    );

    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}/services/${page.slug}</loc>`);
    parts.push(`<lastmod>${page.lastReviewed}</lastmod>`);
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
