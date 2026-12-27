'use client';

import { useState, type FormEvent } from 'react';
import { Building2, Calendar, CheckCircle2, Home, Phone, X } from 'lucide-react';
import {
  ALL_PATHOLOGY_SERVICES,
  PATHOLOGY_BOOKING_TIME_SLOT_GROUPS,
  PATHOLOGY_PHONE_DISPLAY,
  PATHOLOGY_PHONE_HREF,
} from '@/config/pathology-test';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

interface PathologyBookingModalProps {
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

export function PathologyBookingModal({
  open,
  initialServiceName,
  initialVisitMode = 'home',
  initialCity = 'Navi Mumbai',
  initialPincode = '',
  onClose,
}: PathologyBookingModalProps) {
  const [quickDates] = useState(() => buildQuickDates());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceName, setServiceName] = useState(initialServiceName || 'Blood Test');
  const [visitMode, setVisitMode] = useState<'home' | 'walkin'>(initialVisitMode);
  const [date, setDate] = useState(quickDates[0].iso);
  const [groupIdx, setGroupIdx] = useState(0);
  const [preferredSlot, setPreferredSlot] = useState(
    PATHOLOGY_BOOKING_TIME_SLOT_GROUPS[0].slots[1],
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  if (!open) return null;

  const selectedService = ALL_PATHOLOGY_SERVICES.find((s) => s.name === serviceName);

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
          name: name.trim() || 'Pathology Patient',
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
          channel: 'pathology_silo_modal',
          consentAcceptedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Fall through to WhatsApp confirmation handoff
    } finally {
      setSubmitting(false);
    }

    const waText = buildWhatsAppBookingMessage({
      title: 'NEW PATHOLOGY & LAB TEST BOOKING REQUEST',
      serviceDetails: [
        { icon: '🧪', label: 'Test / Package', value: serviceName },
        { icon: '💰', label: 'Indicative Tariff', value: selectedService?.priceHint },
        { icon: '⏳', label: 'Turnaround', value: selectedService?.turnaroundTime },
        {
          icon: '🏠',
          label: 'Sample Collection',
          value:
            visitMode === 'home' ? '24/7 Home Blood Collection' : 'Walk-In NABL Lab Center',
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
      portalName: 'Pathology Portal',
    });
    setWhatsAppUrl(buildWhatsAppSendUrl(waText));
    setSuccess(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book Pathology Lab Test"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-rose-200 overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#881337] via-[#9f1239] to-[#0f766e] text-white px-5 py-4 flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-200 block">
              NABL / ISO 15189 · Barcode LIMS · Same-Day MD PDF
            </span>
            <h3 className="text-lg font-black leading-snug">Book {serviceName}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          {success ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-teal-50 text-teal-700 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black text-slate-950">Slot Request Received</h4>
                <p className="text-xs text-slate-600">
                  Our phlebotomy &amp; lab desk will confirm your {visitMode === 'home' ? 'home blood collection' : 'walk-in slot'} shortly.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-5 py-3"
                >
                  Confirm on WhatsApp
                </a>
                <a
                  href={PATHOLOGY_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold px-5 py-3"
                >
                  <Phone className="w-3.5 h-3.5" /> Call {PATHOLOGY_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setVisitMode('home')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    visitMode === 'home'
                      ? 'bg-[#9f1239] text-white border-[#9f1239]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" /> Home Collection
                </button>
                <button
                  type="button"
                  onClick={() => setVisitMode('walkin')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    visitMode === 'walkin'
                      ? 'bg-teal-800 text-white border-teal-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" /> Walk-In Lab
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-bold text-slate-700">Patient Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs focus:outline-none focus:border-[#9f1239]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] font-bold text-slate-700">Mobile Number *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit Indian mobile"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs focus:outline-none focus:border-[#9f1239]"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-slate-700">Test / Package</span>
                <select
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs bg-white focus:outline-none focus:border-[#9f1239]"
                >
                  <option value={initialServiceName}>{initialServiceName}</option>
                  {ALL_PATHOLOGY_SERVICES.filter((s) => s.name !== initialServiceName).map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.priceHint})
                    </option>
                  ))}
                </select>
                {selectedService && (
                  <p className="text-[11px] text-rose-800 font-semibold pt-0.5">
                    {selectedService.fastingRequired ? 'Fasting needed' : 'Non-fasting'} · TAT: {selectedService.turnaroundTime} · {selectedService.specimenType}
                  </p>
                )}
              </label>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#9f1239]" /> Preferred Date
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {quickDates.map((d) => (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setDate(d.iso)}
                      className={`rounded-xl border px-2 py-2 text-center cursor-pointer transition ${
                        date === d.iso
                          ? 'bg-[#9f1239] text-white border-[#9f1239]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300'
                      }`}
                    >
                      <span className="text-[10px] font-black block">{d.dayLabel}</span>
                      <span className="text-[10px] opacity-85 block">{d.dateLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap gap-1.5">
                  {PATHOLOGY_BOOKING_TIME_SLOT_GROUPS.map((g, idx) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setGroupIdx(idx);
                        setPreferredSlot(g.slots[0]);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-black cursor-pointer border ${
                        groupIdx === idx
                          ? 'bg-teal-800 text-white border-teal-800'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {g.shortLabel}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {PATHOLOGY_BOOKING_TIME_SLOT_GROUPS[groupIdx].slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setPreferredSlot(slot)}
                      className={`rounded-xl border px-2 py-2 text-[11px] font-bold cursor-pointer ${
                        preferredSlot === slot
                          ? 'bg-rose-50 border-[#9f1239] text-[#881337]'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-slate-700">Prescription / Notes (Optional)</span>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Fasting lipid + doctor slip, senior patient"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-[#9f1239]"
                />
              </label>

              {error && (
                <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-gradient-to-r from-[#881337] to-[#9f1239] hover:from-[#9f1239] hover:to-[#be123c] text-white text-xs font-black py-3.5 shadow-md cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Submitting Booking...' : `Confirm ${visitMode === 'home' ? 'Home Collection' : 'Walk-In'} Request`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
