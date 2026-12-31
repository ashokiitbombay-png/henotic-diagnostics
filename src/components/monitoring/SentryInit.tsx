'use client';

import { useEffect } from 'react';
import { parseSentryDsn } from '@/lib/config/integrations';
import { captureClientException } from '@/lib/monitoring/sentry';

/**
 * Zero-bloat Sentry client error listener.
 * Activated strictly when NEXT_PUBLIC_SENTRY_DSN holds a valid, non-placeholder DSN.
 */
export default function SentryInit() {
  const rawDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

  useEffect(() => {
    const parsed = parseSentryDsn(rawDsn);
    if (!parsed) {
      if (process.env.NODE_ENV === 'development') {
        console.info('ℹ️ [Sentry] NEXT_PUBLIC_SENTRY_DSN not set or invalid. Error tracking disabled.');
      }
      return;
    }

    const onError = (event: ErrorEvent) => {
      const err = event.error ?? event.message ?? 'Unhandled window error';
      captureClientException(err, { source: 'window.onerror' });
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      captureClientException(event.reason ?? 'Unhandled promise rejection', {
        source: 'window.unhandledrejection',
      });
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);

    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, [rawDsn]);

  return null;
}
