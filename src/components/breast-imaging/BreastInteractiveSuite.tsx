'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartHandshake,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BIRADS_CATEGORIES,
  BREAST_DENSITY_GRADES,
  BREAST_PILLARS,
  COMFORT_FIRST_STEPS,
  HERO_AGE_GUIDES,
  MODALITY_BADGE,
  MODALITY_COMPARISON_ROWS,
  type BreastPageData,
  type BreastServiceItem,
} from '@/config/breast-imaging';
import BreastBookingModal from './BreastBookingModal';
import { BreastProtocolDrawer } from './BreastDetailModals';
import BreastTrustSections from './BreastTrustSections';

interface BreastInteractiveSuiteProps {
  data: BreastPageData;
}

const BIRADS_TONE: Record<string, string> = {
  slate: 'bg-slate-100 text-slate-800 border-slate-300',
  teal: 'bg-teal-50 text-[#0f766e] border-teal-200',
  amber: 'bg-amber-50 text-amber-900 border-amber-200',
  rose: 'bg-rose-50 text-rose-800 border-rose-200',
  plum: 'bg-[#fdf2f8] text-[#831843] border-[#fbcfe8]',
};

export default function BreastInteractiveSuite({ data }: BreastInteractiveSuiteProps) {
  const { page, packages, services, trust, locationContext } = data;

  const [ageGuideId, setAgeGuideId] = useState(HERO_AGE_GUIDES[1].id);
  const [pillarFilter, setPillarFilter] = useState<string>(page.defaultPillarId || 'all');
  const [query, setQuery] = useState('');
  const [activeBiradsIdx, setActiveBiradsIdx] = useState(1);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [drawerService, setDrawerService] = useState<BreastServiceItem | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingName, setBookingName] = useState(packages[0]?.bookingName || page.keyword);
  const [bookingMode, setBookingMode] = useState<'screening' | 'diagnostic'>('screening');

  const openBooking = (name: string, mode: 'screening' | 'diagnostic' = 'screening') => {
    setBookingName(name);
    setBookingMode(mode);
    setBookingOpen(true);
  };

  const activeAgeGuide = HERO_AGE_GUIDES.find((g) => g.id === ageGuideId) ?? HERO_AGE_GUIDES[0];
  const activeBirads = BIRADS_CATEGORIES[activeBiradsIdx] ?? BIRADS_CATEGORIES[0];

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (pillarFilter !== 'all' && s.pillarId !== pillarFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q)
      );
    });
  }, [services, pillarFilter, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8 space-y-12">
      {/* Quick Answer AEO Card */}
      <section
        id="quick-answer"
        className="rounded-[2rem] bg-white/95 border border-[#fbcfe8] p-6 sm:p-8 shadow-sm space-y-3"
      >
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-wider text-[#be185d]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{page.eyebrow}</span>
        </div>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
          {page.quickAnswer}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold">
          <span className="px-3 py-1 rounded-full bg-[#fdf2f8] text-[#be185d] border border-[#fbcfe8]">
            100% Female-Led Private Wing
          </span>
          <span className="px-3 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200">
            Strictly In-Center · AERB Low-Dose
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
            ACR BI-RADS 0–6 &amp; Density A–D
          </span>
        </div>
      </section>

      {/* 4 Curated Women's Breast Screening Packages */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
              Transparent In-Center Tariffs
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Curated Women’s Breast Screening Packages
            </h2>
          </div>
          <span className="text-xs font-bold text-[#0f766e]">
            Same-day encrypted ACR BI-RADS PDF + film pack
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`package-${pkg.id}`}
              className="rounded-2xl bg-white/95 border border-[#ead9df] hover:border-[#be185d] overflow-hidden shadow-sm flex flex-col transition"
            >
              <div className="relative h-36 bg-[#fdf2f8]">
                <Image
                  src={pkg.imageUrl}
                  alt={pkg.imageAlt}
                  width={640}
                  height={400}
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                  quality={75}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#831843]/95 text-white text-[10px] font-black">
                  {pkg.badge}
                </span>
                {pkg.discountBadge && (
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#0f766e] text-white text-[10px] font-black">
                    {pkg.discountBadge}
                  </span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col gap-3">
                <div>
                  <div className="text-[10px] font-mono text-[#5a4552]">{pkg.code} · {pkg.duration}</div>
                  <h3 className="text-sm font-black text-slate-950 leading-snug mt-0.5">
                    {pkg.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#0f766e] mt-0.5">{pkg.modality}</p>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#be185d]">{pkg.price}</span>
                  <span className="text-xs line-through text-slate-400">{pkg.mrp}</span>
                </div>
                <ul className="space-y-1 flex-1">
                  {pkg.includes.slice(0, 4).map((item) => (
                    <li key={item} className="text-[11px] text-[#5a4552] flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking(pkg.bookingName, pkg.mode)}
                  className="w-full min-h-[40px] rounded-xl bg-[#be185d] hover:bg-[#831843] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Private Suite</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Age & Life-Stage Finder (4 Profiles) */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#0f766e]">
            Personal Guidance
          </span>
          <h2 className="text-2xl font-black text-slate-950">
            Which Breast Imaging Scan Fits Your Age &amp; Stage?
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {HERO_AGE_GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setAgeGuideId(g.id)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold border transition cursor-pointer ${
                ageGuideId === g.id
                  ? 'bg-[#be185d] text-white border-[#be185d]'
                  : 'bg-[#fdf9fa] text-slate-800 border-[#ead9df] hover:border-[#be185d]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#fdf2f8] border border-[#fbcfe8] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[#be185d] border border-[#fbcfe8] text-[10px] font-black">
              {activeAgeGuide.badge}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#831843]">{activeAgeGuide.title}</h3>
            <p className="text-xs sm:text-sm text-[#5a4552] leading-relaxed">{activeAgeGuide.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {activeAgeGuide.recommendedSlugs.map((slug) => {
              const svc = services.find((s) => s.slug === slug);
              if (!svc) return null;
              return (
                <Link
                  prefetch={false}
                  key={slug}
                  href={svc.href}
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#831843] hover:text-white border border-[#fbcfe8] text-xs font-extrabold text-[#831843] inline-flex items-center gap-1 transition"
                >
                  <span>{svc.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable 10-Service Breast Imaging Directory */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
              Complete Modality Catalog
            </span>
            <h2 className="text-2xl font-black text-slate-950">
              All 10 Breast Imaging &amp; Mammography Services
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Search breast imaging services"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search DBT, sono, screening..."
              className="w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-[#fdf9fa] border border-[#ead9df] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#be185d]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPillarFilter('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              pillarFilter === 'all'
                ? 'bg-[#831843] text-white border-[#831843]'
                : 'bg-[#fdf9fa] text-slate-700 border-[#ead9df]'
            }`}
          >
            All ({services.length})
          </button>
          {BREAST_PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPillarFilter(p.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                pillarFilter === p.id
                  ? 'bg-[#831843] text-white border-[#831843]'
                  : 'bg-[#fdf9fa] text-slate-700 border-[#ead9df]'
              }`}
            >
              {p.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((svc) => {
            const mod = MODALITY_BADGE[svc.modalityType];
            return (
              <article
                key={svc.slug}
                className="rounded-2xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] p-4 flex flex-col justify-between gap-3 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-[#5a4552]">{svc.code}</span>
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${mod.style}`}>
                      {svc.radiationFree ? 'Zero Radiation' : 'Low-Dose'}
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-slate-950">{svc.name}</h3>
                  <p className="text-xs text-[#5a4552] leading-snug">{svc.shortDesc}</p>
                </div>
                <div className="space-y-2.5 pt-2 border-t border-[#ead9df]">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 text-[#5a4552]">
                      <Clock className="w-3 h-3 text-[#be185d]" /> {svc.examDuration}
                    </span>
                    <span className="font-black text-[#0f766e]">{svc.priceHint}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setDrawerService(svc)}
                      className="flex-1 min-h-[36px] rounded-lg bg-white hover:bg-[#fdf2f8] border border-[#ead9df] text-[11px] font-bold text-[#831843] cursor-pointer"
                    >
                      Protocol Drawer
                    </button>
                    <Link
                      prefetch={false}
                      href={svc.href}
                      className="min-h-[36px] px-3 rounded-lg bg-[#be185d] hover:bg-[#831843] text-white text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      Pillar <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2D Digital vs 3D DBT vs Sonomammography Matrix */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
              Side-by-Side Comparison
            </span>
            <h2 className="text-2xl font-black text-slate-950">
              2D Digital Mammography vs 3D DBT vs Sonomammography
            </h2>
          </div>
          <Link
            prefetch={false}
            href="/guides/2d-digital-mammography-vs-3d-dbt-vs-sonomammography"
            className="text-xs font-extrabold text-[#be185d] hover:text-[#0f766e] inline-flex items-center gap-1"
          >
            Full 14-Dimension Guide <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#ead9df]">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#831843] text-white text-xs">
                <th className="p-3.5 font-black">Comparison Dimension</th>
                <th className="p-3.5 font-black">2D Digital (FFDM)</th>
                <th className="p-3.5 font-black">3D Mammography (DBT)</th>
                <th className="p-3.5 font-black">Sonomammography</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ead9df] text-xs">
              {MODALITY_COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fdf9fa]'}>
                  <td className="p-3.5 font-bold text-slate-900">{row.feature}</td>
                  <td className="p-3.5 text-[#5a4552]">{row.ffdm}</td>
                  <td className="p-3.5 font-semibold text-[#831843]">{row.dbt}</td>
                  <td className="p-3.5 font-semibold text-[#0f766e]">{row.sono}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive ACR BI-RADS 0–6 Explorer & Density A–D Meters */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
              Global Reporting Standard
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950">
              Interactive ACR BI-RADS 0–6 Score Explorer
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {BIRADS_CATEGORIES.map((b, idx) => (
              <button
                key={b.code}
                type="button"
                onClick={() => setActiveBiradsIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition cursor-pointer ${
                  idx === activeBiradsIdx
                    ? 'bg-[#831843] text-white border-[#831843]'
                    : 'bg-[#fdf9fa] text-slate-700 border-[#ead9df] hover:border-[#be185d]'
                }`}
              >
                {b.code}
              </button>
            ))}
          </div>

          <div className={`rounded-2xl border p-5 space-y-2 ${BIRADS_TONE[activeBirads.tone]}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-black">{activeBirads.code}: {activeBirads.label}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-[10px] font-extrabold">
                {activeBirads.meaning}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">{activeBirads.detail}</p>
            <div className="text-xs font-bold pt-2 border-t border-current/15">
              Recommended Next Step: {activeBirads.nextStep}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#0f766e]">
              ACR Breast Density
            </span>
            <h2 className="text-xl font-black text-slate-950">Grades A–D Tissue Guide</h2>
          </div>
          <div className="space-y-3">
            {BREAST_DENSITY_GRADES.map((g) => (
              <div key={g.grade} className="rounded-xl bg-[#fdf9fa] border border-[#ead9df] p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-black text-slate-950">{g.grade}: {g.title}</span>
                  <span className="text-[10px] font-bold text-[#be185d]">{g.share}</span>
                </div>
                <div className="h-2 rounded-full bg-[#ead9df] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#be185d] to-[#0f766e]"
                    style={{ width: `${g.fillPct}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#5a4552] leading-snug">{g.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Comfort-First Standards */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-5 h-5 text-[#be185d]" />
          <h2 className="text-2xl font-black text-slate-950">6 Comfort-First Visit Standards</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMFORT_FIRST_STEPS.map((step) => (
            <div key={step.code} className="rounded-2xl border border-[#ead9df] bg-[#fdf9fa] p-4 space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-[#be185d]">{step.code}</span>
              <h3 className="text-sm font-black text-slate-950">{step.title}</h3>
              <p className="text-xs text-[#5a4552] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical Pillar Sections & Prep */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {page.sections.map((sec) => (
          <article
            key={sec.heading}
            className="rounded-2xl bg-white/95 border border-[#ead9df] p-5 shadow-sm space-y-2"
          >
            <h2 className="text-base font-black text-[#831843]">{sec.heading}</h2>
            <p className="text-xs sm:text-sm text-[#5a4552] leading-relaxed">{sec.body}</p>
          </article>
        ))}
      </section>

      {/* Trust Sections: Sanctuary Walkthrough, Female MDs, Certs, Awards, Testimonials, References */}
      <BreastTrustSections trust={trust} />

      {/* FAQs */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#0f766e]" />
          <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
        </div>
        <div className="divide-y divide-[#ead9df]">
          {page.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-black text-slate-950">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#be185d] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-[#5a4552] leading-relaxed mt-2 pr-6">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <BreastProtocolDrawer
        service={drawerService}
        onClose={() => setDrawerService(null)}
        onBookService={(svc) => openBooking(svc.name, svc.pillarId === 'screening-diagnostics' ? 'diagnostic' : 'screening')}
      />

      {bookingOpen && (
        <BreastBookingModal
          key={`${bookingName}-${bookingMode}`}
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
          defaultServiceName={bookingName}
          defaultMode={bookingMode}
          defaultLocation={locationContext?.locationName || locationContext?.regionName}
        />
      )}
    </div>
  );
}
