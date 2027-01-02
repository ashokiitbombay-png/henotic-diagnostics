'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import type { LiquidBiopsyLocationContext, LiquidBiopsyPanel } from '@/config/liquid-biopsy';
import {
  BOOKING_TIME_SLOT_GROUPS,
  LIQUID_BIOPSY_PHONE_DISPLAY,
  LIQUID_BIOPSY_PHONE_HREF,
  LIQUID_BIOPSY_WHATSAPP_NUMBER,
  formatLiquidBiopsyINR,
} from '@/config/liquid-biopsy';
import { useModalA11y } from '@/components/health-checkup/useModalA11y';
import { submitClientBooking } from '@/lib/booking/submit-client-booking';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

interface LiquidBiopsyBookingModalProps {
  open: boolean;
  panels: LiquidBiopsyPanel[];
  initialPanel: LiquidBiopsyPanel | null;
  pageKeyword: string;
  locationContext?: LiquidBiopsyLocationContext;
  onClose: () => void;
}

const CANCER_TYPES = [
  'Non-Small Cell Lung Cancer (NSCLC)',
  'Metastatic Breast Cancer',
  'Colorectal / GI Cancer',
  'Prostate / Ovarian Cancer',
  'Post-Surgery MRD Monitoring',
  'Other Advanced Solid Tumor',
];

const EMPTY_FORM = {
  name: '',
  phone: '',
  cancerType: CANCER_TYPES[0],
  date: '',
  slotGroupId: 'morning',
  timeSlot: '09:30 AM',
  collectionMode: '24/7 Home Ambient cfDNA Pickup',
  notes: '',
};

/**
 * Simple, user-friendly Liquid Biopsy NGS Appointment Booking Modal.
 * Dispatches server lead alerts (`channel: 'liquid_biopsy_modal'`) + WhatsApp booking summary.
 */
