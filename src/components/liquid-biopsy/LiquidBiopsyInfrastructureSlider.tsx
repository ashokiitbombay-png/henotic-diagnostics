'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  LIQUID_BIOPSY_SPECTRUM_CSS,
  type LiquidBiopsyInfraPhase,
  type LiquidBiopsyInfrastructureItem,
} from '@/config/liquid-biopsy';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface LiquidBiopsyInfrastructureSliderProps {
  phases: LiquidBiopsyInfraPhase[];
  items: LiquidBiopsyInfrastructureItem[];
}

/**
 * Full-Width Glassmorphism 22-Slide Liquid Biopsy Laboratory Infrastructure Carousel
 * with 5-Phase workflow filter tabs (clean photo framing without text overlays over images).
 */
export default function LiquidBiopsyInfrastructureSlider({
  phases,
  items,
}: LiquidBiopsyInfrastructureSliderProps) {
  const perView = useCardsPerView();
  const [activePhase, setActivePhase] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const visibleItems =
    activePhase === 'all' ? items : items.filter((item) => item.phaseId === activePhase);
  const maxIndex = Math.max(0, visibleItems.length - perView);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useAutoplay(isAutoPlaying, 4200, next);

  const handlePhaseChange = (phaseId: string) => {
    setActivePhase(phaseId);
    setCurrentIndex(0);
  };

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
      id="liquid-biopsy-infrastructure"
      aria-labelledby="liquid-biopsy-infra-heading"
      className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-white/85 backdrop-blur-2xl border border-white/90 ring-1 ring-purple-200/60 shadow-[0_28px_70px_-18px_rgba(88,28,135,0.18)] p-4 sm:p-7 lg:p-9 space-y-6"
    >
      <div
        className="absolute top-0 inset-x-0 h-1.5 pointer-events-none"
        style={{ background: LIQUID_BIOPSY_SPECTRUM_CSS }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-purple-900 bg-purple-50/90 px-3.5 py-1.5 rounded-full border border-purple-200/80 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>22-Stage CAP / NABL Molecular Cleanroom Workflow</span>
          </span>
          <h2 id="liquid-biopsy-infra-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-2.5 tracking-tight">
            Inside Our Liquid Biopsy NGS &amp; cfDNA Molecular Lab
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Browse all 5 cleanroom phases from Streck blood draw and dual-spin plasma prep to robotic UMI capture, NGS sequencing, and MD curation.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((p) => !p)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/95 border border-slate-200/90 text-xs font-extrabold hover:bg-white transition flex items-center gap-1.5 shadow-sm text-slate-800"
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
            className="min-h-[42px] min-w-[42px] p-2 rounded-xl bg-white/95 border border-slate-200/90 hover:bg-white text-slate-800 transition active:scale-95 shadow-sm flex items-center justify-center"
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
            className="min-h-[42px] min-w-[42px] p-2 rounded-xl bg-white/95 border border-slate-200/90 hover:bg-white text-slate-800 transition active:scale-95 shadow-sm flex items-center justify-center"
            aria-label="Next lab photo"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Phase Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter laboratory phases"
        className="relative z-10 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1"
      >
        {phases.map((phase) => {
          const isSelected = activePhase === phase.id;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handlePhaseChange(phase.id)}
              className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition whitespace-nowrap ${
                isSelected
                  ? 'bg-slate-950 text-white border-slate-950 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300 hover:text-purple-900'
              }`}
            >
              <span className="sm:hidden">{phase.shortLabel}</span>
              <span className="hidden sm:inline">{phase.label}</span>
            </button>
          );
        })}
      </div>

      <div
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 overflow-hidden py-2"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translate3d(-${(clampedIndex * 100) / perView}%, 0, 0)` }}
        >
          {visibleItems.map((item) => (
            <div
              key={item.step}
              className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2"
            >
              <figure className="group rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="relative h-56 sm:h-60 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    width={640}
                    height={400}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-4 flex-1 flex flex-col justify-between gap-2 bg-white">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-700">
                        {item.phaseLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[10px] font-black">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-sm font-black text-slate-950 leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.subtitle}</p>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
