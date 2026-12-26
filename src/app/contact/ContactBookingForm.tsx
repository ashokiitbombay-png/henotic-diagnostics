"use client";

import React, { useState, useEffect } from 'react';
import {
  Activity,
  Calendar,
  ChevronDown,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { submitClientBooking } from '@/lib/booking/submit-client-booking';
import { normalizePatientPhone } from '@/lib/validations/bookingSchema';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

export default function ContactBookingForm() {
  const [formData, setFormData] = useState({ name: '', mobile: '', test: '', center: '', date: '', time: '', website: '' });
  const [progress, setProgress] = useState(0);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const totalFields = 6;
    let filledFields = 0;
    if (formData.name.trim() !== '') filledFields++;
    if (formData.mobile.trim() !== '') filledFields++;
    if (formData.test.trim() !== '') filledFields++;
    if (formData.center.trim() !== '') filledFields++;
    if (formData.date.trim() !== '') filledFields++;
    if (formData.time.trim() !== '') filledFields++;
    setProgress(Math.round((filledFields / totalFields) * 100));
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setErrorMsg(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanPhone = normalizePatientPhone(formData.mobile);
    if (!cleanPhone) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile or international (+country code) number.');
      return;
    }
    void submitClientBooking({
      name: formData.name.trim(),
      phone: cleanPhone,
      service: formData.test,
      location: formData.center,
      date: formData.date,
      time: formData.time,
      website: formData.website,
      channel: 'contact_form',
      source: '/contact',
      sourcePagePath: '/contact',
      consentAcceptedAt: new Date().toISOString(),
    }).then((res) => {
      if (res.success) {
        setSubmittedRef(res.appointmentId || 'SENT');
      } else if (res.error) {
        setErrorMsg(res.error);
      }
    });
    const message = buildWhatsAppBookingMessage({
      title: 'NEW DIAGNOSTIC APPOINTMENT BOOKING REQUEST',
      serviceDetails: [
        { icon: '🔎', label: 'Enquiry Page', value: 'Contact Us Booking Portal' },
        { icon: '🔬', label: 'Selected Test', value: formData.test },
        { icon: '🏥', label: 'Preferred Center', value: formData.center },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: formData.name.trim() },
        { icon: '📞', label: 'Phone Number', value: cleanPhone },
        { icon: '📅', label: 'Preferred Date', value: formData.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: formData.time || 'Earliest available' },
      ],
      portalName: 'Portal',
    });
    window.open(buildWhatsAppSendUrl(message), '_blank', 'noopener,noreferrer');
  };

  const fieldCls =
    'w-full min-w-0 min-h-[50px] pl-12 pr-4 py-3 rounded-2xl bg-slate-50/85 hover:bg-white focus:bg-white border-[1.5px] border-slate-200/90 hover:border-[#b866d6]/50 focus:border-[#7379f0] focus:ring-4 focus:ring-[#ee72ae]/15 shadow-[inset_0_2px_4px_rgba(15,23,42,0.03),0_2px_10px_rgba(115,121,240,0.08)] focus:shadow-[0_10px_24px_-6px_rgba(115,121,240,0.28)] text-slate-900 font-semibold placeholder-slate-400 transition-all duration-200 outline-none text-base';

  return (
    <div className="relative w-full py-2">
      {/* Layer 1: Volumetric Header/Footer Ambient Back-Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 sm:-inset-4 rounded-[2.25rem] sm:rounded-[3rem] bg-[linear-gradient(135deg,rgba(238,114,174,0.50)_0%,rgba(168,85,247,0.38)_50%,rgba(115,121,240,0.50)_100%)] blur-2xl sm:blur-3xl opacity-80 pointer-events-none"
      />

      {/* Layer 2: Offset 3D Extrusion Backplate */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 sm:-bottom-3.5 inset-x-3 sm:inset-x-6 h-full rounded-[1.85rem] sm:rounded-[2.45rem] bg-header-footer-gradient opacity-35 pointer-events-none"
      />

      {/* Layer 3: Gradient Rim Bezel + Deep Multi-Stop 3D Drop Shadow */}
      <div className="relative p-[3px] sm:p-[4px] rounded-[1.75rem] sm:rounded-[2.35rem] bg-[linear-gradient(135deg,#ee72ae_0%,#b866d6_50%,#7379f0_100%)] shadow-[0_34px_75px_-16px_rgba(67,56,202,0.38),0_20px_42px_-12px_rgba(217,70,143,0.30),0_8px_18px_-6px_rgba(15,23,42,0.18)] transition-transform duration-500 hover:-translate-y-1">
        <div className="rounded-[1.6rem] sm:rounded-[2.15rem] bg-white/[0.97] backdrop-blur-2xl overflow-hidden ring-1 ring-white/80">

          {/* ── JEWEL GRADIENT HEADER BAR (MATCHED TO SITE HEADER/FOOTER) ── */}
          <div className="relative px-5 sm:px-7 pt-6 pb-5 bg-[linear-gradient(135deg,#be2a77_0%,#8646c8_48%,#4f56d9_100%)] text-white overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-16 -right-12 w-44 h-44 rounded-full bg-[#ee72ae]/35 blur-2xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.12] pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '18px 18px' }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[10px] font-black uppercase tracking-[0.15em] text-amber-200 mb-2">
                    <Sparkles size={11} /> 24/7 Priority Desk
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight drop-shadow-sm">
                    Secure Appointment
                  </h3>
                </div>
                <div className="shrink-0 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-3 py-1.5 text-center shadow-sm">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-white/80 block leading-none mb-0.5">
                    Ready
                  </span>
                  <span className="font-black text-lg sm:text-xl leading-none text-amber-200">
                    {progress}%
                  </span>
                </div>
              </div>

              {/* Header Progress Track */}
              <div className="w-full h-2.5 bg-black/25 rounded-full overflow-hidden p-0.5 border border-white/15">
                <div
                  className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-[#ffd6ec] via-white to-[#c7d2fe] shadow-[0_0_10px_rgba(255,255,255,0.65)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* ── PORCELAIN FORM BODY ── */}
          <form className="p-4 sm:p-7 space-y-4" onSubmit={handleWhatsAppSubmit}>
            <input type="text" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div className="space-y-1.5 min-w-0">
                <label htmlFor="contact-name" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1">
                  Patient Name *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7c3aed] group-focus-within:text-[#be2a77]">
                    <User size={17} />
                  </div>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Patient Name"
                    required
                    className={fieldCls}
                  />
                </div>
              </div>

              <div className="space-y-1.5 min-w-0">
                <label htmlFor="contact-mobile" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1">
                  Mobile Number *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7c3aed] group-focus-within:text-[#be2a77]">
                    <Phone size={17} />
                  </div>
                  <input
                    id="contact-mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-Digit Mobile"
                    required
                    className={fieldCls}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <label htmlFor="contact-test" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1">
                Select Diagnostic Test *
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7c3aed] group-focus-within:text-[#be2a77]">
                  <Activity size={17} />
                </div>
                <select
                  id="contact-test"
                  aria-label="Select Test Category"
                  name="test"
                  value={formData.test}
                  onChange={handleChange}
                  required
                  className={`${fieldCls} pr-10 appearance-none cursor-pointer`}
                >
                  <option value="" disabled>Select Test Name</option>
                  <option value="MRI Scan">MRI Scan</option>
                  <option value="CT Scan">CT Scan</option>
                  <option value="PET-CT Scan">PET-CT Whole Body Scan</option>
                  <option value="Sonography / Ultrasound">Sonography / Ultrasound</option>
                  <option value="Blood Test / Pathology">Blood Test / Pathology</option>
                  <option value="Health Checkup Package">Health Checkup Package</option>
                  <option value="DEXA Bone Scan">DEXA Bone Mineral Scan</option>
                  <option value="2D Echo / ECG">2D Echo / Cardiac ECG</option>
                  <option value="NIPT / Prenatal Screening">NIPT / Prenatal Screening</option>
                  <option value="Digital Mammography">Digital Mammography</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#7379f0]">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <label htmlFor="contact-center" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1">
                Nearest Center *
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7c3aed] group-focus-within:text-[#be2a77]">
                  <MapPin size={17} />
                </div>
                <select
                  id="contact-center"
                  aria-label="Select Nearest Center"
                  name="center"
                  value={formData.center}
                  onChange={handleChange}
                  required
                  className={`${fieldCls} pr-10 appearance-none cursor-pointer`}
                >
                  <option value="" disabled>Select Nearest Center</option>
                  <option value="Kharghar Center">Kharghar Center (Sector 15 Flagship)</option>
                  <option value="Panvel Center">Panvel Center</option>
                  <option value="Navi Mumbai (Main)">Navi Mumbai (Main)</option>
                  <option value="Vashi / Sanpada Center">Vashi / Sanpada Center</option>
                  <option value="Mumbai / Chembur Hub">Mumbai / Chembur Hub</option>
                  <option value="Thane / Kalyan Hub">Thane / Kalyan Hub</option>
                  <option value="Pune / PCMC Hub">Pune / PCMC Hub</option>
                  <option value="Free Home Sample Collection">Free Home Sample Collection</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#7379f0]">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div className="space-y-1.5 min-w-0">
                <label htmlFor="contact-date" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1">
                  Preferred Date *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7c3aed] group-focus-within:text-[#be2a77]">
                    <Calendar size={17} />
                  </div>
                  <input
                    id="contact-date"
                    aria-label="Select Date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className={`${fieldCls} cursor-pointer`}
                  />
                </div>
              </div>

              <div className="space-y-1.5 min-w-0">
                <label htmlFor="contact-time" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1">
                  Preferred Time *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7c3aed] group-focus-within:text-[#be2a77]">
                    <Clock size={17} />
                  </div>
                  <input
                    id="contact-time"
                    aria-label="Select Time"
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className={`${fieldCls} cursor-pointer`}
                  />
                </div>
              </div>
            </div>

            {errorMsg && (
              <p className="text-center text-xs sm:text-sm font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-2xl px-3 py-2.5" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-2 bg-gradient-to-r from-[#10b981] via-[#16a34a] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white font-black py-4 sm:py-[18px] px-6 rounded-2xl shadow-[0_18px_36px_-10px_rgba(5,150,105,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] hover:shadow-[0_22px_44px_-8px_rgba(5,150,105,0.68)] transform transition-all hover:-translate-y-0.5 active:translate-y-0.5 flex items-center justify-center gap-3 text-base sm:text-lg border-b-[4px] border-emerald-900/45 cursor-pointer"
            >
              <MessageCircle size={22} className="fill-current shrink-0" />
              <span>Confirm via WhatsApp</span>
            </button>

            {submittedRef && (
              <p className="text-center text-xs sm:text-sm font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-2xl px-3 py-2.5" role="status">
                Booking registered{submittedRef !== 'SENT' ? ` (Ref: ${submittedRef})` : ''}. Email &amp; WhatsApp alerts sent to our care team.
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] font-bold text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Lock size={12} className="text-[#7379f0]" /> 256-Bit Encrypted
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={12} className="text-[#d9468f]" /> Instant Email &amp; WhatsApp Confirmation
              </span>
              <span className="w-full text-center text-[10px] font-medium text-slate-400">
                By submitting, you consent to processing your booking request under our privacy policy (DPDP Act).
              </span>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
