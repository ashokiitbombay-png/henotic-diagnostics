'use client';

import Image from 'next/image';
import React, { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from 'lucide-react';
import { WES_SPECTRUM_CSS, type WesCertificateItem } from '@/config/wes-test';
import { useAutoplay, useCardsPerView } from '@/components/health-checkup/useSlider';

interface WesCertificatesSectionProps {
  certificates: WesCertificateItem[];
  onSelectCert: (cert: WesCertificateItem) => void;
}

const CERTIFICATES_GRADIENT_BG =
  'linear-gradient(135deg, #e0f7fa 0%, #dbeafe 34%, #ede9fe 68%, #fce7f3 100%)';

export default function WesCertificatesSection({
  certificates,
  onSelectCert,
}: WesCertificatesSectionProps) {
  const perView = useCardsPerView();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const totalItems = certificates.length;
  const maxIndex = Math.max(0, totalItems - perView);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const next = useCallback(() => {
    if (totalItems <= 1) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex, totalItems]);

  const prev = useCallback(() => {
    if (totalItems <= 1) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex, totalItems]);

  useAutoplay(isAutoPlaying && maxIndex > 0, 3600, next);

  if (totalItems === 0) return null;

  const jumpToCert = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  return (
    <section
      id="wes-accreditations"
      aria-labelledby="wes-certs-heading"
      className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] py-10 sm:py-14 px-4 sm:px-6 lg:px-10 border border-indigo-200/70 shadow-lg"
      style={{ background: CERTIFICATES_GRADIENT_BG }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
        style={{ background: WES_SPECTRUM_CSS }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-cyan-300/80 text-xs font-extrabold tracking-widest uppercase text-cyan-800 shadow-xs mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
              <span>Verified Regulatory Compliance</span>
            </span>
            <h2
              id="wes-certs-heading"
              className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight"
            >
              NABL, CAP-Aligned, ISO, AERB, PCPNDT &amp; NABH Certificates
            </h2>
            <p className="text-sm text-slate-700 mt-1.5 max-w-2xl">
              Swipe or tap any accreditation card below to inspect official quality and regulatory certificates in full resolution.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex sm:hidden items-center px-2.5 py-2 rounded-full bg-white/90 border border-slate-200 text-xs font-black text-slate-700 tabular-nums whitespace-nowrap shrink-0">
              {clampedIndex + 1} / {totalItems}
            </span>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prevState) => !prevState)}
              aria-label={isAutoPlaying ? 'Pause certificate slider' : 'Play certificate slider'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-cyan-300/80 bg-white/95 hover:bg-white text-xs font-bold text-slate-800 shadow-xs transition whitespace-nowrap shrink-0"
            >
              {isAutoPlaying ? (
                <Pause className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
              )}
              <span>{isAutoPlaying ? 'Moving Live' : 'Paused'}</span>
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous certificate"
              className="w-10 h-10 rounded-full border border-cyan-300/80 bg-white/95 hover:bg-white flex items-center justify-center text-slate-800 shadow-xs transition shrink-0"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next certificate"
              className="w-10 h-10 rounded-full border border-cyan-300/80 bg-white/95 hover:bg-white flex items-center justify-center text-slate-800 shadow-xs transition shrink-0"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 6-chip quick-jump selector bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Jump to accreditation certificate"
        >
          {certificates.map((cert, idx) => {
            const isVisibleInViewport = idx >= clampedIndex && idx < clampedIndex + perView;
            const isPrimaryActive = idx === clampedIndex;
            const label = cert.id.toUpperCase();
            return (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={isPrimaryActive}
                onClick={() => jumpToCert(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wide transition whitespace-nowrap shrink-0 border ${
                  isPrimaryActive
                    ? 'bg-gradient-to-r from-cyan-700 via-teal-700 to-indigo-700 text-white border-transparent shadow-sm'
                    : isVisibleInViewport
                      ? 'bg-white text-cyan-800 border-cyan-400 shadow-xs'
                      : 'bg-white/80 hover:bg-white text-slate-700 border-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Responsive snap-to-card slider viewport */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
            setIsAutoPlaying(false);
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) {
              if (diff > 0) next();
              else prev();
            }
            touchStartX.current = null;
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translate3d(-${(clampedIndex * 100) / perView}%, 0, 0)`,
            }}
          >
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-1 sm:px-2.5"
              >
                <article className="h-full rounded-3xl border border-white/90 bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between">
                  {/* Top certificate document preview */}
                  <div className="h-48 sm:h-52 w-full bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 p-3 flex items-center justify-center">
                    <Image
                      src={cert.certImage}
                      alt={`${cert.name} official certificate`}
                      width={480}
                      height={340}
                      loading="eager"
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                      quality={75}
                      className="max-h-full max-w-full w-auto object-contain rounded-lg shadow-xs"
                    />
                  </div>

                  {/* Card body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                          <Image
                            src={cert.logo}
                            alt={`${cert.name} badge`}
                            width={80}
                            height={40}
                            loading="eager"
                            sizes="80px"
                            quality={75}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm sm:text-base font-black text-slate-950 leading-snug break-words">
                            {cert.name}
                          </h3>
                          <p className="text-xs font-bold text-cyan-800 leading-snug mt-0.5 break-words">
                            {cert.authority}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {cert.desc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCert(cert)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-700 via-teal-700 to-indigo-700 hover:opacity-95 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
                    >
                      View Full Certificate →
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        {totalItems > 1 && (
          <div
            role="group"
            className="flex items-center justify-center gap-2 mt-6"
            aria-label="Certificate slider pagination"
          >
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
              const isActive = idx === clampedIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Show certificate slide ${idx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    isActive
                      ? 'w-7 bg-gradient-to-r from-cyan-700 to-indigo-700'
                      : 'w-2.5 bg-slate-400/50 hover:bg-slate-500/70'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
