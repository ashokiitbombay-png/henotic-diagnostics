import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getClientIP, rateLimitDistributed } from '@/lib/rate-limit';
import {
  recordWebVitalSamplesAsync,
  type WebVitalSampleInput,
} from '@/lib/performance/web-vitals-store';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const sampleSchema = z.object({
  name: z.enum(['LCP', 'INP', 'CLS', 'FCP', 'TTFB']),
  value: z.number().finite().min(0).max(120_000),
  pathname: z.string().min(1).max(240),
  deviceType: z.enum(['mobile', 'desktop', 'unknown']).optional(),
  navigationType: z.string().max(48).optional(),
  connectionType: z.string().max(32).optional(),
});

const batchSchema = z.union([
  sampleSchema,
  z.array(sampleSchema).min(1).max(10),
  z.object({ metrics: z.array(sampleSchema).min(1).max(10) }),
]);

function noStore204() {
  return new NextResponse(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' },
  });
}

/**
 * POST /api/rum/vitals — lightweight first-party Core Web Vitals beacon endpoint.
 * Accepts single metric objects, arrays, or `{ metrics: [...] }` batches (max 10 items).
 */
export async function POST(request: NextRequest) {
  const ip = getClientIP(request);
  const limiter = await rateLimitDistributed(`rum-vitals:${ip}`, 120, 60_000);
  if (!limiter.success) {
    return noStore204();
  }

  const rawBody = await request.json().catch(() => null);
  const parsed = batchSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid Web Vitals payload.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const samples: WebVitalSampleInput[] = Array.isArray(parsed.data)
    ? parsed.data
    : 'metrics' in parsed.data
      ? parsed.data.metrics
      : [parsed.data];

  await recordWebVitalSamplesAsync(samples);
  return noStore204();
}
