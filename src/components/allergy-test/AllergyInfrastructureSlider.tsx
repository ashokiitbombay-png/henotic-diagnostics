'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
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
                aria-label={item.title}
                className={`group relative rounded-[1.85rem] overflow-hidden bg-white/75 backdrop-blur-2xl border border-white/95 ring-1 ${
                  item.featured ? 'ring-emerald-300/90' : 'ring-purple-200/75'
                } shadow-[0_24px_60px_-14px_rgba(88,28,135,0.22),0_12px_28px_-10px_rgba(15,23,42,0.16)] hover:shadow-[0_30px_72px_-14px_rgba(88,28,135,0.32)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full`}
              >
                {/* Crystal-Clear Unobstructed Photo Frame with Subtle Frosted Glass Bezel (Zero overlaid text) */}
                <div className="p-2.5 sm:p-3 pb-0 shrink-0">
                  <div className="relative h-64 sm:h-72 w-full rounded-[1.35rem] overflow-hidden bg-slate-100 ring-1 ring-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_10px_24px_-8px_rgba(15,23,42,0.18)]">
                    <Image
                      src={item.image}
                      alt={`${item.title} - Henotic Diagnostics`}
                      width={640}
                      height={400}
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                      quality={75}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[1.35rem] ring-1 ring-inset ring-white/40 bg-gradient-to-br from-white/15 via-transparent to-transparent"
                      aria-hidden="true"
                    />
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
