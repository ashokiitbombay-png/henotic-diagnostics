import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminLeadRequest } from '@/lib/leads/lead-auth';
import { subscribeLeadEvents, type LeadRealtimeEvent } from '@/lib/leads/lead-events';
import { computeLeadAnalytics } from '@/lib/leads/lead-metrics';
import { getLeadsFileSignature } from '@/lib/leads/lead-service';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Server-Sent Events (SSE) live stream for instant new-booking badges,
 * KPI counter refreshes, and optional audio alerts in `/admin` & `/admin/leads-dashboard`.
 *
 * Uses both in-process `EventEmitter` (zero-latency same worker) AND lightweight
 * JSONL signature polling (2s) so events submitted on PM2 Worker 1 push seamlessly
 * to dashboards attached to PM2 Worker 2.
 */
export async function GET(request: NextRequest) {
  const auth = verifyAdminLeadRequest(request, { allowQueryToken: true });
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized SSE stream access.' },
      {
        status: 401,
        headers: { 'Cache-Control': 'no-store' },
      },
    );
  }

  const encoder = new TextEncoder();
  let lastSignature = getLeadsFileSignature();
  let cleanupDone = false;

  const stream = new ReadableStream({
    start(controller) {
      const safeSend = (eventName: string, data: unknown) => {
        if (cleanupDone) return;
        try {
          controller.enqueue(
            encoder.encode(`event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`),
          );
        } catch {
          // Stream likely closed by client
        }
      };

      // Initial snapshot
      const initial = computeLeadAnalytics({ range: 'today', limit: 1 });
      safeSend('connected', {
        role: auth.role,
        todayCount: initial.summary.todayCount,
        unreadNewCount: initial.summary.unreadNewCount,
        timestamp: new Date().toISOString(),
      });

      const unsubscribe = subscribeLeadEvents((evt: LeadRealtimeEvent) => {
        lastSignature = getLeadsFileSignature();
        const latest = computeLeadAnalytics({ range: 'today', limit: 1 });
        safeSend(evt.type, {
          lead: evt.lead,
          todayCount: latest.summary.todayCount,
          unreadNewCount: latest.summary.unreadNewCount,
          timestamp: evt.timestamp,
        });
      });

      // Cross-worker PM2 JSONL watcher (2s lightweight stat check)
      const pollInterval = setInterval(() => {
        const nextSig = getLeadsFileSignature();
        if (nextSig !== lastSignature) {
          lastSignature = nextSig;
          const latest = computeLeadAnalytics({ range: 'today', limit: 1 });
          safeSend('leads.synced', {
            todayCount: latest.summary.todayCount,
            unreadNewCount: latest.summary.unreadNewCount,
            latestLead: latest.leads[0] ?? null,
            timestamp: new Date().toISOString(),
          });
        }
      }, 2000);

      // Keepalive heartbeat every 20s to prevent proxy idle disconnects
      const heartbeatInterval = setInterval(() => {
        if (cleanupDone) return;
        try {
          controller.enqueue(encoder.encode(': heartbeat\n\n'));
        } catch {
          // ignore
        }
      }, 20000);

      const cleanup = () => {
        if (cleanupDone) return;
        cleanupDone = true;
        clearInterval(pollInterval);
        clearInterval(heartbeatInterval);
        unsubscribe();
        try {
          controller.close();
        } catch {
          // already closed
        }
      };

      request.signal.addEventListener('abort', cleanup);
    },
  });

  return new NextResponse(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
