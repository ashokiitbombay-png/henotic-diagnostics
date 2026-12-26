import { EventEmitter } from 'node:events';
import { REDIS_CHANNELS, publishRedisChannel } from '@/lib/cache/redis';
import type { BookingLead } from './lead-service';

export type LeadRealtimeEvent =
  | { type: 'lead.created'; lead: BookingLead; timestamp: string; eventId?: string }
  | { type: 'lead.updated'; lead: BookingLead; timestamp: string; eventId?: string };

const BUS_KEY = '__henoticLeadRealtimeBus';

type GlobalWithBus = typeof globalThis & {
  [BUS_KEY]?: EventEmitter;
};

function getBus(): EventEmitter {
  const g = globalThis as GlobalWithBus;
  if (!g[BUS_KEY]) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(100);
    g[BUS_KEY] = emitter;
  }
  return g[BUS_KEY]!;
}

/**
 * Publishes a real-time lead event to:
 *   1. In-process `EventEmitter` (zero-latency for local dev, tests & same PM2 worker)
 *   2. Redis Pub/Sub channel `henotic:leads:live` (for multi-instance PM2 fanout)
 */
export function publishLeadEvent(
  event: Omit<LeadRealtimeEvent, 'timestamp'> & { timestamp?: string },
): void {
  try {
    const timestamp = event.timestamp ?? new Date().toISOString();
    const eventId = event.eventId ?? `${event.type}:${event.lead.id}:${timestamp}`;
    const fullEvent: LeadRealtimeEvent = {
      ...event,
      timestamp,
      eventId,
    } as LeadRealtimeEvent;

    getBus().emit('lead', fullEvent);

    // Non-blocking Redis Pub/Sub broadcast (no-ops gracefully when Redis is unset)
    void publishRedisChannel(REDIS_CHANNELS.LEADS_LIVE, fullEvent as unknown as Record<string, unknown>);
  } catch {
    // Never let live notification dispatch fail lead persistence
  }
}

/**
 * Subscribes a listener to live lead creation/update events in this Node worker.
 * Returns an unsubscribe cleanup callback.
 */
export function subscribeLeadEvents(listener: (event: LeadRealtimeEvent) => void): () => void {
  const bus = getBus();
  bus.on('lead', listener);
  return () => {
    bus.off('lead', listener);
  };
}
