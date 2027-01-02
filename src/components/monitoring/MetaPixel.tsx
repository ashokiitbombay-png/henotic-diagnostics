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
    type FbqFn = ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      push?: FbqFn;
      loaded?: boolean;
      version?: string;
      queue?: unknown[];
    };
    const f = window as unknown as { fbq?: FbqFn; _fbq?: FbqFn };
    if (!f.fbq) {
      const n: FbqFn = function (...args: unknown[]) {
        if (n.callMethod) {
          n.callMethod(...args);
        } else {
          n.queue?.push(args);
        }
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
        {/* eslint-disable-next-line @next/next/no-img-element -- 1x1 noscript Meta Pixel beacon */}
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
