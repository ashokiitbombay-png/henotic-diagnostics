'use client';

import Image from 'next/image';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Pause,
  Play,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type {
  FertilityAwardItem,
  FertilityCertificateItem,
  FertilityFaq,
  FertilityTrustContent,
} from '@/config/womens-fertility';

interface FullWidthCarouselProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  getKey: (item: T) => string;
  desktopCols: number;
  tabletCols: number;
  mobileCols: number;
  intervalMs: number;
  accent: 'sage' | 'terracotta';
  label: string;
}

function getResponsiveCols(w: number, d: number, t: number, m: number): number {
  if (w >= 1024) return d;
  if (w >= 640) return t;
  return m;
}

function FullWidthCarousel<T>({
  items,
  renderItem,
  getKey,
  desktopCols,
  tabletCols,
  mobileCols,
  intervalMs,
  accent,
  label,
}: FullWidthCarouselProps<T>) {
  const [visibleCols, setVisibleCols] = useState<number>(desktopCols);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const sync = () =>
      setVisibleCols(getResponsiveCols(window.innerWidth, desktopCols, tabletCols, mobileCols));
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [desktopCols, tabletCols, mobileCols]);

  const maxIndex = Math.max(0, items.length - visibleCols);
  const activeIndex = Math.min(slideIndex, maxIndex);
  const totalStops = maxIndex + 1;

  useEffect(() => {
    if (!isAutoPlaying || isHovered || maxIndex <= 0) return;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (Math.min(prev, maxIndex) >= maxIndex ? 0 : Math.min(prev, maxIndex) + 1));
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, isHovered, maxIndex, intervalMs]);

  const arrowHover =
    accent === 'sage'
      ? 'hover:bg-[#115e59] hover:text-white hover:border-[#115e59]'
      : 'hover:bg-[#c2410c] hover:text-white hover:border-[#c2410c]';
  const activeDotBg = accent === 'sage' ? 'bg-[#115e59]' : 'bg-[#c2410c]';
  const playbackAccent =
    accent === 'sage'
      ? 'text-[#115e59] border-[#99f6e4] bg-[#f0fdfa]'
      : 'text-[#c2410c] border-orange-200 bg-orange-50';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <div className="w-full overflow-hidden py-1">
        <div
          className="flex -mx-2.5 transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${(activeIndex * 100) / visibleCols}%)` }}
        >
          {items.map((item) => (
            <div key={getKey(item)} className="shrink-0 px-2.5 flex" style={{ width: `${100 / visibleCols}%` }}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>

      {totalStops > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSlideIndex((p) => (Math.min(p, maxIndex) <= 0 ? maxIndex : Math.min(p, maxIndex) - 1))}
              aria-label={`Previous ${label}`}
              className={`w-9 h-9 rounded-full bg-white border border-[#dde4da] text-[#13221c] shadow-sm flex items-center justify-center transition cursor-pointer ${arrowHover}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div role="group" className="flex items-center gap-1.5 px-1" aria-label={`${label} pagination`}>
              {Array.from({ length: totalStops }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === activeIndex ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex ? `w-7 ${activeDotBg}` : 'w-2.5 bg-[#cdd6ca]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSlideIndex((p) => (Math.min(p, maxIndex) >= maxIndex ? 0 : Math.min(p, maxIndex) + 1))}
              aria-label={`Next ${label}`}
              className={`w-9 h-9 rounded-full bg-white border border-[#dde4da] text-[#13221c] shadow-sm flex items-center justify-center transition cursor-pointer ${arrowHover}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#4b5c54]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalStops).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? `Pause ${label}` : `Play ${label}`}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-mono font-semibold cursor-pointer ${
                isAutoPlaying ? playbackAccent : 'bg-white text-[#4b5c54] border-[#dde4da]'
              }`}
            >
              {isAutoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isAutoPlaying ? 'Auto' : 'Paused'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface FertilityTrustSectionsProps {
  trust: FertilityTrustContent;
  pillarFaqs: FertilityFaq[];
  onOpenBooking: (serviceName: string, mode: 'cycle' | 'single') => void;
  onSelectCert: (cert: FertilityCertificateItem) => void;
  onSelectAward: (award: FertilityAwardItem) => void;
}

export default function FertilityTrustSections({
  trust,
  pillarFaqs,
  onOpenBooking,
  onSelectCert,
  onSelectAward,
}: FertilityTrustSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-14 mt-14">
      {/* 6-Stage Sanctuary Walkthrough */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
              Calm, Private Clinical Sanctuary
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#13221c]">
              Inside Our 6-Stage Women&apos;s Health &amp; Fertility Wing
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c2410c]">
            <HeartHandshake className="w-4 h-4" /> 100% Female-Staffed Private Suites
          </span>
        </div>
        <FullWidthCarousel
          items={trust.infrastructure}
          getKey={(s) => s.step}
          desktopCols={3}
          tabletCols={2}
          mobileCols={1}
          intervalMs={4600}
          accent="sage"
          label="Fertility sanctuary walkthrough"
          renderItem={(stage) => (
            <div className="w-full rounded-2xl bg-white border border-[#dde4da] overflow-hidden shadow-sm flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#dde4da]">
                <Image src={stage.image} alt={stage.title} width={640} height={400} sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px" quality={75} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 space-y-1.5 flex-1">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                  <span className="text-[#c2410c]">STAGE {stage.step}</span>
                  <span className="text-[#115e59]">{stage.tag}</span>
                </div>
                <h3 className="text-sm font-black text-[#13221c] leading-snug">{stage.title}</h3>
                <p className="text-xs text-[#4b5c54] leading-relaxed">{stage.subtitle}</p>
              </div>
            </div>
          )}
        />
      </section>

      {/* Senior Female Medical Leadership */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2410c]">
            Verified E-E-A-T Clinical Governance
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#13221c]">
            Senior Female MD Leadership
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {trust.doctors.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl bg-white border border-[#dde4da] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row gap-5"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-[#dde4da] shrink-0 bg-[#f0fdfa]">
                <Image src={doc.image} alt={doc.name} width={220} height={220} sizes="(max-width: 640px) 180px, 220px" quality={75} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2">
                <span className="inline-block font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#f0fdfa] border border-[#99f6e4] text-[#115e59]">
                  {doc.locationBadge} · {doc.experience}
                </span>
                <h3 className="text-lg font-black text-[#13221c]">{doc.name}</h3>
                <p className="text-xs font-bold text-[#c2410c]">{doc.role}</p>
                <p className="text-[11px] font-mono text-[#4b5c54]">
                  {doc.degrees} · {doc.registration}
                </p>
                <p className="text-xs text-[#4b5c54] leading-relaxed">{doc.bio}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {doc.focus.map((f) => (
                    <span
                      key={f}
                      className="text-[10px] font-semibold bg-[#faf9f5] border border-[#dde4da] px-2 py-0.5 rounded-md text-[#13221c]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Accreditations, Ecosystem Partners & Awards Carousels */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-10">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-[#13221c] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#115e59]" />
              Accreditations &amp; Quality Certificates
            </h2>
            <span className="text-[11px] font-mono text-[#4b5c54]">Tap to inspect certificate</span>
          </div>
          <FullWidthCarousel
            items={trust.certificates}
            getKey={(c) => c.id}
            desktopCols={3}
            tabletCols={2}
            mobileCols={1}
            intervalMs={5000}
            accent="sage"
            label="Quality certificates"
            renderItem={(cert) => (
              <button
                type="button"
                onClick={() => onSelectCert(cert)}
                className="w-full text-left rounded-2xl bg-white border border-[#dde4da] hover:border-[#115e59] p-5 shadow-sm transition cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <Image src={cert.logo} alt={cert.name} width={48} height={48} sizes="80px" quality={75} className="w-12 h-12 object-contain shrink-0" />
                  <div>
                    <h3 className="text-sm font-black text-[#13221c]">{cert.name}</h3>
                    <p className="text-[10px] font-mono text-[#115e59]">{cert.authority}</p>
                  </div>
                </div>
                <p className="text-xs text-[#4b5c54] leading-relaxed">{cert.desc}</p>
              </button>
            )}
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#13221c] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#c2410c]" />
            Awards &amp; Clinical Recognitions
          </h2>
          <FullWidthCarousel
            items={trust.awards}
            getKey={(a) => a.id}
            desktopCols={3}
            tabletCols={2}
            mobileCols={1}
            intervalMs={4400}
            accent="terracotta"
            label="Awards and recognitions"
            renderItem={(award) => (
              <button
                type="button"
                onClick={() => onSelectAward(award)}
                className="w-full text-left rounded-2xl bg-white border border-[#dde4da] hover:border-[#c2410c] overflow-hidden shadow-sm transition cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] w-full bg-[#faf9f5] border-b border-[#dde4da] overflow-hidden">
                  <Image src={award.image} alt={award.title} width={260} height={180} sizes="(max-width: 640px) 220px, 260px" quality={75} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 space-y-1">
                  <span className="font-mono text-[10px] font-bold text-[#c2410c]">
                    {award.year} · {award.badgeLabel}
                  </span>
                  <h3 className="text-sm font-black text-[#13221c]">{award.title}</h3>
                  <p className="text-[11px] text-[#4b5c54]">{award.description}</p>
                </div>
              </button>
            )}
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#13221c]">
            Scientific Standards &amp; Partner Ecosystem
          </h2>
          <FullWidthCarousel
            items={trust.partners}
            getKey={(p) => p.id}
            desktopCols={4}
            tabletCols={2}
            mobileCols={1}
            intervalMs={3800}
            accent="sage"
            label="Scientific standards ecosystem"
            renderItem={(partner) => (
              <div className="w-full rounded-2xl bg-white border border-[#dde4da] p-4 flex items-center gap-3 shadow-sm">
                <Image src={partner.logoUrl} alt={partner.name} width={44} height={44} sizes="80px" quality={75} className="w-11 h-11 object-contain shrink-0" />
                <div>
                  <div className="text-xs font-black text-[#13221c]">{partner.name}</div>
                  <div className="text-[10px] font-mono text-[#115e59]">{partner.category}</div>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      {/* Patient Stories */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
              Google Rating {trust.googleRating.rating}★ ({trust.googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews)
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#13221c]">
              Verified Patient &amp; Couple Stories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Complete Cycle Follicular Monitoring Pack (3–4 Scans)', 'cycle')}
            className="min-h-[42px] px-4 rounded-xl bg-[#115e59] hover:bg-[#0f4c48] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve Private Slot</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trust.testimonials.map((item) => (
            <article key={item.id} className="rounded-2xl bg-white border border-[#dde4da] p-5 shadow-sm flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-[#4b5c54] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-[#f2f5f0]">
                <Image src={item.image} alt={item.name} width={40} height={40} sizes="40px" quality={75} className="w-10 h-10 rounded-full object-cover border border-[#dde4da]" />
                <div>
                  <div className="text-xs font-black text-[#13221c]">{item.name}</div>
                  <div className="text-[10px] font-mono text-[#115e59]">{item.service}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Clinical Guidelines */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-[#13221c] flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#115e59]" />
          International Clinical &amp; Statutory Guidelines
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {trust.references.map((ref) => (
            <div key={ref.org} className="rounded-xl bg-white border border-[#dde4da] p-4 space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase text-[#c2410c]">{ref.org}</div>
              <div className="text-xs font-black text-[#13221c]">{ref.title}</div>
              <p className="text-[11px] text-[#4b5c54] leading-relaxed">{ref.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pillar FAQs Accordion */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 space-y-4">
        <div className="text-center space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
            Clear Clinical Answers
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#13221c]">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-2.5">
          {pillarFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="rounded-2xl bg-white border border-[#dde4da] overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <span className="text-sm font-black text-[#13221c]">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#115e59] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-[#4b5c54] leading-relaxed border-t border-[#f2f5f0] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
