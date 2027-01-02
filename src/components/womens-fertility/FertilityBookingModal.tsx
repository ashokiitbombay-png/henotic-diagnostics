'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { buildPayOnlineUrl, parseLeadingInrAmount } from '@/config/payment';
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
  ALL_FERTILITY_SERVICES,
  FERTILITY_BOOKING_TIME_SLOT_GROUPS,
  FERTILITY_CARE_PACKAGES,
  FERTILITY_PHONE_DISPLAY,
  FERTILITY_PHONE_HREF,
  FERTILITY_PILLARS,
  METHOD_BADGE,
} from '@/config/womens-fertility';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

interface FertilityBookingModalProps {
  open: boolean;
  onClose: () => void;
  defaultServiceName: string;
  defaultMode: 'cycle' | 'single';
  defaultLocation?: string;
  defaultPincode?: string;
}

const CYCLE_DAY_OPTIONS = [
  'Unsure / Need Help Timing',
  'Day 2–5 (Baseline / AFC / AMH)',
  'Day 7–10 (HSG / SSG / Polyp Window)',
  'Day 9–14 (Follicular Growth)',
  'Day 15–21 (Ovulation Check)',
  'Non-Cycle / General Pelvic',
];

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
 * Private in-center appointment modal for Follicular Study, Fertility Scans, HSG & SSG.
 * Strictly `collectionMode: 'center'` inside 100% female-led suites.
 */
