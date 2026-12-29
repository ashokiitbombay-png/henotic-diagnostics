'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';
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
  HeartPulse,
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
  Wind,
} from 'lucide-react';
import {
  CATEGORY_EXAMPLE_SHORT_LABELS,
  CT_APPOINTMENT_TIME_OPTIONS,
  CT_CATEGORIES,
  CT_DIRECTORY_FILTERS,
  CT_EXACT_SPECTRUM_CSS,
  CT_FACILITY_WALKTHROUGH_STAGES,
  CT_FAQS,
  CT_FAQ_QUICK_TOPICS,
  CT_FAQ_TOPIC_LABELS,
  CT_IMAGES,
  CT_JOURNEY_STEPS,
  CT_MATRIX_ROWS,
  CT_NAVI_MUMBAI_PANVEL_AREAS,
  CT_PHONE_DISPLAY,
  CT_PHONE_HREF,
  CT_SAFETY_DISCLOSURE_ITEMS,
  CT_THANE_MUMBAI_AREAS,
  CT_WHATSAPP_NUMBER,
  REGION_SCANS_MAP,
  SCAN_INDEX_MAP,
  SCAN_ITEM_MAP,
  SCAN_PROTOCOL_MAP,
  SCAN_SHORTHAND_ALIASES,
  formatInr,
  type CtAwardItem,
  type CtCategorySuite,
  type CtCertificateItem,
  type CtFacilityItem,
  type CtPageData,
  type CtProtocolKind,
  type CtScanCatalogItem,
} from '@/config/ct-scans';
import CtBookingModal, { type CtBookingFormState } from './CtBookingModal';
import CtDetailModals from './CtDetailModals';

