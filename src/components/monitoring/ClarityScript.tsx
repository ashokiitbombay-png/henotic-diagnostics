'use client';

import { useEffect } from 'react';
import { scheduleAfterInteractionOrDelay } from '@/lib/analytics/defer-third-party';

/**
 * Microsoft Clarity — Heatmaps & Session Recordings
 * Project ID: xh9b7w1rv6
 * Dashboard: https://clarity.microsoft.com
 */
const DEFAULT_CLARITY_ID = 'xh9b7w1rv6';

function resolveClarityId(): string {
  const candidate = (process.env.NEXT_PUBLIC_CLARITY_ID || '').trim();
  if (!candidate) return DEFAULT_CLARITY_ID;
  if (/^(?:<.*>|your[-_]|paste[-_]|change[-_]me|placeholder)/i.test(candidate)) {
    return DEFAULT_CLARITY_ID;
  }
  return candidate;
}

export default function ClarityScript() {
  useEffect(() => {
    return scheduleAfterInteractionOrDelay(() => {
      if ((window as unknown as { clarity?: unknown }).clarity) return;
      const clarityId = resolveClarityId();

      type ClarityFn = ((...args: unknown[]) => void) & { q?: IArguments[] };
      type ClarityWindow = Window & { clarity?: ClarityFn };

      (function (c: ClarityWindow, l: Document, a: 'clarity', r: string, i: string) {
        // Vendor queue stub intentionally forwards native `arguments` object
        // eslint-disable-next-line prefer-rest-params
        c[a] = c[a] || function () { (c[a]!.q = c[a]!.q || []).push(arguments); };
        const t = l.createElement(r) as HTMLScriptElement;
        t.async = true;
        t.src = 'https://www.clarity.ms/tag/' + i;
        const y = l.getElementsByTagName(r)[0];
        y?.parentNode?.insertBefore(t, y);
      })(window as ClarityWindow, document, 'clarity', 'script', clarityId);
    }, 3800);
  }, []);

  return null;
}
