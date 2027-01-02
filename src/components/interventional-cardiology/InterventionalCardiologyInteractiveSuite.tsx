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
  Droplets,
  ExternalLink,
  HeartPulse,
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
  INTERVENTIONAL_ACCESS_FILTER_OPTIONS,
  INTERVENTIONAL_ACCESS_VARIANT_PAIRS,
  INTERVENTIONAL_APPOINTMENT_TIME_OPTIONS,
  INTERVENTIONAL_BASE_FAQS,
  INTERVENTIONAL_BOOKING_NOTE_CHIPS,
  INTERVENTIONAL_COMPARISON_ROWS,
  INTERVENTIONAL_DIRECTORY_CATEGORIES,
  INTERVENTIONAL_EXACT_SPECTRUM_CSS,
  INTERVENTIONAL_FAQ_QUICK_TOPICS,
  INTERVENTIONAL_GOOGLE_MAPS_URL,
  INTERVENTIONAL_INDEX_MAP,
  INTERVENTIONAL_ITEM_MAP,
  INTERVENTIONAL_LAB_SPECS,
  INTERVENTIONAL_PHONE_DISPLAY,
  INTERVENTIONAL_PHONE_HREF,
  INTERVENTIONAL_POPULAR_QUOTE_CHIPS,
  INTERVENTIONAL_PREP_PROFILES,
  INTERVENTIONAL_PREREQUISITES_LIST,
  INTERVENTIONAL_PRE_INSTRUCTIONS,
  INTERVENTIONAL_PROCEDURE_SHORTHAND_ALIASES,
  INTERVENTIONAL_PROCESS_STEPS,
  INTERVENTIONAL_QUICK_NAV_LINKS,
  INTERVENTIONAL_REPORT_DELIVERABLES,
  INTERVENTIONAL_RESULTS_GUIDE,
  INTERVENTIONAL_SAFETY_ITEMS,
  INTERVENTIONAL_SERVICE_AREAS,
  INTERVENTIONAL_SILO_BASE_PATH,
  INTERVENTIONAL_SUITES,
  INTERVENTIONAL_WHATSAPP_NUMBER,
  formatInterventionalInr,
  type InterventionalAccessKind,
  type InterventionalCardiologyCategoryKey,
  type InterventionalCatalogItem,
  type InterventionalCertificateItem,
  type InterventionalFacilityItem,
  type InterventionalPageData,
  type InterventionalPrepProfileId,
  type InterventionalProcessStep,
} from '@/config/interventional-cardiology';

function getStepIcon(key: InterventionalProcessStep['iconKey']) {
  switch (key) {
    case 'calendar':
      return Calendar;
    case 'droplets':
      return Droplets;
    case 'shield':
      return ShieldCheck;
    case 'heart':
      return HeartPulse;
    case 'scan':
      return Scan;
    case 'activity':
      return Activity;
    case 'clipboard':
      return ClipboardCheck;
    default:
      return Stethoscope;
  }
}

function getProcedurePrepBadge(item: InterventionalCatalogItem) {
  if (!item.fastingRequired) {
    return {
      label: '24/7 STAT · Zero Wait',
      className: 'border-rose-300 bg-rose-50 text-rose-950',
    };
  }
  if (!item.contrastRequired) {
    return {
      label: 'Dye-Free · Echo Guided',
      className: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    };
  }
  if (item.name.includes('Renal-Safe')) {
    return {
      label: 'Low-Contrast · Hydration',
      className: 'border-cyan-200 bg-cyan-50 text-cyan-900',
    };
  }
  if (item.category === 'Coronary Angioplasty & Complex PCI') {
    return {
      label: '6–8 hr Fast · CCU Care',
      className: 'border-purple-200 bg-purple-50 text-purple-900',
    };
  }
  if (item.accessKind === 'Structural & Valve') {
    return {
      label: 'Heart-Team Echo + CT',
      className: 'border-pink-200 bg-pink-50 text-pink-900',
    };
  }
  return {
    label: '6–8 hr Fast · Creatinine',
    className: 'border-amber-200 bg-amber-50 text-amber-900',
  };
}

