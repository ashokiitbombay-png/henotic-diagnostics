import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth';
import {
  listWebhookDeliveriesAsync,
  processWebhookRetryQueue,
  replayDeadLetterWebhook,
  type OutboundWebhookStatus,
} from '@/lib/webhook/outbound-dispatcher';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store',
};

const VALID_STATUSES = new Set<OutboundWebhookStatus>([
  'pending',
  'retrying',
  'delivered',
  'dead_letter',
]);

export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const rawStatus = (request.nextUrl.searchParams.get('status') || '').trim() as OutboundWebhookStatus;
  const status = VALID_STATUSES.has(rawStatus) ? rawStatus : undefined;
  const rawLimit = Number(request.nextUrl.searchParams.get('limit') || '100');

  const data = await listWebhookDeliveriesAsync({
    status,
    limit: Number.isFinite(rawLimit) ? rawLimit : 100,
  });

  return NextResponse.json(data, { status: 200, headers: NO_STORE_HEADERS });
}

export async function POST(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const body = (await request.json().catch(() => null)) as
    | { action?: string; id?: string }
    | null;

  if (body?.action === 'replay') {
    const id = (body.id || '').trim();
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Delivery id is required.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
    const updated = await replayDeadLetterWebhook(id);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Webhook delivery not found.' },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }
    return NextResponse.json(
      { success: true, delivery: updated },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  if (body?.action === 'process-queue') {
    const result = await processWebhookRetryQueue();
    return NextResponse.json(
      { success: true, result },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  return NextResponse.json(
    { success: false, error: 'Unsupported action. Use "replay" or "process-queue".' },
    { status: 400, headers: NO_STORE_HEADERS },
  );
}