function getCategoryIcon(id: string) {
  switch (id) {
    case 'brain-ent':
      return Brain;
    case 'chest-cardiac':
      return Wind;
    case 'abdomen-kub':
      return HeartPulse;
    default:
      return Bone;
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

function getStageIcon(idx: number) {
  switch (idx) {
    case 0:
      return Building2;
    case 1:
      return ClipboardCheck;
    case 2:
      return Scan;
    default:
      return Stethoscope;
  }
}

function getProtocolTag(protocol: CtProtocolKind) {
  switch (protocol) {
    case 'Plain (NCCT)':
      return { label: 'NCCT', className: 'border-[#0F4C81]/20 bg-[#F1F6FC] text-[#0F4C81]' };
    case 'Contrast (CECT)':
      return { label: 'CECT', className: 'border-[#0E7490]/25 bg-[#EFF8FA] text-[#0E7490]' };
    case 'HRCT':
      return { label: 'HRCT', className: 'border-emerald-200/90 bg-emerald-50 text-emerald-800' };
    case 'Angiography':
      return { label: 'Angio', className: 'border-indigo-200/90 bg-indigo-50 text-indigo-800' };
    case 'Add-On':
      return { label: 'Add-On', className: 'border-amber-200/90 bg-amber-50 text-amber-800' };
    default:
      return { label: '3D / Special', className: 'border-[#B88A44]/35 bg-[#FFFBF2] text-[#6B3309]' };
  }
}

function ProtocolVisualGraphic({ variant }: { variant: 'plain' | 'contrast' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 120"
      className="pointer-events-none absolute -right-4 top-1/2 h-36 w-48 -translate-y-1/2 opacity-[0.28]"
      fill="none"
    >
      <circle cx="116" cy="60" r="52" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 6" />
      <circle
        cx="116"
        cy="60"
        r="36"
        stroke={variant === 'contrast' ? '#5EEAD4' : '#93C5FD'}
        strokeWidth="1.35"
      />
      <circle
        cx="116"
        cy="60"
        r="20"
        stroke={variant === 'contrast' ? '#D4AF6A' : '#FFFFFF'}
        strokeWidth={variant === 'contrast' ? '2' : '1.2'}
        fill={variant === 'contrast' ? '#2DD4BF' : 'none'}
        fillOpacity={variant === 'contrast' ? '0.28' : '0'}
      />
      {variant === 'contrast' && <circle cx="116" cy="60" r="8" fill="#D4AF6A" fillOpacity="0.85" />}
      <line x1="48" y1="60" x2="176" y2="60" stroke="#FFFFFF" strokeWidth="0.7" strokeOpacity="0.5" />
      <line x1="116" y1="8" x2="116" y2="112" stroke="#FFFFFF" strokeWidth="0.7" strokeOpacity="0.5" />
    </svg>
  );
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
          className={`inline-flex max-w-full items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] sm:gap-2.5 sm:text-[11px] sm:tracking-[0.2em] ${
            isDark ? 'text-[#D4AF6A]' : 'text-[#0F4C81]'
          }`}
        >
          <span
            className={`h-px w-4 shrink-0 sm:w-6 ${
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
                className={`h-1.5 w-1.5 shrink-0 rotate-45 ${isDark ? 'bg-[#D4AF6A]' : 'bg-[#B88A44]'}`}
                aria-hidden="true"
              />
              <span
                className={`h-px w-4 shrink-0 sm:w-6 ${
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
        className={`font-display text-balance text-[1.65rem] font-extrabold leading-[1.14] tracking-[-0.025em] min-[375px]:text-[1.85rem] sm:text-4xl lg:text-[2.45rem] ${
          isDark ? 'text-white' : 'text-[#061428]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-pretty text-sm leading-relaxed sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

const PREP_CHECKLIST = [
  'Carry physician prescription, valid photo ID, and previous CT / X-ray / MRI CDs.',
  'Confirm whether your study is Plain NCCT (no fasting) or Contrast CECT (4–6 hr fast).',
  'For IV contrast / Angiography / CTU, carry a recent Serum Creatinine & eGFR blood report.',
  'Remove metallic hairpins, jewellery, glasses, watches & removable dentures near the scan zone.',
  'Disclose pregnancy possibility, dye allergies, asthma, thyroid history, or Metformin tablets.',
];

export default function CtInteractiveSuite({ data }: { data: CtPageData }) {
  const { page, catalog, trust, locationContext, routeSlug } = data;
  const activeLocationLabel = locationContext?.locationName || locationContext?.regionName || '';

  const [activeCategory, setActiveCategory] = useState<string>(page.defaultCategoryFilter || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllScans, setShowAllScans] = useState(false);
  const [scanSort, setScanSort] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [activeProtocol, setActiveProtocol] = useState<'All' | CtProtocolKind>('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [faqQuery, setFaqQuery] = useState('');
  const [expandAllFaqs, setExpandAllFaqs] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeDrawerCategory, setActiveDrawerCategory] = useState<CtCategorySuite | null>(null);
  const [selectedCert, setSelectedCert] = useState<CtCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<CtAwardItem | null>(null);
  const [activeAwardIndex, setActiveAwardIndex] = useState(0);
  const [isAwardAutoplay, setIsAwardAutoplay] = useState(true);
  const [isAwardHovered, setIsAwardHovered] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<CtFacilityItem | null>(null);
  const [activeFacilityIndex, setActiveFacilityIndex] = useState(0);
  const [isFacilityAutoplay, setIsFacilityAutoplay] = useState(true);
  const [isFacilityHovered, setIsFacilityHovered] = useState(false);
  const [checkedSafetyIds, setCheckedSafetyIds] = useState<string[]>([]);
  const [checkedPrepSteps, setCheckedPrepSteps] = useState<number[]>([]);
  const [activeLocationZone, setActiveLocationZone] = useState<'all' | 'navi' | 'mumbai'>('all');
  const [locationQuery, setLocationQuery] = useState('');
  const [highlightedMatrixRegion, setHighlightedMatrixRegion] = useState<string>('all');
  const [focusedProtocol, setFocusedProtocol] = useState<'both' | 'plain' | 'contrast'>('both');
  const [activeJourneyStep, setActiveJourneyStep] = useState<number | null>(null);
  const [expandedCategoryLedgers, setExpandedCategoryLedgers] = useState<Record<string, boolean>>({});
  const [activeReferenceSource, setActiveReferenceSource] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [quickScan, setQuickScan] = useState(page.defaultQuickScan || 'CT Brain Plain (NCCT)');
  const [quickLocation, setQuickLocation] = useState(activeLocationLabel || '');
  const [quickTime, setQuickTime] = useState('');
  const [costQuoteScan, setCostQuoteScan] = useState(page.defaultQuickScan || 'CT Brain Plain (NCCT)');

  const [form, setForm] = useState<CtBookingFormState>({
    name: '',
    phone: '',
    scan: page.defaultQuickScan || 'CT Brain Plain (NCCT)',
    location: activeLocationLabel || '',
    date: '',
    time: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    waUrl: string;
    messageText: string;
    scan: string;
    price?: number;
    leadRecorded: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const facilityTouchStart = useRef<{ x: number; y: number } | null>(null);
  const awardTouchStart = useRef<{ x: number; y: number } | null>(null);

  const formatLocalDateIso = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const [minBookingDate] = useState(() => formatLocalDateIso(new Date()));
  const [tomorrowBookingDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return formatLocalDateIso(d);
  });

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isFacilityAutoplay || isFacilityHovered || selectedFacility !== null) return;
    const t = setInterval(() => {
      setActiveFacilityIndex((prev) => (prev + 1) % trust.facilityGallery.length);
    }, 4500);
    return () => clearInterval(t);
  }, [isFacilityAutoplay, isFacilityHovered, selectedFacility, trust.facilityGallery.length]);

  useEffect(() => {
    if (!isAwardAutoplay || isAwardHovered || selectedAward !== null) return;
    const t = setInterval(() => {
      setActiveAwardIndex((prev) => (prev + 1) % trust.awards.length);
    }, 4500);
    return () => clearInterval(t);
  }, [isAwardAutoplay, isAwardHovered, selectedAward, trust.awards.length]);

  const anyOverlayOpen =
    bookingOpen ||
    activeDrawerCategory !== null ||
    selectedCert !== null ||
    selectedAward !== null ||
    selectedFacility !== null;

  useEffect(() => {
    if (!anyOverlayOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBookingOpen(false);
        setActiveDrawerCategory(null);
        setSelectedCert(null);
        setSelectedAward(null);
        setSelectedFacility(null);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        if (selectedFacility) {
          const idx = trust.facilityGallery.findIndex((f) => f.title === selectedFacility.title);
          const next = (Math.max(0, idx) + delta + trust.facilityGallery.length) % trust.facilityGallery.length;
          setActiveFacilityIndex(next);
          setSelectedFacility(trust.facilityGallery[next]);
        } else if (selectedAward) {
          const idx = trust.awards.findIndex((a) => a.id === selectedAward.id);
          const next = (Math.max(0, idx) + delta + trust.awards.length) % trust.awards.length;
          setActiveAwardIndex(next);
          setSelectedAward(trust.awards[next]);
        } else if (selectedCert) {
          const idx = trust.certificates.findIndex((c) => c.id === selectedCert.id);
          const next = (Math.max(0, idx) + delta + trust.certificates.length) % trust.certificates.length;
          setSelectedCert(trust.certificates[next]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [anyOverlayOpen, selectedFacility, selectedAward, selectedCert, trust]);

  const lookupOfficialScanItem = (raw: string): CtScanCatalogItem | undefined => {
    const cleaned = raw.trim().replace(/\s*\(₹[\d,]+\)\s*$/, '').trim();
    if (!cleaned) return undefined;
    const direct = SCAN_ITEM_MAP.get(cleaned);
    if (direct) return direct;
    const normalized = cleaned.toLowerCase().replace(/\s+/g, ' ');
    const exact = catalog.find((item) => item.name.toLowerCase().replace(/\s+/g, ' ') === normalized);
    if (exact) return exact;
    const alias = SCAN_SHORTHAND_ALIASES[normalized];
    return alias ? SCAN_ITEM_MAP.get(alias) : undefined;
  };

  const isContrastItem = (item: CtScanCatalogItem): boolean =>
    item.protocol === 'Contrast (CECT)' ||
    item.protocol === 'Angiography' ||
    item.protocol === 'Add-On' ||
    /\b(contrast|c\+c|p\s*\+\s*c|urography|enterography|cect|ctpa|angio)\b/i.test(item.name);

  const regionRateStats = useMemo(() => {
    const stats: Record<string, { count: number; minPrice: number; maxPrice: number }> = {};
    for (const scan of catalog) {
      const cur = stats[scan.category];
      if (!cur) {
        stats[scan.category] = { count: 1, minPrice: scan.price, maxPrice: scan.price };
      } else {
        cur.count += 1;
        cur.minPrice = Math.min(cur.minPrice, scan.price);
        cur.maxPrice = Math.max(cur.maxPrice, scan.price);
      }
    }
    return stats;
  }, [catalog]);

  const protocolCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    for (const scan of catalog) {
      if (activeCategory !== 'All' && scan.category !== activeCategory) continue;
      counts.All += 1;
      counts[scan.protocol] = (counts[scan.protocol] ?? 0) + 1;
    }
    return counts;
  }, [activeCategory, catalog]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: catalog.length };
    for (const scan of catalog) counts[scan.category] = (counts[scan.category] ?? 0) + 1;
    return counts;
  }, [catalog]);

  const filteredScans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const highlightedSet = new Set(page.highlightedScanNames);
    const matched = catalog.filter((scan) => {
      if (activeCategory !== 'All' && scan.category !== activeCategory) return false;
      if (activeProtocol !== 'All' && scan.protocol !== activeProtocol) return false;
      if (!tokens.length) return true;
      const hay = `${scan.name} ${scan.category} ${scan.detail} ${scan.protocol} ${scan.searchTerms ?? ''} ${scan.price} ${formatInr(scan.price)}`.toLowerCase();
      return tokens.every((t) => hay.includes(t) || hay.includes(t.replace(/,/g, '')));
    });
    if (scanSort === 'price-asc') return [...matched].sort((a, b) => a.price - b.price);
    if (scanSort === 'price-desc') return [...matched].sort((a, b) => b.price - a.price);
    return [...matched].sort((a, b) => Number(highlightedSet.has(b.name)) - Number(highlightedSet.has(a.name)));
  }, [activeCategory, activeProtocol, catalog, page.highlightedScanNames, scanSort, searchQuery]);

  const visibleScans =
    showAllScans || searchQuery.trim().length > 0 || activeProtocol !== 'All' || activeCategory !== 'All'
      ? filteredScans
      : filteredScans.slice(0, 12);

  // Merge bespoke pillar FAQs + core CT FAQs without duplicating titles
  const mergedFaqs = useMemo(() => {
    const seen = new Set<string>();
    const out: Array<{ question: string; answer: string }> = [];
    for (const f of [...page.faqs, ...CT_FAQS]) {
      const k = f.question.trim().toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(f);
    }
    return out;
  }, [page.faqs]);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return mergedFaqs;
    return mergedFaqs.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
    );
  }, [faqQuery, mergedFaqs]);

  const filteredNaviAreas = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    if (!q) return CT_NAVI_MUMBAI_PANVEL_AREAS;
    return CT_NAVI_MUMBAI_PANVEL_AREAS.filter((a) => a.toLowerCase().includes(q));
  }, [locationQuery]);

  const filteredMumbaiAreas = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    if (!q) return CT_THANE_MUMBAI_AREAS;
    return CT_THANE_MUMBAI_AREAS.filter((a) => a.toLowerCase().includes(q));
  }, [locationQuery]);

  const openBookingWith = (scanName = '', loc = '', time = '', notes = '') => {
    const safetyText = checkedSafetyIds.length
      ? `Safety flags: ${CT_SAFETY_DISCLOSURE_ITEMS.filter((i) => checkedSafetyIds.includes(i.id))
          .map((i) => i.shortLabel)
          .join(', ')}.`
      : '';
    setForm((old) => ({
      ...old,
      scan: scanName || old.scan || page.defaultQuickScan,
      location: loc || old.location || activeLocationLabel || 'Kharghar',
      time: time || old.time,
      notes: [notes, safetyText].filter(Boolean).join(' ') || old.notes,
    }));
    setFormError('');
    setSubmitted(null);
    setBookingOpen(true);
  };

  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    if (form.name.trim().length < 2) {
      setFormError('Please enter the patient’s full name.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.scan.trim()) {
      setFormError('Please enter or select the prescribed CT scan.');
      return;
    }
    setFormError('');
    setSubmitting(true);

    const matched = lookupOfficialScanItem(form.scan);
    const messageText = buildWhatsAppBookingMessage({
      title: 'NEW 128-SLICE CT SCAN BOOKING REQUEST',
      serviceDetails: [
        {
          icon: '🔎',
          label: 'Enquiry Page',
          value: activeLocationLabel ? `${page.keyword} (${activeLocationLabel})` : page.keyword,
        },
        { icon: '📦', label: 'Selected CT Scan', value: form.scan.trim() },
        {
          icon: '💰',
          label: 'Official Rate',
          value: matched ? formatWhatsAppPrice(matched.price, matched.mrp) : undefined,
        },
        {
          icon: '🩺',
          label: 'Contrast Protocol',
          value:
            matched && isContrastItem(matched)
              ? 'CECT (Serum Creatinine / eGFR Required)'
              : undefined,
        },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center 128-Slice Low-Dose MDCT Suite' },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: form.name.trim() },
        { icon: '📞', label: 'Phone Number', value: form.phone.trim() },
        { icon: '📅', label: 'Preferred Date', value: form.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: form.time || 'Earliest available' },
        {
          icon: '📍',
          label: 'Preferred Area / Hub',
          value: form.location.trim() || activeLocationLabel,
        },
        { icon: '📝', label: 'Clinical / Safety Notes', value: form.notes.trim() },
      ],
      portalName: 'CT Imaging Portal',
    });

    let leadRecorded = false;
    try {
      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          service: form.scan.trim(),
          serviceSlug: routeSlug,
          city: form.location.trim() || activeLocationLabel || 'Navi Mumbai',
          location: form.location.trim() || activeLocationLabel || 'Navi Mumbai',
          pincode: locationContext?.pincode || undefined,
          date: form.date || undefined,
          time: form.time || undefined,
          price: matched?.price,
          collectionType: 'Center Visit',
          notes: form.notes.trim() || undefined,
          pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
          channel: 'ct_silo_modal',
          consentAcceptedAt: new Date().toISOString(),
        }),
      });
      leadRecorded = res.ok;
    } catch {
      leadRecorded = false;
    } finally {
      setSubmitting(false);
    }

    const waUrl = buildWhatsAppSendUrl(messageText, CT_WHATSAPP_NUMBER);
    setSubmitted({
      waUrl,
      messageText,
      scan: form.scan.trim(),
      price: matched?.price,
      leadRecorded,
    });
  };

  const handleCopyEnquiry = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const jumpToCategory = (filterKey: string) => {
    setActiveCategory(filterKey);
    setActiveProtocol('All');
    setSearchQuery('');
    setShowAllScans(true);
    document.getElementById('ct-scan-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const costEstimateItem = lookupOfficialScanItem(costQuoteScan);
  const activeFacility = trust.facilityGallery[activeFacilityIndex];
  const activeAward = trust.awards[activeAwardIndex];
  const highlightedSet = new Set(page.highlightedScanNames);

  return (
    <div className="authority-shell mx-auto max-w-7xl space-y-12 px-4 pt-6 sm:space-y-16 sm:px-6 lg:px-8">
      {/* Shared Datalist for all 89 Official Scans */}
      <datalist id="ct-scan-suggestions">
        {catalog.map((item) => (
          <option key={item.name} value={`${item.name} (₹${formatInr(item.price)})`} />
        ))}
      </datalist>

      {/* ── SECTION 1: OBSIDIAN-GOLD 128-SLICE CT HERO & QUICK QUOTE DESK ── */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#D4AF6A]/40 bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#0F4C81] p-5 text-white shadow-2xl sm:rounded-[2.5rem] sm:p-8 lg:p-10">
        <div className="authority-dark-grid pointer-events-none absolute inset-0 opacity-30" />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
          style={{ background: CT_EXACT_SPECTRUM_CSS }}
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Copy & 4 Rate Tiles */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/55 bg-[#D4AF6A]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" />
                {page.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white">
                <Image src={trust.googleGBadge} alt="Google" width={14} height={14} sizes="16px" quality={75} className="h-3.5 w-3.5 object-contain" />
                <span>{trust.googleRating.rating}/5 ({trust.googleRating.reviewCount}+ reviews)</span>
              </span>
            </div>

            <div className="space-y-2.5">
              <p className="font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {page.keyword} — <span className="text-[#F5E1B8]">{page.startingPriceLabel}</span> (28%–31% OFF MRP)
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {page.intro}
              </p>
            </div>

            {/* 4 Flagship Rate Plaques */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: 'Brain NCCT', price: '₹2,500', mrp: '₹3,500', cat: 'Brain, Head & ENT' },
                { label: 'HRCT Chest', price: '₹4,500', mrp: '₹6,500', cat: 'Chest, HRCT & Torso' },
                { label: 'Abdomen Plain', price: '₹4,250', mrp: '₹6,000', cat: 'Abdomen, Pelvis & KUB' },
                { label: 'Spine / 3D', price: '₹4,250', mrp: '₹6,000', cat: 'Spine, Joints & Angio' },
              ].map((tile) => (
                <button
                  key={tile.label}
                  type="button"
                  onClick={() => jumpToCategory(tile.cat)}
                  className="group rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-left backdrop-blur transition hover:border-[#D4AF6A]/65 hover:bg-white/[0.13]"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                    {tile.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-black text-[#F5E1B8] tabular-nums">
                    {tile.price}
                  </p>
                  <p className="text-[10px] text-slate-300 line-through tabular-nums">{tile.mrp}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openBookingWith(page.defaultQuickScan)}
                className="authority-btn-sheen inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF6A] via-[#E5C687] to-[#B88A44] px-6 py-3 text-sm font-extrabold text-[#061428] shadow-lg transition hover:brightness-105"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Book {page.keyword} Slot</span>
              </button>
              <a
                href={CT_PHONE_HREF}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:border-[#D4AF6A]/60 hover:bg-white/20"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <span>Call {CT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Right 128-Slice Machine Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#D4AF6A]/35 bg-gradient-to-b from-white/10 to-[#061428]/70 p-4 backdrop-blur">
              <Image
                src={CT_IMAGES.hero128Machine}
                alt="128-slice low-dose open-ring MDCT scanner at Henotic Diagnostics"
                width={480}
                height={240}
                loading="eager"
                sizes="(max-width: 640px) 90vw, 420px"
                quality={75}
                className="mx-auto h-52 w-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)] sm:h-60"
              />
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
                <div className="rounded-xl border border-white/15 bg-white/10 px-2 py-2">
                  <p className="font-black text-[#F5E1B8]">128-Slice</p>
                  <p className="text-slate-300">Low-Dose MDCT</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/10 px-2 py-2">
                  <p className="font-black text-emerald-300">10–30 Sec</p>
                  <p className="text-slate-300">Open Ring Scan</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/10 px-2 py-2">
                  <p className="font-black text-cyan-200">{catalog.length} Scans</p>
                  <p className="text-slate-300">Fixed Tariff</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Quick Appointment & Rate Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            openBookingWith(quickScan, quickLocation, quickTime);
          }}
          className="relative mt-6 grid grid-cols-1 gap-2.5 rounded-2xl border border-white/20 bg-white/95 p-3 text-slate-900 shadow-xl sm:grid-cols-12"
        >
          <input
            type="text"
            aria-label="Select or type CT scan"
            list="ct-scan-suggestions"
            value={quickScan}
            onChange={(e) => setQuickScan(e.target.value)}
            placeholder="Select or type CT scan..."
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F4C81] sm:col-span-4"
          />
          <input
            type="text"
            aria-label="Preferred area or city"
            value={quickLocation}
            onChange={(e) => setQuickLocation(e.target.value)}
            placeholder="Area (Kharghar, Vashi, Pune...)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F4C81] sm:col-span-3"
          />
          <select
            aria-label="Preferred CT scan time slot"
            value={quickTime}
            onChange={(e) => setQuickTime(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#0F4C81] sm:col-span-3"
          >
            <option value="">Preferred Slot</option>
            {CT_APPOINTMENT_TIME_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.short} ({o.range})
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="authority-emerald-sheen inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#047857] to-[#059669] px-4 py-2.5 text-sm font-bold text-white sm:col-span-2"
          >
            <span>Get Quote</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>

      {/* Quick-Index Anchor Strip */}
      <nav
        aria-label="CT Scan Page Sections"
        className="flex gap-2 overflow-x-auto pb-1 text-xs font-bold"
      >
        {[
          { label: 'Quick Answer', href: '#quick-answer' },
          { label: '4 Suites', href: '#categories' },
          { label: `All ${catalog.length} Rates`, href: '#ct-scan-list' },
          { label: 'Matrix', href: '#matrix' },
          { label: 'NCCT vs CECT', href: '#protocols' },
          { label: 'Cost Estimator', href: '#cost' },
          { label: 'Safety Check', href: '#safety' },
          { label: 'Journey', href: '#journey' },
          { label: 'Facility Tour', href: '#facility' },
          { label: 'Governance', href: '#governance' },
          { label: 'Locations', href: '#locations' },
          { label: 'FAQs', href: '#faq' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[#061428] shadow-sm transition hover:border-[#0F4C81] hover:bg-[#F1F6FC] hover:text-[#0F4C81]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* ── BESPOKE PILLAR AEO QUICK ANSWER, INDICATIONS & 3 CLINICAL SECTIONS ── */}
      <section
        id="quick-answer"
        className="scroll-mt-24 space-y-6 rounded-[2rem] border border-[#0F4C81]/20 bg-white/95 p-6 shadow-sm sm:p-8"
      >
        <div className="space-y-2.5">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F4C81]">
            <Sparkles className="h-4 w-4 text-[#8A6118]" />
            <span>Quick Clinical Answer — {page.keyword}</span>
          </p>
          <p className="text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            {page.quickAnswer}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {page.sections.map((sec) => (
              <article
                key={sec.heading}
                className="rounded-2xl border border-slate-200/90 bg-slate-50/75 p-4 sm:p-5"
              >
                <h2 className="font-display text-base font-extrabold text-[#061428] sm:text-lg">
                  {sec.heading}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {sec.body}
                </p>
              </article>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#0F4C81]/20 bg-[#F1F6FC]/70 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-[#0F4C81]">
                <Stethoscope className="h-4 w-4" />
                Who Should Book {page.keyword}?
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
                {page.whoShouldBook.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#B88A44]/35 bg-[#FFFBF2] p-4 sm:p-5">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-[#6B3309]">
                <ClipboardCheck className="h-4 w-4 text-[#8A6118]" />
                Preparation Highlights
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                {page.preparation.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A6118]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: 4 SPLIT-ARCH 3D CATEGORY SUITE CARDS ── */}
      <section id="categories" className="scroll-mt-24 space-y-8">
        <SectionHeading
          eyebrow="Four Flagship CT Imaging Suites"
          title="Explore 128-Slice CT by Anatomical Domain"
          description="Select a clinical domain below to compare protocols, expand its full official tariff ledger, or open the preparation drawer."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CT_CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.id);
            const domainScans = REGION_SCANS_MAP[cat.filterKey] ?? cat.examples;
            const stats = regionRateStats[cat.filterKey];
            const isExpanded = Boolean(expandedCategoryLedgers[cat.id]);
            const previewList = isExpanded ? domainScans : cat.examples;

            return (
              <div
                key={cat.id}
                className={`flex flex-col overflow-hidden rounded-[2rem] border bg-white shadow-sm transition hover:shadow-lg ${cat.archTheme.accentBorder}`}
              >
                <div className={`relative flex items-center justify-between gap-4 p-5 sm:p-6 ${cat.archTheme.archBg}`}>
                  <div className="space-y-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${cat.archTheme.pillClass}`}
                    >
                      <Icon className="h-3 w-3" />
                      {cat.topPill} · {stats?.count ?? domainScans.length} Scans
                    </span>
                    <h3 className="font-display text-xl font-extrabold text-[#061428] sm:text-2xl">
                      {cat.title}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-black text-[#047857] tabular-nums">
                        ₹{cat.offerPrice}
                      </span>
                      <span className="text-xs text-slate-600 line-through tabular-nums">
                        MRP ₹{cat.mrp}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-800">
                        {cat.discountBadge}
                      </span>
                    </div>
                  </div>
                  <Image
                    src={cat.imageUrl}
                    alt={cat.imageAlt}
                    width={128}
                    height={128}
                    sizes="(max-width: 640px) 112px, 128px"
                    quality={75}
                    className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
                  />
                </div>

                <div className="flex flex-1 flex-col space-y-4 p-5 sm:p-6">
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {cat.description}
                  </p>

                  <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-slate-50/70">
                    {previewList.map((name) => {
                      const item = SCAN_ITEM_MAP.get(name);
                      const shortLabel = CATEGORY_EXAMPLE_SHORT_LABELS[name] ?? name;
                      return (
                        <div
                          key={name}
                          className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                        >
                          <span className="truncate font-semibold text-slate-800">{shortLabel}</span>
                          <div className="flex shrink-0 items-center gap-2">
                            {item && (
                              <span className="font-extrabold text-[#047857] tabular-nums">
                                ₹{formatInr(item.price)}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => openBookingWith(item ? `${item.name} (₹${formatInr(item.price)})` : name)}
                              className="rounded-md bg-[#061428] px-2 py-1 text-[10px] font-bold text-white hover:bg-[#0F4C81]"
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveDrawerCategory(cat)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r px-4 py-2.5 text-xs font-bold text-white transition ${cat.archTheme.ctaGradient}`}
                    >
                      <span>Protocol &amp; Prep</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCategoryLedgers((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#061428] hover:border-[#0F4C81]"
                    >
                      {isExpanded ? 'Show Less' : `All ${domainScans.length} Scans`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 3: INTERACTIVE OFFICIAL 89-SCAN TARIFF DIRECTORY ── */}
      <section
        id="ct-scan-list"
        className="scroll-mt-24 space-y-6 rounded-[2rem] border border-[#0F4C81]/20 bg-white p-5 shadow-sm sm:p-8"
      >
        <SectionHeading
          eyebrow={`Official ${catalog.length}-Scan Tariff Directory`}
          title="Search & Compare Fixed CT Scan Rates"
          description="Transparent 28%–31% direct patient discount off MRP across Plain NCCT, Contrast CECT, HRCT, Angiography, 3D & interventional CT protocols."
        />

        {/* Controls */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
              <input
                type="search"
                aria-label="Search CT scans"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scan (e.g. HRCT, KUB, Brain, Calcium, CTPA, Biopsy...)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#0F4C81] focus:bg-white focus:ring-2 focus:ring-[#0F4C81]/15"
              />
            </div>
            <select
              aria-label="Sort CT scans"
              value={scanSort}
              onChange={(e) => setScanSort(e.target.value as 'default' | 'price-asc' | 'price-desc')}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#0F4C81] md:col-span-3"
            >
              <option value="default">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveProtocol('All');
                setSearchQuery('');
              }}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 md:col-span-3"
            >
              Reset Filters ({filteredScans.length}/{catalog.length})
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {CT_DIRECTORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAllScans(true);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  activeCategory === cat
                    ? 'border-[#061428] bg-[#061428] text-[#F5E1B8]'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F4C81]'
                }`}
              >
                {cat} ({categoryCounts[cat] ?? 0})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Plain (NCCT)', 'Contrast (CECT)', 'HRCT', 'Angiography', '3D / Special', 'Add-On'] as const).map(
              (proto) => (
                <button
                  key={proto}
                  type="button"
                  onClick={() => setActiveProtocol(proto)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    activeProtocol === proto
                      ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-[#0F4C81]/50'
                  }`}
                >
                  {proto} ({protocolCounts[proto] ?? 0})
                </button>
              ),
            )}
          </div>
        </div>

        {/* Tariff Cards Grid */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {visibleScans.map((scan) => {
            const tag = getProtocolTag(scan.protocol);
            const isHighlighted = highlightedSet.has(scan.name);
            return (
              <div
                key={scan.name}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition hover:shadow-md ${
                  isHighlighted
                    ? 'border-[#B88A44]/60 bg-[#FFFBF2]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${tag.className}`}>
                      {tag.label}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-slate-600">
                      #{String(SCAN_INDEX_MAP.get(scan.name) ?? scan.srNo).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-extrabold text-[#061428]">
                    {scan.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{scan.detail}</p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div>
                    <p className="font-display text-lg font-black text-[#047857] tabular-nums">
                      ₹{formatInr(scan.price)}
                    </p>
                    <p className="text-[10px] text-slate-600">
                      <span className="line-through">₹{formatInr(scan.mrp)}</span> · Save {scan.discountPct}%
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBookingWith(`${scan.name} (₹${formatInr(scan.price)})`)}
                    className="rounded-xl bg-[#061428] px-3.5 py-2 text-xs font-bold text-[#F5E1B8] transition hover:bg-[#0F4C81]"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {!showAllScans && filteredScans.length > visibleScans.length && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowAllScans(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0F4C81]/30 bg-[#F1F6FC] px-6 py-3 text-sm font-bold text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white"
            >
              <span>Show All {filteredScans.length} Official CT Scans</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* ── SECTION 4: 4-REGION CLINICAL COMPARISON MATRIX ── */}
      <section id="matrix" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="Clinical Readiness Matrix"
          title="Compare CT Protocols Across Four Regions"
          description="Tap any anatomical column to highlight dose governance, fasting, Serum Creatinine requirements, and table duration."
        />
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { id: 'all', label: 'All Regions' },
            { id: 'brain', label: 'Brain & ENT' },
            { id: 'chest', label: 'Chest & HRCT' },
            { id: 'abdomen', label: 'Abdomen & KUB' },
            { id: 'spine', label: 'Spine & Angio' },
          ].map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => setHighlightedMatrixRegion(col.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                highlightedMatrixRegion === col.id
                  ? 'border-[#061428] bg-[#061428] text-[#F5E1B8]'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F4C81]'
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>
        <div className="matrix-scroll overflow-x-auto rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] text-white">
                <th className="p-4 font-bold uppercase tracking-wider text-[#F5E1B8]">Clinical Parameter</th>
                <th className={`p-4 font-bold ${highlightedMatrixRegion === 'brain' ? 'bg-[#B88A44]/40' : ''}`}>Brain &amp; ENT</th>
                <th className={`p-4 font-bold ${highlightedMatrixRegion === 'chest' ? 'bg-[#B88A44]/40' : ''}`}>Chest &amp; HRCT</th>
                <th className={`p-4 font-bold ${highlightedMatrixRegion === 'abdomen' ? 'bg-[#B88A44]/40' : ''}`}>Abdomen &amp; KUB</th>
                <th className={`p-4 font-bold ${highlightedMatrixRegion === 'spine' ? 'bg-[#B88A44]/40' : ''}`}>Spine &amp; Angio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CT_MATRIX_ROWS.map((row, idx) => (
                <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="p-4 font-extrabold text-[#061428]">{row.feature}</td>
                  <td className={`p-4 ${highlightedMatrixRegion === 'brain' ? 'bg-[#FFFBF2] font-bold text-[#061428]' : 'text-slate-700'}`}>{row.brain}</td>
                  <td className={`p-4 ${highlightedMatrixRegion === 'chest' ? 'bg-[#FFFBF2] font-bold text-[#061428]' : 'text-slate-700'}`}>{row.chest}</td>
                  <td className={`p-4 ${highlightedMatrixRegion === 'abdomen' ? 'bg-[#FFFBF2] font-bold text-[#061428]' : 'text-slate-700'}`}>{row.abdomen}</td>
                  <td className={`p-4 ${highlightedMatrixRegion === 'spine' ? 'bg-[#FFFBF2] font-bold text-[#061428]' : 'text-slate-700'}`}>{row.spine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 5: PLAIN NCCT VS CONTRAST CECT ── */}
      <section id="protocols" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="Protocol Clarity"
          title="Plain CT (NCCT) vs Contrast-Enhanced CT (CECT)"
          description="Understand when non-ionic iodinated contrast is prescribed and why plain CT needs no fasting or creatinine blood test."
        />
        <div className="flex justify-center gap-2">
          {(['both', 'plain', 'contrast'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFocusedProtocol(tab)}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold capitalize transition ${
                focusedProtocol === tab
                  ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {tab === 'both' ? 'Compare Side-by-Side' : tab === 'plain' ? 'Plain (NCCT)' : 'Contrast (CECT)'}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {(focusedProtocol === 'both' || focusedProtocol === 'plain') && (
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#0F4C81] p-6 text-white shadow-lg">
              <ProtocolVisualGraphic variant="plain" />
              <div className="relative space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-100">
                  <Waves className="h-3.5 w-3.5" /> Non-Contrast (NCCT / HRCT)
                </span>
                <h3 className="font-display text-2xl font-extrabold">Plain CT Scan — From ₹2,500</h3>
                <ul className="space-y-2 text-sm text-slate-200">
                  <li>• Zero fasting &amp; zero Serum Creatinine blood test required.</li>
                  <li>• Ideal for acute brain bleed, head trauma, sinusitis (PNS), HRCT lungs, kidney stones (KUB) &amp; bone fractures.</li>
                  <li>• Finishes in 2–5 minutes with zero IV injection or recovery wait.</li>
                </ul>
              </div>
            </div>
          )}
          {(focusedProtocol === 'both' || focusedProtocol === 'contrast') && (
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#051F28] via-[#0E7490] to-[#115E59] p-6 text-white shadow-lg">
              <ProtocolVisualGraphic variant="contrast" />
              <div className="relative space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-100">
                  <Activity className="h-3.5 w-3.5" /> Non-Ionic IV / Oral Contrast (CECT)
                </span>
                <h3 className="font-display text-2xl font-extrabold">Contrast CT Scan — From ₹4,250</h3>
                <ul className="space-y-2 text-sm text-cyan-50">
                  <li>• Requires 4–6 hr fasting &amp; recent Serum Creatinine / eGFR check.</li>
                  <li>• Highlights tumours, blood vessels, aneurysms, abscesses, bowel inflammation &amp; PE clots vividly.</li>
                  <li>• Low-osmolar non-ionic dye add-on ₹2,500 under ACR 2024 safety screening.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 6: OBSIDIAN COST ESTIMATOR SHOWCASE ── */}
      <section
        id="cost"
        className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-[#D4AF6A]/40 bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#061428] p-6 text-white shadow-2xl sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Instant Official Rate Estimator
            </p>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Check Any CT Scan Price Before You Visit
            </h2>
            <p className="text-sm text-slate-300">
              Type your prescribed scan from your doctor’s slip to verify fixed patient offer price,
              MRP savings, and whether a Serum Creatinine blood test is required.
            </p>
            <input
              type="text"
              aria-label="Enter prescribed CT scan for cost quote"
              list="ct-scan-suggestions"
              value={costQuoteScan}
              onChange={(e) => setCostQuoteScan(e.target.value)}
              placeholder="e.g. HRCT Chest, CT KUB, Coronary CTA..."
              className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#D4AF6A]"
            />
          </div>
          <div className="lg:col-span-6">
            {costEstimateItem ? (
              <div className="rounded-2xl border border-[#D4AF6A]/45 bg-white/[0.08] p-5 backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                  {costEstimateItem.category} · {costEstimateItem.protocol}
                </p>
                <p className="mt-1 font-display text-xl font-extrabold text-white">
                  {costEstimateItem.name}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-3xl font-black text-[#F5E1B8] tabular-nums">
                    ₹{formatInr(costEstimateItem.price)}
                  </span>
                  <span className="text-sm text-slate-600 line-through">
                    MRP ₹{formatInr(costEstimateItem.mrp)}
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                    Save ₹{formatInr(costEstimateItem.savings)} ({costEstimateItem.discountPct}% OFF)
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-200">{costEstimateItem.detail}</p>
                <p className="mt-2 text-[11px] font-bold text-cyan-200">
                  {isContrastItem(costEstimateItem)
                    ? '⚠ Fasting (4–6 hr) & recent Serum Creatinine/eGFR required.'
                    : '✓ Plain protocol — zero fasting and zero creatinine blood test needed.'}
                </p>
                <button
                  type="button"
                  onClick={() => openBookingWith(`${costEstimateItem.name} (₹${formatInr(costEstimateItem.price)})`)}
                  className="authority-emerald-sheen mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#047857] to-[#059669] px-5 py-3 text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Lock This Rate &amp; Book Slot</span>
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center text-sm text-slate-300">
                Select any of our {catalog.length} official CT scans to preview instant tariff &amp; prep guidance.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: INTERACTIVE PREP CHECKLIST & 5-POINT CT SAFETY SCREENER ── */}
      <section id="safety" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="ACR 2024 Contrast & Radiation Safety"
          title="Interactive CT Prep & Safety Pre-Screener"
          description="Tick any applicable disclosures below — selected flags attach automatically when you request your appointment slot."
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-extrabold text-[#061428]">
              5-Step Visit Readiness Checklist ({checkedPrepSteps.length}/5)
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PREP_CHECKLIST.map((step, i) => {
                const checked = checkedPrepSteps.includes(i);
                return (
                  <li key={step}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-700 hover:border-[#0F4C81]/40">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedPrepSteps((prev) =>
                            prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
                          )
                        }
                        className="mt-0.5 h-4 w-4 accent-[#047857]"
                      />
                      <span className={checked ? 'text-[#047857] line-through' : ''}>{step}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-amber-200 bg-[#FFFBF2] p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#6B3309]">
              <AlertCircle className="h-5 w-5 text-[#8A6118]" />
              5-Point Clinical Safety Pre-Screener
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CT_SAFETY_DISCLOSURE_ITEMS.map((item) => {
                const checked = checkedSafetyIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200/80 bg-white p-3 text-xs leading-relaxed text-slate-700 hover:border-[#B88A44]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedSafetyIds((prev) =>
                            prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id],
                          )
                        }
                        className="mt-0.5 h-4 w-4 accent-[#B88A44]"
                      />
                      <span>
                        <strong className="text-[#061428]">{item.shortLabel}:</strong> {item.text}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            {checkedSafetyIds.length > 0 && (
              <button
                type="button"
                onClick={() => openBookingWith(page.defaultQuickScan)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#061428] px-4 py-3 text-xs font-bold text-[#F5E1B8] hover:bg-[#0F4C81]"
              >
                <span>Share {checkedSafetyIds.length} Safety Flag(s) with CT Desk</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: 4-STAGE CLINICAL JOURNEY ── */}
      <section id="journey" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="Patient Workflow"
          title="Four Calm Stages From Intake to 3D Report"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CT_JOURNEY_STEPS.map((step, idx) => {
            const Icon = getJourneyIcon(idx);
            const active = activeJourneyStep === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveJourneyStep(active ? null : idx)}
                className={`flex flex-col overflow-hidden rounded-[1.75rem] border bg-white text-left shadow-sm transition ${
                  active ? 'border-[#0F4C81] ring-2 ring-[#0F4C81]/20' : 'border-slate-200 hover:shadow-md'
                }`}
              >
                <div className={`bg-gradient-to-r p-4 text-white ${step.headerGradient}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F5E1B8]">
                      {step.stage}
                    </span>
                    <Icon className="h-4 w-4 text-[#D4AF6A]" />
                  </div>
                  <p className="mt-1 font-display text-lg font-extrabold">{step.title}</p>
                  <p className="mt-0.5 text-[11px] text-white/80">
                    <Clock className="mr-1 inline h-3 w-3" />
                    {step.duration}
                  </p>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-4 text-xs text-slate-600">
                  <p className="leading-relaxed">{step.desc}</p>
                  <div className="space-y-1">
                    {step.highlights.map((h) => (
                      <p key={h} className={`rounded-lg border px-2 py-1 text-[11px] font-semibold ${step.chipClass}`}>
                        {h}
                      </p>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 9: 10-STOP 3D COVERFLOW FACILITY WALKTHROUGH ── */}
      <section id="facility" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="10-Stop Clinical Wing Tour"
          title="Inside Our 128-Slice Low-Dose MDCT Suite"
          description="Explore arrival, preparation lounge, open-ring gantry, lead-shielded ALARA console, and 3D radiologist reporting workstations."
        />

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {CT_FACILITY_WALKTHROUGH_STAGES.map((stage, sIdx) => {
            const Icon = getStageIcon(sIdx);
            const active = stage.stopIndices.includes(activeFacilityIndex);
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => {
                  setIsFacilityAutoplay(false);
                  setActiveFacilityIndex(stage.stopIndices[0]);
                }}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? `bg-gradient-to-r text-white shadow-md ${stage.crown}`
                    : `bg-white text-slate-800 ${stage.idleBorder}`
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold opacity-80">{stage.rangeLabel}</span>
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-1 font-display text-sm font-extrabold">{stage.title}</p>
                <p className="text-[11px] opacity-80">{stage.sub}</p>
              </button>
            );
          })}
        </div>

        <div
          className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg"
          onMouseEnter={() => setIsFacilityHovered(true)}
          onMouseLeave={() => setIsFacilityHovered(false)}
          onTouchStart={(e) => {
            const t = e.touches[0];
            facilityTouchStart.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            const start = facilityTouchStart.current;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x;
            if (Math.abs(dx) > 40) {
              setIsFacilityAutoplay(false);
              setActiveFacilityIndex(
                (prev) => (prev + (dx < 0 ? 1 : -1) + trust.facilityGallery.length) % trust.facilityGallery.length,
              );
            }
            facilityTouchStart.current = null;
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[16/10] bg-slate-950 lg:col-span-7">
              <Image
                src={activeFacility.image}
                alt={activeFacility.alt}
                width={900}
                height={520}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 58vw, 680px"
                quality={75}
                className={`h-full w-full object-cover ${activeFacility.objectPosition}`}
              />
              <button
                type="button"
                onClick={() => setSelectedFacility(activeFacility)}
                aria-label="Zoom facility photograph"
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#061428]/75 px-3 py-1.5 text-xs font-bold text-white backdrop-blur hover:bg-[#061428]"
              >
                <Maximize2 className="h-3.5 w-3.5" /> Zoom
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFacilityAutoplay(false);
                  setActiveFacilityIndex(
                    (prev) => (prev - 1 + trust.facilityGallery.length) % trust.facilityGallery.length,
                  );
                }}
                aria-label="Previous stop"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#061428] shadow-md hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFacilityAutoplay(false);
                  setActiveFacilityIndex((prev) => (prev + 1) % trust.facilityGallery.length);
                }}
                aria-label="Next stop"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#061428] shadow-md hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col justify-between p-6 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full border px-3 py-1 text-[11px] font-bold ${activeFacility.badgeClass}`}>
                    {activeFacility.badge}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-600">
                    {activeFacilityIndex + 1} / {trust.facilityGallery.length}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#061428]">
                  {activeFacility.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{activeFacility.subtitle}</p>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {trust.facilityGallery.map((stop, idx) => (
                    <button
                      key={stop.title}
                      type="button"
                      onClick={() => {
                        setIsFacilityAutoplay(false);
                        setActiveFacilityIndex(idx);
                      }}
                      aria-label={`View stop ${idx + 1}: ${stop.title}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeFacilityIndex ? 'w-7 bg-[#0F4C81]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setIsFacilityAutoplay((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  {isFacilityAutoplay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {isFacilityAutoplay ? 'Pause Tour' : 'Autoplay Tour'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: ACCREDITATIONS, LEADERSHIP, AWARDS & REFERENCES ── */}
      <section id="governance" className="scroll-mt-24 space-y-10">
        <SectionHeading
          eyebrow="E-E-A-T Clinical Governance"
          title="Accreditations, Radiologists, Honors & References"
          description="Every CT scan is governed by ISO/NABL quality frameworks and interpreted by MMC-registered MD & FRCR radiologists."
        />

        {/* Certificates */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {trust.certificates.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className="group flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-[#0F4C81]/50 hover:shadow-md"
            >
              <Image src={cert.logo} alt={cert.name} width={96} height={48} sizes="80px" quality={75} className="h-12 w-auto object-contain" />
              <h3 className="mt-3 font-display text-base font-extrabold text-[#061428] group-hover:text-[#0F4C81]">
                {cert.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{cert.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0F4C81]">
                View Certificate <Maximize2 className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>

        {/* Clinical Leadership */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {trust.leaders.map((leader) => (
            <div
              key={leader.name}
              className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6"
            >
              <Image
                src={leader.image}
                alt={leader.name}
                width={112}
                height={112}
                sizes="112px"
                quality={75}
                className="h-28 w-28 shrink-0 rounded-2xl border border-[#D4AF6A]/40 object-cover object-top"
              />
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8A6118]">
                  {leader.registration}
                </p>
                <h3 className="font-display text-xl font-extrabold text-[#061428]">{leader.name}</h3>
                <p className="text-xs font-bold text-[#0F4C81]">{leader.degrees}</p>
                <p className="text-xs leading-relaxed text-slate-600">{leader.bio}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {leader.focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-[#F1F6FC] px-2.5 py-0.5 text-[10px] font-bold text-[#0F4C81]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Awards Carousel */}
        <div
          className="overflow-hidden rounded-[2rem] border border-[#D4AF6A]/35 bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#0F4C81] p-6 text-white shadow-xl"
          onMouseEnter={() => setIsAwardHovered(true)}
          onMouseLeave={() => setIsAwardHovered(false)}
          onTouchStart={(e) => {
            awardTouchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            const start = awardTouchStart.current;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x;
            if (Math.abs(dx) > 40) {
              setIsAwardAutoplay(false);
              setActiveAwardIndex((prev) => (prev + (dx < 0 ? 1 : -1) + trust.awards.length) % trust.awards.length);
            }
            awardTouchStart.current = null;
          }}
        >
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => setSelectedAward(activeAward)}
                className="block w-full overflow-hidden rounded-2xl border border-white/20 bg-white/5 p-3"
              >
                <Image
                  src={activeAward.image}
                  alt={activeAward.title}
                  width={260}
                  height={208}
                  sizes="(max-width: 640px) 220px, 260px"
                  quality={75}
                  className="mx-auto h-52 w-auto rounded-lg object-contain"
                />
              </button>
            </div>
            <div className="space-y-3 md:col-span-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4AF6A]">
                <Award className="h-4 w-4" />
                {activeAward.category} · {activeAward.year} ({activeAwardIndex + 1}/{trust.awards.length})
              </p>
              <h3 className="font-display text-2xl font-extrabold">{activeAward.title}</h3>
              <p className="text-xs font-semibold text-cyan-200">{activeAward.organization}</p>
              <p className="text-sm leading-relaxed text-slate-200">{activeAward.description}</p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAwardAutoplay(false);
                    setActiveAwardIndex((prev) => (prev - 1 + trust.awards.length) % trust.awards.length);
                  }}
                  aria-label="Previous award"
                  className="rounded-full border border-white/25 bg-white/10 p-2 hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {trust.awards.map((a, idx) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        setIsAwardAutoplay(false);
                        setActiveAwardIndex(idx);
                      }}
                      aria-label={`View award ${a.title}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeAwardIndex ? 'w-6 bg-[#D4AF6A]' : 'w-2 bg-white/30'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsAwardAutoplay(false);
                    setActiveAwardIndex((prev) => (prev + 1) % trust.awards.length);
                  }}
                  aria-label="Next award"
                  className="rounded-full border border-white/25 bg-white/10 p-2 hover:bg-white/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAwardAutoplay((p) => !p)}
                  className="ml-2 inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-[11px] font-bold"
                >
                  {isAwardAutoplay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {isAwardAutoplay ? 'Pause' : 'Play'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Authoritative Medical References */}
        <div id="references" className="scroll-mt-24 space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-extrabold text-[#061428]">
              Authoritative CT Scan Medical References ({trust.references.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveReferenceSource(null)}
                className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
                  activeReferenceSource === null ? 'border-[#061428] bg-[#061428] text-white' : 'border-slate-200 text-slate-600'
                }`}
              >
                All Sources
              </button>
              {trust.referenceSources.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setActiveReferenceSource(activeReferenceSource === src.id ? null : src.id)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
                    activeReferenceSource === src.id
                      ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {src.name}
                </button>
              ))}
            </div>
          </div>
          <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {trust.references.map((ref, idx) => {
              const activeSrc = activeReferenceSource
                ? trust.referenceSources.find((s) => s.id === activeReferenceSource)
                : null;
              if (activeSrc && !activeSrc.citationIndices.includes(idx)) return null;
              return (
                <li key={ref.url} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
                  <p className="leading-relaxed text-slate-700">
                    <span className="mr-1.5 font-mono font-bold text-[#0F4C81]">[{idx + 1}]</span>
                    {ref.citation}
                  </p>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 font-bold text-[#0F4C81] hover:underline"
                  >
                    {ref.label} <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── SECTION 11: LOCATION COVERAGE EXPLORER ── */}
      <section id="locations" className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-gradient-to-br from-[#061428] via-[#0B2648] to-[#0F4C81] p-6 text-white lg:col-span-5 sm:p-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Regional CT Coverage
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              128-Slice CT Network Across Mumbai, Navi Mumbai, Thane &amp; Pune
            </h2>
            <p className="mt-2 text-sm text-slate-200">
              Flagship HQ in Sector 15, Kharghar plus verified regional imaging centers matched by
              exact PIN code.
            </p>
            <input
              type="search"
              aria-label="Filter CT scan locations"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Filter area (Kharghar, Vashi, Thane, Pune...)"
              className="mt-4 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-300 outline-none focus:border-[#D4AF6A]"
            />
            <div className="mt-3 flex gap-1.5">
              {(['all', 'navi', 'mumbai'] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setActiveLocationZone(z)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    activeLocationZone === z ? 'bg-[#D4AF6A] text-[#061428]' : 'bg-white/10 text-white'
                  }`}
                >
                  {z === 'all' ? 'All' : z === 'navi' ? 'Navi Mumbai' : 'Thane / Mumbai / Pune'}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-5 p-6 lg:col-span-7 sm:p-8">
            {(activeLocationZone === 'all' || activeLocationZone === 'navi') && (
              <div>
                <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F4C81]">
                  <MapPin className="h-3.5 w-3.5" /> Navi Mumbai &amp; Panvel Corridor
                </h3>
                <div className="flex flex-wrap gap-2">
                  {filteredNaviAreas.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => openBookingWith(page.defaultQuickScan, area)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0F4C81] hover:bg-[#F1F6FC] hover:text-[#0F4C81]"
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {(activeLocationZone === 'all' || activeLocationZone === 'mumbai') && (
              <div>
                <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0E7490]">
                  <MapPin className="h-3.5 w-3.5" /> Thane, Mumbai &amp; Pune Hubs
                </h3>
                <div className="flex flex-wrap gap-2">
                  {filteredMumbaiAreas.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => openBookingWith(page.defaultQuickScan, area)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0E7490] hover:bg-[#EFF8FA] hover:text-[#0E7490]"
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: SEARCHABLE FAQ KNOWLEDGE BASE ── */}
      <section id="faq" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="Patient Knowledge Base"
          title={`Frequently Asked Questions — ${page.keyword}`}
        />
        <div className="mx-auto max-w-4xl space-y-4">
          <div className="flex flex-wrap gap-2">
            <input
              type="search"
              aria-label="Search CT scan FAQs"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Search FAQs (cost, fasting, creatinine, pacemaker...)"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0F4C81]"
            />
            <button
              type="button"
              onClick={() => setExpandAllFaqs((p) => !p)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#061428] hover:bg-slate-50"
            >
              {expandAllFaqs ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
          {!faqQuery && (
            <div className="flex flex-wrap gap-1.5">
              {CT_FAQ_QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.label}
                  type="button"
                  title={CT_FAQ_TOPIC_LABELS[topic.idx]}
                  onClick={() => setFaqQuery(topic.label === 'Cost & Rates' ? 'cost' : topic.label.toLowerCase())}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-600 hover:border-[#0F4C81] hover:text-[#0F4C81]"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          )}
          <div className="space-y-2.5">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = expandAllFaqs || Boolean(faqQuery.trim()) || openFaq === idx;
              return (
                <div key={faq.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left font-display text-sm font-extrabold text-[#061428] sm:p-5 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0F4C81] transition ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-4 pb-4 pt-3 text-xs leading-relaxed text-slate-600 sm:px-5 sm:pb-5 sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modals */}
      <CtBookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        form={form}
        setForm={setForm}
        formError={formError}
        submitting={submitting}
        submitted={submitted}
        copied={copied}
        onCopy={handleCopyEnquiry}
        onResetSubmitted={() => setSubmitted(null)}
        onSubmit={handleBookingSubmit}
        lookupOfficialScanItem={lookupOfficialScanItem}
        isContrastItem={isContrastItem}
        minBookingDate={minBookingDate}
        tomorrowBookingDate={tomorrowBookingDate}
      />

      <CtDetailModals
        activeDrawerCategory={activeDrawerCategory}
        setActiveDrawerCategory={setActiveDrawerCategory}
        regionRateStats={regionRateStats}
        onJumpToCategory={jumpToCategory}
        onEnquireScan={(scan) => {
          setActiveDrawerCategory(null);
          openBookingWith(scan);
        }}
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

      {/* Floating Back-to-Top */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#061428] text-[#F5E1B8] shadow-xl transition hover:bg-[#0F4C81]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
