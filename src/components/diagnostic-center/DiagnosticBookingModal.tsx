'use client';

import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Home, Building2, Phone, X } from 'lucide-react';
import {
  ALL_DIAGNOSTIC_SERVICES,
  DIAGNOSTIC_BOOKING_TIME_SLOT_GROUPS,
  DIAGNOSTIC_PHONE_DISPLAY,
  DIAGNOSTIC_PHONE_HREF,
} from '@/config/diagnostic-center';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

interface DiagnosticBookingModalProps {
  open: boolean;
  initialServiceName: string;
  initialVisitMode?: 'home' | 'walkin';
  initialCity?: string;
  initialPincode?: string;
  onClose: () => void;
}

function buildQuickDates() {
  const now = new Date();
  const toIso = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const wd = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const df = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' });
  return [0, 1, 2, 3].map((offset) => {
    const d = new Date(now);
    d.setDate(now.getDate() + offset);
    return {
      iso: toIso(d),
      dayLabel: offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : wd.format(d),
      dateLabel: df.format(d),
    };
  });
}

export function DiagnosticBookingModal({
  open,
  initialServiceName,
  initialVisitMode = 'home',
  initialCity = 'Navi Mumbai',
  initialPincode = '',
  onClose,
}: DiagnosticBookingModalProps) {
  const [quickDates] = useState(() => buildQuickDates());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceName, setServiceName] = useState(initialServiceName || 'Diagnostic Center');
  const [visitMode, setVisitMode] = useState<'home' | 'walkin'>(initialVisitMode);
  const [date, setDate] = useState(quickDates[0].iso);
  const [groupIdx, setGroupIdx] = useState(0);
  const [preferredSlot, setPreferredSlot] = useState(
    DIAGNOSTIC_BOOKING_TIME_SLOT_GROUPS[0].slots[1],
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  if (!open) return null;

  const selectedService = ALL_DIAGNOSTIC_SERVICES.find((s) => s.name === serviceName);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || 'Diagnostic Patient',
          phone: digits,
          service: serviceName,
          city: initialCity,
          location: initialCity,
          pincode: initialPincode || undefined,
          date: date || undefined,
          time: preferredSlot,
          collectionType: visitMode === 'home' ? 'Home Sample Collection' : 'Center Visit',
          notes: notes.trim() || undefined,
          pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
          channel: 'diagnostic_silo_modal',
          consentAcceptedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Fall through to WhatsApp confirmation handoff
    } finally {
      setSubmitting(false);
    }

    const waText = buildWhatsAppBookingMessage({
      title: 'NEW DIAGNOSTIC CENTER BOOKING REQUEST',
      serviceDetails: [
        { icon: '🔎', label: 'Selected Service', value: serviceName },
        { icon: '💰', label: 'Indicative Tariff', value: selectedService?.priceRange },
        { icon: '⏳', label: 'Turnaround', value: selectedService?.tat },
        {
          icon: '🏠',
          label: 'Visit Mode',
          value:
            visitMode === 'home'
              ? '24/7 Home Sample Collection'
              : 'Walk-In Diagnostic / Imaging Center',
        },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: name.trim() || 'Not specified' },
        { icon: '📞', label: 'Phone Number', value: `+91 ${digits}` },
        { icon: '📅', label: 'Preferred Date', value: date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: preferredSlot },
        {
          icon: '📍',
          label: 'Preferred Area',
          value: `${initialCity}${initialPincode ? ` (${initialPincode})` : ''}`,
        },
        { icon: '📝', label: 'Notes', value: notes.trim() },
      ],
      portalName: 'Diagnostic Portal',
    });
    setWhatsAppUrl(buildWhatsAppSendUrl(waText));
    setSuccess(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="diagnostic-booking-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-emerald-200 shadow-2xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
              NABL / ISO / AERB / PCPNDT Certified
            </span>
            <h3 id="diagnostic-booking-title" className="text-xl font-black text-slate-950 mt-0.5">
              Book Appointment or Home Blood Pickup
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {success ? (
          <div className="space-y-4 text-center py-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-black text-slate-950">Appointment Request Logged</h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Our care desk received your request for <strong>{serviceName}</strong> on{' '}
              <strong>{date}</strong> ({preferredSlot}). Tap below for instant WhatsApp
              confirmation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black transition"
              >
                Confirm on WhatsApp →
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setVisitMode('home')}
                className={`p-3 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                  visitMode === 'home'
                    ? 'bg-emerald-950 text-white border-emerald-950'
                    : 'bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                <Home className="w-4 h-4 shrink-0 text-amber-400" />
                <div>
                  <span className="block text-xs font-black">24/7 Home Pickup</span>
                  <span className="block text-[10px] opacity-80">Blood / Urine / NGS</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setVisitMode('walkin')}
                className={`p-3 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                  visitMode === 'walkin'
                    ? 'bg-emerald-950 text-white border-emerald-950'
                    : 'bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0 text-teal-400" />
                <div>
                  <span className="block text-xs font-black">Walk-In Center</span>
                  <span className="block text-[10px] opacity-80">Imaging / Lab / Combo</span>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="diag-booking-name" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Patient Full Name
                </label>
                <input
                  id="diag-booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label htmlFor="diag-booking-phone" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  10-Digit Mobile *
                </label>
                <input
                  id="diag-booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="diag-booking-service" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                Department / Package
              </label>
              <select
                id="diag-booking-service"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-emerald-600"
              >
                <option value="Master Full-Body Blood Profile">Master Full-Body Blood Profile (₹1,999)</option>
                <option value="Executive Health + Whole Abdomen USG">Executive Health + Whole Abdomen USG (₹4,999)</option>
                <option value="Senior Citizen Comprehensive Panel">Senior Citizen Comprehensive Panel (₹2,999)</option>
                {ALL_DIAGNOSTIC_SERVICES.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name} ({s.priceRange})
                  </option>
                ))}
              </select>
            </div>

            {selectedService && (
              <p className="text-[11px] bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-emerald-950">
                <strong>Prep:</strong> {selectedService.prepInstructions}
              </p>
            )}

            <div>
              <span className="block text-[11px] font-black uppercase text-slate-600 mb-1.5">
                Preferred Date
              </span>
              <div className="grid grid-cols-4 gap-2">
                {quickDates.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setDate(d.iso)}
                    className={`py-2 px-2 rounded-xl border text-center cursor-pointer transition ${
                      date === d.iso
                        ? 'bg-emerald-950 text-white border-emerald-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <span className="block text-[10px] font-bold">{d.dayLabel}</span>
                    <span className="block text-xs font-black">{d.dateLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex gap-1.5 mb-2">
                {DIAGNOSTIC_BOOKING_TIME_SLOT_GROUPS.map((g, idx) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => {
                      setGroupIdx(idx);
                      setPreferredSlot(g.slots[0]);
                    }}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-black border cursor-pointer ${
                      groupIdx === idx
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {g.label.split(' ')[0]}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {DIAGNOSTIC_BOOKING_TIME_SLOT_GROUPS[groupIdx].slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredSlot(slot)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      preferredSlot === slot
                        ? 'bg-emerald-950 text-white border-emerald-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                Prescription / Address Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tests listed on doctor slip, fasting status, or landmark for home pickup"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            {error && (
              <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3.5 px-5 rounded-xl bg-emerald-950 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-black inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                {submitting ? 'Submitting...' : 'Confirm Appointment'}
              </button>
              <a
                href={DIAGNOSTIC_PHONE_HREF}
                className="py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-black inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-700" />
                {DIAGNOSTIC_PHONE_DISPLAY}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
