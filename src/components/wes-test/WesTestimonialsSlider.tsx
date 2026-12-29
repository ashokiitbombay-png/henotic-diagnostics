'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import type { WesGoogleRating, WesTestimonialItem } from '@/config/wes-test';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface WesTestimonialsSliderProps {
  testimonials: WesTestimonialItem[];
  googleRating: WesGoogleRating;
  googleWordmarkLogo: string;
  googleGBadge: string;
}

/** Verified Patient & Family WES Testimonials Moving Carousel with Google Reviews badge, arrows & pagination dots. */
export default function WesTestimonialsSlider({
  testimonials,
  googleRating,
  googleWordmarkLogo,
  googleGBadge,
}: WesTestimonialsSliderProps) {
  const perView = useCardsPerView();
  const [idx, setIdx] = useState(0);
  const [isAuto, setIsAuto] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const maxIdx = Math.max(0, testimonials.length - perView);
  const clampedIdx = Math.min(idx, maxIdx);

  const next = useCallback(() => setIdx((p) => (p >= maxIdx ? 0 : p + 1)), [maxIdx]);
  const prev = useCallback(() => setIdx((p) => (p <= 0 ? maxIdx : p - 1)), [maxIdx]);

  useAutoplay(isAuto && maxIdx > 0, 4800, next);

  return (
    <section
      id="wes-testimonials"
      aria-labelledby="wes-testimonials-heading"
      className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <a
            href={googleRating.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-extrabold text-slate-900 transition"
          >
            <Image src={googleGBadge} alt="Google" width={16} height={16} sizes="16px" quality={75} className="w-4 h-4 object-contain" />
            <Image src={googleWordmarkLogo} alt="Google Reviews" width={54} height={18} sizes="64px" quality={75} className="h-4 w-auto object-contain" />
            <span className="text-amber-700" aria-hidden="true">★★★★★</span>
            <span>{googleRating.rating} ({googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews)</span>
          </a>
          <h2 id="wes-testimonials-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-2.5">
            Verified Patient &amp; Family Stories
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real experiences from pediatric neurology, metabolic, and family-planning WES cases.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsAuto((p) => !p)}
            aria-label={isAuto ? 'Pause testimonials carousel' : 'Play testimonials carousel'}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-extrabold text-slate-700 inline-flex items-center gap-1.5"
          >
            {isAuto ? <Pause className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />}
            <span>{isAuto ? 'Moving Live' : 'Paused'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsAuto(false);
              prev();
            }}
            aria-label="Previous testimonial"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-900 hover:text-white transition"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsAuto(false);
              next();
            }}
            aria-label="Next testimonial"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-900 hover:text-white transition"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden"
        onMouseEnter={() => setIsAuto(false)}
        onMouseLeave={() => setIsAuto(true)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
          setIsAuto(false);
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = touchStartX.current - (e.changedTouches[0]?.clientX ?? touchStartX.current);
          if (Math.abs(delta) > 40) {
            if (delta > 0) next();
            else prev();
          }
          touchStartX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translate3d(-${(clampedIdx * 100) / perView}%, 0, 0)` }}
        >
          {testimonials.map((t) => (
            <div key={t.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2">
              <article className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 h-full flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      sizes="48px"
                      quality={75}
                      className="w-12 h-12 rounded-full object-cover object-top border border-purple-200 bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-black text-slate-950 truncate">{t.name}</h3>
                      <p className="text-[11px] font-bold text-purple-700 truncate">{t.service}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>

                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-slate-600">
                  <span className="inline-flex items-center gap-0.5 text-amber-700">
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

      {/* Pagination Dots Below */}
      {maxIdx > 0 && (
        <div role="group" className="flex items-center justify-center gap-1.5" aria-label="Testimonials pagination">
          {Array.from({ length: maxIdx + 1 }).map((_, dotIdx) => {
            const isActive = dotIdx === clampedIdx;
            return (
              <button
                key={dotIdx}
                type="button"
                onClick={() => {
                  setIsAuto(false);
                  setIdx(dotIdx);
                }}
                aria-label={`Show testimonial slide ${dotIdx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-gradient-to-r from-purple-600 to-indigo-600'
                    : 'w-2.5 bg-slate-300 hover:bg-purple-400'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
