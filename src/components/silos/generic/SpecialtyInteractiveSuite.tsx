'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CreditCard,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

export interface SpecialtySuiteServiceItem {
  slug: string;
  displayName: string;
  tagline: string;
  sampleOrModality: string;
  reportTat: string;
  snomedCode: string;
  snomedSystem: string;
  henoticPrice: number;
  marketPrice: number;
  savingsPct: number;
  href: string;
}

export interface SpecialtySuiteProps {
  categorySlug: string;
  categoryTitle: string;
  collectionMode: 'home' | 'center' | 'both';
  services: SpecialtySuiteServiceItem[];
  prepProtocolCards: Array<{ title: string; detail: string }>;
  clinicalReviewer: { name: string; credentials: string; role: string };
}

type SortMode = 'recommended' | 'price-asc' | 'price-desc';

const CDN = 'https://cdn.henoticdiagnostics.com';

const GOVERNANCE_LEADERS = [
  {
    name: 'Dr. Prathibha Patil',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB, FRCR (UK)',
    registration: 'MMC Reg. 61719',
    role: 'Lead Consultant Radiologist & Imaging QA',
    image: `${CDN}/Leadership/dr-pratibha-patil-radiologist.webp`,
  },
  {
    name: 'Dr. Siddharth Sonkamble',
    degrees: 'MBBS, MD (Medicine · Gold Medalist), DM, FSCAI',
    registration: 'MMC Reg. 2008/04/1294',
    role: 'Chief Medical Director & NABL/ISO Governance',
    image: `${CDN}/Doctors/Dr-siddharth-sonkamble-seo-optimized%20(1).webp`,
  },
];

const ACCREDITATIONS = [
  {
    name: 'NABL Accredited Partner Network',
    scope: 'ISO 15189 Medical Labs',
    logo: `${CDN}/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp`,
  },
  {
    name: 'ISO 9001:2015 Certified',
    scope: 'Audited Quality SOPs',
    logo: `${CDN}/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp`,
  },
  {
    name: 'PCPNDT Compliant',
    scope: 'Registered Diagnostic Oversight',
    logo: `${CDN}/Accreditation%20Logos/pcpndt-certified-henotic-diagnsotics-kharghar.webp`,
  },
];

