'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bell,
  BellOff,
  Check,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Radio,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  LEAD_WORKFLOW_STATUSES,
  LEAD_WORKFLOW_STATUS_LABELS,
  type LeadWorkflowStatus,
} from '@/lib/leads/lead-validation';
import type { LeadAnalyticsResult, LeadDateRange } from '@/lib/leads/lead-metrics';
import type { BookingLead } from '@/lib/leads/lead-service';
import LeadStatusBadgeCell from './LeadStatusBadgeCell';
import { withCsrfHeaders } from '@/lib/auth/csrf-client';

const SESSION_ADMIN_KEY = 'henotic_ops_admin_token';

const ROLE_LABELS: Record<string, string> = {
  admin: 'Admin',
  front_desk_coordinator: 'Front-Desk Coordinator',
  phlebotomy_dispatch: 'Phlebotomy Dispatch',
};

function playBookingChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Ignore autoplay restriction errors
  }
}

function buildFilterQuery(params: {
  range: LeadDateRange;
  from: string;
  to: string;
  status: string;
  service: string;
  city: string;
  q: string;
}): string {
  const sp = new URLSearchParams();
  sp.set('range', params.range);
  if (params.range === 'custom') {
    if (params.from) sp.set('from', params.from);
    if (params.to) sp.set('to', params.to);
  }
  if (params.status && params.status !== 'all') sp.set('status', params.status);
  if (params.service && params.service !== 'all') sp.set('service', params.service);
  if (params.city && params.city !== 'all') sp.set('city', params.city);
  if (params.q.trim()) sp.set('q', params.q.trim());
  return sp.toString();
}

