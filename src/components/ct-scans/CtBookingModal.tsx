'use client';

import type { FormEvent } from 'react';
import Link from 'next/link';
import { buildPayOnlineUrl } from '@/config/payment';
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CT_APPOINTMENT_TIME_OPTIONS,
  CT_PHONE_DISPLAY,
  CT_PHONE_HREF,
  CT_SERVICE_AREAS,
  formatInr,
  type CtScanCatalogItem,
} from '@/config/ct-scans';

export interface CtBookingFormState {
  name: string;
  phone: string;
  scan: string;
  location: string;
  date: string;
  time: string;
  notes: string;
}

interface CtBookingModalProps {
  open: boolean;
  onClose: () => void;
  form: CtBookingFormState;
  setForm: React.Dispatch<React.SetStateAction<CtBookingFormState>>;
  formError: string;
  submitting: boolean;
  submitted: {
    waUrl: string;
    messageText: string;
    scan: string;
    price?: number;
    leadRecorded: boolean;
  } | null;
  copied: boolean;
  onCopy: () => void;
  onResetSubmitted: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  lookupOfficialScanItem: (raw: string) => CtScanCatalogItem | undefined;
  isContrastItem: (item: CtScanCatalogItem) => boolean;
  minBookingDate: string;
  tomorrowBookingDate: string;
}

