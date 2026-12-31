'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Activity,
  ArrowLeftRight,
  ArrowUpDown,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  CreditCard,
  Droplets,
  ExternalLink,
  LayoutGrid,
  List,
  MapPin,
  Maximize2,
  MessageCircle,
  Minus,
  Phone,
  Scan,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  LIVER_APPOINTMENT_TIME_OPTIONS,
  LIVER_BOOKING_NOTE_CHIPS,
  LIVER_CATALOG_MAX_PRICE,
  LIVER_CATALOG_MIN_PRICE,
  LIVER_COMPARISON_ROWS,
  LIVER_EXACT_SPECTRUM_CSS,
  LIVER_GOOGLE_MAPS_URL,
  LIVER_IMAGES,
  LIVER_PHONE_DISPLAY,
  LIVER_PHONE_HREF,
  LIVER_POPULAR_QUOTE_CHIPS,
  LIVER_PREP_PROFILES,
  LIVER_PRE_INSTRUCTIONS,
  LIVER_PREREQUISITES_LIST,
  LIVER_PROCESS_STEPS,
  LIVER_REFERENCES,
  LIVER_REPORT_DELIVERABLES,
  LIVER_RESULTS_GUIDE,
  LIVER_SAFETY_DISCLOSURE_ITEMS,
  LIVER_SERVICE_AREAS,
  LIVER_SHORTHAND_ALIASES,
  LIVER_SUITES,
  LIVER_VARIANT_PAIRS,
  LIVER_WHATSAPP_NUMBER,
  FIBROSCAN_TECH_SPECS,
  formatLiverInr,
  type LiverCertificateItem,
  type LiverFibroscanCatalogItem,
  type LiverFibroscanCategory,
  type LiverModalityKind,
  type LiverPageData,
  type LiverPrepProfileId,
  type LiverProcessStep,
} from '@/config/liver-fibroscan';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

const QUICK_NAV_LINKS = [
  { href: '#liver-suites', label: '4 Suites' },
  { href: '#liver-procedure-list', label: '107 Rates' },
  { href: '#liver-comparison', label: 'Compare' },
  { href: '#preparation', label: 'Prep & Safety' },
  { href: '#journey', label: '8-Step Process' },
  { href: '#cost', label: 'Quote' },
  { href: '#facility', label: 'FibroScan Suite' },
  { href: '#medical-governance', label: 'Doctors' },
  { href: '#faq', label: 'FAQs' },
] as const;

const MODALITY_FILTER_OPTIONS: Array<{ value: 'All' | LiverModalityKind; label: string }> = [
  { value: 'All', label: 'All Modalities' },
  { value: 'FibroScan® VCTE (kPa)', label: 'VCTE (kPa)' },
  { value: 'FibroScan® CAP™ + VCTE', label: 'CAP™ + VCTE' },
  { value: 'Spleen + Liver SSM (100 Hz)', label: 'Spleen 100 Hz' },
  { value: 'XL / Pediatric Probe VCTE', label: 'XL / Pediatric' },
];

function renderStepIcon(iconKey: LiverProcessStep['iconKey']) {
  switch (iconKey) {
    case 'calendar':
      return <Calendar className="h-4 w-4 text-purple-700" />;
    case 'clipboard':
      return <ClipboardCheck className="h-4 w-4 text-indigo-700" />;
    case 'shield':
      return <ShieldCheck className="h-4 w-4 text-emerald-700" />;
    case 'droplets':
      return <Droplets className="h-4 w-4 text-cyan-700" />;
    case 'scan':
      return <Scan className="h-4 w-4 text-violet-700" />;
    case 'activity':
      return <Activity className="h-4 w-4 text-rose-700" />;
    case 'check':
      return <CheckCircle2 className="h-4 w-4 text-teal-700" />;
    default:
      return <Stethoscope className="h-4 w-4 text-amber-700" />;
  }
}

function getLocalIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getClinicalDossier(item: LiverFibroscanCatalogItem) {
  const lower = item.name.toLowerCase();
  const isTransplant = lower.includes('transplant');
  const isSsm = item.modality === 'Spleen + Liver SSM (100 Hz)';
  const isPed = lower.includes('pediatric');
  const isXl = item.modality === 'XL / Pediatric Probe VCTE' && !isPed;

  return {
    probeProtocol: isTransplant
      ? 'Calibrated graft right-lobe + 100 Hz spleen probe · 3–4 hr fast · regular meds OK'
      : isSsm
        ? 'Dual-organ liver + 100 Hz spleen probe · 3–4 hr fast · Baveno VII aligned'
        : isPed
          ? 'Child-calibrated S/M transducer · 2–3 hr light fast · zero sedation'
          : isXl
            ? 'Calibrated M / XL transducer (>25 mm depth) · 3 hr fast · water OK'
            : 'Calibrated M / XL skin probe · 3 hr light fast · plain water allowed',
    qualityRule: '≥10 valid shear-wave shots · IQR/median ≤30% WFUMB 2024 gating',
    deliverables: isSsm
      ? 'Liver kPa + 100 Hz Spleen SSM + CSPH Baveno VII triage chart + MD PDF'
      : 'Median kPa (F0–F4) + CAP™ dB/m (S0–S3) + probe QA log + MD PDF',
    followUpNote: 'Bring prior LFT, ultrasound, platelet count, or FibroScan® chart for matched trend.',
  };
}

interface LiverFibroscanInteractiveSuiteProps {
  data: LiverPageData;
}

