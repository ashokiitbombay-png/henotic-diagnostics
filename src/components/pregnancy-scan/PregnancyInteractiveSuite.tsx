'use client';

import Image from 'next/image';
import { useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  FileText,
  Heart,
  Phone,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
} from 'lucide-react';
import {
  ALL_PREGNANCY_SERVICES,
  FETAL_REPORTING_STANDARDS,
  MATERNAL_SCENARIO_MATCHER,
  MATERNAL_WORKFLOW_STEPS,
  OBSTETRIC_PREP_PROTOCOLS,
  PRE_SCAN_PCPNDT_CHECKLIST,
  PREGNANCY_BOOKING_TIME_SLOT_GROUPS,
  PREGNANCY_CATEGORIES,
  PREGNANCY_PHONE_DISPLAY,
  PREGNANCY_PHONE_HREF,
  PREGNANCY_TIMELINE_MILESTONES,
  SAMPLE_OBSTETRIC_REPORTS,
  TRIMESTER_COMPARISON_ROWS,
  type PregnancyAward,
  type PregnancyCertificate,
  type PregnancyPageData,
  type PregnancyServiceItem,
} from '@/config/pregnancy-scan';
import PregnancyBookingModal, {
  type PregnancyBookingFormState,
} from './PregnancyBookingModal';
import {
  PregnancyAwardLightbox,
  PregnancyCertificateLightbox,
  PregnancyProtocolDrawer,
} from './PregnancyDetailModals';
import PregnancyTrustSections from './PregnancyTrustSections';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';
import { submitClientBooking } from '@/lib/booking/submit-client-booking';

function buildQuickDates() {
  const now = new Date();
  const toIso = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const weekdayFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const dateFmt = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' });
  const quickDates = [0, 1, 2, 3].map((offset) => {
    const d = new Date(now);
    d.setDate(now.getDate() + offset);
    return {
      iso: toIso(d),
      dayLabel: offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : weekdayFmt.format(d),
      dateLabel: dateFmt.format(d),
    };
  });
  return { todayIso: quickDates[0].iso, quickDates };
}

