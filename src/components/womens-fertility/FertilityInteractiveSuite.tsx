'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CYCLE_TIMING_PLANNER,
  FERTILITY_IMAGES,
  FERTILITY_PHONE_DISPLAY,
  FERTILITY_PHONE_HREF,
  FERTILITY_PILLARS,
  FERTILITY_PREP_CARDS,
  FOLLICLE_MILESTONE_VISITS,
  HSG_VS_SSG_ROWS,
  METHOD_BADGE,
  STATIC_FERTILITY_GUIDES,
  type FertilityAwardItem,
  type FertilityCertificateItem,
  type FertilityPageData,
  type FertilityPillarId,
  type FertilityServiceItem,
} from '@/config/womens-fertility';
import FertilityBookingModal from './FertilityBookingModal';
import { AwardLightbox, CertificateLightbox, FertilityProtocolDrawer } from './FertilityDetailModals';
import FertilityTrustSections from './FertilityTrustSections';

interface FertilityInteractiveSuiteProps {
  data: FertilityPageData;
}

export default function FertilityInteractiveSuite({ data }: FertilityInteractiveSuiteProps) {
  const { page, packages, services, trust, locationContext } = data;
  const guide = STATIC_FERTILITY_GUIDES[0];

  const [activePhaseId, setActivePhaseId] = useState(CYCLE_TIMING_PLANNER[0].id);
  const [selectedPillar, setSelectedPillar] = useState<'all' | FertilityPillarId>(page.defaultPillarId);
  const [directoryQuery, setDirectoryQuery] = useState('');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceName, setBookingServiceName] = useState(
    'Complete Cycle Follicular Monitoring Pack (3–4 Scans)',
  );
  const [bookingMode, setBookingMode] = useState<'cycle' | 'single'>('cycle');

  const [drawerService, setDrawerService] = useState<FertilityServiceItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<FertilityCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<FertilityAwardItem | null>(null);

  const activePhase =
    CYCLE_TIMING_PLANNER.find((p) => p.id === activePhaseId) ?? CYCLE_TIMING_PLANNER[0];

  const filteredServices = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    return services.filter((svc) => {
      if (selectedPillar !== 'all' && svc.pillarId !== selectedPillar) return false;
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.tagline.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.code.toLowerCase().includes(q)
      );
    });
  }, [services, selectedPillar, directoryQuery]);

  const openBooking = (serviceName: string, mode: 'cycle' | 'single') => {
    setBookingServiceName(serviceName);
    setBookingMode(mode);
    setBookingOpen(true);
  };

  return (
    <div className="space-y-12 sm:space-y-16 pt-8">
      {/* AEO Quick Answer + E-E-A-T Reviewer + Safety Strip */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-5">
        <div
          id="quick-answer"
          className="rounded-[2rem] bg-white/95 border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#115e59]">
              <Sparkles className="w-4 h-4" />
              {page.eyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-[#f0fdfa] border border-[#99f6e4] text-[#115e59]">
              <ShieldCheck className="w-3.5 h-3.5" />
              PCPNDT &amp; AERB Compliant · Strictly In-Center Female Wing
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#13221c] leading-relaxed font-medium">
            {page.quickAnswer}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#f2f5f0]">
            <button
              type="button"
              onClick={() => openBooking(page.keyword, page.slug === 'follicular-study' ? 'cycle' : 'single')}
              className="min-h-[44px] px-5 rounded-xl bg-[#115e59] hover:bg-[#0f4c48] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Private {page.keyword}</span>
            </button>
            <a
              href={FERTILITY_PHONE_HREF}
              className="min-h-[44px] px-4 rounded-xl bg-[#faf9f5] hover:bg-[#f2f5f0] border border-[#dde4da] text-[#13221c] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-[#c2410c]" />
              <span>{FERTILITY_PHONE_DISPLAY}</span>
            </a>
            <span className="text-[11px] text-[#4b5c54] inline-flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-[#115e59]" />
              Medically reviewed by Dr. Prathibha Patil (MD, DNB) &amp; Dr. Amulya Patil (MD, DNB) · Updated {page.lastReviewed}
            </span>
          </div>
        </div>

        {/* Interactive Cycle-Day Timing Planner */}
        <div className="rounded-[2rem] bg-white border border-[#dde4da] p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c2410c]">
                Interactive Cycle-Day Planner
              </p>
              <h2 className="text-lg sm:text-2xl font-black text-[#13221c]">
                Which Test Fits Your Cycle Day Today?
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CYCLE_TIMING_PLANNER.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                    activePhaseId === phase.id
                      ? 'bg-[#115e59] text-white border-[#115e59]'
                      : 'bg-[#faf9f5] text-[#4b5c54] border-[#dde4da] hover:border-[#115e59]'
                  }`}
                >
                  {phase.window}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#faf9f5] border border-[#dde4da] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-black text-[#13221c]">
                  {activePhase.title}
                </span>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-orange-50 text-[#c2410c] border border-orange-200 font-bold">
                  {activePhase.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4b5c54]">{activePhase.summary}</p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {activePhase.recommendedSlugs.map((slug) => {
                const svc = services.find((item) => item.slug === slug);
                if (!svc) return null;
                return (
                  <Link
                    prefetch={false}
                    key={svc.slug}
                    href={svc.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#115e59] bg-[#f0fdfa] hover:bg-[#115e59] hover:text-white border border-[#99f6e4] px-3 py-1.5 rounded-lg transition"
                  >
                    <span>{svc.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Unique Pillar Clinical Sections */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-5">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
            Clinical Overview &amp; Indications
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#13221c] mt-1">
            {page.keyword} — Protocol, Insights &amp; Preparation
          </h2>
          <p className="text-sm text-[#4b5c54] mt-2 leading-relaxed">{page.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {page.sections.map((sec) => (
            <article key={sec.heading} className="rounded-2xl bg-white border border-[#dde4da] p-5 shadow-sm space-y-2">
              <h3 className="text-base font-black text-[#13221c] leading-snug">{sec.heading}</h3>
              <p className="text-xs sm:text-sm text-[#4b5c54] leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white border border-[#dde4da] p-5 space-y-2.5">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#115e59]">
              Who Should Book {page.keyword}
            </h3>
            <ul className="space-y-1.5">
              {page.whoShouldBook.map((item) => (
                <li key={item} className="text-xs sm:text-sm text-[#4b5c54] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#115e59] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white border border-[#dde4da] p-5 space-y-2.5">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#c2410c]">
              Preparation &amp; Cycle Timing Rules
            </h3>
            <ul className="space-y-1.5">
              {page.preparation.map((item) => (
                <li key={item} className="text-xs sm:text-sm text-[#4b5c54] flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#c2410c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Serial Follicular Milestone Tracker */}
      <section className="bg-[#0f241e] text-white py-14 border-y border-[#284d42]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#fdba74] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visual Cycle Roadmap</span>
            </p>
            <h2 className="text-2xl sm:text-4xl font-black mt-1">
              How a <span className="text-[#99f6e4]">Follicular Study</span> Tracks Ovulation
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FOLLICLE_MILESTONE_VISITS.map((v) => (
              <div
                key={v.visit}
                className="rounded-2xl bg-[#18352d] border border-[#284d42] p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-[#fdba74]">{v.visit}</span>
                  <span className="text-[#99f6e4]">{v.day}</span>
                </div>
                <h3 className="text-base font-black text-white">{v.phase}</h3>
                <div className="w-full h-1.5 rounded-full bg-[#0f241e] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#99f6e4] to-[#fdba74]"
                    style={{ width: `${v.progressPct}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-[#0f241e] p-2">
                    <div className="text-[9px] font-mono uppercase text-teal-200/75">Follicle</div>
                    <div className="text-xs font-bold text-white mt-0.5">{v.size}</div>
                  </div>
                  <div className="rounded-lg bg-[#0f241e] p-2">
                    <div className="text-[9px] font-mono uppercase text-teal-200/75">Lining (ET)</div>
                    <div className="text-xs font-bold text-[#99f6e4] mt-0.5">{v.lining}</div>
                  </div>
                </div>
                <p className="text-xs text-teal-50/85 leading-relaxed">{v.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Clinical Pillars Overview Cards */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
            Integrated Reproductive Care
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#13221c]">
            Three Women&apos;s Health &amp; Fertility Pillars
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {FERTILITY_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => {
                setSelectedPillar(pillar.id);
                document.getElementById('fertility-directory')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group rounded-2xl bg-white border border-[#dde4da] hover:border-[#115e59] overflow-hidden text-left transition hover:shadow-md flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#dde4da]">
                <Image
                  src={pillar.bannerImage}
                  alt={pillar.bannerAlt}
                  width={640}
                  height={400}
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                  quality={75}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#115e59]">
                      {pillar.code} · {pillar.count} Services
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${pillar.accentPill}`}>
                      {pillar.qualityBadge}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-[#13221c] group-hover:text-[#115e59]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#4b5c54] leading-relaxed">{pillar.overview}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c2410c] pt-2 border-t border-[#f2f5f0]">
                  Filter {pillar.count} Services <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Filterable 11-Service Directory */}
      <section id="fertility-directory" className="max-w-7xl mx-auto px-4 md:px-8 scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
              6 Canonical Pillars · 11 Consolidated Services
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#13221c]">
              Women&apos;s Health &amp; Fertility Directory
            </h2>
          </div>
          <span className="font-mono text-xs text-[#4b5c54]">
            Showing <strong className="text-[#13221c]">{filteredServices.length}</strong> of {services.length} services
          </span>
        </div>

        <div className="rounded-2xl bg-white border border-[#dde4da] p-4 space-y-3 shadow-sm">
          <div className="relative">
            <Search className="w-4 h-4 text-[#115e59] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search fertility and women's health services"
              value={directoryQuery}
              onChange={(e) => setDirectoryQuery(e.target.value)}
              placeholder="Search Follicular Study, Ovulation, AFC, PCOS, HSG Test, SSG Test..."
              className="w-full min-h-[44px] pl-10 pr-9 rounded-xl bg-[#faf9f5] border border-[#dde4da] text-sm text-[#13221c] focus:outline-none focus:ring-2 focus:ring-[#115e59]"
            />
            {directoryQuery && (
              <button
                type="button"
                onClick={() => setDirectoryQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4b5c54] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedPillar('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-[#115e59] text-white border-[#115e59]'
                  : 'bg-[#faf9f5] text-[#4b5c54] border-[#dde4da] hover:border-[#115e59]'
              }`}
            >
              All Services ({services.length})
            </button>
            {FERTILITY_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  selectedPillar === pillar.id
                    ? 'bg-[#115e59] text-white border-[#115e59]'
                    : 'bg-[#faf9f5] text-[#4b5c54] border-[#dde4da] hover:border-[#115e59]'
                }`}
              >
                {pillar.shortLabel}
              </button>
            ))}
            {(selectedPillar !== 'all' || directoryQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedPillar('all');
                  setDirectoryQuery('');
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#c2410c] px-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((svc) => {
            const methodMeta = METHOD_BADGE[svc.scanMethod];
            return (
              <article
                key={svc.slug}
                className="group rounded-2xl bg-white border border-[#dde4da] hover:border-[#115e59] hover:shadow-md transition overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#dde4da]">
                  <Image
                    src={svc.image}
                    alt={svc.imageAlt}
                    width={400}
                    height={250}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                    quality={75}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] font-bold text-[#4b5c54]">{svc.code}</span>
                      <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${methodMeta.style}`}>
                        {svc.radiationFree ? 'Zero Radiation' : 'Low-Dose X-Ray'}
                      </span>
                    </div>
                    <Link prefetch={false} href={svc.href} className="block">
                      <h3 className="text-base font-black text-[#13221c] group-hover:text-[#115e59]">
                        {svc.name}
                      </h3>
                    </Link>
                    <p className="text-xs font-medium text-[#c2410c] mt-0.5">{svc.tagline}</p>
                    <p className="text-xs text-[#4b5c54] mt-2 leading-relaxed line-clamp-3">
                      {svc.shortDesc}
                    </p>
                  </div>
                  <div className="space-y-3 pt-3 border-t border-[#f2f5f0]">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#4b5c54]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#115e59]" />
                        {svc.examDuration}
                      </span>
                      <span className="font-bold text-[#13221c]">{svc.priceHint}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <Link
                        prefetch={false}
                        href={svc.href}
                        className="min-h-[38px] px-2 rounded-lg bg-[#faf9f5] hover:bg-[#f2f5f0] border border-[#dde4da] text-[#13221c] text-[11px] font-semibold inline-flex items-center justify-center gap-1"
                      >
                        <span>Page</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDrawerService(svc)}
                        className="min-h-[38px] px-2 rounded-lg bg-[#faf9f5] hover:bg-[#f2f5f0] border border-[#dde4da] text-[#13221c] text-[11px] font-semibold cursor-pointer"
                      >
                        Protocol
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openBooking(svc.name, svc.pillarId === 'cycle-ovulation' ? 'cycle' : 'single')
                        }
                        className="min-h-[38px] px-2 rounded-lg bg-[#115e59] hover:bg-[#0f4c48] text-white text-[11px] font-bold cursor-pointer"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* HSG vs SSG Comparison Matrix */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2410c]">
            Day 7–10 Tubal Patency Choice
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#13221c] leading-tight">
            HSG Test vs SSG Test: Which Fits You?
          </h2>
          <p className="text-sm text-[#4b5c54] leading-relaxed">
            Both tests verify open fallopian tubes safely strictly between Cycle Days 7 and 10. Compare digital X-ray HSG against radiation-free warm-saline SSG side by side.
          </p>
          <div className="rounded-2xl overflow-hidden border border-[#dde4da] shadow-md">
            <Image
              src={FERTILITY_IMAGES.hsgSsgSuite}
              alt="Clean modern diagnostic suite for gentle HSG and SSG tubal patency tests"
              width={640}
              height={360}
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
              quality={75}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              prefetch={false}
              href="/services/womens-fertility/ssg-test"
              className="px-4 py-2.5 rounded-xl bg-[#115e59] text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              Explore SSG Test <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              prefetch={false}
              href="/services/womens-fertility/hsg-test"
              className="px-4 py-2.5 rounded-xl bg-white border border-[#dde4da] text-[#13221c] text-xs font-bold inline-flex items-center gap-1.5"
            >
              Explore HSG Test <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            {guide && (
              <Link
                prefetch={false}
                href={`/guides/${guide.slug}`}
                className="px-4 py-2.5 rounded-xl bg-[#f0fdfa] border border-[#99f6e4] text-[#115e59] text-xs font-bold inline-flex items-center gap-1.5"
              >
                Full 14-Row Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
        <div className="lg:col-span-7 overflow-x-auto rounded-2xl border border-[#dde4da] shadow-sm bg-white">
          <table className="w-full min-w-[520px] text-left border-collapse">
            <thead>
              <tr className="bg-[#0f241e] text-white text-xs font-mono uppercase tracking-wider">
                <th className="py-4 px-5">Factor</th>
                <th className="py-4 px-5 text-[#fdba74]">HSG Test (X-Ray)</th>
                <th className="py-4 px-5 bg-[#115e59]">SSG Test (Saline) ★</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dde4da] text-sm">
              {HSG_VS_SSG_ROWS.map((row) => (
                <tr key={row.factor} className="bg-white hover:bg-[#faf9f5]">
                  <td className="py-3.5 px-5 font-bold text-[#13221c]">{row.factor}</td>
                  <td className="py-3.5 px-5 text-[#4b5c54]">{row.hsg}</td>
                  <td className="py-3.5 px-5 font-semibold text-[#115e59] bg-[#f0fdfa]/60">{row.ssg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4 Curated Fertility Packages */}
      <section id="packages" className="max-w-7xl mx-auto px-4 md:px-8 scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#115e59]">
              Transparent Care Bundles
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#13221c]">
              Curated Fertility &amp; Cycle Packages
            </h2>
          </div>
          <span className="text-xs font-mono text-[#c2410c]">Female MD Led · Instant Specialist Relay</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.id}
              id={`package-${pkg.id}`}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-5 ${
                idx === 0
                  ? 'bg-[#0f241e] text-white border-[#284d42] shadow-xl'
                  : 'bg-white text-[#13221c] border-[#dde4da] shadow-sm'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      idx === 0
                        ? 'bg-[#c2410c] text-white'
                        : 'bg-[#f0fdfa] text-[#115e59] border border-[#99f6e4]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <span className={`text-[10px] font-mono ${idx === 0 ? 'text-[#fdba74]' : 'text-[#c2410c]'}`}>
                    {pkg.window}
                  </span>
                </div>
                <h3 className="text-base font-black leading-snug">{pkg.title}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black">{pkg.price}</span>
                  <span className={`text-xs line-through ${idx === 0 ? 'text-teal-200/60' : 'text-slate-400'}`}>
                    {pkg.mrp}
                  </span>
                </div>
                <p className={`text-[11px] font-mono ${idx === 0 ? 'text-[#99f6e4]' : 'text-[#115e59]'}`}>
                  {pkg.method}
                </p>
                <p className={`text-xs leading-relaxed ${idx === 0 ? 'text-teal-50/85' : 'text-[#4b5c54]'}`}>
                  {pkg.idealFor}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-current/10">
                  {pkg.includes.map((line) => (
                    <li key={line} className="text-xs flex items-start gap-2">
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${idx === 0 ? 'text-[#fdba74]' : 'text-[#115e59]'}`}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openBooking(pkg.bookingName, pkg.mode)}
                className={`w-full min-h-[44px] rounded-xl text-xs font-bold transition cursor-pointer ${
                  idx === 0
                    ? 'bg-[#c2410c] hover:bg-[#9a3412] text-white'
                    : 'bg-[#115e59] hover:bg-[#0f4c48] text-white'
                }`}
              >
                Book Package
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Comfort & Cycle-Prep Guides */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2410c]">
              Calm, Prepared Visits
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#13221c]">
              Six Fertility Comfort &amp; Prep Guides
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FERTILITY_PREP_CARDS.map((card) => (
              <div key={card.code} className="rounded-xl bg-white border border-[#dde4da] p-4 flex flex-col justify-between gap-2 shadow-sm">
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#115e59]">{card.code}</span>
                  <h3 className="text-sm font-black text-[#13221c] mt-1">{card.title}</h3>
                  <p className="text-xs text-[#4b5c54] mt-1 leading-relaxed">{card.desc}</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#c2410c] self-end opacity-75" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-[#dde4da] shadow-md">
            <Image
              src={FERTILITY_IMAGES.cycleConsult}
              alt="Warm female physician advising couple in private fertility room"
              width={640}
              height={400}
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
              quality={75}
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#dde4da] shadow-sm">
            <Image
              src={FERTILITY_IMAGES.wellnessLounge}
              alt="Peaceful botanical women's health reception sanctuary"
              width={640}
              height={360}
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
              quality={75}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </div>
      </section>

      <FertilityTrustSections
        trust={trust}
        pillarFaqs={page.faqs}
        onOpenBooking={openBooking}
        onSelectCert={setSelectedCert}
        onSelectAward={setSelectedAward}
      />

      <FertilityBookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultServiceName={bookingServiceName}
        defaultMode={bookingMode}
        defaultLocation={locationContext?.locationName}
        defaultPincode={locationContext?.pincode}
      />
      <FertilityProtocolDrawer
        service={drawerService}
        onClose={() => setDrawerService(null)}
        onBookService={(svc) =>
          openBooking(svc.name, svc.pillarId === 'cycle-ovulation' ? 'cycle' : 'single')
        }
      />
      <CertificateLightbox cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <AwardLightbox award={selectedAward} onClose={() => setSelectedAward(null)} />
    </div>
  );
}
