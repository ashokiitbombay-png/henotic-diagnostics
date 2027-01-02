'use client';

import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Home, MessageCircle, X } from 'lucide-react';
import type { WesLocationContext, WesPanel } from '@/config/wes-test';
import {
  WES_BOOKING_TIME_SLOT_GROUPS,
  WES_WHATSAPP_NUMBER,
  formatWesINR,
} from '@/config/wes-test';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

interface WesBookingModalProps {
  open: boolean;
  panels: WesPanel[];
  initialPanel: WesPanel | null;
  pageKeyword: string;
  locationContext?: WesLocationContext;
  onClose: () => void;
}

export default function WesBookingModal({
  open,
  panels,
  initialPanel,
  pageKeyword,
  locationContext,
  onClose,
}: WesBookingModalProps) {
  const defaultPanel = initialPanel ?? panels[0];
  const [selectedPanelId, setSelectedPanelId] = useState(defaultPanel?.id ?? '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [clinicalIndication, setClinicalIndication] = useState('Pediatric Neurology / Developmental Delay');
  const [date, setDate] = useState('');
  const [activeGroupIdx, setActiveGroupIdx] = useState(1);
  const [slot, setSlot] = useState('09:30 AM (Morning)');
  const [homeVisit, setHomeVisit] = useState(true);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync initialPanel prop when modal opens
    if (initialPanel) setSelectedPanelId(initialPanel.id);
    if (locationContext?.locationName) {
      setAddress(
        `${locationContext.locationName}${locationContext.pincode ? `, PIN ${locationContext.pincode}` : ''}`,
      );
    }
    setSubmittedWaUrl('');
    setError('');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, initialPanel, locationContext, onClose]);

  if (!open) return null;

  const activePanel = panels.find((p) => p.id === selectedPanelId) ?? panels[0];
  const activeGroup = WES_BOOKING_TIME_SLOT_GROUPS[activeGroupIdx] ?? WES_BOOKING_TIME_SLOT_GROUPS[1];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter patient / proband full name.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setSubmitting(true);

    const waMsg = buildWhatsAppBookingMessage({
      title: 'NEW WHOLE EXOME SEQUENCING (WES) BOOKING REQUEST',
      serviceDetails: [
        {
          icon: '🔎',
          label: 'Enquiry Page',
          value: locationContext?.locationName
            ? `${pageKeyword} (${locationContext.locationName})`
            : pageKeyword,
        },
        { icon: '🧬', label: 'Selected Panel', value: activePanel?.title || pageKeyword },
        {
          icon: '💰',
          label: 'Special Package Price',
          value: formatWhatsAppPrice(activePanel?.offerPrice, activePanel?.mrp),
        },
        { icon: '⏳', label: 'Turnaround', value: activePanel?.tat },
        { icon: '🩺', label: 'Clinical Indication', value: clinicalIndication },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: name.trim() },
        { icon: '📞', label: 'Phone Number', value: cleanPhone },
        { icon: '📅', label: 'Preferred Date', value: date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: slot },
        {
          icon: '🏠',
          label: 'Sample Collection',
          value: homeVisit ? '24/7 Home EDTA / Saliva Pickup' : 'Visit Kharghar Molecular Lab',
        },
        { icon: '📍', label: 'Address', value: address.trim() },
        { icon: '📝', label: 'Clinical Notes', value: notes.trim() },
      ],
      portalName: 'Genetics Portal',
    });

    const waUrl = buildWhatsAppSendUrl(waMsg, WES_WHATSAPP_NUMBER);

    try {
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          service: activePanel?.title || pageKeyword,
          location: address || locationContext?.locationName || 'Kharghar, Navi Mumbai',
          date: date || undefined,
          time: slot,
          price: activePanel?.offerPrice,
          collectionType: homeVisit ? 'Home Collection' : 'Lab Visit',
          channel: 'wes_modal',
          source: pageKeyword,
        }),
      });
    } catch {
      // Non-fatal: still provide instant WhatsApp confirmation
    } finally {
      setSubmitting(false);
      setSubmittedWaUrl(waUrl);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wes-booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-white shadow-2xl border border-purple-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-100 px-5 py-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">24/7 Molecular Genetics Desk</p>
            <h3 id="wes-booking-modal-title" className="text-lg font-black text-slate-950">
              Book {pageKeyword}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submittedWaUrl ? (
            <div className="text-center space-y-4 py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-black text-slate-950">Booking Request Received!</h4>
              <p className="text-sm text-slate-600">
                Our Molecular Genetics coordinator will call you shortly to confirm your EDTA sample pickup and HPO clinical intake.
              </p>
              <a
                href={submittedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Details on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="wes-booking-panel" className="block text-xs font-extrabold text-slate-700 mb-1">Select WES Panel</label>
                <select
                  id="wes-booking-panel"
                  value={selectedPanelId}
                  onChange={(e) => setSelectedPanelId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900"
                >
                  {panels.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} — ₹{formatWesINR(p.offerPrice)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wes-booking-name" className="block text-xs font-extrabold text-slate-700 mb-1">Patient / Proband Name *</label>
                  <input
                    id="wes-booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="wes-booking-phone" className="block text-xs font-extrabold text-slate-700 mb-1">Mobile Number *</label>
                  <input
                    id="wes-booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wes-booking-indication" className="block text-xs font-extrabold text-slate-700 mb-1">Clinical Indication</label>
                  <select
                    id="wes-booking-indication"
                    value={clinicalIndication}
                    onChange={(e) => setClinicalIndication(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs sm:text-sm"
                  >
                    <option>Pediatric Neurology / Developmental Delay</option>
                    <option>Suspected Mitochondrial / Metabolic Disorder</option>
                    <option>Prenatal Structural Anomaly (Fetal WES)</option>
                    <option>Cardiomyopathy / Renal / Retinal Disorder</option>
                    <option>Recurrent Pregnancy Loss / Family Planning</option>
                    <option>Adult-Onset Hereditary Condition</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="wes-booking-date" className="block text-xs font-extrabold text-slate-700 mb-1">Preferred Date</label>
                  <input
                    id="wes-booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Preferred Time Window</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {WES_BOOKING_TIME_SLOT_GROUPS.map((g, i) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setActiveGroupIdx(i);
                        setSlot(`${g.slots[0]} (${g.shortLabel})`);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        activeGroupIdx === i
                          ? 'bg-purple-700 text-white border-purple-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {g.shortLabel}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeGroup.slots.map((s) => {
                    const label = `${s} (${activeGroup.shortLabel})`;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(label)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                          slot === label
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={homeVisit}
                  onChange={(e) => setHomeVisit(e.target.checked)}
                  className="rounded border-slate-300 text-purple-700"
                />
                <Home className="w-4 h-4 text-emerald-600" />
                <span>Request 24/7 Cold-Chain Home EDTA Blood Pickup</span>
              </label>

              <div>
                <label htmlFor="wes-booking-address" className="block text-xs font-extrabold text-slate-700 mb-1">Locality / PIN Code / Address</label>
                <input
                  id="wes-booking-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Area, landmark, PIN code"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Clinical Notes (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Prior genetic reports, Trio family details, etc."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              {error && <p className="text-xs font-bold text-rose-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] rounded-2xl bg-gradient-to-r from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900 text-white font-extrabold text-sm shadow-lg disabled:opacity-60"
              >
                <Calendar className="w-4 h-4" />
                <span>{submitting ? 'Submitting…' : `Confirm Booking — ₹${formatWesINR(activePanel?.offerPrice ?? 40000)}`}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