export default function CtBookingModal({
  open,
  onClose,
  form,
  setForm,
  formError,
  submitting,
  submitted,
  copied,
  onCopy,
  onResetSubmitted,
  onSubmit,
  lookupOfficialScanItem,
  isContrastItem,
  minBookingDate,
  tomorrowBookingDate,
}: CtBookingModalProps) {
  if (!open) return null;

  const cleanPhoneDigits = form.phone.replace(/\D/g, '');
  const isPhoneValid = /^[6-9]\d{9}$/.test(cleanPhoneDigits) || /^\d{10,15}$/.test(cleanPhoneDigits);
  const matchedItem = lookupOfficialScanItem(form.scan);
  const contrastRequired = matchedItem ? isContrastItem(matchedItem) : false;
  const selectedSlot = CT_APPOINTMENT_TIME_OPTIONS.find((slot) => slot.value === form.time);
  const quickDates = [
    { label: 'Today', value: minBookingDate },
    { label: 'Tomorrow', value: tomorrowBookingDate },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#061428]/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ct-booking-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hc-fade-zoom relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] border border-[#D4AF6A]/45 bg-white shadow-2xl sm:rounded-[2rem]">
        {/* Obsidian-Gold Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] px-5 py-4 text-white sm:px-6 sm:py-5">
          <div className="authority-dark-grid pointer-events-none absolute inset-0 opacity-25" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent" />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>128-Slice MDCT Appointment Desk</span>
              </p>
              <h2
                id="ct-booking-title"
                className="mt-1 font-display text-lg font-extrabold leading-tight text-white sm:text-xl"
              >
                {submitted ? 'CT Enquiry Ready & Logged' : 'Request CT Scan Slot & Official Rate'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CT booking modal"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {!submitted && matchedItem && (
            <div className="relative mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-[#D4AF6A]/15 px-3 py-1 text-[11px] font-bold text-[#F5E1B8]">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                <span>
                  Rate Matched: ₹{formatInr(matchedItem.price)} (MRP ₹{formatInr(matchedItem.mrp)})
                </span>
              </span>
              {contrastRequired && (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-500/20 px-2.5 py-1 text-[10px] font-bold text-cyan-100">
                  CECT · Creatinine/eGFR Needed
                </span>
              )}
            </div>
          )}
        </div>

        {submitted ? (
          <div className="space-y-4 p-5 sm:p-6">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-950">
              <p className="flex items-center gap-2 font-extrabold">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  {submitted.leadRecorded
                    ? 'Your booking request is recorded with our CT desk!'
                    : 'Your CT enquiry summary is ready to send on WhatsApp.'}
                </span>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-emerald-900/80">
                Scan: <strong>{submitted.scan}</strong>
                {submitted.price !== undefined && ` · Official Rate: ₹${formatInr(submitted.price)}`}
              </p>
            </div>
            <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-3.5 font-sans text-xs leading-relaxed text-slate-700">
              {submitted.messageText}
            </pre>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a
                href={submitted.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="authority-emerald-sheen inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#047857] px-4 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Open WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-[#061428] hover:border-[#0F4C81]"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied!' : 'Copy Enquiry'}</span>
              </button>
            </div>
            <Link
              prefetch={false}
              href={buildPayOnlineUrl({
                amount: submitted.price,
                service: submitted.scan,
                name: form.name,
                phone: form.phone,
              })}
              className="inline-flex w-full min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition"
            >
              Pay Online Now (UPI / ICICI Bank)
            </Link>
            <button
              type="button"
              onClick={onResetSubmitted}
              className="w-full rounded-xl py-2 text-xs font-bold text-[#0F4C81] hover:underline"
            >
              Edit booking details
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4 p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Patient Name *
                </span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((old) => ({ ...old, name: e.target.value }))}
                  placeholder="Full name as on prescription"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/20"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Mobile Number *
                </span>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm((old) => ({ ...old, phone: e.target.value }))}
                  placeholder="10-digit Indian mobile"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 ${
                    form.phone && !isPhoneValid
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#0F4C81] focus:ring-[#0F4C81]/20'
                  }`}
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Prescribed CT Scan *
              </span>
              <input
                type="text"
                required
                list="ct-scan-suggestions"
                value={form.scan}
                onChange={(e) => setForm((old) => ({ ...old, scan: e.target.value }))}
                placeholder="e.g. CT Brain Plain (NCCT), HRCT Chest, CT KUB"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/20"
              />
            </label>

            {contrastRequired && (
              <div className="rounded-xl border border-cyan-200 bg-cyan-50/90 px-3.5 py-2.5 text-[11px] leading-relaxed text-cyan-950">
                <strong>Contrast / Vascular Protocol Reminder:</strong> Please fast 4–6 hours from
                solids and bring a recent <strong>Serum Creatinine / eGFR</strong> report.
              </div>
            )}

            <div>
              <label className="block space-y-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-[#0F4C81]" />
                  Preferred Area / Hub
                </span>
                <input
                  type="text"
                  list="ct-location-suggestions"
                  value={form.location}
                  onChange={(e) => setForm((old) => ({ ...old, location: e.target.value }))}
                  placeholder="Kharghar, Panvel, Vashi, Thane, Pune..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/20"
                />
              </label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {['Kharghar', 'Panvel', 'Vashi', 'Thane', 'Pune'].map((hub) => (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => setForm((old) => ({ ...old, location: hub }))}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      form.location === hub
                        ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F4C81]/40'
                    }`}
                  >
                    {hub}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block space-y-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    <CalendarDays className="h-3.5 w-3.5 text-[#0F4C81]" />
                    Preferred Date
                  </span>
                  <input
                    type="date"
                    min={minBookingDate}
                    value={form.date}
                    onChange={(e) => setForm((old) => ({ ...old, date: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/20"
                  />
                </label>
                <div className="mt-1.5 flex gap-1.5">
                  {quickDates.map((qd) => (
                    <button
                      key={qd.label}
                      type="button"
                      onClick={() => setForm((old) => ({ ...old, date: qd.value }))}
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition ${
                        form.date === qd.value
                          ? 'border-[#0F4C81] bg-[#F1F6FC] text-[#0F4C81]'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {qd.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Preferred Slot
                </span>
                <select
                  value={form.time}
                  onChange={(e) => setForm((old) => ({ ...old, time: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/20"
                >
                  <option value="">Any Available Slot</option>
                  {CT_APPOINTMENT_TIME_OPTIONS.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.short} ({slot.range})
                    </option>
                  ))}
                </select>
                {selectedSlot && (
                  <p className="text-[10px] font-semibold text-[#0F4C81]">Selected: {selectedSlot.range}</p>
                )}
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Creatinine / Allergy / Pregnancy / Metformin Notes (Optional)
              </span>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm((old) => ({ ...old, notes: e.target.value }))}
                placeholder="e.g. Creatinine 0.9 mg/dL, no contrast allergy, taking Metformin..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/20"
              />
            </label>

            {formError && (
              <p className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{formError}</span>
              </p>
            )}

            <p className="rounded-xl border border-slate-200/80 border-l-[3px] border-l-[#B88A44] bg-[#F8FAFD] px-3 py-2.5 text-[11px] leading-relaxed text-slate-600">
              Submitting records your request securely with our CT desk and prepares a direct
              WhatsApp confirmation message. Contrast studies are confirmed after eGFR review.
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <a
                href={CT_PHONE_HREF}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-[#061428] tabular-nums transition hover:border-[#0F4C81] hover:text-[#0F4C81] sm:col-span-5 sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0F4C81]" />
                <span>Call {CT_PHONE_DISPLAY}</span>
              </a>
              <button
                type="submit"
                disabled={submitting}
                className="authority-emerald-sheen inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#047857] px-5 py-3 text-sm font-bold text-white transition hover:from-[#065F46] hover:to-[#047857] disabled:opacity-60 sm:col-span-7"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{submitting ? 'Submitting...' : 'Confirm & WhatsApp'}</span>
              </button>
            </div>
          </form>
        )}
        <datalist id="ct-location-suggestions">
          {CT_SERVICE_AREAS.map((area) => (
            <option key={area} value={area} />
          ))}
        </datalist>
      </div>
    </div>
  );
}
