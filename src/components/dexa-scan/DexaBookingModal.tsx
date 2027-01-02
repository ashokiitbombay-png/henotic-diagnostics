'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import type { DexaLocationContext, DexaPanel } from '@/config/dexa-scan';
import {
  DEXA_PHONE_DISPLAY,
  DEXA_PHONE_HREF,
  DEXA_WHATSAPP_NUMBER,
  formatDexaINR,
} from '@/config/dexa-scan';
import { useModalA11y } from '@/components/health-checkup/useModalA11y';
import { formatPreferredTime12h, submitClientBooking } from '@/lib/booking/submit-client-booking';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

interface DexaBookingModalProps {
  open: boolean;
  panels: DexaPanel[];
  initialPanel: DexaPanel | null;
  pageKeyword: string;
  locationContext?: DexaLocationContext;
  onClose: () => void;
}

const EMPTY_FORM = {
  name: '',
  phone: '',
  age: '',
  gender: 'Female',
  date: '',
  time: '',
  notes: '',
};

/** Accessible Mobile-First DEXA Appointment Modal dispatching WhatsApp booking summaries. */
export default function DexaBookingModal({
  open,
  panels,
  initialPanel,
  pageKeyword,
  locationContext,
  onClose,
}: DexaBookingModalProps) {
  const ref = useModalA11y<HTMLDivElement>(open, onClose);
  const [selected, setSelected] = useState<DexaPanel | null>(initialPanel);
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
      setSelected(initialPanel ?? panels[0] ?? null);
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

    const formattedTime = formatPreferredTime12h(formData.time);

    void submitClientBooking({
      name: formData.name.trim(),
      phone: cleanPhone,
      service: `${pageKeyword} — ${selected.title}`,
      location: defaultLocationText || 'Kharghar Flagship Center',
      date: formData.date || undefined,
      time: formattedTime || 'Earliest Available Slot',
      price: selected.offerPrice,
      age: formData.age || undefined,
      gender: formData.gender || undefined,
      notes: formData.notes || undefined,
      channel: 'dexa_modal',
    }).then((res) => {
      if (res.success && res.appointmentId) {
        setAppointmentRef(res.appointmentId);
        const emailSent = res.alerts?.adminEmail?.status === 'sent';
        const waSent = res.alerts?.adminWhatsApp?.status === 'sent';
        setAlertStatusNote(
          emailSent && waSent
            ? 'Email & WhatsApp alerts sent to clinic desk'
            : emailSent
            ? 'Email alert sent to clinic desk'
            : 'Request registered with coordination desk'
        );
      } else if (res.error) {
        setAlertStatusNote(res.error);
      }
    });

    const message = buildWhatsAppBookingMessage({
      title: 'NEW DEXA BONE SCAN BOOKING REQUEST',
      serviceDetails: [
        {
          icon: '🔎',
          label: 'Enquiry Page',
          value: `${pageKeyword}${defaultLocationText ? ` (${defaultLocationText})` : ''}`,
        },
        { icon: '📦', label: 'Selected Panel', value: selected.title },
        {
          icon: '💰',
          label: 'Special Package Price',
          value: formatWhatsAppPrice(selected.offerPrice, selected.mrp),
        },
        { icon: '📋', label: 'Coverage', value: selected.totalTestsCount },
        { icon: '⏳', label: 'Turnaround', value: selected.tat },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: formData.name.trim() },
        { icon: '📞', label: 'Phone Number', value: formData.phone.trim() },
        {
          icon: '🩺',
          label: formData.age ? 'Age / Gender' : 'Gender',
          value: formData.age ? `${formData.age} yrs / ${formData.gender}` : formData.gender,
        },
        { icon: '📅', label: 'Preferred Date', value: formData.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: formattedTime || 'Earliest available' },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center Open-Table DXA Suite' },
        { icon: '📝', label: 'Address / Notes', value: formData.notes.trim() },
      ],
      portalName: 'DEXA Portal',
    });

    const waLink = buildWhatsAppSendUrl(message, DEXA_WHATSAPP_NUMBER);
    setWhatsAppUrl(waLink);
    setBookingSuccess(true);

    try {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Could not auto-open WhatsApp link:', err);
    }
  };

  const inputCls =
    'w-full text-sm rounded-xl border border-slate-300 px-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-purple-600';

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/65 backdrop-blur-sm"
      onClick={closeAndReset}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dexa-booking-title"
        className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl border border-purple-100 overflow-hidden max-h-[92vh] flex flex-col hc-fade-zoom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-900 text-white flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              Open 24 Hours • Same-Day Report
            </span>
            <h3 id="dexa-booking-title" className="text-lg sm:text-xl font-black mt-0.5">
              Book {pageKeyword} Slot
            </h3>
          </div>
          <button
            type="button"
            onClick={closeAndReset}
            className="min-h-[44px] min-w-[44px] p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition flex items-center justify-center"
            aria-label="Close appointment form"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto">
          {bookingSuccess ? (
            <div className="text-center py-6 space-y-4" role="status">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h4 className="text-xl font-black text-slate-950">Appointment Request Ready!</h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Your DEXA booking summary for <strong>{selected?.title}</strong> (₹
                {selected ? formatDexaINR(selected.offerPrice) : ''}) is ready for our 24/7 Radiology Coordination Desk.
              </p>
              {appointmentRef && (
                <div className="inline-block bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800">
                  Ref: <span className="font-mono">{appointmentRef}</span> · {alertStatusNote || 'Alerts dispatched'}
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={whatsAppUrl || `https://wa.me/${DEXA_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-md"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={DEXA_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border-2 border-slate-900 bg-white text-slate-950 text-xs sm:text-sm font-extrabold"
                >
                  <Phone className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Call {DEXA_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {formError && (
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800">
                  {formError}
                </div>
              )}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5" htmlFor="dexa-panel-select">
                  Select DEXA Scan Panel
                </label>
                <select
                  id="dexa-panel-select"
                  value={selected?.id ?? ''}
                  onChange={(e) => {
                    const found = panels.find((p) => p.id === e.target.value);
                    if (found) setSelected(found);
                  }}
                  className={inputCls}
                >
                  {panels.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.badgeNumber}. {p.title} — ₹{formatDexaINR(p.offerPrice)} (MRP ₹{formatDexaINR(p.mrp)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-patient-name">
                    Patient Full Name *
                  </label>
                  <input
                    id="dexa-patient-name"
                    type="text"
                    required
                    placeholder="e.g. Sunita Deshmukh"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-patient-phone">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="dexa-patient-phone"
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-patient-age">
                    Age (Years)
                  </label>
                  <input
                    id="dexa-patient-age"
                    type="number"
                    min={5}
                    max={110}
                    placeholder="e.g. 54"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-patient-gender">
                    Gender
                  </label>
                  <select
                    id="dexa-patient-gender"
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className={inputCls}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-scan-date">
                    Preferred Date
                  </label>
                  <input
                    id="dexa-scan-date"
                    type="date"
                    min={minDate}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-scan-time">
                    Preferred Time
                  </label>
                  <input
                    id="dexa-scan-time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="dexa-notes">
                  City / Scan Site / Referral Notes
                </label>
                <input
                  id="dexa-notes"
                  type="text"
                  placeholder="e.g. Lumbar Spine & Hip / Previous fracture"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-600 text-white text-sm font-black shadow-md hover:opacity-95 transition"
              >
                <Calendar className="w-4 h-4 text-amber-200" aria-hidden="true" />
                <span>Confirm Appointment on WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
