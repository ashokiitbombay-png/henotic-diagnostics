'use client';

import type { FormEvent } from 'react';
import { Calendar, CheckCircle2, Heart, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import {
  ALL_PREGNANCY_SERVICES,
  PREGNANCY_BOOKING_TIME_SLOT_GROUPS,
  PREGNANCY_PHONE_DISPLAY,
  PREGNANCY_PHONE_HREF,
} from '@/config/pregnancy-scan';

export interface PregnancyBookingFormState {
  name: string;
  phone: string;
  scanName: string;
  gestationalWeek: string;
  prepSummary: string;
  date: string;
  preferredSlot: string;
  femaleRadiologist: boolean;
  notes: string;
}

interface PregnancyBookingModalProps {
  open: boolean;
  onClose: () => void;
  formData: PregnancyBookingFormState;
  setFormData: React.Dispatch<React.SetStateAction<PregnancyBookingFormState>>;
  quickDates: Array<{ iso: string; dayLabel: string; dateLabel: string }>;
  activeSlotGroupIndex: number;
  setActiveSlotGroupIndex: (idx: number) => void;
  phoneError: string;
  bookingSuccess: boolean;
  whatsAppUrl: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function PregnancyBookingModal({
  open,
  onClose,
  formData,
  setFormData,
  quickDates,
  activeSlotGroupIndex,
  setActiveSlotGroupIndex,
  phoneError,
  bookingSuccess,
  whatsAppUrl,
  onSubmit,
}: PregnancyBookingModalProps) {
  if (!open) return null;

  const activeGroup =
    PREGNANCY_BOOKING_TIME_SLOT_GROUPS[activeSlotGroupIndex] ??
    PREGNANCY_BOOKING_TIME_SLOT_GROUPS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preg-booking-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-purple-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-gradient-to-r from-purple-950 via-fuchsia-950 to-rose-950 text-white rounded-t-3xl">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-rose-200">
              PCPNDT-Compliant · In-Center Only
            </p>
            <h3 id="preg-booking-title" className="text-lg font-black leading-tight">
              Reserve Pregnancy / Fetal Medicine Scan
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {bookingSuccess ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black text-slate-900">
                  Slot Details Ready on WhatsApp
                </h4>
                <p className="text-sm text-slate-600">
                  Tap below to confirm <span className="font-bold">{formData.scanName}</span> for{' '}
                  <span className="font-bold">{formData.date}</span> at{' '}
                  <span className="font-bold">{formData.preferredSlot}</span>. Please carry
                  original government photo ID and OB/GYN prescription (Form F).
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
                <a
                  href={PREGNANCY_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold"
                >
                  <Phone className="w-4 h-4" />
                  Call {PREGNANCY_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-rose-900">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
                <span>{formData.prepSummary}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Prenatal Scan</span>
                  <select
                    value={formData.scanName}
                    onChange={(e) => {
                      const next = e.target.value;
                      const match = ALL_PREGNANCY_SERVICES.find((s) => s.name === next);
                      setFormData((p) => ({
                        ...p,
                        scanName: next,
                        prepSummary: match
                          ? `${match.prepTag} (${match.gestationalWindow}): ${match.prepInstructions}`
                          : p.prepSummary,
                      }));
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {ALL_PREGNANCY_SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.name}>
                        {svc.name} ({svc.gestationalWindow})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Gestational Week (optional)
                  </span>
                  <input
                    type="text"
                    value={formData.gestationalWeek}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, gestationalWeek: e.target.value }))
                    }
                    placeholder="e.g. 12w 3d or 20 weeks"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Patient Name</span>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Expectant mother's name"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Mobile Number *</span>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="10-digit Indian mobile"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  {phoneError && <span className="text-[11px] font-semibold text-rose-600">{phoneError}</span>}
                </label>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-purple-700" />
                  Preferred Date
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {quickDates.map((d) => {
                    const active = formData.date === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setFormData((p) => ({ ...p, date: d.iso }))}
                        className={`rounded-xl border px-2 py-2 text-center transition cursor-pointer ${
                          active
                            ? 'bg-purple-900 text-white border-purple-900'
                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-purple-400'
                        }`}
                      >
                        <span className="block text-[10px] font-bold uppercase">{d.dayLabel}</span>
                        <span className="block text-xs font-black">{d.dateLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {PREGNANCY_BOOKING_TIME_SLOT_GROUPS.map((grp, idx) => (
                    <button
                      key={grp.label}
                      type="button"
                      onClick={() => setActiveSlotGroupIndex(idx)}
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold border transition cursor-pointer ${
                        idx === activeSlotGroupIndex
                          ? 'bg-rose-700 text-white border-rose-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
                      }`}
                    >
                      {grp.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {activeGroup.slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, preferredSlot: slot }))}
                      className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                        formData.preferredSlot === slot
                          ? 'bg-purple-900 text-white border-purple-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-400'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 rounded-xl bg-purple-50/70 border border-purple-200 px-3.5 py-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.femaleRadiologist}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, femaleRadiologist: e.target.checked }))
                  }
                  className="accent-purple-700 w-4 h-4"
                />
                <Heart className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-800">
                  Request female radiologist / trained chaperone
                </span>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  Referring OB/GYN or Notes (optional)
                </span>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Doctor name, preferred center locality, or twins/IVF note"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </label>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-purple-900 via-fuchsia-800 to-rose-700 hover:opacity-95 text-white font-black text-sm shadow-md transition cursor-pointer"
              >
                Continue to WhatsApp Confirmation
              </button>
              <p className="text-[11px] text-center text-slate-500">
                Strictly PCPNDT Act compliant · Zero fetal sex determination performed or disclosed.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
