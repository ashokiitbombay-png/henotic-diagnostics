'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  FileText,
  FlaskConical,
  Search,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Thermometer,
} from 'lucide-react';
import {
  HOME_COLLECTION_STEPS,
  PATHOLOGY_CATEGORIES,
  PRE_ANALYTICAL_PREP_RULES,
  SIX_SIGMA_QA_PILLARS,
  SMART_REPORT_PREVIEWS,
  SPECIMEN_TUBE_GUIDES,
  SYMPTOM_TRIAGE_PROFILES,
  TUBE_META,
  type PathologyAward,
  type PathologyCertificate,
  type PathologyPageData,
  type PathologyServiceItem,
} from '@/config/pathology-test';
import { PathologyBookingModal } from './PathologyBookingModal';
import {
  PathologyAwardLightbox,
  PathologyCertLightbox,
  PathologyProtocolDrawer,
} from './PathologyDetailModals';
import PathologyTrustSections from './PathologyTrustSections';

interface PathologyInteractiveSuiteProps {
  data: PathologyPageData;
}

const STATUS_BADGE_MAP: Record<'optimal' | 'borderline' | 'attention', string> = {
  optimal: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  borderline: 'bg-amber-50 text-amber-800 border-amber-200',
  attention: 'bg-rose-50 text-rose-800 border-rose-200',
};