const TIME_SLOTS = [
  '07:30 AM',
  '09:00 AM',
  '10:30 AM',
  '12:30 PM',
  '02:30 PM',
  '04:30 PM',
  '06:30 PM',
  '08:00 PM',
];

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function SpecialtyInteractiveSuite({
  categorySlug,
  categoryTitle,
  collectionMode,
  services,
  prepProtocolCards,
  clinicalReviewer,
}: SpecialtySuiteProps) {
  const [query, setQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('recommended');
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [checkedPrep, setCheckedPrep] = useState<string[]>([]);

  // Booking Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalServiceLabel, setModalServiceLabel] = useState('');
  const [modalServiceSlug, setModalServiceSlug] = useState('');
  const [modalOfferPrice, setModalOfferPrice] = useState<number>(0);
  const [modalMrp, setModalMrp] = useState<number>(0);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [locationText, setLocationText] = useState('');
  const [pincode, setPincode] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('09:00 AM');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? services.filter((s) =>
          `${s.displayName} ${s.tagline} ${s.sampleOrModality} ${s.snomedCode} ${s.snomedSystem}`
            .toLowerCase()
            .includes(q),
        )
      : services;

    if (sortMode === 'price-asc') {
      return [...matched].sort((a, b) => a.henoticPrice - b.henoticPrice);
    }
    if (sortMode === 'price-desc') {
      return [...matched].sort((a, b) => b.henoticPrice - a.henoticPrice);
    }
    return matched;
  }, [query, services, sortMode]);

  const selectedItems = useMemo(
    () => services.filter((s) => selectedSlugs.includes(s.slug)),
    [services, selectedSlugs],
  );

  const totalOffer = useMemo(
    () => selectedItems.reduce((sum, s) => sum + s.henoticPrice, 0),
    [selectedItems],
  );
  const totalMrp = useMemo(
    () => selectedItems.reduce((sum, s) => sum + s.marketPrice, 0),
    [selectedItems],
  );
  const totalSavings = Math.max(0, totalMrp - totalOffer);

  const toggleQuote = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const togglePrep = (title: string) => {
    setCheckedPrep((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    );
  };

  const openSingleBooking = (svc: SpecialtySuiteServiceItem) => {
    setModalServiceLabel(svc.displayName);
    setModalServiceSlug(svc.slug);
    setModalOfferPrice(svc.henoticPrice);
    setModalMrp(svc.marketPrice);
    setSubmitError(null);
    setSubmittedWaUrl(null);
    setModalOpen(true);
  };

  const openQuoteBooking = () => {
    if (selectedItems.length === 0) return;
    setModalServiceLabel(
      selectedItems.length === 1
        ? selectedItems[0].displayName
        : `${selectedItems.length} ${categoryTitle} Tests`,
    );
    setModalServiceSlug(selectedItems.map((i) => i.slug).join(',').slice(0, 150));
    setModalOfferPrice(totalOffer);
    setModalMrp(totalMrp);
    setSubmitError(null);
    setSubmittedWaUrl(null);
    setModalOpen(true);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (patientName.trim().length < 2) {
      setSubmitError('Please enter patient name (minimum 2 characters).');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setSubmitError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const collectionLabel =
        collectionMode === 'home'
          ? 'Home Sample Collection'
          : collectionMode === 'center'
            ? 'In-Center Scheduled Visit'
            : 'Home Pickup / In-Center Visit';

      const payload = {
        name: patientName.trim(),
        phone: digits,
        service: modalServiceLabel,
        serviceSlug: modalServiceSlug,
        location: locationText.trim() || undefined,
        pincode: pincode.trim() || undefined,
        date: preferredDate || undefined,
        time: preferredSlot || undefined,
        collectionType: collectionLabel,
        bookingChannel: 'direct_modal',
        sourcePagePath:
          typeof window !== 'undefined' ? window.location.pathname : `/services/${categorySlug}`,
        consentAcceptedAt: new Date().toISOString(),
        website: '',
      };

      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || 'Could not submit booking. Please check your details.');
        setSubmitting(false);
        return;
      }

      const testListNote =
        selectedItems.length > 1 && modalServiceLabel.includes('Tests')
          ? selectedItems.map((i) => i.displayName).join(', ')
          : undefined;

      const waMsg = buildWhatsAppBookingMessage({
        title: `NEW ${categoryTitle.toUpperCase()} BOOKING REQUEST`,
        serviceDetails: [
          { icon: '🏥', label: 'Enquiry Page', value: categoryTitle },
          { icon: '🧪', label: 'Selected Test', value: modalServiceLabel },
          { icon: '📋', label: 'Panels Included', value: testListNote },
          {
            icon: '💰',
            label: 'Indicative Tariff',
            value: formatWhatsAppPrice(modalOfferPrice, modalMrp),
          },
          { icon: '📅', label: 'Preferred Date', value: preferredDate || 'Earliest Available' },
          { icon: '⏰', label: 'Preferred Slot', value: preferredSlot },
          { icon: '🚗', label: 'Collection Mode', value: collectionLabel },
        ],
        patientDetails: [
          { icon: '👤', label: 'Patient Name', value: patientName.trim() },
          { icon: '📞', label: 'Phone Number', value: digits },
          { icon: '📍', label: 'Area / Hub', value: locationText.trim() || 'Nearest Verified Hub' },
          { icon: '📮', label: 'PIN Code', value: pincode.trim() || undefined },
        ],
        portalName: 'Specialty Silo Portal',
      });

      const waUrl = buildWhatsAppSendUrl(waMsg);
      setSubmittedWaUrl(waUrl);
      if (typeof window !== 'undefined') {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      setSubmitError('Network error while submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const readinessPct =
    prepProtocolCards.length > 0
      ? Math.round((checkedPrep.length / prepProtocolCards.length) * 100)
      : 0;

  return (
    <div className="space-y-12 py-14 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Interactive Search, Sort & Live Directory */}
      <section aria-labelledby={`directory-${categorySlug}`} className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-[11px] font-black uppercase tracking-widest text-indigo-800 mb-2">
              <Sparkles size={12} aria-hidden="true" /> Interactive Test Directory &amp; Quote Builder
            </span>
            <h2
              id={`directory-${categorySlug}`}
              className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight"
            >
              All {categoryTitle} ({services.length} Verified Tests)
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <label className="relative flex-1 sm:w-80">
              <span className="sr-only">Search {categoryTitle}</span>
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${services.length} tests, codes or modalities...`}
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </label>
            <select
              aria-label="Sort tests"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-800 shadow-xs focus:border-blue-500 focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <p className="text-xs font-semibold text-slate-500">
          Showing {filteredServices.length} of {services.length} tests · Select multiple tests to
          build a combined quote and book in one WhatsApp confirmation.
        </p>

        {filteredServices.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
            <p className="text-sm font-bold text-slate-700">
              No tests matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((svc) => {
              const isSelected = selectedSlugs.includes(svc.slug);
              return (
                <article
                  key={svc.slug}
                  className={`rounded-2xl p-5 bg-white border transition-all duration-200 flex flex-col justify-between gap-4 shadow-sm hover:shadow-lg ${
                    isSelected
                      ? 'border-blue-500 ring-2 ring-blue-500/20'
                      : 'border-slate-200/80 hover:border-blue-300'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-mono font-bold text-slate-600">
                        {svc.snomedSystem}: {svc.snomedCode}
                      </span>
                      {svc.savingsPct > 0 && (
                        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-black text-emerald-800">
                          Save {svc.savingsPct}%
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-black text-slate-900 leading-snug">
                      <Link prefetch={false} href={svc.href} className="hover:text-blue-700 transition-colors">
                        {svc.displayName}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{svc.tagline}</p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-indigo-800">
                        <Clock size={11} aria-hidden="true" />
                        {svc.reportTat}
                      </span>
                      <span className="truncate max-w-full rounded-full bg-slate-50 border border-slate-200 px-2.5 py-0.5 text-slate-700">
                        {svc.sampleOrModality}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-slate-900">
                          {formatInr(svc.henoticPrice)}
                        </span>
                        {svc.marketPrice > svc.henoticPrice && (
                          <span className="text-xs font-semibold text-slate-400 line-through">
                            {formatInr(svc.marketPrice)}
                          </span>
                        )}
                      </div>
                      <Link
                        prefetch={false}
                        href={svc.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-800"
                      >
                        Full Details <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => toggleQuote(svc.slug)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border transition ${
                          isSelected
                            ? 'bg-blue-50 border-blue-500 text-blue-800'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check size={13} aria-hidden="true" /> Added
                          </>
                        ) : (
                          <>
                            <Plus size={13} aria-hidden="true" /> Add to Quote
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openSingleBooking(svc)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700 transition"
                      >
                        <CalendarCheck size={13} aria-hidden="true" /> Book Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Interactive Patient Preparation Checklist */}
      {prepProtocolCards.length > 0 && (
        <section
          aria-labelledby={`prep-${categorySlug}`}
          className="rounded-[2rem] bg-white border border-slate-200/80 p-6 md:p-8 shadow-sm space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-blue-700">
                <ClipboardCheck size={14} aria-hidden="true" /> Interactive Patient Preparation
              </span>
              <h2 id={`prep-${categorySlug}`} className="text-xl md:text-2xl font-black text-slate-900">
                Pre-Test Readiness Checklist
              </h2>
            </div>
            <div className="flex items-center gap-3 min-w-[200px]">
              <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                  style={{ width: `${readinessPct}%` }}
                />
              </div>
              <span className="text-xs font-black text-slate-800 whitespace-nowrap">
                {checkedPrep.length}/{prepProtocolCards.length} Ready
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {prepProtocolCards.map((card) => {
              const checked = checkedPrep.includes(card.title);
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => togglePrep(card.title)}
                  aria-pressed={checked}
                  className={`text-left rounded-2xl border p-4 transition-all space-y-1.5 ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-400 shadow-xs'
                      : 'bg-slate-50 border-slate-200/80 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-slate-900">{card.title}</h3>
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        checked
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check size={12} aria-hidden="true" />}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.detail}</p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Clinical Governance & Accreditation Trust Strip */}
      <section className="rounded-[2rem] bg-white border border-slate-200/80 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-emerald-700">
              <ShieldCheck size={14} aria-hidden="true" /> Clinical Governance &amp; E-E-A-T
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-1">
              Reviewed by Board-Certified Specialists
            </h2>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Category Reviewer: {clinicalReviewer.name}, {clinicalReviewer.credentials}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GOVERNANCE_LEADERS.map((doc) => (
            <div
              key={doc.name}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4"
            >
              <Image
                src={doc.image}
                alt={`${doc.name} — ${doc.role}`}
                className="h-16 w-16 rounded-2xl object-cover object-top border border-white shadow-sm shrink-0"
                sizes="64px"
                quality={75}
                width={64}
                height={64}
              />
              <div className="min-w-0 space-y-0.5">
                <h3 className="text-sm font-black text-slate-900">{doc.name}</h3>
                <p className="text-xs font-semibold text-blue-700">{doc.role}</p>
                <p className="text-[11px] text-slate-600 truncate">{doc.degrees}</p>
                <p className="text-[11px] font-mono font-bold text-slate-500">{doc.registration}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          {ACCREDITATIONS.map((acc) => (
            <div
              key={acc.name}
              className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white p-3"
            >
              <Image
                src={acc.logo}
                alt={acc.name}
                className="h-10 w-10 object-contain shrink-0"
                sizes="80px"
                quality={75}
                width={40}
                height={40}
              />
              <div className="min-w-0">
                <p className="text-xs font-black text-slate-900 truncate">{acc.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{acc.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Multi-Test Quote Summary Bar */}
      {selectedItems.length > 0 && (
        <div
          role="region"
          aria-label="Selected tests quote summary"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl rounded-2xl bg-slate-950/95 text-white border border-white/15 shadow-2xl backdrop-blur-md px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-black">
              {selectedItems.length}
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-300">
                Estimated Combined Tariff ({selectedItems.length} test
                {selectedItems.length > 1 ? 's' : ''})
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-white">{formatInr(totalOffer)}</span>
                {totalSavings > 0 && (
                  <span className="text-xs font-bold text-emerald-300">
                    Save {formatInr(totalSavings)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSlugs([])}
              className="rounded-xl border border-white/20 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Clear
            </button>
            <Link
              prefetch={false}
              href="/pay-online"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20 transition"
            >
              <CreditCard size={14} aria-hidden="true" /> Pay Online
            </Link>
            <button
              type="button"
              onClick={openQuoteBooking}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400 transition"
            >
              <CalendarCheck size={14} aria-hidden="true" /> Book Selected via WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* Unified WhatsApp Booking Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Book ${modalServiceLabel}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-slate-950 to-indigo-950 px-6 py-5 text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-amber-300">
                  Instant WhatsApp Slot Confirmation
                </p>
                <h3 className="text-lg font-black mt-0.5">{modalServiceLabel}</h3>
                {modalOfferPrice > 0 && (
                  <p className="text-xs text-slate-200 mt-1">
                    Indicative Tariff: <strong>{formatInr(modalOfferPrice)}</strong>
                    {modalMrp > modalOfferPrice && (
                      <span className="ml-1.5 line-through text-slate-400">
                        {formatInr(modalMrp)}
                      </span>
                    )}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close booking modal"
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20 transition"
              >
                <X size={18} />
              </button>
            </div>

            {submittedWaUrl ? (
              <div className="p-6 text-center space-y-4">
                <CheckCircle2 size={44} className="mx-auto text-emerald-600" />
                <div className="space-y-1">
                  <h4 className="text-xl font-black text-slate-900">Booking Request Recorded</h4>
                  <p className="text-sm text-slate-600">
                    Your slot request has been logged with our care desk. Complete instant
                    confirmation on WhatsApp or proceed to online payment.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                  <a
                    href={submittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-700 transition"
                  >
                    Open WhatsApp Confirmation
                  </a>
                  <Link
                    prefetch={false}
                    href="/pay-online"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
                  >
                    <CreditCard size={15} /> Pay Online
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-black uppercase text-slate-600">
                      Patient Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-black uppercase text-slate-600">
                      Mobile Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit Mobile"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-black uppercase text-slate-600">
                      Area / Locality
                    </span>
                    <input
                      type="text"
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      placeholder="e.g. Kharghar, Andheri, Baner"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-black uppercase text-slate-600">
                      PIN Code
                    </span>
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="e.g. 410210"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-[11px] font-black uppercase text-slate-600">
                    Preferred Date
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </label>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-black uppercase text-slate-600">
                    Preferred Slot
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredSlot(slot)}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                          preferredSlot === slot
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {submitError && (
                  <p className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2 text-xs font-bold text-rose-800">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-slate-950 py-3 text-sm font-black text-white hover:bg-blue-700 disabled:opacity-60 transition"
                >
                  {submitting ? 'Submitting Request...' : 'Confirm & Open WhatsApp'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
