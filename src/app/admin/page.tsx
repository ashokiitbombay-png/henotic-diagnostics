'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import LeadKpiSummaryBanner from '@/components/admin/LeadKpiSummaryBanner';
import PartnerExpiryBanner from '@/components/admin/PartnerExpiryBanner';
import {
  BarChart3,
  ShieldCheck,
  Activity,
  Users,
  CreditCard,
  Mail,
  Bell,
  Download,
  RefreshCw,
  LogOut,
  Lock,
  Search,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
  MessageCircle,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  DIRECT_PAYMENT_MODE_LABELS,
  type DirectPaymentMode,
} from '@/config/payment';
import type { IntegrationReadinessSnapshot } from '@/lib/config/integrations';

type AdminTab = 'health' | 'leads' | 'payments' | 'inquiries' | 'reminders';

interface DeepHealthData {
  status: 'ok' | 'degraded';
  uptime: number;
  timestamp: string;
  nodeVersion: string;
  memoryRssMb: number;
  dataDirWritable: boolean;
  failsafeCacheKeys: number;
  redisConfigured: boolean;
  mongoConfigured: boolean;
  razorpayConfigured: boolean;
  webhookSecretConfigured: boolean;
  integrations?: IntegrationReadinessSnapshot;
}

const LEGACY_SESSION_ADMIN_KEY = 'henotic_ops_admin_token';
const LEGACY_SESSION_REM_KEY = 'henotic_ops_reminders_token';

