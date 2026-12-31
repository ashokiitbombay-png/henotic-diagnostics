'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';
import { submitClientBooking } from '@/lib/booking/submit-client-booking';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUp,
  Award,
  Bone,
  Brain,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileCheck2,
  Info,
  MapPin,
  Maximize2,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Scan,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waves,
} from 'lucide-react';
import {
  APPOINTMENT_TIME_OPTIONS,
  CATEGORY_EXAMPLE_SHORT_LABELS,
  DIRECTORY_FILTERS,
  FAQ_QUICK_TOPICS,
  FAQ_TOPIC_LABELS,
  JOURNEY_STEPS,
  MATRIX_ROWS,
  MRI_CATEGORIES,
  MRI_EXACT_SPECTRUM_CSS,
  MRI_FAQS,
  MRI_IMAGES,
  MRI_PHONE_DISPLAY,
  MRI_PHONE_HREF,
  MRI_WHATSAPP_NUMBER,
  NAVI_MUMBAI_PANVEL_AREAS,
  REGION_SCANS_MAP,
  SAFETY_DISCLOSURE_ITEMS,
  SCAN_INDEX_MAP,
  SCAN_PRICE_MAP,
  SCAN_PROTOCOL_MAP,
  THANE_MUMBAI_AREAS,
  formatInr,
  type MriAwardItem,
  type MriCategorySuite,
  type MriCertificateItem,
  type MriFacilityItem,
  type MriPageData,
  type MriProtocolKind,
} from '@/config/mri-services';
import type { MriBookingFormState } from './MriBookingModal';

const MriBookingModal = dynamic(() => import('./MriBookingModal'), { ssr: false });
const MriDetailModals = dynamic(() => import('./MriDetailModals'), { ssr: false });

function getCategoryIcon(id: string) {
  switch (id) {
    case 'brain':
      return Brain;
    case 'spine':
      return Bone;
    case 'joints':
      return Activity;
    default:
      return Scan;
  }
}

function getJourneyIcon(idx: number) {
  switch (idx) {
    case 0:
      return FileCheck2;
    case 1:
      return ShieldCheck;
    case 2:
      return Scan;
    default:
      return Stethoscope;
  }
}

