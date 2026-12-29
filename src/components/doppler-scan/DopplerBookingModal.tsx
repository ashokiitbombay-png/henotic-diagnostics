'use client';

import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Phone, ShieldAlert, X } from 'lucide-react';
import {
  ALL_DOPPLER_SERVICES,
  DOPPLER_BOOKING_TIME_SLOT_GROUPS,
  DOPPLER_PHONE_DISPLAY,
  DOPPLER_PHONE_HREF,
} from '@/config/doppler-scan';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

interface DopplerBookingModalProps {
  open: boolean;
  initialScanName: string;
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

export function DopplerBookingModal({
  open,
  initialScanName,
  initialCity = 'Navi Mumbai',
  initialPincode = '',
  onClose,
}: DopplerBookingModalProps) {
  const [quickDates] = useState(() => buildQuickDates());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [scanName, setScanName] = useState(initialScanName || 'Color Doppler');
  const [sideOrWeek, setSideOrWeek] = useState('');
  const [date, setDate] = useState(quickDates[0].iso);
  const [groupIdx, setGroupIdx] = useState(1);
  const [preferredSlot, setPreferredSlot] = useState(DOPPLER_BOOKING_TIME_SLOT_GROUPS[1].slots[0]);
  const [urgentDvt, setUrgentDvt] = useState(
    /dvt|deep vein thrombosis/i.test(initialScanName || ''),
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  if (!open) return null;

  const selectedService = ALL_DOPPLER_SERVICES.find((s) => s.name === scanName);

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
          name: name.trim() || 'Doppler Patient',
          phone: digits,
          service: urgentDvt ? `[URGENT DVT] ${scanName}` : scanName,
          city: initialCity,
          location: initialCity,
          pincode: initialPincode || undefined,
          date: date || undefined,
          time: preferredSlot,
          collectionType: 'Center Visit',
          notes: [sideOrWeek ? `Side/Week: ${sideOrWeek}` : '', notes].filter(Boolean).join(' | ') || undefined,
          pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
          channel: 'doppler_silo_modal',
          consentAcceptedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Fall through to WhatsApp confirmation handoff
    } finally {
      setSubmitting(false);
    }

    const waText = buildWhatsAppBookingMessage({
      title: 'NEW COLOR DOPPLER STUDY BOOKING REQUEST',
      priorityBanner: urgentDvt ? 'URGENT / SUSPECTED DVT SAME-DAY TRIAGE' : undefined,
      serviceDetails: [
        { icon: '🔎', label: 'Selected Scan', value: scanName },
        { icon: '💰', label: 'Indicative Tariff', value: selectedService?.priceRange },
        { icon: '⏳', label: 'Turnaround', value: selectedService?.tat },
        { icon: '🩺', label: 'Side / Gest. Week', value: sideOrWeek.trim() },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center Contrast-Free Vascular Suite' },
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
      portalName: 'Vascular Doppler Portal',
    });
    setWhatsAppUrl(buildWhatsAppSendUrl(waText));
    setSuccess(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doppler-booking-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-rose-600">
              In-Center Vascular Suite · Zero Contrast Dye
            </span>
            <h3 id="doppler-booking-title" className="text-xl font-black text-slate-950 mt-0.5">
              Reserve Your Color Doppler Slot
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
            <h4 className="text-xl font-black text-slate-950">Slot Request Received</h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Our vascular booking desk has logged your request for <strong>{scanName}</strong> on{' '}
              <strong>{date}</strong> ({preferredSlot}). Tap below to confirm instantaneously on
              WhatsApp.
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
            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-50 border border-rose-200 cursor-pointer">
              <input
                type="checkbox"
                checked={urgentDvt}
                onChange={(e) => setUrgentDvt(e.target.checked)}
                className="mt-1 accent-rose-600"
              />
              <span className="text-xs text-rose-950 leading-snug">
                <strong className="inline-flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  Urgent / Suspected DVT Clot Triage
                </strong>{' '}
                — Priority same-day slot (15–30 min MD report). Never massage a swollen calf.
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="doppler-booking-name" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Patient Full Name
                </label>
                <input
                  id="doppler-booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label htmlFor="doppler-booking-phone" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  10-Digit Mobile *
                </label>
                <input
                  id="doppler-booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="doppler-booking-scan" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Select Doppler Scan
                </label>
                <select
                  id="doppler-booking-scan"
                  value={scanName}
                  onChange={(e) => setScanName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-blue-600"
                >
                  {ALL_DOPPLER_SERVICES.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name} ({s.priceRange})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="doppler-booking-side" className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Side / Gestational Week
                </label>
                <input
                  id="doppler-booking-side"
                  type="text"
                  value={sideOrWeek}
                  onChange={(e) => setSideOrWeek(e.target.value)}
                  placeholder="e.g. Right leg / Bilateral / 32w"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            {selectedService && (
              <p className="text-[11px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700">
                <strong>Prep ({selectedService.prepTag}):</strong>{' '}
                {selectedService.prepInstructions}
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
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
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
                {DOPPLER_BOOKING_TIME_SLOT_GROUPS.map((g, idx) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => {
                      setGroupIdx(idx);
                      setPreferredSlot(g.slots[0]);
                    }}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-black border cursor-pointer ${
                      groupIdx === idx
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {g.label.split(' ')[0]}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {DOPPLER_BOOKING_TIME_SLOT_GROUPS[groupIdx].slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredSlot(slot)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      preferredSlot === slot
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                Clinical Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Prior stent, D-dimer, creatinine level, or OB/GYN referral details"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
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
                className="flex-1 py-3.5 px-5 rounded-xl bg-slate-950 hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-black inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-sky-300" />
                {submitting ? 'Submitting...' : 'Confirm Slot Request'}
              </button>
              <a
                href={DOPPLER_PHONE_HREF}
                className="py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-black inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-rose-600" />
                {DOPPLER_PHONE_DISPLAY}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
