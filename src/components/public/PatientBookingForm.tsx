'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  FileUp,
  Home,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

export interface PatientBookingFormProps {
  mode?: 'inline' | 'modal';
  isOpen?: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  defaultService?: string;
  defaultServiceSlug?: string;
  defaultCity?: string;
  defaultLocation?: string;
  defaultPincode?: string;
  defaultPrice?: number;
  collectionMode?: 'home' | 'center' | 'both';
  channel?: string;
  onSuccess?: (result: { appointmentId: string; id: string }) => void;
  className?: string;
}

const ALLOWED_ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf';
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function prettifySlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function inferFromPathname(pathname: string): {
  serviceSlug?: string;
  service?: string;
  city?: string;
} {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'services') {
    if (parts.length >= 4) {
      return {
        serviceSlug: parts[2],
        service: prettifySlug(parts[2]),
        city: prettifySlug(parts[3]),
      };
    }
    if (parts.length === 3) {
      return {
        serviceSlug: parts[2],
        service: prettifySlug(parts[2]),
      };
    }
    if (parts.length === 2) {
      return {
        serviceSlug: parts[1],
        service: prettifySlug(parts[1]),
      };
    }
  }
  return {};
}

interface AttributionSnapshot {
  pageUrl: string;
  source: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  fbclid: string;
}

