'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, ShieldCheck, X } from 'lucide-react';
import { buildPayOnlineUrl, parseLeadingInrAmount } from '@/config/payment';
import {
  ULTRASOUND_PHONE_DISPLAY,
  ULTRASOUND_PHONE_HREF,
  ULTRASOUND_TIME_SLOT_GROUPS,
  ULTRASOUND_WHATSAPP_NUMBER,
} from '@/config/ultrasound-scan';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

interface UltrasoundBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService: string;
  preselectedPrice?: string;
  defaultLocation?: string;
  defaultPincode?: string;
  serviceSlug: string;
}

export default function UltrasoundBookingModal({
  isOpen,
  onClose,
  preselectedService,
  preselectedPrice,
  defaultLocation = '',
  defaultPincode = '',
  serviceSlug,
}: UltrasoundBookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState(defaultLocation || 'Kharghar, Navi Mumbai');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('09:30 AM');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const waMessage = buildWhatsAppBookingMessage({
    title: 'NEW ULTRASOUND & SONOGRAPHY BOOKING REQUEST',
    serviceDetails: [
      { icon: '🔎', label: 'Selected Scan', value: preselectedService },
      { icon: '💰', label: 'Indicative Tariff', value: preselectedPrice },
      { icon: '🏥', label: 'Appointment Mode', value: 'In-Center PCPNDT-Compliant USG Suite' },
    ],
    patientDetails: [
      { icon: '🆔', label: 'Booking Reference', value: submittedRef },
      { icon: '👤', label: 'Patient Name', value: name.trim() },
      { icon: '📞', label: 'Phone Number', value: phone.trim() },
      { icon: '📅', label: 'Preferred Date', value: date || 'Earliest available' },
      { icon: '⏰', label: 'Preferred Time', value: slot },
      {
        icon: '📍',
        label: 'Preferred Area',
        value: [location.trim(), defaultPincode ? `(${defaultPincode})` : ''].filter(Boolean).join(' '),
      },
    ],
    portalName: 'Ultrasound Portal',
  });
  const waUrl = buildWhatsAppSendUrl(waMessage, ULTRASOUND_WHATSAPP_NUMBER);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter patient full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: digits.slice(-10),
          service: preselectedService,
          serviceSlug,
          location: location.trim(),
          pincode: defaultPincode || undefined,
          date: date || undefined,
          time: slot,
          collectionType: 'Center Visit',
          channel: 'ultrasound_modal',
          pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
          consentAcceptedAt: new Date().toISOString(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json?.error || 'Could not submit right now. Please call 08879327184.');
      } else {
        setSubmittedRef(json?.appointmentId || json?.id || 'CONFIRMED');
      }
    } catch {
      setError('Network error. Please call 08879327184 or use WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book Ultrasound Appointment"
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-sky-100">
        <div className="bg-gradient-to-r from-slate-950 via-purple-950 to-indigo-950 p-5 sm:p-6 text-white flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-sky-300">
              In-Center PCPNDT-Compliant Appointment
            </p>
            <h3 className="text-lg sm:text-xl font-black mt-1 leading-snug">
              {preselectedService}
            </h3>
            {preselectedPrice && (
              <p className="text-xs text-purple-200 mt-1">
                Indicative Tariff: <strong className="text-emerald-300">{preselectedPrice}</strong> · MD Report in 20–45 min
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submittedRef ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-slate-900">Slot Request Received</h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Reference: <strong className="font-mono text-purple-800">{submittedRef}</strong>. Our
                radiology desk will call you shortly with preparation instructions and suite confirmation.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
                >
                  Confirm on WhatsApp
                </a>
                <Link
                  prefetch={false}
                  href={buildPayOnlineUrl({
                    amount: parseLeadingInrAmount(preselectedPrice),
                    service: preselectedService,
                    slug: serviceSlug,
                    name,
                    phone,
                    ref: submittedRef,
                  })}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition"
                >
                  Pay Online (UPI / Bank)
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    onClose();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                    Patient Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                    Mobile Number *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-purple-600" /> Preferred Area / Hub
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Kharghar, Vashi, Pune"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-purple-600" /> Preferred Date
                  </span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </label>
              </div>

              <div>
                <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1 mb-2">
                  <Clock className="w-3.5 h-3.5 text-purple-600" /> Preferred Slot
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ULTRASOUND_TIME_SLOT_GROUPS.flatMap((g) => g.slots.slice(0, 2)).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        slot === s
                          ? 'bg-purple-700 text-white border-purple-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2 text-xs font-semibold">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-700 via-violet-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 text-white text-sm font-black shadow-lg transition disabled:opacity-60"
              >
                {submitting ? 'Submitting Request...' : 'Request Same-Day Scan Slot'}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                <a
                  href={ULTRASOUND_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 font-extrabold text-purple-800 hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" /> Call {ULTRASOUND_PHONE_DISPLAY}
                </a>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Female Radiologist on Request
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
