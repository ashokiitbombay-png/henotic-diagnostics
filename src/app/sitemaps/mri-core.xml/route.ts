import { NextResponse } from 'next/server';
import {
  MRI_COMPARISON_GUIDE,
  MRI_MACRO_HUBS,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  STATIC_MRI_PAGES,
} from '@/config/mri-services';
import { SITEMAP_LASTMOD } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export const revalidate = 3600;

export async function GET() {
  const urls: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: `${BASE_URL}${MRI_SILO_BASE_PATH}`, priority: '0.95', changefreq: 'weekly' },
    ...STATIC_MRI_PAGES.map((p) => ({
      loc: `${BASE_URL}${MRI_SILO_BASE_PATH}/${p.slug}`,
      priority: p.slug === PRIMARY_MRI_SLUG ? '0.95' : '0.90',
      changefreq: 'weekly',
    })),
    {
      loc: `${BASE_URL}/guides/${MRI_COMPARISON_GUIDE.slug}`,
      priority: '0.85',
      changefreq: 'monthly',
    },
    ...MRI_MACRO_HUBS.map((r) => ({
      loc: `${BASE_URL}${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${r.slug}`,
      priority: '0.88',
      changefreq: 'weekly',
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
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
