'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Shield,
  Lock,
  FileText,
  Phone,
  KeyRound,
  ArrowRight,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  Smartphone,
  ClipboardList,
  MessageCircle,
  ExternalLink,
  Eye,
  TrendingUp,
  TrendingDown,
  Minus,
  X,
} from 'lucide-react';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import { useLocale } from '@/providers/LocaleProvider';

/* ═══════════════════════════════════════════════════════════════════════════════
   Types
   ═══════════════════════════════════════════════════════════════════════════════ */
interface Report {
  id: string;
  testName: string;
  date: string;
  status: 'Ready' | 'Processing';
  doctor?: string;
  location?: string;
  hasFile?: boolean;
  downloadUrl: string;
  whatsappUrl: string;
}

const REPORT_DESK_PHONE = '918879327184';
const REPORT_DESK_HELPLINE = '088793 27184';

function buildClientReportDeskWhatsAppUrl(params: {
  phone?: string;
  labId?: string;
  testName?: string;
}): string {
  const cleanPhone = (params.phone || '').replace(/\D/g, '').slice(-10);
  const lines = [
    '*REPORT DELIVERY REQUEST — HENOTIC DIAGNOSTICS*',
    '────────────────────',
    cleanPhone ? `Registered Mobile: +91 ${cleanPhone}` : null,
    params.labId?.trim() ? `Lab / Booking ID: ${params.labId.trim()}` : null,
    params.testName?.trim() ? `Test / Scan Name: ${params.testName.trim()}` : null,
    '────────────────────',
    'Please share my signed PDF diagnostic report on WhatsApp.',
  ].filter(Boolean);
  return `https://api.whatsapp.com/send?phone=${REPORT_DESK_PHONE}&text=${encodeURIComponent(lines.join('\n'))}`;
}

/* ═══════════════════════════════════════════════════════════════════════════════
   Toast Component
   ═══════════════════════════════════════════════════════════════════════════════ */
