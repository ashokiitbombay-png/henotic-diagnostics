'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  FileCheck2,
  Loader2,
  Lock,
  Phone,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  DIRECT_PAYMENT_MODES,
  DIRECT_PAYMENT_MODE_LABELS,
  HENOTIC_PAYMENT_METHODS,
  PAYMENT_CONFIG,
  buildUpiAppDeepLinks,
  isRazorpayConfigured,
  type DirectPaymentMode,
} from '@/config/payment';
import { SERVICE_PRICING } from '@/config/pricing';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, handler: (response: { error?: { description?: string } }) => void) => void;
    };
  }
}

export interface OnlinePaymentGatewayProps {
  defaultAmount?: number;
  defaultServiceName?: string;
  defaultServiceSlug?: string;
  defaultPatientName?: string;
  defaultPatientPhone?: string;
  defaultPatientEmail?: string;
  defaultBookingRef?: string;
  compact?: boolean;
  onPaymentSuccess?: (receipt: PaymentReceipt) => void;
}

export interface PaymentReceipt {
  receiptId: string;
  orderId: string;
  paymentId: string;
  amount: number;
  paymentMode: string;
  recordedAt: string;
  serviceName: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  bookingRef?: string;
  whatsappConfirmUrl?: string;
  receiptDownloadUrl?: string;
  duplicate?: boolean;
}

type PaymentTab = 'upi' | 'bank' | 'razorpay';

const QUICK_TEST_SLUGS = [
  'hsg-test',
  'ssg-test',
  'guided-fnac',
  'mri-brain',
  'ct-scan',
  'full-body-check-up',
  'pet-ct',
  'anomaly-scan',
  '2d-echo',
  'fibroscan',
];

