'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  X,
} from 'lucide-react';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

export interface SpecialtyServiceInteractiveBarProps {
  serviceSlug: string;
  serviceName: string;
  categoryLabel: string;
  henoticPrice?: number;
  marketPrice?: number;
  savingsPct?: number;
  reportTat: string;
  preparationSteps: string[];
}

const TIME_SLOTS = ['07:30 AM', '09:00 AM', '11:00 AM', '02:00 PM', '04:30 PM', '07:00 PM'];

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function SpecialtyServiceInteractiveBar({
  serviceSlug,
  serviceName,
  categoryLabel,
  henoticPrice,
  marketPrice,
  savingsPct,
  reportTat,
  preparationSteps,
}: SpecialtyServiceInteractiveBarProps) {
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [locationText, setLocationText] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('09:00 AM');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (patientName.trim().length < 2) {
      setSubmitError('Please enter patient name (minimum 2 characters).');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setSubmitError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: patientName.trim(),
        phone: digits,
        service: serviceName,
        serviceSlug,
        location: locationText.trim() || undefined,
        date: preferredDate || undefined,
        time: preferredSlot || undefined,
        bookingChannel: 'direct_modal',
        sourcePagePath:
          typeof window !== 'undefined' ? window.location.pathname : `/services/${serviceSlug}`,
        consentAcceptedAt: new Date().toISOString(),
        website: '',
      };

      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || 'Could not submit booking. Please check your details.');
        setSubmitting(false);
        return;
      }

      const waMsg = buildWhatsAppBookingMessage({
        title: `NEW ${categoryLabel.toUpperCase()} BOOKING REQUEST`,
        serviceDetails: [
          { icon: '🏥', label: 'Enquiry Page', value: categoryLabel },
          { icon: '🧪', label: 'Test / Service', value: serviceName },
          {
            icon: '💰',
            label: 'Indicative Tariff',
            value: formatWhatsAppPrice(henoticPrice, marketPrice),
          },
          { icon: '⏱', label: 'Report TAT', value: reportTat },
          { icon: '📅', label: 'Preferred Date', value: preferredDate || 'Earliest Available' },
          { icon: '⏰', label: 'Preferred Slot', value: preferredSlot },
        ],
        patientDetails: [
          { icon: '👤', label: 'Patient Name', value: patientName.trim() },
          { icon: '📞', label: 'Phone Number', value: digits },
          { icon: '📍', label: 'Area / Hub', value: locationText.trim() || 'Nearest Verified Hub' },
        ],
        portalName: 'Specialty Service Portal',
      });

      const waUrl = buildWhatsAppSendUrl(waMsg);
      setSubmittedWaUrl(waUrl);
      if (typeof window !== 'undefined') {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      setSubmitError('Network error while submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Transparent Tariff + Instant Action Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
        <div className="space-y-1">
          <p className="text-[11px] font-black uppercase tracking-widest text-amber-300">
            Transparent Verified Tariff · {reportTat}
          </p>
          <div className="flex flex-wrap items-baseline gap-2.5">
            {typeof henoticPrice === 'number' && henoticPrice > 0 ? (
              <>
                <span className="text-2xl sm:text-3xl font-black text-white">
                  {formatInr(henoticPrice)}
                </span>
                {typeof marketPrice === 'number' && marketPrice > henoticPrice && (
                  <span className="text-sm font-semibold text-slate-400 line-through">
                    {formatInr(marketPrice)}
                  </span>
                )}
                {typeof savingsPct === 'number' && savingsPct > 0 && (
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-xs font-black text-emerald-200">
                    Save {savingsPct}%
                  </span>
                )}
              </>
            ) : (
              <span className="text-lg font-black text-white">Instant Quote on WhatsApp</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSubmitError(null);
              setSubmittedWaUrl(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs sm:text-sm font-black text-slate-950 hover:bg-emerald-400 transition"
          >
            <CalendarCheck size={15} aria-hidden="true" /> Book This Test
          </button>
          <Link
            prefetch={false}
            href="/pay-online"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/25 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition"
          >
            <CreditCard size={15} aria-hidden="true" /> Pay Online
          </Link>
        </div>
      </div>

      {/* Tickable Interactive Preparation Checklist */}
      {preparationSteps.length > 0 && (
        <div className="rounded-2xl border border-blue-200/70 bg-blue-50/40 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-blue-900">
              <ClipboardCheck size={14} aria-hidden="true" /> Interactive Readiness Checklist
            </span>
            <span className="text-[11px] font-black text-blue-800">
              {checkedSteps.length}/{preparationSteps.length} Complete
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {preparationSteps.map((step, idx) => {
              const isChecked = checkedSteps.includes(idx);
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={isChecked}
                  className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left text-xs transition ${
                    isChecked
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                      : 'border-white bg-white text-slate-700 hover:border-blue-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      isChecked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isChecked && <Check size={11} aria-hidden="true" />}
                  </span>
                  <span className="leading-snug">{step}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Unified WhatsApp Booking Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Book ${serviceName}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="bg-slate-950 px-6 py-4 text-white flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                  Instant WhatsApp Confirmation
                </p>
                <h3 className="text-base font-black mt-0.5">{serviceName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close booking modal"
                className="rounded-full bg-white/10 p-1.5 hover:bg-white/20 transition"
              >
                <X size={16} />
              </button>
            </div>

            {submittedWaUrl ? (
              <div className="p-6 text-center space-y-4">
                <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
                <p className="text-sm font-semibold text-slate-700">
                  Request logged successfully! Confirm your slot on WhatsApp or pay online.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-2.5">
                  <a
                    href={submittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-black text-white hover:bg-emerald-700 transition"
                  >
                    Open WhatsApp
                  </a>
                  <Link
                    prefetch={false}
                    href="/pay-online"
                    className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 transition"
                  >
                    Pay Online
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
                <input
                  type="text"
                  aria-label="Patient Full Name"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Patient Full Name *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="tel"
                  aria-label="10-Digit Mobile Number"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-Digit Mobile Number *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="text"
                  aria-label="Preferred Area or PIN"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="Preferred Area / PIN (e.g. Kharghar 410210)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="date"
                  aria-label="Preferred Appointment Date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                <div className="grid grid-cols-3 gap-1.5">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setPreferredSlot(slot)}
                      className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                        preferredSlot === slot
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                {submitError && (
                  <p className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-800">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-slate-950 py-2.5 text-sm font-black text-white hover:bg-blue-700 disabled:opacity-60 transition"
                >
                  {submitting ? 'Submitting...' : 'Confirm & Open WhatsApp'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
