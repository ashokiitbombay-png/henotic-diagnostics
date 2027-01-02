'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { scheduleAfterInteractionOrDelay } from '@/lib/analytics/defer-third-party';

/**
 * Meta (Facebook) Pixel for retargeting and conversion tracking.
 * Set NEXT_PUBLIC_FB_PIXEL_ID in .env.local to enable.
 * Get your Pixel ID from https://business.facebook.com → Events Manager
 */
function isValidMetaPixelId(value?: string): value is string {
  return /^\d{8,20}$/.test((value || '').trim());
}

export default function MetaPixel() {
  const rawPixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
  const pixelId = isValidMetaPixelId(rawPixelId) ? rawPixelId.trim() : '';
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!pixelId) {
      if (process.env.NODE_ENV === 'development') {
        console.info('ℹ️ [MetaPixel] NEXT_PUBLIC_FB_PIXEL_ID not set or invalid. Tracking disabled.');
      }
      return;
    }
    if (typeof window === 'undefined') return;

    // Initialize lightweight fbq queue stub immediately so early events are preserved
    const f = window as unknown as Record<string, any>;
    if (!f.fbq) {
      const n: any = function () {
        // Vendor fbq queue stub intentionally forwards native `arguments`
        // eslint-disable-next-line prefer-spread, prefer-rest-params
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      f.fbq = n;
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];

      f.fbq('init', pixelId);
      f.fbq('track', 'PageView');
    }

    return scheduleAfterInteractionOrDelay(() => {
      setShouldLoad(true);
    }, 3800);
  }, [pixelId]);

  if (!pixelId) return null;

  return (
    <>
      {shouldLoad && (
        <Script
          id="meta-pixel-js"
          src="https://connect.facebook.net/en_US/fbevents.js"
          strategy="lazyOnload"
        />
      )}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