export default function LiquidBiopsyBookingModal({
  open,
  panels,
  initialPanel,
  pageKeyword,
  locationContext,
  onClose,
}: LiquidBiopsyBookingModalProps) {
  const ref = useModalA11y<HTMLDivElement>(open, onClose);
  const [selected, setSelected] = useState<LiquidBiopsyPanel | null>(initialPanel);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [appointmentRef, setAppointmentRef] = useState<string | null>(null);
  const [alertStatusNote, setAlertStatusNote] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [minDate, setMinDate] = useState('');

  const defaultLocationText =
    locationContext?.locationName && locationContext?.regionName
      ? `${locationContext.locationName}, ${locationContext.regionName}${locationContext.pincode ? ` (${locationContext.pincode})` : ''}`
      : locationContext?.regionName || '';

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset modal state when dialog opens
      setSelected(initialPanel ?? panels.find((p) => p.popular) ?? panels[0] ?? null);
      setBookingSuccess(false);
      setAppointmentRef(null);
      setAlertStatusNote(null);
      setFormError(null);
      setWhatsAppUrl('');
      setFormData((prev) => ({
        ...prev,
        notes: prev.notes || (defaultLocationText ? `Location: ${defaultLocationText}` : ''),
      }));
      const now = new Date();
      setMinDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    }
  }, [open, initialPanel, panels, defaultLocationText]);

  if (!open) return null;

  const activeSlotGroup =
    BOOKING_TIME_SLOT_GROUPS.find((g) => g.id === formData.slotGroupId) ?? BOOKING_TIME_SLOT_GROUPS[1];

  const closeAndReset = () => {
    setFormData(EMPTY_FORM);
    setBookingSuccess(false);
    setAppointmentRef(null);
    setAlertStatusNote(null);
    setFormError(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    if (!formData.name.trim() || !selected) return;
    const cleanPhone = normalizeIndianMobile(formData.phone);
    if (!cleanPhone) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const chosenTime = formData.timeSlot || 'Earliest Available Slot';
    const combinedNotes = [
      `Indication: ${formData.cancerType}`,
      formData.notes.trim() || null,
    ]
      .filter(Boolean)
      .join(' | ');

    void submitClientBooking({
      name: formData.name.trim(),
      phone: cleanPhone,
      service: `${pageKeyword} — ${selected.title}`,
      location: defaultLocationText || 'Kharghar Molecular Hub',
      date: formData.date || undefined,
      time: chosenTime,
      price: selected.offerPrice,
      collectionType: formData.collectionMode,
      notes: combinedNotes || undefined,
      channel: 'liquid_biopsy_modal',
    }).then((res) => {
      if (res.success && res.appointmentId) {
        setAppointmentRef(res.appointmentId);
        const emailSent = res.alerts?.adminEmail?.status === 'sent';
        const waSent = res.alerts?.adminWhatsApp?.status === 'sent';
        setAlertStatusNote(
          emailSent && waSent
            ? 'Email & WhatsApp alerts sent to oncology desk'
            : emailSent
            ? 'Email alert sent to oncology desk'
            : 'Request registered with molecular coordination desk',
        );
      } else if (res.error) {
        setAlertStatusNote(res.error);
      }
    });

    const message = buildWhatsAppBookingMessage({
      title: 'NEW LIQUID BIOPSY NGS BOOKING REQUEST',
      serviceDetails: [
        {
          icon: '🔎',
          label: 'Enquiry Page',
          value: `${pageKeyword}${defaultLocationText ? ` (${defaultLocationText})` : ''}`,
        },
        { icon: '🧬', label: 'Selected Panel', value: selected.title },
        {
          icon: '💰',
          label: 'Special Package Price',
          value: formatWhatsAppPrice(selected.offerPrice, selected.mrp),
        },
        { icon: '🩺', label: 'Clinical Indication', value: formData.cancerType },
        { icon: '⏳', label: 'Turnaround', value: selected.tat },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: formData.name.trim() },
        { icon: '📞', label: 'Phone Number', value: formData.phone.trim() },
        { icon: '📅', label: 'Preferred Date', value: formData.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: chosenTime },
        { icon: '🏠', label: 'Sample Collection', value: formData.collectionMode },
        { icon: '📝', label: 'Address / Notes', value: formData.notes.trim() },
      ],
      portalName: 'Oncology Portal',
    });

    const waLink = buildWhatsAppSendUrl(message, LIQUID_BIOPSY_WHATSAPP_NUMBER);
    setWhatsAppUrl(waLink);
    setBookingSuccess(true);

    try {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Could not auto-open WhatsApp link:', err);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm"
      onClick={closeAndReset}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="liquid-biopsy-booking-modal-title"
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-purple-100 hc-fade-zoom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-950 via-[#2a1550] to-indigo-950 text-white flex items-start justify-between gap-4 sticky top-0 z-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              24/7 Ambient cfDNA Pickup &amp; Molecular Lab
            </span>
            <h3 id="liquid-biopsy-booking-modal-title" className="text-lg sm:text-xl font-black mt-0.5">
              Book {pageKeyword}
            </h3>
            {defaultLocationText && (
              <p className="text-xs text-slate-300 mt-0.5">Serving {defaultLocationText}</p>
            )}
          </div>
          <button
            type="button"
            onClick={closeAndReset}
            data-autofocus
            className="min-h-[44px] min-w-[44px] p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition flex items-center justify-center"
            aria-label="Close booking form"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {bookingSuccess && selected ? (
          <div className="p-6 sm:p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-950">Appointment Request Confirmed</h4>
              {appointmentRef && (
                <p className="text-xs font-extrabold text-purple-700 mt-1">
                  Booking Reference: {appointmentRef}
                </p>
              )}
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Thank you, <strong>{formData.name}</strong>. Our molecular oncology desk will coordinate your Streck cfDNA collection for <strong>{selected.title}</strong> (₹{formatLiquidBiopsyINR(selected.offerPrice)}).
              </p>
              {alertStatusNote && (
                <p className="text-[11px] font-semibold text-emerald-700 mt-1.5">{alertStatusNote}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Details on WhatsApp</span>
              </a>
              <a
                href={LIQUID_BIOPSY_PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-extrabold transition"
              >
                <Phone className="w-4 h-4 text-purple-700" aria-hidden="true" />
                <span>Call {LIQUID_BIOPSY_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
            {/* 1. Panel Selector */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                1. Select Liquid Biopsy Panel
              </label>
              <div className="grid grid-cols-1 gap-2">
                {panels.map((p) => {
                  const isActive = selected?.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelected(p)}
                      className={`text-left p-3 rounded-2xl border transition flex items-center justify-between gap-3 ${
                        isActive
                          ? 'border-purple-600 bg-purple-50/70 ring-2 ring-purple-200'
                          : 'border-slate-200 hover:border-purple-300 bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block text-xs sm:text-sm font-black text-slate-950 truncate">
                          {p.title}
                        </span>
                        <span className="block text-[11px] text-slate-600">
                          {p.testsCountNumber} {p.testsCountUnit} · {p.tat}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="block text-sm sm:text-base font-black text-purple-800">
                          ₹{formatLiquidBiopsyINR(p.offerPrice)}
                        </span>
                        <span className="block text-[10px] line-through text-slate-400">
                          ₹{formatLiquidBiopsyINR(p.mrp)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Patient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="lb-booking-name" className="block text-xs font-bold text-slate-700 mb-1">
                  Patient Full Name *
                </label>
                <input
                  id="lb-booking-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter patient name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label htmlFor="lb-booking-phone" className="block text-xs font-bold text-slate-700 mb-1">
                  10-Digit Mobile Number *
                </label>
                <input
                  id="lb-booking-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="98XXXXXXXX"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* 3. Cancer Indication & Collection Mode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="lb-cancer-type" className="block text-xs font-bold text-slate-700 mb-1">
                  Cancer Type / Indication
                </label>
                <select
                  id="lb-cancer-type"
                  value={formData.cancerType}
                  onChange={(e) => setFormData((prev) => ({ ...prev, cancerType: e.target.value }))}
                  className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {CANCER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lb-collection-mode" className="block text-xs font-bold text-slate-700 mb-1">
                  Collection Mode
                </label>
                <select
                  id="lb-collection-mode"
                  value={formData.collectionMode}
                  onChange={(e) => setFormData((prev) => ({ ...prev, collectionMode: e.target.value }))}
                  className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="24/7 Home Ambient cfDNA Pickup">24/7 Home Ambient cfDNA Pickup</option>
                  <option value="Walk-In at Sector 15 Kharghar Hub">Walk-In at Sector 15 Kharghar Hub</option>
                  <option value="Hospital / Clinic Bedside Collection">Hospital / Clinic Bedside Collection</option>
                </select>
              </div>
            </div>

            {/* 4. Preferred Date & Navigable Time Slot Window */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lb-booking-date" className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="lb-booking-date"
                    type="date"
                    min={minDate}
                    value={formData.date}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-1">
                    Pickup Window ({activeSlotGroup.window})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {BOOKING_TIME_SLOT_GROUPS.map((grp) => (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            slotGroupId: grp.id,
                            timeSlot: grp.slots[0],
                          }))
                        }
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                          formData.slotGroupId === grp.id
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
                        }`}
                      >
                        {grp.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeSlotGroup.slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, timeSlot: slot }))}
                    className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-extrabold border transition ${
                      formData.timeSlot === slot
                        ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Address / Notes */}
            <div>
              <label htmlFor="lb-booking-notes" className="block text-xs font-bold text-slate-700 mb-1">
                Pickup Address / Oncologist Notes (Optional)
              </label>
              <textarea
                id="lb-booking-notes"
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Building / Society / Pincode or requisition note"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {formError && (
              <p className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3.5 rounded-2xl bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-600 hover:opacity-95 text-white text-sm font-black shadow-lg transition"
            >
              <Calendar className="w-4 h-4 text-amber-200" aria-hidden="true" />
              <span>Confirm Liquid Biopsy Appointment</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
