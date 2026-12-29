'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  FileText,
  Home,
  Microscope,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
} from 'lucide-react';
import {
  CAPABILITY_COMPARISON_ROWS,
  DEPARTMENT_EXPLORER_TABS,
  DIAGNOSTIC_PHONE_DISPLAY,
  DIAGNOSTIC_PHONE_HREF,
  DIAGNOSTIC_PILLARS,
  DIAGNOSTIC_TRIAGE_SCENARIOS,
  DIAGNOSTIC_WORKFLOW_STEPS,
  PATIENT_READINESS_CHECKLIST,
  PRE_VISIT_PREP_GUIDES,
  QUALITY_PILLARS,
  SAMPLE_INSTITUTIONAL_REPORTS,
  type DiagnosticAward,
  type DiagnosticCertificate,
  type DiagnosticPageData,
  type DiagnosticServiceItem,
} from '@/config/diagnostic-center';
import { DiagnosticBookingModal } from './DiagnosticBookingModal';
import {
  AwardLightbox,
  CertificateLightbox,
  DiagnosticProtocolDrawer,
} from './DiagnosticDetailModals';
import DiagnosticTrustSections from './DiagnosticTrustSections';

function renderWorkflowIcon(iconKey: string) {
  switch (iconKey) {
    case 'calendar':
      return <Calendar className="w-4 h-4" />;
    case 'home':
      return <Home className="w-4 h-4" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4" />;
    case 'microscope':
      return <Microscope className="w-4 h-4" />;
    case 'target':
      return <Target className="w-4 h-4" />;
    case 'stethoscope':
      return <Stethoscope className="w-4 h-4" />;
    case 'activity':
      return <Activity className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
}

function accessBadgeClass(tag: DiagnosticServiceItem['accessTag']) {
  switch (tag) {
    case '24/7 Home + Walk-In':
      return 'bg-emerald-50 text-emerald-900 border-emerald-200';
    case 'Walk-In Imaging Suite':
      return 'bg-amber-50 text-amber-900 border-amber-200';
    default:
      return 'bg-teal-50 text-teal-900 border-teal-200';
  }
}

export default function DiagnosticInteractiveSuite({ data }: { data: DiagnosticPageData }) {
  const { page, packages, services, trust, locationContext } = data;

  const [activeDeptId, setActiveDeptId] = useState(DEPARTMENT_EXPLORER_TABS[0].id);
  const [activePillarId, setActivePillarId] = useState<string>(page.defaultPillarId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScenarioId, setActiveScenarioId] = useState(DIAGNOSTIC_TRIAGE_SCENARIOS[1].id);
  const [mobileCompareTab, setMobileCompareTab] = useState<
    'radiology' | 'pathology' | 'checkups' | 'molecular' | 'homeCare'
  >('radiology');
  const [checkedPrep, setCheckedPrep] = useState<string[]>([]);
  const [activeReportId, setActiveReportId] = useState(SAMPLE_INSTITUTIONAL_REPORTS[0].id);

  const [drawerService, setDrawerService] = useState<DiagnosticServiceItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<DiagnosticCertificate | null>(null);
  const [selectedAward, setSelectedAward] = useState<DiagnosticAward | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingName, setBookingName] = useState(page.keyword);
  const [bookingMode, setBookingMode] = useState<'home' | 'walkin'>(
    page.collectionMode === 'center' ? 'walkin' : 'home',
  );

  const activeDept = useMemo(
    () =>
      DEPARTMENT_EXPLORER_TABS.find((t) => t.id === activeDeptId) || DEPARTMENT_EXPLORER_TABS[0],
    [activeDeptId],
  );

  const deptServices = useMemo(
    () =>
      activeDept.linkedSlugs
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s): s is DiagnosticServiceItem => Boolean(s)),
    [activeDept, services],
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const highlightSet = new Set(page.highlightedServiceSlugs);
    return services
      .filter((svc) => {
        if (activePillarId !== 'all' && svc.pillarId !== activePillarId) return false;
        if (!q) return true;
        return (
          svc.name.toLowerCase().includes(q) ||
          svc.tagline.toLowerCase().includes(q) ||
          svc.summary.toLowerCase().includes(q) ||
          svc.departmentScope.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(highlightSet.has(b.slug)) - Number(highlightSet.has(a.slug)));
  }, [activePillarId, page.highlightedServiceSlugs, searchQuery, services]);

  const activeScenario = useMemo(
    () =>
      DIAGNOSTIC_TRIAGE_SCENARIOS.find((s) => s.id === activeScenarioId) ||
      DIAGNOSTIC_TRIAGE_SCENARIOS[0],
    [activeScenarioId],
  );

  const activeSampleReport = useMemo(
    () =>
      SAMPLE_INSTITUTIONAL_REPORTS.find((r) => r.id === activeReportId) ||
      SAMPLE_INSTITUTIONAL_REPORTS[0],
    [activeReportId],
  );

  const readinessPercent = Math.round(
    (checkedPrep.length / PATIENT_READINESS_CHECKLIST.length) * 100,
  );

  const openBooking = (serviceName: string, mode?: 'home' | 'walkin') => {
    setBookingName(serviceName || page.keyword);
    setBookingMode(mode ?? (page.collectionMode === 'center' ? 'walkin' : 'home'));
    setBookingOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
      {/* AEO Quick Answer + Primary Actions */}
      <section
        id="quick-answer"
        className="rounded-[2rem] bg-white/95 border border-emerald-200 p-6 sm:p-8 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-800">
            <Sparkles className="w-4 h-4 text-amber-600" />
            {page.eyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            NABL · ISO 15189 · CAP-Aligned · AERB &amp; PCPNDT
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
          {page.quickAnswer}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => openBooking(page.keyword)}
            className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-800 hover:opacity-95 text-white text-xs sm:text-sm font-black inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-amber-300" />
            Book {page.keyword}
          </button>
          <a
            href={DIAGNOSTIC_PHONE_HREF}
            className="min-h-[44px] px-5 rounded-xl bg-white hover:bg-emerald-50 text-slate-900 border border-emerald-200 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-emerald-700" />
            24/7 Care Desk: {DIAGNOSTIC_PHONE_DISPLAY}
          </a>
        </div>
      </section>

      {/* 5-Tab Interactive Department Explorer */}
      <section className="rounded-[2rem] bg-white/95 border border-emerald-200/80 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-amber-700">
            01 / Interactive Multi-Specialty Department Explorer
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Radiology, Pathology, Checkups, Genomics &amp; Cardiac Care
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {DEPARTMENT_EXPLORER_TABS.map((t) => {
            const active = t.id === activeDeptId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveDeptId(t.id)}
                className={`text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                  active
                    ? 'bg-emerald-950 text-white border-emerald-950 shadow-md'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-emerald-300'
                }`}
              >
                <span
                  className={`text-[10px] font-black block ${
                    active ? 'text-amber-300' : 'text-emerald-700'
                  }`}
                >
                  {t.mode}
                </span>
                <span className="text-xs font-black block mt-1 leading-snug">{t.label}</span>
                <span
                  className={`text-[10px] block mt-0.5 ${
                    active ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  {t.tat}
                </span>
              </button>
            );
          })}
        </div>
        <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-amber-50/70 border border-emerald-100 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-900">
              {activeDept.label} · {activeDept.tagline}
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {activeDept.highlights.map((h) => (
                <li key={h} className="flex items-start gap-1.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {deptServices.map((svc) => (
              <Link
                prefetch={false}
                key={svc.slug}
                href={svc.href}
                className="rounded-xl bg-white hover:bg-emerald-950 hover:text-white border border-emerald-200 px-3.5 py-2 text-xs font-bold text-slate-900 inline-flex items-center gap-1.5 transition"
              >
                {svc.name}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Featured Institutional Packages */}
      <section id="featured-packages" className="space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
            02 / Transparent Institutional Tariffs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Most Booked Checkup &amp; Diagnostic Packages
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`package-${pkg.id}`}
              className={`rounded-[2rem] border overflow-hidden flex flex-col shadow-sm ${
                pkg.popular
                  ? 'bg-gradient-to-b from-emerald-950 via-teal-950 to-slate-950 text-white border-amber-400/60 shadow-xl'
                  : 'bg-white/95 text-slate-900 border-emerald-200/80'
              }`}
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-slate-900">
                <Image src={pkg.imageUrl} alt={pkg.imageAlt} width={640} height={400} sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px" quality={75} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-200 backdrop-blur-sm">
                    {pkg.topPillLabel}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500 text-slate-950">
                    {pkg.discountBadge}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap gap-1">
                  {pkg.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${
                        pkg.popular
                          ? 'bg-white/10 text-amber-100 border-white/20'
                          : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-black leading-tight">{pkg.title}</h3>
                <p
                  className={`text-xs leading-relaxed ${
                    pkg.popular ? 'text-emerald-100' : 'text-slate-600'
                  }`}
                >
                  {pkg.subtitle}
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-2xl font-black">₹{pkg.price}</span>
                  <span
                    className={`text-xs line-through ${
                      pkg.popular ? 'text-emerald-300' : 'text-slate-400'
                    }`}
                  >
                    ₹{pkg.mrp}
                  </span>
                </div>
                <ul className="space-y-1.5 flex-1">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5 text-[11px]">
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          pkg.popular ? 'text-amber-300' : 'text-emerald-600'
                        }`}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking(pkg.title, pkg.visitMode)}
                  className={`w-full min-h-[42px] rounded-xl text-xs font-black transition cursor-pointer ${
                    pkg.popular
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      : 'bg-emerald-950 hover:bg-emerald-800 text-white'
                  }`}
                >
                  Book {pkg.title}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pillar Clinical Deep-Dive & Who Should Book */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          {page.sections.map((sec) => (
            <article
              key={sec.heading}
              className="rounded-[2rem] bg-white/95 border border-emerald-100 p-6 shadow-sm space-y-2"
            >
              <h2 className="text-lg sm:text-xl font-black text-slate-950">{sec.heading}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-[2rem] bg-white/95 border border-amber-200 p-6 shadow-sm space-y-3">
            <h2 className="text-base font-black text-slate-950">Who Should Choose This?</h2>
            <ul className="space-y-2">
              {page.whoShouldBook.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-emerald-50/80 border border-emerald-200 p-6 space-y-2.5">
            <h3 className="text-sm font-black text-slate-950">Quick Preparation</h3>
            <ul className="space-y-1.5">
              {page.preparation.map((p) => (
                <li key={p} className="text-xs text-slate-700 leading-relaxed">
                  • {p}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Searchable 10-Service Institutional Directory */}
      <section
        id="all-10-services"
        className="rounded-[2rem] bg-white/95 border border-emerald-200/80 p-5 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
              03 / Complete Diagnostic Services Directory ({services.length} Services)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Explore Every Hub, Radiology Wing &amp; Laboratory Profile
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search radiology, pathology, and lab services"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search radiology, pathology, lab..."
              className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActivePillarId('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
              activePillarId === 'all'
                ? 'bg-emerald-950 text-white border-emerald-950'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
            }`}
          >
            All Services ({services.length})
          </button>
          {DIAGNOSTIC_PILLARS.map((pl) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => setActivePillarId(pl.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                activePillarId === pl.id
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-amber-300'
              }`}
            >
              {pl.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((svc) => (
            <article
              key={svc.slug}
              className="rounded-2xl border border-slate-200 hover:border-emerald-400 bg-white p-4 shadow-xs flex flex-col gap-2.5 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black text-amber-700 uppercase">
                    {svc.code} · {svc.accreditationTag}
                  </span>
                  <h3 className="text-sm font-black text-slate-950">{svc.name}</h3>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${accessBadgeClass(
                    svc.accessTag,
                  )}`}
                >
                  {svc.accessTag}
                </span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2 flex-1">{svc.summary}</p>
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 pt-1 border-t border-slate-100">
                <span>{svc.priceRange}</span>
                <span className="text-emerald-800">{svc.tat}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerService(svc)}
                  className="flex-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 py-2 text-[11px] font-black cursor-pointer"
                >
                  View Details
                </button>
                <Link
                  prefetch={false}
                  href={svc.href}
                  className="rounded-lg bg-emerald-950 hover:bg-amber-600 text-white px-3 py-2 text-[11px] font-black inline-flex items-center gap-1 transition"
                >
                  Pillar <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6-Scenario Diagnostic Triage Matcher */}
      <section className="space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-amber-700">
            04 / Symptom &amp; Referral Matcher
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Find the Right Department for Your Visit in Seconds
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DIAGNOSTIC_TRIAGE_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveScenarioId(s.id)}
              className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                s.id === activeScenarioId
                  ? 'bg-emerald-950 text-white border-emerald-950 shadow-md'
                  : 'bg-white text-slate-900 border-emerald-100 hover:border-emerald-300'
              }`}
            >
              <span
                className={`text-[10px] font-black uppercase ${
                  s.id === activeScenarioId ? 'text-amber-300' : 'text-amber-700'
                }`}
              >
                {s.code} · {s.tag}
              </span>
              <p className="text-sm font-black mt-1">{s.title}</p>
              <p
                className={`text-xs mt-1 ${
                  s.id === activeScenarioId ? 'text-emerald-100' : 'text-slate-600'
                }`}
              >
                {s.desc}
              </p>
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-800">
            <strong className="text-emerald-950">{activeScenario.matchHint}:</strong>{' '}
            {activeScenario.prepTip}
          </p>
          <div className="flex flex-wrap gap-2">
            {activeScenario.recommendedSlugs.map((slug) => {
              const svc = services.find((item) => item.slug === slug);
              return svc ? (
                <Link
                  prefetch={false}
                  key={slug}
                  href={svc.href}
                  className="rounded-full bg-white border border-emerald-300 px-3 py-1 text-xs font-bold text-emerald-900 hover:bg-emerald-950 hover:text-white transition"
                >
                  {svc.name}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>

      {/* 10-Row Capability Comparison Matrix */}
      <section className="rounded-[2rem] bg-white/95 border border-emerald-200/80 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
            05 / Institutional Capability Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Compare Radiology, Pathology, Checkups, Genomics &amp; Home Care
          </h2>
        </div>

        <div className="flex lg:hidden gap-1.5 overflow-x-auto pb-1">
          {(
            [
              ['radiology', 'Radiology'],
              ['pathology', 'Pathology'],
              ['checkups', 'Checkups'],
              ['molecular', 'Genomics'],
              ['homeCare', 'Home Care'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMobileCompareTab(key)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                mobileCompareTab === key
                  ? 'bg-emerald-950 text-white border-emerald-950'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="lg:hidden space-y-2">
          {CAPABILITY_COMPARISON_ROWS.map((row) => (
            <div
              key={row.parameter}
              className="flex justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs"
            >
              <span className="font-bold text-slate-800">{row.parameter}</span>
              <span className="font-black text-emerald-900 text-right">
                {row[mobileCompareTab] === 'included' ? '✓ Included' : row[mobileCompareTab]}
              </span>
            </div>
          ))}
        </div>

        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse min-w-[780px] text-xs">
            <thead>
              <tr className="bg-emerald-950 text-white uppercase tracking-wider text-[10px]">
                <th className="p-3.5">Capability</th>
                <th className="p-3.5">Radiology</th>
                <th className="p-3.5 bg-teal-900">Pathology</th>
                <th className="p-3.5">Checkups</th>
                <th className="p-3.5">Molecular / NGS</th>
                <th className="p-3.5">Home Care</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CAPABILITY_COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.parameter} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="p-3.5 font-black text-slate-900">{row.parameter}</td>
                  <td className="p-3.5">{row.radiology === 'included' ? '✓ Included' : row.radiology}</td>
                  <td className="p-3.5 bg-teal-50/60 font-bold text-emerald-950">
                    {row.pathology === 'included' ? '✓ Included' : row.pathology}
                  </td>
                  <td className="p-3.5">{row.checkups === 'included' ? '✓ Included' : row.checkups}</td>
                  <td className="p-3.5">{row.molecular === 'included' ? '✓ Included' : row.molecular}</td>
                  <td className="p-3.5">{row.homeCare === 'included' ? '✓ Included' : row.homeCare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8-Step Patient Workflow */}
      <section className="space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
            06 / End-to-End Diagnostic Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Seamless 8-Step Journey From Booking to Trend Archive
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DIAGNOSTIC_WORKFLOW_STEPS.map((step) => (
            <div
              key={step.code}
              className="rounded-2xl bg-white/95 border border-emerald-100 p-4 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
                  {renderWorkflowIcon(step.iconKey)}
                </span>
                <span className="text-[10px] font-black text-amber-700">
                  {step.code} · {step.phase}
                </span>
              </div>
              <h3 className="text-sm font-black text-slate-950">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {step.metric}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Pre-Visit Prep Guides + Interactive Readiness Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-[2rem] bg-white/95 border border-emerald-200/80 p-5 sm:p-7 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950">Pre-Visit Preparation Guides</h2>
          <div className="space-y-2.5">
            {PRE_VISIT_PREP_GUIDES.map((p) => (
              <div key={p.group} className={`rounded-xl border p-3.5 space-y-1 ${p.badgeClass}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black">{p.group}</span>
                  <span className="text-[10px] font-bold opacity-80">{p.tests}</span>
                </div>
                <p className="text-xs leading-relaxed opacity-95">{p.rule}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-[2rem] bg-white/95 border border-amber-200 p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-black text-slate-950">Patient Readiness Checklist</h2>
              <p className="text-xs text-slate-600">Tick items before your home draw or visit</p>
            </div>
            <span className="text-sm font-black text-emerald-800">{readinessPercent}% Ready</span>
          </div>
          <div className="w-full h-2 rounded-full bg-emerald-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-700 to-amber-500 transition-all"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>
          <div className="space-y-2">
            {PATIENT_READINESS_CHECKLIST.map((item) => {
              const checked = checkedPrep.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex items-start gap-3 rounded-xl border p-3 cursor-pointer transition ${
                    checked ? 'bg-emerald-50/70 border-emerald-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setCheckedPrep((prev) =>
                        prev.includes(item.id)
                          ? prev.filter((x) => x !== item.id)
                          : [...prev, item.id],
                      )
                    }
                    className="accent-emerald-700 w-4 h-4 mt-0.5 shrink-0"
                  />
                  <div>
                    <span className="text-xs font-black text-slate-900 block">{item.title}</span>
                    <span className="text-[11px] text-slate-600">{item.desc}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Quality Pillars + 3 Anonymized Sample Institutional Reports */}
      <section className="rounded-[2rem] bg-white/95 border border-emerald-200/80 p-5 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
            07 / Standardized Multi-Specialty Reporting
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Preview Structured Pathology, Radiology &amp; Executive Reports
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUALITY_PILLARS.map((std) => (
            <div
              key={std.code}
              className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-4 space-y-1.5"
            >
              <span className="text-[10px] font-black text-amber-700">
                {std.code} · {std.tag}
              </span>
              <h3 className="text-sm font-black text-slate-950">{std.title}</h3>
              <p className="text-xs text-slate-600">{std.desc}</p>
              <p className="text-[10px] font-bold text-emerald-900 pt-1">{std.footer}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {SAMPLE_INSTITUTIONAL_REPORTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setActiveReportId(r.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-black border transition cursor-pointer ${
                  r.id === activeReportId
                    ? 'bg-emerald-950 text-white border-emerald-950'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                }`}
              >
                {r.tabLabel}
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-700">
                  {activeSampleReport.code}
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-950">
                  {activeSampleReport.title}
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full">
                {activeSampleReport.meta}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeSampleReport.rows.map((row) => (
                <div key={row.label} className="rounded-xl bg-white border border-slate-200 p-3">
                  <span className="text-[11px] font-black text-emerald-900 block">{row.label}</span>
                  <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">{row.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950">
              <strong>Summary:</strong> {activeSampleReport.summary}
            </div>
            <p className="text-[11px] font-bold text-slate-500">
              Signed by: {activeSampleReport.signedBy}
            </p>
          </div>
        </div>
      </section>

      <DiagnosticTrustSections
        trust={trust}
        faqs={page.faqs}
        onSelectCert={setSelectedCert}
        onSelectAward={setSelectedAward}
      />

      {bookingOpen && (
        <DiagnosticBookingModal
          key={`${bookingName}-${bookingMode}`}
          open={bookingOpen}
          initialServiceName={bookingName}
          initialVisitMode={bookingMode}
          initialCity={locationContext?.locationName || locationContext?.regionName || 'Navi Mumbai'}
          initialPincode={locationContext?.pincode || ''}
          onClose={() => setBookingOpen(false)}
        />
      )}
      <DiagnosticProtocolDrawer
        service={drawerService}
        onClose={() => setDrawerService(null)}
        onBook={(name, mode) => openBooking(name, mode)}
      />
      <CertificateLightbox certificate={selectedCert} onClose={() => setSelectedCert(null)} />
      <AwardLightbox award={selectedAward} onClose={() => setSelectedAward(null)} />
    </div>
  );
}