function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-[slideUp_0.4s_ease-out]">
      <div className="flex items-center gap-3 rounded-2xl bg-slate-900/95 backdrop-blur-xl px-6 py-4 text-white shadow-2xl border border-white/10">
        <AlertCircle size={18} className="text-amber-400 shrink-0" />
        <span className="text-sm font-bold">{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="ml-2 text-white/85 hover:text-white transition-colors"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   Step Indicator
   ═══════════════════════════════════════════════════════════════════════════════ */
function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  const steps = [
    { num: 1, label: 'Phone', icon: Smartphone },
    { num: 2, label: 'Verify', icon: KeyRound },
    { num: 3, label: 'Reports', icon: ClipboardList },
  ] as const;

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {steps.map((step, idx) => {
        const Icon = step.icon;
        const isActive = step.num === current;
        const isDone = step.num < current;
        return (
          <React.Fragment key={step.num}>
            {idx > 0 && (
              <div className={`h-0.5 w-8 sm:w-12 rounded-full transition-colors duration-500 ${isDone ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-slate-200'}`} />
            )}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500
                  ${isDone
                    ? 'bg-gradient-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-300/40 scale-95'
                    : isActive
                      ? 'bg-gradient-to-br from-[#4568dc] to-[#b06ab3] shadow-lg shadow-purple-300/40 scale-110'
                      : 'bg-white border-2 border-slate-200 shadow-sm'
                  }`}
              >
                {isDone ? (
                  <CheckCircle2 className="text-white" size={20} />
                ) : (
                  <Icon className={isActive ? 'text-white' : 'text-slate-400'} size={20} />
                )}
              </div>
              <span className={`text-[10px] font-extrabold uppercase tracking-widest transition-colors ${isActive ? 'text-[#4568dc]' : isDone ? 'text-emerald-600' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   OTP Input — Individual digit boxes
   ═══════════════════════════════════════════════════════════════════════════════ */
function OTPInput({ value, onChange }: { value: string; onChange: (val: string) => void }) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d?$/.test(digit)) return;
    const newVal = value.split('');
    newVal[index] = digit;
    const joined = newVal.join('').slice(0, 6);
    onChange(joined);
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    onChange(pasted);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <input
          key={i}
          ref={(el) => { inputRefs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[i] || ''}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={i === 0 ? handlePaste : undefined}
          className="h-14 w-11 sm:h-16 sm:w-14 rounded-2xl bg-white/90 backdrop-blur-xl border-2 border-slate-200 text-center text-2xl font-black text-slate-900 outline-none transition-all duration-300 focus:border-[#4568dc] focus:ring-4 focus:ring-[#4568dc]/20 focus:scale-110 shadow-sm"
          aria-label={`OTP digit ${i + 1}`}
        />
      ))}
    </div>
  );
}

interface BiomarkerTrendPoint {
  date: string;
  value: number;
  flag: 'low' | 'normal' | 'high';
  reportId: string;
}

interface BiomarkerTrendSeries {
  code: string;
  name: string;
  unit: string;
  refLow?: number;
  refHigh?: number;
  latestValue: number;
  latestFlag: 'low' | 'normal' | 'high';
  delta: number | null;
  direction: 'up' | 'down' | 'stable';
  points: BiomarkerTrendPoint[];
}

function BiomarkerSparkline({ series }: { series: BiomarkerTrendSeries }) {
  const width = 160;
  const height = 40;
  const pad = 6;
  const values = series.points.map((p) => p.value);
  const minVal = Math.min(...values, series.refLow ?? values[0]);
  const maxVal = Math.max(...values, series.refHigh ?? values[0]);
  const range = Math.max(maxVal - minVal, 1);

  const toX = (i: number) =>
    series.points.length === 1
      ? width / 2
      : pad + (i / (series.points.length - 1)) * (width - pad * 2);
  const toY = (v: number) => height - pad - ((v - minVal) / range) * (height - pad * 2);

  const polyline = series.points.map((p, i) => `${toX(i).toFixed(1)},${toY(p.value).toFixed(1)}`).join(' ');
  const strokeColor =
    series.latestFlag === 'high' ? '#e11d48' : series.latestFlag === 'low' ? '#d97706' : '#059669';

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${series.name} trend chart`}
      className="overflow-visible"
    >
      {series.refLow !== undefined && series.refHigh !== undefined && (
        <rect
          x={pad}
          y={toY(series.refHigh)}
          width={width - pad * 2}
          height={Math.max(2, toY(series.refLow) - toY(series.refHigh))}
          fill="#d1fae5"
          opacity={0.55}
          rx={2}
        />
      )}
      {series.points.length > 1 && (
        <polyline fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" points={polyline} />
      )}
      {series.points.map((p, i) => (
        <circle
          key={`${p.reportId}-${i}`}
          cx={toX(i)}
          cy={toY(p.value)}
          r={3.2}
          fill={p.flag === 'high' ? '#e11d48' : p.flag === 'low' ? '#d97706' : '#059669'}
        />
      ))}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   Main Page Component
   ═══════════════════════════════════════════════════════════════════════════════ */
export default function ReportPortalPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [phone, setPhone] = useState('');
  const [labIdInput, setLabIdInput] = useState('');
  const [testNameInput, setTestNameInput] = useState('');
  const [instantRequestReady, setInstantRequestReady] = useState(false);
  const [otp, setOtp] = useState('');
  const [reports, setReports] = useState<Report[]>([]);
  const [biomarkerTrends, setBiomarkerTrends] = useState<BiomarkerTrendSeries[]>([]);
  const [previewReport, setPreviewReport] = useState<Report | null>(null);
  const [whatsappDeskUrl, setWhatsappDeskUrl] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const HAS_BACKEND = process.env.NEXT_PUBLIC_HAS_REPORT_BACKEND === 'true';

  /* ── Step 1: Send OTP (when SMS OTP backend is active) or Instant Desk Handoff ── */
  const dispatchOtp = useCallback(async (cleanedPhone: string, isResend: boolean = false) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/reports/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ phone: cleanedPhone }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.sent) {
        setStep(2);
        if (isResend) {
          setToast(data.message || 'A new verification code has been sent.');
        }
      } else {
        setError(
          data?.message ||
            'Unable to send OTP right now. Please contact our 24/7 desk via WhatsApp for immediate PDF delivery.'
        );
      }
    } catch {
      setError('Connection error while sending OTP. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSendOTP = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    if (HAS_BACKEND) {
      await dispatchOtp(cleaned, false);
      return;
    }
    setWhatsappDeskUrl(
      buildClientReportDeskWhatsAppUrl({
        phone: cleaned,
        labId: labIdInput,
        testName: testNameInput,
      }),
    );
    setInstantRequestReady(true);
  }, [phone, labIdInput, testNameInput, HAS_BACKEND, dispatchOtp]);

  /* ── Step 2: Verify OTP ──────────────────────────────────────────────── */
  const handleVerifyOTP = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('Please enter the complete 6-digit OTP.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/reports/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ phone: phone.replace(/\D/g, ''), otp }),
      });

      const data = await res.json();

      if (data.verified) {
        const list: Report[] = Array.isArray(data.reports) ? data.reports : [];
        const trends: BiomarkerTrendSeries[] = Array.isArray(data.biomarkerTrends)
          ? data.biomarkerTrends
          : [];
        setReports(list);
        setBiomarkerTrends(trends);
        setWhatsappDeskUrl(
          data.whatsappDeskUrl || buildClientReportDeskWhatsAppUrl({ phone }),
        );
        setStep(3);
      } else {
        setError(data.message || 'Invalid OTP. Please try again.');
      }
    } catch {
      setError('Connection error. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  }, [otp, phone]);

  /* ── Authenticated report download handler ───────────────────────────── */
  const handleDownloadReport = useCallback(async (report: Report) => {
    setDownloadingId(report.id);
    try {
      const res = await fetch(report.downloadUrl, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (res.status === 401) {
        setToast('Your secure session expired. Please verify your mobile number again.');
        setStep(1);
        setOtp('');
        setReports([]);
        return;
      }
      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        setToast(errData?.error || 'Could not download report. Use WhatsApp PDF delivery for instant dispatch.');
        return;
      }
      const blob = await res.blob();
      const disposition = res.headers.get('content-disposition') || '';
      const nameMatch = disposition.match(/filename="([^"]+)"/i);
      const ext = (res.headers.get('content-type') || '').includes('pdf') ? 'pdf' : 'html';
      const filename = nameMatch?.[1] || `Henotic-Report-${report.id}.${ext}`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      if (!report.hasFile) {
        setToast('Official Report Delivery Slip downloaded. Tap WhatsApp PDF for the signed lab PDF.');
      }
    } catch {
      setToast('Network error while downloading report. Please tap WhatsApp PDF for instant dispatch.');
    } finally {
      setDownloadingId(null);
    }
  }, []);

  /* ── Format date ─────────────────────────────────────────────────────── */
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const { locale, t } = useLocale();
  return (
    <div className="min-h-screen mt-[80px]">

      {/* ── Toast notification ──────────────────────────────────────────── */}
      {toast && <Toast message={toast} onClose={() => setToast('')} />}

      {/* ══════════════════════════════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-20 pb-12 text-center px-4 md:px-8 overflow-hidden">
        {/* Decorative glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#4568dc]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-20 right-0 w-[300px] h-[300px] bg-[#b06ab3]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Badge & Language Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-blue-100/80 backdrop-blur text-[#4568dc] font-extrabold text-xs tracking-widest uppercase shadow-sm border border-blue-200/50">
              <Lock size={14} /> {locale === 'en' ? 'Secure Patient Portal' : t('reportsPortalTitle')}
            </span>
            <LocaleSwitcher variant="light" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6">
            Access Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4568dc] to-[#b06ab3]">
              Reports
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            {locale === 'en'
              ? 'View and download your diagnostic reports securely. Your medical data is protected with end-to-end encryption.'
              : t('reportsPortalSubtitle')}
          </p>
          {locale !== 'en' && (
            <p className="mt-3 text-xs font-bold text-[#4568dc]">
              {t('reportsQuickAssist')}
            </p>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          MAIN CARD
          ══════════════════════════════════════════════════════════════════ */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 pb-24">

        {/* Step Indicator */}
        <div className="mb-10">
          <StepIndicator current={step} />
        </div>

        {/* Card container */}
        <div className="relative rounded-[2.5rem] bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_30px_60px_-15px_rgba(69,104,220,0.15)] overflow-hidden">
          {/* Top gradient bar */}
          <div className="h-1.5 bg-gradient-to-r from-[#4568dc] via-[#b06ab3] to-[#4568dc]" />

          <div className="p-8 sm:p-12">

            {/* ── STEP 1: Phone Number / Instant Report Desk Request ──── */}
            {step === 1 && !instantRequestReady && (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div className="text-center mb-2">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4568dc] to-[#b06ab3] shadow-lg shadow-purple-300/30 mb-5">
                    <Phone className="text-white" size={28} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                    {HAS_BACKEND ? 'Enter Your Phone Number' : 'Instant Digital Report Request'}
                  </h2>
                  <p className="text-sm font-medium text-slate-500">
                    {HAS_BACKEND
                      ? "We'll send a verification code to your registered mobile number."
                      : 'Receive your signed NABL/MD diagnostic PDF directly via our 24/7 WhatsApp Report Desk within 5–10 minutes.'}
                  </p>
                </div>

                {!HAS_BACKEND && (
                  <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200 px-5 py-3.5 text-xs font-semibold text-emerald-900 flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>
                      <strong>24/7 Active Report Desk:</strong> Enter your registered mobile below for instant WhatsApp PDF delivery or call <a href="tel:08879327184" className="underline font-extrabold">{REPORT_DESK_HELPLINE}</a>.
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-stretch rounded-2xl bg-white/90 backdrop-blur-xl border-2 border-slate-200 shadow-sm focus-within:border-[#4568dc] focus-within:ring-4 focus-within:ring-[#4568dc]/15 transition-all overflow-hidden">
                    <div className="flex items-center gap-1.5 px-4 bg-slate-50 border-r border-slate-200 shrink-0">
                      <span className="text-lg">🇮🇳</span>
                      <span className="text-sm font-extrabold text-slate-700">+91</span>
                    </div>
                    <input
                      id="report-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                        setError('');
                      }}
                      placeholder="Enter 10-digit registered mobile"
                      className="flex-1 py-4 px-4 text-lg font-bold text-slate-900 placeholder-slate-400 outline-none bg-transparent"
                      maxLength={10}
                      inputMode="numeric"
                      autoFocus
                      aria-label="Phone number"
                    />
                  </div>

                  {!HAS_BACKEND && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        id="report-lab-id"
                        type="text"
                        value={labIdInput}
                        onChange={(e) => setLabIdInput(e.target.value)}
                        placeholder="Lab / Booking ID (Optional)"
                        className="w-full rounded-xl bg-white/90 border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 placeholder-slate-400 outline-none focus:border-[#4568dc] focus:ring-2 focus:ring-[#4568dc]/15"
                        aria-label="Lab or Booking ID"
                      />
                      <input
                        id="report-test-name"
                        type="text"
                        value={testNameInput}
                        onChange={(e) => setTestNameInput(e.target.value)}
                        placeholder="Test / Scan Name (Optional)"
                        className="w-full rounded-xl bg-white/90 border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 placeholder-slate-400 outline-none focus:border-[#4568dc] focus:ring-2 focus:ring-[#4568dc]/15"
                        aria-label="Test or Scan Name"
                      />
                    </div>
                  )}
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-600 text-sm font-bold">
                    <AlertCircle size={16} /> {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#4568dc] to-[#b06ab3] px-8 py-5 text-lg font-black text-white shadow-[0_15px_35px_-5px_rgba(69,104,220,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-5px_rgba(69,104,220,0.5)] disabled:opacity-60 disabled:cursor-not-allowed border border-white/10 cursor-pointer"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {loading && HAS_BACKEND ? (
                      <>
                        <Loader2 size={22} className="animate-spin" /> Sending OTP…
                      </>
                    ) : (
                      <>
                        {HAS_BACKEND ? 'Send OTP' : 'Continue to Instant PDF Delivery'} <ArrowRight size={20} />
                      </>
                    )}
                  </span>
                </button>

                {HAS_BACKEND && (
                  <div className="text-center">
                    <a
                      href={buildClientReportDeskWhatsAppUrl({ phone })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 hover:text-emerald-800 hover:underline"
                    >
                      <MessageCircle size={14} />
                      Need PDF faster? Request directly on WhatsApp
                    </a>
                  </div>
                )}
              </form>
            )}

            {/* ── Instant Report Desk Handoff Card (when OTP SMS unset) ─ */}
            {step === 1 && instantRequestReady && (
              <div className="space-y-6" data-testid="instant-report-handoff">
                <div className="text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-300/30 mb-4">
                    <CheckCircle2 className="text-white" size={30} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                    Your Report Request Is Ready
                  </h2>
                  <p className="text-sm font-medium text-slate-600 leading-relaxed">
                    Tap below to send your verified request for <strong className="text-slate-900">+91 {phone}</strong> to our 24/7 NABL Report Desk. Signed PDF reports are dispatched directly on WhatsApp within 5–10 minutes.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="font-bold uppercase tracking-wider text-slate-400">Mobile</p>
                    <p className="font-extrabold text-slate-900 font-mono mt-0.5">+91 {phone}</p>
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-wider text-slate-400">Lab / Booking ID</p>
                    <p className="font-extrabold text-slate-900 mt-0.5 break-all">{labIdInput.trim() || 'Will verify via mobile'}</p>
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-wider text-slate-400">Test / Scan</p>
                    <p className="font-extrabold text-slate-900 mt-0.5 break-words">{testNameInput.trim() || 'Latest report'}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappDeskUrl || buildClientReportDeskWhatsAppUrl({ phone, labId: labIdInput, testName: testNameInput })}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-report-desk-link"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 px-6 py-4 text-sm sm:text-base font-black text-white shadow-lg shadow-emerald-600/20 transition"
                  >
                    <MessageCircle size={18} />
                    Get PDF Report on WhatsApp
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href="tel:08879327184"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 hover:bg-slate-800 px-6 py-4 text-sm font-extrabold text-white transition"
                  >
                    <Phone size={16} />
                    Call {REPORT_DESK_HELPLINE}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setInstantRequestReady(false);
                    setError('');
                  }}
                  className="w-full text-sm font-bold text-slate-500 hover:text-[#4568dc] transition-colors cursor-pointer"
                >
                  ← Edit mobile number or booking details
                </button>
              </div>
            )}

            {/* ── STEP 2: OTP Verification ────────────────────────────── */}
            {step === 2 && (
              <form onSubmit={handleVerifyOTP} className="space-y-8">
                <div className="text-center mb-2">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4568dc] to-[#b06ab3] shadow-lg shadow-purple-300/30 mb-5">
                    <KeyRound className="text-white" size={28} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Enter Verification Code</h2>
                  <p className="text-sm font-medium text-slate-500">
                    We sent a 6-digit code to <strong className="text-slate-900">+91 {phone}</strong>
                  </p>
                </div>

                <OTPInput value={otp} onChange={(val) => { setOtp(val); setError(''); }} />



                {error && (
                  <div className="flex items-center gap-2 text-red-600 text-sm font-bold animate-pulse">
                    <AlertCircle size={16} /> {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || otp.length < 6}
                  className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#4568dc] to-[#b06ab3] px-8 py-5 text-lg font-black text-white shadow-[0_15px_35px_-5px_rgba(69,104,220,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-5px_rgba(69,104,220,0.5)] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 border border-white/10"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {loading ? (
                      <>
                        <Loader2 size={22} className="animate-spin" /> Verifying…
                      </>
                    ) : (
                      <>
                        Verify & View Reports <ArrowRight size={20} />
                      </>
                    )}
                  </span>
                </button>

                {/* Resend OTP + Back button */}
                <div className="flex flex-col items-center gap-2">
                  {HAS_BACKEND && (
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => void dispatchOtp(phone.replace(/\D/g, ''), true)}
                      className="text-sm font-extrabold text-[#4568dc] hover:underline disabled:opacity-50 cursor-pointer"
                    >
                      Resend OTP
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => { setStep(1); setOtp(''); setError(''); }}
                    className="w-full text-sm font-bold text-slate-500 hover:text-[#4568dc] transition-colors"
                  >
                    ← Change phone number
                  </button>
                </div>
              </form>
            )}

            {/* ── STEP 3: Reports List ────────────────────────────────── */}
            {step === 3 && (
              <div className="space-y-8">
                <div className="text-center mb-2">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-300/30 mb-5">
                    <FileText className="text-white" size={28} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Your Reports</h2>
                  <p className="text-sm font-medium text-slate-500">
                    Showing results for <strong className="text-slate-900">+91 {phone}</strong> &middot; {reports.length} reports found
                  </p>
                </div>

                {/* Reports list */}
                {reports.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center space-y-4">
                    <p className="text-sm font-semibold text-slate-700">
                      No online report entries were linked to <strong>+91 {phone}</strong> yet. If your sample was collected under a different family number or offline desk receipt, our 24/7 Report Desk can dispatch your signed PDF right away.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                      <a
                        href={whatsappDeskUrl || buildClientReportDeskWhatsAppUrl({ phone })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-xs font-extrabold text-white transition"
                      >
                        <MessageCircle size={15} />
                        Request PDF on WhatsApp
                      </a>
                      <a
                        href="tel:08879327184"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-3 text-xs font-extrabold text-white transition"
                      >
                        <Phone size={14} />
                        Call {REPORT_DESK_HELPLINE}
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reports.map((report) => (
                      <div
                        key={report.id}
                        className="group relative rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-100 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          {/* Left icon */}
                          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                            report.status === 'Ready'
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-amber-50 text-amber-600'
                          }`}>
                            {report.status === 'Ready' ? <FileText size={22} /> : <Clock size={22} />}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-extrabold text-slate-900 truncate">{report.testName}</h3>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                              <span className="text-xs font-bold text-slate-500">{formatDate(report.date)}</span>
                              <span className="h-3 w-px bg-slate-200" />
                              <span className="text-xs font-bold text-slate-400 font-mono">{report.id}</span>
                            </div>
                          </div>

                          {/* Right: Status + Action */}
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold ${
                              report.status === 'Ready'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                                : 'bg-amber-50 text-amber-700 border border-amber-200/60'
                            }`}>
                              {report.status === 'Ready' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                              {report.status}
                            </span>

                            {report.status === 'Ready' ? (
                              <>
                                {report.hasFile && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewReport(report)}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-3 py-2 text-xs font-extrabold text-white transition cursor-pointer"
                                    title="Preview report PDF"
                                  >
                                    <Eye size={14} />
                                    Preview
                                  </button>
                                )}
                                <button
                                  type="button"
                                  disabled={downloadingId === report.id}
                                  onClick={() => handleDownloadReport(report)}
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-br from-[#4568dc] to-[#b06ab3] px-3 py-2 text-xs font-extrabold text-white shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                                  title="Download report"
                                >
                                  {downloadingId === report.id ? (
                                    <Loader2 size={14} className="animate-spin" />
                                  ) : (
                                    <Download size={14} />
                                  )}
                                  Download
                                </button>
                                <a
                                  href={report.whatsappUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3 py-2 text-xs font-extrabold text-white transition"
                                >
                                  <MessageCircle size={13} />
                                  WhatsApp PDF
                                </a>
                              </>
                            ) : (
                              <a
                                href={report.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3 py-2 text-xs font-extrabold text-white transition"
                              >
                                <MessageCircle size={13} />
                                Check Status on WhatsApp
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {biomarkerTrends.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold text-slate-900">
                        Longitudinal Biomarker Trends
                      </h3>
                      <span className="text-[11px] font-bold text-slate-500">
                        Green band = reference range
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {biomarkerTrends.map((series) => (
                        <div
                          key={series.code}
                          className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs flex flex-col gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-black text-slate-900">{series.name}</p>
                              <p className="text-[11px] font-semibold text-slate-500">
                                {series.refLow !== undefined || series.refHigh !== undefined
                                  ? `Ref: ${series.refLow ?? '–'} – ${series.refHigh ?? '–'} ${series.unit}`
                                  : series.code}
                              </p>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                                series.latestFlag === 'high'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : series.latestFlag === 'low'
                                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {series.latestFlag}
                            </span>
                          </div>
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <span className="text-xl font-black text-slate-900">
                                {series.latestValue}
                              </span>{' '}
                              <span className="text-xs font-bold text-slate-500">{series.unit}</span>
                              {series.delta !== null && (
                                <span className="ml-2 inline-flex items-center gap-0.5 text-[11px] font-bold text-slate-600">
                                  {series.direction === 'up' ? (
                                    <TrendingUp size={12} />
                                  ) : series.direction === 'down' ? (
                                    <TrendingDown size={12} />
                                  ) : (
                                    <Minus size={12} />
                                  )}
                                  {series.delta > 0 ? `+${series.delta}` : series.delta}
                                </span>
                              )}
                            </div>
                            <BiomarkerSparkline series={series} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Back button */}
                <button
                  type="button"
                  onClick={() => { setStep(1); setPhone(''); setOtp(''); setReports([]); setBiomarkerTrends([]); setPreviewReport(null); setInstantRequestReady(false); setError(''); }}
                  className="w-full text-sm font-bold text-slate-500 hover:text-[#4568dc] transition-colors cursor-pointer"
                >
                  ← Check another number
                </button>
              </div>
            )}
          </div>

          {/* ── Security footer ──────────────────────────────────────── */}
          <div className="border-t border-slate-100 bg-slate-50/50 px-8 sm:px-12 py-5">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Shield size={14} className="text-emerald-500" />
                Your data is encrypted and secure
              </span>
              <span className="hidden sm:block h-3 w-px bg-slate-300" />
              <span className="flex items-center gap-1.5">
                <Lock size={14} className="text-[#4568dc]" />
                HIPAA Compliant
              </span>
              <span className="hidden sm:block h-3 w-px bg-slate-300" />
              <span className="flex items-center gap-1.5">
                <Shield size={14} className="text-purple-500" />
                256-bit SSL Encryption
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Inline PDF Preview Modal */}
      {previewReport && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`PDF preview for ${previewReport.testName}`}
        >
          <div className="w-full max-w-4xl h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-sm font-black text-slate-900 truncate">
                  {previewReport.testName}
                </h3>
                <p className="text-[11px] font-mono text-slate-500">{previewReport.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadReport(previewReport)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Download size={13} />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewReport(null)}
                  aria-label="Close report preview"
                  className="rounded-xl border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <iframe
              src={`${previewReport.downloadUrl}&inline=1`}
              title={`Diagnostic Report PDF Preview - ${previewReport.testName}`}
              className="flex-1 w-full bg-slate-100"
            />
          </div>
        </div>
      )}

      {/* Slide-up keyframe for toast */}
      <style jsx>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
}
