'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { DexaInfrastructureItem } from '@/config/dexa-scan';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface DexaInfrastructureSliderProps {
  items: DexaInfrastructureItem[];
}

/** 6-Slide DEXA Imaging Infrastructure Carousel. */
export default function DexaInfrastructureSlider({ items }: DexaInfrastructureSliderProps) {
  const perView = useCardsPerView();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const maxIndex = Math.max(0, items.length - perView);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useAutoplay(isAutoPlaying, 3800, next);

  return (
    <section
      aria-labelledby="dexa-infra-heading"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-800 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            AERB &amp; ISO Compliant Facility
          </span>
          <h2 id="dexa-infra-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-2">
            DEXA Bone Densitometry &amp; Radiology Infrastructure
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Open-table DEXA wing, wheelchair-friendly patient lounge, and digital T-Score/FRAX reporting workstations.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((p) => !p)}
            className="min-h-[40px] px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold hover:bg-slate-50 transition flex items-center gap-1.5 shadow-sm text-slate-700"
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
            onClick={prev}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition active:scale-95 shadow-sm flex items-center justify-center"
            aria-label="Previous facility photo"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition active:scale-95 shadow-sm flex items-center justify-center"
            aria-label="Next facility photo"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="relative overflow-hidden py-1"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${clampedIndex * (100 / perView)}%)` }}
        >
          {items.map((item, idx) => (
            <div key={idx} style={{ width: `${100 / perView}%` }} className="shrink-0 px-2 sm:px-3">
              <figure className="group relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col h-full">
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={`${item.title} - Henotic Diagnostics`}
                    width={420}
                    height={260}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <figcaption className="p-4 flex-1 flex flex-col justify-between bg-white">
                  <h3 className="text-sm font-black text-slate-950">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1">{item.subtitle}</p>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="flex justify-center gap-1.5 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                clampedIndex === idx ? 'w-6 bg-purple-700' : 'w-2 bg-slate-300 hover:bg-purple-300'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
