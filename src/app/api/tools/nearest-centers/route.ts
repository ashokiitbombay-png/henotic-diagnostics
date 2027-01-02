import { NextRequest, NextResponse } from 'next/server';
import { findNearestDiagnosticCenters } from '@/lib/clinical/nearest-center';
import { getClientIP, rateLimitDistributed } from '@/lib/rate-limit';
import type { PartnerServiceCategory } from '@/config/certified-partners';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const VALID_MODALITIES = new Set<string>([
  'all',
  'blood-test',
  'ultrasound',
  'pet-ct',
  'mri-scan',
  'ct-scan',
  '2d-echo',
  'neuro',
  'dexa',
  'mammography',
  'fibroscan',
  'urology',
  'specialist',
]);

/**
 * GET /api/tools/nearest-centers — ranks Henotic's certified partner network by
 * exact PIN match, Haversine GPS/locality distance, and imaging/pathology modality.
 */
export async function GET(request: NextRequest) {
  const ip = getClientIP(request);
  const limiter = await rateLimitDistributed(`tools-nearest:${ip}`, 60, 60_000);
  if (!limiter.success) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment and try again.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.max(1, Math.ceil((limiter.resetTime - Date.now()) / 1000))),
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  const sp = request.nextUrl.searchParams;
  const pincode = (sp.get('pincode') || '').trim();
  const q = (sp.get('q') || '').trim();
  const rawModality = (sp.get('modality') || 'all').trim().toLowerCase();
  const modality = (VALID_MODALITIES.has(rawModality) ? rawModality : 'all') as
    | PartnerServiceCategory
    | 'all';
  const rawLimit = Number(sp.get('limit') || '8');
  const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(20, Math.floor(rawLimit))) : 8;

  let lat: number | undefined;
  let lng: number | undefined;
  const latStr = sp.get('lat');
  const lngStr = sp.get('lng');

  if (latStr !== null || lngStr !== null) {
    const parsedLat = Number(latStr);
    const parsedLng = Number(lngStr);
    if (
      !Number.isFinite(parsedLat) ||
      !Number.isFinite(parsedLng) ||
      parsedLat < -90 ||
      parsedLat > 90 ||
      parsedLng < -180 ||
      parsedLng > 180
    ) {
      return NextResponse.json(
        { error: 'Invalid latitude/longitude coordinates.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } },
      );
    }
    lat = parsedLat;
    lng = parsedLng;
  }

  const result = findNearestDiagnosticCenters({
    pincode,
    query: q,
    lat,
    lng,
    modality,
    limit,
  });

  return NextResponse.json(result, {
    status: 200,
    headers: {
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
    },
  });
}