export default function PathologyInteractiveSuite({ data }: PathologyInteractiveSuiteProps) {
  const { page, packages, services, trust, locationContext } = data;

  const [selectedTriageId, setSelectedTriageId] = useState(SYMPTOM_TRIAGE_PROFILES[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [fastingFilter, setFastingFilter] = useState<'all' | 'fasting' | 'non-fasting'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [reportIdx, setReportIdx] = useState(0);

  const [activeService, setActiveService] = useState<PathologyServiceItem | null>(null);
  const [activeCert, setActiveCert] = useState<PathologyCertificate | null>(null);
  const [activeAward, setActiveAward] = useState<PathologyAward | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingName, setBookingName] = useState(page.keyword);
  const [bookingMode, setBookingMode] = useState<'home' | 'walkin'>('home');

  const openBooking = (name: string, mode: 'home' | 'walkin' = 'home') => {
    setBookingName(name);
    setBookingMode(mode);
    setBookingOpen(true);
  };

  const activeTriage =
    SYMPTOM_TRIAGE_PROFILES.find((t) => t.id === selectedTriageId) || SYMPTOM_TRIAGE_PROFILES[0];

  const triageServices = useMemo(
    () =>
      activeTriage.recommendedSlugs
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s): s is PathologyServiceItem => Boolean(s)),
    [activeTriage, services],
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((svc) => {
      if (selectedCategory !== 'all' && svc.categoryId !== selectedCategory) return false;
      if (fastingFilter === 'fasting' && !svc.fastingRequired) return false;
      if (fastingFilter === 'non-fasting' && svc.fastingRequired) return false;
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.parametersMeasured.some((p) => p.toLowerCase().includes(q)) ||
        svc.specimenType.toLowerCase().includes(q)
      );
    });
  }, [services, selectedCategory, fastingFilter, searchQuery]);

  const activeReport = SMART_REPORT_PREVIEWS[reportIdx] || SMART_REPORT_PREVIEWS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8 space-y-12">
      {/* 1. Quick Answer Box (AEO / Voice / Speakable) */}
      <section
        id="quick-answer"
        className="rounded-[2rem] bg-white/95 border border-rose-200 p-5 sm:p-7 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div className="space-y-2 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#9f1239] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1">
              {page.startingPriceLabel}
            </span>
            <span className="rounded-full bg-teal-50 text-teal-900 border border-teal-200 text-[10px] font-black uppercase tracking-wider px-3 py-1">
              {page.eyebrow}
            </span>
          </div>
          <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
            {page.quickAnswer}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openBooking(page.keyword, 'home')}
            className="rounded-xl bg-gradient-to-r from-[#881337] to-[#9f1239] hover:from-[#9f1239] hover:to-[#be123c] text-white text-xs font-black px-5 py-3 shadow-sm cursor-pointer whitespace-nowrap"
          >
            Book Home Blood Collection
          </button>
          <a
            href="#book-pathology-test"
            className="rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-[#881337] text-xs font-black px-5 py-2.5 text-center whitespace-nowrap"
          >
            Quick Callback Form
          </a>
        </div>
      </section>

      {/* 2. Featured Preventive Lab Packages */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#9f1239]">
              High-Value Preventive Lab Bundles
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Featured Pathology Packages — Same-Day MD Reports
            </h2>
          </div>
          <span className="text-xs font-bold text-teal-800">
            Free 24/7 Home Sample Collection · Barcode LIMS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`package-${pkg.id}`}
              className="rounded-3xl bg-white/95 border border-rose-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div className="aspect-[16/10] bg-slate-900 relative overflow-hidden">
                <Image src={pkg.imageUrl} alt={pkg.imageAlt} width={640} height={400} sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px" quality={75} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 rounded-full bg-[#881337]/90 text-amber-200 text-[10px] font-black px-2.5 py-1">
                  {pkg.badge}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-teal-700 text-white text-[10px] font-black px-2.5 py-1">
                  {pkg.discountBadge}
                </span>
              </div>
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
                  <h3 className="text-base font-black text-slate-950 leading-snug">{pkg.title}</h3>
                  <p className="text-[11px] font-bold text-[#9f1239] mt-0.5">{pkg.params}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-700">
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5">
                    {pkg.fasting}
                  </span>
                  <span className="rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5">
                    {pkg.tat}
                  </span>
                </div>
                <ul className="space-y-1 flex-1">
                  {pkg.includes.slice(0, 5).map((item) => (
                    <li key={item} className="text-[11px] text-slate-700 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-slate-950">₹{pkg.price}</span>
                    <span className="text-xs text-slate-400 line-through">₹{pkg.mrp}</span>
                    <span className="text-[10px] font-black text-emerald-700 ml-auto">
                      Save ₹{pkg.savings}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking(pkg.bookingName, pkg.visitMode)}
                    className="w-full rounded-xl bg-gradient-to-r from-[#881337] to-[#9f1239] hover:from-[#9f1239] hover:to-[#be123c] text-white text-xs font-black py-2.5 cursor-pointer"
                  >
                    Book This Package
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Symptom Triage Explorer */}
      <section className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-teal-700 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Clinical Finder
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Not Sure Which Blood Test to Book? Filter by Symptom
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {SYMPTOM_TRIAGE_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSelectedTriageId(profile.id)}
              className={`rounded-full px-3.5 py-2 text-xs font-black border cursor-pointer transition ${
                selectedTriageId === profile.id
                  ? 'bg-[#881337] text-white border-[#881337] shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300'
              }`}
            >
              {profile.badge}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-rose-50/80 via-white to-teal-50/70 border border-rose-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black text-slate-950">{activeTriage.title}</h3>
              <p className="text-xs text-slate-700 mt-0.5">{activeTriage.summary}</p>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] font-black shrink-0">
              <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1">
                {activeTriage.fastingSummary}
              </span>
              <span className="rounded-full bg-teal-100 text-teal-900 px-3 py-1">
                {activeTriage.badge}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {triageServices.map((svc) => (
              <div
                key={svc.id}
                className="rounded-2xl bg-white border border-slate-200 p-3.5 flex flex-col gap-2"
              >
                <span className="text-[10px] font-black text-[#9f1239]">{svc.code}</span>
                <p className="text-sm font-black text-slate-950">{svc.name}</p>
                <p className="text-[11px] text-slate-600 line-clamp-2 flex-1">{svc.shortDesc}</p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs font-black text-teal-800">{svc.priceHint}</span>
                  <button
                    type="button"
                    onClick={() => setActiveService(svc)}
                    className="text-[11px] font-black text-[#9f1239] hover:underline cursor-pointer"
                  >
                    Protocol →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full 24-Test Directory (Category Tabs + Fasting Toggle + Search + Tube Badges) */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#9f1239]">
              Complete NABL Test Directory · 24 Blood, Urine, Stool &amp; Fever Tests
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Browse Protocols, Vacutainer Tubes &amp; Fasting Rules
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Search pathology lab tests"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CBC, TSH, Dengue, Vitamin D..."
                className="w-full sm:w-64 rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#9f1239]"
              />
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              {(['all', 'fasting', 'non-fasting'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFastingFilter(mode)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-black cursor-pointer transition ${
                    fastingFilter === mode
                      ? 'bg-[#881337] text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {mode === 'all' ? 'All' : mode === 'fasting' ? 'Fasting' : 'No Fast'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-black border cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-teal-800 text-white border-teal-800'
                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
            }`}
          >
            All Tests ({services.length})
          </button>
          {PATHOLOGY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-black border cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-teal-800 text-white border-teal-800'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
              }`}
            >
              {cat.shortLabel} ({cat.count})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((svc) => {
            const tube = TUBE_META[svc.tubeColor];
            return (
              <article
                key={svc.id}
                className="rounded-3xl bg-white/95 border border-slate-200 hover:border-rose-300 overflow-hidden shadow-sm transition flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-900 relative overflow-hidden">
                  <Image src={svc.image} alt={svc.imageAlt} width={400} height={250} sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px" quality={75} className="w-full h-full object-cover" />
                  <span
                    className={`absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-black backdrop-blur-sm ${tube.badgeClass}`}
                  >
                    <span className={`w-2 h-2 rounded-full ${tube.capClass}`} />
                    {tube.label}
                  </span>
                  <span
                    className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                      svc.fastingRequired
                        ? 'bg-amber-500 text-white'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {svc.fastingRequired ? 'Fasting' : 'No Fast'}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-black text-slate-500">{svc.code}</span>
                      <h3 className="text-base font-black text-slate-950">{svc.name}</h3>
                    </div>
                    <span className="text-xs font-black text-[#9f1239] shrink-0">
                      {svc.priceHint}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed flex-1">{svc.shortDesc}</p>
                  <div className="flex items-center gap-3 text-[11px] font-bold text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-teal-700" /> {svc.turnaroundTime}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-[#9f1239]" /> Home Pickup
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveService(svc)}
                      className="rounded-xl border border-slate-300 hover:border-rose-300 text-slate-800 text-[11px] font-black py-2 cursor-pointer"
                    >
                      View Protocol
                    </button>
                    <button
                      type="button"
                      onClick={() => openBooking(svc.name, 'home')}
                      className="rounded-xl bg-[#881337] hover:bg-[#9f1239] text-white text-[11px] font-black py-2 cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                  <Link
                    prefetch={false}
                    href={svc.href}
                    className="text-[10px] font-bold text-teal-800 hover:text-[#9f1239] inline-flex items-center gap-1 justify-end"
                  >
                    Canonical Pillar <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        {filteredServices.length === 0 && (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
            No tests match your filter. Try clearing your search or switching to &ldquo;All&rdquo;.
          </div>
        )}
      </section>

      {/* 5. Color-Coded Specimen Tube Guide */}
      <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-[#9f1239] flex items-center gap-1.5">
            <TestTube2 className="w-4 h-4" /> Pre-Analytical Tube Safety Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Closed Vacutainer Tubes Used During Your Blood Draw
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SPECIMEN_TUBE_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-4 h-8 rounded-full shrink-0 shadow-inner"
                  style={{ backgroundColor: guide.capHex }}
                />
                <div>
                  <h3 className="text-sm font-black text-slate-950">{guide.capName}</h3>
                  <p className="text-[11px] font-bold text-slate-500">
                    {guide.code} · {guide.volume} · {guide.fasting}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-800 font-semibold">{guide.tests}</p>
              <p className="text-[11px] text-slate-600">{guide.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Smart Color-Coded Report Previewer */}
      <section className="rounded-[2rem] bg-white/95 border border-teal-200 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700 flex items-center gap-1.5">
              <FileText className="w-4 h-4" /> Digital Smart PDF Preview
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              See How Your Color-Coded MD Report Reads
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SMART_REPORT_PREVIEWS.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setReportIdx(idx)}
                className={`rounded-full px-3 py-1.5 text-xs font-black border cursor-pointer ${
                  reportIdx === idx
                    ? 'bg-teal-800 text-white border-teal-800'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-300'
                }`}
              >
                {r.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
          <div className="bg-slate-950 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-black uppercase text-amber-300 block">
                Sample Preview · {activeReport.sampleId} · {activeReport.panelCode}
              </span>
              <h3 className="text-sm sm:text-base font-black">{activeReport.reportTitle}</h3>
            </div>
            <span className="rounded-full bg-teal-600/30 border border-teal-400/50 text-teal-100 text-[10px] font-black px-3 py-1">
              {activeReport.tatBadge}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-black">
                <tr>
                  <th className="px-4 py-2.5">Parameter</th>
                  <th className="px-4 py-2.5">Result</th>
                  <th className="px-4 py-2.5">Reference Range</th>
                  <th className="px-4 py-2.5">Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeReport.metrics.map((m) => (
                  <tr key={m.analyte}>
                    <td className="px-4 py-2.5">
                      <span className="font-bold text-slate-900 block">{m.analyte}</span>
                      <span className="text-[10px] text-slate-500">{m.note}</span>
                    </td>
                    <td className="px-4 py-2.5 font-black text-slate-950">
                      {m.value} <span className="font-normal text-slate-500">{m.unit}</span>
                      <div className="mt-1 h-1.5 w-24 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            m.status === 'optimal'
                              ? 'bg-emerald-500'
                              : m.status === 'borderline'
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${m.fillPct}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{m.refRange}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase ${STATUS_BADGE_MAP[m.status]}`}
                      >
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-rose-50/50 border-t border-rose-100 px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <p className="text-slate-700">{activeReport.summaryNote}</p>
            <span className="font-black text-[#881337] shrink-0">{activeReport.mdReviewer}</span>
          </div>
        </div>
      </section>

      {/* 7. 4-Step Cold-Chain Workflow + Prep Rules + Six-Sigma QA */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-5 sm:p-7 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-[#9f1239]" /> 4-Step Home Blood Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HOME_COLLECTION_STEPS.map((st) => (
              <div key={st.step} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-[#9f1239]">
                  Step {st.step} · {st.tag}
                </span>
                <h3 className="text-sm font-black text-slate-950">{st.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-white/95 border border-teal-200/80 p-5 sm:p-7 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-700" /> Six-Sigma Quality Assurance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SIX_SIGMA_QA_PILLARS.map((qa) => (
              <div key={qa.code} className="rounded-2xl bg-teal-50/40 border border-teal-100 p-4 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-teal-800">
                  {qa.code}
                </span>
                <h3 className="text-sm font-black text-slate-950">{qa.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{qa.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pre-Analytical Prep Rules */}
      <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-5 sm:p-7 shadow-sm space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-[#9f1239]" /> Pre-Analytical Preparation Rules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PRE_ANALYTICAL_PREP_RULES.map((rule) => (
            <div key={rule.code} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase text-slate-500">{rule.code}</span>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-black ${
                    rule.fasting
                      ? 'bg-amber-50 text-amber-900 border-amber-200'
                      : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  }`}
                >
                  {rule.fasting ? 'Fasting Required' : 'Non-Fasting'}
                </span>
              </div>
              <h3 className="text-sm font-black text-slate-950">{rule.title}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{rule.rule}</p>
              <p className="text-[11px] font-bold text-slate-500">{rule.applies}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Unique Pillar Clinical Sections */}
      <section className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-5 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-[#9f1239] flex items-center gap-1.5">
            <Activity className="w-4 h-4" /> Clinical Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            {page.keyword} — Protocol, Quality &amp; Reporting
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">{page.intro}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {page.sections.map((sec) => (
            <article key={sec.heading} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <h3 className="text-sm font-black text-slate-950">{sec.heading}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-2xl bg-rose-50/60 border border-rose-200 p-4 space-y-2">
            <h3 className="text-sm font-black text-[#881337]">Who Should Book</h3>
            <ul className="space-y-1.5">
              {page.whoShouldBook.map((item) => (
                <li key={item} className="text-xs text-slate-800 flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9f1239] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-teal-50/60 border border-teal-200 p-4 space-y-2">
            <h3 className="text-sm font-black text-teal-950">Preparation Checklist</h3>
            <ul className="space-y-1.5">
              {page.preparation.map((item) => (
                <li key={item} className="text-xs text-slate-800 flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Trust, Carousels, Doctors, Certificates, Awards, Reviews, References & FAQs */}
      <PathologyTrustSections
        trust={trust}
        faqs={page.faqs}
        onSelectCert={setActiveCert}
        onSelectAward={setActiveAward}
      />

      {/* Modals & Drawers */}
      <PathologyProtocolDrawer
        service={activeService}
        onClose={() => setActiveService(null)}
        onBook={openBooking}
      />
      <PathologyCertLightbox cert={activeCert} onClose={() => setActiveCert(null)} />
      <PathologyAwardLightbox award={activeAward} onClose={() => setActiveAward(null)} />
      {bookingOpen && (
        <PathologyBookingModal
          key={`${bookingName}-${bookingMode}`}
          open={bookingOpen}
          initialServiceName={bookingName}
          initialVisitMode={bookingMode}
          initialCity={
            locationContext?.locationName || locationContext?.regionName || 'Navi Mumbai'
          }
          initialPincode={locationContext?.pincode || ''}
          onClose={() => setBookingOpen(false)}
        />
      )}
    </div>
  );
}
