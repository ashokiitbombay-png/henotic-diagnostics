import { NextResponse } from 'next/server';
import {
  MRI_REGION_SHARD_KEYS,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  getMriLocalitiesByShard,
} from '@/config/mri-services';
import { SITEMAP_LASTMOD } from '@/lib/seo/indexing-policy';

const BASE_URL = 'https://www.henoticdiagnostics.com';
const SHARD_SET = new Set<string>(MRI_REGION_SHARD_KEYS);

export const revalidate = 3600;

export async function GET(
  _request: Request,
  context: { params: Promise<{ region: string }> },
) {
  const { region: rawRegion } = await context.params;
  const regionSlug = rawRegion.replace(/\.xml$/i, '').toLowerCase();

  if (!SHARD_SET.has(regionSlug)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  const localities = getMriLocalitiesByShard(regionSlug);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...localities.map(
      (loc) => `  <url>
    <loc>${BASE_URL}${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${loc.slug}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.80</priority>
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