function getProtocolTag(protocol: MriProtocolKind) {
  switch (protocol) {
    case 'Plain':
      return { label: 'Plain', className: 'border-[#0F4C81]/20 bg-[#F1F6FC] text-[#0F4C81]' };
    case 'Contrast':
      return { label: 'Contrast', className: 'border-[#0E7490]/25 bg-[#EFF8FA] text-[#0E7490]' };
    case 'Screening':
      return { label: 'Screening', className: 'border-emerald-200/90 bg-emerald-50 text-emerald-800' };
    case 'Add-On':
      return { label: 'Add-On', className: 'border-amber-200/90 bg-amber-50 text-amber-800' };
    default:
      return { label: 'Protocol', className: 'border-[#B88A44]/35 bg-[#FFFBF2] text-[#6B3309]' };
  }
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
}) {
  const isDark = theme === 'dark';
  return (
    <div
      className={`space-y-3 ${
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'
      }`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] ${
            isDark ? 'text-[#D4AF6A]' : 'text-[#0F4C81]'
          }`}
        >
          <span
            className={`h-px w-6 ${
              isDark
                ? 'bg-gradient-to-r from-transparent to-[#D4AF6A]'
                : 'bg-gradient-to-r from-transparent to-[#B88A44]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`h-1.5 w-1.5 shrink-0 rotate-45 ${isDark ? 'bg-[#D4AF6A]' : 'bg-[#B88A44]'}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
          {align === 'center' && (
            <>
              <span
                className={`h-1.5 w-1.5 shrink-0 rotate-45 ${
                  isDark ? 'bg-[#D4AF6A]' : 'bg-[#B88A44]'
                }`}
                aria-hidden="true"
              />
              <span
                className={`h-px w-6 ${
                  isDark
                    ? 'bg-gradient-to-l from-transparent to-[#D4AF6A]'
                    : 'bg-gradient-to-l from-transparent to-[#B88A44]'
                }`}
                aria-hidden="true"
              />
            </>
          )}
        </div>
      )}
      <h2
        id={id}
        className={`font-display text-balance text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] sm:text-4xl lg:text-[2.45rem] ${
          isDark ? 'text-white' : 'text-[#061428]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-pretty text-sm leading-relaxed sm:text-base ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface MriInteractiveSuiteProps {
  data: MriPageData;
}

export default function MriInteractiveSuite({ data }: MriInteractiveSuiteProps) {
  const { page, catalog, trust, locationContext } = data;
  const mriCatalog = catalog;

  const [activeCategory, setActiveCategory] = useState<string>(page.defaultCategoryFilter || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllScans, setShowAllScans] = useState(false);
  const [scanSort, setScanSort] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [activeProtocol, setActiveProtocol] = useState<'All' | MriProtocolKind>('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [faqQuery, setFaqQuery] = useState('');
  const [expandAllFaqs, setExpandAllFaqs] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeDrawerCategory, setActiveDrawerCategory] = useState<MriCategorySuite | null>(null);
  const [selectedCert, setSelectedCert] = useState<MriCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<MriAwardItem | null>(null);
  const [activeAwardIndex, setActiveAwardIndex] = useState(0);
  const [isAwardAutoplay, setIsAwardAutoplay] = useState(true);
  const [selectedFacility, setSelectedFacility] = useState<MriFacilityItem | null>(null);
  const [activeFacilityIndex, setActiveFacilityIndex] = useState(0);
  const [isFacilityAutoplay, setIsFacilityAutoplay] = useState(true);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const facilityTouchStartX = useRef<number | null>(null);
  const awardTouchStartX = useRef<number | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [checkedSafetyIds, setCheckedSafetyIds] = useState<string[]>([]);
  const [checkedPrepSteps, setCheckedPrepSteps] = useState<number[]>([]);
  const [activeLocationZone, setActiveLocationZone] = useState<'all' | 'navi' | 'mumbai'>('all');
  const [highlightedMatrixRegion, setHighlightedMatrixRegion] = useState<string>('all');
  const [focusedProtocol, setFocusedProtocol] = useState<'both' | 'plain' | 'contrast'>('both');
  const [activeJourneyStep, setActiveJourneyStep] = useState<number | null>(null);
  const [focusedCategoryId, setFocusedCategoryId] = useState<string | null>(null);
  const [expandedCategoryLedgers, setExpandedCategoryLedgers] = useState<Record<string, boolean>>({});
  const [activeReferenceSource, setActiveReferenceSource] = useState<string | null>(null);

  const [quickScan, setQuickScan] = useState(page.defaultQuickScan || 'MRI Brain Plain');
  const [quickLocation, setQuickLocation] = useState(
    locationContext?.locationName || locationContext?.regionName || '',
  );
  const [quickTime, setQuickTime] = useState('');
  const [costQuoteScan, setCostQuoteScan] = useState(page.defaultQuickScan || '');
  const [costQuoteTime, setCostQuoteTime] = useState('');

  const [form, setForm] = useState<MriBookingFormState>({
    name: '',
    phone: '',
    scan: page.defaultQuickScan || '',
    location: locationContext?.locationName || locationContext?.regionName || '',
    date: '',
    time: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');

  const anyOverlayOpen =
    bookingOpen ||
    activeDrawerCategory !== null ||
    selectedCert !== null ||
    selectedAward !== null ||
    selectedFacility !== null;

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      setShowBackToTop((prev) => {
        const next = window.scrollY > 600;
        return prev === next ? prev : next;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateViewport = () => setIsMobileViewport(window.innerWidth < 640);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    if (!anyOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setBookingOpen(false);
        setActiveDrawerCategory(null);
        setSelectedCert(null);
        setSelectedAward(null);
        setSelectedFacility(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anyOverlayOpen]);

  useEffect(() => {
    if (!isAwardAutoplay || selectedAward !== null) return;
    const timer = setInterval(() => {
      setActiveAwardIndex((prev) => (prev + 1) % trust.awards.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAwardAutoplay, selectedAward, trust.awards.length]);

  useEffect(() => {
    if (!isFacilityAutoplay || selectedFacility !== null) return;
    const timer = setInterval(() => {
      setActiveFacilityIndex((prev) => (prev + 1) % trust.facilityGallery.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isFacilityAutoplay, selectedFacility, trust.facilityGallery.length]);

  const [minBookingDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [tomorrowBookingDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });

  const lookupOfficialScanPrice = (raw: string): number | undefined => {
    const cleaned = raw.trim().replace(/\s*\(₹[\d,]+\)\s*$/, '').trim();
    if (!cleaned) return undefined;
    const direct = SCAN_PRICE_MAP.get(cleaned);
    if (direct !== undefined) return direct;
    const lower = cleaned.toLowerCase();
    return mriCatalog.find((item) => item.name.toLowerCase() === lower)?.price;
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: mriCatalog.length };
    for (const scan of mriCatalog) counts[scan.category] = (counts[scan.category] ?? 0) + 1;
    return counts;
  }, [mriCatalog]);

  const regionRateStats = useMemo(() => {
    const stats: Record<string, { count: number; minPrice: number; maxPrice: number }> = {};
    for (const scan of mriCatalog) {
      const cur = stats[scan.category];
      if (!cur) {
        stats[scan.category] = { count: 1, minPrice: scan.price, maxPrice: scan.price };
      } else {
        cur.count += 1;
        if (scan.price < cur.minPrice) cur.minPrice = scan.price;
        if (scan.price > cur.maxPrice) cur.maxPrice = scan.price;
      }
    }
    return stats;
  }, [mriCatalog]);

  const protocolCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    for (const scan of mriCatalog) {
      if (activeCategory !== 'All' && scan.category !== activeCategory) continue;
      counts.All += 1;
      counts[scan.protocol] = (counts[scan.protocol] ?? 0) + 1;
    }
    return counts;
  }, [activeCategory, mriCatalog]);

  const filteredScans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = mriCatalog.filter((scan) => {
      if (activeCategory !== 'All' && scan.category !== activeCategory) return false;
      if (activeProtocol !== 'All' && scan.protocol !== activeProtocol) return false;
      if (!q) return true;
      return (
        scan.name.toLowerCase().includes(q) ||
        scan.category.toLowerCase().includes(q) ||
        scan.detail.toLowerCase().includes(q) ||
        scan.protocol.toLowerCase().includes(q) ||
        (scan.searchTerms?.toLowerCase().includes(q) ?? false) ||
        String(scan.price).includes(q)
      );
    });
    if (scanSort === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    }
    if (scanSort === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    }
    return matched;
  }, [activeCategory, activeProtocol, searchQuery, scanSort, mriCatalog]);

  const matchedPriceRange = useMemo(() => {
    if (filteredScans.length === 0) return null;
    let min = filteredScans[0].price;
    let max = filteredScans[0].price;
    for (const scan of filteredScans) {
      if (scan.price < min) min = scan.price;
      if (scan.price > max) max = scan.price;
    }
    return { min, max };
  }, [filteredScans]);

  const isCompactDefaultView =
    activeCategory === 'All' &&
    activeProtocol === 'All' &&
    searchQuery.trim() === '' &&
    scanSort === 'default' &&
    !showAllScans;

  const displayedScans = useMemo(() => {
    if (!isCompactDefaultView) return filteredScans;
    return filteredScans.filter((scan) => scan.featured);
  }, [filteredScans, isCompactDefaultView]);

  const mergedFaqs = useMemo(() => {
    const pageQuestions = new Set(page.faqs.map((f) => f.question.toLowerCase()));
    const combined = [
      ...page.faqs,
      ...MRI_FAQS.filter((f) => !pageQuestions.has(f.question.toLowerCase())),
    ];
    return combined;
  }, [page.faqs]);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    const indexed = mergedFaqs.map((faq, index) => ({ faq, index }));
    if (!q) return indexed;
    return indexed.filter(
      ({ faq }) => faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q),
    );
  }, [faqQuery, mergedFaqs]);

  const selectedSafetyItems = useMemo(
    () => SAFETY_DISCLOSURE_ITEMS.filter((item) => checkedSafetyIds.includes(item.id)),
    [checkedSafetyIds],
  );

  const openModalWith = (updates: Partial<MriBookingFormState> = {}) => {
    setFormError('');
    setActiveDrawerCategory(null);
    setForm((old) => ({ ...old, ...updates }));
    setBookingOpen(true);
  };

  const openModalWithSafetyNotes = () => {
    const summary = selectedSafetyItems.map((i) => i.shortLabel).join('; ');
    openModalWith({
      notes: summary ? `Safety pre-screening note to discuss: ${summary}.` : '',
    });
  };

  const jumpToCategory = (category: string) => {
    setActiveCategory(category);
    setActiveProtocol('All');
    setScanSort('default');
    setSearchQuery('');
    const el = document.getElementById('mri-scan-list');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickDeskSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openModalWith({
      scan: quickScan.trim(),
      location: quickLocation.trim(),
      time: quickTime,
    });
  };

  const handleCostQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const matched = lookupOfficialScanPrice(costQuoteScan);
    const cleaned = costQuoteScan.trim();
    const scanValue =
      cleaned && matched !== undefined && !/\(₹[\d,]+\)\s*$/.test(cleaned)
        ? `${cleaned} (₹${formatInr(matched)})`
        : cleaned;
    openModalWith({
      ...(scanValue ? { scan: scanValue } : {}),
      ...(costQuoteTime ? { time: costQuoteTime } : {}),
    });
  };

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phone = form.phone.replace(/\D/g, '');
    if (!form.name.trim()) return setFormError("Please enter the patient's name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setFormError('Enter a valid 10-digit Indian mobile number.');
    if (!form.scan.trim()) return setFormError('Please enter the MRI scan prescribed.');
    setFormError('');
    const matchedPrice = lookupOfficialScanPrice(form.scan);

    void submitClientBooking({
      name: form.name.trim(),
      phone,
      service: form.scan.trim(),
      location: form.location.trim() || 'Kharghar Flagship',
      date: form.date || undefined,
      time: form.time || undefined,
      price: matchedPrice,
      collectionType: 'Center Visit',
      notes: form.notes.trim() || undefined,
      channel: 'mri_silo_modal',
    });

    const hasPriceInScan = /\(₹[\d,]+\)\s*$/.test(form.scan.trim());
    const message = buildWhatsAppBookingMessage({
      title: 'NEW 3.0T MRI SCAN BOOKING REQUEST',
      serviceDetails: [
        {
          icon: '🔎',
          label: 'Enquiry Page',
          value: form.location ? `${page.keyword} (${form.location})` : page.keyword,
        },
        { icon: '📦', label: 'Selected MRI Scan', value: form.scan.trim() },
        {
          icon: '💰',
          label: 'Official Rate',
          value: !hasPriceInScan && matchedPrice !== undefined ? formatWhatsAppPrice(matchedPrice) : undefined,
        },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center 3.0T Wide-Bore MRI Suite' },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: form.name.trim() },
        { icon: '📞', label: 'Phone Number', value: phone },
        { icon: '📅', label: 'Preferred Date', value: form.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: form.time || 'Earliest available' },
        { icon: '📍', label: 'Preferred Area / Hub', value: form.location.trim() || 'To be discussed' },
        { icon: '📝', label: 'Implants / Safety Notes', value: form.notes.trim() },
      ],
      portalName: 'MRI Imaging Portal',
    });
    window.open(
      buildWhatsAppSendUrl(message, MRI_WHATSAPP_NUMBER),
      '_blank',
      'noopener,noreferrer',
    );
  };

  const quickMatchedPrice = lookupOfficialScanPrice(quickScan);
  const quickPickScans = [
    { label: 'Brain Plain', name: 'MRI Brain Plain', price: 7700 },
    { label: 'Brain Contrast', name: 'MRI Brain with Contrast', price: 10700 },
    { label: 'LS Spine', name: 'MRI Lumbosacral Spine', price: 7700 },
    { label: 'Knee Plain', name: 'MRI Right Knee Plain', price: 7700 },
    { label: 'MRCP', name: 'MRI MRCP', price: 9000 },
    { label: 'MP Prostate', name: 'MRI Multiparametric Prostate with Contrast', price: 11500 },
  ];

  const whatsappDirectHref = `https://wa.me/${MRI_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Henotic Diagnostics, I would like to enquire about ${page.keyword}. Please share centre availability, preparation, and official price.`,
  )}`;

  return (
    <div className="relative text-slate-900">
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#0F4C81] via-[#B88A44] to-[#0E7490] transition-transform duration-75 will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Back to top */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-20 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#061428] text-[#F5E1B8] shadow-xl transition hover:bg-[#0F4C81] md:bottom-6"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <div className="mx-auto max-w-7xl space-y-12 px-3.5 py-6 sm:space-y-14 sm:px-6 sm:py-10 lg:space-y-16 lg:px-8">
        {/* 1. Luminous Executive Command Hero + 4 Rate Tiles + Quick Appointment Desk */}
        <section className="authority-shell relative overflow-clip rounded-[2rem] border border-slate-200/80 bg-white/95 p-4 ring-1 ring-inset ring-white/90 sm:p-6 lg:p-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0F4C81] via-[#B88A44] to-[#0E7490]" />
          <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-teal-200/35 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F4C81]/20 bg-[#F1F6FC] px-3 py-1.5 text-[11px] font-bold text-[#0F4C81]">
                  <Scan className="h-3.5 w-3.5" />
                  <span>{page.eyebrow}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1.5 text-[11px] font-bold text-emerald-800">
                  <Sparkles className="h-3 w-3 text-emerald-600" />
                  <span>23% OFF Indicative Plain Tariff</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B88A44]/35 bg-[#FFFBF2] px-3 py-1.5 text-[11px] font-bold text-[#6B3309]">
                  <CheckCircle2 className="h-3 w-3 text-[#8A6118]" />
                  <span>Strictly In-Center · 0 mSv</span>
                </span>
              </div>

              {/* AEO Quick Answer Block */}
              <div
                id="quick-answer"
                className="rounded-2xl border border-[#0F4C81]/20 bg-gradient-to-br from-[#F1F6FC] via-white to-[#EEF9FB] p-4 shadow-sm sm:p-5"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F4C81]">
                  Clinical Quick Answer · {page.keyword}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800 sm:text-[15px]">
                  {page.quickAnswer}
                </p>
              </div>

              {/* 4 Mini MRI Rate Tiles */}
              <div
                id="indicative-mri-rates"
                className="overflow-hidden rounded-[1.35rem] border border-[#0F4C81]/20 bg-gradient-to-b from-white via-[#F8FBFF] to-[#F1F6FC] shadow-sm"
              >
                <div className="relative flex items-center justify-between gap-2 bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] px-4 py-2.5 text-white">
                  <div className="authority-dark-grid pointer-events-none absolute inset-0 opacity-25" />
                  <span className="relative flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#F5E1B8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Indicative Starting MRI Rates
                  </span>
                  <span className="relative rounded-full border border-[#D4AF6A]/45 bg-[#D4AF6A]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#F5E1B8]">
                    92 Official Scans
                  </span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 sm:grid-cols-4 sm:divide-y-0">
                  {MRI_CATEGORIES.map((cat) => {
                    const Icon = getCategoryIcon(cat.id);
                    const count = regionRateStats[cat.filterKey]?.count ?? cat.examples.length;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => jumpToCategory(cat.filterKey)}
                        className="group p-3 text-left transition hover:bg-white"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <Icon className="h-4 w-4 text-[#0F4C81]" />
                          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700">
                            {cat.discountBadge}
                          </span>
                        </div>
                        <p className="mt-1.5 truncate font-display text-[13px] font-extrabold text-[#061428] group-hover:text-[#0F4C81]">
                          {cat.filterKey}
                        </p>
                        <p className="mt-0.5 text-sm font-black text-[#047857] tabular-nums">
                          From ₹{cat.offerPrice}
                        </p>
                        <p className="text-[10px] font-medium text-slate-500">
                          <span className="line-through">₹{cat.mrp}</span> · {count} scans
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openModalWith({ scan: page.defaultQuickScan })}
                  className="authority-emerald-sheen inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#047857] px-5 py-3 text-sm font-bold text-white shadow-md hover:from-[#065F46]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book {page.keyword}</span>
                </button>
                <a
                  href={MRI_PHONE_HREF}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#061428] hover:border-[#0F4C81] hover:text-[#0F4C81]"
                >
                  <Phone className="h-4 w-4 text-[#0F4C81]" />
                  <span>Call {MRI_PHONE_DISPLAY}</span>
                </a>
                <a
                  href="#mri-scan-list"
                  className="authority-btn-sheen inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#061428] to-[#0F4C81] px-5 py-3 text-sm font-bold text-white"
                >
                  <span>Browse 92 Rates</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Obsidian-Navy 3T Wide-Bore Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#D4AF6A]/40 bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#0F4C81] p-5 text-white shadow-2xl">
                <div className="authority-dark-grid pointer-events-none absolute inset-0 opacity-30" />
                <div className="relative flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#D4AF6A]/45 bg-[#D4AF6A]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#F5E1B8]">
                    3.0T Wide-Bore Suite
                  </span>
                  <span className="text-[11px] font-bold text-emerald-300">4.9★ Google Verified</span>
                </div>
                <div className="relative my-4 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Image
                    src={MRI_IMAGES.hero3tMachine}
                    alt="3.0 Tesla wide-bore MRI scanner machine at Henotic Diagnostics"
                    width={480}
                    height={224}
                    sizes="(max-width: 640px) 90vw, 420px"
                    quality={75}
                    className="h-48 w-auto object-contain sm:h-56"
                  />
                </div>
                <div className="relative grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2">
                    <p className="font-display text-xs font-extrabold text-white">0 mSv</p>
                    <p className="text-[9px] text-slate-300">No Radiation</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2">
                    <p className="font-display text-xs font-extrabold text-white">70 cm</p>
                    <p className="text-[9px] text-slate-300">Wide Bore</p>
                  </div>
                  <div className="rounded-xl border border-[#D4AF6A]/40 bg-[#D4AF6A]/15 p-2">
                    <p className="font-display text-xs font-extrabold text-[#F5E1B8]">MD / FRCR</p>
                    <p className="text-[9px] text-[#F5E1B8]/80">Reporting</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Tier Quick MRI Appointment & Quote Desk */}
          <form
            onSubmit={handleQuickDeskSubmit}
            className="relative mt-6 overflow-hidden rounded-2xl border border-[#0F4C81]/25 bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] p-4 text-white shadow-xl sm:p-5"
          >
            <div className="authority-dark-grid pointer-events-none absolute inset-0 opacity-25" />
            <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                Quick MRI Appointment &amp; Live Rate Lookup
              </p>
              {quickMatchedPrice !== undefined && (
                <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                  Official Rate: ₹{formatInr(quickMatchedPrice)}
                </span>
              )}
            </div>
            <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-12">
              <input
                id="quick-scan-input"
                type="text"
                aria-label="Search MRI scan name"
                list="mri-scan-suggestions"
                value={quickScan}
                onChange={(e) => setQuickScan(e.target.value)}
                placeholder="Search MRI scan name..."
                className="h-11 rounded-xl border border-white/20 bg-white px-3.5 text-sm font-medium text-slate-900 outline-none sm:col-span-5"
              />
              <input
                id="quick-location-select"
                type="text"
                aria-label="Preferred area or city"
                list="mri-location-suggestions-inline"
                value={quickLocation}
                onChange={(e) => setQuickLocation(e.target.value)}
                placeholder="Area (e.g. Kharghar, Pune)"
                className="h-11 rounded-xl border border-white/20 bg-white px-3.5 text-sm font-medium text-slate-900 outline-none sm:col-span-3"
              />
              <select
                id="quick-time-select"
                aria-label="Preferred MRI time slot"
                value={quickTime}
                onChange={(e) => setQuickTime(e.target.value)}
                className="h-11 rounded-xl border border-white/20 bg-white px-3 text-sm font-medium text-slate-900 outline-none sm:col-span-2"
              >
                <option value="">Any Slot</option>
                {APPOINTMENT_TIME_OPTIONS.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.short}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="authority-btn-sheen inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#B88A44] to-[#D4AF6A] px-4 text-sm font-extrabold text-[#061428] sm:col-span-2"
              >
                <span>Get Slot</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="relative mt-3 flex flex-wrap gap-1.5">
              {quickPickScans.map((chip) => {
                const isPicked = quickScan.trim().toLowerCase() === chip.name.toLowerCase();
                return (
                  <button
                    key={chip.name}
                    type="button"
                    onClick={() => setQuickScan(chip.name)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      isPicked
                        ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#061428]'
                        : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {chip.label} · ₹{formatInr(chip.price)}
                  </button>
                );
              })}
            </div>
            <datalist id="mri-scan-suggestions">
              {mriCatalog.map((item) => (
                <option key={item.name} value={item.name} />
              ))}
            </datalist>
            <datalist id="mri-location-suggestions-inline">
              {[...NAVI_MUMBAI_PANVEL_AREAS, ...THANE_MUMBAI_AREAS].map((area) => (
                <option key={area} value={area} />
              ))}
            </datalist>
          </form>

          {/* Compact Section Quick-Index Strip */}
          <div className="matrix-scroll relative mt-4 flex items-center gap-1.5 overflow-x-auto pb-0.5 md:flex-wrap md:justify-between md:overflow-visible">
            {[
              { href: '#clinical-dossier', label: 'Clinical Overview' },
              { href: '#categories', label: '4 MRI Suites' },
              { href: '#mri-scan-list', label: `92 Official Rates` },
              { href: '#matrix', label: 'Comparison Matrix' },
              { href: '#protocols', label: 'Plain vs Contrast' },
              { href: '#cost', label: 'Cost Estimator' },
              { href: '#preparation', label: 'Safety Screener' },
              { href: '#journey', label: 'Visit Journey' },
              { href: '#facility', label: 'Suite Gallery' },
              { href: '#medical-governance', label: 'Radiologists' },
              { href: '#faq', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-[#0F4C81]/40 hover:bg-[#F1F6FC] hover:text-[#0F4C81]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </section>

        {/* Unique Pillar / Locality Clinical Dossier */}
        <section
          id="clinical-dossier"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-5 sm:p-8"
        >
          <SectionHeading
            eyebrow={`Clinical Protocol Dossier · ${page.keyword}`}
            title={`About ${page.keyword} at Henotic Diagnostics`}
            description={page.intro}
            align="left"
          />
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {page.sections.map((sec) => (
              <article
                key={sec.heading}
                className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-[#F8FBFF] to-white p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-extrabold text-[#061428]">
                  {sec.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{sec.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-[#F1F6FC]/70 p-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0F4C81]">
                Who Should Book {page.keyword}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {page.whoShouldBook.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#047857]">
                Preparation Summary
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {page.preparation.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 2. 4 Flagship Split-Arch Executive MRI Suite Cards */}
        <section
          id="categories"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            id="mri-categories-title"
            eyebrow="4 Flagship Anatomical Suites"
            title="MRI Examination Groups & Starting Rates"
            description="Every major anatomical domain with plain starting rate, expandable inline rate ledger, and full protocol specification drawer."
          />
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setFocusedCategoryId(null)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                focusedCategoryId === null
                  ? 'border-[#061428] bg-[#061428] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              All 4 Suites
            </button>
            {MRI_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFocusedCategoryId(cat.id === focusedCategoryId ? null : cat.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  focusedCategoryId === cat.id
                    ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat.topPill}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MRI_CATEGORIES.filter(
              (cat) => !focusedCategoryId || focusedCategoryId === cat.id,
            ).map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const regionScans = REGION_SCANS_MAP[cat.filterKey] ?? cat.examples;
              const isExpanded = Boolean(expandedCategoryLedgers[cat.id]);
              const visibleNames = isExpanded ? regionScans : cat.examples;
              return (
                <article
                  key={cat.id}
                  className={`flex flex-col overflow-hidden rounded-[1.75rem] border bg-white shadow-md ${cat.archTheme.accentBorder}`}
                >
                  <div className={`relative p-5 ${cat.archTheme.archBg}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${cat.archTheme.pillClass}`}>
                        <Icon className="h-3.5 w-3.5" />
                        <span>{cat.topPill}</span>
                      </span>
                      <span className="rounded-full bg-[#061428] px-2.5 py-1 text-[10px] font-extrabold text-[#F5E1B8]">
                        {regionScans.length} Scans
                      </span>
                    </div>
                    <Image
                      src={cat.imageUrl}
                      alt={cat.imageAlt}
                      width={240}
                      height={160}
                      sizes="(max-width: 640px) 220px, 260px"
                      quality={75}
                      className="mx-auto my-3 h-40 w-auto object-contain"
                    />
                    <h3 className="font-display text-xl font-extrabold text-[#061428]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{cat.description}</p>
                  </div>

                  {/* Obsidian Rate Strip */}
                  <div className="relative flex items-center justify-between bg-gradient-to-r from-[#061428] to-[#0B2648] px-5 py-3 text-white">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#F5E1B8]">
                        Plain Starting Rate
                      </p>
                      <p className="font-display text-2xl font-extrabold tabular-nums">
                        ₹{cat.offerPrice}{' '}
                        <span className="text-xs font-medium text-slate-600 line-through">
                          ₹{cat.mrp}
                        </span>
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-extrabold text-emerald-300">
                      Save ₹{cat.savings} · {cat.discountBadge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div
                      className={`divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-slate-50/50 ${
                        isExpanded ? 'matrix-scroll max-h-[300px] overflow-y-auto' : ''
                      }`}
                    >
                      {visibleNames.map((name) => {
                        const price = SCAN_PRICE_MAP.get(name);
                        const label = CATEGORY_EXAMPLE_SHORT_LABELS[name] ?? name;
                        return (
                          <div key={name} className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
                            <span className="truncate font-semibold text-slate-800">{label}</span>
                            <button
                              type="button"
                              onClick={() => openModalWith({ scan: price ? `${name} (₹${formatInr(price)})` : name })}
                              className="shrink-0 font-extrabold text-[#047857] tabular-nums hover:underline"
                            >
                              {price !== undefined ? `₹${formatInr(price)}` : 'Enquire'}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCategoryLedgers((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                        }
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-[#061428] hover:border-[#0F4C81]"
                      >
                        {isExpanded ? 'Collapse Ledger' : `Show All ${regionScans.length} Scans`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveDrawerCategory(cat)}
                        className={`authority-btn-sheen rounded-xl bg-gradient-to-r px-3 py-2.5 text-xs font-bold text-white ${cat.archTheme.ctaGradient}`}
                      >
                        Spec Drawer →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Interactive 92-Examination Official MRI Tariff Directory */}
        <section
          id="mri-scan-list"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/80 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            id="mri-scan-list-heading"
            eyebrow={`${mriCatalog.length} Official Examinations`}
            title="MRI Scan Names & Official Rates Directory"
            description="Search, filter by body region or protocol, and sort by official tariff across our complete catalog (₹2,500 – ₹27,000)."
          />

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#0F4C81]/20 bg-[#061428] p-4 text-white">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="relative md:col-span-6">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                <input
                  type="search"
                  aria-label="Search MRI scans"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Brain, Spine, Knee, MRCP, Contrast, Prostate, Cardiac..."
                  className="h-11 w-full rounded-xl border border-white/20 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none"
                />
              </div>
              <select
                aria-label="Sort MRI scans"
                value={scanSort}
                onChange={(e) => setScanSort(e.target.value as 'default' | 'price-asc' | 'price-desc')}
                className="h-11 rounded-xl border border-white/20 bg-white px-3 text-sm font-semibold text-slate-900 md:col-span-3"
              >
                <option value="default">Sort: Featured Order</option>
                <option value="price-asc">Price: ₹ Low → High</option>
                <option value="price-desc">Price: ₹ High → Low</option>
              </select>
              <div className="flex items-center justify-between rounded-xl border border-[#D4AF6A]/40 bg-[#D4AF6A]/15 px-3.5 py-2 text-xs font-bold text-[#F5E1B8] md:col-span-3">
                <span>{filteredScans.length} matched</span>
                <span className="tabular-nums">
                  {matchedPriceRange
                    ? `₹${formatInr(matchedPriceRange.min)}–₹${formatInr(matchedPriceRange.max)}`
                    : '—'}
                </span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Brain', 'Spine', 'Knee', 'MRCP', 'Contrast', 'Cardiac', 'Whole Body'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag);
                    setActiveCategory('All');
                  }}
                  className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/20"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Region Tabs */}
          <div className="matrix-scroll mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            {DIRECTORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                  activeCategory === cat
                    ? 'authority-btn-sheen border-[#061428] bg-[#061428] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat} ({categoryCounts[cat] ?? 0})
              </button>
            ))}
          </div>

          {/* Protocol Chips */}
          <div className="matrix-scroll mt-2 flex items-center gap-1.5 overflow-x-auto pb-2">
            {(['All', 'Plain', 'Contrast', 'Protocol', 'Screening', 'Add-On'] as const).map((proto) => (
              <button
                key={proto}
                type="button"
                onClick={() => setActiveProtocol(proto)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                  activeProtocol === proto
                    ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {proto} ({protocolCounts[proto] ?? 0})
              </button>
            ))}
          </div>

          {/* Results Grid */}
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {displayedScans.map((scan) => {
              const proto = getProtocolTag(scan.protocol);
              const idx = SCAN_INDEX_MAP.get(scan.name) ?? 0;
              return (
                <div
                  key={scan.name}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition hover:border-[#0F4C81]/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {idx > 0 && (
                          <span className="font-mono text-[10px] font-bold text-slate-600">
                            #{String(idx).padStart(2, '0')}
                          </span>
                        )}
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${proto.className}`}>
                          {proto.label}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500">
                          {scan.category}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-sm font-extrabold text-[#061428] sm:text-[15px]">
                        {scan.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{scan.detail}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-display text-lg font-black text-[#047857] tabular-nums">
                        ₹{formatInr(scan.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => openModalWith({ scan: `${scan.name} (₹${formatInr(scan.price)})` })}
                        className="mt-2 rounded-lg bg-[#061428] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0F4C81]"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredScans.length === 0 && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="font-display text-base font-bold text-[#061428]">
                No exact MRI scan matched “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                  setActiveProtocol('All');
                }}
                className="mt-3 rounded-xl bg-[#0F4C81] px-4 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          )}

          {isCompactDefaultView && filteredScans.length > displayedScans.length && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAllScans(true)}
                className="authority-btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#061428] to-[#0F4C81] px-6 py-3 text-sm font-bold text-white"
              >
                <span>Show All {filteredScans.length} Official MRI Scans</span>
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>

        {/* 4. 4-Region Clinical Comparison Matrix */}
        <section
          id="matrix"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            id="mri-matrix-heading"
            eyebrow="Side-by-Side Clinical Matrix"
            title="MRI Overview Across Body Regions"
            description="Tap any body region chip to spotlight its clinical safety and preparation specifications."
          />
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[
              { id: 'all', label: 'All Regions' },
              { id: 'brain', label: 'Brain & Head' },
              { id: 'spine', label: 'Spine' },
              { id: 'joints', label: 'Joints & MSK' },
              { id: 'body', label: 'Abdomen & Pelvis' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setHighlightedMatrixRegion(item.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                  highlightedMatrixRegion === item.id
                    ? 'border-[#061428] bg-[#061428] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="matrix-scroll mt-5 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#061428] text-white">
                <tr>
                  <th className="p-3.5 font-extrabold">Clinical Feature</th>
                  <th className={`p-3.5 font-extrabold ${highlightedMatrixRegion === 'brain' ? 'bg-[#0F4C81]' : ''}`}>
                    Brain &amp; Head
                  </th>
                  <th className={`p-3.5 font-extrabold ${highlightedMatrixRegion === 'spine' ? 'bg-[#0E7490]' : ''}`}>
                    Spine
                  </th>
                  <th className={`p-3.5 font-extrabold ${highlightedMatrixRegion === 'joints' ? 'bg-[#1E3A5F]' : ''}`}>
                    Joints &amp; MSK
                  </th>
                  <th className={`p-3.5 font-extrabold ${highlightedMatrixRegion === 'body' ? 'bg-[#115E59]' : ''}`}>
                    Abdomen &amp; Pelvis
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-3.5 font-bold text-[#061428]">{row.feature}</td>
                    <td className={`p-3.5 text-slate-700 ${highlightedMatrixRegion === 'brain' ? 'bg-[#F1F6FC] font-semibold' : ''}`}>
                      {row.brain}
                    </td>
                    <td className={`p-3.5 text-slate-700 ${highlightedMatrixRegion === 'spine' ? 'bg-[#EEF9FB] font-semibold' : ''}`}>
                      {row.spine}
                    </td>
                    <td className={`p-3.5 text-slate-700 ${highlightedMatrixRegion === 'joints' ? 'bg-[#F2F5F9] font-semibold' : ''}`}>
                      {row.joints}
                    </td>
                    <td className={`p-3.5 text-slate-700 ${highlightedMatrixRegion === 'body' ? 'bg-[#EDF8F6] font-semibold' : ''}`}>
                      {row.body}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Plain MRI vs Contrast MRI Protocol Showcase */}
        <section
          id="protocols"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            eyebrow="Diagnostic Protocols"
            title="Plain MRI vs Contrast MRI"
            description="Contrast gadolinium dye is never routine — it is added strictly when clinically indicated after renal safety review."
          />
          <div className="mt-5 flex justify-center gap-2">
            {(['both', 'plain', 'contrast'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFocusedProtocol(mode)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold capitalize ${
                  focusedProtocol === mode
                    ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {mode === 'both' ? 'Compare Both' : `${mode} Only`}
              </button>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {(focusedProtocol === 'both' || focusedProtocol === 'plain') && (
              <div className="rounded-[1.75rem] border border-[#0F4C81]/25 bg-gradient-to-br from-[#F1F6FC] to-white p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C81] px-3 py-1 text-[10px] font-bold uppercase text-white">
                  <Waves className="h-3.5 w-3.5" /> Plain MRI · From ₹7,700
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-[#061428]">
                  Non-Contrast Standard MRI
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Ideal for routine headaches, slip disc, sciatica, ACL/meniscus tears, joint pain, and initial organ surveys without IV needles.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['MRI Brain Plain', 'MRI Lumbosacral Spine', 'MRI Right Knee Plain', 'MRI MRCP'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => openModalWith({ scan: s })}
                      className="rounded-lg border border-[#0F4C81]/25 bg-white px-2.5 py-1 text-[11px] font-bold text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {(focusedProtocol === 'both' || focusedProtocol === 'contrast') && (
              <div className="rounded-[1.75rem] border border-[#0E7490]/30 bg-gradient-to-br from-[#06242C] to-[#0E7490] p-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-[#D4AF6A]/20 px-3 py-1 text-[10px] font-bold uppercase text-[#F5E1B8]">
                  <Sparkles className="h-3.5 w-3.5" /> Contrast Add-On · +₹3,000
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-white">
                  Gadolinium Contrast-Enhanced MRI
                </h3>
                <p className="mt-2 text-sm text-slate-200">
                  Highlights vascular lesions, tumours, infections, MS plaques, post-op scarring, and PI-RADS v2.1 prostate enhancement.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['MRI Brain with Contrast', 'MRI Abdomen with Contrast', 'MRI Multiparametric Prostate with Contrast'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => openModalWith({ scan: s })}
                      className="rounded-lg border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/25"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6. Obsidian-Navy Cost & Quote Estimator */}
        <section
          id="cost"
          className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-[#D4AF6A]/40 bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#0F4C81] p-5 text-white shadow-2xl sm:p-8"
        >
          <SectionHeading
            theme="dark"
            eyebrow="Transparent Official Tariff"
            title="MRI Scan Cost & Rx-Verified Quote Estimator"
            description="Select any scan to verify indicative pricing before sharing your prescription on WhatsApp."
          />
          <form onSubmit={handleCostQuoteSubmit} className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-12">
            <input
              type="text"
              aria-label="Enter prescribed MRI scan name"
              list="mri-scan-suggestions"
              value={costQuoteScan}
              onChange={(e) => setCostQuoteScan(e.target.value)}
              placeholder="Enter prescribed MRI scan name..."
              className="h-12 rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 sm:col-span-6"
            />
            <select
              aria-label="Preferred time slot for MRI cost quote"
              value={costQuoteTime}
              onChange={(e) => setCostQuoteTime(e.target.value)}
              className="h-12 rounded-xl bg-white px-3 text-sm font-semibold text-slate-900 sm:col-span-3"
            >
              <option value="">Preferred Slot</option>
              {APPOINTMENT_TIME_OPTIONS.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.short}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="authority-emerald-sheen h-12 rounded-xl bg-gradient-to-r from-[#047857] to-[#059669] px-5 text-sm font-bold text-white sm:col-span-3"
            >
              Get Confirmed Quote
            </button>
          </form>
        </section>

        {/* 7. Preparation Dossier & Interactive 5-Item MRI Safety Pre-Screener */}
        <section
          id="preparation"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            eyebrow="ACR 2024 Safety Pre-Screening"
            title="Preparation Tracker & Implant Safety Check"
            description="Tick any applicable item below — your safety notes auto-attach when opening the appointment desk."
          />
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F4C81]">
                5-Step Readiness Checklist ({checkedPrepSteps.length}/5)
              </p>
              {[
                'Carry original doctor’s prescription & photo ID.',
                'Bring previous MRI, CT, or X-ray films & reports.',
                'Wear loose metal-free clothing (no zippers or underwires).',
                'Remove jewellery, watches, coins, belts & hearing aids.',
                'Bring serum creatinine report if contrast MRI is ordered.',
              ].map((step, idx) => {
                const checked = checkedPrepSteps.includes(idx);
                return (
                  <label
                    key={step}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setCheckedPrepSteps((prev) =>
                          prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
                        )
                      }
                      className="mt-1 h-4 w-4 accent-[#047857]"
                    />
                    <span>{step}</span>
                  </label>
                );
              })}
            </div>

            <div className="space-y-2.5 rounded-2xl border border-amber-200 bg-[#FFFBF2] p-5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#6B3309]">
                <AlertCircle className="h-4 w-4 text-[#8A6118]" />
                Mandatory Disclosure Check ({checkedSafetyIds.length}/5)
              </p>
              {SAFETY_DISCLOSURE_ITEMS.map((item) => {
                const checked = checkedSafetyIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                      checked
                        ? 'border-amber-400 bg-amber-100/70 text-[#061428]'
                        : 'border-amber-200/80 bg-white text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setCheckedSafetyIds((prev) =>
                          prev.includes(item.id)
                            ? prev.filter((x) => x !== item.id)
                            : [...prev, item.id],
                        )
                      }
                      className="mt-1 h-4 w-4 accent-[#B88A44]"
                    />
                    <span>
                      <strong className="block text-xs">{item.shortLabel}</strong>
                      <span className="text-xs text-slate-600">{item.text}</span>
                    </span>
                  </label>
                );
              })}
              <button
                type="button"
                onClick={openModalWithSafetyNotes}
                className="authority-btn-sheen mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#061428] to-[#0F4C81] px-4 py-3 text-xs font-bold text-white"
              >
                <span>
                  {checkedSafetyIds.length > 0
                    ? `Share ${checkedSafetyIds.length} Safety Note(s) with MRI Desk`
                    : 'Verify Implant Compatibility with Desk'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* 8. 4-Stage Clinical MRI Appointment Journey */}
        <section
          id="journey"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            eyebrow="Patient Workflow"
            title="Your 4-Stage MRI Appointment Journey"
          />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = getJourneyIcon(idx);
              const active = activeJourneyStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveJourneyStep(active ? null : idx)}
                  className={`flex flex-col overflow-hidden rounded-2xl border text-left transition ${
                    active ? 'border-[#0F4C81] ring-2 ring-[#0F4C81]/20' : 'border-slate-200'
                  }`}
                >
                  <div className={`bg-gradient-to-r p-4 text-white ${step.headerGradient}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase text-white/80">
                        {step.stage}
                      </span>
                      <Icon className="h-4 w-4 text-[#F5E1B8]" />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-extrabold">{step.title}</h3>
                  </div>
                  <div className="flex flex-1 flex-col justify-between bg-white p-4">
                    <p className="text-xs leading-relaxed text-slate-600">{step.desc}</p>
                    <div className="mt-3 space-y-1.5">
                      {step.highlights.map((h) => (
                        <span key={h} className={`block rounded-lg border px-2 py-1 text-[11px] font-semibold ${step.chipClass}`}>
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 9. 3D Coverflow Facility Gallery (8 CDN Spaces) */}
        <section
          id="facility"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            eyebrow="Diagnostic Environment"
            title="Inside Our Wide-Bore 3.0T MRI Suites"
            description="8 verified clinical spaces from patient entrance and comfort prep room to wide-bore scanner and radiologist reporting station."
          />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setIsFacilityAutoplay((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#061428]"
            >
              {isFacilityAutoplay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isFacilityAutoplay ? 'Pause Tour' : 'Auto Play'}</span>
            </button>
          </div>
          <div
            className="relative mt-6 flex h-[320px] items-center justify-center overflow-hidden sm:h-[380px]"
            onTouchStart={(e) => {
              facilityTouchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (facilityTouchStartX.current === null) return;
              const delta = (e.changedTouches[0]?.clientX ?? facilityTouchStartX.current) - facilityTouchStartX.current;
              facilityTouchStartX.current = null;
              if (Math.abs(delta) > 40) {
                setActiveFacilityIndex((prev) =>
                  (prev + (delta < 0 ? 1 : -1) + trust.facilityGallery.length) % trust.facilityGallery.length,
                );
              }
            }}
          >
            {trust.facilityGallery.map((item, idx) => {
              const len = trust.facilityGallery.length;
              let offset = idx - activeFacilityIndex;
              if (offset > len / 2) offset -= len;
              if (offset < -len / 2) offset += len;
              const abs = Math.abs(offset);
              const hidden = abs > 2;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => (offset === 0 ? setSelectedFacility(item) : setActiveFacilityIndex(idx))}
                  style={{
                    transform: `translateX(${offset * (isMobileViewport ? 120 : 250)}px) scale(${hidden ? 0.6 : 1 - abs * 0.14})`,
                    zIndex: 30 - abs * 10,
                    opacity: hidden ? 0 : 1 - abs * 0.28,
                  }}
                  className="group absolute w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xl transition-all duration-500 sm:w-[340px]"
                >
                  <div className="relative h-44 bg-slate-100 sm:h-52">
                    <Image
                      src={item.image}
                      alt=""
                      width={640}
                      height={400}
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                      quality={75}
                      className={`h-full w-full object-cover ${item.objectPosition}`}
                    />
                    {offset === 0 && (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-[#061428]/80 p-1.5 text-white">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <div className="p-3.5">
                    <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${item.badgeClass}`}>
                      {item.tag}
                    </span>
                    <p className="mt-1 truncate font-display text-sm font-extrabold text-[#061428]">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() =>
                setActiveFacilityIndex((prev) => (prev - 1 + trust.facilityGallery.length) % trust.facilityGallery.length)
              }
              aria-label="Previous facility slide"
              className="absolute left-2 top-1/2 z-40 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#061428] shadow-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveFacilityIndex((prev) => (prev + 1) % trust.facilityGallery.length)}
              aria-label="Next facility slide"
              className="absolute right-2 top-1/2 z-40 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#061428] shadow-lg"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-3 flex justify-center gap-0.5">
            {trust.facilityGallery.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                aria-label={`View ${item.title}`}
                onClick={() => setActiveFacilityIndex(idx)}
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    idx === activeFacilityIndex ? 'w-7 bg-[#0F4C81]' : 'w-2 bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 10. Accreditations, Clinical Leadership & 5 Awards */}
        <section
          id="medical-governance"
          className="authority-shell scroll-mt-24 space-y-8 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            eyebrow="Clinical Governance & E-E-A-T"
            title="Senior Consultant Radiologists & Accreditations"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {trust.leaders.map((leader) => (
              <article
                key={leader.name}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F8FBFF] to-white p-5 sm:flex-row"
              >
                <Image
                  src={leader.image}
                  alt={leader.name}
                  width={112}
                  height={112}
                  sizes="112px"
                  quality={75}
                  className="h-28 w-28 shrink-0 rounded-2xl border border-slate-200 object-cover object-top"
                />
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-extrabold text-[#061428]">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-bold text-[#0F4C81]">{leader.degrees}</p>
                  <p className="font-mono text-[10px] font-semibold text-slate-500">
                    {leader.registration}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">{leader.bio}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {leader.focus.map((f) => (
                      <span key={f} className="rounded-full bg-[#F1F6FC] px-2.5 py-0.5 text-[10px] font-bold text-[#0F4C81]">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {trust.certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:border-[#0F4C81]/50 hover:shadow-md"
              >
                <Image src={cert.logo} alt="" width={112} height={56} sizes="80px" quality={75} className="h-14 w-auto object-contain" />
                <p className="font-display text-sm font-extrabold text-[#061428]">{cert.name}</p>
                <p className="text-[11px] text-slate-500">Tap to inspect certificate</p>
              </button>
            ))}
          </div>

          {/* 5 Awards Coverflow */}
          <div id="awards" className="scroll-mt-24 pt-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#061428]">
                <Award className="h-5 w-5 text-[#8A6118]" />
                <span>National Recognitions &amp; Awards</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAwardAutoplay((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700"
              >
                {isAwardAutoplay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{isAwardAutoplay ? 'Pause' : 'Play'}</span>
              </button>
            </div>
            <div
              className="relative flex h-[240px] items-center justify-center overflow-hidden sm:h-[260px]"
              onTouchStart={(e) => {
                awardTouchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (awardTouchStartX.current === null) return;
                const delta = (e.changedTouches[0]?.clientX ?? awardTouchStartX.current) - awardTouchStartX.current;
                awardTouchStartX.current = null;
                if (Math.abs(delta) > 40) {
                  setActiveAwardIndex((prev) =>
                    (prev + (delta < 0 ? 1 : -1) + trust.awards.length) % trust.awards.length,
                  );
                }
              }}
            >
              {trust.awards.map((award, idx) => {
                const len = trust.awards.length;
                let offset = idx - activeAwardIndex;
                if (offset > len / 2) offset -= len;
                if (offset < -len / 2) offset += len;
                const abs = Math.abs(offset);
                return (
                  <button
                    key={award.id}
                    type="button"
                    onClick={() => (offset === 0 ? setSelectedAward(award) : setActiveAwardIndex(idx))}
                    style={{
                      transform: `translateX(${offset * (isMobileViewport ? 110 : 215)}px) scale(${1 - abs * 0.14})`,
                      zIndex: 30 - abs * 10,
                      opacity: abs > 2 ? 0 : 1 - abs * 0.3,
                    }}
                    className="absolute w-[210px] overflow-hidden rounded-2xl border border-[#D4AF6A]/40 bg-white p-3 text-center shadow-lg transition-all duration-500 sm:w-[250px]"
                  >
                    <Image
                      src={award.image}
                      alt=""
                      width={200}
                      height={128}
                      sizes="(max-width: 640px) 220px, 260px"
                      quality={75}
                      className="mx-auto h-32 w-auto object-contain"
                    />
                    <p className="mt-2 truncate font-display text-xs font-extrabold text-[#061428]">
                      {award.title}
                    </p>
                    <p className="text-[10px] font-bold text-[#8A6118]">{award.year}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Google 4.9★ Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
            <div className="flex items-center gap-3">
              <Image src={trust.googleGBadge} alt="Google" width={28} height={28} sizes="28px" quality={75} className="h-7 w-7 object-contain" />
              <Image src={trust.googleWordmarkLogo} alt="Google Reviews" width={64} height={20} sizes="64px" quality={75} className="h-5 w-auto object-contain" />
              <span className="font-display text-base font-black text-[#061428]">
                {trust.googleRating.rating}★ ({trust.googleRating.reviewCount.toLocaleString('en-IN')}+ reviews)
              </span>
            </div>
            <a
              href={trust.googleRating.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F4C81] hover:underline"
            >
              <span>View Verified Google Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* 11. Peer-Reviewed Clinical References */}
        <section
          id="references"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <SectionHeading
            id="mri-references-heading"
            eyebrow="Evidence-Based Radiology"
            title="Peer-Reviewed MRI Safety References"
          />
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveReferenceSource(null)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                activeReferenceSource === null
                  ? 'border-[#061428] bg-[#061428] text-white'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              All Sources
            </button>
            {trust.referenceSources.map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => setActiveReferenceSource(activeReferenceSource === src.id ? null : src.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                  activeReferenceSource === src.id
                    ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {src.name}
              </button>
            ))}
          </div>
          <ol className="mt-5 space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {trust.references.map((ref, idx) => {
              const activeObj = trust.referenceSources.find((s) => s.id === activeReferenceSource);
              const dimmed = activeObj ? !activeObj.citationIndices.includes(idx) : false;
              return (
                <li
                  key={ref.url}
                  className={`rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 transition ${
                    dimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <p>{ref.citation}</p>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-bold text-[#0F4C81] hover:underline"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 12. Serviceable Zones */}
        <section id="locations" className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8">
          <SectionHeading
            id="mri-locations-heading"
            eyebrow="Regional MRI Access"
            title={
              locationContext?.locationName
                ? `3.0T MRI Access Around ${locationContext.locationName}`
                : 'Serviceable Zones Across MMR & Pune'
            }
          />
          <div className="mt-4 flex justify-center gap-2">
            {[
              { id: 'all', label: 'All Zones' },
              { id: 'navi', label: 'Navi Mumbai & Panvel' },
              { id: 'mumbai', label: 'Mumbai, Thane & Pune' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveLocationZone(tab.id as 'all' | 'navi' | 'mumbai')}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                  activeLocationZone === tab.id
                    ? 'border-[#061428] bg-[#061428] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {(activeLocationZone === 'all' || activeLocationZone === 'navi') &&
              NAVI_MUMBAI_PANVEL_AREAS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1 rounded-full border border-[#0F4C81]/20 bg-[#F1F6FC] px-3 py-1.5 text-xs font-bold text-[#0F4C81]">
                  <MapPin className="h-3 w-3" /> {area}
                </span>
              ))}
            {(activeLocationZone === 'all' || activeLocationZone === 'mumbai') &&
              THANE_MUMBAI_AREAS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1 rounded-full border border-[#0E7490]/20 bg-[#EEF9FB] px-3 py-1.5 text-xs font-bold text-[#0E7490]">
                  <Building2 className="h-3 w-3" /> {area}
                </span>
              ))}
          </div>
        </section>

        {/* 13. 2-Column Sticky Editorial FAQ */}
        <section
          id="faq"
          className="authority-shell scroll-mt-24 rounded-[2rem] border border-slate-200/85 bg-white/95 p-4 sm:p-6 lg:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <SectionHeading
                id="mri-faq-title"
                eyebrow="Frequently Asked"
                title="MRI Clinical & Booking FAQs"
                align="left"
              />
              <input
                type="search"
                aria-label="Search MRI FAQ questions"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder="Search FAQ questions..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F4C81]"
              />
              <div className="flex flex-wrap gap-1.5">
                {FAQ_QUICK_TOPICS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setExpandAllFaqs(false);
                      setFaqQuery('');
                      setOpenFaq(chip.idx);
                    }}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-[#F1F6FC]"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setExpandAllFaqs((v) => !v)}
                className="text-xs font-bold text-[#0F4C81] hover:underline"
              >
                {expandAllFaqs ? 'Collapse FAQs' : 'Expand All FAQs'}
              </button>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {filteredFaqs.map(({ faq, index }) => {
                const isOpen = expandAllFaqs || faqQuery.trim() !== '' || openFaq === index;
                const topic = FAQ_TOPIC_LABELS[index] ?? 'Clinical Guidance';
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen && !expandAllFaqs ? -1 : index)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A6118]">
                          {topic}
                        </span>
                        <p className="mt-0.5 font-display text-sm font-extrabold text-[#061428] sm:text-base">
                          {faq.question}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0F4C81] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 14. Final Obsidian CTA */}
        <section
          id="book-mri"
          className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-[#D4AF6A]/45 bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] p-6 text-white shadow-2xl sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5E1B8]">
                <Clock className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>07:00 AM – 10:00 PM · Same-Day Digital Films</span>
              </p>
              <h2 id="mri-final-cta-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
                Ready to Book {page.keyword}?
              </h2>
              <p className="text-sm text-slate-200">
                Share your prescription to confirm implant safety, nearest wide-bore 3.0T centre, and official tariff.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="authority-emerald-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#047857] to-[#059669] px-5 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={MRI_PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                <span>{MRI_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mt-6 h-1 w-full rounded-full"
            style={{ background: MRI_EXACT_SPECTRUM_CSS }}
          />
        </section>

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>
            Clinical review: Dr. Prathibha Patil (FRCR UK, MD) &amp; Dr. Amulya Patil (MD, DNB) · Last reviewed {page.lastReviewed}.
          </span>
        </p>
      </div>

      {(activeDrawerCategory || selectedCert || selectedFacility || selectedAward) && (
        <MriDetailModals
          activeDrawerCategory={activeDrawerCategory}
          setActiveDrawerCategory={setActiveDrawerCategory}
          regionRateStats={regionRateStats}
          onJumpToCategory={jumpToCategory}
          onEnquireScan={(scanName) => openModalWith({ scan: scanName })}
          selectedCert={selectedCert}
          setSelectedCert={setSelectedCert}
          certificates={trust.certificates}
          selectedFacility={selectedFacility}
          setSelectedFacility={setSelectedFacility}
          facilityGallery={trust.facilityGallery}
          selectedAward={selectedAward}
          setSelectedAward={setSelectedAward}
          awards={trust.awards}
        />
      )}

      {bookingOpen && (
        <MriBookingModal
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
          form={form}
          setForm={setForm}
          formError={formError}
          onSubmit={submitBooking}
          lookupOfficialScanPrice={lookupOfficialScanPrice}
          minBookingDate={minBookingDate}
          tomorrowBookingDate={tomorrowBookingDate}
        />
      )}
    </div>
  );
}
