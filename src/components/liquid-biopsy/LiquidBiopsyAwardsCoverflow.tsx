'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { LiquidBiopsyAwardItem } from '@/config/liquid-biopsy';
import { LIQUID_BIOPSY_SPECTRUM_CSS } from '@/config/liquid-biopsy';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface LiquidBiopsyAwardsCoverflowProps {
  awards: LiquidBiopsyAwardItem[];
  onSelectAward: (award: LiquidBiopsyAwardItem) => void;
  modalOpen: boolean;
}

const AWARDS_GRADIENT_BG =
  'linear-gradient(135deg, #2e1065 0%, #6b21a8 32%, #9d174d 68%, #1e1b4b 100%)';

/**
 * Moving 3D Perspective Coverflow Carousel Slider for National Healthcare Honors
 * & Awards & Diagnostic Excellence Citations with distinct royal-violet → magenta-rose → indigo gradient.
 */
export default function LiquidBiopsyAwardsCoverflow({
  awards,
  onSelectAward,
  modalOpen,
}: LiquidBiopsyAwardsCoverflowProps) {
  const perView = useCardsPerView();
  const [activeIdx, setActiveIdx] = useState(Math.min(2, Math.max(0, awards.length - 1)));
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const next = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % awards.length);
  }, [awards.length]);

  const prev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + awards.length) % awards.length);
  }, [awards.length]);

  useAutoplay(isAutoPlaying && !modalOpen && awards.length > 1, 3400, next);

  const currentAward = awards[activeIdx] ?? awards[0];
  if (!currentAward) return null;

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

  const getCircularOffset = (index: number) => {
    const len = awards.length;
    let offset = index - activeIdx;
    if (offset > len / 2) offset -= len;
    if (offset < -len / 2) offset += len;
    return offset;
  };

  return (
    <section
      id="liquid-biopsy-awards"
      aria-labelledby="liquid-biopsy-awards-heading"
      style={{ background: AWARDS_GRADIENT_BG }}
      className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] text-white py-10 sm:py-12 px-4 sm:px-8 lg:px-10 shadow-[0_28px_70px_-16px_rgba(88,28,135,0.42)] border border-fuchsia-300/25 space-y-6"
    >
      <div
        className="absolute top-0 inset-x-0 h-1.5 pointer-events-none"
        style={{ background: LIQUID_BIOPSY_SPECTRUM_CSS }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Centered Header */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-extrabold uppercase tracking-wider text-amber-200 shadow-sm">
          <Award className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
          <span>National Healthcare Honors</span>
        </span>
        <h2
          id="liquid-biopsy-awards-heading"
          className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight"
        >
          Awards &amp; Diagnostic Excellence Citations
        </h2>
        <p className="text-xs sm:text-sm text-fuchsia-100/90 max-w-xl leading-relaxed">
          3D showcase of national &amp; international clinical honors for ISO 15189 molecular quality, diagnostic precision, and patient care.
        </p>
      </div>

      {/* Interactive 3D Coverflow Stage */}
      <div
        className="relative z-10 w-full flex flex-col items-center"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          onClick={() => {
            setIsAutoPlaying(false);
            prev();
          }}
          aria-label="Previous Award"
          className="min-h-[44px] min-w-[44px] absolute left-0 sm:left-4 top-[42%] -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-2xl bg-white/95 hover:bg-white text-slate-900 border border-white/60 shadow-xl transition active:scale-95 flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            setIsAutoPlaying(false);
            next();
          }}
          aria-label="Next Award"
          className="min-h-[44px] min-w-[44px] absolute right-0 sm:right-4 top-[42%] -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-2xl bg-white/95 hover:bg-white text-slate-900 border border-white/60 shadow-xl transition active:scale-95 flex items-center justify-center"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        <div
          className="w-full h-[335px] sm:h-[395px] relative flex items-center justify-center overflow-hidden"
          style={{ perspective: '1200px' }}
        >
          {awards.map((award, index) => {
            const offset = getCircularOffset(index);
            const absOffset = Math.abs(offset);
            const isMobile = perView === 1;
            const translateX = offset * (isMobile ? 115 : 210);
            const translateZ = -absOffset * 175;
            const rotateY = offset * -24;
            const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.12;
            const scale = absOffset > 2 ? 0.6 : 1 - absOffset * 0.12;
            const zIndex = 20 - absOffset;
            const isActive = offset === 0;

            return (
              <button
                key={award.id}
                type="button"
                onClick={() => (isActive ? onSelectAward(award) : setActiveIdx(index))}
                aria-label={`${award.title} (${award.year}) — view details`}
                style={{
                  position: 'absolute',
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition: 'all 480ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`w-[228px] sm:w-[275px] rounded-3xl bg-white text-slate-950 border p-4 shadow-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  isActive
                    ? 'border-amber-300 ring-2 ring-amber-300/80'
                    : 'border-white/70 opacity-90 hover:opacity-100'
                }`}
              >
                <div className="h-44 sm:h-52 rounded-2xl bg-gradient-to-b from-purple-50/70 via-white to-slate-50 border border-slate-100 p-3 flex items-center justify-center">
                  <Image
                    src={award.image}
                    alt={`${award.title} - Henotic Diagnostics`}
                    width={240}
                    height={250}
                    sizes="(max-width: 640px) 220px, 260px"
                    quality={75}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-purple-900 bg-purple-100/80 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                    <span>
                      {award.badgeLabel} • {award.year}
                    </span>
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-950 mt-1.5 line-clamp-1">
                    {award.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 line-clamp-1">
                    {award.organization}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Description + Dots + Live Play/Pause */}
        <div className="mt-3 flex flex-col items-center gap-3 max-w-xl px-4 text-center">
          <p className="text-xs sm:text-sm text-fuchsia-50/95 font-medium leading-relaxed">
            {currentAward.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1.5">
              {awards.map((award, i) => (
                <button
                  key={award.id}
                  type="button"
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActiveIdx(i);
                  }}
                  aria-label={`Show ${award.title}`}
                  className={`h-2 rounded-full transition-all ${
                    i === activeIdx ? 'w-7 bg-amber-300' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((p) => !p)}
              className="min-h-[36px] px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-[11px] font-extrabold text-white inline-flex items-center gap-1.5 transition"
            >
              {isAutoPlaying ? (
                <Pause className="w-3 h-3 text-emerald-300" aria-hidden="true" />
              ) : (
                <Play className="w-3 h-3 text-amber-300" aria-hidden="true" />
              )}
              <span>{isAutoPlaying ? 'Moving Live' : 'Paused'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
