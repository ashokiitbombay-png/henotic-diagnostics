'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import type { AllergyLocationContext, AllergyPanel } from '@/config/allergy-test';
import {
  ALLERGY_PHONE_DISPLAY,
  ALLERGY_PHONE_HREF,
  ALLERGY_WHATSAPP_NUMBER,
  formatAllergyINR,
} from '@/config/allergy-test';
import { useModalA11y } from '@/components/health-checkup/useModalA11y';
import { formatPreferredTime12h, submitClientBooking } from '@/lib/booking/submit-client-booking';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

interface AllergyBookingModalProps {
  open: boolean;
  panels: AllergyPanel[];
  initialPanel: AllergyPanel | null;
  pageKeyword: string;
  locationContext?: AllergyLocationContext;
  onClose: () => void;
}

const EMPTY_FORM = {
  name: '',
  phone: '',
  age: '',
  gender: 'Female',
  date: '',
  time: '',
  collectionMode: 'Free Home Sample Collection',
  notes: '',
};

/** Accessible Mobile-First Allergy Booking Modal dispatching Gmail/WhatsApp server alerts + WhatsApp summary. */
export default function AllergyBookingModal({
  open,
  panels,
  initialPanel,
  pageKeyword,
  locationContext,
  onClose,
}: AllergyBookingModalProps) {
  const ref = useModalA11y<HTMLDivElement>(open, onClose);
  const [selected, setSelected] = useState<AllergyPanel | null>(initialPanel);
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
      collectionType: formData.collectionMode,
      age: formData.age || undefined,
      gender: formData.gender || undefined,
      notes: formData.notes || undefined,
      channel: 'allergy_modal',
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
      title: 'NEW ALLERGY BLOOD TEST BOOKING REQUEST',
      serviceDetails: [
        {
          icon: '🔎',
          label: 'Enquiry Page',
          value: `${pageKeyword}${defaultLocationText ? ` (${defaultLocationText})` : ''}`,
        },
        { icon: '🧪', label: 'Selected Panel', value: selected.title },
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
        { icon: '🏠', label: 'Sample Collection', value: formData.collectionMode },
        { icon: '📝', label: 'Address / Notes', value: formData.notes.trim() },
      ],
      portalName: 'Allergy Portal',
    });

    const waLink = buildWhatsAppSendUrl(message, ALLERGY_WHATSAPP_NUMBER);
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
        aria-labelledby="allergy-booking-title"
        className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl border border-purple-100 overflow-hidden max-h-[92vh] flex flex-col hc-fade-zoom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-900 text-white flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              No Fasting • Free Home Collection
            </span>
            <h3 id="allergy-booking-title" className="text-lg sm:text-xl font-black mt-0.5">
              Book {pageKeyword}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeAndReset}
            className="min-h-[44px] min-w-[44px] p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition flex items-center justify-center"
            aria-label="Close booking form"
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
              <h4 className="text-xl font-black text-slate-950">Allergy Booking Request Ready!</h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Your Allergy Blood Test summary for <strong>{selected?.title}</strong> (₹
                {selected ? formatAllergyINR(selected.offerPrice) : ''}) has been sent to our Coordination Desk.
              </p>
              {appointmentRef && (
                <div className="inline-block bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800">
                  Ref: <span className="font-mono">{appointmentRef}</span> · {alertStatusNote || 'Alerts dispatched'}
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={whatsAppUrl || `https://wa.me/${ALLERGY_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-md"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={ALLERGY_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border-2 border-slate-900 bg-white text-slate-950 text-xs sm:text-sm font-extrabold"
                >
                  <Phone className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Call {ALLERGY_PHONE_DISPLAY}</span>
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
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5" htmlFor="allergy-panel-select">
                  Select Allergy Panel
                </label>
                <select
                  id="allergy-panel-select"
                  value={selected?.id ?? ''}
                  onChange={(e) => {
                    const found = panels.find((p) => p.id === e.target.value);
                    if (found) setSelected(found);
                  }}
                  className={inputCls}
                >
                  {panels.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.badgeNumber}. {p.title} — ₹{formatAllergyINR(p.offerPrice)} (MRP ₹{formatAllergyINR(p.mrp)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-patient-name">
                    Patient Full Name *
                  </label>
                  <input
                    id="allergy-patient-name"
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-patient-phone">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="allergy-patient-phone"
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
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-patient-age">
                    Age (Years)
                  </label>
                  <input
                    id="allergy-patient-age"
                    type="number"
                    min={1}
                    max={110}
                    placeholder="e.g. 28"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-patient-gender">
                    Gender
                  </label>
                  <select
                    id="allergy-patient-gender"
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className={inputCls}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Child">Child</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-patient-date">
                    Preferred Date
                  </label>
                  <input
                    id="allergy-patient-date"
                    type="date"
                    min={minDate}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-patient-time">
                    Preferred Time
                  </label>
                  <input
                    id="allergy-patient-time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-collection-mode">
                  Sample Collection Mode
                </label>
                <select
                  id="allergy-collection-mode"
                  value={formData.collectionMode}
                  onChange={(e) => setFormData({ ...formData, collectionMode: e.target.value })}
                  className={inputCls}
                >
                  <option value="Free Home Sample Collection">Free Home Sample Collection</option>
                  <option value="Walk-In at Sector 15, Kharghar Lab">Walk-In at Sector 15, Kharghar Lab</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1" htmlFor="allergy-notes">
                  Symptoms / Address / Landmark (Optional)
                </label>
                <textarea
                  id="allergy-notes"
                  rows={2}
                  placeholder="e.g. Sneezing & hives; Sector 15 Kharghar home pickup..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3.5 rounded-xl bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-600 hover:opacity-95 text-white text-sm font-black shadow-lg transition"
              >
                <Calendar className="w-4 h-4 text-amber-200" aria-hidden="true" />
                <span>Confirm Appointment &amp; Get WhatsApp Summary</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
