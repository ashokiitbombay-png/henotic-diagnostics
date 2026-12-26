import { NextRequest, NextResponse } from 'next/server';
import { getRedis, readRedisLiveLeadEvents } from '@/lib/cache/redis';
import { verifyAdminLeadRequest } from '@/lib/leads/lead-auth';
import { subscribeLeadEvents, type LeadRealtimeEvent } from '@/lib/leads/lead-events';
import { computeLeadAnalytics } from '@/lib/leads/lead-metrics';
import { getLeadsFileSignature } from '@/lib/leads/lead-service';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_SEEN_EVENT_IDS = 500;

/**
 * Server-Sent Events (SSE) live stream for instant new-booking badges,
 * KPI counter refreshes, and optional audio alerts in `/admin` & `/admin/leads-dashboard`.
 *
 * Multi-instance PM2 scaling:
 *   1. In-process `EventEmitter` (zero-latency on same worker & single-process dev/tests)
 *   2. Redis Pub/Sub fanout log (`henotic:leads:live` via Upstash REST list) when Redis is configured
 *   3. Lightweight JSONL signature polling (2s) fallback when Redis is unconfigured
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
  const streamStartedAtMs = Date.now();
  const seenEventIds = new Set<string>();
  let lastSignature = getLeadsFileSignature();
  let cleanupDone = false;

  const markSeen = (eventId?: string): boolean => {
    if (!eventId) return false;
    if (seenEventIds.has(eventId)) return true;
    if (seenEventIds.size >= MAX_SEEN_EVENT_IDS) {
      const oldest = seenEventIds.values().next().value;
      if (oldest !== undefined) seenEventIds.delete(oldest);
    }
    seenEventIds.add(eventId);
    return false;
  };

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
        transport: getRedis() ? 'redis-pubsub+local' : 'local-eventemitter+jsonl',
        todayCount: initial.summary.todayCount,
        unreadNewCount: initial.summary.unreadNewCount,
        timestamp: new Date().toISOString(),
      });

      const unsubscribe = subscribeLeadEvents((evt: LeadRealtimeEvent) => {
        if (markSeen(evt.eventId)) return;
        lastSignature = getLeadsFileSignature();
        const latest = computeLeadAnalytics({ range: 'today', limit: 1 });
        safeSend(evt.type, {
          lead: evt.lead,
          todayCount: latest.summary.todayCount,
          unreadNewCount: latest.summary.unreadNewCount,
          timestamp: evt.timestamp,
        });
      });

      // Redis cross-instance Pub/Sub fanout poll (only active when Redis is configured)
      let redisPollBusy = false;
      const redisPollInterval = setInterval(() => {
        if (cleanupDone || redisPollBusy || !getRedis()) return;
        redisPollBusy = true;
        readRedisLiveLeadEvents(25)
          .then((serializedRows) => {
            if (cleanupDone || serializedRows.length === 0) return;
            for (let i = serializedRows.length - 1; i >= 0; i--) {
              try {
                const evt = JSON.parse(serializedRows[i]) as LeadRealtimeEvent & {
                  _publishedAt?: number;
                };
                if (!evt?.type || !evt.lead) continue;
                const publishedAt =
                  typeof evt._publishedAt === 'number'
                    ? evt._publishedAt
                    : Date.parse(evt.timestamp || '');
                if (Number.isFinite(publishedAt) && publishedAt < streamStartedAtMs) {
                  markSeen(evt.eventId);
                  continue;
                }
                if (markSeen(evt.eventId)) continue;
                const latest = computeLeadAnalytics({ range: 'today', limit: 1 });
                safeSend(evt.type, {
                  lead: evt.lead,
                  todayCount: latest.summary.todayCount,
                  unreadNewCount: latest.summary.unreadNewCount,
                  timestamp: evt.timestamp,
                });
              } catch {
                // Ignore malformed Redis payload
              }
            }
          })
          .catch(() => undefined)
          .finally(() => {
            redisPollBusy = false;
          });
      }, 1500);

      // Cross-worker PM2 JSONL watcher (2s lightweight stat check fallback)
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
        clearInterval(redisPollInterval);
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
