import { EventEmitter } from 'node:events';
import type { BookingLead } from './lead-service';

export type LeadRealtimeEvent =
  | { type: 'lead.created'; lead: BookingLead; timestamp: string }
  | { type: 'lead.updated'; lead: BookingLead; timestamp: string };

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
 * Publishes a real-time lead event to all active SSE subscribers in this Node worker.
 * Cross-worker PM2 sync is supplemented by lightweight JSONL mtime polling inside `/api/leads/stream`.
 */
export function publishLeadEvent(
  event: Omit<LeadRealtimeEvent, 'timestamp'> & { timestamp?: string },
): void {
  try {
    const bus = getBus();
    const fullEvent: LeadRealtimeEvent = {
      ...event,
      timestamp: event.timestamp ?? new Date().toISOString(),
    } as LeadRealtimeEvent;
    bus.emit('lead', fullEvent);
  } catch {
    // Never let live notification dispatch fail lead persistence
  }
}

/**
 * Subscribes a listener to live lead creation/update events.
 * Returns an unsubscribe cleanup callback.
 */
export function subscribeLeadEvents(listener: (event: LeadRealtimeEvent) => void): () => void {
  const bus = getBus();
  bus.on('lead', listener);
  return () => {
    bus.off('lead', listener);
  };
}
