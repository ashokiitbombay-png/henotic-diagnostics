'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import type { LiquidBiopsyTestimonialItem, LiquidBiopsyTrustContent } from '@/config/liquid-biopsy';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface LiquidBiopsyTestimonialsSliderProps {
  testimonials: LiquidBiopsyTestimonialItem[];
  googleRating: LiquidBiopsyTrustContent['googleRating'];
  googleWordmarkLogo: string;
  googleGBadge: string;
}

/** Verified Oncology Patient Testimonials Slider with Google Reviews badge. */
export default function LiquidBiopsyTestimonialsSlider({
  testimonials,
  googleRating,
  googleWordmarkLogo,
  googleGBadge,
}: LiquidBiopsyTestimonialsSliderProps) {
  const perView = useCardsPerView();
  const [idx, setIdx] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  const maxIdx = Math.max(0, testimonials.length - perView);
  const clampedIdx = Math.min(idx, maxIdx);

  const next = useCallback(() => setIdx((p) => (p >= maxIdx ? 0 : p + 1)), [maxIdx]);
  const prev = useCallback(() => setIdx((p) => (p <= 0 ? maxIdx : p - 1)), [maxIdx]);

  useAutoplay(isAuto, 4800, next);

  return (
    <section
      id="liquid-biopsy-testimonials"
      aria-labelledby="liquid-biopsy-testimonials-heading"
      className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-extrabold text-slate-900">
            <Image src={googleGBadge} alt="Google" width={16} height={16} sizes="16px" quality={75} className="w-4 h-4 object-contain" />
            <Image src={googleWordmarkLogo} alt="Google Reviews" width={54} height={18} sizes="64px" quality={75} className="h-4 w-auto object-contain" />
            <span className="text-amber-500" aria-hidden="true">★★★★★</span>
            <span>{googleRating.rating} ({googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews)</span>
          </div>
          <h2 id="liquid-biopsy-testimonials-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-2.5">
            Oncology Patient &amp; Caregiver Experiences
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAuto((p) => !p)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-extrabold text-slate-700 inline-flex items-center gap-1.5"
          >
            {isAuto ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>{isAuto ? 'Auto' : 'Paused'}</span>
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translate3d(-${(clampedIdx * 100) / perView}%, 0, 0)` }}
        >
          {testimonials.map((t) => (
            <div key={t.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2">
              <article className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 h-full flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src={t.image}
                        alt={t.name}
                        width={48}
                        height={48}
                        sizes="48px"
                        quality={75}
                        className="w-12 h-12 rounded-full object-cover border border-purple-200 bg-white shrink-0"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-black text-slate-950 truncate">{t.name}</h3>
                        <p className="text-[11px] font-bold text-purple-700 truncate">{t.service}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>

                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-slate-600">
                  <span className="inline-flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                    ))}
                  </span>
                  <span className="text-[11px] text-emerald-700 font-extrabold">Verified Patient</span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