export default function AdminOperationsPage() {
  const [adminToken, setAdminToken] = useState('');
  const [remindersToken, setRemindersToken] = useState('');
  const [showAdminToken, setShowAdminToken] = useState(false);
  const [showRemindersToken, setShowRemindersToken] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('health');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [health, setHealth] = useState<DeepHealthData | null>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [reminders, setReminders] = useState<any[]>([]);
  const [verifyingPaymentId, setVerifyingPaymentId] = useState<string | null>(null);
  const [notifyPatientOnVerify, setNotifyPatientOnVerify] = useState(true);
  const [paymentActionBanner, setPaymentActionBanner] = useState<{
    type: 'success' | 'error';
    message: string;
    whatsappUrl?: string;
  } | null>(null);
  const [paymentWhatsappLinks, setPaymentWhatsappLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    // Scrub any legacy raw tokens stored in sessionStorage by older builds
    try {
      sessionStorage.removeItem(LEGACY_SESSION_ADMIN_KEY);
      sessionStorage.removeItem(LEGACY_SESSION_REM_KEY);
    } catch {
      // sessionStorage unavailable
    }

    let active = true;
    fetch('/api/leads/session', { cache: 'no-store', credentials: 'same-origin' })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.authenticated && data?.role === 'admin') {
          setAuthenticated(true);
        }
      })
      .catch(() => {
        // remain on sign-in screen
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const loadTabData = useCallback(
    async (tab: AdminTab, remToken: string) => {
      setLoading(true);
      setError('');

      try {
        if (tab === 'health') {
          const res = await fetch('/api/health?deep=1', {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Health check failed (${res.status})`);
          setHealth(data);
        } else if (tab === 'leads' || tab === 'payments' || tab === 'inquiries') {
          const res = await fetch(`/api/admin/leads?type=${tab}`, {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load ${tab} (${res.status})`);
          if (tab === 'leads') setLeads(data.leads || []);
          if (tab === 'payments') setPayments(data.payments || []);
          if (tab === 'inquiries') setInquiries(data.inquiries || []);
        } else if (tab === 'reminders') {
          const headers: Record<string, string> = {};
          if (remToken) headers['x-api-key'] = remToken;
          const res = await fetch('/api/reminders', {
            headers,
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired or invalid Reminders API key. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load reminders (${res.status})`);
          setReminders(data.reminders || []);
        }
      } catch (err: any) {
        setError(err?.message || 'Request failed');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (authenticated) {
      loadTabData(activeTab, remindersToken);
    }
  }, [authenticated, activeTab, remindersToken, loadTabData]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedAdmin = adminToken.trim();
    const trimmedRem = remindersToken.trim();
    if (!trimmedAdmin) {
      setError('Please enter your operations token (ADMIN_EXPORT_TOKEN).');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const sessionRes = await fetch('/api/leads/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ token: trimmedAdmin }),
      });
      const sessionData = await sessionRes.json().catch(() => null);
      if (!sessionRes.ok || !sessionData?.authenticated) {
        setError(sessionData?.error || 'Invalid operations token.');
        return;
      }
      if (sessionData.role !== 'admin') {
        await fetch('/api/leads/session', { method: 'DELETE', credentials: 'same-origin' }).catch(
          () => undefined
        );
        setError(
          'This token belongs to a Coordinator or Phlebotomy role. Sign in at /admin/leads-dashboard instead.',
        );
        return;
      }

      // Clear raw admin token from state/DOM; all subsequent calls use the HttpOnly cookie.
      setAdminToken('');
      setRemindersToken(trimmedRem);
      setAuthenticated(true);
      setError('');
    } catch {
      setError('Unable to verify token right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await fetch('/api/leads/session', { method: 'DELETE', credentials: 'same-origin' });
    } catch {
      // ignore network error
    }
    try {
      sessionStorage.removeItem(LEGACY_SESSION_ADMIN_KEY);
      sessionStorage.removeItem(LEGACY_SESSION_REM_KEY);
    } catch {
      // ignore
    }
    setAdminToken('');
    setRemindersToken('');
    setAuthenticated(false);
    setHealth(null);
    setLeads([]);
    setPayments([]);
    setInquiries([]);
    setReminders([]);
    setPaymentActionBanner(null);
    setPaymentWhatsappLinks({});
    setError('');
  };

  const formatPaymentMode = (mode?: string) => {
    if (!mode) return 'Razorpay';
    const key = mode.toLowerCase() as DirectPaymentMode;
    return DIRECT_PAYMENT_MODE_LABELS[key] || mode;
  };

  const buildClientPatientReceiptWaUrl = (row: any): string => {
    if (row?.id && paymentWhatsappLinks[row.id]) {
      return paymentWhatsappLinks[row.id];
    }
    const receiptId = row?.bookingRef || row?.orderId || row?.id || 'RECEIPT';
    const utr = row?.utrReference || row?.paymentId || '';
    const amount = Number(row?.amount || 0);
    const lines = [
      '*OFFICIAL PAYMENT RECEIPT — HENOTIC DIAGNOSTICS*',
      '────────────────────',
      'Status: *PAID & VERIFIED*',
      `Receipt ID: ${receiptId}`,
      utr ? `UTR / Payment Ref: ${utr}` : null,
      `Amount Received: ₹${amount.toLocaleString('en-IN')}`,
      `Payment Mode: ${formatPaymentMode(row?.paymentMethod)}`,
      row?.serviceSlug ? `Test / Service: ${row.serviceSlug}` : null,
      row?.patientName ? `Patient: ${row.patientName}` : null,
      '────────────────────',
      'Beneficiary: Henotic Healthcare',
      '24/7 Helpline: 088793 27184',
      'Thank you for choosing Henotic Diagnostics!',
    ].filter(Boolean);
    const digits = String(row?.patientPhone || '').replace(/\D/g, '');
    const local10 = digits.length >= 10 ? digits.slice(-10) : '';
    const encoded = encodeURIComponent(lines.join('\n'));
    return local10
      ? `https://api.whatsapp.com/send?phone=91${local10}&text=${encoded}`
      : `https://api.whatsapp.com/send?text=${encoded}`;
  };

  const handleVerifyPayment = async (row: any) => {
    if (!row?.id) return;
    setVerifyingPaymentId(row.id);
    setPaymentActionBanner(null);
    setError('');

    try {
      const res = await fetch('/api/admin/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          id: row.id,
          sendPatientReceipt: notifyPatientOnVerify,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setAuthenticated(false);
        setError('Session expired. Please sign in again.');
        return;
      }
      if (!res.ok || !data?.success) {
        setPaymentActionBanner({
          type: 'error',
          message: data?.error || `Could not verify payment (${res.status}).`,
        });
        return;
      }

      if (data.payment) {
        setPayments((prev) => prev.map((p) => (p.id === data.payment.id ? data.payment : p)));
      }
      if (data.patientWhatsAppReceiptUrl) {
        setPaymentWhatsappLinks((prev) => ({
          ...prev,
          [row.id]: data.patientWhatsAppReceiptUrl,
        }));
      }

      const utrLabel = data.payment?.utrReference || data.payment?.paymentId || row.id;
      setPaymentActionBanner({
        type: 'success',
        message: data.alreadyVerified
          ? `Payment ${utrLabel} was already marked Verified Paid.`
          : `Verified UTR ${utrLabel} & marked PAID${notifyPatientOnVerify ? ' (receipt notification triggered).' : '.'}`,
        whatsappUrl: data.patientWhatsAppReceiptUrl,
      });
    } catch {
      setPaymentActionBanner({
        type: 'error',
        message: 'Network error while verifying payment UTR. Please try again.',
      });
    } finally {
      setVerifyingPaymentId(null);
    }
  };

  const paymentSummary = useMemo(() => {
    let pending = 0;
    let verified = 0;
    for (const p of payments) {
      if (p?.status === 'utr_submitted') pending += 1;
      else if (p?.status === 'verified') verified += 1;
    }
    return { pending, verified };
  }, [payments]);

  const handleCsvDownload = async (type: 'leads' | 'payments' | 'inquiries') => {
    try {
      const res = await fetch(`/api/admin/leads?type=${type}&format=csv`, {
        credentials: 'same-origin',
      });
      if (!res.ok) throw new Error(`Export failed (${res.status})`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `henotic_${type}_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err?.message || 'CSV export failed');
    }
  };

  const activeRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list =
      activeTab === 'leads'
        ? leads
        : activeTab === 'payments'
          ? payments
          : activeTab === 'inquiries'
            ? inquiries
            : activeTab === 'reminders'
              ? reminders
              : [];
    if (!q) return list;
    return list.filter((row) => JSON.stringify(row).toLowerCase().includes(q));
  }, [activeTab, leads, payments, inquiries, reminders, search]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px] pt-14 sm:pt-16 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider mb-2">
              <ShieldCheck size={14} className="text-emerald-400" /> Internal Operations
            </span>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Henotic Operations Dashboard
            </h1>
          </div>

          {authenticated && (
            <div className="flex flex-wrap items-center gap-3">
              <Link
                prefetch={false}
                href="/admin/leads-dashboard"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-sm transition"
              >
                <BarChart3 size={14} />
                Leads Analytics
              </Link>
              <button
                type="button"
                onClick={() => loadTabData(activeTab, remindersToken)}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition cursor-pointer"
              >
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs hover:bg-rose-100 transition cursor-pointer"
              >
                <LogOut size={14} />
                Clear Session
              </button>
            </div>
          )}
        </div>

        {checkingSession ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-10 flex flex-col items-center gap-3 text-slate-600">
            <Loader2 size={24} className="animate-spin text-blue-600" />
            <p className="text-sm font-bold">Checking active admin session...</p>
          </div>
        ) : !authenticated ? (
          <form
            onSubmit={handleSignIn}
            className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Lock size={20} />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">Authenticate Session</h2>
                <p className="text-xs text-slate-500 font-medium">
                  Validated server-side and stored in a unified 8-hour HttpOnly signed session cookie shared with /admin/leads-dashboard.
                </p>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="ops-admin-token"
                className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                Admin Export Token (ADMIN_EXPORT_TOKEN)
              </label>
              <div className="relative">
                <input
                  id="ops-admin-token"
                  type={showAdminToken ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={adminToken}
                  onChange={(e) => setAdminToken(e.target.value)}
                  placeholder="Paste ADMIN_EXPORT_TOKEN"
                  className="w-full px-4 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-mono outline-none focus:border-blue-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowAdminToken((prev) => !prev)}
                  aria-label={showAdminToken ? 'Hide admin token' : 'Show admin token'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showAdminToken ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="ops-reminders-token"
                className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                Reminders API Key (Optional Override)
              </label>
              <div className="relative">
                <input
                  id="ops-reminders-token"
                  type={showRemindersToken ? 'text' : 'password'}
                  autoComplete="off"
                  value={remindersToken}
                  onChange={(e) => setRemindersToken(e.target.value)}
                  placeholder="Leave blank to use unified admin cookie"
                  className="w-full px-4 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-mono outline-none focus:border-blue-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowRemindersToken((prev) => !prev)}
                  aria-label={showRemindersToken ? 'Hide reminders API key' : 'Show reminders API key'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showRemindersToken ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Kept in memory only — never written to sessionStorage or localStorage.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-md transition cursor-pointer"
            >
              {loading ? 'Verifying...' : 'Unlock Dashboard'}
            </button>

            <div className="pt-2 text-center border-t border-slate-100">
              <Link
                prefetch={false}
                href="/admin/leads-dashboard"
                className="text-xs font-bold text-purple-700 hover:text-purple-900"
              >
                Coordinator or Phlebotomy Dispatch? Open Leads Analytics Login →
              </Link>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <LeadKpiSummaryBanner />
            <PartnerExpiryBanner />
            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              {[
                { id: 'health' as const, label: 'System Health', icon: Activity },
                { id: 'leads' as const, label: 'Leads', icon: Users },
                { id: 'payments' as const, label: 'Payments', icon: CreditCard },
                { id: 'inquiries' as const, label: 'Inquiries', icon: Mail },
                { id: 'reminders' as const, label: 'Reminders', icon: Bell },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSearch('');
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon size={15} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {error && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold flex items-center gap-2">
                <AlertTriangle size={16} />
                {error}
              </div>
            )}

            {activeTab === 'health' && health && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Runtime Status', val: health.status.toUpperCase(), ok: health.status === 'ok' },
                  { label: 'Lead Data Dir Writable', val: health.dataDirWritable ? 'YES' : 'NO', ok: health.dataDirWritable },
                  { label: 'Failsafe WP Cache Keys', val: String(health.failsafeCacheKeys), ok: health.failsafeCacheKeys > 0 },
                  { label: 'RSS Memory / Node', val: `${health.memoryRssMb} MB (${health.nodeVersion})`, ok: true },
                  { label: 'MongoDB Configured', val: health.mongoConfigured ? 'ACTIVE' : 'UNSET', ok: health.mongoConfigured },
                  { label: 'Upstash Redis', val: health.redisConfigured ? 'ACTIVE' : 'FALLBACK', ok: health.redisConfigured },
                  { label: 'Razorpay Keys', val: health.razorpayConfigured ? 'CONFIGURED' : 'UNSET', ok: health.razorpayConfigured },
                  { label: 'Webhook Secret', val: health.webhookSecretConfigured ? 'CONFIGURED' : 'UNSET', ok: health.webhookSecretConfigured },
                  ...(health.integrations
                    ? [
                        {
                          label: 'Cloudflare Purge',
                          val: health.integrations.cloudflarePurge ? 'LIVE' : 'OPTIONAL',
                          ok: health.integrations.cloudflarePurge,
                        },
                        {
                          label: 'Reports SMS OTP',
                          val: health.integrations.reportsPortalOtpEnabled
                            ? `${health.integrations.otpProvider.toUpperCase()} LIVE`
                            : 'WHATSAPP DESK',
                          ok: health.integrations.reportsPortalOtpEnabled,
                        },
                        {
                          label: 'SMTP + WhatsApp',
                          val:
                            health.integrations.smtpConfigured &&
                            health.integrations.whatsappCloudConfigured
                              ? 'LIVE'
                              : 'PARTIAL',
                          ok:
                            health.integrations.smtpConfigured &&
                            health.integrations.whatsappCloudConfigured,
                        },
                        {
                          label: 'Sentry Errors',
                          val: health.integrations.sentryConfigured ? 'LIVE' : 'OPTIONAL',
                          ok: health.integrations.sentryConfigured,
                        },
                        {
                          label: 'Tawk.to Live Chat',
                          val: health.integrations.tawktoConfigured ? 'LIVE' : 'OFF',
                          ok: health.integrations.tawktoConfigured,
                        },
                        {
                          label: 'CRM Webhook',
                          val: health.integrations.crmWebhookConfigured ? 'LIVE' : 'OPTIONAL',
                          ok: health.integrations.crmWebhookConfigured,
                        },
                      ]
                    : []),
                ].map((card) => (
                  <div key={card.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">{card.label}</p>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} className={card.ok ? 'text-emerald-500' : 'text-amber-500'} />
                      <span className="text-lg font-black text-slate-900">{card.val}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab !== 'health' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="relative w-full sm:w-80">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      aria-label={`Filter ${activeTab}`}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={`Filter ${activeTab}...`}
                      className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold outline-none focus:border-blue-500"
                    />
                  </div>

                  {(activeTab === 'leads' || activeTab === 'payments' || activeTab === 'inquiries') && (
                    <button
                      type="button"
                      onClick={() => handleCsvDownload(activeTab)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition cursor-pointer"
                    >
                      <Download size={14} />
                      Export CSV
                    </button>
                  )}
                </div>

                {activeTab === 'payments' && (
                  <div className="px-4 sm:px-6 py-3.5 bg-slate-50/80 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold border ${
                          paymentSummary.pending > 0
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        <AlertTriangle size={12} />
                        Pending UTR Verification: {paymentSummary.pending}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 size={12} />
                        Verified Paid: {paymentSummary.verified}
                      </span>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={notifyPatientOnVerify}
                        onChange={(e) => setNotifyPatientOnVerify(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      Auto-notify patient (Email / WhatsApp) on verify
                    </label>
                  </div>
                )}

                {activeTab === 'payments' && paymentActionBanner && (
                  <div
                    className={`mx-4 sm:mx-6 mt-4 p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-bold ${
                      paymentActionBanner.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {paymentActionBanner.type === 'success' ? (
                        <CheckCircle2 size={16} className="shrink-0" />
                      ) : (
                        <AlertTriangle size={16} className="shrink-0" />
                      )}
                      <span>{paymentActionBanner.message}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {paymentActionBanner.whatsappUrl && (
                        <a
                          href={paymentActionBanner.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
                        >
                          <MessageCircle size={13} />
                          Send WhatsApp Receipt
                          <ExternalLink size={11} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setPaymentActionBanner(null)}
                        className="p-1 rounded-lg hover:bg-black/5 cursor-pointer"
                        aria-label="Dismiss notice"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="overflow-x-auto">
                  {activeRows.length === 0 ? (
                    <p className="p-8 text-center text-sm text-slate-500 font-medium">
                      {loading ? 'Loading records...' : `No ${activeTab} records found.`}
                    </p>
                  ) : activeTab === 'payments' ? (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                        <tr>
                          <th className="px-4 py-3 whitespace-nowrap">Date</th>
                          <th className="px-4 py-3 whitespace-nowrap">Receipt / Order</th>
                          <th className="px-4 py-3 whitespace-nowrap">UTR / Ref</th>
                          <th className="px-4 py-3 whitespace-nowrap">Patient</th>
                          <th className="px-4 py-3 whitespace-nowrap">Service</th>
                          <th className="px-4 py-3 whitespace-nowrap">Amount</th>
                          <th className="px-4 py-3 whitespace-nowrap">Mode</th>
                          <th className="px-4 py-3 whitespace-nowrap">Status</th>
                          <th className="px-4 py-3 whitespace-nowrap">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeRows.slice(0, 100).map((row, idx) => {
                          const isPending = row.status === 'utr_submitted';
                          const isVerified = row.status === 'verified';
                          const isVerifying = verifyingPaymentId === row.id;
                          const utrValue = row.utrReference || row.paymentId || '-';
                          const waUrl = buildClientPatientReceiptWaUrl(row);
                          return (
                            <tr
                              key={row.id || idx}
                              data-payment-utr={utrValue}
                              className="hover:bg-slate-50/70"
                            >
                              <td className="px-4 py-3 text-slate-600 font-medium whitespace-nowrap">
                                {row.createdAt
                                  ? new Date(row.createdAt).toLocaleString('en-IN', {
                                      dateStyle: 'short',
                                      timeStyle: 'short',
                                    })
                                  : '-'}
                              </td>
                              <td className="px-4 py-3 font-mono text-slate-800 font-bold whitespace-nowrap">
                                <div>{row.bookingRef || '-'}</div>
                                <div className="text-[10px] text-slate-400 font-normal">
                                  {row.orderId || row.id}
                                </div>
                              </td>
                              <td className="px-4 py-3 font-mono text-slate-900 font-extrabold whitespace-nowrap">
                                {utrValue}
                              </td>
                              <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                                <div className="font-bold text-slate-900">{row.patientName || '-'}</div>
                                <div className="text-[11px] font-mono text-slate-500">
                                  {row.patientPhone || '-'}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-slate-700 font-semibold whitespace-nowrap">
                                {row.serviceSlug || '-'}
                              </td>
                              <td className="px-4 py-3 text-slate-900 font-black whitespace-nowrap">
                                ₹{Number(row.amount || 0).toLocaleString('en-IN')}
                              </td>
                              <td className="px-4 py-3 text-slate-600 font-semibold whitespace-nowrap">
                                {formatPaymentMode(row.paymentMethod)}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                {isPending ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-extrabold text-amber-800">
                                    Pending UTR
                                  </span>
                                ) : isVerified ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700">
                                    <CheckCircle2 size={12} />
                                    Verified Paid
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-[11px] font-extrabold text-slate-600">
                                    Mock Verified
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                {isPending ? (
                                  <button
                                    type="button"
                                    data-testid="verify-utr-btn"
                                    disabled={isVerifying}
                                    onClick={() => handleVerifyPayment(row)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-[11px] font-extrabold shadow-sm transition cursor-pointer"
                                  >
                                    {isVerifying ? (
                                      <Loader2 size={12} className="animate-spin" />
                                    ) : (
                                      <CheckCircle2 size={12} />
                                    )}
                                    Verify UTR / Mark Paid
                                  </button>
                                ) : isVerified ? (
                                  <div className="flex flex-col gap-1">
                                    {row.verifiedAt && (
                                      <span className="text-[10px] font-semibold text-emerald-700">
                                        {new Date(row.verifiedAt).toLocaleString('en-IN', {
                                          dateStyle: 'short',
                                          timeStyle: 'short',
                                        })}
                                      </span>
                                    )}
                                    <a
                                      href={waUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 hover:text-emerald-800 hover:underline"
                                    >
                                      <MessageCircle size={12} />
                                      WhatsApp Receipt
                                    </a>
                                  </div>
                                ) : (
                                  <span className="text-[11px] text-slate-400 font-medium">—</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                        <tr>
                          {Object.keys(activeRows[0]).slice(0, 7).map((col) => (
                            <th key={col} className="px-4 py-3 whitespace-nowrap">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeRows.slice(0, 100).map((row, idx) => (
                          <tr key={row.id || idx} className="hover:bg-slate-50/70">
                            {Object.keys(activeRows[0]).slice(0, 7).map((col) => (
                              <td key={col} className="px-4 py-3 text-slate-700 font-medium whitespace-nowrap">
                                {String(row[col] ?? '-')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