function renderMatrixCell(val: string) {
  if (val === 'included') {
    return (
      <span
        role="img"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
        aria-label="Included"
      >
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (val === 'excluded') {
    return (
      <span
        role="img"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600"
        aria-label="Not required"
      >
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
  procedure: string;
  city: string;
  date: string;
  time: string;
  notes: string;
}

interface InterventionalCardiologyInteractiveSuiteProps {
  data: InterventionalPageData;
}

export default function InterventionalCardiologyInteractiveSuite({
  data,
}: InterventionalCardiologyInteractiveSuiteProps) {
  const { page, catalog, trust, locationContext } = data;
  const activeCatalog = useMemo(() => (catalog.length ? catalog : []), [catalog]);

  const [categoryFilter, setCategoryFilter] = useState<'All' | InterventionalCardiologyCategoryKey>(
    page.defaultCategoryFilter || 'All',
  );
  const [accessFilter, setAccessFilter] = useState<'All' | InterventionalAccessKind>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [selectedQuoteProcedure, setSelectedQuoteProcedure] = useState<string>(
    INTERVENTIONAL_ITEM_MAP.has(page.defaultQuickProcedure)
      ? page.defaultQuickProcedure
      : activeCatalog[0]?.name || 'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)',
  );

  const [prepProfile, setPrepProfile] = useState<InterventionalPrepProfileId>('radial');
  const [checkedSafety, setCheckedSafety] = useState<string[]>([
    'cath-fasting',
    'renal-creatinine',
    'prior-reports',
  ]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [lightboxImage, setLightboxImage] = useState<InterventionalFacilityItem | null>(null);
  const [certModal, setCertModal] = useState<InterventionalCertificateItem | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitDone, setSubmitDone] = useState(false);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const [booking, setBooking] = useState<BookingModalState>({
    open: false,
    name: '',
    phone: '',
    procedure:
      INTERVENTIONAL_ITEM_MAP.get(page.defaultQuickProcedure)?.name ||
      activeCatalog[0]?.name ||
      'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)',
    city: locationContext?.locationName || locationContext?.macroRegionName || 'Kharghar',
    date: '',
    time: INTERVENTIONAL_APPOINTMENT_TIME_OPTIONS[0].value,
    notes: '',
  });

  useEffect(() => {
    if (!isAutoPlaying || lightboxImage || trust.facilityGallery.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % trust.facilityGallery.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, lightboxImage, trust.facilityGallery.length]);

  const activeFaqs = page.faqs.length >= 6 ? page.faqs : INTERVENTIONAL_BASE_FAQS;
  const quoteItem =
    INTERVENTIONAL_ITEM_MAP.get(selectedQuoteProcedure) ||
    activeCatalog.find((i) => i.name === selectedQuoteProcedure) ||
    activeCatalog[0];

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const aliasTarget = q ? INTERVENTIONAL_PROCEDURE_SHORTHAND_ALIASES[q] : undefined;

    const list = activeCatalog.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (accessFilter !== 'All' && item.accessKind !== accessFilter) return false;
      if (!q) return true;
      if (aliasTarget && item.name === aliasTarget) return true;
      const hay = `${item.name} ${item.shortLabel} ${item.category} ${item.accessKind} ${item.detail} ${item.searchTerms ?? ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCatalog, categoryFilter, accessFilter, searchQuery, sortBy]);

  const openBookingModal = (procedureName?: string) => {
    setSubmitError(null);
    setSubmitDone(false);
    setBooking((prev) => ({
      ...prev,
      open: true,
      procedure: procedureName || prev.procedure,
    }));
  };

  const applyPrepProfile = (id: InterventionalPrepProfileId) => {
    setPrepProfile(id);
    const prof = INTERVENTIONAL_PREP_PROFILES.find((p) => p.id === id);
    if (prof) {
      setCheckedSafety(prof.presetIds);
      setSelectedQuoteProcedure(prof.defaultProcedure);
    }
  };

  const toggleSafetyItem = (id: string) => {
    setCheckedSafety((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const cleanName = booking.name.trim();
    const cleanPhone = booking.phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setSubmitError('Please enter patient name (at least 2 characters).');
      return;
    }
    if (cleanPhone.length < 10) {
      setSubmitError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const selectedItem = INTERVENTIONAL_ITEM_MAP.get(booking.procedure);
    const priceLabel = selectedItem
      ? formatWhatsAppPrice(selectedItem.price, selectedItem.mrp)
      : page.startingPriceLabel;
    const currentPath =
      typeof window !== 'undefined'
        ? `${window.location.pathname}${window.location.search}`
        : `${INTERVENTIONAL_SILO_BASE_PATH}/${page.slug}`;
    const fullPageUrl =
      typeof window !== 'undefined'
        ? window.location.href
        : `https://www.henoticdiagnostics.com${currentPath}`;

    setSubmitting(true);
    try {
      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: booking.phone.trim(),
          service: booking.procedure,
          serviceSlug: selectedItem?.slug || page.slug,
          city: booking.city || locationContext?.macroRegionName || 'Navi Mumbai',
          location: locationContext?.locationName || booking.city,
          pincode: locationContext?.pincode || undefined,
          collectionType: 'Center Visit',
          date: booking.date || undefined,
          time: booking.time,
          price: selectedItem?.price ?? page.startingPriceInr,
          notes: booking.notes || undefined,
          consentAccepted: true,
          channel: 'interventional_cardiology_modal',
          pageUrl: fullPageUrl,
          sourcePagePath: currentPath,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || 'Could not save booking request.');
      }

      const waMessage = buildWhatsAppBookingMessage({
        title: 'NEW INTERVENTIONAL CARDIOLOGY BOOKING REQUEST',
        priorityBanner:
          selectedItem && !selectedItem.fastingRequired
            ? '24/7 STAT CARDIAC PRIORITY — IMMEDIATE DESK ALERT'
            : undefined,
        serviceDetails: [
          { icon: '🫀', label: 'Enquiry Page', value: page.keyword },
          { icon: '🔬', label: 'Procedure', value: booking.procedure },
          { icon: '💰', label: 'Indicative Tariff', value: priceLabel },
          {
            icon: '🏥',
            label: 'Nearest Hub',
            value:
              locationContext?.nearestPartnerHub ||
              'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
          },
        ],
        patientDetails: [
          { icon: '👤', label: 'Patient Name', value: cleanName },
          { icon: '📞', label: 'Phone Number', value: booking.phone.trim() },
          { icon: '📅', label: 'Preferred Date', value: booking.date || 'Next Available Slot' },
          { icon: '⏰', label: 'Preferred Slot', value: booking.time },
          { icon: '📍', label: 'Area / City', value: booking.city },
          {
            icon: '📮',
            label: 'PIN Code',
            value: locationContext?.pincode || undefined,
          },
          { icon: '📝', label: 'Clinical Notes', value: booking.notes || undefined },
        ],
        portalName: 'Interventional Cardiology Portal',
      });

      const waUrl = buildWhatsAppSendUrl(waMessage, INTERVENTIONAL_WHATSAPP_NUMBER);
      setSubmitDone(true);
      if (typeof window !== 'undefined') {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit booking right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const currentFacility =
    trust.facilityGallery[activeSlide] || trust.facilityGallery[0];

  return (
    <div className="mx-auto mt-8 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
      {/* Sticky Quick-Nav Anchor Strip */}
      <nav
        aria-label="Interventional Cardiology Section Navigation"
        className="sticky top-[82px] z-20 -mx-2 overflow-x-auto rounded-2xl border border-purple-200/80 bg-white/95 px-2 py-2 shadow-sm backdrop-blur-md"
      >
        <div className="flex min-w-max items-center gap-1.5 sm:justify-center">
          {INTERVENTIONAL_QUICK_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-1.5 text-xs font-extrabold text-slate-700 transition hover:bg-purple-100 hover:text-purple-900"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => openBookingModal(page.defaultQuickProcedure)}
            className="ml-1 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-black text-white shadow-xs transition hover:opacity-95"
            style={{ background: INTERVENTIONAL_EXACT_SPECTRUM_CSS }}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Slot</span>
          </button>
        </div>
      </nav>

      {/* 1. 4 FLAGSHIP SUITES — 3D POP-OUT ARCH RATE CARDS */}
      <section id="ic-suites" className="scroll-mt-32 space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-purple-800">
            <Sparkles className="h-3.5 w-3.5" /> 4 Specialized Interventional Suites
          </span>
          <h2 className="mt-2.5 text-2xl font-black text-slate-950 sm:text-3xl">
            Cardiac Catheterization &amp; Interventional Cardiology Suites
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-xs text-slate-600 sm:text-sm">
            Transparent package guidance across 28 verified cath lab protocols (₹40,000–₹5,00,000) led by DM Cardiology FSCAI specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {INTERVENTIONAL_SUITES.map((suite) => {
            const isHighlightedSuite = suite.id === page.suiteId;
            return (
              <div
                key={suite.id}
                className={`relative flex flex-col overflow-hidden rounded-[2rem] border bg-white shadow-md transition hover:-translate-y-0.5 hover:shadow-xl ${
                  isHighlightedSuite ? 'border-purple-500 ring-2 ring-purple-200' : suite.archTheme.accentBorder
                }`}
              >
                <div className={`${suite.archTheme.archBg} relative p-5 pb-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-900 shadow-xs">
                      <span
                        className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] text-white"
                        style={{ backgroundColor: suite.archTheme.lineColor }}
                      >
                        {suite.badgeNumber}
                      </span>
                      {suite.topPillLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isHighlightedSuite && (
                        <span className="rounded-full bg-purple-700 px-2.5 py-1 text-[10px] font-black text-white">
                          ACTIVE SUITE
                        </span>
                      )}
                      <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-black text-white">
                        {suite.discountBadge}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white/70 p-1.5 shadow-inner sm:h-28 sm:w-28">
                      <Image
                        src={suite.imageUrl}
                        alt={suite.imageAlt}
                        width={112}
                        height={112}
                        sizes="112px"
                        quality={75}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap gap-1">
                        {suite.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white/80 px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-black leading-snug text-slate-950">
                        {suite.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600">{suite.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <p className="font-bold uppercase tracking-wider text-slate-500">Window</p>
                        <p className="mt-0.5 font-extrabold text-slate-900">{suite.cathWindow}</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <p className="font-bold uppercase tracking-wider text-slate-500">Prep</p>
                        <p className="mt-0.5 font-extrabold text-slate-900">{suite.prepShort}</p>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-slate-100">
                      <div className="flex items-center justify-between bg-slate-100/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-600">
                        <span>{suite.colHeaders[0]}</span>
                        <span>{suite.colHeaders[1]}</span>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {suite.parameters.map((row) => (
                          <div
                            key={row.param}
                            className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-bold text-slate-900">{row.param}</p>
                              <p className="text-[10px] text-slate-500">{row.detail}</p>
                            </div>
                            <span className="shrink-0 font-black tabular-nums text-emerald-700">
                              ₹{formatInterventionalInr(row.price)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div className="flex items-end justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Starting Tariff
                        </p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-slate-950">
                            ₹{suite.offerPrice}
                          </span>
                          <span className="text-xs font-semibold text-slate-400 line-through">
                            ₹{suite.mrp}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-lg bg-emerald-100 px-2 py-1 text-[10px] font-black text-emerald-800">
                        Save ₹{suite.savings}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCategoryFilter(suite.filterKey);
                          document
                            .getElementById('ic-procedure-list')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-purple-300 hover:bg-purple-50"
                      >
                        Filter {suite.countNumber} Rates
                      </button>
                      <button
                        type="button"
                        onClick={() => openBookingModal(suite.primaryProcedureName)}
                        className={`rounded-xl bg-gradient-to-r px-3 py-2.5 text-xs font-black text-white shadow-sm transition ${suite.archTheme.ctaGradient}`}
                      >
                        Book Suite
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. INTERACTIVE 28-PROCEDURE RATE LIST & SEARCH DIRECTORY */}
      <section
        id="ic-procedure-list"
        className="scroll-mt-32 space-y-5 rounded-[2rem] border border-purple-200/80 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
              Complete Verified Tariff Directory
            </span>
            <h2 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
              All 28 Interventional Cardiology &amp; Cath Lab Rates
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Search by shorthand (e.g., <code className="font-mono font-bold">cto</code>,{' '}
              <code className="font-mono font-bold">ivl</code>,{' '}
              <code className="font-mono font-bold">tavr</code>,{' '}
              <code className="font-mono font-bold">ffr</code>,{' '}
              <code className="font-mono font-bold">impella</code>,{' '}
              <code className="font-mono font-bold">asd</code>) or jump straight to each procedure guide.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`rounded-xl border p-2 transition ${
                viewMode === 'grid'
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`rounded-xl border p-2 transition ${
                viewMode === 'list'
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              aria-label="Search interventional cardiology procedures"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search angioplasty, stent, CTO, IVL, FFR, IVUS, TAVR, ASD..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-10 text-xs font-medium text-slate-900 outline-none focus:border-purple-500 focus:bg-white sm:text-sm"
            />
          </div>
          <select
            aria-label="Filter by access pathway"
            value={accessFilter}
            onChange={(e) => setAccessFilter(e.target.value as 'All' | InterventionalAccessKind)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-purple-500 md:col-span-4"
          >
            {INTERVENTIONAL_ACCESS_FILTER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Sort rates"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc')}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-purple-500 md:col-span-3"
          >
            <option value="default">Sort: Clinical Suite</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {INTERVENTIONAL_DIRECTORY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-extrabold transition ${
                categoryFilter === cat
                  ? 'border-purple-700 bg-purple-700 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-xs font-semibold text-slate-500">
          Showing <strong className="text-slate-900">{filteredCatalog.length}</strong> of{' '}
          {activeCatalog.length} verified protocols
        </p>

        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'
              : 'space-y-2.5'
          }
        >
          {filteredCatalog.map((item) => {
            const prep = getProcedurePrepBadge(item);
            const idxNum = INTERVENTIONAL_INDEX_MAP.get(item.name) ?? item.srNo;
            const pairName = INTERVENTIONAL_ACCESS_VARIANT_PAIRS[item.name];
            const isActivePage = item.slug === page.slug;
            return (
              <div
                key={item.srNo}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition hover:shadow-md ${
                  isActivePage
                    ? 'border-purple-500 bg-purple-50/40'
                    : 'border-slate-200 bg-white hover:border-purple-300'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      #{String(idxNum).padStart(2, '0')} · {item.accessKind}
                    </span>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${prep.className}`}
                    >
                      {prep.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-black leading-snug text-slate-950">{item.name}</h3>
                  <p className="text-xs leading-relaxed text-slate-600">{item.detail}</p>
                </div>

                <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-lg font-black text-slate-950">
                        ₹{formatInterventionalInr(item.price)}
                      </span>{' '}
                      <span className="text-[11px] font-semibold text-slate-400 line-through">
                        ₹{formatInterventionalInr(item.mrp)}
                      </span>
                    </div>
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-800">
                      {item.discountPct}% OFF
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openBookingModal(item.name)}
                      className="flex-1 rounded-xl bg-slate-950 px-3 py-2 text-[11px] font-black text-white transition hover:bg-purple-800"
                    >
                      Book / Quote
                    </button>
                    <Link
                      href={`${INTERVENTIONAL_SILO_BASE_PATH}/${item.slug}`}
                      prefetch={false}
                      className="inline-flex items-center gap-1 rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-[11px] font-bold text-purple-800 transition hover:bg-purple-100"
                    >
                      <span>Guide</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    {pairName && (
                      <button
                        type="button"
                        onClick={() => setSelectedQuoteProcedure(pairName)}
                        title={`Compare with ${pairName}`}
                        aria-label={`Compare with ${pairName}`}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:border-purple-300 hover:text-purple-700"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 10-ROW COMPARISON MATRIX */}
      <section
        id="ic-comparison"
        className="scroll-mt-32 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <div className="mb-5">
          <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
            Pathway Comparison Matrix
          </span>
          <h2 className="mt-1 text-2xl font-black text-slate-950">
            Compare PCI vs Angiography/FFR vs Structural vs Shock Support
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b-2 border-purple-200 bg-purple-50/70">
                <th className="p-3 font-black text-slate-900">Clinical Parameter</th>
                <th className="p-3 text-center font-black text-purple-900">PCI / DES / CTO</th>
                <th className="p-3 text-center font-black text-emerald-900">Angio / FFR / IVUS</th>
                <th className="p-3 text-center font-black text-pink-900">Structural / Closure</th>
                <th className="p-3 text-center font-black text-blue-900">IABP / Impella</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INTERVENTIONAL_COMPARISON_ROWS.map((row) => (
                <tr key={row.parameter} className="hover:bg-slate-50/80">
                  <td className="p-3 font-bold text-slate-800">{row.parameter}</td>
                  <td className="p-3 text-center">{renderMatrixCell(row.pci)}</td>
                  <td className="p-3 text-center">{renderMatrixCell(row.angio)}</td>
                  <td className="p-3 text-center">{renderMatrixCell(row.structural)}</td>
                  <td className="p-3 text-center">{renderMatrixCell(row.mcs)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. PREREQUISITES, CATH LAB SPECS & INTERACTIVE SAFETY/PREP PROFILES */}
      <section id="preparation" className="scroll-mt-32 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-7 lg:col-span-7">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
              Patient Prep &amp; Safety Checklist
            </span>
            <h2 className="mt-1 text-2xl font-black text-slate-950">
              Pre-Procedure Profile &amp; Safety Verification
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {INTERVENTIONAL_PREP_PROFILES.map((prof) => (
              <button
                key={prof.id}
                type="button"
                onClick={() => applyPrepProfile(prof.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  prepProfile === prof.id
                    ? 'border-purple-700 bg-purple-700 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300'
                }`}
              >
                {prof.label}
              </button>
            ))}
          </div>

          {(() => {
            const activeProf = INTERVENTIONAL_PREP_PROFILES.find((p) => p.id === prepProfile);
            if (!activeProf) return null;
            return (
              <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4 space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {activeProf.rules.map((r) => (
                    <span
                      key={r}
                      className="rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-purple-900 shadow-xs"
                    >
                      {r}
                    </span>
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-slate-700">{activeProf.guidanceNote}</p>
              </div>
            );
          })()}

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {INTERVENTIONAL_SAFETY_ITEMS.map((item) => {
              const checked = checkedSafety.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleSafetyItem(item.id)}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/60'
                      : 'border-slate-200 bg-white hover:border-purple-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-wider text-purple-800">
                      {item.tag}
                    </p>
                    <p className="text-xs font-extrabold text-slate-900">{item.shortLabel}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{item.text}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-7 lg:col-span-5">
          <h3 className="text-lg font-black text-slate-950">Digital Cath Lab Specifications</h3>
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100">
            {INTERVENTIONAL_LAB_SPECS.map((spec) => (
              <div key={spec.param} className="p-3 text-xs">
                <p className="font-black uppercase tracking-wider text-purple-800">{spec.param}</p>
                <p className="mt-0.5 font-semibold text-slate-700">{spec.detail}</p>
              </div>
            ))}
          </div>
          <h3 className="pt-2 text-sm font-black text-slate-950">Key Day-Of Instructions</h3>
          <ul className="space-y-2">
            {INTERVENTIONAL_PRE_INSTRUCTIONS.map((inst) => (
              <li key={inst} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{inst}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prerequisites Quick Grid */}
      <section className="rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8">
        <h2 className="mb-4 text-xl font-black text-slate-950">
          9 Essential Pre-Procedure Clearance Requirements
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INTERVENTIONAL_PREREQUISITES_LIST.map((item) => (
            <div key={item.req} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-black text-purple-900">{item.req}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 8-STEP CLINICAL WORKFLOW */}
      <section id="journey" className="scroll-mt-32 space-y-5">
        <div className="text-center">
          <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
            End-to-End Patient Journey
          </span>
          <h2 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
            8-Step Interventional Cardiology Pathway
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {INTERVENTIONAL_PROCESS_STEPS.map((s) => {
            const Icon = getStepIcon(s.iconKey);
            return (
              <div
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-purple-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-purple-100 px-2.5 py-1 text-[10px] font-black uppercase text-purple-900">
                    {s.step}
                  </span>
                  <Icon className="h-4 w-4 text-purple-700" />
                </div>
                <p className="mt-2 font-mono text-[10px] font-bold text-slate-500">{s.duration}</p>
                <h3 className="mt-1 text-sm font-black text-slate-950">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.desc}</p>
                <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                  ✓ {s.checkpoint}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. RESULTS GUIDE & 4 REPORT DELIVERABLES */}
      <section className="space-y-5 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8">
        <div>
          <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
            Evidence-Based Interpretation
          </span>
          <h2 className="mt-1 text-2xl font-black text-slate-950">
            Understanding Angiogram Stenosis, FFR/iFR &amp; SYNTAX Results
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {INTERVENTIONAL_RESULTS_GUIDE.map((item) => (
            <div
              key={item.status}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <div className={`h-1.5 ${item.topBarClass}`} />
              <div className="space-y-2.5 p-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-black ${item.badgeClass}`}
                >
                  <span className={`h-2 w-2 rounded-full ${item.dotClass}`} />
                  {item.scoreTag}
                </span>
                <h3 className="text-sm font-black text-slate-950">{item.status}</h3>
                <p className="text-xs leading-relaxed text-slate-600">{item.meaning}</p>
                <p
                  className={`rounded-xl border px-3 py-1.5 text-[11px] font-bold ${item.footerToneClass}`}
                >
                  Next: {item.nextStep}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {INTERVENTIONAL_REPORT_DELIVERABLES.map((d) => (
            <div key={d.title} className="rounded-2xl border border-purple-100 bg-purple-50/40 p-3.5">
              <p className="text-xs font-black text-purple-950">{d.title}</p>
              <p className="mt-1 text-[11px] text-slate-600">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE COST QUOTE CONCIERGE */}
      <section
        id="cost"
        className="scroll-mt-32 rounded-[2rem] border border-purple-300/60 bg-gradient-to-br from-[#1b1038] via-[#341c64] to-[#1e293b] p-6 text-white shadow-xl sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-200">
              <Calculator className="h-3.5 w-3.5" /> Instant Procedure Cost Estimator
            </span>
            <h2 className="text-2xl font-black sm:text-3xl">
              Transparent Indicative Tariff Quote Concierge
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {INTERVENTIONAL_POPULAR_QUOTE_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSelectedQuoteProcedure(chip.name)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    selectedQuoteProcedure === chip.name
                      ? 'border-amber-300 bg-amber-300 text-slate-950'
                      : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <select
              aria-label="Select procedure for quote"
              value={selectedQuoteProcedure}
              onChange={(e) => setSelectedQuoteProcedure(e.target.value)}
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-bold text-white outline-none sm:text-sm"
            >
              {activeCatalog.map((item) => (
                <option key={item.srNo} value={item.name} className="text-slate-900">
                  {item.name} — ₹{formatInterventionalInr(item.price)}
                </option>
              ))}
            </select>
          </div>

          {quoteItem && (
            <div className="space-y-3 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md lg:col-span-5">
              <p className="text-[10px] font-black uppercase tracking-widest text-amber-200">
                {quoteItem.category}
              </p>
              <h3 className="text-base font-black text-white">{quoteItem.shortLabel}</h3>
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-black text-emerald-300">
                  ₹{formatInterventionalInr(quoteItem.price)}
                </span>
                <span className="text-sm font-semibold text-white/50 line-through">
                  ₹{formatInterventionalInr(quoteItem.mrp)}
                </span>
              </div>
              <p className="text-xs text-purple-100">
                {quoteItem.cathWindow} · {quoteItem.recoveryWindow} · Save ₹
                {formatInterventionalInr(quoteItem.savings)}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openBookingModal(quoteItem.name)}
                  className="rounded-xl bg-amber-400 px-3 py-2.5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                >
                  Lock Estimate
                </button>
                <a
                  href={INTERVENTIONAL_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-3 py-2.5 text-xs font-black text-white transition hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{INTERVENTIONAL_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. 10-STOP CATH LAB FACILITY SLIDER + LIGHTBOX */}
      <section
        id="facility"
        ref={sliderRef}
        className="scroll-mt-32 space-y-5 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
              Verified Infrastructure Tour
            </span>
            <h2 className="mt-1 text-2xl font-black text-slate-950">
              Inside Our 10-Stop Cardiac Catheterization Facility
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((v) => !v)}
              aria-label={isAutoPlaying ? 'Pause gallery' : 'Play gallery'}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-purple-50"
            >
              {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveSlide(
                  (prev) => (prev - 1 + trust.facilityGallery.length) % trust.facilityGallery.length,
                )
              }
              aria-label="Previous photo"
              className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-purple-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % trust.facilityGallery.length)
              }
              aria-label="Next photo"
              className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-purple-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {currentFacility && (
          <div className="relative overflow-hidden rounded-3xl bg-slate-900">
            <div className="relative aspect-[16/9] max-h-[460px] w-full">
              <Image
                src={currentFacility.image}
                alt={currentFacility.alt}
                width={900}
                height={520}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 58vw, 680px"
                quality={75}
                className={`h-full w-full object-cover ${currentFacility.objectPosition}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <button
                type="button"
                onClick={() => setLightboxImage(currentFacility)}
                aria-label="Expand image"
                className="absolute top-4 right-4 rounded-xl bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-black/75"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              <div className="absolute right-0 bottom-0 left-0 p-5 text-white">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-wider">
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur-sm">
                    {currentFacility.tag}
                  </span>
                  <span className="rounded-full bg-emerald-500/80 px-2.5 py-0.5">
                    {currentFacility.highlight}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-black sm:text-2xl">{currentFacility.title}</h3>
                <p className="mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
                  {currentFacility.subtitle}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {trust.facilityGallery.map((f, idx) => (
            <button
              key={f.tag}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`overflow-hidden rounded-xl border-2 transition ${
                idx === activeSlide
                  ? 'border-purple-600 shadow-sm'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <Image
                src={f.image}
                alt={f.zone}
                width={160}
                height={120}
                sizes="160px"
                quality={75}
                className="aspect-[4/3] w-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* 9. CLINICAL LEADERSHIP, ACCREDITATIONS & AWARDS */}
      <section id="medical-governance" className="scroll-mt-32 space-y-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {trust.leaders.map((doc) => (
            <div
              key={doc.name}
              className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
            >
              <div className={`h-1.5 ${doc.accentBarClass}`} />
              <div className="flex flex-col gap-4 p-5 sm:flex-row">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  width={112}
                  height={112}
                  sizes="112px"
                  quality={75}
                  className="h-28 w-28 shrink-0 rounded-2xl object-cover object-top shadow-sm"
                />
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-black text-purple-900">
                    {doc.tenureBadge}
                  </span>
                  <h3 className="text-lg font-black text-slate-950">{doc.name}</h3>
                  <p className="text-xs font-bold text-purple-800">{doc.role}</p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {doc.degrees} · {doc.registration}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">{doc.bio}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {doc.focus.map((f) => (
                      <span
                        key={f}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {trust.certificates.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setCertModal(cert)}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-purple-400 hover:shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Image src={cert.logo} alt={cert.name} width={88} height={40} sizes="80px" quality={75} className="h-9 w-auto object-contain" />
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-black ${cert.badgeToneClass}`}
                  >
                    {cert.code}
                  </span>
                </div>
                <h3 className="text-sm font-black text-slate-950">{cert.name}</h3>
                <p className="text-xs text-slate-600">{cert.desc}</p>
              </div>
              <span className="mt-3 text-[11px] font-bold text-purple-700">
                View Certificate →
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {trust.awards.map((aw) => (
            <div
              key={aw.id}
              className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center shadow-xs"
            >
              <Image
                src={aw.image}
                alt={aw.title}
                width={64}
                height={64}
                sizes="64px"
                quality={75}
                className="mx-auto h-16 w-16 rounded-xl object-contain"
              />
              <Award className="mx-auto mt-2 h-3.5 w-3.5 text-amber-500" />
              <p className="mt-1 text-xs font-black text-slate-950">{aw.title}</p>
              <p className="text-[10px] font-bold text-slate-500">
                {aw.year} · {aw.badgeLabel}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. PATIENT TESTIMONIALS */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-purple-800">
              Verified Patient Stories
            </span>
            <h2 className="mt-1 text-2xl font-black text-slate-950">
              Trusted Across Navi Mumbai, Mumbai, Thane, Pune &amp; Raigad
            </h2>
          </div>
          <a
            href={INTERVENTIONAL_GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-900 shadow-xs hover:border-purple-300"
          >
            <Image src={trust.googleGBadge} alt="Google" width={16} height={16} sizes="16px" quality={75} className="h-4 w-4 object-contain" />
            <span>
              {trust.googleRating.rating}★ ({trust.googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews)
            </span>
          </a>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {trust.testimonials.map((t) => (
            <article
              key={t.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <div className={`h-1 ${t.accentBarClass}`} />
              <div className="space-y-3 p-4">
                <div className="flex items-center gap-3">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={44}
                    height={44}
                    sizes="44px"
                    quality={75}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black text-slate-950">{t.name}</p>
                    <p className="truncate text-[11px] text-slate-500">{t.service}</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${t.domainToneClass}`}
                  >
                    {t.domainLabel}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                    {t.outcomeTag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 11. FAQS & CLINICAL REFERENCES */}
      <section
        id="faq"
        className="scroll-mt-32 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-sm sm:p-8"
      >
        <h2 className="text-2xl font-black text-slate-950">
          Frequently Asked Questions — {page.keyword}
        </h2>
        {activeFaqs === INTERVENTIONAL_BASE_FAQS && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {INTERVENTIONAL_FAQ_QUICK_TOPICS.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setOpenFaqIdx(t.idx)}
                className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[11px] font-bold text-purple-900 hover:bg-purple-100"
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-5 space-y-2.5">
          {activeFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-extrabold text-slate-950"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-purple-700 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-950">Peer-Reviewed Clinical References</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trust.references.map((ref) => (
            <a
              key={ref.url}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-purple-300"
            >
              <div>
                <span
                  className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-black ${ref.badgeToneClass}`}
                >
                  {ref.orgTag} · {ref.domain}
                </span>
                <p className="mt-2 text-xs font-black text-slate-950 group-hover:text-purple-800">
                  {ref.label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">{ref.citation}</p>
              </div>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-purple-700">
                Source <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close lightbox"
              className="absolute -top-10 right-0 rounded-full bg-white/20 p-2 text-white hover:bg-white/40"
            >
              <X className="h-5 w-5" />
            </button>
            <Image
              src={lightboxImage.image}
              alt={lightboxImage.alt}
              className="max-h-[80vh] w-auto rounded-2xl object-contain"
              width={1200}
              height={900}
              sizes="(max-width: 768px) 92vw, 760px"
              quality={75}
            />
            <p className="mt-2 text-center text-sm font-bold text-white">{lightboxImage.title}</p>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {certModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setCertModal(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCertModal(null)}
              aria-label="Close certificate"
              className="absolute top-4 right-4 rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-lg font-black text-slate-950">{certModal.name}</h3>
            <p className="text-xs text-slate-500">{certModal.authority}</p>
            <Image
              src={certModal.certImage}
              alt={certModal.name}
              className="mt-4 max-h-[65vh] w-full rounded-xl object-contain"
              width={1200}
              height={900}
              sizes="(max-width: 768px) 92vw, 760px"
              quality={75}
            />
          </div>
        </div>
      )}

      {/* Unified Booking Modal (API + Standardized WhatsApp Confirmation) */}
      {booking.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setBooking((p) => ({ ...p, open: false }))}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-6 py-4 text-white"
              style={{ background: INTERVENTIONAL_EXACT_SPECTRUM_CSS }}
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-90">
                  DM Interventional Cardiology Desk
                </p>
                <h3 className="text-lg font-black">Book / Request Verified Quote</h3>
              </div>
              <button
                type="button"
                onClick={() => setBooking((p) => ({ ...p, open: false }))}
                aria-label="Close booking modal"
                className="rounded-full bg-white/20 p-1.5 text-white hover:bg-white/35"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-3.5 p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="ic-booking-name" className="mb-1 block text-[11px] font-black uppercase tracking-wider text-slate-600">
                    Patient Name *
                  </label>
                  <input
                    id="ic-booking-name"
                    type="text"
                    required
                    value={booking.name}
                    onChange={(e) => setBooking((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label htmlFor="ic-booking-phone" className="mb-1 block text-[11px] font-black uppercase tracking-wider text-slate-600">
                    Mobile Number *
                  </label>
                  <input
                    id="ic-booking-phone"
                    type="tel"
                    required
                    value={booking.phone}
                    onChange={(e) => setBooking((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="10-digit mobile"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ic-booking-procedure" className="mb-1 block text-[11px] font-black uppercase tracking-wider text-slate-600">
                  Procedure
                </label>
                <select
                  id="ic-booking-procedure"
                  value={booking.procedure}
                  onChange={(e) => setBooking((p) => ({ ...p, procedure: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-purple-500"
                >
                  {activeCatalog.map((item) => (
                    <option key={item.srNo} value={item.name}>
                      {item.name} — ₹{formatInterventionalInr(item.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="ic-booking-city" className="mb-1 block text-[11px] font-black uppercase tracking-wider text-slate-600">
                    Area / City
                  </label>
                  <input
                    id="ic-booking-city"
                    type="text"
                    list="ic-areas"
                    value={booking.city}
                    onChange={(e) => setBooking((p) => ({ ...p, city: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold outline-none focus:border-purple-500"
                  />
                  <datalist id="ic-areas">
                    {INTERVENTIONAL_SERVICE_AREAS.map((a) => (
                      <option key={a} value={a} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor="ic-booking-date" className="mb-1 block text-[11px] font-black uppercase tracking-wider text-slate-600">
                    Preferred Date
                  </label>
                  <input
                    id="ic-booking-date"
                    type="date"
                    value={booking.date}
                    onChange={(e) => setBooking((p) => ({ ...p, date: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-black uppercase tracking-wider text-slate-600">
                  Preferred Slot
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {INTERVENTIONAL_APPOINTMENT_TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setBooking((p) => ({ ...p, time: opt.value }))}
                      className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                        booking.time === opt.value
                          ? 'border-purple-700 bg-purple-700 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {opt.short}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1 flex flex-wrap gap-1">
                  {INTERVENTIONAL_BOOKING_NOTE_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setBooking((p) => ({
                          ...p,
                          notes: p.notes.includes(chip)
                            ? p.notes
                            : `${p.notes ? `${p.notes}, ` : ''}${chip}`,
                        }))
                      }
                      className="rounded-md bg-purple-50 px-2 py-0.5 text-[10px] font-bold text-purple-800 hover:bg-purple-100"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={booking.notes}
                  onChange={(e) => setBooking((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Optional clinical notes (e.g., prior Echo, angiogram, Creatinine)..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-purple-500"
                />
              </div>

              {submitError && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-xs font-bold text-rose-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {submitDone && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-xs font-bold text-emerald-900">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Request saved &amp; WhatsApp confirmation opened!</span>
                  </span>
                  <Link
                    prefetch={false}
                    href={buildPayOnlineUrl({
                      service: booking.procedure,
                      name: booking.name,
                      phone: booking.phone,
                    })}
                    className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-black text-white hover:bg-indigo-700 transition whitespace-nowrap"
                  >
                    Pay Online (UPI / Bank) →
                  </Link>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-black text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
                style={{ background: INTERVENTIONAL_EXACT_SPECTRUM_CSS }}
              >
                <MessageCircle className="h-4 w-4" />
                <span>{submitting ? 'Submitting...' : 'Confirm & Send via WhatsApp'}</span>
              </button>

              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                <a href={INTERVENTIONAL_PHONE_HREF} className="inline-flex items-center gap-1 text-purple-800">
                  <Phone className="h-3.5 w-3.5" /> {INTERVENTIONAL_PHONE_DISPLAY}
                </a>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" /> In-Center Cath Lab Care
                </span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Compact Sticky Location Indicator */}
      {locationContext?.locationName && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-purple-100 bg-white/90 px-4 py-2.5 text-xs text-slate-600">
          <MapPin className="h-3.5 w-3.5 text-purple-700" />
          <span>
            Serving <strong className="text-slate-900">{locationContext.locationName}</strong>
            {locationContext.pincode ? ` (PIN ${locationContext.pincode})` : ''} ·{' '}
            {locationContext.nearestPartnerHub}
          </span>
        </div>
      )}
    </div>
  );
}
