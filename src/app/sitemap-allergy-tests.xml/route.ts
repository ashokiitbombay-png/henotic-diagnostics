import { NextResponse } from 'next/server';
import {
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_SILO_BASE_PATH,
  STATIC_ALLERGY_PAGES,
  STATIC_ALLERGY_PANELS,
  orderAllergyPanelsForPage,
} from '@/config/allergy-test';

/**
 * Image & Authority Sitemap for the canonical Allergy Testing 4-level silo
 * (`/services/allergy-testing` Category Hub + 5 Core Clinical Pillars).
 * Zero legacy 301-redirected flat URLs. All images serve from https://cdn.henoticdiagnostics.com/.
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

  // Category Hub
  parts.push('<url>');
  parts.push(`<loc>${BASE_URL}${ALLERGY_SILO_BASE_PATH}</loc>`);
  parts.push(`<lastmod>${latestLastMod}</lastmod>`);
  parts.push(`<image:image><image:loc>${xmlEscape(ALLERGY_HERO_SERP_IMAGE)}</image:loc></image:image>`);
  parts.push('</url>');

  // 5 Core Silo Pillars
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
