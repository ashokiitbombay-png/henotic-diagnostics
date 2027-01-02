'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { scheduleAfterInteractionOrDelay } from '@/lib/analytics/defer-third-party';

/**
 * Google Analytics 4 (GA4) — Direct integration
 *
 * NOTE: If you're already using GTM (GTM-WKF28JPK), GA4 can be configured
 * inside GTM instead. Use this component ONLY if you want standalone GA4
 * without GTM dependency.
 *
 * Set NEXT_PUBLIC_GA4_ID in your .env.local file:
 * NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
 */
function isValidGa4Id(value?: string): value is string {
  const clean = (value || '').trim();
  return /^G-[A-Z0-9]{6,}$/i.test(clean) && !/^G-X+$/i.test(clean);
}

function isValidGtmId(value?: string): value is string {
  const clean = (value || '').trim();
  return /^GTM-[A-Z0-9]{5,}$/i.test(clean) && !/^GTM-X+$/i.test(clean);
}

export default function GA4Script() {
  const rawMeasurementId = process.env.NEXT_PUBLIC_GA4_ID;
  const rawGtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const measurementId = isValidGa4Id(rawMeasurementId) ? rawMeasurementId.trim() : '';
  const hasGtm = isValidGtmId(rawGtmId);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!measurementId) return;
    // Skip GA4 if a valid GTM container is configured to avoid duplicate tracking
    if (hasGtm) return;

    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };

    if (!w.gtag) {
      w.dataLayer = w.dataLayer || [];
      const gtag = function (..._args: unknown[]) {
        // Google gtag.js requires native `IArguments` objects in dataLayer
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w.gtag = gtag;
      gtag('js', new Date());
      gtag('config', measurementId, {
        page_title: document.title,
        send_page_view: true,
      });
    }

    return scheduleAfterInteractionOrDelay(() => {
      setShouldLoad(true);
    }, 3600);
  }, [measurementId, hasGtm]);

  if (!shouldLoad || !measurementId || hasGtm) return null;

  return (
    <Script
      id="ga4-gtag-js"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="lazyOnload"
    />
  );
}
