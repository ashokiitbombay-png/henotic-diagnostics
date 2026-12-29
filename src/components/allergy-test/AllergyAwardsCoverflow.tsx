'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { AllergyAwardItem } from '@/config/allergy-test';
import { ALLERGY_SPECTRUM_CSS } from '@/config/allergy-test';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface AllergyAwardsCoverflowProps {
  awards: AllergyAwardItem[];
  onSelectAward: (award: AllergyAwardItem) => void;
  modalOpen: boolean;
}

/** 3D Perspective Coverflow Carousel for National Healthcare Awards. */
export default function AllergyAwardsCoverflow({
  awards,
  onSelectAward,
  modalOpen,
}: AllergyAwardsCoverflowProps) {
  const perView = useCardsPerView();
  const [activeIndex, setActiveIndex] = useState(Math.min(2, Math.max(0, awards.length - 1)));
  const [isAutoplay, setIsAutoplay] = useState(true);

  const tick = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % awards.length);
  }, [awards.length]);

  useAutoplay(isAutoplay && !modalOpen && awards.length > 1, 4500, tick);

  const currentAward = awards[activeIndex] ?? awards[0];
  if (!currentAward) return null;

  return (
    <section
      aria-labelledby="allergy-awards-heading"
      className="relative rounded-[2rem] overflow-hidden py-10 px-4 sm:px-6 lg:px-8 border border-purple-100 shadow-sm bg-gradient-to-b from-white/95 via-white/85 to-white/95 backdrop-blur-xl text-slate-900"
    >
      <div className="relative z-10 flex flex-col items-center mb-8 text-center max-w-4xl mx-auto">
        <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-purple-200/80 shadow-sm mb-4">
          <span className="text-[11px] uppercase tracking-wider font-extrabold text-purple-800">
            Spectrum Excellence
          </span>
          <div
            className="w-20 sm:w-32 h-2 rounded-full shadow-inner border border-purple-200"
            style={{ background: ALLERGY_SPECTRUM_CSS }}
          />
          <span className="text-[10px] font-extrabold text-purple-900 uppercase tracking-widest bg-purple-100/70 px-2 py-0.5 rounded-full">
            Honored
          </span>
        </div>

        <h2 id="allergy-awards-heading" className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950">
          Awards &amp; National Recognitions
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-lg mx-auto font-medium leading-relaxed">
          Recognized nationally for diagnostic laboratory accuracy, ISO 15189 compliance, and compassionate patient service.
        </p>
      </div>

      <div
        className="w-full relative flex flex-col items-center"
        onMouseEnter={() => setIsAutoplay(false)}
        onMouseLeave={() => setIsAutoplay(true)}
      >
        <button
          type="button"
          onClick={() => {
            setIsAutoplay(false);
            setActiveIndex((prev) => (prev === 0 ? awards.length - 1 : prev - 1));
          }}
          className="min-h-[44px] min-w-[44px] absolute left-1 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-2xl bg-white/95 hover:bg-white text-slate-800 border border-slate-200 shadow-md backdrop-blur-xl transition active:scale-95 flex items-center justify-center"
          aria-label="Previous Award"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            setIsAutoplay(false);
            setActiveIndex((prev) => (prev + 1) % awards.length);
          }}
          className="min-h-[44px] min-w-[44px] absolute right-1 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-2xl bg-white/95 hover:bg-white text-slate-800 border border-slate-200 shadow-md backdrop-blur-xl transition active:scale-95 flex items-center justify-center"
          aria-label="Next Award"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        <div
          className="w-full h-[320px] sm:h-[400px] relative flex items-center justify-center overflow-hidden"
          style={{ perspective: '1200px' }}
        >
          {awards.map((award, index) => {
            const offset = index - activeIndex;
            const absOffset = Math.abs(offset);
            const isMobile = perView === 1;
            const translateX = offset * (isMobile ? 105 : 195);
            const translateZ = -absOffset * 180;
            const rotateY = offset * -26;
            const opacity = absOffset > 2 ? 0 : 1;
            const scale = absOffset > 2 ? 0.55 : 1 - absOffset * 0.12;
            const zIndex = 20 - absOffset;
            const isActive = offset === 0;

            return (
              <button
                key={award.id}
                type="button"
                onClick={() => (isActive ? onSelectAward(award) : setActiveIndex(index))}
                aria-label={`${award.title} (${award.year}) — view details`}
                style={{
                  position: 'absolute',
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition: 'all 480ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`w-[220px] sm:w-[270px] rounded-3xl bg-white border p-4 shadow-xl text-left focus:outline-none ${
                  isActive ? 'border-purple-300 ring-2 ring-purple-200/70' : 'border-slate-200 opacity-80'
                }`}
              >
                <div className="h-44 sm:h-52 rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-slate-100 p-3 flex items-center justify-center">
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
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-purple-800 bg-purple-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                    <span>
                      {award.badgeLabel} • {award.year}
                    </span>
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-950 mt-1.5 line-clamp-1">
                    {award.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{award.organization}</p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-600 font-semibold mt-2 text-center max-w-md px-4">
          {currentAward.description}
        </p>
      </div>
    </section>
  );
}
