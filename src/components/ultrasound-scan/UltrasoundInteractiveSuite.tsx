'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import {
  MODALITY_COMPARISON_ROWS,
  PREPARATION_PROTOCOLS,
  PRE_SCAN_CHECKLIST,
  REPORTING_STANDARDS,
  SAMPLE_SONOGRAPHY_REPORTS,
  SONOGRAPHY_CATEGORIES,
  SONOGRAPHY_WORKFLOW_STEPS,
  SYMPTOM_MATCHER_SCENARIOS,
  type PrepTag,
  type SonographyServiceItem,
  type UltrasoundAward,
  type UltrasoundCertificate,
  type UltrasoundPageData,
} from '@/config/ultrasound-scan';
import UltrasoundBookingModal from './UltrasoundBookingModal';
import { ServiceDetailModal, TrustLightboxModal } from './UltrasoundDetailModals';
import UltrasoundTrustSections from './UltrasoundTrustSections';

const PREP_FILTERS: Array<'ALL' | PrepTag> = [
  'ALL',
  'No Prep Needed',
  '6–8h Fast',
  'Full Bladder',
  'Fast + Full Bladder',
  'Empty Bladder',
  'Coagulation Profile',
];

export default function UltrasoundInteractiveSuite({ data }: { data: UltrasoundPageData }) {
  const { page, packages, services, trust, locationContext } = data;
  const [selectedCategory, setSelectedCategory] = useState<string>(page.defaultCategoryId || 'all');
  const [selectedPrep, setSelectedPrep] = useState<'ALL' | PrepTag>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScenarioId, setActiveScenarioId] = useState(SYMPTOM_MATCHER_SCENARIOS[0].id);
  const [activeReportId, setActiveReportId] = useState(SAMPLE_SONOGRAPHY_REPORTS[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [detailService, setDetailService] = useState<SonographyServiceItem | null>(null);
  const [previewCert, setPreviewCert] = useState<UltrasoundCertificate | null>(null);
  const [previewAward, setPreviewAward] = useState<UltrasoundAward | null>(null);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    service: string;
    price?: string;
  }>({ open: false, service: page.keyword, price: page.startingPriceLabel });

  const openBooking = (service: string, price?: string) => {
    setBookingState({ open: true, service, price });
  };

  const activeScenario =
    SYMPTOM_MATCHER_SCENARIOS.find((s) => s.id === activeScenarioId) ??
    SYMPTOM_MATCHER_SCENARIOS[0];
  const recommendedServices = useMemo(
    () =>
      activeScenario.recommendedIds
        .map((id) => services.find((s) => s.id === id))
        .filter((s): s is SonographyServiceItem => Boolean(s)),
    [activeScenario, services],
  );

  const activeReport =
    SAMPLE_SONOGRAPHY_REPORTS.find((r) => r.id === activeReportId) ??
    SAMPLE_SONOGRAPHY_REPORTS[0];

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services
      .filter((svc) => {
        if (selectedCategory !== 'all' && svc.categoryId !== selectedCategory) return false;
        if (selectedPrep !== 'ALL' && svc.prepTag !== selectedPrep) return false;
        if (!q) return true;
        return (
          svc.name.toLowerCase().includes(q) ||
          svc.tagline.toLowerCase().includes(q) ||
          svc.summary.toLowerCase().includes(q) ||
          svc.code.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const aHi = page.highlightedServiceIds.includes(a.id) ? 0 : 1;
        const bHi = page.highlightedServiceIds.includes(b.id) ? 0 : 1;
        return aHi - bHi;
      });
  }, [services, selectedCategory, selectedPrep, searchQuery, page.highlightedServiceIds]);

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* AEO Quick Answer + Key Clinical Metrics */}
      <section
        id="quick-answer"
        className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-[11px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" aria-hidden="true" />
            {page.eyebrow}
          </span>
          {page.startingPriceLabel && (
            <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black">
              {page.startingPriceLabel}
            </span>
          )}
        </div>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium max-w-5xl">
          {page.quickAnswer}
        </p>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-5xl">{page.intro}</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {[
            { label: 'Total USG Scans', value: '34 Scans', sub: 'Abdomen, Small Parts & Guided' },
            { label: 'Probe Range', value: '2–18 MHz', sub: 'B-Mode, Harmonic & Doppler' },
            { label: 'MD Report TAT', value: '20–45 Min', sub: 'Printed Plates + WhatsApp PDF' },
            { label: 'Compliance', value: 'PCPNDT Act', sub: 'Female Radiologist Available' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-gradient-to-br from-slate-50 to-purple-50/50 border border-purple-100 p-4"
            >
              <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                {stat.label}
              </p>
              <p className="text-lg sm:text-xl font-black text-slate-950 mt-0.5">{stat.value}</p>
              <p className="text-[11px] text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Featured Sonography Packages */}
      <section className="space-y-6" aria-label="Featured Ultrasound Packages">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
              Transparent Upfront Tariffs
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Featured Ultrasound &amp; Sonography Packages
            </h2>
          </div>
          <a
            href="#book-online"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-700 hover:text-purple-900"
          >
            Jump to Online Booking <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`package-${pkg.id}`}
              className={`rounded-[2rem] bg-white border ${
                pkg.popular ? 'border-purple-400 ring-1 ring-purple-200' : 'border-purple-100'
              } shadow-sm hover:shadow-xl transition flex flex-col overflow-hidden`}
            >
              <div className="relative h-40 overflow-hidden bg-slate-100">
                <Image
                  src={pkg.imageUrl}
                  alt={pkg.imageAlt}
                  width={640}
                  height={400}
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                  quality={75}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/85 text-white text-[10px] font-black uppercase">
                  {pkg.topPillLabel}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                  {pkg.discountBadge}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col gap-3">
                <div>
                  <h3 className="text-base font-black text-slate-950 leading-snug">{pkg.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{pkg.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {pkg.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 text-[10px] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700 flex-1">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xl font-black text-slate-950">₹{pkg.price}</span>
                      <span className="ml-1.5 text-xs text-slate-400 line-through">₹{pkg.mrp}</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500">{pkg.tat}</span>
                  </div>
                  <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-2.5 py-1">
                    Prep: {pkg.prep}
                  </p>
                  <button
                    type="button"
                    onClick={() => openBooking(pkg.title, `₹${pkg.price}`)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 text-white text-xs font-black transition"
                  >
                    Book Scan Slot
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Symptom-to-Scan Matcher (6 Scenarios) */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
            Interactive Clinical Triage Tool
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            Symptom-to-Scan Matcher (6 Scenarios)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Select your primary symptom to see the recommended radiation-free ultrasound scan and exact preparation rule.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SYMPTOM_MATCHER_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveScenarioId(sc.id)}
                className={`text-left rounded-2xl border p-4 transition ${
                  active
                    ? 'bg-gradient-to-br from-purple-700 to-indigo-700 text-white border-purple-700 shadow-md'
                    : 'bg-slate-50/70 text-slate-900 border-slate-200 hover:border-purple-300'
                }`}
              >
                <span
                  className={`text-[10px] font-black uppercase tracking-wider ${
                    active ? 'text-purple-200' : 'text-purple-700'
                  }`}
                >
                  {sc.code} · {sc.tag}
                </span>
                <h3 className="text-sm font-black mt-1 leading-snug">{sc.title}</h3>
                <p
                  className={`text-xs mt-1 line-clamp-2 ${
                    active ? 'text-purple-100' : 'text-slate-600'
                  }`}
                >
                  {sc.desc}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-purple-50/80 border border-purple-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-purple-800">
                Recommended Match · {activeScenario.matchHint}
              </p>
              <p className="text-xs text-slate-700 mt-0.5">
                <strong>Prep Reminder:</strong> {activeScenario.prepReminder}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recommendedServices.map((svc) => (
              <div
                key={svc.id}
                className="rounded-xl bg-white border border-purple-100 p-3.5 flex flex-col gap-2"
              >
                <p className="text-xs font-black text-slate-950">{svc.name}</p>
                <p className="text-[11px] text-slate-500 flex-1">{svc.priceRange} · {svc.tat}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDetailService(svc)}
                    className="text-[11px] font-extrabold text-purple-700 hover:underline"
                  >
                    Protocol
                  </button>
                  <button
                    type="button"
                    onClick={() => openBooking(svc.name, svc.priceRange)}
                    className="ml-auto px-2.5 py-1 rounded-lg bg-purple-700 text-white text-[11px] font-bold hover:bg-purple-800"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 34 Ultrasound & Sonography Directory */}
      <section className="space-y-5" id="all-34-scans">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
              Complete Clinical Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              All 34 Ultrasound &amp; Sonography Scans
            </h2>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search thyroid, KUB, TVS, FNAC..."
              aria-label="Search 34 ultrasound scans"
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition ${
              selectedCategory === 'all'
                ? 'bg-slate-950 text-white border-slate-950'
                : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
            }`}
          >
            All Scans (34)
          </button>
          {SONOGRAPHY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition ${
                selectedCategory === cat.id
                  ? 'bg-purple-700 text-white border-purple-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        {/* Prep Filter Chips */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-[11px] font-black text-slate-500 uppercase mr-1">Prep Filter:</span>
          {PREP_FILTERS.map((pf) => (
            <button
              key={pf}
              type="button"
              onClick={() => setSelectedPrep(pf)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                selectedPrep === pf
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
              }`}
            >
              {pf === 'ALL' ? 'All Prep' : pf}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((svc) => {
            const isHighlighted = page.highlightedServiceIds.includes(svc.id);
            return (
              <article
                key={svc.id}
                className={`rounded-2xl bg-white border ${
                  isHighlighted ? 'border-purple-300 ring-1 ring-purple-100' : 'border-slate-200'
                } shadow-sm hover:shadow-md transition p-4 flex flex-col gap-2.5`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-purple-700">
                      {svc.code} · {svc.prepTag}
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-slate-950 mt-0.5">
                      {svc.name}
                    </h3>
                  </div>
                  <span className="text-[11px] font-black text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-2 py-0.5 shrink-0">
                    {svc.priceRange.split('–')[0].trim()}+
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">{svc.summary}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {svc.tat}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDetailService(svc)}
                      className="font-extrabold text-purple-700 hover:underline"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openBooking(svc.name, svc.priceRange)}
                      className="px-2.5 py-1 rounded-lg bg-purple-700 hover:bg-purple-800 text-white font-bold"
                    >
                      Book
                    </button>
                    <Link
                      prefetch={false}
                      href={svc.href}
                      aria-label={`Open ${svc.name} pillar page`}
                      className="text-slate-400 hover:text-purple-700"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
            No scans matched your current search or preparation filter.{' '}
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedPrep('ALL');
                setSearchQuery('');
              }}
              className="font-black text-purple-700 underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Pillar-Specific Clinical Content Sections */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">
          <div className="space-y-5">
            {page.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-black text-slate-950">{sec.heading}</h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl bg-purple-50/70 border border-purple-100 p-5 space-y-3">
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4" /> Who Should Book {page.keyword}?
              </h3>
              <ul className="space-y-2 text-xs text-slate-700">
                {page.whoShouldBook.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-2.5">
              <h3 className="text-sm font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4" /> Key Preparation Highlights
              </h3>
              <ul className="space-y-1.5 text-xs text-amber-950">
                {page.preparation.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="font-black text-amber-700">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10-Row Clinical Modality Comparison Matrix */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
            Clinical Modality Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            Compare All 5 Ultrasound &amp; Guided Protocol Groups
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 text-white">
                <th className="p-3 rounded-tl-xl font-black">Clinical Parameter</th>
                <th className="p-3 font-black">Abdomen</th>
                <th className="p-3 font-black">KUB / Groin</th>
                <th className="p-3 font-black">Small Parts / MSK</th>
                <th className="p-3 font-black">TVS / TRUS</th>
                <th className="p-3 rounded-tr-xl font-black">Guided FNAC/Biopsy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {MODALITY_COMPARISON_ROWS.map((row) => (
                <tr key={row.parameter} className="hover:bg-purple-50/40">
                  <td className="p-3 font-bold text-slate-900">{row.parameter}</td>
                  {[row.abdomen, row.kub, row.smallParts, row.endo, row.guided].map((val, idx) => (
                    <td key={idx} className="p-3 text-slate-700">
                      {val === 'included' ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Included
                        </span>
                      ) : (
                        val
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8-Step Patient Workflow */}
      <section className="space-y-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
            Seamless Visit Experience
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            8-Step Ultrasound &amp; Reporting Workflow
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SONOGRAPHY_WORKFLOW_STEPS.map((st) => (
            <div
              key={st.code}
              className="rounded-2xl bg-white border border-purple-100 p-4 shadow-sm flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-[10px] font-black">
                  STEP {st.code}
                </span>
                <span className="text-[10px] font-bold text-emerald-700">{st.metric}</span>
              </div>
              <h3 className="text-sm font-black text-slate-950">{st.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preparation Protocols & Interactive 6-Item Readiness Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <Radio className="w-5 h-5 text-purple-700" /> Preparation Protocols by Scan Type
          </h2>
          <div className="space-y-3">
            {PREPARATION_PROTOCOLS.map((proto) => (
              <div key={proto.group} className={`rounded-2xl border p-3.5 ${proto.badgeClass}`}>
                <p className="text-xs font-black">{proto.group}</p>
                <p className="text-[11px] font-semibold opacity-80 mt-0.5">{proto.scans}</p>
                <p className="text-xs mt-1 leading-relaxed">{proto.rule}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-700" /> Pre-Scan Readiness Checklist
            </h2>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-black">
              {checkedCount}/{PRE_SCAN_CHECKLIST.length} Ready
            </span>
          </div>
          <div className="space-y-2.5">
            {PRE_SCAN_CHECKLIST.map((item) => {
              const checked = Boolean(checkedItems[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setCheckedItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className={`w-full text-left rounded-2xl border p-3.5 transition flex items-start gap-3 ${
                    checked
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-slate-50/70 border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                      checked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-black border mb-1 ${item.badgeClass}`}
                    >
                      {item.badge}
                    </span>
                    <p className="text-xs font-black text-slate-900">{item.title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reporting Standards & 3 Interactive Sample MD Radiologist Reports */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
            Structured Diagnostic Quality
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            ACR TI-RADS, BI-RADS &amp; Sample MD Radiologist Reports
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {REPORTING_STANDARDS.map((rs) => (
            <div key={rs.code} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <span className="text-[10px] font-black uppercase text-purple-700">
                {rs.code} · {rs.tag}
              </span>
              <h3 className="text-sm font-black text-slate-950">{rs.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{rs.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-purple-200 overflow-hidden bg-white">
          <div className="flex flex-wrap gap-2 p-3 bg-purple-50 border-b border-purple-100">
            {SAMPLE_SONOGRAPHY_REPORTS.map((rpt) => (
              <button
                key={rpt.id}
                type="button"
                onClick={() => setActiveReportId(rpt.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                  rpt.id === activeReportId
                    ? 'bg-purple-700 text-white shadow'
                    : 'bg-white text-slate-700 hover:bg-purple-100'
                }`}
              >
                <FileText className="w-3.5 h-3.5 inline mr-1" />
                {rpt.tabLabel}
              </button>
            ))}
          </div>
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                  {activeReport.code}
                </p>
                <h3 className="text-base font-black text-slate-950">{activeReport.modality}</h3>
                <p className="text-xs text-slate-500">Indication: {activeReport.indication}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-bold">
                Sample Visual Preview
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {activeReport.findings.map((f) => (
                <div key={f.organ} className="py-2.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-4 text-xs">
                  <span className="font-black text-slate-900">{f.organ}</span>
                  <span className="text-slate-700 leading-relaxed">{f.text}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-slate-950 text-white p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                Clinical Impression
              </p>
              <p className="text-xs sm:text-sm font-medium leading-relaxed">{activeReport.impression}</p>
              <p className="text-[11px] text-purple-200 pt-1">
                Signed by: {activeReport.signedBy}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Suite Carousel, Doctors, Certificates, Awards, Testimonials, FAQs & References */}
      <UltrasoundTrustSections
        trust={trust}
        faqs={page.faqs}
        onPreviewCertificate={(cert) => setPreviewCert(cert)}
        onPreviewAward={(award) => setPreviewAward(award)}
      />

      {/* Quick Action Bar */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-purple-950 to-indigo-950 text-white p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="space-y-1">
          <p className="text-xs font-black uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Same-Day Appointments · Zero Radiation
          </p>
          <p className="text-lg sm:text-xl font-black">
            Ready to book {page.keyword}
            {locationContext?.locationName ? ` in ${locationContext.locationName}` : ''}?
          </p>
        </div>
        <button
          type="button"
          onClick={() => openBooking(page.keyword, page.startingPriceLabel)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-purple-950 hover:bg-purple-50 text-sm font-black shadow transition"
        >
          <Calendar className="w-4 h-4" /> Quick Book Slot
        </button>
      </div>

      {/* Modals */}
      <UltrasoundBookingModal
        isOpen={bookingState.open}
        onClose={() => setBookingState((s) => ({ ...s, open: false }))}
        preselectedService={bookingState.service}
        preselectedPrice={bookingState.price}
        defaultLocation={locationContext?.locationName || locationContext?.regionName}
        defaultPincode={locationContext?.pincode}
        serviceSlug={data.routeSlug}
      />
      <ServiceDetailModal
        service={detailService}
        onClose={() => setDetailService(null)}
        onBook={(svcName, price) => openBooking(svcName, price)}
      />
      <TrustLightboxModal
        certificate={previewCert}
        award={previewAward}
        onClose={() => {
          setPreviewCert(null);
          setPreviewAward(null);
        }}
      />
    </div>
  );
}
