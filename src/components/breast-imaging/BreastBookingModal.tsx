'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Info,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ALL_BREAST_SERVICES,
  BREAST_BOOKING_TIME_SLOT_GROUPS,
  BREAST_CARE_PACKAGES,
  BREAST_PHONE_DISPLAY,
  BREAST_PHONE_HREF,
  BREAST_PILLARS,
  MODALITY_BADGE,
} from '@/config/breast-imaging';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';
import { submitClientBooking } from '@/lib/booking/submit-client-booking';

interface BreastBookingModalProps {
  open: boolean;
  onClose: () => void;
  defaultServiceName: string;
  defaultMode: 'screening' | 'diagnostic';
  defaultLocation?: string;
}

function getQuickDates(): Array<{ iso: string; dayLabel: string; dateLabel: string }> {
  const out: Array<{ iso: string; dayLabel: string; dateLabel: string }> = [];
  const base = new Date();
  for (let i = 0; i < 4; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const dayLabel =
      i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dateLabel = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    out.push({ iso, dayLabel, dateLabel });
  }
  return out;
}

/**
 * Private in-center appointment modal for Mammography, 3D DBT & Sonomammography.
 * Strictly `collectionMode: 'center'` inside 100% female-led suites.
 */
export default function BreastBookingModal({
  open,
  onClose,
  defaultServiceName,
  defaultMode,
  defaultLocation,
}: BreastBookingModalProps) {
  const quickDates = getQuickDates();
  const todayIsoDate = quickDates[0]?.iso || new Date().toISOString().slice(0, 10);

  const [serviceName, setServiceName] = useState(defaultServiceName);
  const [mode, setMode] = useState<'screening' | 'diagnostic'>(defaultMode);
  const [date, setDate] = useState(todayIsoDate);
  const [slot, setSlot] = useState('09:30 AM');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const matchedService = ALL_BREAST_SERVICES.find((s) => s.name === serviceName);
  const modMeta = matchedService ? MODALITY_BADGE[matchedService.modalityType] : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (cleaned.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);

    void submitClientBooking({
      name: patientName.trim(),
      phone: cleaned,
      service: serviceName,
      location: defaultLocation || 'In-Center Breast Wing',
      date: date || undefined,
      time: slot,
      collectionType: 'Center Visit',
      notes: [
        `Mode: ${mode === 'screening' ? 'Preventive Breast Screening' : 'Priority Symptomatic Diagnostic'}`,
        notes.trim() || null,
      ]
        .filter(Boolean)
        .join(' | '),
      channel: 'breast_imaging_modal',
    });

    const waText = buildWhatsAppBookingMessage({
      title: 'NEW BREAST IMAGING & MAMMOGRAPHY BOOKING REQUEST',
      serviceDetails: [
        { icon: '🔎', label: 'Selected Scan', value: serviceName },
        {
          icon: '📋',
          label: 'Visit Type',
          value:
            mode === 'screening'
              ? 'Preventive Breast Screening'
              : 'Priority Symptomatic Diagnostic',
        },
        { icon: '💰', label: 'Indicative Tariff', value: matchedService?.priceHint },
        { icon: '⏳', label: 'Turnaround', value: matchedService?.reportTurnaround },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center 100% Female-Led Private Suite' },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: patientName.trim() },
        { icon: '📞', label: 'Phone Number', value: `+91 ${cleaned}` },
        { icon: '📅', label: 'Preferred Date', value: date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: slot },
        { icon: '📍', label: 'Preferred Area', value: defaultLocation },
        { icon: '📝', label: 'Clinical / Comfort Notes', value: notes.trim() },
      ],
      portalName: "Women's Breast Imaging Wing",
    });

    const waUrl = buildWhatsAppSendUrl(waText);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="breast-booking-title"
      className="fixed inset-0 z-50 bg-[#1b0e18]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#fdf9fa] text-[#1d111a] border border-[#ead9df] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1b0e18] text-white px-5 sm:px-6 py-4 flex items-start justify-between gap-4 border-b border-[#3e2439]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5d0a9]">
              100% Female-Led Private In-Center Breast Wing
            </p>
            <h2 id="breast-booking-title" className="text-xl sm:text-2xl font-black leading-tight mt-0.5">
              Reserve Your Private Appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="rounded-xl bg-[#fdf2f8] border border-[#fbcfe8] px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#9d174d]">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span className="font-medium">
              Strictly in-center private suites: female technologist positioning and female MD Radiologist reporting (Dr. Prathibha Patil).
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMode('screening')}
              className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                mode === 'screening'
                  ? 'bg-[#be185d] text-white border-[#be185d] shadow-sm'
                  : 'bg-white text-[#1d111a] border-[#ead9df] hover:border-[#be185d]'
              }`}
            >
              <div className="text-xs font-bold">Preventive Screening</div>
              <div className={`text-[10px] ${mode === 'screening' ? 'text-pink-100' : 'text-[#5a4552]'}`}>
                No symptoms • Annual checkup
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMode('diagnostic')}
              className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                mode === 'diagnostic'
                  ? 'bg-[#831843] text-white border-[#831843] shadow-sm'
                  : 'bg-white text-[#1d111a] border-[#ead9df] hover:border-[#831843]'
              }`}
            >
              <div className="text-xs font-bold">Priority Diagnostic</div>
              <div className={`text-[10px] ${mode === 'diagnostic' ? 'text-[#f5d0a9]' : 'text-[#5a4552]'}`}>
                Lump, pain, discharge or recall
              </div>
            </button>
          </div>

          <div>
            <label
              htmlFor="breast-service-select"
              className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#5a4552] mb-1.5"
            >
              Select Breast Imaging Scan or Screening Package
            </label>
            <select
              id="breast-service-select"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#ead9df] text-sm font-medium text-[#1d111a] focus:outline-none focus:ring-2 focus:ring-[#be185d]"
            >
              <optgroup label="Curated Women’s Breast Packages">
                {BREAST_CARE_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.bookingName}>
                    {pkg.title} — {pkg.price}
                  </option>
                ))}
              </optgroup>
              {BREAST_PILLARS.map((pillar) => (
                <optgroup key={pillar.id} label={pillar.title}>
                  {ALL_BREAST_SERVICES.filter((s) => s.pillarId === pillar.id).map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.code} — {s.name} ({s.radiationFree ? 'Zero Radiation' : 'Low-Dose'} • {s.priceHint})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {matchedService && modMeta && (
            <div className="rounded-xl bg-white border border-[#ead9df] p-3 text-xs space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`px-2 py-0.5 rounded border font-mono text-[10px] font-semibold ${modMeta.style}`}>
                  {modMeta.label}
                </span>
                <span className="font-mono text-[10px] text-[#5a4552]">
                  {matchedService.examDuration} • {matchedService.reportTurnaround}
                </span>
              </div>
              <p className="text-[11px] text-[#5a4552] flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#be185d] shrink-0 mt-0.5" />
                <span>
                  {matchedService.radiationFree
                    ? 'Zero X-ray radiation and zero compression. Avoid thick body oils so gel glides gently.'
                    : 'Skip deodorant, talcum powder & chest lotion on exam morning. Days 7–10 post-period feel most comfortable.'}
                </span>
              </p>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#5a4552] mb-1.5">
              Preferred Date
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {quickDates.map((d) => (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => setDate(d.iso)}
                  className={`py-2 px-2 rounded-xl border text-center transition cursor-pointer ${
                    date === d.iso
                      ? 'bg-[#be185d] text-white border-[#be185d]'
                      : 'bg-white text-[#1d111a] border-[#ead9df] hover:border-[#be185d]'
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase opacity-80">{d.dayLabel}</div>
                  <div className="text-xs font-bold">{d.dateLabel}</div>
                </button>
              ))}
              <div className="col-span-2 sm:col-span-1">
                <input
                  type="date"
                  min={todayIsoDate}
                  value={date}
                  aria-label="Choose custom date"
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-full min-h-[46px] px-2 rounded-xl bg-white border border-[#ead9df] text-[11px] font-medium text-[#1d111a] focus:outline-none focus:ring-2 focus:ring-[#be185d]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.1em] text-[#5a4552] mb-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0f766e]" />
              <span>Preferred Private Suite Slot</span>
            </label>
            <div className="space-y-2">
              {BREAST_BOOKING_TIME_SLOT_GROUPS.map((grp) => (
                <div key={grp.label} className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono text-[#5a4552] w-24 shrink-0">{grp.label}</span>
                  {grp.slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                        slot === s
                          ? 'bg-[#0f766e] text-white border-[#0f766e]'
                          : 'bg-white text-[#1d111a] border-[#ead9df] hover:border-[#0f766e]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="breast-patient-name"
                className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#5a4552] mb-1"
              >
                Patient Full Name *
              </label>
              <input
                id="breast-patient-name"
                type="text"
                required
                placeholder="e.g., Meera Deshmukh"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#ead9df] text-sm focus:outline-none focus:ring-2 focus:ring-[#be185d]"
              />
            </div>
            <div>
              <label
                htmlFor="breast-patient-phone"
                className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#5a4552] mb-1"
              >
                10-Digit Mobile Number *
              </label>
              <input
                id="breast-patient-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                placeholder="98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#ead9df] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#be185d]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="breast-notes"
              className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#5a4552] mb-1"
            >
              Optional Notes (Cycle Day / Implants / Prior Films / Symptom)
            </label>
            <textarea
              id="breast-notes"
              rows={2}
              placeholder="e.g., Age 44, first baseline screening, Day 8 post-period..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#ead9df] text-sm focus:outline-none focus:ring-2 focus:ring-[#be185d]"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-medium text-rose-800">
              {error}
            </div>
          )}

          {submitted && (
            <div className="rounded-lg bg-teal-50 border border-teal-200 px-3 py-2.5 text-xs text-teal-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
              <span>
                Private booking draft opened on WhatsApp for discreet confirmation. Call{' '}
                <a href={BREAST_PHONE_HREF} className="font-bold underline">
                  {BREAST_PHONE_DISPLAY}
                </a>
                .
              </span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <button
              type="submit"
              className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#be185d] hover:bg-[#831843] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm Private Slot via WhatsApp</span>
            </button>
            <a
              href={BREAST_PHONE_HREF}
              className="min-h-[48px] px-4 rounded-xl bg-white hover:bg-[#f9eff2] border border-[#ead9df] text-[#1d111a] text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-[#be185d]" />
              <span>Call Desk</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#5a4552] pt-1 border-t border-[#ead9df]">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0f766e]" />
              <span>AERB Low-Dose • ACR BI-RADS Reporting</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#be185d]" />
              <span>Same-Day Encrypted Digital PDF</span>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
