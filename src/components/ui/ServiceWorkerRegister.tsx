'use client';

import { useEffect } from 'react';

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    const isLocalhost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

    if (isLocalhost || process.env.NODE_ENV !== 'production') {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {});
      if ('caches' in window) {
        caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
          .catch(() => {});
      }
      return;
    }

    const controller = new AbortController();

    async function registerSafely() {
      try {
        const response = await fetch('/sw.js', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) return;

        const contentType = response.headers.get('content-type') || '';
        if (!/(?:javascript|ecmascript)/i.test(contentType)) return;
        if (controller.signal.aborted) return;

        const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

        // Check for worker updates safely without throwing unhandled TypeError on transient failures
        registration.update().catch(() => {});

        if (registration.waiting) {
          try {
            registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          } catch {
            // Silently ignore postMessage errors during teardown
          }
        }
      } catch {
        // Silently handle network/abort/browser SW registration failures so console stays clean
      }
    }

    void registerSafely();

    return () => {
      controller.abort();
    };
  }, []);

  return null;
}
