import { NextResponse } from 'next/server';
import { buildHealthCheckupCatalogSchemaJsonLd } from '@/lib/pseo/schema-graph';

export const revalidate = 86400;

export async function GET() {
  const catalog = buildHealthCheckupCatalogSchemaJsonLd();
  return new NextResponse(JSON.stringify(catalog, null, 2), {
    headers: {
      'Content-Type': 'application/ld+json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
