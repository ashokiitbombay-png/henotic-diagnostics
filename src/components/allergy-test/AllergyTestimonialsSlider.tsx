'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react';
import type { AllergyGoogleRating, AllergyTestimonialItem } from '@/config/allergy-test';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

function CompactAvatarImage({ src, name }: { src: string; name: string }) {
  const [imgError, setImgError] = useState(false);
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  if (imgError) {
    return (
      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 ring-2 ring-purple-100 shadow-sm">
        {initials}
      </div>
    );
  }

  return (
    <div className="relative w-11 h-11 rounded-full p-0.5 bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 shrink-0 shadow-sm">
      <Image
        src={src}
        alt={`${name} - Verified Patient at Henotic Diagnostics`}
        width={44}
        height={44}
        sizes="44px"
        quality={75}
        onError={() => setImgError(true)}
        className="w-full h-full rounded-full object-cover object-center ring-1 ring-white bg-white"
      />
    </div>
  );
}

interface AllergyTestimonialsSliderProps {
  testimonials: AllergyTestimonialItem[];
  googleRating: AllergyGoogleRating;
  googleWordmarkLogo: string;
  googleGBadge: string;
}

/** Verified Google Reviews & Allergy Patient Testimonials Carousel. */
export default function AllergyTestimonialsSlider({
  testimonials,
  googleRating,
  googleWordmarkLogo,
  googleGBadge,
}: AllergyTestimonialsSliderProps) {
  const perView = useCardsPerView();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const maxIndex = Math.max(0, testimonials.length - perView);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useAutoplay(isAutoPlaying, 4200, next);

  return (
    <section
      aria-labelledby="allergy-reviews-heading"
      className="bg-white/95 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-2">
            <Image
              src={googleWordmarkLogo}
              alt="Google Verified Reviews"
              width={56}
              height={18}
              sizes="64px"
              quality={75}
              className="h-4 w-auto object-contain"
            />
            <span className="text-amber-700 text-xs" aria-hidden="true">★★★★★</span>
            <span className="text-xs font-black text-slate-900">
              {googleRating.rating} / 5 ({googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews)
            </span>
            <a
              href={googleRating.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 hover:underline ml-1"
            >
              <span>Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <h2 id="allergy-reviews-heading" className="text-2xl sm:text-3xl font-black text-slate-950">
            Verified Patient Stories &amp; Allergy Reviews
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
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
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition flex items-center justify-center"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition flex items-center justify-center"
            aria-label="Next review"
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
          {testimonials.map((t) => (
            <div key={t.id} style={{ width: `${100 / perView}%` }} className="shrink-0 px-2 sm:px-3">
              <article className="h-full rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <CompactAvatarImage src={t.image} name={t.name} />
                      <div className="min-w-0">
                        <h3 className="text-sm font-black text-slate-950 truncate">{t.name}</h3>
                        <p className="text-[11px] font-bold text-purple-800 truncate">{t.service}</p>
                      </div>
                    </div>
                    <Image
                      src={googleGBadge}
                      alt="Google Review"
                      width={18}
                      height={18}
                      sizes="18px"
                      quality={75}
                      className="w-4 h-4 object-contain shrink-0"
                    />
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
                    “{t.quote}”
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 text-[11px] font-bold text-slate-500">
                  <span role="img" className="text-amber-700" aria-label={`${t.rating} out of 5 stars`}>
                    ★★★★★
                  </span>
                  <span>Verified Visit</span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
