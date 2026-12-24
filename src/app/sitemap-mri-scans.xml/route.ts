import { NextResponse } from 'next/server';
import {
  MRI_COMPARISON_GUIDE,
  MRI_HERO_SERP_IMAGE,
  MRI_IMAGES,
  MRI_SILO_BASE_PATH,
  STATIC_MRI_PAGES,
  toAbsoluteMriImageUrl,
} from '@/config/mri-services';
import { SITEMAP_LASTMOD } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const revalidate = 3600;

export async function GET() {
  const entries: Array<{
    loc: string;
    priority: string;
    changefreq: string;
    imgUrl: string;
    imgTitle: string;
    imgCaption: string;
  }> = [
    {
      loc: `${BASE_URL}${MRI_SILO_BASE_PATH}`,
      priority: '0.95',
      changefreq: 'weekly',
      imgUrl: toAbsoluteMriImageUrl(MRI_HERO_SERP_IMAGE),
      imgTitle: 'MRI Services (3.0T Wide-Bore) — Henotic Diagnostics',
      imgCaption: 'Wide-bore 3.0 Tesla non-ionising MRI hub covering 14 clinical pillars and 92 official examinations.',
    },
    ...STATIC_MRI_PAGES.map((p) => ({
      loc: `${BASE_URL}${MRI_SILO_BASE_PATH}/${p.slug}`,
      priority: p.slug === 'mri-scan' ? '0.95' : '0.90',
      changefreq: 'weekly',
      imgUrl: toAbsoluteMriImageUrl(p.primaryImage.url),
      imgTitle: p.keyword,
      imgCaption: p.primaryImage.caption,
    })),
    {
      loc: `${BASE_URL}/guides/${MRI_COMPARISON_GUIDE.slug}`,
      priority: '0.85',
      changefreq: 'monthly',
      imgUrl: toAbsoluteMriImageUrl(MRI_IMAGES.wideBoreScanner),
      imgTitle: MRI_COMPARISON_GUIDE.keyword,
      imgCaption: MRI_COMPARISON_GUIDE.heroImageAlt,
    },
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries.map(
      (e) => `  <url>
    <loc>${esc(e.loc)}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
    <image:image>
      <image:loc>${esc(e.imgUrl)}</image:loc>
      <image:title>${esc(e.imgTitle)}</image:title>
      <image:caption>${esc(e.imgCaption)}</image:caption>
    </image:image>
  </url>`,
    ),
    '</urlset>',
  ].join('\n');

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