export function LeadsAnalyticsView() {
  const [token, setToken] = useState('');
  const [tokenInput, setTokenInput] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [totpRequired, setTotpRequired] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [viewerRole, setViewerRole] = useState<string>('');

  const [range, setRange] = useState<LeadDateRange>('30d');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [search, setSearch] = useState('');

  const [analytics, setAnalytics] = useState<LeadAnalyticsResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [liveConnected, setLiveConnected] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [liveToast, setLiveToast] = useState<string | null>(null);
  const [assigneeDrafts, setAssigneeDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    let active = true;
    const initSession = async () => {
      try {
        const saved = (() => {
          try {
            return sessionStorage.getItem(SESSION_ADMIN_KEY) || '';
          } catch {
            return '';
          }
        })();

        const sessionRes = await fetch('/api/leads/session', { cache: 'no-store' });
        const sessionData = await sessionRes.json().catch(() => null);
        if (!active) return;

        if (sessionRes.ok && sessionData?.authenticated) {
          setAuthenticated(true);
          setViewerRole(String(sessionData.role || ''));
          if (saved) setToken(saved);
          return;
        }

        // Silently upgrade legacy sessionStorage token into an HttpOnly cookie session
        if (saved) {
          const upgradeRes = await fetch('/api/leads/session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: saved }),
          });
          const upgradeData = await upgradeRes.json().catch(() => null);
          if (!active) return;

          if (upgradeRes.ok && upgradeData?.authenticated) {
            setAuthenticated(true);
            setViewerRole(String(upgradeData.role || ''));
            setToken(saved);
            return;
          }
          try {
            sessionStorage.removeItem(SESSION_ADMIN_KEY);
          } catch {
            // ignore
          }
        }
      } catch {
        // Leave user on login card if session check fails
      } finally {
        if (active) setAuthChecking(false);
      }
    };

    initSession();
    return () => {
      active = false;
    };
  }, []);

  const authHeaders = useCallback(
    (overrideToken?: string): Record<string, string> => {
      const effective = (overrideToken ?? token).trim();
      return effective ? { 'x-admin-token': effective } : {};
    },
    [token],
  );

  const handleLockSession = useCallback((message?: string) => {
    try {
      sessionStorage.removeItem(SESSION_ADMIN_KEY);
    } catch {
      // ignore
    }
    setToken('');
    setViewerRole('');
    setAuthenticated(false);
    setAnalytics(null);
    if (message) setError(message);
  }, []);

  const loadAnalytics = useCallback(
    async (overrideToken?: string) => {
      setLoading(true);
      setError('');
      try {
        const qs = buildFilterQuery({
          range,
          from,
          to,
          status: statusFilter,
          service: serviceFilter,
          city: cityFilter,
          q: search,
        });
        const res = await fetch(`/api/leads/stats?${qs}&limit=250`, {
          headers: authHeaders(overrideToken),
          cache: 'no-store',
        });
        const data = await res.json().catch(() => null);
        if (res.status === 401) {
          handleLockSession('Your session has expired. Please sign in again.');
          return;
        }
        if (!res.ok) {
          throw new Error(data?.error || `Failed to load analytics (${res.status})`);
        }
        setAnalytics(data as LeadAnalyticsResult);
        if (data?.viewerRole) setViewerRole(String(data.viewerRole));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load lead analytics');
      } finally {
        setLoading(false);
      }
    },
    [authHeaders, cityFilter, from, handleLockSession, range, search, serviceFilter, statusFilter, to],
  );

  useEffect(() => {
    if (authenticated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- async analytics fetch on auth mount
      loadAnalytics();
    }
  }, [authenticated, loadAnalytics]);

  // Real-time SSE listener authenticated cleanly via HttpOnly cookie (no token in URL)
  useEffect(() => {
    if (!authenticated) return;
    let es: EventSource | null = null;
    try {
      es = new EventSource('/api/leads/stream');
      es.addEventListener('connected', () => setLiveConnected(true));
      es.addEventListener('lead.created', (ev) => {
        try {
          const payload = JSON.parse((ev as MessageEvent).data);
          const lead = payload?.lead as BookingLead | undefined;
          setLiveToast(
            lead ? `New booking: ${lead.name} — ${lead.service}` : 'New booking received!',
          );
          if (soundRef.current) playBookingChime();
          setTimeout(() => setLiveToast(null), 6000);
        } catch {
          // ignore
        }
        loadAnalytics();
      });
      es.addEventListener('lead.updated', () => loadAnalytics());
      es.addEventListener('leads.synced', () => loadAnalytics());
      es.onerror = () => setLiveConnected(false);
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- fallback state update when EventSource unavailable
      setLiveConnected(false);
    }
    return () => {
      es?.close();
      setLiveConnected(false);
    };
  }, [authenticated, loadAnalytics]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) {
      setError('Enter your ADMIN_EXPORT_TOKEN, COORDINATOR_TOKEN, or PHLEBOTOMY_DISPATCH_TOKEN.');
      return;
    }

    setSigningIn(true);
    setError('');
    try {
      const res = await fetch('/api/leads/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: trimmed,
          ...(totpCode.trim() ? { totpCode: totpCode.trim() } : {}),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.authenticated) {
        if (data?.totpRequired) setTotpRequired(true);
        setError(
          data?.error ||
            'Invalid operations token. Check ADMIN_EXPORT_TOKEN, COORDINATOR_TOKEN, or PHLEBOTOMY_DISPATCH_TOKEN.',
        );
        return;
      }

      setViewerRole(String(data.role || ''));
      setTokenInput('');
      setTotpCode('');
      setTotpRequired(false);
      setToken('');
      setAuthenticated(true);
    } catch {
      setError('Unable to reach authentication service. Please try again.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await fetch('/api/leads/session', {
        method: 'DELETE',
        headers: withCsrfHeaders(),
        credentials: 'same-origin',
      });
    } catch {
      // ignore network error while clearing local state
    }
    handleLockSession();
    setTokenInput('');
    setError('');
  };

  const handleStatusChange = async (leadId: string, newStatus: LeadWorkflowStatus) => {
    setSavingId(leadId);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: 'PATCH',
        headers: withCsrfHeaders({
          'Content-Type': 'application/json',
          ...authHeaders(),
        }),
        body: JSON.stringify({ workflowStatus: newStatus }),
      });
      if (res.status === 401) {
        handleLockSession('Your session has expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        throw new Error(d?.error || 'Status update failed');
      }
      setSavedId(leadId);
      setTimeout(() => setSavedId((curr) => (curr === leadId ? null : curr)), 1800);
      loadAnalytics();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status update failed');
    } finally {
      setSavingId(null);
    }
  };

  const handleAssigneeSave = async (leadId: string) => {
    const assignedTo = (assigneeDrafts[leadId] ?? '').trim();
    setSavingId(leadId);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: 'PATCH',
        headers: withCsrfHeaders({
          'Content-Type': 'application/json',
          ...authHeaders(),
        }),
        body: JSON.stringify({ assignedTo }),
      });
      if (res.status === 401) {
        handleLockSession('Your session has expired. Please sign in again.');
        return;
      }
      if (!res.ok) throw new Error('Could not assign coordinator');
      setSavedId(leadId);
      setTimeout(() => setSavedId((curr) => (curr === leadId ? null : curr)), 1800);
      loadAnalytics();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Assignee save failed');
    } finally {
      setSavingId(null);
    }
  };

  const handleExportCsv = async () => {
    try {
      const qs = buildFilterQuery({
        range,
        from,
        to,
        status: statusFilter,
        service: serviceFilter,
        city: cityFilter,
        q: search,
      });
      const res = await fetch(`/api/leads/export-csv?${qs}`, {
        headers: authHeaders(),
      });
      if (res.status === 401) {
        handleLockSession('Your session has expired. Please sign in again.');
        return;
      }
      if (!res.ok) throw new Error(`CSV export failed (${res.status})`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `henotic_booking_leads_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'CSV export failed');
    }
  };

  const maxTrendValue = useMemo(() => {
    if (!analytics?.dailyTrend?.length) return 1;
    return Math.max(1, ...analytics.dailyTrend.map((d) => d.count));
  }, [analytics]);

  const maxTestCount = useMemo(
    () => Math.max(1, ...(analytics?.topTests?.map((t) => t.count) ?? [1])),
    [analytics],
  );

  const maxCityCount = useMemo(
    () => Math.max(1, ...(analytics?.topCities?.map((c) => c.count) ?? [1])),
    [analytics],
  );

  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans mt-[80px] py-24 px-4 flex items-start justify-center">
        <div className="flex items-center gap-3 rounded-2xl bg-white border border-slate-200 px-6 py-4 shadow-sm text-sm font-bold text-slate-600">
          <RefreshCw className="w-4 h-4 animate-spin text-purple-600" />
          Checking secure staff session...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans mt-[80px] py-16 px-4">
        <form
          onSubmit={handleSignIn}
          className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-950">Leads Analytics Login</h1>
              <p className="text-xs text-slate-500">
                Admin, Front-Desk Coordinator, or Phlebotomy Dispatch access.
              </p>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              Operations Token
            </label>
            <div className="relative">
              <input
                type={showToken ? 'text' : 'password'}
                aria-label="Operations Token"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                autoComplete="current-password"
                placeholder="Paste role token (hn_adm_ / hn_crd_ / hn_phl_)"
                className="w-full pl-4 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-mono outline-none focus:border-purple-500 focus:bg-white"
              />
              <button
                type="button"
                aria-label={showToken ? 'Hide token' : 'Show token'}
                onClick={() => setShowToken((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Validated server-side and stored in an 8-hour HttpOnly signed session cookie.
            </p>
          </div>

          {totpRequired && (
            <div>
              <label
                htmlFor="leads-totp-code"
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                2FA Authenticator Code (6 Digits)
              </label>
              <input
                id="leads-totp-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
                className="w-full px-4 py-3 rounded-xl border border-purple-300 bg-purple-50 text-sm font-mono tracking-widest outline-none focus:border-purple-600 focus:bg-white"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={signingIn}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 disabled:opacity-60 text-white font-black text-sm shadow cursor-pointer"
          >
            {signingIn ? 'Verifying Token...' : 'Unlock Analytics Dashboard'}
          </button>

          <Link
            prefetch={false}
            href="/admin"
            className="block text-center text-xs font-bold text-slate-500 hover:text-purple-700"
          >
            ← Back to Operations Dashboard
          </Link>
        </form>
      </div>
    );
  }

  const summary = analytics?.summary;

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px] pb-16 px-4 md:px-8 pt-8">
      {liveToast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-2xl bg-slate-950 text-white px-5 py-3.5 shadow-2xl border border-emerald-400/40 flex items-center gap-3 text-xs font-bold"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{liveToast}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                prefetch={false}
                href="/admin"
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-purple-700"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Admin
              </Link>
              <span className="text-slate-300">/</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                <Radio
                  className={`w-3 h-3 ${liveConnected ? 'text-emerald-400 animate-pulse' : 'text-amber-300'}`}
                />
                {liveConnected ? 'Live Stream Active' : 'Syncing'}
              </span>
              {viewerRole && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200 text-[10px] font-black uppercase tracking-wider">
                  <ShieldCheck className="w-3 h-3" />
                  {ROLE_LABELS[viewerRole] || viewerRole}
                </span>
              )}
              {summary && summary.unreadNewCount > 0 && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-[10px] font-black uppercase">
                  {summary.unreadNewCount} New Unread
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Patient Booking &amp; Lead Generation Analytics
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              title="Toggle new-lead chime alert"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {soundEnabled ? (
                <Bell className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <BellOff className="w-3.5 h-3.5 text-slate-400" />
              )}
              {soundEnabled ? 'Alert Sound On' : 'Muted'}
            </button>
            <button
              type="button"
              onClick={() => loadAnalytics()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export Filtered CSV
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Date Range Picker */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['today', 'Today'],
                ['7d', 'Last 7 Days'],
                ['30d', 'Last 30 Days'],
                ['all', 'All Time'],
                ['custom', 'Custom Range'],
              ] as Array<[LeadDateRange, string]>
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setRange(val)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  range === val
                    ? 'bg-purple-700 text-white shadow'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {range === 'custom' && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <input
                type="date"
                aria-label="Filter start date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
              />
              <span className="text-slate-400 font-bold">to</span>
              <input
                type="date"
                aria-label="Filter end date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
              />
            </div>
          )}
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        {/* 5 KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-purple-600" /> Total (Range)
            </p>
            <p className="text-3xl font-black text-slate-950 mt-1.5">
              {summary ? summary.totalInRange.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Today&apos;s Bookings
            </p>
            <p className="text-3xl font-black text-indigo-700 mt-1.5">
              {summary ? summary.todayCount.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-rose-50 rounded-2xl border border-rose-200 p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
              Unread / New Queue
            </p>
            <p className="text-3xl font-black text-rose-800 mt-1.5">
              {summary ? summary.unreadNewCount.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> Conversion Rate
            </p>
            <p className="text-3xl font-black text-emerald-900 mt-1.5">
              {summary ? `${summary.conversionRatePct}%` : '—'}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm col-span-2 lg:col-span-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Est. Pipeline Value
            </p>
            <p className="text-2xl sm:text-3xl font-black text-slate-950 mt-1.5">
              {summary
                ? `₹${summary.totalEstimatedRevenueInr.toLocaleString('en-IN')}`
                : '—'}
            </p>
          </div>
        </div>

        {/* Charts Row 1: Daily Trend + Status Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-black text-slate-950">Daily Booking Trend</h2>
                <p className="text-xs text-slate-500">Total requests (purple) vs Confirmed/Completed (emerald)</p>
              </div>
              <span className="text-[11px] font-bold text-slate-400 uppercase">IST</span>
            </div>

            {analytics?.dailyTrend?.length ? (
              <div className="h-52 flex items-end gap-1.5 pt-4 overflow-x-auto">
                {analytics.dailyTrend.map((d) => {
                  const totalH = Math.max(4, Math.round((d.count / maxTrendValue) * 165));
                  const confH =
                    d.confirmed > 0
                      ? Math.max(4, Math.round((d.confirmed / maxTrendValue) * 165))
                      : 0;
                  return (
                    <div
                      key={d.date}
                      title={`${d.label}: ${d.count} total, ${d.confirmed} confirmed`}
                      className="flex-1 min-w-[14px] flex flex-col items-center gap-1.5"
                    >
                      <div className="w-full flex items-end justify-center gap-0.5 h-[170px]">
                        <div
                          className="w-2/3 rounded-t-md bg-purple-600/90 transition-all"
                          style={{ height: `${totalH}px` }}
                        />
                        {confH > 0 && (
                          <div
                            className="w-1/3 rounded-t-md bg-emerald-500 transition-all"
                            style={{ height: `${confH}px` }}
                          />
                        )}
                      </div>
                      <span className="text-[9px] font-bold text-slate-400 truncate max-w-[36px]">
                        {d.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-16 text-center">
                No daily trend data in selected window.
              </p>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div>
              <h2 className="text-base font-black text-slate-950">Status Funnel Breakdown</h2>
              <p className="text-xs text-slate-500">Live CRM workflow distribution</p>
            </div>
            <div className="space-y-3">
              {(analytics?.statusFunnel ?? []).map((item) => (
                <div key={item.status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <LeadStatusBadgeCell status={item.status} />
                    <span className="font-black text-slate-900">
                      {item.count} <span className="text-slate-400 font-semibold">({item.pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all"
                      style={{ width: `${Math.min(100, item.pct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2: Top Tests, Top Cities, Attribution Sources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="text-base font-black text-slate-950">Top-Converting Tests</h2>
            {(analytics?.topTests ?? []).length === 0 ? (
              <p className="text-xs text-slate-400 py-6">No bookings in range.</p>
            ) : (
              <div className="space-y-2.5">
                {analytics!.topTests.map((t) => (
                  <div key={t.service} className="space-y-1">
                    <div className="flex justify-between text-xs gap-2">
                      <span className="font-bold text-slate-800 truncate">{t.service}</span>
                      <span className="font-black text-purple-800 shrink-0">{t.count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-purple-600"
                        style={{ width: `${Math.round((t.count / maxTestCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="text-base font-black text-slate-950">Top Cities &amp; Localities</h2>
            {(analytics?.topCities ?? []).length === 0 ? (
              <p className="text-xs text-slate-400 py-6">No city data in range.</p>
            ) : (
              <div className="space-y-2.5">
                {analytics!.topCities.map((c) => (
                  <div key={c.city} className="space-y-1">
                    <div className="flex justify-between text-xs gap-2">
                      <span className="font-bold text-slate-800 truncate flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-pink-500 shrink-0" />
                        {c.city}
                      </span>
                      <span className="font-black text-pink-700 shrink-0">{c.count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-pink-500"
                        style={{ width: `${Math.round((c.count / maxCityCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="text-base font-black text-slate-950">Source &amp; UTM Attribution</h2>
            {(analytics?.sourceBreakdown ?? []).length === 0 ? (
              <p className="text-xs text-slate-400 py-6">No source data in range.</p>
            ) : (
              <div className="space-y-2">
                {analytics!.sourceBreakdown.map((s) => (
                  <div
                    key={s.source}
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-xs"
                  >
                    <span className="font-bold text-slate-700 truncate">{s.source}</span>
                    <span className="font-black text-emerald-700 shrink-0">
                      {s.count} ({s.pct}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Operations Quick-Action Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Search leads"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, phone, ref, PIN, UTM..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                aria-label="Filter leads by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              >
                <option value="all">All Statuses</option>
                {LEAD_WORKFLOW_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {LEAD_WORKFLOW_STATUS_LABELS[st]}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter leads by test"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold max-w-[200px]"
              >
                <option value="all">All Tests</option>
                {(analytics?.filterOptions?.services ?? []).map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter leads by city"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold max-w-[180px]"
              >
                <option value="all">All Cities</option>
                {(analytics?.filterOptions?.cities ?? []).map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            {!analytics?.leads?.length ? (
              <p className="p-10 text-center text-sm text-slate-500 font-medium">
                {loading ? 'Loading booking requests...' : 'No booking requests match the active filters.'}
              </p>
            ) : (
              <table className="w-full text-left text-xs min-w-[1050px]">
                <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                  <tr>
                    <th className="px-4 py-3">Ref / Time</th>
                    <th className="px-4 py-3">Patient</th>
                    <th className="px-4 py-3">Test &amp; City</th>
                    <th className="px-4 py-3">Attribution</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Assign Coordinator</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {analytics.leads.map((lead) => {
                    const currentStatus = (lead.workflowStatus || 'new') as LeadWorkflowStatus;
                    const draftAssignee = assigneeDrafts[lead.id] ?? lead.assignedTo ?? '';
                    const isSaving = savingId === lead.id;
                    const isSaved = savedId === lead.id;

                    return (
                      <tr key={lead.id} className="hover:bg-slate-50/70 align-top">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-mono font-black text-slate-900">
                            {lead.appointmentId || lead.id.slice(-8)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {new Date(lead.createdAt).toLocaleString('en-IN', {
                              timeZone: 'Asia/Kolkata',
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-black text-slate-900">{lead.name}</div>
                          <div className="font-mono text-[11px] text-slate-600">{lead.phone}</div>
                          {lead.email && (
                            <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                              {lead.email}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{lead.service}</div>
                          <div className="text-[11px] text-slate-600">
                            {lead.city || lead.location || '—'}
                            {lead.pincode ? ` · PIN ${lead.pincode}` : ''}
                          </div>
                          {typeof lead.price === 'number' && (
                            <div className="text-[11px] font-bold text-emerald-700">
                              ₹{lead.price.toLocaleString('en-IN')}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 max-w-[200px]">
                          <div className="font-bold text-slate-700 truncate">
                            {lead.utmSource || lead.channel || 'direct'}
                          </div>
                          {lead.utmCampaign && (
                            <div className="text-[11px] text-slate-500 truncate">
                              {lead.utmCampaign}
                            </div>
                          )}
                          {(lead.pageUrl || lead.source) && (
                            <div
                              title={lead.pageUrl || lead.source}
                              className="text-[10px] text-purple-700 truncate"
                            >
                              {lead.source || lead.pageUrl}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <select
                            aria-label={`Status for ${lead.name}`}
                            value={currentStatus}
                            disabled={isSaving}
                            onChange={(e) =>
                              handleStatusChange(lead.id, e.target.value as LeadWorkflowStatus)
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold outline-none focus:border-purple-500"
                          >
                            {LEAD_WORKFLOW_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {LEAD_WORKFLOW_STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="text"
                              aria-label={`Assign staff for lead ${lead.id}`}
                              value={draftAssignee}
                              onChange={(e) =>
                                setAssigneeDrafts((prev) => ({
                                  ...prev,
                                  [lead.id]: e.target.value,
                                }))
                              }
                              placeholder="Staff name"
                              className="w-28 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-xs outline-none focus:border-purple-500"
                            />
                            <button
                              type="button"
                              onClick={() => handleAssigneeSave(lead.id)}
                              disabled={isSaving}
                              title="Save assignee"
                              aria-label="Save assignee"
                              className="p-1.5 rounded-lg bg-slate-900 hover:bg-purple-700 text-white transition cursor-pointer"
                            >
                              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <a
                              href={`tel:${lead.phone}`}
                              title="Call patient"
                              className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`https://wa.me/91${lead.phone.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(
                                `Hello ${lead.name}, this is Henotic Diagnostics regarding your ${lead.service} booking (${lead.appointmentId || ''}).`,
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp patient"
                              className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                            {lead.prescription?.filename && (
                              <a
                                href={`/api/leads/prescriptions/${encodeURIComponent(
                                  lead.prescription.filename,
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Open prescription: ${lead.prescription.originalName}`}
                                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-[10px]"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                Rx
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadsAnalyticsView;