function renderWorkflowIcon(iconKey: string) {
  switch (iconKey) {
    case 'calendar':
      return <Calendar className="w-4 h-4" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4" />;
    case 'heart':
      return <Heart className="w-4 h-4" />;
    case 'radio':
      return <Radio className="w-4 h-4" />;
    case 'target':
      return <Target className="w-4 h-4" />;
    case 'activity':
      return <Activity className="w-4 h-4" />;
    case 'stethoscope':
      return <Stethoscope className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
}

function prepBadgeClass(tag: PregnancyServiceItem['prepTag']) {
  switch (tag) {
    case 'Full Bladder':
      return 'bg-pink-50 text-pink-900 border-pink-200';
    case 'Empty Bladder (TVS)':
      return 'bg-purple-50 text-purple-900 border-purple-200';
    case 'Comfortably Full / None':
      return 'bg-amber-50 text-amber-900 border-amber-200';
    default:
      return 'bg-emerald-50 text-emerald-900 border-emerald-200';
  }
}

export default function PregnancyInteractiveSuite({ data }: { data: PregnancyPageData }) {
  const { page, packages, services, trust } = data;
  const [{ todayIso, quickDates }] = useState(() => buildQuickDates());

  const [activeMilestoneId, setActiveMilestoneId] = useState(
    PREGNANCY_TIMELINE_MILESTONES[1].id,
  );
  const [activeCatId, setActiveCatId] = useState<string>(page.defaultCategoryId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScenarioId, setActiveScenarioId] = useState(MATERNAL_SCENARIO_MATCHER[2].id);
  const [mobileCompareTab, setMobileCompareTab] = useState<
    'early' | 'nt' | 'level2' | 'growthDoppler' | 'echoBpp' | 'twins'
  >('level2');
  const [checkedPrep, setCheckedPrep] = useState<string[]>([]);
  const [activeReportId, setActiveReportId] = useState(SAMPLE_OBSTETRIC_REPORTS[1].id);

  const [drawerService, setDrawerService] = useState<PregnancyServiceItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<PregnancyCertificate | null>(null);
  const [selectedAward, setSelectedAward] = useState<PregnancyAward | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeSlotGroupIndex, setActiveSlotGroupIndex] = useState(1);
  const [phoneError, setPhoneError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [formData, setFormData] = useState<PregnancyBookingFormState>({
    name: '',
    phone: '',
    scanName: 'Pregnancy Sonography',
    gestationalWeek: '',
    prepSummary:
      'Bring original valid government photo ID, signed OB/GYN prescription (Form F) & prior scan reports.',
    date: todayIso,
    preferredSlot: PREGNANCY_BOOKING_TIME_SLOT_GROUPS[1].slots[0],
    femaleRadiologist: true,
    notes: '',
  });

  const activeMilestone = useMemo(
    () =>
      PREGNANCY_TIMELINE_MILESTONES.find((m) => m.id === activeMilestoneId) ||
      PREGNANCY_TIMELINE_MILESTONES[0],
    [activeMilestoneId],
  );

  const milestoneServices = useMemo(
    () =>
      activeMilestone.serviceIds
        .map((id) => services.find((s) => s.slug === id))
        .filter((s): s is PregnancyServiceItem => Boolean(s)),
    [activeMilestone, services],
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const highlightSet = new Set(page.highlightedServiceSlugs);
    return services
      .filter((svc) => {
        if (activeCatId !== 'all' && svc.categoryId !== activeCatId) return false;
        if (!q) return true;
        return (
          svc.name.toLowerCase().includes(q) ||
          svc.tagline.toLowerCase().includes(q) ||
          svc.summary.toLowerCase().includes(q) ||
          svc.gestationalWindow.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(highlightSet.has(b.slug)) - Number(highlightSet.has(a.slug)));
  }, [activeCatId, page.highlightedServiceSlugs, searchQuery, services]);

  const activeScenario = useMemo(
    () =>
      MATERNAL_SCENARIO_MATCHER.find((s) => s.id === activeScenarioId) ||
      MATERNAL_SCENARIO_MATCHER[0],
    [activeScenarioId],
  );

  const activeSampleReport = useMemo(
    () =>
      SAMPLE_OBSTETRIC_REPORTS.find((r) => r.id === activeReportId) ||
      SAMPLE_OBSTETRIC_REPORTS[0],
    [activeReportId],
  );

  const readinessPercent = Math.round(
    (checkedPrep.length / PRE_SCAN_PCPNDT_CHECKLIST.length) * 100,
  );

  const openBooking = (scanName: string) => {
    const match = ALL_PREGNANCY_SERVICES.find((s) => s.name === scanName);
    setBookingSuccess(false);
    setPhoneError('');
    setFormData((prev) => ({
      ...prev,
      scanName: match ? match.name : 'Pregnancy Sonography',
      prepSummary: match
        ? `${match.prepTag} (${match.gestationalWindow}): ${match.prepInstructions}`
        : prev.prepSummary,
    }));
    setBookingOpen(true);
  };

  const handleBookingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = formData.phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setPhoneError('');
    const matched = ALL_PREGNANCY_SERVICES.find((s) => s.name === formData.scanName);

    void submitClientBooking({
      name: formData.name.trim() || 'Pregnancy Patient',
      phone: digits,
      service: formData.scanName,
      date: formData.date || undefined,
      time: formData.preferredSlot,
      collectionType: 'Center Visit',
      notes: [
        formData.gestationalWeek.trim() ? `Gestational Week: ${formData.gestationalWeek.trim()}` : null,
        formData.femaleRadiologist ? 'Female Radiologist / Trained Chaperone Requested' : null,
        formData.notes.trim() || null,
      ]
        .filter(Boolean)
        .join(' | ') || undefined,
      channel: 'pregnancy_silo_modal',
    });

    const waText = buildWhatsAppBookingMessage({
      title: 'NEW PREGNANCY & FETAL MEDICINE BOOKING REQUEST',
      serviceDetails: [
        { icon: '🔎', label: 'Enquiry Page', value: page.keyword },
        { icon: '📦', label: 'Selected Prenatal Scan', value: formData.scanName },
        { icon: '💰', label: 'Indicative Tariff', value: matched?.priceRange },
        { icon: '⏳', label: 'Turnaround', value: matched?.tat },
        { icon: '🏥', label: 'Appointment Mode', value: 'In-Center PCPNDT Form-F Suite' },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: formData.name.trim() || 'Not specified' },
        { icon: '📞', label: 'Phone Number', value: `+91 ${digits}` },
        { icon: '🩺', label: 'Gestational Week', value: formData.gestationalWeek.trim() },
        { icon: '📅', label: 'Preferred Date', value: formData.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: formData.preferredSlot },
        {
          icon: '📋',
          label: 'Radiologist Preference',
          value: formData.femaleRadiologist
            ? 'Female Radiologist / Trained Chaperone Requested'
            : undefined,
        },
        { icon: '📝', label: 'Notes', value: formData.notes.trim() },
      ],
      portalName: 'Fetal Medicine Portal',
    });
    setWhatsAppUrl(buildWhatsAppSendUrl(waText));
    setBookingSuccess(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 sm:pt-10 space-y-12">
      {/* AEO Quick Answer + Primary Actions */}
      <section
        id="quick-answer"
        className="rounded-[2rem] bg-white/95 border border-purple-200 p-6 sm:p-8 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
            <Sparkles className="w-4 h-4 text-rose-600" />
            {page.eyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            Strictly PCPNDT Compliant · Zero Sex Determination
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
          {page.quickAnswer}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => openBooking(page.keyword)}
            className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-purple-900 to-rose-700 hover:opacity-95 text-white text-xs sm:text-sm font-black inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Reserve {page.keyword} Slot
          </button>
          <a
            href={PREGNANCY_PHONE_HREF}
            className="min-h-[44px] px-5 rounded-xl bg-white hover:bg-purple-50 text-slate-900 border border-purple-200 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-rose-700" />
            Fetal Desk: {PREGNANCY_PHONE_DISPLAY}
          </a>
        </div>
      </section>

      {/* Gestational Timeline Roadmap (6–40w) */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-rose-700">
            01 / Gestational Milestone Roadmap (6–40 Weeks)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Every Prenatal Scan Timed to Your Exact Week
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {PREGNANCY_TIMELINE_MILESTONES.map((m) => {
            const active = m.id === activeMilestoneId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMilestoneId(m.id)}
                className={`text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                  active
                    ? 'bg-purple-950 text-white border-purple-950 shadow-md'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-rose-300'
                }`}
              >
                <span
                  className={`text-[10px] font-black block ${
                    active ? 'text-rose-300' : 'text-rose-700'
                  }`}
                >
                  {m.weeks}
                </span>
                <span className="text-xs font-black block mt-1 leading-snug">{m.title}</span>
              </button>
            );
          })}
        </div>
        <div className="rounded-2xl bg-gradient-to-r from-purple-50 to-rose-50 border border-purple-100 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <span className="text-[11px] font-black uppercase tracking-wider text-rose-800">
              {activeMilestone.weeks} · {activeMilestone.title}
            </span>
            <p className="text-xs sm:text-sm text-slate-700">{activeMilestone.desc}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {milestoneServices.map((svc) => (
              <Link
                prefetch={false}
                key={svc.slug}
                href={svc.href}
                className="rounded-xl bg-white hover:bg-purple-900 hover:text-white border border-purple-200 px-3.5 py-2 text-xs font-bold text-slate-900 inline-flex items-center gap-1.5 transition"
              >
                {svc.name}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Featured Obstetric Packages */}
      <section id="featured-packages" className="space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-purple-800">
            02 / Transparent Antenatal Imaging Tariffs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Most Booked Pregnancy &amp; Fetal Medicine Packages
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`package-${pkg.id}`}
              className={`rounded-[2rem] border overflow-hidden flex flex-col shadow-sm ${
                pkg.popular
                  ? 'bg-gradient-to-b from-slate-950 via-purple-950 to-rose-950 text-white border-rose-500/60 shadow-xl'
                  : 'bg-white/95 text-slate-900 border-purple-200/80'
              }`}
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-slate-900">
                <Image src={pkg.imageUrl} alt={pkg.imageAlt} width={640} height={400} sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px" quality={75} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-slate-950/80 text-rose-200 backdrop-blur-sm">
                    {pkg.topPillLabel}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-600 text-white">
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
                          ? 'bg-white/10 text-rose-100 border-white/20'
                          : 'bg-purple-50 text-purple-900 border-purple-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-black leading-tight">{pkg.title}</h3>
                <p
                  className={`text-xs leading-relaxed ${
                    pkg.popular ? 'text-purple-100' : 'text-slate-600'
                  }`}
                >
                  {pkg.subtitle}
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-2xl font-black">₹{pkg.price}</span>
                  <span
                    className={`text-xs line-through ${
                      pkg.popular ? 'text-purple-300' : 'text-slate-400'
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
                          pkg.popular ? 'text-rose-300' : 'text-emerald-600'
                        }`}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking(pkg.bookingName)}
                  className={`w-full min-h-[42px] rounded-xl text-xs font-black transition cursor-pointer ${
                    pkg.popular
                      ? 'bg-rose-500 hover:bg-rose-400 text-white'
                      : 'bg-purple-900 hover:bg-purple-800 text-white'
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
              className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 shadow-sm space-y-2"
            >
              <h2 className="text-lg sm:text-xl font-black text-slate-950">{sec.heading}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-[2rem] bg-white/95 border border-rose-200 p-6 shadow-sm space-y-3">
            <h2 className="text-base font-black text-slate-950">Who Should Book This Scan?</h2>
            <ul className="space-y-2">
              {page.whoShouldBook.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-purple-50/80 border border-purple-200 p-6 space-y-2.5">
            <h3 className="text-sm font-black text-purple-950">Quick Preparation</h3>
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

      {/* Searchable 30-Scan Explorer */}
      <section
        id="all-30-scans"
        className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-5 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-800">
              03 / Complete Prenatal Scan Directory ({services.length} Scans)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Explore Every Pregnancy &amp; Fetal Medicine Protocol
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search pregnancy and fetal scans"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search NT, anomaly, Doppler, twins..."
              className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveCatId('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
              activeCatId === 'all'
                ? 'bg-purple-900 text-white border-purple-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
            }`}
          >
            All Scans ({services.length})
          </button>
          {PREGNANCY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCatId(cat.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                activeCatId === cat.id
                  ? 'bg-rose-700 text-white border-rose-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((svc) => (
            <article
              key={svc.slug}
              className="rounded-2xl border border-slate-200 hover:border-purple-400 bg-white p-4 shadow-xs flex flex-col gap-2.5 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black text-rose-700 uppercase">
                    {svc.code} · {svc.gestationalWindow}
                  </span>
                  <h3 className="text-sm font-black text-slate-950">{svc.name}</h3>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${prepBadgeClass(
                    svc.prepTag,
                  )}`}
                >
                  {svc.prepTag}
                </span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2 flex-1">{svc.summary}</p>
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 pt-1 border-t border-slate-100">
                <span>{svc.priceRange}</span>
                <span className="text-purple-800">{svc.tat}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerService(svc)}
                  className="flex-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 py-2 text-[11px] font-black cursor-pointer"
                >
                  View Protocol
                </button>
                <Link
                  prefetch={false}
                  href={svc.href}
                  className="rounded-lg bg-slate-900 hover:bg-purple-900 text-white px-3 py-2 text-[11px] font-black inline-flex items-center gap-1"
                >
                  Pillar <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6-Scenario Maternal Matcher */}
      <section className="space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-rose-700">
            04 / Symptom &amp; Week Matcher
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Find the Exact Scan for Your Pregnancy Stage
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MATERNAL_SCENARIO_MATCHER.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveScenarioId(s.id)}
              className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                s.id === activeScenarioId
                  ? 'bg-purple-950 text-white border-purple-950 shadow-md'
                  : 'bg-white text-slate-900 border-purple-100 hover:border-purple-300'
              }`}
            >
              <span
                className={`text-[10px] font-black uppercase ${
                  s.id === activeScenarioId ? 'text-rose-300' : 'text-rose-700'
                }`}
              >
                {s.code} · {s.tag}
              </span>
              <p className="text-sm font-black mt-1">{s.title}</p>
              <p
                className={`text-xs mt-1 ${
                  s.id === activeScenarioId ? 'text-purple-100' : 'text-slate-600'
                }`}
              >
                {s.desc}
              </p>
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-purple-50/90 border border-purple-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-800">
            <strong className="text-purple-950">{activeScenario.matchHint}:</strong>{' '}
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
                  className="rounded-full bg-white border border-purple-300 px-3 py-1 text-xs font-bold text-purple-900 hover:bg-purple-900 hover:text-white transition"
                >
                  {svc.name}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>

      {/* 10-Row Trimester Comparison Matrix */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-purple-800">
            05 / Trimester Scan Comparison Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Side-by-Side Comparison Across All 6 Prenatal Scan Groups
          </h2>
        </div>

        {/* Mobile Tabs */}
        <div className="flex lg:hidden gap-1.5 overflow-x-auto pb-1">
          {(
            [
              ['early', 'Early'],
              ['nt', 'NT Scan'],
              ['level2', 'Level 2'],
              ['growthDoppler', 'Growth/Doppler'],
              ['echoBpp', 'Echo/BPP'],
              ['twins', 'Twins'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMobileCompareTab(key)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                mobileCompareTab === key
                  ? 'bg-purple-900 text-white border-purple-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="lg:hidden space-y-2">
          {TRIMESTER_COMPARISON_ROWS.map((row) => (
            <div
              key={row.parameter}
              className="flex justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs"
            >
              <span className="font-bold text-slate-800">{row.parameter}</span>
              <span className="font-black text-purple-900 text-right">
                {row[mobileCompareTab] === 'included' ? 'Included' : row[mobileCompareTab]}
              </span>
            </div>
          ))}
        </div>

        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse min-w-[780px] text-xs">
            <thead>
              <tr className="bg-slate-950 text-white uppercase tracking-wider text-[10px]">
                <th className="p-3.5">Parameter</th>
                <th className="p-3.5">Early (6–10w)</th>
                <th className="p-3.5">NT (11–13+6w)</th>
                <th className="p-3.5 bg-rose-900">Level 2 (18–22w)</th>
                <th className="p-3.5">Growth/Doppler</th>
                <th className="p-3.5">Echo / BPP</th>
                <th className="p-3.5">Twins</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TRIMESTER_COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.parameter} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="p-3.5 font-black text-slate-900">{row.parameter}</td>
                  <td className="p-3.5">{row.early === 'included' ? '✓ Included' : row.early}</td>
                  <td className="p-3.5">{row.nt === 'included' ? '✓ Included' : row.nt}</td>
                  <td className="p-3.5 bg-rose-50/60 font-bold text-rose-950">
                    {row.level2 === 'included' ? '✓ Included' : row.level2}
                  </td>
                  <td className="p-3.5">
                    {row.growthDoppler === 'included' ? '✓ Included' : row.growthDoppler}
                  </td>
                  <td className="p-3.5">
                    {row.echoBpp === 'included' ? '✓ Included' : row.echoBpp}
                  </td>
                  <td className="p-3.5">{row.twins === 'included' ? '✓ Included' : row.twins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8-Step Maternal Journey */}
      <section className="space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-purple-800">
            06 / Step-by-Step Visit Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Calm, Dignified 8-Step Antenatal Scan Experience
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MATERNAL_WORKFLOW_STEPS.map((step) => (
            <div
              key={step.code}
              className="rounded-2xl bg-white/95 border border-purple-100 p-4 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center">
                  {renderWorkflowIcon(step.iconKey)}
                </span>
                <span className="text-[10px] font-black text-rose-700">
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

      {/* Prep Protocols + Interactive PCPNDT Form F Readiness Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-[2rem] bg-white/95 border border-purple-200/80 p-5 sm:p-7 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950">Preparation Protocols by Scan</h2>
          <div className="space-y-2.5">
            {OBSTETRIC_PREP_PROTOCOLS.map((p) => (
              <div key={p.group} className={`rounded-xl border p-3.5 space-y-1 ${p.badgeClass}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black">{p.group}</span>
                  <span className="text-[10px] font-bold opacity-80">{p.scans}</span>
                </div>
                <p className="text-xs leading-relaxed opacity-95">{p.rule}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-[2rem] bg-white/95 border border-rose-200 p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-black text-slate-950">PCPNDT &amp; Visit Checklist</h2>
              <p className="text-xs text-slate-600">Tick items before leaving for your scan</p>
            </div>
            <span className="text-sm font-black text-rose-700">{readinessPercent}% Ready</span>
          </div>
          <div className="w-full h-2 rounded-full bg-rose-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-700 to-rose-600 transition-all"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>
          <div className="space-y-2">
            {PRE_SCAN_PCPNDT_CHECKLIST.map((item) => {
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
                    className="accent-emerald-600 w-4 h-4 mt-0.5 shrink-0"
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

      {/* Reporting Standards + 3 Anonymized Sample MD Reports */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-5 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-purple-800">
            07 / Standardized Fetal Medicine Reporting
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Preview Structured MD Radiologist Reports
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FETAL_REPORTING_STANDARDS.map((std) => (
            <div
              key={std.code}
              className="rounded-2xl bg-purple-50/60 border border-purple-100 p-4 space-y-1.5"
            >
              <span className="text-[10px] font-black text-rose-700">
                {std.code} · {std.tag}
              </span>
              <h3 className="text-sm font-black text-slate-950">{std.title}</h3>
              <p className="text-xs text-slate-600">{std.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {SAMPLE_OBSTETRIC_REPORTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setActiveReportId(r.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-black border transition cursor-pointer ${
                  r.id === activeReportId
                    ? 'bg-slate-950 text-white border-slate-950'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-purple-400'
                }`}
              >
                {r.tabLabel}
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-rose-700">
                  {activeSampleReport.code}
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-950">
                  {activeSampleReport.modality}
                </h3>
              </div>
              <span className="text-xs font-bold text-purple-900 bg-purple-100 px-3 py-1 rounded-full">
                {activeSampleReport.ga}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeSampleReport.findings.map((f) => (
                <div key={f.label} className="rounded-xl bg-white border border-slate-200 p-3">
                  <span className="text-[11px] font-black text-purple-900 block">{f.label}</span>
                  <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950">
              <strong>Impression:</strong> {activeSampleReport.impression}
            </div>
            <p className="text-[11px] font-bold text-slate-500">
              Signed by: {activeSampleReport.signedBy}
            </p>
          </div>
        </div>
      </section>

      {/* Suite Carousel, Doctors, Certificates, Awards, Testimonials, FAQs, References */}
      <PregnancyTrustSections
        trust={trust}
        faqs={page.faqs}
        onSelectCert={setSelectedCert}
        onSelectAward={setSelectedAward}
      />

      {/* Modals & Drawers */}
      <PregnancyBookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        formData={formData}
        setFormData={setFormData}
        quickDates={quickDates}
        activeSlotGroupIndex={activeSlotGroupIndex}
        setActiveSlotGroupIndex={setActiveSlotGroupIndex}
        phoneError={phoneError}
        bookingSuccess={bookingSuccess}
        whatsAppUrl={whatsAppUrl}
        onSubmit={handleBookingSubmit}
      />
      <PregnancyProtocolDrawer
        service={drawerService}
        onClose={() => setDrawerService(null)}
        onOpenBooking={(svc) => openBooking(svc.name)}
      />
      <PregnancyCertificateLightbox
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
      <PregnancyAwardLightbox award={selectedAward} onClose={() => setSelectedAward(null)} />
    </div>
  );
}
