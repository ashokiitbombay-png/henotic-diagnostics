'use client';

import { useCallback, useRef, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ALLERGY_SPECTRUM_CSS, type AllergyInfrastructureItem } from '@/config/allergy-test';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface AllergyInfrastructureSliderProps {
  items: AllergyInfrastructureItem[];
}

/**
 * Full-Width Glassmorphism & Deep-Shadow Allergy Laboratory Infrastructure Carousel.
 * Mirrors the full-bleed photo header, frosted overlay badges, emerald status pill,
 * and layered depth shadows of the Allergy Testing Hub card.
 */
export default function AllergyInfrastructureSlider({ items }: AllergyInfrastructureSliderProps) {
  const perView = useCardsPerView();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const maxIndex = Math.max(0, items.length - perView);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useAutoplay(isAutoPlaying, 4200, next);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsAutoPlaying(false);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-labelledby="allergy-infra-heading"
      className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 backdrop-blur-2xl border border-white/90 ring-1 ring-purple-200/60 shadow-[0_28px_70px_-18px_rgba(88,28,135,0.18)] p-3.5 sm:p-7 lg:p-9"
    >
      {/* Spectrum top hairline + ambient glass glow */}
      <div
        className="absolute top-0 inset-x-0 h-1.5 pointer-events-none"
        style={{ background: ALLERGY_SPECTRUM_CSS }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-purple-300/25 via-fuchsia-200/20 to-pink-200/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gradient-to-tr from-emerald-200/25 via-purple-200/20 to-indigo-200/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-purple-900 bg-purple-50/90 px-3.5 py-1.5 rounded-full border border-purple-200/80 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>ISO 15189 &amp; NABL-Aligned Lab</span>
          </span>
          <h2 id="allergy-infra-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-2.5 tracking-tight">
            Automated Allergy Lab &amp; Phlebotomy Infrastructure
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Calibrated Specific IgE analyzers, barcoded cold-chain vials, sanitized reception lounge &amp; gentle pediatric phlebotomy.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((p) => !p)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 text-xs font-extrabold hover:bg-white transition flex items-center gap-1.5 shadow-sm text-slate-800"
          >
            {isAutoPlaying ? (
              <Pause className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            )}
            <span>{isAutoPlaying ? 'Auto' : 'Paused'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsAutoPlaying(false);
              prev();
            }}
            className="min-h-[42px] min-w-[42px] p-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:bg-white text-slate-800 transition active:scale-95 shadow-sm flex items-center justify-center"
            aria-label="Previous lab photo"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsAutoPlaying(false);
              next();
            }}
            className="min-h-[42px] min-w-[42px] p-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:bg-white text-slate-800 transition active:scale-95 shadow-sm flex items-center justify-center"
            aria-label="Next lab photo"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 overflow-hidden py-3 -my-1"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${clampedIndex * (100 / perView)}%)` }}
        >
          {items.map((item, idx) => (
            <div key={idx} style={{ width: `${100 / perView}%` }} className="shrink-0 px-1 sm:px-2.5">
              <figure
                className={`group relative rounded-[1.85rem] overflow-hidden bg-white/90 backdrop-blur-xl border border-white/90 ring-1 ${
                  item.featured ? 'ring-emerald-300/90' : 'ring-purple-200/75'
                } shadow-[0_22px_55px_-14px_rgba(88,28,135,0.22),0_10px_24px_-10px_rgba(15,23,42,0.14)] hover:shadow-[0_28px_68px_-14px_rgba(88,28,135,0.30)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full`}
              >
                {/* Full-Bleed Facility Banner Header (Zero arch clipping / zero pill overlap) */}
                <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-slate-950 shrink-0">
                  <img
                    src={item.image}
                    alt={`${item.title} - Henotic Diagnostics`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-slate-950/20"
                    aria-hidden="true"
                  />

                  {/* Top Frosted Glass Pill Bar (Flex justify-between avoids collisions on 360px viewports) */}
                  <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/25 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                      <Sparkles className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
                      <span>{item.topPillLabel}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md shrink-0">
                      {item.metricValue}
                    </span>
                  </div>

                  {/* Bottom Overlaid Hero Status Pill + Title + Subtitle */}
                  <div className="absolute bottom-4 inset-x-4 z-20 text-white space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/95 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md">
                      <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>
                        {item.statusBadge} • {item.tag}
                      </span>
                    </span>
                    <h3 className="text-lg sm:text-xl font-black leading-tight text-white drop-shadow-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-200 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Frosted Glass Card Body + Crisp Readable Highlights */}
                <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 bg-gradient-to-b from-white/95 via-white/90 to-purple-50/40 backdrop-blur-xl">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.slice(0, 2).map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className={`text-[10px] uppercase font-extrabold tracking-wide px-2.5 py-0.5 rounded-full border ${item.archTheme.badgeBg}`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-black shadow-xs shrink-0">
                        <Activity className="w-3 h-3 text-emerald-400 shrink-0" aria-hidden="true" />
                        <span>
                          {item.statNumber} {item.statUnit}
                        </span>
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {item.highlights.map((h, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-slate-200/70 shadow-2xs text-xs text-slate-700 leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong className="text-slate-950">{h.param}:</strong> {h.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Frosted Glass Footer Strip with Brand Gradient Pill */}
                  <div className="pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="text-slate-700">{item.footerLeft}</span>
                    <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-600 text-white px-3 py-1 rounded-full text-[11px] font-black shadow-sm">
                      {item.footerRight}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="relative z-10 flex justify-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrentIndex(idx);
              }}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                clampedIndex === idx ? 'w-7 bg-gradient-to-r from-purple-700 to-pink-600 shadow-xs' : 'w-2.5 bg-slate-300/90 hover:bg-purple-300'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
