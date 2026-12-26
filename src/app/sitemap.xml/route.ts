import { NextResponse } from 'next/server';
import { buildMasterSitemapIndexXml } from '@/lib/pseo/sitemaps';

export const revalidate = 3600;

export async function GET() {
  const xml = buildMasterSitemapIndexXml();
  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