export default function LiverFibroscanInteractiveSuite({
  data,
}: LiverFibroscanInteractiveSuiteProps) {
  const { catalog, trust, page, locationContext, routeSlug } = data;

  const defaultProcName = useMemo(() => {
    const found = catalog.find((p) => p.name === page.defaultCatalogProcedureName);
    return found?.name ?? catalog[0]?.name ?? 'FibroScan Test';
  }, [catalog, page.defaultCatalogProcedureName]);

  const defaultArea =
    locationContext?.locationName || locationContext?.macroRegionName || 'Kharghar';

  const catalogByName = useMemo(
    () => new Map<string, LiverFibroscanCatalogItem>(catalog.map((c) => [c.name, c])),
    [catalog],
  );

  // Directory filters & state
  const [selectedSuite, setSelectedSuite] = useState<'All' | LiverFibroscanCategory>('All');
  const [selectedModality, setSelectedModality] = useState<'All' | LiverModalityKind>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [expandedProtocol, setExpandedProtocol] = useState<string | null>(null);
  const [comparePair, setComparePair] = useState<[string, string] | null>(null);

  // Prep checklist & profiles
  const [prepProfile, setPrepProfile] = useState<LiverPrepProfileId>('standard');
  const [checkedPrepIds, setCheckedPrepIds] = useState<string[]>([
    'light-fasting',
    'prior-reports',
    'alcohol-exercise',
  ]);

  // Quote concierge
  const [quoteProcName, setQuoteProcName] = useState(defaultProcName);
  const [quoteArea, setQuoteArea] = useState(defaultArea);
  const [quoteSlot, setQuoteSlot] = useState<string>(LIVER_APPOINTMENT_TIME_OPTIONS[0].value);

  // Facility slider & lightbox
  const [facilityIdx, setFacilityIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string; caption?: string } | null>(null);
  const [activeCert, setActiveCert] = useState<LiverCertificateItem | null>(null);

  // Awards coverflow & reviews slider
  const [awardIdx, setAwardIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);

  // FAQ search & accordion
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Booking Modal state (wired to POST /api/leads/submit + unified WhatsApp URL)
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProcName, setModalProcName] = useState(defaultProcName);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientArea, setPatientArea] = useState(defaultArea);
  const [patientDate, setPatientDate] = useState(getLocalIsoDate(0));
  const [patientSlot, setPatientSlot] = useState<string>(LIVER_APPOINTMENT_TIME_OPTIONS[0].value);
  const [patientNotes, setPatientNotes] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<{ leadId?: string; waUrl: string } | null>(null);

  const areaOptions = useMemo(() => {
    const base = [...LIVER_SERVICE_AREAS];
    if (defaultArea && !base.includes(defaultArea as (typeof LIVER_SERVICE_AREAS)[number])) {
      return [defaultArea, ...base];
    }
    return base;
  }, [defaultArea]);

  const filteredProtocols = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const aliasTarget = q ? LIVER_SHORTHAND_ALIASES[q]?.toLowerCase() : undefined;

    const list = catalog.filter((item) => {
      if (selectedSuite !== 'All' && item.category !== selectedSuite) return false;
      if (selectedModality !== 'All' && item.modality !== selectedModality) return false;
      if (!q) return true;
      const haystack = `${item.name} ${item.shortLabel} ${item.category} ${item.modality} ${item.description} ${item.searchTerms ?? ''}`.toLowerCase();
      return haystack.includes(q) || (aliasTarget ? item.name.toLowerCase() === aliasTarget : false);
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price || a.srNo - b.srNo);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price || a.srNo - b.srNo);
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [catalog, selectedSuite, selectedModality, searchQuery, sortBy]);

  const selectedQuoteItem = catalogByName.get(quoteProcName) ?? catalog[0];
  const selectedModalItem = catalogByName.get(modalProcName) ?? catalog[0];

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return page.faqs;
    return page.faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        (f.topic ?? '').toLowerCase().includes(q),
    );
  }, [faqQuery, page.faqs]);

  function openBookingModal(procedureName: string, presetArea?: string) {
    setModalProcName(procedureName);
    if (presetArea) setPatientArea(presetArea);
    setSubmitError(null);
    setSubmitSuccess(null);
    setModalOpen(true);
  }

  function applyPrepProfile(profileId: LiverPrepProfileId) {
    setPrepProfile(profileId);
    const found = LIVER_PREP_PROFILES.find((p) => p.id === profileId);
    if (found) setCheckedPrepIds([...found.presetIds]);
  }

  function toggleChecklistItem(id: string) {
    setCheckedPrepIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function toggleNoteChip(chip: string) {
    setPatientNotes((prev) => {
      const parts = prev
        .split(' · ')
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.includes(chip)) return parts.filter((s) => s !== chip).join(' · ');
      return [...parts, chip].join(' · ');
    });
  }

  function buildLiverWhatsAppUrl(params: {
    proc: LiverFibroscanCatalogItem;
    name: string;
    phone: string;
    email?: string;
    area: string;
    date: string;
    slot: string;
    notes?: string;
    leadId?: string;
  }) {
    const msg = buildWhatsAppBookingMessage({
      title: 'NEW LIVER & FIBROSCAN BOOKING REQUEST',
      serviceDetails: [
        { icon: '📄', label: 'Enquiry Page', value: page.keyword },
        { icon: '🫁', label: 'Protocol', value: params.proc.name },
        { icon: '🔬', label: 'Modality', value: params.proc.modality },
        { icon: '💰', label: 'Indicative Tariff', value: formatWhatsAppPrice(params.proc.price, params.proc.mrp) },
        { icon: '⏱', label: 'Preparation', value: params.proc.fastingWindow },
        { icon: '🆔', label: 'Booking Ref', value: params.leadId },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: params.name },
        { icon: '📞', label: 'Phone Number', value: params.phone },
        { icon: '📧', label: 'Email', value: params.email },
        { icon: '📅', label: 'Preferred Date', value: params.date },
        { icon: '🕐', label: 'Preferred Slot', value: params.slot },
        { icon: '📍', label: 'Preferred Hub / Area', value: params.area },
        { icon: '📝', label: 'Prep / Clinical Notes', value: params.notes },
      ],
      portalName: 'Liver & FibroScan® Portal',
    });
    return buildWhatsAppSendUrl(msg, LIVER_WHATSAPP_NUMBER);
  }

  async function handleModalSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    const cleanName = patientName.trim();
    const cleanPhone = patientPhone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setSubmitError('Please enter patient full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setSubmitError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!consentChecked) {
      setSubmitError('Please confirm consent for appointment callback & report coordination.');
      return;
    }

    setSubmitting(true);
    try {
      const searchParams =
        typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      const sourcePath =
        typeof window !== 'undefined' ? window.location.pathname : locationContext?.canonicalPath || '';

      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: patientPhone.trim(),
          email: patientEmail.trim() || undefined,
          service: selectedModalItem.name,
          serviceSlug: routeSlug,
          city: patientArea,
          location: patientArea,
          pincode: locationContext?.pincode || '410210',
          collectionMode: 'center',
          preferredDate: patientDate,
          preferredSlot: patientSlot,
          notes: patientNotes.trim() || undefined,
          channel: 'liver_fibroscan_modal',
          sourcePagePath: sourcePath,
          consentAcceptedAt: new Date().toISOString(),
          utmSource: searchParams?.get('utm_source') || undefined,
          utmMedium: searchParams?.get('utm_medium') || undefined,
          utmCampaign: searchParams?.get('utm_campaign') || undefined,
        }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        id?: string;
        leadId?: string;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(json.error || 'Could not save booking request. Please try WhatsApp below.');
      }

      const refId = json.leadId || json.id;
      const waUrl = buildLiverWhatsAppUrl({
        proc: selectedModalItem,
        name: cleanName,
        phone: patientPhone.trim(),
        email: patientEmail.trim() || undefined,
        area: patientArea,
        date: patientDate,
        slot: patientSlot,
        notes: patientNotes.trim() || undefined,
        leadId: refId,
      });

      setSubmitSuccess({ leadId: refId, waUrl });
      if (typeof window !== 'undefined') {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit booking.');
    } finally {
      setSubmitting(false);
    }
  }

  const activeFacility = trust.facilityGallery[facilityIdx % trust.facilityGallery.length];
  const activeReview = trust.testimonials[reviewIdx % trust.testimonials.length];
  const activeAward = trust.awards[awardIdx % trust.awards.length];

  return (
    <div className="w-full space-y-10 pb-6 sm:space-y-12">
      {/* Quick-Jump Navigation Pill Strip */}
      <nav
        aria-label="Liver & FibroScan sections"
        className="sticky top-[74px] z-30 border-y border-purple-200/80 bg-white/95 py-2.5 shadow-xs backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-x-auto px-4 sm:px-6 lg:px-8">
          <div className="flex shrink-0 items-center gap-1.5">
            {QUICK_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-900"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Link
              prefetch={false}
              href="/pay-online"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-black text-emerald-900 transition hover:bg-emerald-100"
            >
              <CreditCard className="h-3.5 w-3.5" />
              Pay Online
            </Link>
            <button
              type="button"
              onClick={() => openBookingModal(defaultProcName)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-700 to-indigo-800 px-3.5 py-1.5 text-[11px] font-black text-white shadow-sm transition hover:opacity-95"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Slot
            </button>
          </div>
        </div>
      </nav>

      {/* SECTION 1 — 4 Signature 3D Pop-Out Arch Suite Rate Cards */}
      <section id="liver-suites" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-purple-900">
              <Sparkles className="h-3.5 w-3.5 text-purple-600" />
              4 Specialized Hepatology Suites · ₹{formatLiverInr(LIVER_CATALOG_MIN_PRICE)}–₹{formatLiverInr(LIVER_CATALOG_MAX_PRICE)}
            </span>
            <h2
              id="liver-suites-heading"
              className="text-2xl font-black tracking-tight text-slate-950 sm:text-4xl"
            >
              Choose Your Liver &amp; FibroScan® Suite
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              107 verified transient elastography, CAP™ steatosis, 100 Hz Spleen SSM &amp; etiology-specific staging protocols — zero needles, zero radiation, zero hidden charges.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={LIVER_PHONE_HREF}
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs font-extrabold text-purple-900 shadow-xs hover:bg-purple-50"
            >
              <Phone className="h-3.5 w-3.5" /> {LIVER_PHONE_DISPLAY}
            </a>
            <Link
              prefetch={false}
              href="/pay-online"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-900 shadow-xs hover:bg-emerald-100"
            >
              <CreditCard className="h-3.5 w-3.5" /> Pay Online (UPI / ICICI)
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {LIVER_SUITES.map((suite) => (
            <article
              key={suite.id}
              className={`group relative flex flex-col overflow-hidden rounded-[2rem] border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${suite.archTheme.cardBorderClass}`}
            >
              <div className="h-1.5 w-full" style={{ background: LIVER_EXACT_SPECTRUM_CSS }} />
              {/* 3D Arch Header */}
              <div className={`relative px-5 pt-5 pb-4 ${suite.archTheme.archBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-900 shadow-xs">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] text-white" style={{ backgroundColor: suite.archTheme.lineColor }}>
                      {suite.badgeNumber}
                    </span>
                    {suite.topPillLabel}
                  </span>
                  <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-[10px] font-black text-white">
                    {suite.discountBadge}
                  </span>
                </div>

                <div className="mt-4 flex justify-center">
                  <div className={`relative flex h-36 w-full items-center justify-center overflow-hidden rounded-t-[3rem] rounded-b-2xl border bg-white/80 p-2 ${suite.archTheme.accentBorder}`}>
                    <Image
                      src={suite.imageUrl}
                      alt={suite.imageAlt}
                      width={260}
                      height={144}
                      sizes="(max-width: 640px) 220px, 260px"
                      quality={75}
                      className="h-full w-auto object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {suite.tags.map((tag) => (
                    <span key={tag} className={`rounded-full px-2 py-0.5 text-[9px] font-black tracking-wide ${suite.archTheme.tagClass}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-black leading-snug text-slate-950">{suite.title}</h3>
                  <span className="shrink-0 text-right text-[10px] font-bold text-slate-500">
                    {suite.countNumber} {suite.countUnit}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{suite.subtitle}</p>

                {/* Telemetry Strip */}
                <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-slate-100 bg-slate-50 p-2 text-center">
                  {suite.telemetry.map((t) => (
                    <div key={t.label}>
                      <p className={`text-[11px] font-black ${suite.archTheme.telemetryValClass}`}>{t.val}</p>
                      <p className="text-[9px] font-semibold text-slate-500">{t.label}</p>
                    </div>
                  ))}
                </div>

                {/* Top 5 Protocols */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between px-1 text-[10px] font-black uppercase tracking-wider text-slate-600">
                    <span>{suite.colHeaders[0]}</span>
                    <span>{suite.colHeaders[1]}</span>
                  </div>
                  {suite.parameters.map((row) => (
                    <button
                      key={row.param}
                      type="button"
                      onClick={() => openBookingModal(row.procedureName)}
                      className={`group/row flex w-full items-center justify-between gap-2 rounded-xl border border-transparent bg-slate-50/70 px-2.5 py-2 text-left transition ${suite.archTheme.rowHoverClass}`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-extrabold text-slate-900">{row.param}</p>
                        <p className="truncate text-[10px] text-slate-500">{row.detail}</p>
                      </div>
                      <span className={`shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-black transition ${suite.archTheme.pricePillClass}`}>
                        ₹{formatLiverInr(row.price)}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Pricing & CTAs */}
                <div className="mt-auto pt-4">
                  <div className={`mb-3 flex items-center justify-between rounded-xl border px-3 py-2 ${suite.archTheme.rangeBoxClass}`}>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-wider opacity-75">Starts At</p>
                      <p className="text-lg font-black leading-none">
                        ₹{suite.offerPrice}{' '}
                        <span className="text-xs font-semibold line-through opacity-55">₹{suite.mrp}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold uppercase opacity-75">Full Suite</p>
                      <p className="text-xs font-black">{suite.suiteRange}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBookingModal(suite.primaryProcedureName)}
                    className={`w-full rounded-xl bg-gradient-to-r px-4 py-2.5 text-xs font-black text-white shadow-sm transition ${suite.archTheme.ctaGradient}`}
                  >
                    {suite.archTheme.primaryCtaLabel} →
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSuite(suite.filterKey);
                      document.getElementById('liver-procedure-list')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`mt-2 w-full rounded-xl border px-3 py-1.5 text-[11px] font-bold transition ${suite.archTheme.secondaryBtnClass}`}
                  >
                    Filter {suite.countNumber} {suite.shortPillLabel} Rates
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 2 — Full 107-Protocol Filterable, Sortable Directory */}
      <section id="liver-procedure-list" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-purple-200/80 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
                Complete Transparent Tariff Directory
              </p>
              <h2 id="liver-directory-heading" className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
                All {catalog.length} Verified Liver &amp; FibroScan® Protocols
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Search by test name or shorthand (e.g. <strong>cap</strong>, <strong>masld</strong>, <strong>ssm</strong>, <strong>xl probe</strong>, <strong>hbv</strong>, <strong>cirrhosis</strong>).
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center" data-testid="directory-kpi-tiles">
              <div className="rounded-xl border border-purple-100 bg-purple-50/70 px-3 py-2">
                <p className="text-base font-black text-purple-900">{filteredProtocols.length}</p>
                <p className="text-[10px] font-bold text-slate-600">Shown</p>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2">
                <p className="text-base font-black text-emerald-900">₹{formatLiverInr(LIVER_CATALOG_MIN_PRICE)}</p>
                <p className="text-[10px] font-bold text-slate-600">Starts At</p>
              </div>
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-2">
                <p className="text-base font-black text-blue-900">~2 hr</p>
                <p className="text-[10px] font-bold text-slate-600">MD PDF</p>
              </div>
            </div>
          </div>

          {/* Search & Controls */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                aria-label="Search Liver FibroScan protocols"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FibroScan, CAP, MASLD, Spleen SSM, HBV, HCV, XL Probe..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm font-medium text-slate-900 outline-none focus:border-purple-500 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-bold text-slate-700">
                <ArrowUpDown className="h-3.5 w-3.5 text-purple-700" />
                <select
                  aria-label="Sort protocols"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-transparent outline-none"
                >
                  <option value="default">Clinical Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name (A–Z)</option>
                </select>
              </div>
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold ${viewMode === 'cards' ? 'bg-white text-purple-900 shadow-xs' : 'text-slate-600'}`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" /> Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold ${viewMode === 'table' ? 'bg-white text-purple-900 shadow-xs' : 'text-slate-600'}`}
                >
                  <List className="h-3.5 w-3.5" /> Table
                </button>
              </div>
            </div>
          </div>

          {/* Suite Tabs & Modality Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(['All', ...LIVER_SUITES.map((s) => s.filterKey)] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedSuite(cat)}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                  selectedSuite === cat
                    ? 'border-purple-700 bg-purple-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300'
                }`}
              >
                {cat === 'All' ? `All Suites (${catalog.length})` : LIVER_SUITES.find((s) => s.filterKey === cat)?.shortPillLabel ?? cat}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {MODALITY_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedModality(opt.value)}
                className={`rounded-full border px-2.5 py-1 text-[10px] font-bold transition ${
                  selectedModality === opt.value
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Paired Comparison Banner */}
          {comparePair && (
            <div className="mt-5 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-indigo-900">
                  <ArrowLeftRight className="h-4 w-4" /> Side-by-Side Protocol Comparison
                </p>
                <button
                  type="button"
                  onClick={() => setComparePair(null)}
                  aria-label="Close procedure comparison"
                  className="rounded-lg bg-white p-1 text-slate-600 hover:text-slate-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {comparePair.map((name) => {
                  const p = catalogByName.get(name);
                  if (!p) return null;
                  return (
                    <div key={name} className="rounded-xl border border-indigo-200 bg-white p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-black text-slate-950">{p.name}</h3>
                        <span className="shrink-0 rounded-lg bg-purple-700 px-2 py-0.5 text-xs font-black text-white">
                          ₹{formatLiverInr(p.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-semibold text-indigo-800">{p.modality} · {p.fastingWindow}</p>
                      <p className="mt-1.5 text-xs text-slate-600">{p.description}</p>
                      <button
                        type="button"
                        onClick={() => openBookingModal(p.name)}
                        className="mt-3 w-full rounded-lg bg-slate-900 py-1.5 text-xs font-bold text-white hover:bg-purple-800"
                      >
                        Book This Protocol
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Directory Body */}
          {filteredProtocols.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-bold text-slate-700">No protocols match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSuite('All');
                  setSelectedModality('All');
                }}
                className="mt-3 rounded-xl bg-purple-700 px-4 py-2 text-xs font-bold text-white"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'table' ? (
            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                <thead className="bg-slate-50 font-black uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Protocol</th>
                    <th className="px-4 py-3">Modality</th>
                    <th className="px-4 py-3">Prep</th>
                    <th className="px-4 py-3 text-right">Tariff (₹)</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {filteredProtocols.map((item) => (
                    <tr key={item.slug} className="hover:bg-purple-50/40">
                      <td className="px-4 py-3 font-mono text-slate-600">{item.srNo}</td>
                      <td className="px-4 py-3">
                        <p className="font-extrabold text-slate-900">{item.name}</p>
                        <p className="line-clamp-1 text-[11px] text-slate-500">{item.description}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap font-semibold text-purple-800">{item.modality}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-slate-600">{item.fastingWindow}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <span className="font-black text-slate-950">₹{formatLiverInr(item.price)}</span>{' '}
                        <span className="text-[10px] text-slate-600 line-through">₹{formatLiverInr(item.mrp)}</span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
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
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProtocols.map((item) => {
                const isExpanded = expandedProtocol === item.slug;
                const pairTarget = LIVER_VARIANT_PAIRS[item.name];
                const dossier = isExpanded ? getClinicalDossier(item) : null;
                return (
                  <article
                    key={item.slug}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-purple-300 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2 py-0.5 text-[10px] font-black text-purple-800 border border-purple-200">
                        #{item.srNo} · {item.modality}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-black text-emerald-800">
                        {item.discountPct}% OFF
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-black leading-snug text-slate-950">{item.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-600">
                      <span className="rounded-md bg-white px-2 py-0.5 border border-slate-200">{item.fastingWindow}</span>
                      <span className="rounded-md bg-white px-2 py-0.5 border border-slate-200">{item.scanWindow}</span>
                      <span className="rounded-md bg-white px-2 py-0.5 border border-slate-200">{item.reportTat}</span>
                    </div>

                    {dossier && (
                      <div className="mt-3 grid grid-cols-1 gap-2 rounded-xl border border-purple-200 bg-purple-50/50 p-3 text-[11px] sm:grid-cols-2">
                        <div>
                          <p className="font-black text-purple-900">Probe &amp; Prep</p>
                          <p className="text-slate-700">{dossier.probeProtocol}</p>
                        </div>
                        <div>
                          <p className="font-black text-purple-900">WFUMB QA Rule</p>
                          <p className="text-slate-700">{dossier.qualityRule}</p>
                        </div>
                        <div>
                          <p className="font-black text-purple-900">Report Output</p>
                          <p className="text-slate-700">{dossier.deliverables}</p>
                        </div>
                        <div>
                          <p className="font-black text-purple-900">Follow-Up</p>
                          <p className="text-slate-700">{dossier.followUpNote}</p>
                        </div>
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <div>
                        <span className="text-base font-black text-slate-950">₹{formatLiverInr(item.price)}</span>{' '}
                        <span className="text-[11px] text-slate-600 line-through">₹{formatLiverInr(item.mrp)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {pairTarget && (
                          <button
                            type="button"
                            onClick={() => setComparePair([item.name, pairTarget])}
                            title={`Compare with ${pairTarget}`}
                            aria-label={`Compare with ${pairTarget}`}
                            className="rounded-lg border border-indigo-200 bg-indigo-50 p-1.5 text-indigo-800 hover:bg-indigo-100"
                          >
                            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setExpandedProtocol(isExpanded ? null : item.slug)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:border-purple-300"
                        >
                          {isExpanded ? 'Hide' : 'Details'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openBookingModal(item.name)}
                          className="rounded-lg bg-purple-700 px-3 py-1.5 text-[11px] font-black text-white hover:bg-purple-800"
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3 — 4-Suite Comparison Matrix */}
      <section id="liver-comparison" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            Side-by-Side Clinical Matrix
          </p>
          <h2 id="liver-comparison-heading" className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
            Compare All 4 FibroScan® &amp; Elastography Suites
          </h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200" id="full-comparison-matrix">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Clinical Feature</th>
                  <th className="px-4 py-3 font-bold">Core VCTE</th>
                  <th className="px-4 py-3 font-bold">Fatty / MASLD</th>
                  <th className="px-4 py-3 font-bold">Cirrhosis / SSM</th>
                  <th className="px-4 py-3 font-bold">Viral / Biliary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {LIVER_COMPARISON_ROWS.map((row) => {
                  const renderCell = (v: string) => {
                    if (v === 'included') return <Check className="h-4 w-4 text-emerald-600" />;
                    if (v === 'excluded') return <Minus className="h-4 w-4 text-slate-300" />;
                    return <span className="font-semibold text-slate-700">{v}</span>;
                  };
                  return (
                    <tr key={row.parameter} className="hover:bg-purple-50/30">
                      <td className="px-4 py-3 font-extrabold text-slate-900">{row.parameter}</td>
                      <td className="px-4 py-3">{renderCell(row.core)}</td>
                      <td className="px-4 py-3">{renderCell(row.masld)}</td>
                      <td className="px-4 py-3">{renderCell(row.ssm)}</td>
                      <td className="px-4 py-3">{renderCell(row.viral)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Prerequisites, Interactive Prep Checklist & Technical Specs */}
      <section id="preparation" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 6-item Checklist */}
          <div className="rounded-[2rem] border border-purple-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-7" id="prep-safety-checklist">
            <h2 id="liver-process-heading" className="text-xl font-black text-slate-950 sm:text-2xl">
              Interactive Pre-Scan Preparation Checklist
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Choose your clinical profile to pre-load exact fasting, probe &amp; report rules.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {LIVER_PREP_PROFILES.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => applyPrepProfile(prof.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    prepProfile === prof.id
                      ? 'border-purple-700 bg-purple-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300'
                  }`}
                >
                  {prof.label}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {LIVER_SAFETY_DISCLOSURE_ITEMS.map((item) => {
                const checked = checkedPrepIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50/70'
                        : 'border-slate-200 bg-slate-50/60 hover:border-purple-200'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        checked ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {item.shortLabel}{' '}
                        <span className="ml-1 rounded bg-white px-1.5 py-0.5 text-[9px] font-black text-purple-800 border border-purple-200">
                          {item.tag}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">{item.text}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tech Specs & Quick Prep */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-base font-black text-slate-950">System Specifications &amp; WFUMB QA</h3>
              <dl className="mt-3 divide-y divide-slate-100 text-xs">
                {FIBROSCAN_TECH_SPECS.map((spec) => (
                  <div key={spec.param} className="flex justify-between gap-3 py-2.5">
                    <dt className="font-bold text-slate-500">{spec.param}</dt>
                    <dd className="text-right font-extrabold text-slate-900">{spec.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6" id="prep-prerequisites">
              <h3 className="text-base font-black text-slate-950">Quick Pre-Scan Guidelines</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {LIVER_PRE_INSTRUCTIONS.map((ins) => (
                  <div key={ins.title} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-black ${ins.badgeClass}`}>
                      {ins.badge}
                    </span>
                    <p className="mt-1 text-xs font-extrabold text-slate-900">{ins.title}</p>
                    <p className="mt-0.5 text-[10px] leading-snug text-slate-600">{ins.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 9 Prerequisites Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LIVER_PREREQUISITES_LIST.map((p) => (
            <div key={p.req} className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xs">
              <p className="text-xs font-black text-purple-900">{p.req}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5 — 8-Step Patient Journey Timeline */}
      <section id="journey" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
            End-to-End Clinical Flow
          </p>
          <h2 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
            8-Step Painless FibroScan® Journey
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LIVER_PROCESS_STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-purple-900 border border-purple-200">
                    {renderStepIcon(s.iconKey)}
                    {s.step}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">{s.duration}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-black text-slate-950">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.desc}</p>
                <p className="mt-2 text-[10px] font-extrabold text-emerald-800">✓ {s.checkpoint}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — Results Guide, Deliverables & Live Quote Concierge */}
      <section id="cost" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3" data-testid="results-guide-cards">
          {LIVER_RESULTS_GUIDE.map((r) => (
            <div key={r.status} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className={`h-1.5 w-full ${r.topBarClass}`} />
              <div className="p-5">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-black ${r.badgeClass}`}>
                  <span className={`h-2 w-2 rounded-full ${r.dotClass}`} />
                  {r.status}
                </span>
                <p className="mt-2 text-[11px] font-bold text-slate-500">{r.scoreTag}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">{r.meaning}</p>
                <p className={`mt-3 rounded-xl border px-3 py-2 text-[11px] font-extrabold ${r.footerToneClass}`}>
                  {r.nextStep}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" data-testid="report-deliverables-grid">
          {LIVER_REPORT_DELIVERABLES.map((d) => (
            <div key={d.title} className="rounded-2xl border border-purple-100 bg-white p-4 shadow-xs">
              <p className="text-xs font-black text-purple-900">{d.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{d.desc}</p>
            </div>
          ))}
        </div>

        {/* Live Quote Concierge */}
        <div id="liver-quote-concierge" className="mt-6 rounded-[2rem] border border-purple-200 bg-gradient-to-br from-[#1f133b] via-[#341c63] to-[#1e1b4b] p-6 text-white shadow-xl sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
                <Calculator className="h-4 w-4" /> Live 107-Protocol Quote Concierge
              </p>
              <h2 className="text-2xl font-black sm:text-3xl">Instant FibroScan® Tariff &amp; Slot Estimate</h2>
              <div className="flex flex-wrap gap-1.5">
                {LIVER_POPULAR_QUOTE_CHIPS.map((chip) => (
                  <button
                    key={chip.name}
                    type="button"
                    onClick={() => setQuoteProcName(chip.name)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                      quoteProcName === chip.name
                        ? 'border-amber-300 bg-amber-300 text-slate-950'
                        : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                <label htmlFor="concierge-proc-select" className="sr-only">
                  Select procedure
                </label>
                <select
                  id="concierge-proc-select"
                  aria-label="Select procedure"
                  value={quoteProcName}
                  onChange={(e) => setQuoteProcName(e.target.value)}
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-bold text-white outline-none"
                >
                  {catalog.map((item) => (
                    <option key={item.slug} value={item.name} className="text-slate-900">
                      {item.name} — ₹{formatLiverInr(item.price)}
                    </option>
                  ))}
                </select>
                <label htmlFor="concierge-area-select" className="sr-only">
                  Select location area
                </label>
                <select
                  id="concierge-area-select"
                  aria-label="Select location area"
                  value={quoteArea}
                  onChange={(e) => setQuoteArea(e.target.value)}
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-bold text-white outline-none"
                >
                  {areaOptions.map((a) => (
                    <option key={a} value={a} className="text-slate-900">
                      {a}
                    </option>
                  ))}
                </select>
                <label htmlFor="concierge-slot-select" className="sr-only">
                  Select preferred time slot
                </label>
                <select
                  id="concierge-slot-select"
                  aria-label="Select preferred time slot"
                  value={quoteSlot}
                  onChange={(e) => setQuoteSlot(e.target.value)}
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-bold text-white outline-none"
                >
                  {LIVER_APPOINTMENT_TIME_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="text-slate-900">
                      {opt.short}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md lg:col-span-5">
              <p className="text-xs font-bold text-purple-200">{selectedQuoteItem.modality}</p>
              <p className="mt-1 text-lg font-black">{selectedQuoteItem.name}</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-amber-300">₹{formatLiverInr(selectedQuoteItem.price)}</span>
                <span className="text-sm text-white/85 line-through">₹{formatLiverInr(selectedQuoteItem.mrp)}</span>
                <span className="rounded-full bg-emerald-500/25 px-2 py-0.5 text-[10px] font-black text-emerald-200">
                  Save ₹{formatLiverInr(selectedQuoteItem.savings)}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-purple-100">
                {selectedQuoteItem.fastingWindow} · {selectedQuoteItem.scanWindow} · {selectedQuoteItem.reportTat}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openBookingModal(selectedQuoteItem.name, quoteArea)}
                  className="flex-1 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                >
                  Lock This Rate &amp; Book →
                </button>
                <Link
                  prefetch={false}
                  href="/pay-online"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  Pay Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — 8-Zone Facility Slider */}
      <section id="facility" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
                8 Verified Infrastructure Zones
              </p>
              <h2 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
                Inside Our Dedicated FibroScan® Facility
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous facility photo"
                onClick={() => setFacilityIdx((i) => (i - 1 + trust.facilityGallery.length) % trust.facilityGallery.length)}
                className="rounded-full border border-slate-200 p-2 hover:bg-purple-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next facility photo"
                onClick={() => setFacilityIdx((i) => (i + 1) % trust.facilityGallery.length)}
                className="rounded-full border border-slate-200 p-2 hover:bg-purple-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-7">
              <Image
                src={activeFacility.image}
                alt={activeFacility.alt}
                width={900}
                height={520}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 58vw, 680px"
                quality={75}
                className="aspect-[16/10] w-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: activeFacility.image,
                    alt: activeFacility.alt,
                    caption: activeFacility.subtitle,
                  })
                }
                className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm hover:bg-slate-950"
              >
                <Maximize2 className="h-3.5 w-3.5" /> Zoom
              </button>
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div>
                <span className="rounded-full bg-purple-100 px-2.5 py-1 text-[10px] font-black text-purple-900">
                  {activeFacility.tag} · {activeFacility.durationTag}
                </span>
                <h3 className="mt-3 text-xl font-black text-slate-950">{activeFacility.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeFacility.subtitle}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-900 border border-emerald-200">
                  <ShieldCheck className="h-4 w-4" /> {activeFacility.highlight}
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {trust.facilityGallery.map((z, idx) => (
                  <button
                    key={z.tag}
                    type="button"
                    aria-label={`View ${z.zone}`}
                    onClick={() => setFacilityIdx(idx)}
                    className={`overflow-hidden rounded-xl border p-0.5 transition ${
                      idx === facilityIdx ? 'border-purple-600 ring-2 ring-purple-200' : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Image src={z.image} alt="" width={120} height={70} sizes="120px" quality={75} className="aspect-[16/10] w-full rounded-lg object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — Clinical Governance, Accreditations, Awards & Reviews */}
      <section id="medical-governance" className="mx-auto max-w-7xl scroll-mt-28 space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {trust.leaders.map((doc) => (
            <article key={doc.name} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <div className={`h-1.5 w-full ${doc.accentBarClass}`} />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                <Image
                  src={doc.image}
                  alt={`${doc.name} — ${doc.role}`}
                  width={112}
                  height={112}
                  sizes="112px"
                  quality={75}
                  className="h-28 w-28 shrink-0 rounded-2xl border border-purple-100 object-cover object-top"
                />
                <div>
                  <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[10px] font-black text-purple-900 border border-purple-200">
                    {doc.tenureBadge}
                  </span>
                  <h3 className="mt-1.5 text-lg font-black text-slate-950">{doc.name}</h3>
                  <p className="text-xs font-extrabold text-purple-800">{doc.role}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">{doc.degrees} · Reg: {doc.registration}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{doc.bio}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Accreditations */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {trust.certificates.map((cert) => (
            <div key={cert.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className={`h-1 w-full ${cert.accentBarClass}`} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <Image src={cert.logo} alt={cert.name} width={88} height={40} sizes="80px" quality={75} className="h-9 w-auto object-contain" />
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-black ${cert.badgeToneClass}`}>{cert.code}</span>
                </div>
                <h3 className="mt-3 text-sm font-black text-slate-950">{cert.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{cert.desc}</p>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="mt-auto pt-3 text-left text-[11px] font-extrabold text-purple-700 hover:underline"
                >
                  View Certificate →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Awards + Google Reviews */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700">
                5 National &amp; Quality Awards
              </p>
              <div className="flex gap-1.5">
                <button type="button" aria-label="Previous award" onClick={() => setAwardIdx((i) => (i - 1 + trust.awards.length) % trust.awards.length)} className="rounded-full border p-1.5 hover:bg-slate-50"><ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" /></button>
                <button type="button" aria-label="Next award" onClick={() => setAwardIdx((i) => (i + 1) % trust.awards.length)} className="rounded-full border p-1.5 hover:bg-slate-50"><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Image src={activeAward.image} alt={activeAward.title} width={140} height={110} sizes="144px" quality={75} className="h-28 w-36 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-contain p-1.5" />
              <div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-black text-amber-800 border border-amber-200">
                  {activeAward.year} · {activeAward.badgeLabel}
                </span>
                <h3 className="mt-1.5 text-base font-black text-slate-950">{activeAward.title}</h3>
                <p className="text-[11px] font-semibold text-slate-500">{activeAward.organization}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{activeAward.description}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Image src={LIVER_IMAGES.googleGBadge} alt="Google" width={20} height={20} sizes="20px" quality={75} className="h-5 w-5" />
                <span className="text-sm font-black text-slate-950">{trust.googleRating.ratingValue} ★</span>
                <span className="text-xs font-semibold text-slate-500">({trust.googleRating.reviewCount} reviews)</span>
              </div>
              <div className="flex gap-1.5">
                <button type="button" aria-label="Previous testimonial" onClick={() => setReviewIdx((i) => (i - 1 + trust.testimonials.length) % trust.testimonials.length)} className="rounded-full border p-1.5 hover:bg-slate-50"><ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" /></button>
                <button type="button" aria-label="Next testimonial" onClick={() => setReviewIdx((i) => (i + 1) % trust.testimonials.length)} className="rounded-full border p-1.5 hover:bg-slate-50"><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3.5">
              <Image src={activeReview.image} alt={activeReview.name} width={56} height={56} sizes="56px" quality={75} className="h-14 w-14 shrink-0 rounded-full border border-purple-200 object-cover" />
              <div>
                <p className="text-xs font-black text-slate-950">{activeReview.name}</p>
                <p className="text-[11px] font-bold text-purple-700">{activeReview.service}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">&ldquo;{activeReview.quote}&rdquo;</p>
                <a href={LIVER_GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline">
                  Verify on Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — Searchable FAQs & Peer-Reviewed Clinical References */}
      <section id="faq" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800">
                Patient Questions &amp; Evidence
              </p>
              <h2 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
                {page.keyword} — Frequently Asked Questions
              </h2>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                aria-label="Filter FAQs"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder="Filter FAQs..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium outline-none focus:border-purple-500"
              />
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                  >
                    <div>
                      {faq.topic && (
                        <span className="mb-1 inline-block rounded bg-purple-100 px-2 py-0.5 text-[9px] font-black uppercase text-purple-900">
                          {faq.topic}
                        </span>
                      )}
                      <p className="text-sm font-extrabold text-slate-950">{faq.question}</p>
                    </div>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-purple-700 transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200 bg-white px-4 py-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {faq.keyTakeaway && (
                        <p className="mb-1.5 font-extrabold text-emerald-800">Key Takeaway: {faq.keyTakeaway}</p>
                      )}
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 6 Peer-Reviewed References */}
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-slate-800">
              <BookOpen className="h-4 w-4 text-purple-700" /> Peer-Reviewed Clinical Guidelines Referenced
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LIVER_REFERENCES.map((ref) => (
                <a
                  key={ref.orgTag}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 transition hover:border-purple-300 hover:bg-white"
                >
                  <div className={`h-1 w-full ${ref.accentBarClass}`} />
                  <div className="p-3.5">
                    <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-black ${ref.badgeToneClass}`}>
                      {ref.orgTag} · {ref.year}
                    </span>
                    <p className="mt-1.5 text-xs font-extrabold text-slate-900 group-hover:text-purple-800">{ref.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{ref.citation}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Clinical Disclaimer (section, NOT duplicate footer) */}
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-[11px] leading-relaxed text-amber-950">
            <strong>Clinical Disclaimer:</strong> FibroScan® liver stiffness (kPa), CAP™ steatosis (dB/m), and 100 Hz Spleen Stiffness (SSM) values must always be interpreted by a qualified physician alongside LFT, platelet count, imaging, and clinical history. Indicative tariffs include MD radiologist reporting with zero hidden fees.
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-4xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-slate-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <Image src={lightboxImg.src} alt={lightboxImg.alt} className="max-h-[80vh] w-auto object-contain" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
            {lightboxImg.caption && <p className="px-4 py-3 text-xs font-semibold text-white">{lightboxImg.caption}</p>}
          </div>
        </div>
      )}

      {/* Certificate Lightbox */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveCert(null)}
        >
          <div className="relative max-w-2xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-sm font-black text-slate-950">{activeCert.name} ({activeCert.code})</p>
              <button type="button" aria-label="Close certificate details" onClick={() => setActiveCert(null)} className="rounded-full bg-slate-100 p-1.5">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <Image src={activeCert.certImage} alt={activeCert.name} className="max-h-[70vh] w-full rounded-xl object-contain" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
          </div>
        </div>
      )}

      {/* Unified Booking Modal (POST /api/leads/submit -> api.whatsapp.com/send) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="liver-booking-modal-title"
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#241347] via-[#3c1f74] to-[#1e1b4b] px-5 py-4 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                    Painless FibroScan® Appointment · Zero Prepayment
                  </p>
                  <h3 id="liver-booking-modal-title" className="mt-0.5 text-lg font-black">
                    {selectedModalItem.name}
                  </h3>
                  <p className="text-xs text-purple-100">
                    Tariff: <strong>₹{formatLiverInr(selectedModalItem.price)}</strong>{' '}
                    <span className="line-through opacity-70">₹{formatLiverInr(selectedModalItem.mrp)}</span> · {selectedModalItem.fastingWindow}
                  </p>
                </div>
                <button type="button" aria-label="Close booking dialog" onClick={() => setModalOpen(false)} className="rounded-full bg-white/15 p-1.5 hover:bg-white/25">
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {submitSuccess ? (
              <div className="space-y-4 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="text-lg font-black text-slate-950">Appointment Request Saved!</h4>
                {submitSuccess.leadId && (
                  <p className="font-mono text-xs font-bold text-purple-800">Ref ID: {submitSuccess.leadId}</p>
                )}
                <p className="text-xs text-slate-600">
                  Our FibroScan® scheduling desk will confirm your fasting slot shortly. Tap below to send the formatted confirmation on WhatsApp.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={submitSuccess.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-black text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" /> Confirm on WhatsApp
                  </a>
                  <Link
                    prefetch={false}
                    href="/pay-online"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-4 py-2.5 text-xs font-extrabold text-purple-900 hover:bg-purple-100"
                  >
                    <CreditCard className="h-4 w-4" /> Pay Online (UPI / ICICI Bank)
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="space-y-3.5 p-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      aria-label="Patient name"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      aria-label="Mobile number"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                      Preferred Area / Hub
                    </label>
                    <select
                      aria-label="Select location area"
                      value={patientArea}
                      onChange={(e) => setPatientArea(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-purple-500"
                    >
                      {areaOptions.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      aria-label="Preferred date"
                      value={patientDate}
                      onChange={(e) => setPatientDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                    Preferred Slot
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {LIVER_APPOINTMENT_TIME_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setPatientSlot(opt.value)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${
                          patientSlot === opt.value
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
                  <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                    Email (Optional for PDF copy)
                  </label>
                  <input
                    type="email"
                    aria-label="Email address for PDF copy"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-600">
                    Quick Prep / Probe Notes
                  </label>
                  <div className="mb-2 flex flex-wrap gap-1">
                    {LIVER_BOOKING_NOTE_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleNoteChip(chip)}
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                          patientNotes.includes(chip)
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={patientNotes}
                    onChange={(e) => setPatientNotes(e.target.value)}
                    placeholder="Prior LFT/USG, diabetes slot request, XL probe note..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-purple-500"
                  />
                </div>

                <label className="flex items-start gap-2 text-[11px] text-slate-600">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5"
                  />
                  <span>I consent to Henotic Diagnostics contacting me via call/WhatsApp to confirm my FibroScan® fasting slot.</span>
                </label>

                {submitError && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-purple-700 to-indigo-800 px-4 py-3 text-sm font-black text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
                >
                  {submitting ? 'Confirming Slot...' : 'Book Slot & Open WhatsApp Confirmation'}
                </button>
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                  <a href={LIVER_PHONE_HREF} className="inline-flex items-center gap-1 text-purple-800 hover:underline">
                    <Phone className="h-3.5 w-3.5" /> Call {LIVER_PHONE_DISPLAY}
                  </a>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <MapPin className="h-3.5 w-3.5" /> {defaultArea}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