export default function FertilityBookingModal({
  open,
  onClose,
  defaultServiceName,
  defaultMode,
  defaultLocation,
  defaultPincode,
}: FertilityBookingModalProps) {
  const quickDates = getQuickDates();
  const todayIsoDate = quickDates[0]?.iso || new Date().toISOString().slice(0, 10);

  const [serviceName, setServiceName] = useState(defaultServiceName);
  const [mode, setMode] = useState<'cycle' | 'single'>(defaultMode);
  const [cycleDay, setCycleDay] = useState(CYCLE_DAY_OPTIONS[0]);
  const [date, setDate] = useState(todayIsoDate);
  const [slot, setSlot] = useState('08:00 AM');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync default props when modal opens
    setServiceName(defaultServiceName);
    setMode(defaultMode);
  }, [defaultServiceName, defaultMode, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setError('');
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const matchedService = ALL_FERTILITY_SERVICES.find((s) => s.name === serviceName);
  const matchedPkg = FERTILITY_CARE_PACKAGES.find(
    (p) => p.bookingName === serviceName || p.title === serviceName,
  );
  const matchedAmount = matchedPkg?.offerPrice ?? parseLeadingInrAmount(matchedService?.priceHint);
  const methodMeta = matchedService ? METHOD_BADGE[matchedService.scanMethod] : null;

  const handleClose = () => {
    setError('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (cleaned.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);

    // Best-effort CRM lead capture (never blocks WhatsApp booking confirmation)
    void fetch('/api/leads/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: patientName.trim(),
        phone: cleaned,
        service: serviceName,
        city: defaultLocation || 'Navi Mumbai',
        location: defaultLocation || 'Navi Mumbai',
        pincode: defaultPincode || undefined,
        date: date || undefined,
        time: slot,
        collectionType: 'Center Visit',
        notes: `Mode: ${mode} | Cycle Day: ${cycleDay}${notes.trim() ? ` | ${notes.trim()}` : ''}`,
        pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
        channel: 'womens_fertility_modal',
        consentAcceptedAt: new Date().toISOString(),
      }),
    }).catch(() => undefined);

    const waText = buildWhatsAppBookingMessage({
      title: "NEW WOMEN'S HEALTH & FERTILITY BOOKING REQUEST",
      serviceDetails: [
        { icon: '🔎', label: 'Selected Scan', value: serviceName },
        {
          icon: '📋',
          label: 'Visit Type',
          value:
            mode === 'cycle'
              ? 'Serial Cycle Tracking Pack'
              : 'Single Fertility / Tubal / Pelvic Scan',
        },
        { icon: '🩺', label: 'Current Cycle Day', value: cycleDay },
        { icon: '💰', label: 'Indicative Tariff', value: matchedService?.priceHint },
        { icon: '⏳', label: 'Turnaround', value: matchedService?.reportTurnaround },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center Female MD Radiologist Suite' },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: patientName.trim() },
        { icon: '📞', label: 'Phone Number', value: `+91 ${cleaned}` },
        { icon: '📅', label: 'Preferred Date', value: date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: slot },
        {
          icon: '📍',
          label: 'Preferred Area',
          value: [defaultLocation, defaultPincode ? `(${defaultPincode})` : '']
            .filter(Boolean)
            .join(' '),
        },
        { icon: '📝', label: 'Doctor / Cycle Notes', value: notes.trim() },
      ],
      portalName: "Women's Fertility Wing",
    });

    const waUrl = buildWhatsAppSendUrl(waText);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fert-booking-title"
      className="fixed inset-0 z-50 bg-[#0f241e]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#faf9f5] text-[#13221c] border border-[#dde4da] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0f241e] text-white px-5 sm:px-6 py-4 flex items-start justify-between gap-4 border-b border-[#284d42]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#fdba74]">
              Female-Led Women&apos;s Health &amp; Fertility Wing
            </p>
            <h2 id="fert-booking-title" className="text-xl sm:text-2xl font-black leading-tight mt-0.5">
              Book Private Cycle or Fertility Scan
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="rounded-xl bg-[#f0fdfa] border border-[#99f6e4] px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#115e59]">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span className="font-medium">
              Private in-center suite led by Dr. Prathibha Patil (MD, DNB Radiology) with instant WhatsApp relay to your gynecologist or IVF clinic.
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMode('cycle')}
              className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                mode === 'cycle'
                  ? 'bg-[#115e59] text-white border-[#115e59] shadow-sm'
                  : 'bg-white text-[#13221c] border-[#dde4da] hover:border-[#115e59]'
              }`}
            >
              <div className="text-xs font-bold">Serial Cycle Tracking</div>
              <div className={`text-[10px] ${mode === 'cycle' ? 'text-teal-100' : 'text-[#4b5c54]'}`}>
                Follicular / Ovulation multi-visit
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMode('single')}
              className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                mode === 'single'
                  ? 'bg-[#c2410c] text-white border-[#c2410c] shadow-sm'
                  : 'bg-white text-[#13221c] border-[#dde4da] hover:border-[#c2410c]'
              }`}
            >
              <div className="text-xs font-bold">Single Scan / Tubal Test</div>
              <div className={`text-[10px] ${mode === 'single' ? 'text-orange-100' : 'text-[#4b5c54]'}`}>
                AFC, Pelvic, HSG or SSG Test
              </div>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-7">
              <label
                htmlFor="fert-service-select"
                className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#4b5c54] mb-1"
              >
                Select Fertility Service or Pack
              </label>
              <select
                id="fert-service-select"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#dde4da] text-sm font-medium text-[#13221c] focus:outline-none focus:ring-2 focus:ring-[#115e59]"
              >
                <optgroup label="Curated Fertility Bundles">
                  {FERTILITY_CARE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.bookingName}>
                      {pkg.title} — {pkg.price}
                    </option>
                  ))}
                </optgroup>
                {FERTILITY_PILLARS.map((pillar) => (
                  <optgroup key={pillar.id} label={pillar.title}>
                    {ALL_FERTILITY_SERVICES.filter((s) => s.pillarId === pillar.id).map((s) => (
                      <option key={s.slug} value={s.name}>
                        {s.code} — {s.name} ({s.priceHint})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="sm:col-span-5">
              <label
                htmlFor="fert-cycle-day"
                className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#4b5c54] mb-1"
              >
                Cycle Day (Optional)
              </label>
              <select
                id="fert-cycle-day"
                value={cycleDay}
                onChange={(e) => setCycleDay(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#dde4da] text-xs font-medium text-[#13221c] focus:outline-none focus:ring-2 focus:ring-[#115e59]"
              >
                {CYCLE_DAY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {methodMeta && (
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className={`px-2.5 py-0.5 rounded-full border font-mono font-semibold ${methodMeta.style}`}>
                {methodMeta.label}
              </span>
              {matchedService && (
                <span className="inline-flex items-center gap-1 text-[#4b5c54] font-mono">
                  <Info className="w-3.5 h-3.5 text-[#115e59]" />
                  {matchedService.cycleWindow}
                </span>
              )}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#4b5c54]">
              <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#115e59]" />
              Preferred Date
            </label>
            <div className="grid grid-cols-4 gap-2">
              {quickDates.map((qd) => (
                <button
                  key={qd.iso}
                  type="button"
                  onClick={() => setDate(qd.iso)}
                  className={`py-2 px-1 rounded-xl border text-center transition cursor-pointer ${
                    date === qd.iso
                      ? 'bg-[#115e59] text-white border-[#115e59]'
                      : 'bg-white text-[#13221c] border-[#dde4da] hover:border-[#115e59]'
                  }`}
                >
                  <div className="text-[11px] font-bold">{qd.dayLabel}</div>
                  <div className="text-[10px] opacity-85">{qd.dateLabel}</div>
                </button>
              ))}
            </div>
            <input
              type="date"
              aria-label="Preferred appointment date"
              min={todayIsoDate}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#dde4da] text-xs font-medium text-[#13221c]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#4b5c54]">
              <Clock className="w-3.5 h-3.5 inline mr-1 text-[#c2410c]" />
              Preferred Suite Slot
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {FERTILITY_BOOKING_TIME_SLOT_GROUPS.map((group) => (
                <div key={group.id} className="rounded-xl bg-white border border-[#dde4da] p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="font-bold text-[#13221c]">{group.label}</span>
                    <span className="text-[#115e59]">{group.badge}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
                          slot === s
                            ? 'bg-[#115e59] text-white border-[#115e59]'
                            : 'bg-[#faf9f5] text-[#4b5c54] border-[#dde4da] hover:border-[#115e59]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="fert-patient-name" className="block text-[11px] font-mono uppercase text-[#4b5c54] mb-1">
                Patient Name *
              </label>
              <input
                id="fert-patient-name"
                type="text"
                required
                placeholder="Full name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#dde4da] text-sm text-[#13221c]"
              />
            </div>
            <div>
              <label htmlFor="fert-patient-phone" className="block text-[11px] font-mono uppercase text-[#4b5c54] mb-1">
                Mobile Number *
              </label>
              <input
                id="fert-patient-phone"
                type="tel"
                required
                placeholder="10-digit mobile"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#dde4da] text-sm text-[#13221c]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="fert-notes" className="block text-[11px] font-mono uppercase text-[#4b5c54] mb-1">
              LMP Date / Doctor / IVF Clinic Notes (Optional)
            </label>
            <input
              id="fert-notes"
              type="text"
              placeholder="e.g., LMP 14 Dec, Letrozole cycle, relay to IVF specialist"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#dde4da] text-sm text-[#13221c]"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          {submitted && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2.5 text-xs font-semibold text-emerald-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Request logged &amp; WhatsApp confirmation opened. Our female coordinator will confirm your suite slot promptly.</span>
              </span>
              <Link
                prefetch={false}
                href={buildPayOnlineUrl({
                  amount: matchedAmount,
                  service: serviceName,
                  name: patientName,
                  phone,
                })}
                className="shrink-0 inline-flex items-center justify-center rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-[11px] font-black text-white transition whitespace-nowrap"
              >
                Pay Online (UPI / Bank) →
              </Link>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="submit"
              className="flex-1 min-h-[46px] px-5 rounded-xl bg-[#115e59] hover:bg-[#0f4c48] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm on WhatsApp</span>
            </button>
            <a
              href={FERTILITY_PHONE_HREF}
              className="min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#f2f5f0] border border-[#dde4da] text-[#13221c] text-sm font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-[#c2410c]" />
              <span>{FERTILITY_PHONE_DISPLAY}</span>
            </a>
          </div>

          <p className="text-[10px] text-[#4b5c54] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#115e59]" />
            <span>PCPNDT &amp; AERB Compliant · Strictly In-Center Female-Led Sanctuary · Zero Sex Determination</span>
          </p>
        </form>
      </div>
    </div>
  );
}
