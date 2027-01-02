'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, RefreshCw } from 'lucide-react';

interface PartnerExpiryItem {
  slug: string;
  name: string;
  locality: string;
  pincode: string;
  region: string;
  verifiedAt: string;
  daysSinceVerified: number;
  daysUntilExpiry: number;
  severity: 'warning' | 'expired';
}

interface PartnerExpiryPayload {
  scannedAt: string;
  lastWorkerReportAt: string | null;
  totalActivePartners: number;
  healthyCount: number;
  expiringSoon: PartnerExpiryItem[];
  expired: PartnerExpiryItem[];
}

/**
 * Actionable `/admin` warning banner surfacing partners in the 75–89 day
 * re-verification window (or already expired at 90+ days) before live pSEO
 * pages drop to `410 Gone`. Uses the HttpOnly session cookie via `same-origin`.
 */
export default function PartnerExpiryBanner() {
  const [data, setData] = useState<PartnerExpiryPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/partner-expiry', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!res.ok) return;
      const json = (await res.json()) as PartnerExpiryPayload;
      setData(json);
    } catch {
      // Non-blocking banner
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- async partner-expiry fetch on mount
    void load();
  }, [load]);

  if (loading && !data) return null;
  if (!data) return null;

  const hasIssues = data.expiringSoon.length > 0 || data.expired.length > 0;

  if (!hasIssues) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-emerald-900">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          <p className="text-xs sm:text-sm font-bold">
            Partner Verifications Healthy:{' '}
            <span className="font-black">{data.totalActivePartners}</span> active partners within
            the 90-day freshness window.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-[11px] font-bold hover:bg-emerald-100 transition cursor-pointer"
        >
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          Re-check
        </button>
      </div>
    );
  }

  const urgentItems = [...data.expired, ...data.expiringSoon].slice(0, 6);

  return (
    <div
      role="alert"
      className={`rounded-2xl border p-5 space-y-3 ${
        data.expired.length > 0
          ? 'border-rose-300 bg-rose-50 text-rose-950'
          : 'border-amber-300 bg-amber-50 text-amber-950'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <AlertTriangle
            size={20}
            className={`shrink-0 mt-0.5 ${
              data.expired.length > 0 ? 'text-rose-600' : 'text-amber-600'
            }`}
          />
          <div>
            <h2 className="text-sm sm:text-base font-black">
              Expiring Partner Verifications
            </h2>
            <p className="text-xs font-medium mt-0.5 opacity-90">
              {data.expired.length > 0 ? `${data.expired.length} expired (90+ days)` : ''}
              {data.expired.length > 0 && data.expiringSoon.length > 0 ? ' · ' : ''}
              {data.expiringSoon.length > 0
                ? `${data.expiringSoon.length} expiring soon (75–89 days)`
                : ''}{' '}
              — re-verify tariffs &amp; serviceable PIN codes before quality-gate unpublishes live
              SEO pages (410 Gone).
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 border border-current/20 text-xs font-bold hover:bg-white transition cursor-pointer"
        >
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {urgentItems.map((item) => (
          <div
            key={item.slug}
            className="rounded-xl bg-white/90 border border-black/10 px-3.5 py-2.5 text-xs flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="font-black text-slate-900 truncate">{item.name}</p>
              <p className="text-[11px] font-medium text-slate-600 truncate">
                {item.locality} · PIN {item.pincode}
              </p>
            </div>
            <span
              className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black uppercase ${
                item.severity === 'expired'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              <Clock size={10} />
              {item.severity === 'expired' ? 'Expired' : `${item.daysUntilExpiry}d left`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
