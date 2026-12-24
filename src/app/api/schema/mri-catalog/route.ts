import { NextResponse } from 'next/server';
import { buildMriCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

export const revalidate = 3600;

export async function GET() {
  const catalog = buildMriCatalogSchemaJsonLd();
  return NextResponse.json(catalog, {
    status: 200,
    headers: {
      'Content-Type': 'application/ld+json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