function formatInr(val: number): string {
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

export default function OnlinePaymentGateway({
  defaultAmount,
  defaultServiceName = '',
  defaultServiceSlug = '',
  defaultPatientName = '',
  defaultPatientPhone = '',
  defaultPatientEmail = '',
  defaultBookingRef = '',
  compact = false,
  onPaymentSuccess,
}: OnlinePaymentGatewayProps) {
  const razorpayReady = isRazorpayConfigured(PAYMENT_CONFIG.razorpayKeyId);

  const quickServices = useMemo(() => {
    const bySlug = new Map(SERVICE_PRICING.map((item) => [item.serviceSlug, item]));
    const curated = QUICK_TEST_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (item): item is (typeof SERVICE_PRICING)[number] => Boolean(item),
    );
    return curated.length > 0 ? curated : SERVICE_PRICING.slice(0, 8);
  }, []);

  const [activeTab, setActiveTab] = useState<PaymentTab>('upi');
  const [selectedSlug, setSelectedSlug] = useState<string>(defaultServiceSlug);
  const [serviceName, setServiceName] = useState<string>(defaultServiceName);
  const [amountInput, setAmountInput] = useState<string>(
    defaultAmount && Number.isFinite(defaultAmount) && defaultAmount > 0
      ? String(Math.round(defaultAmount))
      : '',
  );
  const [patientName, setPatientName] = useState<string>(defaultPatientName);
  const [patientPhone, setPatientPhone] = useState<string>(defaultPatientPhone);
  const [patientEmail, setPatientEmail] = useState<string>(defaultPatientEmail);
  const [bookingRef, setBookingRef] = useState<string>(defaultBookingRef);

  const [paymentMode, setPaymentMode] = useState<DirectPaymentMode>('gpay');
  const [utrReference, setUtrReference] = useState<string>('');
  const [payerDetail, setPayerDetail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rzpLoading, setRzpLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [receipt, setReceipt] = useState<PaymentReceipt | null>(null);

  const numericAmount = useMemo(() => {
    const cleaned = amountInput.replace(/[₹,\s]/g, '');
    const parsed = parseInt(cleaned, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [amountInput]);

  const upiLinks = useMemo(
    () =>
      buildUpiAppDeepLinks({
        amount: numericAmount > 0 ? numericAmount : undefined,
        note: [serviceName || 'Diagnostic Booking', bookingRef || 'Henotic']
          .filter(Boolean)
          .join(' - '),
        transactionRef: bookingRef || undefined,
      }),
    [numericAmount, serviceName, bookingRef],
  );

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedKey(key);
        setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleCopyAllBank = () => {
    const b = HENOTIC_PAYMENT_METHODS.bank;
    const formatted = [
      `Account Holder Name: ${b.accountHolderName}`,
      `Bank Name: ${b.bankName}`,
      `Branch: ${b.branchName}`,
      `Account Number: ${b.accountNumber}`,
      `NEFT IFSC Code: ${b.neftIfsc}`,
      `IMPS IFSC Code: ${b.impsIfsc}`,
    ].join('\n');
    void copyText('bank_all', formatted);
  };

  const handleSelectQuickService = (slug: string, name: string, price: number) => {
    setSelectedSlug(slug);
    setServiceName(name);
    setAmountInput(String(price));
    setErrorMessage('');
  };

  const handleTabChange = (tab: PaymentTab) => {
    setActiveTab(tab);
    setErrorMessage('');
    if (tab === 'bank' && paymentMode !== 'imps' && paymentMode !== 'neft') {
      setPaymentMode('imps');
    } else if (tab === 'upi' && (paymentMode === 'imps' || paymentMode === 'neft')) {
      setPaymentMode('gpay');
    }
  };

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (numericAmount < 100 || numericAmount > 500_000) {
      setErrorMessage('Please enter a valid payment amount between ₹100 and ₹5,00,000.');
      return;
    }
    if (serviceName.trim().length < 2) {
      setErrorMessage('Please enter or select the diagnostic test / package name.');
      return;
    }
    if (patientName.trim().length < 2) {
      setErrorMessage('Please enter the patient full name.');
      return;
    }
    const cleanPhone = normalizeIndianMobile(patientPhone);
    if (!cleanPhone) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    const cleanUtr = utrReference.trim().toUpperCase().replace(/\s+/g, '');
    if (!/^[A-Z0-9][A-Z0-9\-/]{5,39}$/.test(cleanUtr)) {
      setErrorMessage('Enter the 6–40 character UTR / Transaction Reference Number from your payment app.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/payment/confirm-direct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: numericAmount,
          serviceName: serviceName.trim(),
          serviceSlug: selectedSlug || undefined,
          patientName: patientName.trim(),
          patientPhone: cleanPhone,
          patientEmail: patientEmail.trim() || undefined,
          bookingRef: bookingRef.trim() || undefined,
          paymentMode,
          utrReference: cleanUtr,
          payerDetail: payerDetail.trim() || undefined,
          notes: notes.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Could not record payment confirmation. Please try again.');
        return;
      }

      const generatedReceipt: PaymentReceipt = {
        receiptId: data.receiptId,
        orderId: data.orderId,
        paymentId: data.paymentId,
        amount: data.amount,
        paymentMode: DIRECT_PAYMENT_MODE_LABELS[data.paymentMode as DirectPaymentMode] || data.paymentMode,
        recordedAt: data.recordedAt,
        serviceName: serviceName.trim(),
        patientName: patientName.trim(),
        patientPhone: cleanPhone,
        patientEmail: patientEmail.trim() || undefined,
        bookingRef: bookingRef.trim() || undefined,
        whatsappConfirmUrl: data.whatsappConfirmUrl,
        receiptDownloadUrl: data.receiptDownloadUrl,
        duplicate: Boolean(data.duplicate),
      };

      setReceipt(generatedReceipt);
      onPaymentSuccess?.(generatedReceipt);
    } catch {
      setErrorMessage('Network error while submitting payment details. Please retry or send receipt on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRazorpayPay = async () => {
    setErrorMessage('');
    if (numericAmount < 100 || numericAmount > 500_000) {
      setErrorMessage('Please enter a valid payment amount between ₹100 and ₹5,00,000.');
      return;
    }
    if (patientName.trim().length < 2) {
      setErrorMessage('Please enter the patient full name before proceeding.');
      return;
    }
    const cleanPhone = normalizeIndianMobile(patientPhone);
    if (!cleanPhone) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setRzpLoading(true);
    try {
      const loaded = await new Promise<boolean>((resolve) => {
        if (window.Razorpay) return resolve(true);
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
      if (!loaded) throw new Error('Unable to load Razorpay Checkout. Please use UPI or ICICI Bank Transfer.');

      const serviceSlug =
        selectedSlug || (serviceName || 'diagnostic-booking').toLowerCase().replace(/\s+/g, '-');
      const orderRes = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: numericAmount,
          serviceSlug,
          patientName: patientName.trim(),
          patientPhone: cleanPhone,
          ...(patientEmail.trim() ? { patientEmail: patientEmail.trim() } : {}),
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Could not initiate card checkout.');
      }

      const rzp = new window.Razorpay({
        key: PAYMENT_CONFIG.razorpayKeyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: PAYMENT_CONFIG.companyName,
        description: `${serviceName || 'Diagnostic Booking'} — ${PAYMENT_CONFIG.description}`,
        order_id: orderData.orderId,
        image: PAYMENT_CONFIG.companyLogo,
        prefill: {
          name: patientName.trim(),
          contact: cleanPhone,
          ...(patientEmail.trim() ? { email: patientEmail.trim() } : {}),
        },
        theme: PAYMENT_CONFIG.theme,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch('/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...response,
              amount: numericAmount,
              serviceSlug,
              patientName: patientName.trim(),
              patientPhone: cleanPhone,
              ...(patientEmail.trim() ? { patientEmail: patientEmail.trim() } : {}),
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.verified) {
            const generatedReceipt: PaymentReceipt = {
              receiptId: `PAY-${String(response.razorpay_payment_id).slice(-8).toUpperCase()}`,
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              amount: numericAmount,
              paymentMode: 'Razorpay (Card / NetBanking / UPI)',
              recordedAt: new Date().toISOString(),
              serviceName: serviceName.trim() || 'Diagnostic Booking',
              patientName: patientName.trim(),
              patientPhone: cleanPhone,
              patientEmail: patientEmail.trim() || undefined,
              bookingRef: bookingRef.trim() || undefined,
              receiptDownloadUrl: verifyData.receiptDownloadUrl,
            };
            setReceipt(generatedReceipt);
            onPaymentSuccess?.(generatedReceipt);
          } else {
            setErrorMessage('Payment verification failed. Please contact billing desk.');
          }
          setRzpLoading(false);
        },
        modal: {
          ondismiss: () => setRzpLoading(false),
        },
      });
      rzp.on('payment.failed', (resp) => {
        setErrorMessage(resp.error?.description || 'Payment failed. Please retry or use UPI.');
        setRzpLoading(false);
      });
      rzp.open();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to start Razorpay checkout.');
      setRzpLoading(false);
    }
  };

  if (receipt) {
    return (
      <div className="rounded-3xl bg-white border border-emerald-200 shadow-2xl shadow-emerald-500/10 overflow-hidden print:shadow-none print:border-slate-300">
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 px-6 sm:px-8 py-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-2xl bg-white/20 backdrop-blur-sm shrink-0">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-emerald-100">
                  {receipt.duplicate ? 'Already Recorded Receipt' : 'Payment Confirmation Recorded'}
                </p>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
                  Thank you, {receipt.patientName}!
                </h3>
                <p className="text-xs sm:text-sm text-emerald-50/90 mt-1">
                  Our accounts team verifies bank/UPI settlement within 5–15 minutes and issues your official GST invoice.
                </p>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">Amount</p>
              <p className="text-2xl font-black">{formatInr(receipt.amount)}</p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {[
              { label: 'Receipt ID', value: receipt.receiptId, mono: true },
              { label: 'UTR / Payment Ref', value: receipt.paymentId, mono: true },
              { label: 'Amount Paid', value: formatInr(receipt.amount), mono: false },
              { label: 'Payment Mode', value: receipt.paymentMode, mono: false },
              { label: 'Beneficiary', value: HENOTIC_PAYMENT_METHODS.merchantName, mono: false },
              { label: 'Test / Service', value: receipt.serviceName, mono: false },
              { label: 'Patient Name', value: receipt.patientName, mono: false },
              { label: 'Mobile Number', value: receipt.patientPhone, mono: true },
              {
                label: 'Submitted At',
                value: new Date(receipt.recordedAt).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }),
                mono: false,
              },
            ].map((row) => (
              <div key={row.label} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">{row.label}</p>
                <p className={`text-sm font-extrabold text-slate-900 mt-1 break-all ${row.mono ? 'font-mono' : ''}`}>
                  {row.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs font-medium text-amber-900 leading-relaxed">
            <strong>Final Step:</strong> Tap <strong>Send Receipt on WhatsApp</strong> below (attach your payment screenshot if convenient) for fastest priority slot confirmation &amp; GST invoice dispatch.
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 print:hidden">
            {receipt.whatsappConfirmUrl && (
              <a
                href={receipt.whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm shadow-lg shadow-emerald-600/20 transition"
              >
                <ExternalLink className="w-4 h-4" />
                Send Receipt on WhatsApp ({HENOTIC_PAYMENT_METHODS.helplineDisplay})
              </a>
            )}
            {receipt.receiptDownloadUrl && (
              <a
                href={receipt.receiptDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-sm shadow-lg transition"
              >
                Download PDF Receipt
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print / Save Receipt
            </button>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setUtrReference('');
                setPayerDetail('');
                setNotes('');
                setErrorMessage('');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition cursor-pointer"
            >
              Make Another Payment
            </button>
          </div>
        </div>
      </div>
    );
  }

  const bank = HENOTIC_PAYMENT_METHODS.bank;
  const upi = HENOTIC_PAYMENT_METHODS.upi;

  return (
    <div className={`w-full ${compact ? '' : 'space-y-6'}`}>
      {/* Trust Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5">
        {[
          { icon: Lock, label: '256-Bit SSL Encrypted', sub: 'Verified Merchant' },
          { icon: Sparkles, label: '0% Fee on UPI & IMPS', sub: 'GPay • PhonePe • Paytm' },
          { icon: FileCheck2, label: 'Official GST Invoice', sub: 'Mediclaim & 80D Eligible' },
          { icon: ShieldCheck, label: 'Henotic Healthcare', sub: 'ICICI Kharghar Verified' },
        ].map(({ icon: Icon, label, sub }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-2xl bg-white/95 border border-slate-200/80 px-3.5 py-2.5 shadow-sm"
          >
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700 shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-black text-slate-900 leading-tight truncate">{label}</p>
              <p className="text-[10px] font-semibold text-slate-500 truncate">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Gateway Shell */}
      <div className="relative p-[2px] rounded-[28px] bg-[linear-gradient(135deg,#ee72ae_0%,#b866d6_50%,#7379f0_100%)] shadow-[0_24px_60px_-18px_rgba(67,56,202,0.32)]">
        <div className="rounded-[26px] bg-white overflow-hidden">
          {/* Header Banner */}
          <div className="bg-[linear-gradient(135deg,#1e1b4b_0%,#3b1f6d_52%,#5b21b6_100%)] px-5 sm:px-8 py-5 sm:py-6 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-300">
                  Official Online Payment Gateway
                </p>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
                  Pay {HENOTIC_PAYMENT_METHODS.merchantName} Securely
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  Instant UPI (Google Pay, PhonePe, Paytm, Credit Card on UPI) &amp; ICICI Bank NEFT / IMPS.
                </p>
              </div>
              {numericAmount > 0 && (
                <div className="self-start sm:self-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2.5 text-left sm:text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">Payable Amount</p>
                  <p className="text-2xl font-black text-white leading-none mt-0.5">{formatInr(numericAmount)}</p>
                </div>
              )}
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-8">
            {/* Section A: Booking & Amount Setup */}
            <section aria-labelledby="pg-details-heading" className="space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 id="pg-details-heading" className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-black">1</span>
                  Test / Package Amount &amp; Patient Details
                </h3>
                <span className="text-[11px] font-bold text-slate-500">All amounts in INR (₹)</span>
              </div>

              {!compact && (
                <div className="flex flex-wrap gap-2">
                  {quickServices.map((svc) => {
                    const active = selectedSlug === svc.serviceSlug && numericAmount === svc.henoticPrice;
                    return (
                      <button
                        key={svc.serviceSlug}
                        type="button"
                        onClick={() => handleSelectQuickService(svc.serviceSlug, svc.serviceName, svc.henoticPrice)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          active
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50'
                        }`}
                      >
                        {svc.serviceName.replace(/\s*\([^)]*\)/g, '')} · {formatInr(svc.henoticPrice)}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2 lg:col-span-2">
                  <label htmlFor="pg-service" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Diagnostic Test / Package Name *
                  </label>
                  <input
                    id="pg-service"
                    type="text"
                    value={serviceName}
                    onChange={(e) => {
                      setServiceName(e.target.value);
                      setSelectedSlug('');
                    }}
                    placeholder="e.g. HSG Test, SSG Test, MRI Brain, Full Body Checkup"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="pg-amount" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Amount (₹ INR) *
                  </label>
                  <input
                    id="pg-amount"
                    type="number"
                    min={100}
                    max={500000}
                    step={1}
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    placeholder="e.g. 5500"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="pg-name" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    id="pg-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Full name for invoice"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="pg-phone" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Mobile Number (10 digits) *
                  </label>
                  <input
                    id="pg-phone"
                    type="tel"
                    inputMode="numeric"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="e.g. 8879327184"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="pg-email" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Email (Optional, for Invoice)
                  </label>
                  <input
                    id="pg-email"
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                  />
                </div>
              </div>
              <div className="max-w-xs">
                <label htmlFor="pg-ref" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                  Booking Reference (Optional)
                </label>
                <input
                  id="pg-ref"
                  type="text"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="e.g. HN-AB1234"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                />
              </div>
            </section>

            {/* Section B: 3 Payment Mode Tabs */}
            <section aria-labelledby="pg-modes-heading" className="space-y-4">
              <h3 id="pg-modes-heading" className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-black">2</span>
                Choose Your Payment Mode
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="tablist" aria-label="Payment modes">
                {[
                  { id: 'upi' as const, label: 'Scan QR & UPI Apps', sub: 'GPay • PhonePe • Paytm • 0% Fee', icon: QrCode },
                  { id: 'bank' as const, label: 'ICICI Bank Transfer', sub: 'NEFT / IMPS (24×7)', icon: Building2 },
                  { id: 'razorpay' as const, label: 'Cards / NetBanking', sub: razorpayReady ? 'Razorpay Live' : 'Credit Card on UPI Live', icon: CreditCard },
                ].map(({ id, label, sub, icon: Icon }) => {
                  const selected = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleTabChange(id)}
                      className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50/80 shadow-md shadow-indigo-500/10'
                          : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 hover:bg-white'
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl shrink-0 ${selected ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-xs sm:text-sm font-black truncate ${selected ? 'text-indigo-950' : 'text-slate-800'}`}>
                          {label}
                        </p>
                        <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 truncate">{sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: SCAN QR & UPI */}
              {activeTab === 'upi' && (
                <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-5 sm:p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Official Paytm / UPI QR */}
                    <div className="lg:col-span-5 flex flex-col items-center">
                      <div className="w-full max-w-[290px] rounded-3xl bg-white border-2 border-sky-200 shadow-xl shadow-sky-500/10 p-3 overflow-hidden">
                        <Image
                          src={upi.paytmQrImagePath}
                          alt="Henotic Healthcare Official Paytm and UPI Merchant QR Code accepting GPay, PhonePe, Paytm, BHIM and Credit Card on UPI"
                          width={540}
                          height={920}
                          unoptimized
                          className="w-full h-auto rounded-2xl object-contain"
                          priority={!compact}
                        />
                      </div>
                      <p className="text-[11px] font-bold text-slate-600 text-center mt-3 max-w-[280px]">
                        Official Merchant QR for <strong className="text-slate-900">{upi.payeeName}</strong> ({upi.qrMerchantPhoneDisplay}). Scan using GPay, PhonePe, Paytm, BHIM, or Credit Card on UPI.
                      </p>
                    </div>

                    {/* Copyable Credentials + 1-Tap Deep Links */}
                    <div className="lg:col-span-7 space-y-4">
                      {/* Company UPI ID Card */}
                      <div className="rounded-2xl bg-white border border-indigo-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase tracking-wider text-indigo-600">
                            Company UPI ID ({upi.payeeName})
                          </p>
                          <p className="text-base sm:text-lg font-mono font-black text-slate-950 break-all mt-0.5">
                            {upi.vpa}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void copyText('upi_vpa', upi.vpa)}
                          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black transition cursor-pointer"
                        >
                          {copiedKey === 'upi_vpa' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copiedKey === 'upi_vpa' ? 'Copied!' : 'Copy UPI ID'}
                        </button>
                      </div>

                      {/* GPay / PhonePe / Paytm Mobile Card */}
                      <div className="rounded-2xl bg-white border border-emerald-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
                            Company GPay / PhonePe / Paytm Mobile Number
                          </p>
                          <p className="text-base sm:text-lg font-mono font-black text-slate-950 mt-0.5">
                            {upi.mobileNumber}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-500">
                            Payee Name: <strong className="text-slate-800">{upi.payeeName}</strong>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void copyText('upi_mobile', upi.mobileNumber)}
                          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black transition cursor-pointer"
                        >
                          {copiedKey === 'upi_mobile' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copiedKey === 'upi_mobile' ? 'Copied!' : 'Copy Mobile'}
                        </button>
                      </div>

                      {/* 1-Tap UPI App Deep Links */}
                      <div className="space-y-2.5 pt-1">
                        <p className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <Smartphone className="w-4 h-4 text-indigo-600" />
                          1-Tap Direct Pay on Mobile {numericAmount > 0 ? `(${formatInr(numericAmount)} pre-filled)` : '(Opens UPI App)'}
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                          <a
                            href={upiLinks.gpay}
                            onClick={() => setPaymentMode('gpay')}
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-black shadow-sm transition"
                          >
                            Pay with GPay
                          </a>
                          <a
                            href={upiLinks.phonepe}
                            onClick={() => setPaymentMode('phonepe')}
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#5f259f] hover:bg-[#4b1d7d] text-white text-xs sm:text-sm font-black shadow-sm transition"
                          >
                            Pay with PhonePe
                          </a>
                          <a
                            href={upiLinks.paytm}
                            onClick={() => setPaymentMode('paytm')}
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00688b] hover:bg-[#005270] text-white text-xs sm:text-sm font-black shadow-sm transition"
                          >
                            Pay with Paytm
                          </a>
                          <a
                            href={upiLinks.generic}
                            onClick={() => setPaymentMode('upi_qr')}
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-black shadow-sm transition"
                          >
                            Any UPI App
                          </a>
                        </div>
                        <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                          After completing payment on GPay, PhonePe, Paytm, or QR scan, enter your <strong>12-digit UTR / UPI Ref No.</strong> in Step 3 below to generate your official receipt immediately.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ICICI BANK NEFT / IMPS */}
              {activeTab === 'bank' && (
                <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/50 via-white to-orange-50/40 p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-amber-700">
                        Direct Corporate Bank Transfer (NEFT / IMPS / RTGS)
                      </p>
                      <h4 className="text-lg font-black text-slate-950 mt-0.5">
                        {bank.bankName} — {bank.branchName}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAllBank}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black transition cursor-pointer"
                    >
                      {copiedKey === 'bank_all' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      {copiedKey === 'bank_all' ? 'All Bank Details Copied!' : 'Copy All Bank Details'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {[
                      { key: 'holder', label: 'Account Holder Name', value: bank.accountHolderName, mono: false },
                      { key: 'bank_name', label: 'Bank Name', value: bank.bankName, mono: false },
                      { key: 'branch', label: 'Branch Name', value: bank.branchName, mono: false },
                      { key: 'acct', label: 'Account Number', value: bank.accountNumber, mono: true },
                      { key: 'neft', label: 'NEFT IFSC Code', value: bank.neftIfsc, mono: true },
                      { key: 'imps', label: 'IMPS IFSC Code', value: bank.impsIfsc, mono: true },
                    ].map((item) => (
                      <div key={item.key} className="rounded-2xl bg-white border border-amber-200/80 p-3.5 flex items-center justify-between gap-2 shadow-sm">
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">{item.label}</p>
                          <p className={`text-sm sm:text-base font-black text-slate-950 break-all mt-0.5 ${item.mono ? 'font-mono' : ''}`}>
                            {item.value}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void copyText(item.key, item.value)}
                          aria-label={`Copy ${item.label}`}
                          className="shrink-0 p-2 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 transition cursor-pointer"
                        >
                          {copiedKey === item.key ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs font-medium text-slate-600 leading-relaxed">
                    <strong>Tip:</strong> Use <strong>IMPS</strong> for instant 24×7 settlement (recommended for same-day MRI/CT/PET-CT/Ultrasound slots) or <strong>NEFT</strong> for corporate/hospital reimbursements. Enter your Bank Reference / RRN in Step 3 below after transfer.
                  </p>
                </div>
              )}

              {/* TAB 3: RAZORPAY CARDS / NETBANKING */}
              {activeTab === 'razorpay' && (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4">
                  {razorpayReady ? (
                    <div className="space-y-4">
                      <p className="text-sm font-semibold text-slate-700">
                        Pay instantaneously using Visa, Mastercard, RuPay Debit/Credit Cards, NetBanking, or Wallets via Razorpay.
                      </p>
                      <button
                        type="button"
                        disabled={rzpLoading}
                        onClick={() => void handleRazorpayPay()}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-black text-sm shadow-lg transition cursor-pointer"
                      >
                        {rzpLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
                        {numericAmount > 0 ? `Pay ${formatInr(numericAmount)} via Razorpay` : 'Proceed to Razorpay Checkout'}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-white border border-indigo-200 p-4">
                        <h4 className="text-sm sm:text-base font-black text-slate-950">
                          Paying by Credit Card? Use &ldquo;Credit Card on UPI&rdquo; Now (Instant!)
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          Direct RuPay Credit Card on UPI is <strong>live right now</strong> on our official Paytm Merchant QR (<strong className="font-mono">{upi.vpa}</strong>) with zero delay. Traditional card/NetBanking gateway checkout activates automatically as soon as live Razorpay keys are enabled.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleTabChange('upi')}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm transition cursor-pointer"
                        >
                          <QrCode className="w-4 h-4" />
                          Switch to QR &amp; UPI (0% Fee)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabChange('bank')}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm transition cursor-pointer"
                        >
                          <Building2 className="w-4 h-4" />
                          ICICI Bank IMPS / NEFT
                        </button>
                        <a
                          href={HENOTIC_PAYMENT_METHODS.helplineTel}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-xs sm:text-sm hover:bg-slate-100 transition"
                        >
                          <Phone className="w-4 h-4" />
                          Call Billing Desk: {HENOTIC_PAYMENT_METHODS.helplineDisplay}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Section C: Payment Confirmation & Receipt Submission */}
            <form onSubmit={(e) => void handleDirectSubmit(e)} className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-white text-xs font-black">3</span>
                  Already Paid? Enter UTR / Ref No. to Generate Receipt
                </h3>
                <span className="text-[11px] font-bold text-emerald-700">Instant Digital Confirmation</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {DIRECT_PAYMENT_MODES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                      paymentMode === mode
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {DIRECT_PAYMENT_MODE_LABELS[mode]}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div>
                  <label htmlFor="pg-utr" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    UTR / UPI Ref / Bank RRN *
                  </label>
                  <input
                    id="pg-utr"
                    type="text"
                    required
                    value={utrReference}
                    onChange={(e) => setUtrReference(e.target.value)}
                    placeholder="e.g. 436312345678"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white uppercase"
                  />
                </div>
                <div>
                  <label htmlFor="pg-payer" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Your UPI ID / Bank Name (Optional)
                  </label>
                  <input
                    id="pg-payer"
                    type="text"
                    value={payerDetail}
                    onChange={(e) => setPayerDetail(e.target.value)}
                    placeholder="e.g. name@okaxis or HDFC"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="pg-notes" className="block text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1">
                    Notes / Preferred Branch (Optional)
                  </label>
                  <input
                    id="pg-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Kharghar morning slot"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              {errorMessage && (
                <div role="alert" className="flex items-start gap-2.5 rounded-2xl bg-rose-50 border border-rose-200 p-3.5 text-xs sm:text-sm font-bold text-rose-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800 disabled:opacity-60 text-white font-black text-sm shadow-lg shadow-emerald-600/20 transition cursor-pointer"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  {isSubmitting ? 'Recording Receipt...' : 'Confirm Payment & Generate Receipt'}
                </button>
                <a
                  href={`https://api.whatsapp.com/send?phone=${HENOTIC_PAYMENT_METHODS.whatsappReceiptPhone}&text=${encodeURIComponent(`Hi Henotic Diagnostics, I have paid ${numericAmount > 0 ? formatInr(numericAmount) : ''} for ${serviceName || 'diagnostic booking'} via ${DIRECT_PAYMENT_MODE_LABELS[paymentMode]}. Patient: ${patientName || ''} (${patientPhone || ''}). UTR: ${utrReference || ''}. Please share confirmation & receipt.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-black text-xs sm:text-sm transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  Share Screenshot on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
