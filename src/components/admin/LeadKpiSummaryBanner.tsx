'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BellRing,
  Radio,
  TrendingUp,
  Users,
} from 'lucide-react';

interface BannerStats {
  todayCount: number;
  unreadNewCount: number;
  last7DaysCount: number;
  conversionRatePct: number;
  totalEstimatedRevenueInr: number;
}

interface LeadKpiSummaryBannerProps {
  adminToken?: string;
}

const SESSION_ADMIN_KEY = 'henotic_ops_admin_token';

/**
 * Payload CMS `beforeDashboard` widget & `/admin` top KPI summary banner.
 * Streams real-time booking counts via SSE (`/api/leads/stream`).
 */
export function LeadKpiSummaryBanner({ adminToken }: LeadKpiSummaryBannerProps) {
  const [token, setToken] = useState(adminToken || '');
  const [cookieAuthed, setCookieAuthed] = useState(false);
  const [stats, setStats] = useState<BannerStats | null>(null);
  const [liveConnected, setLiveConnected] = useState(false);

  useEffect(() => {
    let active = true;
    if (adminToken) {
      setToken(adminToken);
    } else {
      try {
        const saved = sessionStorage.getItem(SESSION_ADMIN_KEY) || '';
        if (saved) setToken(saved);
      } catch {
        // ignore storage access errors
      }
    }

    fetch('/api/leads/session', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (active && d?.authenticated) setCookieAuthed(true);
      })
      .catch(() => {
        // ignore probe error
      });

    return () => {
      active = false;
    };
  }, [adminToken]);

  const fetchSummary = useCallback(async (authToken: string) => {
    if (!authToken && !cookieAuthed) return;
    try {
      const headers: Record<string, string> = authToken ? { 'x-admin-token': authToken } : {};
      const res = await fetch('/api/leads/stats?range=7d&limit=1', {
        headers,
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.summary) {
        setStats({
          todayCount: data.summary.todayCount ?? 0,
          unreadNewCount: data.summary.unreadNewCount ?? 0,
          last7DaysCount: data.summary.last7DaysCount ?? 0,
          conversionRatePct: data.summary.conversionRatePct ?? 0,
          totalEstimatedRevenueInr: data.summary.totalEstimatedRevenueInr ?? 0,
        });
      }
    } catch {
      // Keep previous stats on transient failure
    }
  }, [cookieAuthed]);

  useEffect(() => {
    if (!token && !cookieAuthed) return;
    fetchSummary(token);

    let es: EventSource | null = null;
    try {
      const streamUrl =
        cookieAuthed || !token
          ? '/api/leads/stream'
          : `/api/leads/stream?token=${encodeURIComponent(token)}`;
      es = new EventSource(streamUrl);
      es.addEventListener('connected', () => setLiveConnected(true));
      const handleLiveUpdate = () => {
        fetchSummary(token);
      };
      es.addEventListener('lead.created', handleLiveUpdate);
      es.addEventListener('lead.updated', handleLiveUpdate);
      es.addEventListener('leads.synced', handleLiveUpdate);
      es.onerror = () => setLiveConnected(false);
    } catch {
      setLiveConnected(false);
    }

    return () => {
      es?.close();
      setLiveConnected(false);
    };
  }, [token, cookieAuthed, fetchSummary]);

  if (!token && !cookieAuthed) return null;

  return (
    <section
      aria-label="Live Patient Booking KPIs"
      className="rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-purple-950 text-white p-5 sm:p-6 shadow-xl border border-indigo-800/40"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-black uppercase tracking-wider text-purple-200">
              <Radio
                className={`w-3 h-3 ${liveConnected ? 'text-emerald-400 animate-pulse' : 'text-amber-300'}`}
                aria-hidden="true"
              />
              {liveConnected ? 'Live SSE Connected' : 'Connecting Live Feed'}
            </span>
            <span className="text-[11px] font-semibold text-indigo-200">
              Patient Booking &amp; Lead Generation
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Lead Operations Command Center
          </h2>
        </div>

        <Link
          href="/admin/leads-dashboard"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white text-slate-950 hover:bg-purple-50 px-5 py-3 text-xs sm:text-sm font-black shadow-lg transition"
        >
          <span>Open Full Leads Analytics Dashboard</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white/10 border border-white/10 p-4 backdrop-blur">
          <p className="text-[11px] font-bold uppercase tracking-wider text-purple-200 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            Today&apos;s Leads
          </p>
          <p className="text-2xl sm:text-3xl font-black mt-1">
            {stats ? stats.todayCount.toLocaleString('en-IN') : '—'}
          </p>
        </div>

        <div className="rounded-2xl bg-rose-500/20 border border-rose-400/30 p-4 backdrop-blur">
          <p className="text-[11px] font-bold uppercase tracking-wider text-rose-200 flex items-center gap-1.5">
            <BellRing className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
            Unread / New
          </p>
          <p className="text-2xl sm:text-3xl font-black mt-1 text-white">
            {stats ? stats.unreadNewCount.toLocaleString('en-IN') : '—'}
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/10 p-4 backdrop-blur">
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">
            Last 7 Days
          </p>
          <p className="text-2xl sm:text-3xl font-black mt-1">
            {stats ? stats.last7DaysCount.toLocaleString('en-IN') : '—'}
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/30 p-4 backdrop-blur">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
            Conversion Rate
          </p>
          <p className="text-2xl sm:text-3xl font-black mt-1">
            {stats ? `${stats.conversionRatePct}%` : '—'}
          </p>
        </div>
      </div>
    </section>
  );
}

export default LeadKpiSummaryBanner;
