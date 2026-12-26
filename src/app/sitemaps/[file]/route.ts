import { unstable_cache } from 'next/cache';
import { NextResponse } from 'next/server';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';

export const revalidate = 3600;

const getCachedSitemapShardXml = unstable_cache(
  async (file: string) => buildSitemapShardXml(file),
  ['pseo-sitemap-shard'],
  { tags: ['sitemaps'], revalidate: 3600 },
);

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;
  let xml: string | null = null;
  try {
    xml = await getCachedSitemapShardXml(file);
  } catch {
    // Fallback when invoked outside Next.js incremental cache context (e.g., Vitest).
    xml = buildSitemapShardXml(file);
  }
  if (!xml) {
    return new NextResponse('Sitemap shard not found', { status: 404 });
  }
  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
