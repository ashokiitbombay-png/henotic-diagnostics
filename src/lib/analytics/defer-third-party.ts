export const INTERACTION_EVENTS = [
  'pointerdown',
  'keydown',
  'scroll',
  'touchstart',
] as const;

type IdleCallbackWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout?: number }
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

/**
 * Schedules a non-critical third-party task to run once after the earliest of:
 * - the first real user interaction (pointerdown, keydown, scroll, touchstart), or
 * - `delayMs` after `window.load` (using `requestIdleCallback` when available).
 *
 * Returns a cleanup function that cancels all listeners, timers, and idle callbacks.
 */
export function scheduleAfterInteractionOrDelay(
  callback: () => void,
  delayMs = 3800
): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  let triggered = false;
  let disposed = false;
  let timerId: ReturnType<typeof setTimeout> | null = null;
  let idleId: number | null = null;
  let loadAttached = false;

  const idleWindow = window as IdleCallbackWindow;

  const removeListeners = () => {
    for (const event of INTERACTION_EVENTS) {
      window.removeEventListener(event, run);
    }
    if (loadAttached) {
      window.removeEventListener('load', startFallbackTimer);
      loadAttached = false;
    }
  };

  const clearScheduled = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    if (idleId !== null && typeof idleWindow.cancelIdleCallback === 'function') {
      idleWindow.cancelIdleCallback(idleId);
      idleId = null;
    }
  };

  function run() {
    if (triggered || disposed) return;
    triggered = true;
    removeListeners();
    clearScheduled();
    callback();
  }

  function startFallbackTimer() {
    if (triggered || disposed || timerId !== null) return;
    timerId = setTimeout(() => {
      timerId = null;
      if (triggered || disposed) return;
      if (typeof idleWindow.requestIdleCallback === 'function') {
        idleId = idleWindow.requestIdleCallback(
          () => {
            idleId = null;
            run();
          },
          { timeout: 1500 }
        );
      } else {
        run();
      }
    }, delayMs);
  }

  for (const event of INTERACTION_EVENTS) {
    window.addEventListener(event, run, { passive: true, once: true });
  }

  if (typeof document !== 'undefined' && document.readyState === 'complete') {
    startFallbackTimer();
  } else {
    loadAttached = true;
    window.addEventListener('load', startFallbackTimer, { once: true });
  }

  return () => {
    disposed = true;
    removeListeners();
    clearScheduled();
  };
}
