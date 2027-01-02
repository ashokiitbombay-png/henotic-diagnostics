import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  INTERACTION_EVENTS,
  scheduleAfterInteractionOrDelay,
} from '@/lib/analytics/defer-third-party';

type Listener = () => void;

function createMockWindow(readyState: DocumentReadyState = 'loading') {
  const listeners = new Map<string, Set<Listener>>();
  const idleHandles = new Map<number, ReturnType<typeof setTimeout>>();
  let nextIdleId = 1;

  const mockWindow = {
    addEventListener(event: string, fn: Listener) {
      let set = listeners.get(event);
      if (!set) {
        set = new Set();
        listeners.set(event, set);
      }
      set.add(fn);
    },
    removeEventListener(event: string, fn: Listener) {
      listeners.get(event)?.delete(fn);
    },
    dispatchEvent(event: string) {
      const handlers = Array.from(listeners.get(event) ?? []);
      for (const handler of handlers) {
        handler();
      }
    },
    requestIdleCallback(cb: () => void) {
      const id = nextIdleId++;
      const t = setTimeout(() => {
        idleHandles.delete(id);
        cb();
      }, 10);
      idleHandles.set(id, t);
      return id;
    },
    cancelIdleCallback(id: number) {
      const t = idleHandles.get(id);
      if (t !== undefined) {
        clearTimeout(t);
        idleHandles.delete(id);
      }
    },
    listenerCount(event: string) {
      return listeners.get(event)?.size ?? 0;
    },
  };

  const mockDocument = { readyState };

  return { mockWindow, mockDocument };
}

describe('scheduleAfterInteractionOrDelay', () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    const g = globalThis as Record<string, unknown>;
    if (originalWindow === undefined) {
      delete g.window;
    } else {
      g.window = originalWindow;
    }
    if (originalDocument === undefined) {
      delete g.document;
    } else {
      g.document = originalDocument;
    }
  });

  it('fires callback once immediately on first interaction and ignores subsequent events or timer', () => {
    const { mockWindow, mockDocument } = createMockWindow('complete');
    const g = globalThis as Record<string, unknown>;
    g.window = mockWindow;
    g.document = mockDocument;

    const cb = vi.fn();
    scheduleAfterInteractionOrDelay(cb, 3800);

    mockWindow.dispatchEvent('pointerdown');
    expect(cb).toHaveBeenCalledTimes(1);

    // Other interaction events and fallback timer must not re-fire callback
    for (const evt of INTERACTION_EVENTS) {
      mockWindow.dispatchEvent(evt);
    }
    vi.advanceTimersByTime(10000);
    expect(cb).toHaveBeenCalledTimes(1);
    for (const evt of INTERACTION_EVENTS) {
      expect(mockWindow.listenerCount(evt)).toBe(0);
    }
  });

  it('waits for window load when document is still loading, then fires once after delayMs', () => {
    const { mockWindow, mockDocument } = createMockWindow('loading');
    const g = globalThis as Record<string, unknown>;
    g.window = mockWindow;
    g.document = mockDocument;

    const cb = vi.fn();
    scheduleAfterInteractionOrDelay(cb, 3800);

    // Advancing time before load must not start the fallback timer
    vi.advanceTimersByTime(10000);
    expect(cb).not.toHaveBeenCalled();

    // Once load fires, callback waits delayMs then runs once via requestIdleCallback
    mockWindow.dispatchEvent('load');
    vi.advanceTimersByTime(3799);
    expect(cb).not.toHaveBeenCalled();

    // Advance 1ms to trigger the fallback timer, then 10ms to flush the mocked requestIdleCallback
    vi.advanceTimersByTime(1);
    vi.advanceTimersByTime(10);
    expect(cb).toHaveBeenCalledTimes(1);

    // Interaction after fallback must not re-fire
    mockWindow.dispatchEvent('scroll');
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it('cancels listeners and pending timers when cleanup is called before firing', () => {
    const { mockWindow, mockDocument } = createMockWindow('complete');
    const g = globalThis as Record<string, unknown>;
    g.window = mockWindow;
    g.document = mockDocument;

    const cb = vi.fn();
    const cleanup = scheduleAfterInteractionOrDelay(cb, 3600);

    cleanup();

    for (const evt of INTERACTION_EVENTS) {
      expect(mockWindow.listenerCount(evt)).toBe(0);
      mockWindow.dispatchEvent(evt);
    }
    vi.advanceTimersByTime(10000);
    expect(cb).not.toHaveBeenCalled();
  });
});
