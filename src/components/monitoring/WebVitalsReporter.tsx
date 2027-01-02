'use client';

import { useEffect } from 'react';
import { useReportWebVitals } from 'next/web-vitals';

type ReportWebVitalsCallback = Parameters<typeof useReportWebVitals>[0];
type SupportedMetricName = 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB';

interface QueuedVital {
  name: SupportedMetricName;
  value: number;
  pathname: string;
  deviceType: 'mobile' | 'desktop' | 'unknown';
  navigationType?: string;
  connectionType?: string;
}

const VALID_NAMES = new Set<string>(['LCP', 'INP', 'CLS', 'FCP', 'TTFB']);
const _seenKeys = new Set<string>();
let _queue: QueuedVital[] = [];
let _flushTimer: ReturnType<typeof setTimeout> | null = null;

function detectDeviceType(): 'mobile' | 'desktop' | 'unknown' {
  if (typeof window === 'undefined') return 'unknown';
  return window.innerWidth < 768 ? 'mobile' : 'desktop';
}

function detectConnectionType(): string | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const conn = (navigator as unknown as { connection?: { effectiveType?: string } }).connection;
  return conn?.effectiveType ? String(conn.effectiveType).slice(0, 24) : undefined;
}

function flushVitalsQueue(): void {
  if (_flushTimer) {
    clearTimeout(_flushTimer);
    _flushTimer = null;
  }
  if (_queue.length === 0) return;

  const batch = _queue.slice(0, 10);
  _queue = _queue.slice(10);
  const payload = JSON.stringify({ metrics: batch });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      const queued = navigator.sendBeacon('/api/rum/vitals', blob);
      if (queued) return;
    }
    void fetch('/api/rum/vitals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Non-fatal telemetry failure
  }
}

/**
 * Stable module-level callback per Next.js 16 `useReportWebVitals` documentation
 * to prevent duplicate metric reports on re-render.
 */
const handleWebVital: ReportWebVitalsCallback = (metric) => {
  if (typeof window === 'undefined') return;
  const pathname = window.location.pathname || '/';
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return;
  if (!VALID_NAMES.has(metric.name)) return;

  const dedupeKey = `${metric.name}:${pathname}:${metric.id}`;
  if (_seenKeys.has(dedupeKey)) return;
  _seenKeys.add(dedupeKey);

  const name = metric.name as SupportedMetricName;
  const sample: QueuedVital = {
    name,
    value: metric.value,
    pathname,
    deviceType: detectDeviceType(),
    navigationType: metric.navigationType ? String(metric.navigationType) : undefined,
    connectionType: detectConnectionType(),
  };

  _queue.push(sample);

  // Forward non-blocking event if GTM dataLayer is already present
  const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: 'web_vital',
      metric_name: name,
      metric_value: Math.round(name === 'CLS' ? metric.value * 1000 : metric.value),
      metric_rating: metric.rating,
      metric_id: metric.id,
    });
  }

  if (_queue.length >= 5) {
    flushVitalsQueue();
  } else if (!_flushTimer) {
    _flushTimer = setTimeout(flushVitalsQueue, 8000);
  }
};

export default function WebVitalsReporter() {
  useReportWebVitals(handleWebVital);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushVitalsQueue();
      }
    };
    const onPageHide = () => flushVitalsQueue();

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      flushVitalsQueue();
    };
  }, []);

  return null;
}
