'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, HeartHandshake, Pause, Play } from 'lucide-react';
import type { WesPartnerLogo } from '@/config/wes-test';

const PARTNER_CATEGORY_META: Record<
  WesPartnerLogo['category'],
  { badge: string; pillClass: string }
> = {
  clinical: {
    badge: 'Hospitals & Labs',
    pillClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
  },
  genomics: {
    badge: 'Genomics & MedTech',
    pillClass: 'bg-indigo-50 text-indigo-800 border-indigo-200/80',
  },
  research: {
    badge: 'Govt & Research',
    pillClass: 'bg-sky-50 text-sky-800 border-sky-200/80',
  },
  innovation: {
    badge: 'Incubators & Grants',
    pillClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
  },
};

const CARD_STEP_PX = 248;

function MovingLogoCarousel({
  items,
  isPlaying,
  resetKey,
  ariaLabel,
  footerText,
}: {
  items: WesPartnerLogo[];
  isPlaying: boolean;
  resetKey: string;
  ariaLabel: string;
  footerText: string;
}) {
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const trackScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollFloatRef = useRef(0);
  const activeDotRef = useRef(0);

  const marqueeItems = items.length > 1 ? [...items, ...items] : items;

  const syncDot = useCallback((scrollLeft: number) => {
    if (items.length <= 1) return;
    const nextDot = ((Math.round(scrollLeft / CARD_STEP_PX) % items.length) + items.length) % items.length;
    if (nextDot !== activeDotRef.current) {
      activeDotRef.current = nextDot;
      setActiveDot(nextDot);
    }
  }, [items.length]);

  useEffect(() => {
    const el = trackScrollRef.current;
    scrollFloatRef.current = 0;
    activeDotRef.current = 0;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset scroll dot when resetKey changes
    setActiveDot(0);
    if (el) el.scrollLeft = 0;
  }, [resetKey]);

  useEffect(() => {
    if (!isPlaying || isHoverPaused || items.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const el = trackScrollRef.current;
      const dt = Math.min(48, now - lastTs);
      lastTs = now;

      if (el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          scrollFloatRef.current += dt * 0.042;
          if (scrollFloatRef.current >= halfWidth) {
            scrollFloatRef.current -= halfWidth;
          }
          el.scrollLeft = scrollFloatRef.current;
          syncDot(scrollFloatRef.current);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isHoverPaused, items.length, syncDot]);

  const handleStepScroll = (direction: number) => {
    const el = trackScrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    let next = el.scrollLeft + direction * CARD_STEP_PX;

    if (halfWidth > 0) {
      if (next < 0) next += halfWidth;
      else if (next >= halfWidth) next -= halfWidth;
    }

    scrollFloatRef.current = next;
    syncDot(next);
    el.scrollTo({ left: next, behavior: 'smooth' });
  };

  const handleJumpToDot = (index: number) => {
    const el = trackScrollRef.current;
    if (!el) return;
    const target = index * CARD_STEP_PX;
    scrollFloatRef.current = target;
    activeDotRef.current = index;
    setActiveDot(index);
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  return (
    <div className="space-y-4">
      <div
        className="relative group/carousel"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => {
          const el = trackScrollRef.current;
          if (el) scrollFloatRef.current = el.scrollLeft;
          setIsHoverPaused(false);
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white via-white/80 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white via-white/80 to-transparent z-10"
        />

        <button
          type="button"
          onClick={() => handleStepScroll(-1)}
          aria-label={`Scroll ${ariaLabel} left`}
          className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-slate-900 text-slate-500 hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => handleStepScroll(1)}
          aria-label={`Scroll ${ariaLabel} right`}
          className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-slate-900 text-slate-500 hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition active:scale-95"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        <div
          ref={trackScrollRef}
          onScroll={(e) => {
            if (!isPlaying || isHoverPaused) {
              scrollFloatRef.current = e.currentTarget.scrollLeft;
              syncDot(e.currentTarget.scrollLeft);
            }
          }}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-2 px-8 sm:px-12"
        >
          {marqueeItems.map((item, idx) => {
            const meta = PARTNER_CATEGORY_META[item.category] || PARTNER_CATEGORY_META.clinical;
            return (
              <figure
                key={`${item.id}-${idx}`}
                className="group w-[195px] sm:w-[228px] shrink-0 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-200 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_30px_-10px_rgba(15,23,42,0.12)] hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col items-center justify-between text-center"
              >
                <div className="w-full h-20 sm:h-24 flex items-center justify-center px-2">
                  <Image
                    src={item.logo}
                    alt={`${item.name} - ${item.role}`}
                    width={200}
                    height={90}
                    sizes="200px"
                    quality={75}
                    className="max-h-14 sm:max-h-16 max-w-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <figcaption className="w-full pt-3 mt-2 border-t border-slate-100 space-y-1">
                  <h3 className="text-xs sm:text-[13px] font-black text-slate-900 leading-snug truncate">
                    {item.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 truncate">{item.role}</p>
                  <span
                    className={`inline-block mt-1 px-2 py-0.5 rounded-full border text-[9px] font-extrabold uppercase tracking-wider ${meta.pillClass}`}
                  >
                    {meta.badge}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Interactive Pagination Dots Below */}
      {items.length > 1 && (
        <div
          role="group"
          className="flex flex-wrap items-center justify-center gap-1.5"
          aria-label={`${ariaLabel} pagination`}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJumpToDot(idx)}
                aria-label={`Jump to ${item.name}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-slate-900'
                    : 'w-2 bg-slate-300 hover:bg-indigo-400'
                }`}
              />
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-500">
        <span>Hover any card to pause • Use arrows, dots or swipe to browse {items.length} verified entries</span>
        <span className="font-bold text-slate-700">{footerText}</span>
      </div>
    </div>
  );
}

const OUR_PARTNER_IDS = new Set([
  'apollo-hospitals',
  'medicover-hospital',
  'white-lotus-hospital',
  'metropolis',
  'thyrocare',
  'haystack-analytics',
  'ge-electronics',
  'identifi',
]);

const RECOGNITION_ORDER = [
  'intel',
  'cawach',
  'dst',
  'nidhiprayas',
  'iit-sine',
  'birac',
  'nasscom',
  'icmr',
  'dbt',
  'csir-igib',
  'csir-ccmb',
  'msat',
  'msis',
];

/**
 * Two Segregated Moving Carousels matching the Liquid Biopsy NGS reference & user attachments:
 *   (1) Our Partners (Genomics, Clinical & Hospital Network)
 *   (2) Scientific & Institutional Recognition
 */
export default function WesPartnersCarousel({ partners }: { partners: WesPartnerLogo[] }) {
  const [activePartnerCategory, setActivePartnerCategory] = useState('all');
  const [isPartnerAutoPlaying, setIsPartnerAutoPlaying] = useState(true);
  const [activeRecognitionCategory, setActiveRecognitionCategory] = useState('all');
  const [isRecognitionAutoPlaying, setIsRecognitionAutoPlaying] = useState(true);

  const ourPartnersList = partners.filter((p) => OUR_PARTNER_IDS.has(p.id));
  const recognitionsList = partners
    .filter((p) => !OUR_PARTNER_IDS.has(p.id))
    .sort((a, b) => RECOGNITION_ORDER.indexOf(a.id) - RECOGNITION_ORDER.indexOf(b.id));

  const visiblePartners =
    activePartnerCategory === 'all'
      ? ourPartnersList
      : ourPartnersList.filter((p) => p.category === activePartnerCategory);

  const visibleRecognitions =
    activeRecognitionCategory === 'all'
      ? recognitionsList
      : recognitionsList.filter((p) => p.category === activeRecognitionCategory);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* CARD 1: OUR PARTNERS (Genomics, Clinical & Hospital Ecosystem) */}
      <section
        id="wes-partners"
        aria-labelledby="wes-partners-heading"
        className="scroll-mt-20 relative overflow-hidden bg-white rounded-[1.75rem] sm:rounded-[2.25rem] border border-slate-200/90 p-5 sm:p-10 lg:p-12 shadow-[0_20px_55px_-16px_rgba(15,23,42,0.08)] space-y-7"
      >
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 px-3.5 py-1 rounded-full">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>Hospital &amp; Diagnostic Clinical Network</span>
          </span>
          <h2 id="wes-partners-heading" className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Our Partners
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Genomics, Clinical &amp; Scientific Ecosystem — collaborating with leading hospitals, diagnostic networks, and bioinformatics innovators across India.
          </p>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-3 rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_16px_36px_-12px_rgba(15,23,42,0.22)]">
          <div className="bg-[#2b7a36] text-white py-5 sm:py-7 px-2 sm:px-6 flex flex-col items-center justify-center text-center">
            <span className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-none">100+</span>
            <span className="mt-1.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-white/95">CITIES</span>
            <span className="hidden sm:block text-[10px] font-medium text-white/80 mt-1">Cold-Chain EDTA Pickup</span>
          </div>
          <div className="bg-[#3d4fae] text-white py-5 sm:py-7 px-2 sm:px-6 flex flex-col items-center justify-center text-center">
            <span className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-none">100+</span>
            <span className="mt-1.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-white/95">HOSPITALS</span>
            <span className="hidden sm:block text-[10px] font-medium text-white/80 mt-1">Clinical Network</span>
          </div>
          <div className="bg-[#4b515e] text-white py-5 sm:py-7 px-2 sm:px-6 flex flex-col items-center justify-center text-center">
            <span className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-none">500+</span>
            <span className="mt-1.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-white/95">DOCTORS</span>
            <span className="hidden sm:block text-[10px] font-medium text-white/80 mt-1">Genetics &amp; Specialists</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-center gap-3">
          <div role="tablist" aria-label="Filter clinical partners" className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-1">
            {[
              { id: 'all', label: 'All Partners', count: ourPartnersList.length },
              { id: 'clinical', label: 'Hospitals & Labs', count: ourPartnersList.filter((p) => p.category === 'clinical').length },
              { id: 'genomics', label: 'Genomics & MedTech', count: ourPartnersList.filter((p) => p.category === 'genomics').length },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activePartnerCategory === tab.id}
                onClick={() => setActivePartnerCategory(tab.id)}
                className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition inline-flex items-center gap-1.5 ${
                  activePartnerCategory === tab.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-black/10">{tab.count}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPartnerAutoPlaying((prev) => !prev)}
            className="self-center min-h-[40px] px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-extrabold text-slate-700 inline-flex items-center gap-1.5"
          >
            {isPartnerAutoPlaying ? <Pause className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />}
            <span>{isPartnerAutoPlaying ? 'Moving Live' : 'Paused'}</span>
          </button>
        </div>

        <MovingLogoCarousel
          items={visiblePartners}
          isPlaying={isPartnerAutoPlaying}
          resetKey={activePartnerCategory}
          ariaLabel="our partners"
          footerText="Hospital Networks • Diagnostic Labs • Bioinformatics Partners"
        />
      </section>

      {/* CARD 2: SCIENTIFIC & INSTITUTIONAL RECOGNITION */}
      <section
        id="wes-recognitions"
        aria-labelledby="wes-recognitions-heading"
        className="scroll-mt-20 relative overflow-hidden bg-white rounded-[1.75rem] sm:rounded-[2.25rem] border border-slate-200/90 p-5 sm:p-10 lg:p-12 shadow-[0_20px_55px_-16px_rgba(15,23,42,0.08)] space-y-7"
      >
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 px-3.5 py-1 rounded-full">
            <Award className="w-3.5 h-3.5 text-indigo-600 shrink-0" aria-hidden="true" />
            <span>National Scientific, Research &amp; Incubator Recognition</span>
          </span>
          <h2 id="wes-recognitions-heading" className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Scientific &amp; Institutional Recognition
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Supported across genomic bioinformatics ecosystems by national scientific councils, biotech programs, IIT incubators, and technology leaders.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-center gap-3">
          <div role="tablist" aria-label="Filter scientific recognitions" className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-1">
            {[
              { id: 'all', label: 'All Recognitions', count: recognitionsList.length },
              { id: 'research', label: 'Govt & Research', count: recognitionsList.filter((p) => p.category === 'research').length },
              { id: 'innovation', label: 'Incubators & Grants', count: recognitionsList.filter((p) => p.category === 'innovation').length },
              { id: 'genomics', label: 'Tech Ecosystem', count: recognitionsList.filter((p) => p.category === 'genomics').length },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeRecognitionCategory === tab.id}
                onClick={() => setActiveRecognitionCategory(tab.id)}
                className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition inline-flex items-center gap-1.5 ${
                  activeRecognitionCategory === tab.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-black/10">{tab.count}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsRecognitionAutoPlaying((prev) => !prev)}
            className="self-center min-h-[40px] px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-extrabold text-slate-700 inline-flex items-center gap-1.5"
          >
            {isRecognitionAutoPlaying ? <Pause className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />}
            <span>{isRecognitionAutoPlaying ? 'Moving Live' : 'Paused'}</span>
          </button>
        </div>

        <MovingLogoCarousel
          items={visibleRecognitions}
          isPlaying={isRecognitionAutoPlaying}
          resetKey={activeRecognitionCategory}
          ariaLabel="scientific recognition"
          footerText="ICMR • DST • DBT • CSIR • BIRAC • IIT SINE • CAWACH • Intel"
        />
      </section>
    </div>
  );
}