export default function PatientBookingForm({
  mode = 'inline',
  isOpen = true,
  onClose,
  title = 'Book Diagnostic Test or Home Sample Pickup',
  subtitle = 'Zero-delay slot confirmation via WhatsApp & call from our NABL-accredited care desk.',
  defaultService = '',
  defaultServiceSlug = '',
  defaultCity = '',
  defaultLocation = '',
  defaultPincode = '',
  defaultPrice,
  collectionMode = 'both',
  channel = 'patient_booking_form',
  onSuccess,
  className = '',
}: PatientBookingFormProps) {
  const formId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [serviceSlug, setServiceSlug] = useState(defaultServiceSlug);
  const [city, setCity] = useState(defaultCity || defaultLocation);
  const [pincode, setPincode] = useState(defaultPincode);
  const [collectionType, setCollectionType] = useState(
    collectionMode === 'center' ? 'Center Visit' : 'Home Sample Collection',
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState('Morning (7 AM – 10 AM)');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot trap
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [attribution, setAttribution] = useState<AttributionSnapshot>({
    pageUrl: '',
    source: '',
    referrer: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmTerm: '',
    utmContent: '',
    gclid: '',
    fbclid: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<{
    appointmentId: string;
    prescriptionUploaded: boolean;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const sp = url.searchParams;
    const inferred = inferFromPathname(url.pathname);

    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate URL attribution post-mount
    setAttribution({
      pageUrl: url.href,
      source: url.pathname,
      referrer: document.referrer || '',
      utmSource: sp.get('utm_source') || '',
      utmMedium: sp.get('utm_medium') || '',
      utmCampaign: sp.get('utm_campaign') || '',
      utmTerm: sp.get('utm_term') || '',
      utmContent: sp.get('utm_content') || '',
      gclid: sp.get('gclid') || '',
      fbclid: sp.get('fbclid') || '',
    });

    if (!defaultService && inferred.service) {
      setService(inferred.service);
    }
    if (!defaultServiceSlug && inferred.serviceSlug) {
      setServiceSlug(inferred.serviceSlug);
    }
    if (!defaultCity && !defaultLocation && inferred.city) {
      setCity(inferred.city);
    }
  }, [defaultCity, defaultLocation, defaultService, defaultServiceSlug]);

  if (mode === 'modal' && !isOpen) return null;

  const validateAndAttachFile = (file: File | null) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type.toLowerCase())) {
      setError('Please upload a JPG, PNG, WEBP image or PDF prescription.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('Prescription file must be 10 MB or smaller.');
      return;
    }
    setError('');
    setPrescriptionFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedPhone = phone.trim();
    const indianDigits = trimmedPhone
      .replace(/\D/g, '')
      .replace(/^91(?=\d{10}$)/, '')
      .replace(/^0+(?=\d{10}$)/, '');
    const isValidIndian = /^[6-9]\d{9}$/.test(indianDigits);
    const intlCompact = /^(?:\+|00)/.test(trimmedPhone)
      ? trimmedPhone.replace(/[\s().-]+/g, '').replace(/^00/, '+')
      : '';
    const isValidNri = Boolean(
      intlCompact && !intlCompact.startsWith('+91') && /^\+[1-9]\d{7,14}$/.test(intlCompact),
    );
    if (name.trim().length < 2) {
      setError('Please enter the patient full name.');
      return;
    }
    if (!isValidIndian && !isValidNri) {
      setError('Please enter a valid 10-digit Indian mobile or international (+country code) number.');
      return;
    }
    const normalizedPhone = isValidIndian ? indianDigits : intlCompact;
    if (!service.trim()) {
      setError('Please specify the diagnostic test or package.');
      return;
    }
    if (pincode.trim() && !/^[1-9]\d{5}$/.test(pincode.trim())) {
      setError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setSubmitting(true);
    try {
      let res: Response;
      const fields: Record<string, string> = {
        name: name.trim(),
        phone: normalizedPhone,
        service: service.trim(),
        serviceSlug: serviceSlug.trim(),
        email: email.trim(),
        city: city.trim(),
        location: (defaultLocation || city).trim(),
        pincode: pincode.trim(),
        collectionType,
        date,
        time,
        notes: notes.trim(),
        channel,
        website,
        pageUrl: attribution.pageUrl,
        sourcePagePath: attribution.source,
        source: attribution.source,
        consentAcceptedAt: new Date().toISOString(),
        referrer: attribution.referrer,
        utmSource: attribution.utmSource,
        utmMedium: attribution.utmMedium,
        utmCampaign: attribution.utmCampaign,
        utmTerm: attribution.utmTerm,
        utmContent: attribution.utmContent,
        gclid: attribution.gclid,
        fbclid: attribution.fbclid,
      };
      if (typeof defaultPrice === 'number' && Number.isFinite(defaultPrice)) {
        fields.price = String(defaultPrice);
      }

      if (prescriptionFile) {
        const fd = new FormData();
        Object.entries(fields).forEach(([k, v]) => {
          if (v !== '' || k === 'website') fd.append(k, v);
        });
        fd.append('prescription', prescriptionFile);
        res = await fetch('/api/leads/submit', { method: 'POST', body: fd });
      } else {
        res = await fetch('/api/leads/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(fields),
        });
      }

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        setError(data?.error || 'Could not submit your booking request. Please call 088793 27184.');
        return;
      }

      setConfirmation({
        appointmentId: data.appointmentId || 'HN-CONFIRMED',
        prescriptionUploaded: Boolean(data.prescriptionUploaded),
      });
      onSuccess?.({ appointmentId: data.appointmentId || '', id: data.id || '' });
    } catch {
      setError('Network error while submitting. Please try again or call 088793 27184.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setPrescriptionFile(null);
    setError('');
  };

  const todayIst = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

  const innerContent = (
    <div
      className={`relative rounded-[2rem] bg-white border border-purple-100 shadow-xl overflow-hidden ${className}`}
    >
      <div className="bg-gradient-to-r from-indigo-900 via-purple-800 to-fuchsia-700 px-6 py-5 text-white flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-purple-200 mb-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Priority Booking Desk · 24/7 Support
          </span>
          <h3 className="text-lg sm:text-xl font-black leading-tight">{title}</h3>
          <p className="text-xs text-purple-100/90 mt-1">{subtitle}</p>
        </div>
        {mode === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="shrink-0 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {confirmation ? (
        <div className="p-6 sm:p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-xl font-black text-slate-950">Booking Request Received!</h4>
            <p className="text-sm text-slate-600 mt-1">
              Our care coordinator will confirm your slot shortly on{' '}
              <span className="font-bold text-slate-900">{phone}</span>.
            </p>
          </div>
          <div className="inline-flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
              Appointment Reference ID
            </span>
            <span className="text-2xl font-black font-mono text-emerald-950 tracking-wide">
              {confirmation.appointmentId}
            </span>
            {confirmation.prescriptionUploaded && (
              <span className="text-[11px] font-bold text-emerald-700 mt-1">
                Prescription attached securely
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppSendUrl(
                buildWhatsAppBookingMessage({
                  title: 'NEW DIAGNOSTIC APPOINTMENT BOOKING REQUEST',
                  serviceDetails: [
                    { icon: '🆔', label: 'Booking Reference', value: confirmation.appointmentId },
                    { icon: '🔬', label: 'Selected Test / Service', value: service },
                    {
                      icon: '💰',
                      label: 'Indicative Price',
                      value: formatWhatsAppPrice(defaultPrice),
                    },
                    { icon: '🏠', label: 'Sample Collection', value: collectionType },
                  ],
                  patientDetails: [
                    { icon: '👤', label: 'Patient Name', value: name.trim() },
                    { icon: '📞', label: 'Phone Number', value: phone.trim() },
                    { icon: '📧', label: 'Email', value: email.trim() },
                    { icon: '📅', label: 'Preferred Date', value: date || 'Earliest available' },
                    { icon: '⏰', label: 'Preferred Time', value: time || 'Earliest available' },
                    {
                      icon: '📍',
                      label: 'Address / Area',
                      value: [city.trim(), pincode.trim() ? `PIN ${pincode.trim()}` : '']
                        .filter(Boolean)
                        .join(', '),
                    },
                    {
                      icon: '📝',
                      label: 'Notes',
                      value: [
                        notes.trim(),
                        confirmation.prescriptionUploaded ? 'Prescription uploaded securely' : '',
                      ]
                        .filter(Boolean)
                        .join(' | '),
                    },
                  ],
                  portalName: 'Portal',
                }),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
            >
              Chat on WhatsApp
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              Book Another Test
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4" noValidate>
          {/* Hidden anti-spam honeypot field */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor={`${formId}-name`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                Patient Full Name *
              </label>
              <input
                id={`${formId}-name`}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Deshmukh"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor={`${formId}-phone`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                10-Digit Mobile (WhatsApp) *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id={`${formId}-phone`}
                  type="tel"
                  required
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor={`${formId}-service`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                Test / Scan / Package *
              </label>
              <input
                id={`${formId}-service`}
                type="text"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                placeholder="e.g. Whole Exome Sequencing"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor={`${formId}-email`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                Email (Optional)
              </label>
              <input
                id={`${formId}-email`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="for digital PDF report"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2">
              <label
                htmlFor={`${formId}-city`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                City / Locality
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id={`${formId}-city`}
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Kharghar, Navi Mumbai"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-pin`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                PIN Code
              </label>
              <input
                id={`${formId}-pin`}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="410210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm font-mono outline-none transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor={`${formId}-collection`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                Visit Type
              </label>
              <div className="relative">
                <Home className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <select
                  id={`${formId}-collection`}
                  value={collectionType}
                  onChange={(e) => setCollectionType(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
                >
                  {collectionMode !== 'center' && (
                    <option value="Home Sample Collection">Home Sample Pickup</option>
                  )}
                  <option value="Center Visit">In-Center Visit</option>
                  {collectionMode !== 'center' && (
                    <option value="Hospital / Ward Pickup">Hospital / Ward Pickup</option>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-date`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                Preferred Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id={`${formId}-date`}
                  type="date"
                  min={todayIst}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-time`}
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
              >
                Time Window
              </label>
              <select
                id={`${formId}-time`}
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition"
              >
                <option>Morning (7 AM – 10 AM)</option>
                <option>Late Morning (10 AM – 1 PM)</option>
                <option>Afternoon (1 PM – 5 PM)</option>
                <option>Evening (5 PM – 9 PM)</option>
                <option>Urgent / Call Now</option>
              </select>
            </div>
          </div>

          {/* Optional Prescription Drag & Drop Upload */}
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1">
              Doctor Prescription (Optional · Private &amp; Encrypted)
            </span>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                validateAndAttachFile(e.dataTransfer.files?.[0] || null);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`rounded-2xl border-2 border-dashed px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer transition ${
                dragActive
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-slate-200 bg-slate-50/70 hover:border-purple-300'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                aria-label="Upload prescription file"
                accept={ALLOWED_ACCEPT}
                onChange={(e) => validateAndAttachFile(e.target.files?.[0] || null)}
                className="hidden"
              />
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                  {prescriptionFile ? <FileUp className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {prescriptionFile
                      ? prescriptionFile.name
                      : 'Tap or drag prescription (JPG, PNG, WEBP, PDF ≤ 10 MB)'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {prescriptionFile
                      ? `${Math.round(prescriptionFile.size / 1024)} KB attached`
                      : 'Stored privately — accessible only to authorized clinical staff.'}
                  </p>
                </div>
              </div>
              {prescriptionFile && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPrescriptionFile(null);
                  }}
                  aria-label="Remove prescription"
                  className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${formId}-notes`}
              className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1"
            >
              Notes / Special Instructions (Optional)
            </label>
            <textarea
              id={`${formId}-notes`}
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Patient age, fasting preference, landmark, or clinical note..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-purple-500 text-sm outline-none transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-emerald-600 hover:from-purple-800 hover:to-emerald-700 text-white font-black text-sm shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting Booking Request...
              </>
            ) : (
              <>
                Confirm Booking Request
                {typeof defaultPrice === 'number' && defaultPrice > 0
                  ? ` · ₹${defaultPrice.toLocaleString('en-IN')}`
                  : ''}
              </>
            )}
          </button>

          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>NABL &amp; ISO 15189 · By submitting, you consent to DPDP-compliant booking processing</span>
          </p>
        </form>
      )}
    </div>
  );

  if (mode === 'modal') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget && onClose) onClose();
        }}
      >
        <div className="w-full max-w-xl my-auto">{innerContent}</div>
      </div>
    );
  }

  return innerContent;
}
