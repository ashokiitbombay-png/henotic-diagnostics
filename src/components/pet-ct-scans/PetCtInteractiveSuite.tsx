'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { buildPayOnlineUrl } from '@/config/payment';
import {
  Activity,
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  Atom,
  Award,
  Building2,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Droplets,
  ExternalLink,
  LayoutGrid,
  List,
  MapPin,
  Maximize2,
  MessageCircle,
  Minus,
  Pause,
  Phone,
  Play,
  Scan,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';
import {
  PET_CONTRAST_VARIANT_PAIRS,
  PET_CT_APPOINTMENT_TIME_OPTIONS,
  PET_CT_BOOKING_NOTE_CHIPS,
  PET_CT_COMPARISON_ROWS,
  PET_CT_DIRECTORY_CATEGORIES,
  PET_CT_EXACT_SPECTRUM_CSS,
  PET_CT_FAQS,
  PET_CT_FAQ_QUICK_TOPICS,
  PET_CT_GOOGLE_MAPS_URL,
  PET_CT_PHONE_DISPLAY,
  PET_CT_PHONE_HREF,
  PET_CT_POPULAR_QUOTE_CHIPS,
  PET_CT_PREP_PROFILES,
  PET_CT_PREREQUISITES,
  PET_CT_PRE_SCAN_INSTRUCTIONS,
  PET_CT_PROCESS_STEPS,
  PET_CT_QUICK_NAV_LINKS,
  PET_CT_REPORT_DELIVERABLES,
  PET_CT_RESULTS_GUIDE,
  PET_CT_SAFETY_DISCLOSURE_ITEMS,
  PET_CT_SCAN_SPECS,
  PET_CT_SERVICE_AREAS,
  PET_CT_SUITES,
  PET_CT_TRACER_FILTER_OPTIONS,
  PET_CT_WHATSAPP_NUMBER,
  PET_SCAN_INDEX_MAP,
  PET_SCAN_ITEM_MAP,
  PET_SCAN_SHORTHAND_ALIASES,
  formatInr,
  type PetCtAwardItem,
  type PetCtCategoryKey,
  type PetCtCertificateItem,
  type PetCtFacilityItem,
  type PetCtPageData,
  type PetCtPrepProfileId,
  type PetCtProcessStep,
  type PetCtScanCatalogItem,
  type PetCtSuiteCard,
  type PetCtTracerKind,
} from '@/config/pet-ct-scans';

function getStepIcon(key: PetCtProcessStep['iconKey']) {
  switch (key) {
    case 'calendar':
      return Calendar;
    case 'clipboard':
      return ClipboardCheck;
    case 'droplets':
      return Droplets;
    case 'shield':
      return ShieldCheck;
    case 'clock':
      return Clock;
    case 'scan':
      return Scan;
    case 'activity':
      return Activity;
    default:
      return Stethoscope;
  }
}

function getScanPrepBadge(item: PetCtScanCatalogItem) {
  if (item.category === 'Nuclear Medicine & SPECT Gamma') {
    return { label: item.fastingRule, className: 'border-indigo-200 bg-indigo-50 text-indigo-900' };
  }
  if (item.name.includes('High-Fat') || item.name.includes('Infective Endocarditis')) {
    return { label: 'High-Fat Keto Prep', className: 'border-amber-300 bg-amber-50 text-amber-950' };
  }
  if (item.contrastIncluded) {
    return { label: 'CECT · Creatinine Req', className: 'border-cyan-200 bg-cyan-50 text-cyan-900' };
  }
  if (item.tracerKind === '68Ga / 18F-PSMA') {
    return { label: 'No Fast · Hydrate', className: 'border-emerald-200 bg-emerald-50 text-emerald-900' };
  }
  if (item.tracerKind === '68Ga-DOTA / NET') {
    return { label: 'SSTR · No Fast', className: 'border-pink-200 bg-pink-50 text-pink-900' };
  }
  if (item.tracerKind === '68Ga-FAPI / Novel') {
    return { label: 'Receptor · No Fast', className: 'border-rose-200 bg-rose-50 text-rose-900' };
  }
  if (item.tracerKind === 'FDOPA / FET / Amyloid') {
    return { label: item.fastingRule, className: 'border-amber-200 bg-amber-50 text-amber-900' };
  }
  return { label: '4–6 hr Fast · FDG', className: 'border-purple-200 bg-purple-50 text-purple-900' };
}

function renderMatrixCell(val: string) {
  if (val === 'included') {
    return (
      <span role="img" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700" aria-label="Included">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (val === 'excluded') {
    return (
      <span role="img" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600" aria-label="Not required">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return <span className="text-xs font-bold text-slate-800">{val}</span>;
}

interface BookingModalState {
  open: boolean;
  name: string;
  phone: string;
  scan: string;
  city: string;
  date: string;
  time: string;
  notes: string;
}

interface PetCtInteractiveSuiteProps {
  data: PetCtPageData;
}

export default function PetCtInteractiveSuite({ data }: PetCtInteractiveSuiteProps) {
  const { page, catalog, trust, locationContext } = data;
  const activeCatalog = useMemo(() => (catalog.length ? catalog : []), [catalog]);

  const [categoryFilter, setCategoryFilter] = useState<'All' | PetCtCategoryKey>(
    page.defaultCategoryFilter || 'All',
  );
  const [tracerFilter, setTracerFilter] = useState<'All' | PetCtTracerKind>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [selectedQuoteScan, setSelectedQuoteScan] = useState<string>(
    PET_SCAN_ITEM_MAP.has(page.defaultQuickScan)
      ? page.defaultQuickScan
      : activeCatalog[0]?.name || 'Whole-Body 18F-FDG PET-CT (Skull Base to Mid-Thigh)',
  );

  const [prepProfile, setPrepProfile] = useState<PetCtPrepProfileId>(
    page.defaultCategoryFilter === 'Nuclear Medicine & SPECT Gamma' ? 'nuclear' : 'fdg',
  );
  const [checkedSafetyIds, setCheckedSafetyIds] = useState<string[]>(['fdg-fasting']);

  const [facilityIdx, setFacilityIdx] = useState(0);
  const [facilityAutoPlay, setFacilityAutoPlay] = useState(true);
  const [awardIdx, setAwardIdx] = useState(0);
  const [certIdx, setCertIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const [suiteModal, setSuiteModal] = useState<PetCtSuiteCard | null>(null);
  const [lightboxImage, setLightboxImage] = useState<PetCtFacilityItem | null>(null);
  const [certModal, setCertModal] = useState<PetCtCertificateItem | null>(null);
  const [awardModal, setAwardModal] = useState<PetCtAwardItem | null>(null);

  const defaultCity =
    locationContext?.locationName || locationContext?.regionName || 'Kharghar';

  const [booking, setBooking] = useState<BookingModalState>({
    open: false,
    name: '',
    phone: '',
    scan: page.defaultQuickScan,
    city: defaultCity,
    date: '',
    time: PET_CT_APPOINTMENT_TIME_OPTIONS[0].value,
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState<{
    appointmentId: string;
    waUrl: string;
    scan: string;
    leadRecorded: boolean;
  } | null>(null);

  const directoryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!facilityAutoPlay) return;
    const id = window.setInterval(() => {
      setFacilityIdx((i) => (i + 1) % trust.facilityGallery.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [facilityAutoPlay, trust.facilityGallery.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSuiteModal(null);
        setLightboxImage(null);
        setCertModal(null);
        setAwardModal(null);
        setBooking((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredScans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const aliasTarget = q ? PET_SCAN_SHORTHAND_ALIASES[q] : undefined;
    const out = activeCatalog.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (tracerFilter !== 'All' && item.tracerKind !== tracerFilter) return false;
      if (!q) return true;
      if (aliasTarget && item.name === aliasTarget) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tracerKind.toLowerCase().includes(q) ||
        (item.searchTerms || '').toLowerCase().includes(q)
      );
    });
    if (sortBy === 'price-asc') return [...out].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [activeCatalog, categoryFilter, tracerFilter, searchQuery, sortBy]);

  const highlightedItems = useMemo(() => {
    const set = new Set(page.highlightedScanNames);
    return activeCatalog.filter((i) => set.has(i.name));
  }, [activeCatalog, page.highlightedScanNames]);

  const combinedFaqs = useMemo(() => {
    const pillarFaqs = page.faqs.map((f, i) => ({
      ...f,
      topic: f.topic || `${page.keyword} ${i + 1}`,
      keyTakeaway: f.keyTakeaway || 'Verified Clinical Answer',
    }));
    const seen = new Set(pillarFaqs.map((f) => f.question.toLowerCase()));
    const extras = (trust.faqs.length ? trust.faqs : PET_CT_FAQS).filter(
      (f) => !seen.has(f.question.toLowerCase()),
    );
    return [...pillarFaqs, ...extras.slice(0, 4)];
  }, [page.faqs, page.keyword, trust.faqs]);

  const selectedQuoteItem = PET_SCAN_ITEM_MAP.get(selectedQuoteScan) ?? activeCatalog[0];
  const activeProfile =
    PET_CT_PREP_PROFILES.find((p) => p.id === prepProfile) ?? PET_CT_PREP_PROFILES[0];

  function openBookingModal(scanName?: string, extraNote?: string) {
    setSubmitted(null);
    setSubmitError('');
    setBooking((prev) => ({
      ...prev,
      open: true,
      scan: scanName || selectedQuoteScan || page.defaultQuickScan,
      city: prev.city || defaultCity,
      notes: extraNote !== undefined ? extraNote : prev.notes,
    }));
  }

  function toggleSafetyId(id: string) {
    setCheckedSafetyIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function applyPrepProfile(id: PetCtPrepProfileId) {
    setPrepProfile(id);
    const prof = PET_CT_PREP_PROFILES.find((p) => p.id === id);
    if (prof) {
      setCheckedSafetyIds(prof.presetIds);
      setSelectedQuoteScan(prof.defaultScan);
    }
  }

  function filterDirectoryToCategory(cat: PetCtCategoryKey) {
    setCategoryFilter(cat);
    setTracerFilter('All');
    setSearchQuery('');
    directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError('');
    const cleanPhone = booking.phone.replace(/\D/g, '').slice(-10);
    if (booking.name.trim().length < 2) {
      setSubmitError('Please enter patient full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setSubmitError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const matched = PET_SCAN_ITEM_MAP.get(booking.scan);
    const checklistText = checkedSafetyIds
      .map((id) => PET_CT_SAFETY_DISCLOSURE_ITEMS.find((s) => s.id === id)?.shortLabel)
      .filter(Boolean)
      .join(', ');
    const mergedNotes = [booking.notes.trim(), checklistText ? `Safety Notes: ${checklistText}` : '']
      .filter(Boolean)
      .join(' | ');

    const messageText = buildWhatsAppBookingMessage({
      title: 'NEW PET-CT & NUCLEAR MEDICINE BOOKING REQUEST',
      serviceDetails: [
        { icon: '📄', label: 'Enquiry Page', value: page.keyword },
        { icon: '🔬', label: 'Scan / Protocol', value: booking.scan },
        {
          icon: '💰',
          label: 'Indicative Price',
          value: matched ? formatWhatsAppPrice(matched.price, matched.mrp) : undefined,
        },
        { icon: '☢️', label: 'Modality / Tracer', value: matched?.tracerKind },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: booking.name.trim() },
        { icon: '📞', label: 'Phone Number', value: cleanPhone },
        { icon: '📅', label: 'Preferred Date', value: booking.date || undefined },
        { icon: '⏰', label: 'Preferred Time', value: booking.time || undefined },
        {
          icon: '🏥',
          label: 'Visit Mode',
          value: 'In-Center Visit (AERB Shielded Suite)',
        },
        { icon: '📍', label: 'City / Locality', value: booking.city || defaultCity },
        { icon: '📝', label: 'Notes', value: mergedNotes || undefined },
      ],
    });

    setSubmitting(true);
    let appointmentId = `HN-${Date.now().toString().slice(-6)}`;
    let leadRecorded = false;
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: booking.name.trim(),
          phone: cleanPhone,
          service: booking.scan,
          city: booking.city || defaultCity,
          date: booking.date || undefined,
          time: booking.time || undefined,
          price: matched?.price,
          collectionType: 'Center Visit',
          notes: mergedNotes || undefined,
          pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
          channel: 'pet_ct_silo_modal',
          consentAcceptedAt: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        const json = (await res.json().catch(() => ({}))) as { appointmentId?: string };
        if (json.appointmentId) appointmentId = json.appointmentId;
        leadRecorded = true;
      }
    } catch {
      leadRecorded = false;
    } finally {
      setSubmitting(false);
    }

    const waUrl = buildWhatsAppSendUrl(messageText, PET_CT_WHATSAPP_NUMBER);
    setSubmitted({
      appointmentId,
      waUrl,
      scan: booking.scan,
      leadRecorded,
    });
  }

  const currentFacility = trust.facilityGallery[facilityIdx] ?? trust.facilityGallery[0];
  const currentCert = trust.certificates[certIdx] ?? trust.certificates[0];
  const currentReview = trust.testimonials[reviewIdx] ?? trust.testimonials[0];

  return (
    <div className="mx-auto mt-6 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
      {/* Sticky Quick-Jump Navigation Pill Bar */}
      <nav
        aria-label="PET-CT page sections"
        className="sticky top-[80px] z-30 -mx-4 border-y border-purple-200/70 bg-white/92 px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:shadow-sm"
      >
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-0.5 sm:pb-0">
          <div className="flex items-center gap-1.5">
            {PET_CT_QUICK_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-full border border-purple-100 bg-purple-50/70 px-3 py-1.5 text-[11px] font-bold text-purple-900 transition hover:border-purple-400 hover:bg-purple-700 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="hidden shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-extrabold text-white shadow-sm sm:inline-flex"
            style={{ background: PET_CT_EXACT_SPECTRUM_CSS }}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Batch</span>
          </button>
        </div>
      </nav>

      {/* AEO Quick Answer + Pillar Clinical Overview */}
      <section
        id="quick-answer"
        className="scroll-mt-32 rounded-[2rem] border border-purple-200/80 bg-white/95 p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>{page.eyebrow}</span>
          </p>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800 tabular-nums">
            {page.startingPriceLabel}
          </span>
        </div>
        <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
          {page.quickAnswer}
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">{page.intro}</p>

        {/* Highlighted Pillar Scans */}
        {highlightedItems.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => openBookingModal(item.name)}
                className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 text-left transition hover:border-purple-400 hover:bg-purple-50/60"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                    {item.tracerKind}
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold leading-snug text-slate-950 group-hover:text-purple-900">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{item.uptakeWindow}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-black text-emerald-700 tabular-nums">
                    ₹{formatInr(item.price)}
                  </p>
                  <p className="text-[10px] text-slate-400 line-through tabular-nums">
                    ₹{formatInr(item.mrp)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Who Should Book */}
        <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/50 p-4 sm:p-5">
          <p className="mb-2.5 text-xs font-black uppercase tracking-wider text-purple-900">
            Who Should Book {page.keyword}
          </p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {page.whoShouldBook.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-800 sm:text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pillar-Specific Deep Clinical Sections */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {page.sections.map((sec, idx) => (
          <article
            key={idx}
            className="flex flex-col rounded-[1.75rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-6"
          >
            <span className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-purple-700">
              Clinical Note 0{idx + 1}
            </span>
            <h2 className="font-display text-lg font-extrabold leading-snug text-slate-950">
              {sec.heading}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">{sec.body}</p>
          </article>
        ))}
      </section>

      {/* 4 Flagship PET-CT 3D Pop-Out Arch Suites */}
      <section id="pet-suites" className="scroll-mt-32 space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="h-3.5 w-3.5" />4 Flagship Digital ToF PET-CT Suites
          </span>
          <h2 className="mt-2 font-display text-2xl font-black text-slate-950 sm:text-3xl">
            Specialty Radiotracer Suites &amp; Starting Tariffs
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-xs text-slate-600 sm:text-sm">
            Transparent all-inclusive batch pricing across 50 PET-CT protocols (₹18,000–₹45,000) plus 13 Gamma SPECT scans (₹5,500–₹10,500).
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PET_CT_SUITES.map((suite) => (
            <div
              key={suite.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-[2rem] border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${suite.archTheme.accentBorder}`}
            >
              <div>
                <div className={`relative px-4 pb-3 pt-4 ${suite.archTheme.archBg}`}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-900 shadow-xs">
                      {suite.topPillLabel}
                    </span>
                    <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-black text-white">
                      {suite.discountBadge}
                    </span>
                  </div>
                  <div className="flex h-36 items-center justify-center">
                    <Image
                      src={suite.imageUrl}
                      alt={suite.imageAlt}
                      width={320}
                      height={220}
                      sizes="(max-width: 640px) 220px, 260px"
                      quality={75}
                      className="h-full w-auto object-contain drop-shadow-lg transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="space-y-3 p-5">
                  <div className="flex flex-wrap gap-1">
                    {suite.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-base font-black leading-snug text-slate-950">
                    {suite.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">{suite.subtitle}</p>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-[11px] font-semibold text-slate-700">
                    <p>{suite.uptakeWindow}</p>
                    <p className="mt-0.5 text-purple-800">{suite.prepShort}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2.5 border-t border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Starts From ({suite.scansCountNumber} {suite.scansCountUnit})
                    </p>
                    <p className="font-display text-2xl font-black text-slate-950 tabular-nums">
                      ₹{suite.offerPrice}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 line-through tabular-nums">₹{suite.mrp}</p>
                    <p className="text-[10px] font-bold text-emerald-700">Save ₹{suite.savings}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSuiteModal(suite)}
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-[11px] font-extrabold text-slate-800 hover:bg-slate-100"
                  >
                    View {suite.scansCountNumber} Scans
                  </button>
                  <button
                    type="button"
                    onClick={() => openBookingModal(suite.primaryScanName)}
                    className={`rounded-xl bg-gradient-to-r px-2.5 py-2 text-[11px] font-extrabold text-white ${suite.archTheme.ctaGradient}`}
                  >
                    Book Slot
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => filterDirectoryToCategory(suite.filterKey)}
                  className="w-full text-center text-[11px] font-bold text-purple-700 hover:underline"
                >
                  Filter in Directory →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable 63-Protocol Tariff Directory */}
      <section
        id="pet-scan-list"
        ref={directoryRef}
        className="scroll-mt-32 rounded-[2rem] border border-purple-200/80 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
              Official Verified Rate Card
            </p>
            <h2 className="mt-1 font-display text-2xl font-black text-slate-950 sm:text-3xl">
              {activeCatalog.length} PET-CT &amp; Nuclear Medicine Protocols
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`rounded-lg border p-2 ${viewMode === 'grid' ? 'border-purple-600 bg-purple-600 text-white' : 'border-slate-200 bg-white text-slate-600'}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`rounded-lg border p-2 ${viewMode === 'list' ? 'border-purple-600 bg-purple-600 text-white' : 'border-slate-200 bg-white text-slate-600'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search + Sort */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              aria-label="Search PET-CT and nuclear medicine scans"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FDG, PSMA, DOTANOC, FAPI, DTPA, EC, MAG3, Bone, Thyroid, HIDA..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none focus:border-purple-500 focus:bg-white focus:ring-2 focus:ring-purple-200"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc')}
            aria-label="Sort protocols"
            className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-800 outline-none focus:border-purple-500 focus:bg-white"
          >
            <option value="default">Sort: Clinical Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Category Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {PET_CT_DIRECTORY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                categoryFilter === cat
                  ? 'border-purple-700 bg-purple-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              {cat === 'Nuclear Medicine & SPECT Gamma' ? 'Gamma / SPECT (13)' : cat}
            </button>
          ))}
        </div>

        {/* Tracer Filter Pills */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {PET_CT_TRACER_FILTER_OPTIONS.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTracerFilter(t.value)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-bold transition ${
                tracerFilter === t.value
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs font-semibold text-slate-500">
          Showing <strong className="text-slate-900">{filteredScans.length}</strong> of {activeCatalog.length} verified protocols
        </p>

        {filteredScans.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-sm font-bold text-slate-700">No scans match your search filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setTracerFilter('All');
                setSearchQuery('');
              }}
              className="mt-3 rounded-xl bg-purple-700 px-4 py-2 text-xs font-bold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredScans.map((item) => {
              const badge = getScanPrepBadge(item);
              const pairName = PET_CONTRAST_VARIANT_PAIRS[item.name];
              const idx = PET_SCAN_INDEX_MAP.get(item.name) ?? item.srNo;
              return (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-purple-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        #{String(idx).padStart(2, '0')}
                      </span>
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-extrabold leading-snug text-slate-950">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-lg font-black text-emerald-700 tabular-nums">
                          ₹{formatInr(item.price)}
                        </span>
                        <span className="ml-2 text-xs text-slate-400 line-through tabular-nums">
                          ₹{formatInr(item.mrp)}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-purple-700">{item.discountPct}% OFF</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openBookingModal(item.name)}
                        className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-extrabold text-white transition hover:bg-purple-800"
                      >
                        Book Scan
                      </button>
                      {pairName && (
                        <button
                          type="button"
                          onClick={() => openBookingModal(pairName)}
                          title={`Switch to ${pairName}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-cyan-200 bg-cyan-50 px-2.5 py-2 text-[10px] font-bold text-cyan-900 hover:bg-cyan-100"
                        >
                          <ArrowLeftRight className="h-3.5 w-3.5" />
                          <span>{item.contrastIncluded ? 'Plain' : '+CECT'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-slate-900 text-[11px] uppercase tracking-wider text-white">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Examination</th>
                  <th className="p-3">Tracer / Modality</th>
                  <th className="p-3">Prep</th>
                  <th className="p-3 text-right">Tariff (₹)</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredScans.map((item) => (
                  <tr key={item.name} className="hover:bg-purple-50/40">
                    <td className="p-3 font-mono text-slate-400">{item.srNo}</td>
                    <td className="p-3">
                      <p className="font-extrabold text-slate-950">{item.name}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{item.detail}</p>
                    </td>
                    <td className="p-3 font-semibold text-purple-800">{item.tracerKind}</td>
                    <td className="p-3 text-slate-600">{item.fastingRule}</td>
                    <td className="p-3 text-right tabular-nums">
                      <p className="font-black text-emerald-700">₹{formatInr(item.price)}</p>
                      <p className="text-[10px] text-slate-400 line-through">₹{formatInr(item.mrp)}</p>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => openBookingModal(item.name)}
                        className="rounded-lg bg-purple-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-purple-800"
                      >
                        Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Side-by-Side 4-Domain Comparison Matrix */}
      <section
        id="pet-comparison"
        className="scroll-mt-32 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <h2 className="font-display text-2xl font-black text-slate-950 sm:text-3xl">
          Side-by-Side Radiotracer Protocol Matrix
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[660px] text-left text-xs">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-3.5">Clinical Parameter</th>
                <th className="bg-purple-800 p-3.5 text-center">18F-FDG</th>
                <th className="p-3.5 text-center">68Ga / 18F-PSMA</th>
                <th className="p-3.5 text-center">DOTANOC / FAPI</th>
                <th className="p-3.5 text-center">Brain &amp; Cardiac</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PET_CT_COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.parameter} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="p-3.5 font-extrabold text-slate-900">{row.parameter}</td>
                  <td className="bg-purple-50/40 p-3.5 text-center">{renderMatrixCell(row.fdg)}</td>
                  <td className="p-3.5 text-center">{renderMatrixCell(row.psma)}</td>
                  <td className="p-3.5 text-center">{renderMatrixCell(row.dota)}</td>
                  <td className="p-3.5 text-center">{renderMatrixCell(row.neuro)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 7 Scan Specs Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {PET_CT_SCAN_SPECS.map((sp) => (
            <div key={sp.param} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-purple-700">{sp.param}</p>
              <p className="mt-1 text-xs font-extrabold text-slate-900">{sp.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Prep & Safety Checklist + 9 Prerequisites + 6 Pre-Scan Rules */}
      <section
        id="preparation"
        className="scroll-mt-32 rounded-[2rem] border border-purple-200/80 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
              Patient Safety &amp; Fasting Selector
            </p>
            <h2 className="mt-1 font-display text-2xl font-black text-slate-950 sm:text-3xl">
              Preparation Profile &amp; Safety Checklist
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PET_CT_PREP_PROFILES.map((prof) => (
              <button
                key={prof.id}
                type="button"
                onClick={() => applyPrepProfile(prof.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition ${
                  prepProfile === prof.id
                    ? 'border-purple-700 bg-purple-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50'
                }`}
              >
                {prof.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-purple-100 bg-purple-50/60 p-4">
          <div className="flex flex-wrap gap-2">
            {activeProfile.rules.map((r) => (
              <span key={r} className="rounded-full bg-white px-3 py-1 text-xs font-black text-purple-900 shadow-xs">
                {r}
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-xs font-medium text-slate-700 sm:text-sm">{activeProfile.guidanceNote}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PET_CT_SAFETY_DISCLOSURE_ITEMS.map((item) => {
            const active = checkedSafetyIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleSafetyId(item.id)}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                  active ? 'border-purple-500 bg-purple-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    active ? 'border-purple-700 bg-purple-700 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                </span>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                    {item.tag}
                  </span>
                  <p className="text-xs font-extrabold text-slate-900">{item.shortLabel}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{item.text}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
              9 Mandatory Prerequisites
            </h3>
            <ul className="mt-3 space-y-2.5">
              {PET_CT_PREREQUISITES.map((pr) => (
                <li key={pr.req} className="text-xs text-slate-700">
                  <strong className="text-slate-950">{pr.req}:</strong> {pr.detail}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 sm:p-5">
            <h3 className="text-sm font-black uppercase tracking-wider text-amber-950">
              6 Pre-Scan &amp; Post-Scan Rules
            </h3>
            <ul className="mt-3 space-y-2.5">
              {PET_CT_PRE_SCAN_INSTRUCTIONS.map((rule, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-800">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8-Step Patient Journey + Results Guide + Deliverables */}
      <section id="journey" className="scroll-mt-32 space-y-6">
        <div className="text-center">
          <h2 className="font-display text-2xl font-black text-slate-950 sm:text-3xl">
            8-Step Nuclear Medicine &amp; PET-CT Workflow
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            From batch allocation and glucose QA to private shielded uptake and dual-MD 3D MIP reporting.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PET_CT_PROCESS_STEPS.map((st) => {
            const Icon = getStepIcon(st.iconKey);
            return (
              <div key={st.step} className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                    {st.duration}
                  </span>
                </div>
                <p className="mt-3 text-[10px] font-black uppercase tracking-wider text-purple-700">
                  {st.step} · {st.checkpoint}
                </p>
                <h3 className="mt-0.5 font-display text-sm font-black text-slate-950">{st.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{st.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 3 Results Guide Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PET_CT_RESULTS_GUIDE.map((r) => (
            <div key={r.status} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className={`h-1.5 w-full ${r.topBarClass}`} />
              <div className="space-y-2.5 p-5">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${r.badgeClass}`}>
                  <span className={`h-2 w-2 rounded-full ${r.dotClass}`} />
                  {r.scoreTag}
                </span>
                <h3 className="font-display text-base font-black text-slate-950">{r.status}</h3>
                <p className="text-xs leading-relaxed text-slate-600">{r.meaning}</p>
                <p className={`rounded-xl border px-3 py-2 text-[11px] font-bold ${r.footerToneClass}`}>
                  Next Step: {r.nextStep}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Report Deliverables */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PET_CT_REPORT_DELIVERABLES.map((d) => (
            <div key={d.title} className="rounded-2xl border border-purple-100 bg-purple-50/50 p-4">
              <p className="text-xs font-black text-purple-950">{d.title}</p>
              <p className="mt-1 text-xs text-slate-600">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 63-Protocol Quote Concierge */}
      <section
        id="cost"
        className="scroll-mt-32 rounded-[2rem] border border-purple-300/60 bg-gradient-to-br from-[#1a103a] via-[#2f185e] to-[#4c1d95] p-6 text-white shadow-xl sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Calculator className="h-4 w-4" />
              <span>Instant Tariff Quote Concierge</span>
            </p>
            <h2 className="font-display text-2xl font-black sm:text-3xl">
              Check Exact Batch Tariff Before You Book
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {PET_CT_POPULAR_QUOTE_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSelectedQuoteScan(chip.name)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    selectedQuoteScan === chip.name
                      ? 'border-amber-300 bg-amber-300 text-slate-950'
                      : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <select
              value={selectedQuoteScan}
              onChange={(e) => setSelectedQuoteScan(e.target.value)}
              aria-label="Select PET-CT or Nuclear Medicine protocol"
              className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white outline-none focus:border-amber-300 [&>option]:text-slate-900"
            >
              {activeCatalog.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name} — ₹{formatInr(item.price)}
                </option>
              ))}
            </select>
          </div>
          {selectedQuoteItem && (
            <div className="space-y-3 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm lg:col-span-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
                {selectedQuoteItem.tracerKind}
              </p>
              <p className="text-sm font-extrabold leading-snug">{selectedQuoteItem.name}</p>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-black text-emerald-300 tabular-nums">
                  ₹{formatInr(selectedQuoteItem.price)}
                </span>
                <span className="text-sm text-purple-200 line-through tabular-nums">
                  ₹{formatInr(selectedQuoteItem.mrp)}
                </span>
              </div>
              <p className="text-xs text-purple-100">
                {selectedQuoteItem.fastingRule} · Uptake {selectedQuoteItem.uptakeWindow}
              </p>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openBookingModal(selectedQuoteItem.name)}
                  className="flex-1 rounded-xl bg-amber-300 py-2.5 text-xs font-black text-slate-950 hover:bg-amber-200"
                >
                  Lock Batch Quote
                </button>
                <a
                  href={PET_CT_PHONE_HREF}
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-3 py-2.5 text-xs font-bold text-white hover:bg-white/15"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6-Stop Nuclear Medicine Facility Slider */}
      {currentFacility && (
        <section
          id="facility"
          className="scroll-mt-32 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
                Infrastructure Walkthrough ({facilityIdx + 1} / {trust.facilityGallery.length})
              </p>
              <h2 className="font-display text-2xl font-black text-slate-950">
                Inside Our PET-CT &amp; Nuclear Medicine Facility
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFacilityAutoPlay((v) => !v)}
                aria-label={facilityAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-purple-50"
              >
                {facilityAutoPlay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFacilityIdx((i) => (i - 1 + trust.facilityGallery.length) % trust.facilityGallery.length)
                }
                aria-label="Previous facility slide"
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-purple-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFacilityIdx((i) => (i + 1) % trust.facilityGallery.length)}
                aria-label="Next facility slide"
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-purple-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950">
            <div className={`h-1.5 w-full ${currentFacility.accentBarClass}`} />
            <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
              <Image
                src={currentFacility.image}
                alt={currentFacility.alt}
                width={1200}
                height={675}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 90vw, 1200px"
                quality={75}
                className={`h-full w-full object-cover ${currentFacility.objectPosition}`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-4 text-white sm:p-6">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                  {currentFacility.tag} · {currentFacility.durationTag}
                </span>
                <h3 className="mt-2 font-display text-lg font-black sm:text-2xl">
                  {currentFacility.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
                  {currentFacility.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(currentFacility)}
                aria-label="Expand image"
                className="absolute right-4 top-4 rounded-xl bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-black/70"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {trust.facilityGallery.map((item, idx) => (
              <button
                key={item.tag}
                type="button"
                onClick={() => setFacilityIdx(idx)}
                className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                  idx === facilityIdx
                    ? 'border-purple-700 bg-purple-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-purple-50'
                }`}
              >
                {item.zone}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Clinical Governance Doctors */}
      <section id="medical-governance" className="scroll-mt-32 space-y-5">
        <div className="text-center">
          <h2 className="font-display text-2xl font-black text-slate-950 sm:text-3xl">
            Medical Governance &amp; Reporting Specialists
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {trust.leaders.map((doc) => (
            <div key={doc.name} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <div className={`h-1.5 w-full ${doc.accentBarClass}`} />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:p-6">
                <Image
                  src={doc.image}
                  alt={`${doc.name}, ${doc.role}`}
                  width={120}
                  height={120}
                  sizes="120px"
                  quality={75}
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top ring-2 ring-purple-100"
                />
                <div className="space-y-1.5">
                  <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold text-purple-800">
                    {doc.tenureBadge} · {doc.governancePillar}
                  </span>
                  <h3 className="font-display text-lg font-black text-slate-950">{doc.name}</h3>
                  <p className="text-xs font-bold text-purple-800">{doc.degrees}</p>
                  <p className="text-[11px] text-slate-500">Reg: {doc.registration}</p>
                  <p className="text-xs leading-relaxed text-slate-600">{doc.bio}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {doc.focus.map((f) => (
                      <span key={f} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates + Awards + Testimonials */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Certificates */}
        {currentCert && (
          <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
                  Accreditations ({certIdx + 1}/{trust.certificates.length})
                </p>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Previous certificate"
                    onClick={() =>
                      setCertIdx((i) => (i - 1 + trust.certificates.length) % trust.certificates.length)
                    }
                    className="rounded-lg border p-1.5"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next certificate"
                    onClick={() => setCertIdx((i) => (i + 1) % trust.certificates.length)}
                    className="rounded-lg border p-1.5"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCertModal(currentCert)}
                className="block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2"
              >
                <Image
                  src={currentCert.certImage}
                  alt={currentCert.name}
                  width={360}
                  height={240}
                  sizes="(max-width: 640px) 220px, 260px"
                  quality={75}
                  className="mx-auto h-40 w-full object-contain"
                />
              </button>
              <h3 className="mt-3 font-display text-base font-black text-slate-950">{currentCert.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{currentCert.desc}</p>
            </div>
            <div className="mt-3 flex justify-center gap-1.5">
              {trust.certificates.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`View ${c.name}`}
                  onClick={() => setCertIdx(idx)}
                  className={`h-2 rounded-full transition-all ${idx === certIdx ? 'w-6 bg-emerald-600' : 'w-2 bg-slate-300'}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Awards */}
        {trust.awards[awardIdx] && (
          <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
                  <Award className="h-4 w-4" />
                  <span>Awards ({awardIdx + 1}/{trust.awards.length})</span>
                </p>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Previous award"
                    onClick={() => setAwardIdx((i) => (i - 1 + trust.awards.length) % trust.awards.length)}
                    className="rounded-lg border p-1.5"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next award"
                    onClick={() => setAwardIdx((i) => (i + 1) % trust.awards.length)}
                    className="rounded-lg border p-1.5"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAwardModal(trust.awards[awardIdx])}
                className="block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2"
              >
                <Image
                  src={trust.awards[awardIdx].image}
                  alt={trust.awards[awardIdx].title}
                  width={360}
                  height={240}
                  sizes="(max-width: 640px) 220px, 260px"
                  quality={75}
                  className="mx-auto h-40 w-full object-contain"
                />
              </button>
              <h3 className="mt-3 font-display text-base font-black text-slate-950">
                {trust.awards[awardIdx].title} ({trust.awards[awardIdx].year})
              </h3>
              <p className="mt-1 text-xs text-slate-600">{trust.awards[awardIdx].description}</p>
            </div>
            <div className="mt-3 flex justify-center gap-1.5">
              {trust.awards.map((a, idx) => (
                <button
                  key={a.id}
                  type="button"
                  aria-label={`View ${a.title}`}
                  onClick={() => setAwardIdx(idx)}
                  className={`h-2 rounded-full transition-all ${idx === awardIdx ? 'w-6 bg-purple-600' : 'w-2 bg-slate-300'}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Testimonials */}
        {currentReview && (
          <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Image src={trust.googleGBadge} alt="Google" width={20} height={20} sizes="20px" quality={75} className="h-5 w-5" />
                  <span className="text-xs font-black text-slate-900">
                    {trust.googleRating.rating} ★ ({trust.googleRating.reviewCount}+)
                  </span>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() =>
                      setReviewIdx((i) => (i - 1 + trust.testimonials.length) % trust.testimonials.length)
                    }
                    className="rounded-lg border p-1.5"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => setReviewIdx((i) => (i + 1) % trust.testimonials.length)}
                    className="rounded-lg border p-1.5"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={currentReview.image}
                  alt={currentReview.name}
                  width={48}
                  height={48}
                  sizes="48px"
                  quality={75}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-black text-slate-950">{currentReview.name}</p>
                  <p className="text-[11px] font-bold text-purple-700">{currentReview.domainLabel}</p>
                </div>
              </div>
              <p className="mt-3 text-xs italic leading-relaxed text-slate-700">
                &ldquo;{currentReview.quote}&rdquo;
              </p>
              <span className={`mt-3 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${currentReview.domainToneClass}`}>
                {currentReview.outcomeTag}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
              <a
                href={PET_CT_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 hover:underline"
              >
                <MapPin className="h-3 w-3" />
                <span>View Google Maps</span>
              </a>
              <div className="flex gap-1">
                {trust.testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Read review ${idx + 1}`}
                    onClick={() => setReviewIdx(idx)}
                    className={`h-2 rounded-full ${idx === reviewIdx ? 'w-5 bg-purple-600' : 'w-2 bg-slate-300'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* FAQs */}
      <section
        id="faq"
        className="scroll-mt-32 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-black text-slate-950 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {PET_CT_FAQ_QUICK_TOPICS.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setOpenFaqIdx(Math.min(t.idx, combinedFaqs.length - 1))}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-700 hover:bg-purple-50"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-2.5">
          {combinedFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <span className="text-sm font-black text-slate-950">{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-purple-700 transition ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/60 px-4 pb-4 pt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6 Peer-Reviewed Clinical References */}
      <section className="rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8">
        <h2 className="font-display text-xl font-black text-slate-950">
          Peer-Reviewed Clinical Guidelines &amp; References
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trust.references.map((ref) => (
            <a
              key={ref.url}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition hover:border-purple-400 hover:bg-white"
            >
              <div className={`h-1 w-full ${ref.accentBarClass}`} />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${ref.badgeToneClass}`}>
                    {ref.orgTag} · {ref.year}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-purple-700" />
                </div>
                <p className="mt-2 text-xs font-extrabold text-slate-950">{ref.label}</p>
                <p className="mt-1 text-[11px] text-slate-500">{ref.citation}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>All imaging strictly in-center under AERB/IAEA ALARA guidance.</span>
          <a
            href="#pet-ct-scans-landing-content"
            className="inline-flex items-center gap-1 font-bold text-purple-700 hover:underline"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </a>
        </div>
      </section>

      {/* Suite Detail Modal */}
      {suiteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                  {suiteModal.topPillLabel} · {suiteModal.suiteRange}
                </span>
                <h3 className="font-display text-xl font-black text-slate-950">{suiteModal.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close suite details"
                onClick={() => setSuiteModal(null)}
                className="rounded-full bg-slate-100 p-2 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-600">{suiteModal.prepSummary}</p>
            <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
              {suiteModal.parameters.map((p) => (
                <div key={p.param} className="flex items-center justify-between p-3 text-xs">
                  <div>
                    <p className="font-extrabold text-slate-950">{p.param}</p>
                    <p className="text-[11px] text-slate-500">{p.detail}</p>
                  </div>
                  <span className="font-black text-emerald-700 tabular-nums">₹{formatInr(p.price)}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                const target = suiteModal.primaryScanName;
                setSuiteModal(null);
                openBookingModal(target);
              }}
              className="mt-5 w-full rounded-xl bg-purple-700 py-3 text-xs font-black text-white hover:bg-purple-800"
            >
              Book {suiteModal.primaryScanName}
            </button>
          </div>
        </div>
      )}

      {/* Facility Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="max-w-4xl overflow-hidden rounded-3xl bg-slate-900 text-white" onClick={(e) => e.stopPropagation()}>
            <Image src={lightboxImage.image} alt={lightboxImage.alt} className="max-h-[75vh] w-full object-contain" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-black">{lightboxImage.title}</p>
                <p className="text-xs text-slate-300">{lightboxImage.subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxImage(null)}
                className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate / Award Modal */}
      {(certModal || awardModal) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => {
            setCertModal(null);
            setAwardModal(null);
          }}
        >
          <div className="max-w-2xl rounded-3xl bg-white p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-black text-slate-950">
                {certModal ? certModal.name : awardModal?.title}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => {
                  setCertModal(null);
                  setAwardModal(null);
                }}
                className="rounded-full bg-slate-100 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <Image
              src={(certModal ? certModal.certImage : awardModal?.image) || ''}
              alt={(certModal ? certModal.name : awardModal?.title) || 'Henotic Diagnostics accreditation'}
              className="mx-auto max-h-[65vh] w-auto object-contain"
              width={1200}
              height={900}
              sizes="(max-width: 768px) 92vw, 760px"
              quality={75}
            />
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {booking.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-[#1e1240] via-[#4c1d95] to-[#6d28d9] p-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    <Atom className="h-3.5 w-3.5" />
                    <span>AERB-Aligned Tracer Batch Desk</span>
                  </p>
                  <h3 className="mt-1 font-display text-lg font-black">
                    Book PET-CT / Nuclear Medicine
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close booking modal"
                  onClick={() => setBooking((prev) => ({ ...prev, open: false }))}
                  className="rounded-full bg-white/15 p-2 hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {submitted ? (
              <div className="space-y-4 p-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="font-display text-xl font-black text-slate-950">
                  Booking Request Ready
                </h4>
                <p className="text-xs text-slate-600">
                  Reference <strong>{submitted.appointmentId}</strong> · {submitted.scan}
                  {submitted.leadRecorded ? ' (saved to dispatch desk)' : ''}
                </p>
                <a
                  href={submitted.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp ({PET_CT_PHONE_DISPLAY})</span>
                </a>
                <Link
                  prefetch={false}
                  href={buildPayOnlineUrl({
                    service: submitted.scan,
                    name: booking.name,
                    phone: booking.phone,
                    ref: submitted.appointmentId,
                  })}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-black text-white hover:bg-indigo-700 transition"
                >
                  Pay Online Now (UPI / Bank)
                </Link>
                <button
                  type="button"
                  onClick={() => setBooking((prev) => ({ ...prev, open: false }))}
                  className="w-full rounded-xl border border-slate-300 py-2.5 text-xs font-bold text-slate-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-3.5 p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pet-ct-booking-name" className="mb-1 block text-[11px] font-black uppercase text-slate-700">
                      Patient Name *
                    </label>
                    <input
                      id="pet-ct-booking-name"
                      type="text"
                      required
                      value={booking.name}
                      onChange={(e) => setBooking((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-purple-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="pet-ct-booking-phone" className="mb-1 block text-[11px] font-black uppercase text-slate-700">
                      Mobile Number *
                    </label>
                    <input
                      id="pet-ct-booking-phone"
                      type="tel"
                      required
                      value={booking.phone}
                      onChange={(e) => setBooking((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="10-digit mobile"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-purple-600"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pet-ct-booking-scan" className="mb-1 block text-[11px] font-black uppercase text-slate-700">
                    Scan Protocol
                  </label>
                  <select
                    id="pet-ct-booking-scan"
                    value={booking.scan}
                    onChange={(e) => setBooking((p) => ({ ...p, scan: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold outline-none focus:border-purple-600"
                  >
                    {activeCatalog.map((i) => (
                      <option key={i.name} value={i.name}>
                        {i.name} (₹{formatInr(i.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pet-ct-booking-area" className="mb-1 block text-[11px] font-black uppercase text-slate-700">
                      Preferred Area
                    </label>
                    <input
                      id="pet-ct-booking-area"
                      type="text"
                      list="pet-ct-service-areas"
                      value={booking.city}
                      onChange={(e) => setBooking((p) => ({ ...p, city: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-purple-600"
                    />
                    <datalist id="pet-ct-service-areas">
                      {PET_CT_SERVICE_AREAS.map((a) => (
                        <option key={a} value={a} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label htmlFor="pet-ct-booking-date" className="mb-1 block text-[11px] font-black uppercase text-slate-700">
                      Preferred Date
                    </label>
                    <input
                      id="pet-ct-booking-date"
                      type="date"
                      value={booking.date}
                      onChange={(e) => setBooking((p) => ({ ...p, date: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-purple-600"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pet-ct-booking-time" className="mb-1 block text-[11px] font-black uppercase text-slate-700">
                    Preferred Tracer Batch
                  </label>
                  <select
                    id="pet-ct-booking-time"
                    value={booking.time}
                    onChange={(e) => setBooking((p) => ({ ...p, time: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold outline-none focus:border-purple-600"
                  >
                    {PET_CT_APPOINTMENT_TIME_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.value}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex flex-wrap gap-1">
                    {PET_CT_BOOKING_NOTE_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() =>
                          setBooking((p) => ({
                            ...p,
                            notes: p.notes.includes(chip)
                              ? p.notes
                              : [p.notes, chip].filter(Boolean).join(', '),
                          }))
                        }
                        className="rounded-full border border-purple-200 bg-purple-50 px-2 py-0.5 text-[10px] font-bold text-purple-800"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={booking.notes}
                    onChange={(e) => setBooking((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Doctor prescription note, creatinine, insulin timing..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-purple-600"
                  />
                </div>

                {submitError && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-3 text-sm font-black text-white hover:bg-purple-800 disabled:opacity-60"
                >
                  <span>{submitting ? 'Confirming Batch...' : 'Confirm & Continue to WhatsApp'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-center text-[11px] text-slate-500">
                  <Building2 className="mr-1 inline h-3 w-3" />
                  Strictly in-center visit · Need help?{' '}
                  <a href={PET_CT_PHONE_HREF} className="font-bold text-purple-700">
                    Call {PET_CT_PHONE_DISPLAY}
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
