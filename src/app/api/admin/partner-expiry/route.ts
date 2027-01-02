import { NextRequest, NextResponse } from 'next/server';
import { requireStaffAsync } from '@/lib/auth';
import {
  readPartnerExpiryReport,
  scanExpiringPartnerVerifications,
} from '@/lib/pseo/partner-expiry';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Auth-gated endpoint powering the `/admin` Expiring Partner Verifications banner.
 */
export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ['admin', 'front_desk_coordinator']);
  if (!guard.ok) {
    return guard.response;
  }

  const liveReport = scanExpiringPartnerVerifications();
  const cachedReport = readPartnerExpiryReport();

  return NextResponse.json(
    {
      ...liveReport,
      lastWorkerReportAt: cachedReport?.scannedAt ?? null,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  );
}
