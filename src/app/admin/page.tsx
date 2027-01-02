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
  FileText,
  Webhook,
  Upload,
  RotateCcw,
  ShieldAlert,
  KeyRound,
  Gauge,
  ServerCog,
  X,
} from 'lucide-react';
import {
  DIRECT_PAYMENT_MODE_LABELS,
  type DirectPaymentMode,
} from '@/config/payment';
import { withCsrfHeaders } from '@/lib/auth/csrf-client';
import type { IntegrationReadinessSnapshot } from '@/lib/config/integrations';

type AdminTab = 'health' | 'leads' | 'payments' | 'inquiries' | 'reminders' | 'reports' | 'webhooks' | 'security' | 'vitals' | 'pseo_sre';

interface DeepHealthData {
  status: 'ok' | 'degraded';
  uptime: number;
  timestamp: string;
  nodeVersion: string;
  memoryRssMb: number;
  dataDirWritable: boolean;
  failsafeCacheKeys: number;
  redisConfigured: boolean;
  redisNativePubSub?: boolean;
  postgresConfigured?: boolean;
  postgresPingOk?: boolean | null;
  prescriptionStorageBackend?: string;
  mongoConfigured: boolean;
  razorpayConfigured: boolean;
  webhookSecretConfigured: boolean;
  integrations?: IntegrationReadinessSnapshot;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- heterogeneous admin table rows serialized from multiple ops endpoints
type AdminRow = Record<string, any>;

interface SecurityPostureState {
  cspMode?: string;
  rateLimiter?: { backend?: string };
  totpEnforced?: {
    admin?: boolean;
    front_desk_coordinator?: boolean;
    phlebotomy_dispatch?: boolean;
  };
  queryTokenDisabledInProd?: boolean;
  csrfProtection?: string;
}

interface SecurityEventItem {
  id?: string;
  eventType?: string;
  severity?: string;
  route?: string;
  ipHash?: string;
  createdAt?: string;
  detail?: Record<string, unknown>;
}

interface VitalsSlowRouteRow {
  routeGroup: string;
  samples: number;
  p75Lcp: number | null;
  p75Inp: number | null;
  p75Cls: number | null;
  p75Ttfb: number | null;
}

interface VitalsDashboardState {
  windowHours?: number;
  totalSamples?: number;
  metrics?: Record<
    string,
    { p75: number | null; p75Rating?: string | null; count?: number; goodPct?: number }
  >;
  summary?: Record<string, { p75: number | null; rating: string }>;
  deviceBreakdown?: { mobile: number; desktop: number };
  slowestRoutes?: VitalsSlowRouteRow[];
}

interface PseoOpsAlert {
  code: string;
  severity: 'warn' | 'critical';
  message: string;
}

interface PseoUnmappedPinRow {
  pincode: string;
  region: string;
  failedRoutes: number;
  sampleLocalities?: string[];
}

interface PseoCategoryStat {
  pass?: number;
  fail?: number;
  total?: number;
}

interface PseoOpsDashboardState {
  sre?: {
    slo?: { status?: string; alerts?: PseoOpsAlert[] };
    disk?: { usedPct?: number; freeGb?: number } | null;
    backups?: { latestPgBackup?: { ageHours?: number } | null };
    deadLetterWebhooks?: number;
    telemetry?: {
      cwv?: {
        lcpP75: number | null;
        inpP75: number | null;
        clsP75: number | null;
        totalSamples: number;
      };
      cspViolationsLastHour?: number;
    };
  };
  snapshot?: {
    qualityGate?: {
      mode?: string;
      publishedCount?: number;
      draftCount?: number;
      removedCount?: number;
      failedRuleCounts?: Record<string, number>;
    };
    coverageGaps?: {
      activePartners?: number;
      uniqueConfirmedPins?: number;
      unmappedPinCount?: number;
      modalityGapPinCount?: number;
      topUnmappedPincodes?: PseoUnmappedPinRow[];
      byCategory?: Record<string, PseoCategoryStat>;
    } | null;
  };
}

const LEGACY_SESSION_ADMIN_KEY = 'henotic_ops_admin_token';
const LEGACY_SESSION_REM_KEY = 'henotic_ops_reminders_token';

export default function AdminOperationsPage() {
  const [adminToken, setAdminToken] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [totpRequired, setTotpRequired] = useState(false);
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
  const [leads, setLeads] = useState<AdminRow[]>([]);
  const [payments, setPayments] = useState<AdminRow[]>([]);
  const [inquiries, setInquiries] = useState<AdminRow[]>([]);
  const [reminders, setReminders] = useState<AdminRow[]>([]);
  const [limsReports, setLimsReports] = useState<AdminRow[]>([]);
  const [webhooks, setWebhooks] = useState<AdminRow[]>([]);
  const [webhookSummary, setWebhookSummary] = useState({
    total: 0,
    delivered: 0,
    retrying: 0,
    pending: 0,
    deadLetter: 0,
  });
  const [rxUploadBanner, setRxUploadBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [uploadingReport, setUploadingReport] = useState(false);
  const [reportForm, setReportForm] = useState({
    patientPhone: '',
    labId: '',
    testName: '',
    patientName: '',
    biomarkersJson: '',
  });
  const [reportPdfFile, setReportPdfFile] = useState<File | null>(null);
  const [replayingWebhookId, setReplayingWebhookId] = useState<string | null>(null);
  const [webhookActionBanner, setWebhookActionBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [securityPosture, setSecurityPosture] = useState<SecurityPostureState | null>(null);
  const [securityEvents, setSecurityEvents] = useState<SecurityEventItem[]>([]);
  const [securitySummary, setSecuritySummary] = useState<Record<string, number>>({});
  const [securityBusy, setSecurityBusy] = useState(false);
  const [securityBanner, setSecurityBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [totpSetup, setTotpSetup] = useState<{ envVarName: string; secret: string; otpauthUri: string } | null>(null);
  const [vitalsData, setVitalsData] = useState<VitalsDashboardState | null>(null);
  const [pseoOpsData, setPseoOpsData] = useState<PseoOpsDashboardState | null>(null);
  const [pseoOpsBusy, setPseoOpsBusy] = useState(false);
  const [pseoOpsBanner, setPseoOpsBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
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
        } else if (tab === 'reports') {
          const res = await fetch('/api/admin/reports?limit=100', {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load reports (${res.status})`);
          setLimsReports(data.reports || []);
        } else if (tab === 'webhooks') {
          const res = await fetch('/api/admin/webhooks?limit=100', {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load webhooks (${res.status})`);
          setWebhooks(data.deliveries || []);
          if (data.summary) setWebhookSummary(data.summary);
        } else if (tab === 'security') {
          const res = await fetch('/api/admin/security?limit=100', {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load security telemetry (${res.status})`);
          setSecurityPosture(data.security || null);
          setSecurityEvents(data.events || []);
          setSecuritySummary(data.summary || {});
        } else if (tab === 'vitals') {
          const res = await fetch('/api/admin/vitals?hours=24&limit=500', {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load Web Vitals (${res.status})`);
          setVitalsData(data);
        } else if (tab === 'pseo_sre') {
          const res = await fetch('/api/admin/pseo-ops', {
            cache: 'no-store',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.status === 401) {
            setAuthenticated(false);
            throw new Error('Session expired. Please sign in again.');
          }
          if (!res.ok) throw new Error(data.error || `Failed to load pSEO & SRE ops (${res.status})`);
          setPseoOpsData(data);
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
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Request failed');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (authenticated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- async tab data loader triggers state updates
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
        body: JSON.stringify({
          token: trimmedAdmin,
          ...(totpCode.trim() ? { totpCode: totpCode.trim() } : {}),
        }),
      });
      const sessionData = await sessionRes.json().catch(() => null);
      if (!sessionRes.ok || !sessionData?.authenticated) {
        if (sessionData?.totpRequired) setTotpRequired(true);
        setError(sessionData?.error || 'Invalid operations token.');
        return;
      }
      if (sessionData.role !== 'admin') {
        await fetch('/api/leads/session', {
          method: 'DELETE',
          headers: withCsrfHeaders(),
          credentials: 'same-origin',
        }).catch(() => undefined);
        setError(
          'This token belongs to a Coordinator or Phlebotomy role. Sign in at /admin/leads-dashboard instead.',
        );
        return;
      }

      // Clear raw admin token from state/DOM; all subsequent calls use the HttpOnly cookie.
      setAdminToken('');
      setTotpCode('');
      setTotpRequired(false);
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
      await fetch('/api/leads/session', {
        method: 'DELETE',
        headers: withCsrfHeaders(),
        credentials: 'same-origin',
      });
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

  const buildClientPatientReceiptWaUrl = (row: AdminRow): string => {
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

  const handleVerifyPayment = async (row: AdminRow) => {
    if (!row?.id) return;
    setVerifyingPaymentId(row.id);
    setPaymentActionBanner(null);
    setError('');

    try {
      const res = await fetch('/api/admin/payments/verify', {
        method: 'POST',
        headers: withCsrfHeaders({ 'Content-Type': 'application/json' }),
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

  const handleUploadLimsReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadingReport(true);
    setRxUploadBanner(null);
    try {
      const fd = new FormData();
      fd.set('patientPhone', reportForm.patientPhone);
      fd.set('labId', reportForm.labId);
      fd.set('testName', reportForm.testName);
      if (reportForm.patientName.trim()) fd.set('patientName', reportForm.patientName.trim());
      if (reportForm.biomarkersJson.trim()) fd.set('biomarkersJson', reportForm.biomarkersJson.trim());
      if (reportPdfFile) fd.set('file', reportPdfFile);

      const res = await fetch('/api/admin/reports', {
        method: 'POST',
        headers: withCsrfHeaders(),
        credentials: 'same-origin',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setRxUploadBanner({ type: 'error', message: data.error || 'Report upload failed.' });
        return;
      }
      setRxUploadBanner({ type: 'success', message: `Uploaded report ${data.report.labId} for ${data.report.patientPhone}.` });
      setReportForm({ patientPhone: '', labId: '', testName: '', patientName: '', biomarkersJson: '' });
      setReportPdfFile(null);
      await loadTabData('reports', remindersToken);
    } catch {
      setRxUploadBanner({ type: 'error', message: 'Network error uploading report.' });
    } finally {
      setUploadingReport(false);
    }
  };

  const handleWebhookAction = async (action: 'replay' | 'process-queue', id?: string) => {
    setReplayingWebhookId(id || '__queue__');
    setWebhookActionBanner(null);
    try {
      const res = await fetch('/api/admin/webhooks', {
        method: 'POST',
        headers: withCsrfHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'same-origin',
        body: JSON.stringify(action === 'replay' ? { action, id } : { action }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setWebhookActionBanner({ type: 'error', message: data.error || 'Webhook action failed.' });
        return;
      }
      setWebhookActionBanner({
        type: 'success',
        message:
          action === 'replay'
            ? `Replayed ${id} -> status: ${data.delivery?.status || 'updated'}`
            : `Processed ${data.result?.processed ?? 0} due webhook(s) (${data.result?.delivered ?? 0} delivered, ${data.result?.deadLetter ?? 0} dead-letter).`,
      });
      await loadTabData('webhooks', remindersToken);
    } catch {
      setWebhookActionBanner({ type: 'error', message: 'Network error executing webhook action.' });
    } finally {
      setReplayingWebhookId(null);
    }
  };

  const handleRevokeAllSessions = async () => {
    setSecurityBusy(true);
    setSecurityBanner(null);
    try {
      const res = await fetch('/api/admin/security', {
        method: 'POST',
        headers: withCsrfHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'revoke_all_sessions' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setSecurityBanner({ type: 'error', message: data?.error || 'Could not revoke sessions.' });
        return;
      }
      setSecurityBanner({
        type: 'success',
        message: 'All active sessions revoked across Redis & PostgreSQL. Please sign in again.',
      });
      setAuthenticated(false);
    } catch {
      setSecurityBanner({ type: 'error', message: 'Network error revoking sessions.' });
    } finally {
      setSecurityBusy(false);
    }
  };

  const handleGenerateTotpSetup = async () => {
    setSecurityBusy(true);
    setSecurityBanner(null);
    try {
      const res = await fetch('/api/admin/security', {
        method: 'POST',
        headers: withCsrfHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'generate_totp_setup', role: 'admin' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setSecurityBanner({ type: 'error', message: data?.error || 'Could not generate TOTP secret.' });
        return;
      }
      setTotpSetup({
        envVarName: data.envVarName,
        secret: data.secret,
        otpauthUri: data.otpauthUri,
      });
    } catch {
      setSecurityBanner({ type: 'error', message: 'Network error generating TOTP secret.' });
    } finally {
      setSecurityBusy(false);
    }
  };

  const handlePseoOpsAction = async (action: 'run_quality_gate' | 'run_coverage_audit') => {
    setPseoOpsBusy(true);
    setPseoOpsBanner(null);
    try {
      const res = await fetch('/api/admin/pseo-ops', {
        method: 'POST',
        headers: withCsrfHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'same-origin',
        body: JSON.stringify({ action, dryRun: false, enforce: false }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setPseoOpsBanner({ type: 'error', message: data?.error || 'Action failed.' });
        return;
      }
      setPseoOpsBanner({
        type: 'success',
        message:
          action === 'run_quality_gate'
            ? 'Quality-gate report-only scan completed.'
            : 'Coverage snapshot refreshed.',
      });
      await loadTabData('pseo_sre', remindersToken);
    } catch {
      setPseoOpsBanner({ type: 'error', message: 'Network error running pSEO ops action.' });
    } finally {
      setPseoOpsBusy(false);
    }
  };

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
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'CSV export failed');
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

            {totpRequired && (
              <div>
                <label
                  htmlFor="ops-totp-code"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  2FA Authenticator Code (6 Digits)
                </label>
                <input
                  id="ops-totp-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  className="w-full px-4 py-3 rounded-xl border border-blue-300 bg-blue-50 text-sm font-mono tracking-widest outline-none focus:border-blue-600 focus:bg-white"
                />
              </div>
            )}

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
                { id: 'reports' as const, label: 'Reports (LIMS)', icon: FileText },
                { id: 'webhooks' as const, label: 'Webhooks & DLQ', icon: Webhook },
                { id: 'security' as const, label: 'Security & Limits', icon: ShieldAlert },
                { id: 'vitals' as const, label: 'Core Web Vitals', icon: Gauge },
                { id: 'pseo_sre' as const, label: 'pSEO & SRE Ops', icon: ServerCog },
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
                  { label: 'PostgreSQL Ops DB', val: health.postgresConfigured ? (health.postgresPingOk ? 'ONLINE' : 'DEGRADED') : 'JSONL', ok: Boolean(health.postgresConfigured && health.postgresPingOk) },
                  { label: 'Prescription Store', val: (health.prescriptionStorageBackend || 'local-encrypted').toUpperCase(), ok: true },
                  { label: 'Redis / PubSub', val: health.redisConfigured ? (health.redisNativePubSub ? 'PUSH LIVE' : 'ACTIVE') : 'FALLBACK', ok: health.redisConfigured },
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

            {activeTab !== 'health' && activeTab !== 'reports' && activeTab !== 'webhooks' && (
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
                                    <a
                                      href={`/api/payment/receipt?id=${encodeURIComponent(row.id)}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-blue-700 hover:text-blue-800 hover:underline"
                                    >
                                      <Download size={12} />
                                      PDF Receipt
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
            {activeTab === 'reports' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleUploadLimsReport}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4"
                >
                  <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <Upload size={16} className="text-blue-600" />
                    Upload Encrypted LIMS Report PDF
                  </h2>
                  {rxUploadBanner && (
                    <div
                      className={`p-3 rounded-xl text-xs font-bold border ${
                        rxUploadBanner.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-rose-50 border-rose-200 text-rose-700'
                      }`}
                    >
                      {rxUploadBanner.message}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input
                      required
                      type="tel"
                      aria-label="Patient 10-digit mobile"
                      placeholder="Patient mobile (10 digits)"
                      value={reportForm.patientPhone}
                      onChange={(e) => setReportForm((f) => ({ ...f, patientPhone: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500"
                    />
                    <input
                      required
                      type="text"
                      aria-label="Lab ID"
                      placeholder="Lab ID (e.g. HN-LAB-1042)"
                      value={reportForm.labId}
                      onChange={(e) => setReportForm((f) => ({ ...f, labId: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500"
                    />
                    <input
                      required
                      type="text"
                      aria-label="Test Name"
                      placeholder="Test / Scan Name"
                      value={reportForm.testName}
                      onChange={(e) => setReportForm((f) => ({ ...f, testName: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500"
                    />
                    <input
                      type="text"
                      aria-label="Patient Name"
                      placeholder="Patient Name (optional)"
                      value={reportForm.patientName}
                      onChange={(e) => setReportForm((f) => ({ ...f, patientName: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <input
                      type="file"
                      accept="application/pdf"
                      aria-label="Signed PDF report"
                      onChange={(e) => setReportPdfFile(e.target.files?.[0] || null)}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      aria-label="Biomarkers JSON"
                      placeholder='Optional biomarkers JSON: [{"code":"HBA1C","name":"HbA1c","value":5.7,"unit":"%","refHigh":6.0}]'
                      value={reportForm.biomarkersJson}
                      onChange={(e) => setReportForm((f) => ({ ...f, biomarkersJson: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono outline-none focus:border-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={uploadingReport}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
                  >
                    {uploadingReport ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                    Save Encrypted Report
                  </button>
                </form>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                      <tr>
                        <th className="px-4 py-3">Lab ID</th>
                        <th className="px-4 py-3">Mobile</th>
                        <th className="px-4 py-3">Test</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Storage</th>
                        <th className="px-4 py-3">Biomarkers</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {limsReports.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-slate-500 font-semibold">
                            No LIMS reports uploaded yet.
                          </td>
                        </tr>
                      ) : (
                        limsReports.map((r) => (
                          <tr key={r.id}>
                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{r.labId}</td>
                            <td className="px-4 py-3 font-mono text-slate-600">{r.patientPhone}</td>
                            <td className="px-4 py-3 font-semibold text-slate-800">{r.testName}</td>
                            <td className="px-4 py-3 font-bold text-emerald-700">{r.status}</td>
                            <td className="px-4 py-3 text-slate-500">{r.storageBackend || 'metadata'}</td>
                            <td className="px-4 py-3 text-slate-600">{Array.isArray(r.biomarkers) ? r.biomarkers.length : 0}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'webhooks' && (
              <div className="space-y-4">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-emerald-700">
                      Delivered: {webhookSummary.delivered}
                    </span>
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-amber-800">
                      Retrying: {webhookSummary.retrying}
                    </span>
                    <span className="rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-rose-700">
                      Dead Letter: {webhookSummary.deadLetter}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={replayingWebhookId === '__queue__'}
                    onClick={() => handleWebhookAction('process-queue')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                  >
                    {replayingWebhookId === '__queue__' ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <RotateCcw size={13} />
                    )}
                    Process Retry Queue
                  </button>
                </div>

                {webhookActionBanner && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border ${
                      webhookActionBanner.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {webhookActionBanner.message}
                  </div>
                )}

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                      <tr>
                        <th className="px-4 py-3">Event</th>
                        <th className="px-4 py-3">Target</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Attempts</th>
                        <th className="px-4 py-3">Last Error / HTTP</th>
                        <th className="px-4 py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {webhooks.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-slate-500 font-semibold">
                            No outbound webhook deliveries logged yet.
                          </td>
                        </tr>
                      ) : (
                        webhooks.map((d) => (
                          <tr key={d.id}>
                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{d.eventType}</td>
                            <td className="px-4 py-3 font-mono text-slate-600 max-w-xs truncate">{d.targetUrl}</td>
                            <td className="px-4 py-3 font-extrabold">
                              <span
                                className={
                                  d.status === 'delivered'
                                    ? 'text-emerald-700'
                                    : d.status === 'dead_letter'
                                      ? 'text-rose-700'
                                      : 'text-amber-700'
                                }
                              >
                                {d.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-slate-700">
                              {d.attemptCount} / {d.maxAttempts}
                            </td>
                            <td className="px-4 py-3 text-slate-600">{d.lastError || d.lastHttpStatus || '-'}</td>
                            <td className="px-4 py-3">
                              {d.status !== 'delivered' && (
                                <button
                                  type="button"
                                  disabled={replayingWebhookId === d.id}
                                  onClick={() => handleWebhookAction('replay', d.id)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 px-2.5 py-1 text-[11px] font-extrabold text-white cursor-pointer"
                                >
                                  <RotateCcw size={11} />
                                  Replay
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-4">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-emerald-700">
                      CSP: {securityPosture?.cspMode || 'strict-nonce-admin'}
                    </span>
                    <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-blue-700">
                      Limiter: {securityPosture?.rateLimiter?.backend || 'sliding-window'}
                    </span>
                    <span className="rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-purple-700">
                      CSRF: {securityPosture?.csrfProtection || 'double-submit-cookie'}
                    </span>
                    <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-slate-700">
                      Admin 2FA: {securityPosture?.totpEnforced?.admin ? 'ENFORCED' : 'OPTIONAL'}
                    </span>
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-amber-800">
                      Prod ?token=: {securityPosture?.queryTokenDisabledInProd ? 'BLOCKED' : 'LEGACY'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={securityBusy}
                      onClick={handleGenerateTotpSetup}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                    >
                      <KeyRound size={13} />
                      Generate 2FA Secret
                    </button>
                    <button
                      type="button"
                      disabled={securityBusy}
                      onClick={handleRevokeAllSessions}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                    >
                      <LogOut size={13} />
                      Revoke All Sessions
                    </button>
                  </div>
                </div>

                {securityBanner && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border ${
                      securityBanner.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {securityBanner.message}
                  </div>
                )}

                {totpSetup && (
                  <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 text-xs space-y-2">
                    <p className="font-extrabold text-amber-900">
                      Add to <code className="font-mono">.env.local</code> and restart PM2 to enforce Admin 2FA:
                    </p>
                    <p className="font-mono bg-white rounded-lg p-2 border border-amber-200 break-all">
                      {totpSetup.envVarName}={totpSetup.secret}
                    </p>
                    <p className="font-mono text-[11px] text-amber-800 break-all">
                      {totpSetup.otpauthUri}
                    </p>
                  </div>
                )}

                {Object.keys(securitySummary).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(securitySummary).map(([eventType, count]) => (
                      <span
                        key={eventType}
                        className="rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700"
                      >
                        {eventType}: <span className="text-slate-950">{count}</span>
                      </span>
                    ))}
                  </div>
                )}

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                      <tr>
                        <th className="px-4 py-3">Time</th>
                        <th className="px-4 py-3">Event</th>
                        <th className="px-4 py-3">Severity</th>
                        <th className="px-4 py-3">Route</th>
                        <th className="px-4 py-3">IP Hash</th>
                        <th className="px-4 py-3">Detail</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {securityEvents.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-slate-500 font-semibold">
                            No security telemetry events recorded yet.
                          </td>
                        </tr>
                      ) : (
                        securityEvents.map((evt) => (
                          <tr key={evt.id}>
                            <td className="px-4 py-3 font-mono text-slate-600 whitespace-nowrap">
                              {evt.createdAt ? new Date(evt.createdAt).toLocaleString('en-IN') : '—'}
                            </td>
                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{evt.eventType}</td>
                            <td className="px-4 py-3 font-extrabold">
                              <span
                                className={
                                  evt.severity === 'high'
                                    ? 'text-rose-700'
                                    : evt.severity === 'warn'
                                      ? 'text-amber-700'
                                      : 'text-blue-700'
                                }
                              >
                                {evt.severity}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-mono text-slate-600">{evt.route || '-'}</td>
                            <td className="px-4 py-3 font-mono text-slate-500">{evt.ipHash || '-'}</td>
                            <td className="px-4 py-3 font-mono text-[11px] text-slate-600 max-w-xs truncate">
                              {evt.detail ? JSON.stringify(evt.detail) : '-'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'vitals' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                  {(['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).map((metricName) => {
                    const m = vitalsData?.metrics?.[metricName];
                    const unit = metricName === 'CLS' ? '' : ' ms';
                    const rating = m?.p75Rating || null;
                    const badgeClass =
                      rating === 'good'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : rating === 'needs-improvement'
                          ? 'bg-amber-50 border-amber-200 text-amber-800'
                          : rating === 'poor'
                            ? 'bg-rose-50 border-rose-200 text-rose-700'
                            : 'bg-slate-100 border-slate-200 text-slate-600';
                    return (
                      <div key={metricName} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-slate-900">{metricName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${badgeClass}`}>
                            {rating ? rating : 'no data'}
                          </span>
                        </div>
                        <p className="text-2xl font-black text-slate-900">
                          {m?.count ? `${m.p75}${unit}` : '—'}
                        </p>
                        <p className="text-[11px] font-semibold text-slate-600">
                          p75 · {m?.count || 0} sample(s){m?.count ? ` · ${m.goodPct}% good` : ''}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {vitalsData?.deviceBreakdown && (
                  <div className="flex flex-wrap gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-slate-700">
                      Total Samples ({vitalsData.windowHours}h): {vitalsData.totalSamples}
                    </span>
                    <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-blue-700">
                      Mobile: {vitalsData.deviceBreakdown.mobile}
                    </span>
                    <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-indigo-700">
                      Desktop: {vitalsData.deviceBreakdown.desktop}
                    </span>
                  </div>
                )}

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                      <tr>
                        <th className="px-4 py-3">Route Template</th>
                        <th className="px-4 py-3">Samples</th>
                        <th className="px-4 py-3">p75 LCP</th>
                        <th className="px-4 py-3">p75 INP</th>
                        <th className="px-4 py-3">p75 CLS</th>
                        <th className="px-4 py-3">p75 TTFB</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {!vitalsData?.slowestRoutes?.length ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-slate-500 font-semibold">
                            No Core Web Vitals samples recorded yet. Real user beacons stream to /api/rum/vitals.
                          </td>
                        </tr>
                      ) : (
                        vitalsData.slowestRoutes.map((r: VitalsSlowRouteRow) => (
                          <tr key={r.routeGroup}>
                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{r.routeGroup}</td>
                            <td className="px-4 py-3 text-slate-700">{r.samples}</td>
                            <td className="px-4 py-3 font-mono text-slate-700">{r.p75Lcp !== null ? `${r.p75Lcp} ms` : '-'}</td>
                            <td className="px-4 py-3 font-mono text-slate-700">{r.p75Inp !== null ? `${r.p75Inp} ms` : '-'}</td>
                            <td className="px-4 py-3 font-mono text-slate-700">{r.p75Cls !== null ? r.p75Cls : '-'}</td>
                            <td className="px-4 py-3 font-mono text-slate-700">{r.p75Ttfb !== null ? `${r.p75Ttfb} ms` : '-'}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'pseo_sre' && (
              <div className="space-y-4">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                    <span
                      className={`rounded-full border px-3 py-1 ${
                        pseoOpsData?.sre?.slo?.status === 'critical'
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : pseoOpsData?.sre?.slo?.status === 'degraded'
                            ? 'bg-amber-50 border-amber-200 text-amber-800'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      }`}
                    >
                      SLO: {(pseoOpsData?.sre?.slo?.status || 'unknown').toUpperCase()}
                    </span>
                    <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-slate-700">
                      Disk:{' '}
                      {pseoOpsData?.sre?.disk
                        ? `${pseoOpsData.sre.disk.usedPct}% (${pseoOpsData.sre.disk.freeGb} GB free)`
                        : '—'}
                    </span>
                    <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-blue-700">
                      PG Backup:{' '}
                      {pseoOpsData?.sre?.backups?.latestPgBackup
                        ? `${pseoOpsData.sre.backups.latestPgBackup.ageHours}h old`
                        : 'none'}
                    </span>
                    <span className="rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-purple-700">
                      DLQ Webhooks: {pseoOpsData?.sre?.deadLetterWebhooks ?? 0}
                    </span>
                    <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-indigo-700">
                      CWV p75 LCP:{' '}
                      {pseoOpsData?.sre?.telemetry?.cwv?.lcpP75 !== null &&
                      pseoOpsData?.sre?.telemetry?.cwv?.lcpP75 !== undefined
                        ? `${pseoOpsData.sre.telemetry.cwv.lcpP75}ms`
                        : '—'}
                    </span>
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-amber-800">
                      CSP (1h): {pseoOpsData?.sre?.telemetry?.cspViolationsLastHour ?? 0}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={pseoOpsBusy}
                      onClick={() => handlePseoOpsAction('run_coverage_audit')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                    >
                      Refresh Coverage Snapshot
                    </button>
                    <button
                      type="button"
                      disabled={pseoOpsBusy}
                      onClick={() => handlePseoOpsAction('run_quality_gate')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                    >
                      Run Quality Gate (Report-Only)
                    </button>
                  </div>
                </div>

                {pseoOpsBanner && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border ${
                      pseoOpsBanner.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {pseoOpsBanner.message}
                  </div>
                )}

                {(pseoOpsData?.sre?.slo?.alerts?.length ?? 0) > 0 && (
                  <div className="space-y-2">
                    {(pseoOpsData?.sre?.slo?.alerts || []).map((alert: PseoOpsAlert) => (
                      <div
                        key={alert.code}
                        className={`p-3 rounded-xl border text-xs font-bold ${
                          alert.severity === 'critical'
                            ? 'bg-rose-50 border-rose-200 text-rose-800'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        [{alert.code}] {alert.message}
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { label: 'Quality-Gate Mode', val: (pseoOpsData?.snapshot?.qualityGate?.mode || 'report-only').toUpperCase() },
                    { label: 'Published Routes', val: String(pseoOpsData?.snapshot?.qualityGate?.publishedCount ?? 0) },
                    { label: 'Draft / Failing', val: String(pseoOpsData?.snapshot?.qualityGate?.draftCount ?? 0) },
                    { label: 'Removed (410)', val: String(pseoOpsData?.snapshot?.qualityGate?.removedCount ?? 0) },
                  ].map((card) => (
                    <div key={card.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{card.label}</p>
                      <p className="text-2xl font-black text-slate-900 mt-1">{card.val}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                      <tr>
                        <th className="px-4 py-3">Failed Quality Rule</th>
                        <th className="px-4 py-3">Impacted Routes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {Object.keys(pseoOpsData?.snapshot?.qualityGate?.failedRuleCounts || {}).length === 0 ? (
                        <tr>
                          <td colSpan={2} className="px-4 py-8 text-center text-slate-500 font-semibold">
                            No failing quality-gate rules recorded in the latest snapshot.
                          </td>
                        </tr>
                      ) : (
                        Object.entries(pseoOpsData?.snapshot?.qualityGate?.failedRuleCounts || {}).map(([rule, count]) => (
                          <tr key={rule}>
                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{rule}</td>
                            <td className="px-4 py-3 font-extrabold text-rose-700">{String(count)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {pseoOpsData?.snapshot?.coverageGaps && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        {
                          label: 'Active Partners',
                          val: String(pseoOpsData.snapshot.coverageGaps.activePartners ?? 0),
                        },
                        {
                          label: 'Confirmed PINs',
                          val: String(pseoOpsData.snapshot.coverageGaps.uniqueConfirmedPins ?? 0),
                        },
                        {
                          label: 'Unmapped PINs',
                          val: String(pseoOpsData.snapshot.coverageGaps.unmappedPinCount ?? 0),
                        },
                        {
                          label: 'Modality-Gap PINs',
                          val: String(pseoOpsData.snapshot.coverageGaps.modalityGapPinCount ?? 0),
                        },
                      ].map((card) => (
                        <div
                          key={card.label}
                          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"
                        >
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {card.label}
                          </p>
                          <p className="text-2xl font-black text-slate-900 mt-1">{card.val}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                        <div className="px-4 py-3 border-b border-slate-100">
                          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                            Top 10 Unmapped PINs (Gap Intelligence)
                          </h3>
                        </div>
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                            <tr>
                              <th className="px-4 py-2.5">PIN</th>
                              <th className="px-4 py-2.5">Region</th>
                              <th className="px-4 py-2.5">Failed Routes</th>
                              <th className="px-4 py-2.5">Sample Localities</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {(pseoOpsData.snapshot.coverageGaps.topUnmappedPincodes || [])
                              .slice(0, 10)
                              .map((row: PseoUnmappedPinRow) => (
                                <tr key={row.pincode}>
                                  <td className="px-4 py-2 font-mono font-bold text-slate-900">
                                    {row.pincode}
                                  </td>
                                  <td className="px-4 py-2 text-slate-600">{row.region}</td>
                                  <td className="px-4 py-2 font-extrabold text-rose-700">
                                    {String(row.failedRoutes)}
                                  </td>
                                  <td className="px-4 py-2 text-slate-600">
                                    {(row.sampleLocalities || []).slice(0, 3).join(', ')}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                        <div className="px-4 py-3 border-b border-slate-100">
                          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                            Category Coverage Pass Rates
                          </h3>
                        </div>
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold">
                            <tr>
                              <th className="px-4 py-2.5">Category</th>
                              <th className="px-4 py-2.5">Passed</th>
                              <th className="px-4 py-2.5">Failed</th>
                              <th className="px-4 py-2.5">Pass Rate</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {Object.entries(pseoOpsData.snapshot.coverageGaps.byCategory || {})
                              .sort(
                                ([, a]: [string, PseoCategoryStat], [, b]: [string, PseoCategoryStat]) =>
                                  (b?.fail || 0) - (a?.fail || 0),
                              )
                              .map(([cat, stats]: [string, PseoCategoryStat]) => {
                                const pass = Number(stats?.pass || 0);
                                const fail = Number(stats?.fail || 0);
                                const total = Number(stats?.total || pass + fail);
                                const pct = total > 0 ? ((pass / total) * 100).toFixed(1) : '0.0';
                                return (
                                  <tr key={cat}>
                                    <td className="px-4 py-2 font-mono font-bold text-slate-900">
                                      {cat}
                                    </td>
                                    <td className="px-4 py-2 font-semibold text-emerald-700">
                                      {String(pass)}
                                    </td>
                                    <td className="px-4 py-2 font-semibold text-rose-700">
                                      {String(fail)}
                                    </td>
                                    <td className="px-4 py-2 font-extrabold text-slate-900">
                                      {pct}%
                                    </td>
                                  </tr>
                                );
                              })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            </div>
        )}
      </div>
    </div>
  );
}
