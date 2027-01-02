'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Calendar, CircleCheck, X } from 'lucide-react';
import { buildPayOnlineUrl } from '@/config/payment';
import type { HealthPackage } from '@/config/health-checkup';
import { LAB_PHONE_DISPLAY, LAB_PHONE_TEL, LAB_WHATSAPP_NUMBER, formatINR } from '@/config/health-checkup';
import { useModalA11y } from './useModalA11y';
import { formatPreferredTime12h, submitClientBooking } from '@/lib/booking/submit-client-booking';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

interface BookingModalProps {
  open: boolean;
  packages: HealthPackage[];
  initialPackage: HealthPackage | null;
  pageKeyword: string;
  onClose: () => void;
}

const EMPTY_FORM = { name: '', phone: '', email: '', date: '', time: '', address: '', homeVisit: true };

/**
 * Appointment request modal. Records zero-drop lead & server alerts (Email + WhatsApp)
 * and opens a pre-filled WhatsApp confirmation link to the lab helpline.
 */
export default function BookingModal({ open, packages, initialPackage, pageKeyword, onClose }: BookingModalProps) {
  const ref = useModalA11y<HTMLDivElement>(open, onClose);
  const [selected, setSelected] = useState<HealthPackage | null>(initialPackage);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [success, setSuccess] = useState(false);
  const [appointmentRef, setAppointmentRef] = useState<string | null>(null);
  const [alertStatusNote, setAlertStatusNote] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState('');
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset modal state when dialog opens
      setSelected(initialPackage ?? packages[0] ?? null);
      setSuccess(false);
      setAppointmentRef(null);
      setAlertStatusNote(null);
      setFormError(null);
      setWaUrl('');
      // Local date (YYYY-MM-DD) computed on the client to avoid hydration drift.
      const now = new Date();
      setMinDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    }
  }, [open, initialPackage, packages]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    if (!formData.name.trim() || !formData.phone.trim() || !selected) return;
    const cleanPhone = normalizeIndianMobile(formData.phone);
    if (!cleanPhone) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const formattedTime = formatPreferredTime12h(formData.time);

    void submitClientBooking({
      name: formData.name.trim(),
      phone: cleanPhone,
      email: formData.email || undefined,
      service: `${pageKeyword} — ${selected.title}`,
      location: formData.address || 'Kharghar / Home Collection',
      date: formData.date || undefined,
      time: formattedTime || undefined,
      price: selected.offerPrice,
      collectionType: formData.homeVisit ? '24/7 Home Sample Pickup' : 'Visit Center',
      channel: 'health_checkup_modal',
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
      title: 'NEW HEALTH CHECKUP BOOKING REQUEST',
      serviceDetails: [
        { icon: '🔎', label: 'Enquiry Page', value: pageKeyword },
        { icon: '📦', label: 'Package', value: `${selected.title} (${selected.totalTests} Tests)` },
        {
          icon: '💰',
          label: 'Special Package Price',
          value: formatWhatsAppPrice(selected.offerPrice, selected.mrp),
        },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: formData.name.trim() },
        { icon: '📞', label: 'Phone Number', value: formData.phone.trim() },
        { icon: '📧', label: 'Email', value: formData.email.trim() },
        { icon: '📅', label: 'Preferred Date', value: formData.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: formattedTime || 'Earliest available' },
        {
          icon: '🏠',
          label: 'Sample Collection',
          value: formData.homeVisit ? '24/7 Home Sample Pickup' : 'Visit Center',
        },
        { icon: '📍', label: 'Address', value: formData.address.trim() },
      ],
      portalName: 'Portal',
    });

    const link = buildWhatsAppSendUrl(message, LAB_WHATSAPP_NUMBER);
    setWaUrl(link);
    setSuccess(true);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const closeAndReset = () => {
    setFormData(EMPTY_FORM);
    setSuccess(false);
    setAppointmentRef(null);
    setAlertStatusNote(null);
    setFormError(null);
    onClose();
  };

  const inputCls = 'w-full text-sm rounded-xl border border-gray-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-600';

  return (
    <div className="fixed inset-0 z-[110] overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeAndReset}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hc-booking-title"
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[92vh] flex flex-col hc-fade-zoom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative shrink-0">
          <button
            type="button"
            onClick={closeAndReset}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Close booking form"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-full mb-2">
            <Calendar className="w-3 h-3" aria-hidden="true" />
            <span>Instant Slot Confirmation</span>
          </div>
          <h2 id="hc-booking-title" className="text-xl font-black">Book {pageKeyword}</h2>
          {selected && (
            <p className="text-xs text-gray-300 mt-1">
              Selected: <span className="font-bold text-white uppercase">{selected.title}</span> (₹{formatINR(selected.offerPrice)})
            </p>
          )}
        </div>

        {success ? (
          <div className="p-8 text-center space-y-4" role="status">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CircleCheck className="w-9 h-9" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-black text-gray-900">Appointment Request Prepared!</h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto leading-relaxed">
              Your request has been structured for our WhatsApp helpline <span className="font-bold text-gray-900">{LAB_PHONE_DISPLAY}</span>. Tap send in WhatsApp to confirm.
            </p>
            {appointmentRef && (
              <div className="inline-block bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800">
                Ref: <span className="font-mono">{appointmentRef}</span> · {alertStatusNote || 'Alerts dispatched'}
              </div>
            )}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={waUrl || `https://wa.me/${LAB_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg shadow-emerald-600/30 transition-all"
              >
                💬 Open &amp; Send on WhatsApp
              </a>
              <Link
                prefetch={false}
                href={buildPayOnlineUrl({
                  amount: selected?.offerPrice,
                  service: selected?.title || pageKeyword,
                  name: formData.name,
                  phone: formData.phone,
                  email: formData.email,
                  ref: appointmentRef || undefined,
                })}
                className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-600/20 transition-all"
              >
                Pay Online Now {selected ? `(₹${formatINR(selected.offerPrice)} · UPI / Bank)` : '(UPI / Bank)'}
              </Link>
              <button type="button" onClick={closeAndReset} className="py-2.5 px-4 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition">
                Close Window
              </button>
            </div>
            <p className="pt-2 text-xs font-semibold text-purple-700">
              Priority Helpline: <a href={LAB_PHONE_TEL} className="underline font-bold">{LAB_PHONE_DISPLAY}</a>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
            {formError && (
              <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800">
                {formError}
              </div>
            )}
            <div>
              <label htmlFor="hc-package" className="block text-xs font-bold text-gray-700 uppercase mb-1">Select / Switch Package</label>
              <select
                id="hc-package"
                value={selected?.id ?? ''}
                onChange={(e) => setSelected(packages.find((p) => p.id === e.target.value) ?? null)}
                className="w-full text-sm font-semibold rounded-xl border border-gray-300 px-3 py-2.5 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.totalTests} Tests) – ₹{formatINR(p.offerPrice)} (MRP ₹{formatINR(p.mrp)})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="hc-name" className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name *</label>
                <input id="hc-name" type="text" required autoComplete="name" placeholder="e.g. Rahul Sharma" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label htmlFor="hc-phone" className="block text-xs font-bold text-gray-700 uppercase mb-1">Contact Number *</label>
                <input id="hc-phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9+\s\-]{10,15}" placeholder="e.g. 9876543210" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputCls} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="hc-date" className="block text-xs font-bold text-gray-700 uppercase mb-1">Preferred Date</label>
                <input id="hc-date" type="date" min={minDate || undefined} value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label htmlFor="hc-time" className="block text-xs font-bold text-gray-700 uppercase mb-1">Preferred Time</label>
                <input id="hc-time" type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="hc-email" className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address (Optional)</label>
              <input id="hc-email" type="email" autoComplete="email" placeholder="For digital reports" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputCls} />
            </div>

            <div>
              <label htmlFor="hc-address" className="block text-xs font-bold text-gray-700 uppercase mb-1">Sample Collection Address</label>
              <textarea id="hc-address" rows={2} autoComplete="street-address" placeholder="Enter full address for 24/7 home collection..." value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className={`${inputCls} resize-none`} />
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-purple-50 text-xs font-semibold text-purple-900 border border-purple-100">
              <input type="checkbox" id="hc-homeVisit" checked={formData.homeVisit} onChange={(e) => setFormData({ ...formData, homeVisit: e.target.checked })} className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4 cursor-pointer" />
              <label htmlFor="hc-homeVisit" className="cursor-pointer">Confirm Free 24/7 Home Sample Pickup</label>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button type="button" onClick={closeAndReset} className="py-2.5 px-4 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition">
                Cancel
              </button>
              <button type="submit" className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 active:scale-[0.98] transition-all">
                Book &amp; Send to WhatsApp {selected ? `(₹${formatINR(selected.offerPrice)})` : ''}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
