import { NextRequest, NextResponse } from 'next/server';
import {
  REDIS_CHANNELS,
  getRedisBackend,
  hasNativeRedisPubSub,
  readRedisLiveLeadEvents,
  subscribeRedisChannel,
} from '@/lib/cache/redis';
import { verifyAdminLeadRequestAsync } from '@/lib/leads/lead-auth';
import { subscribeLeadEvents, type LeadRealtimeEvent } from '@/lib/leads/lead-events';
import { computeLeadAnalyticsAsync } from '@/lib/leads/lead-metrics';
import { getLeadsFileSignature } from '@/lib/leads/lead-service';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_SEEN_EVENT_IDS = 500;

/**
 * Server-Sent Events (SSE) live stream for instant new-booking badges,
 * KPI counter refreshes, and optional audio alerts in `/admin` & `/admin/leads-dashboard`.
 *
 * Transport hierarchy:
 *   1. Native `ioredis` Pub/Sub push (`SUBSCRIBE henotic:leads:live`) — zero polling, sub-50ms fanout
 *   2. Upstash REST list poll (1.5s) when only Upstash REST credentials are configured
 *   3. Lightweight JSONL signature polling (2s) fallback when Redis is unconfigured
 */
export async function GET(request: NextRequest) {
  const auth = await verifyAdminLeadRequestAsync(request, { allowQueryToken: true });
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
  const useNativePubSub = hasNativeRedisPubSub();
  const redisBackend = getRedisBackend();
  const useUpstashPoll = !useNativePubSub && redisBackend === 'upstash';
  const useJsonlPoll = !useNativePubSub && !useUpstashPoll;
  const transport = useNativePubSub
    ? 'redis-native-pubsub+local'
    : useUpstashPoll
      ? 'redis-pubsub+local'
      : 'local-eventemitter+jsonl';

  let lastSignature = useJsonlPoll ? getLeadsFileSignature() : '';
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

      const dispatchLeadEvent = (evt: LeadRealtimeEvent & { _publishedAt?: number }) => {
        if (cleanupDone || !evt?.type || !evt.lead) return;
        if (
          typeof evt._publishedAt === 'number' &&
          Number.isFinite(evt._publishedAt) &&
          evt._publishedAt < streamStartedAtMs
        ) {
          markSeen(evt.eventId);
          return;
        }
        if (markSeen(evt.eventId)) return;
        if (useJsonlPoll) {
          lastSignature = getLeadsFileSignature();
        }
        void computeLeadAnalyticsAsync({ range: 'today', limit: 1 })
          .then((latest) => {
            safeSend(evt.type, {
              lead: evt.lead,
              todayCount: latest.summary.todayCount,
              unreadNewCount: latest.summary.unreadNewCount,
              timestamp: evt.timestamp,
            });
          })
          .catch(() => {
            safeSend(evt.type, {
              lead: evt.lead,
              timestamp: evt.timestamp,
            });
          });
      };

      // Initial snapshot
      void computeLeadAnalyticsAsync({ range: 'today', limit: 1 })
        .then((initial) => {
          safeSend('connected', {
            role: auth.role,
            transport,
            todayCount: initial.summary.todayCount,
            unreadNewCount: initial.summary.unreadNewCount,
            timestamp: new Date().toISOString(),
          });
        })
        .catch(() => {
          safeSend('connected', {
            role: auth.role,
            transport,
            todayCount: 0,
            unreadNewCount: 0,
            timestamp: new Date().toISOString(),
          });
        });

      const unsubscribeLocal = subscribeLeadEvents((evt: LeadRealtimeEvent) => {
        dispatchLeadEvent(evt);
      });

      const unsubscribeRedis = useNativePubSub
        ? subscribeRedisChannel(REDIS_CHANNELS.LEADS_LIVE, (message: string) => {
            try {
              const evt = JSON.parse(message) as LeadRealtimeEvent & { _publishedAt?: number };
              dispatchLeadEvent(evt);
            } catch {
              // Ignore malformed Pub/Sub message
            }
          })
        : () => undefined;

      // Upstash REST polling fallback (ONLY when Upstash REST is configured without native TCP Redis)
      let redisPollBusy = false;
      const redisPollInterval = useUpstashPoll
        ? setInterval(() => {
            if (cleanupDone || redisPollBusy) return;
            redisPollBusy = true;
            readRedisLiveLeadEvents(25)
              .then((serializedRows) => {
                if (cleanupDone || serializedRows.length === 0) return;
                for (let i = serializedRows.length - 1; i >= 0; i--) {
                  try {
                    const evt = JSON.parse(serializedRows[i]) as LeadRealtimeEvent & {
                      _publishedAt?: number;
                    };
                    dispatchLeadEvent(evt);
                  } catch {
                    // Ignore malformed Redis payload
                  }
                }
              })
              .catch(() => undefined)
              .finally(() => {
                redisPollBusy = false;
              });
          }, 1500)
        : null;

      // JSONL stat-check fallback (ONLY when Redis is completely unconfigured)
      const pollInterval = useJsonlPoll
        ? setInterval(() => {
            const nextSig = getLeadsFileSignature();
            if (nextSig !== lastSignature) {
              lastSignature = nextSig;
              void computeLeadAnalyticsAsync({ range: 'today', limit: 1 })
                .then((latest) => {
                  safeSend('leads.synced', {
                    todayCount: latest.summary.todayCount,
                    unreadNewCount: latest.summary.unreadNewCount,
                    latestLead: latest.leads[0] ?? null,
                    timestamp: new Date().toISOString(),
                  });
                })
                .catch(() => undefined);
            }
          }, 2000)
        : null;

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
        if (redisPollInterval) clearInterval(redisPollInterval);
        if (pollInterval) clearInterval(pollInterval);
        clearInterval(heartbeatInterval);
        unsubscribeLocal();
        unsubscribeRedis();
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
