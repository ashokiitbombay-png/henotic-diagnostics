'use client';

import React, { useMemo, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Stethoscope,
  Clock,
  MapPin,
  Calculator,
  Search,
  AlertTriangle,
  CheckCircle2,
  Printer,
  MessageCircle,
  Navigation,
  ExternalLink,
  CalendarCheck,
  Sparkles,
  Loader2,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import { useLocale } from '@/providers/LocaleProvider';
import {
  CLINICAL_BODY_SYSTEMS,
  POPULAR_SYMPTOM_CHIPS,
  matchSymptomsToTests,
} from '@/lib/clinical/symptom-matcher';
import {
  PREP_TEST_PRESETS,
  buildPersonalizedPrepPlan,
} from '@/lib/clinical/prep-checklist';
import {
  findNearestDiagnosticCenters,
  type NearestCenterSearchResult,
} from '@/lib/clinical/nearest-center';
import {
  calculateAsianIndianBmi,
  calculateEgfrCkdEpi2021,
  calculateFib4Score,
  calculateHba1cToEag,
} from '@/lib/clinical/calculators';
import type { PartnerServiceCategory } from '@/config/certified-partners';

type ToolTab = 'symptoms' | 'prep' | 'centers' | 'calculators';
type CalcKey = 'bmi' | 'egfr' | 'hba1c' | 'fib4';

const MODALITY_OPTIONS: Array<{ value: PartnerServiceCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All Diagnostic Modalities' },
  { value: 'mri-scan', label: '3.0T MRI Scan' },
  { value: 'ct-scan', label: '128-Slice CT Scan' },
  { value: 'pet-ct', label: 'PET-CT / Nuclear Medicine' },
  { value: 'ultrasound', label: 'Ultrasound / Pregnancy USG' },
  { value: 'fibroscan', label: 'Liver FibroScan®' },
  { value: 'blood-test', label: 'Blood Test / Pathology' },
  { value: '2d-echo', label: '2D Echo / Cardiology' },
  { value: 'dexa', label: 'DEXA Bone Density' },
  { value: 'mammography', label: 'Mammography / Breast Imaging' },
  { value: 'neuro', label: 'Neuro (EEG / EMG / NCV)' },
];

function openBooking(service?: string, location?: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('open-booking-modal', {
      detail: {
        ...(service ? { service, test: service } : {}),
        ...(location ? { location } : {}),
      },
    }),
  );
}

function severityTone(severity: 'good' | 'warn' | 'high') {
  if (severity === 'good') {
    return {
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      bar: 'bg-emerald-500',
      card: 'border-emerald-200 bg-emerald-50/70',
    };
  }
  if (severity === 'warn') {
    return {
      badge: 'bg-amber-100 text-amber-900 border-amber-200',
      bar: 'bg-amber-500',
      card: 'border-amber-200 bg-amber-50/70',
    };
  }
  return {
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    bar: 'bg-rose-600',
    card: 'border-rose-200 bg-rose-50/70',
  };
}

export default function ClinicalToolsHub() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<ToolTab>('symptoms');
  const [activeCalc, setActiveCalc] = useState<CalcKey>('bmi');

  // Tab 1: Symptom Matcher state
  const [symptomQuery, setSymptomQuery] = useState('');
  const [bodySystem, setBodySystem] = useState<string>('all');

  // Tab 2: Prep Checklist state
  const [selectedPrepIds, setSelectedPrepIds] = useState<string[]>([
    'fasting-blood-lipid',
    'ultrasound-abdomen',
  ]);
  const [appointmentTime, setAppointmentTime] = useState('09:00');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  // Tab 3: Nearest Center Finder state
  const [centerInput, setCenterInput] = useState('410210');
  const [centerModality, setCenterModality] = useState<PartnerServiceCategory | 'all'>('all');
  const [centerLoading, setCenterLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [centerError, setCenterError] = useState('');
  const [centerResults, setCenterResults] = useState<NearestCenterSearchResult>(() =>
    findNearestDiagnosticCenters({ pincode: '410210', limit: 8 }),
  );

  // Tab 4: Calculator states
  const [heightCm, setHeightCm] = useState('170');
  const [weightKg, setWeightKg] = useState('68');
  const [waistCm, setWaistCm] = useState('86');

  const [egfrCr, setEgfrCr] = useState('1.0');
  const [egfrAge, setEgfrAge] = useState('45');
  const [egfrSex, setEgfrSex] = useState<'male' | 'female'>('male');

  const [hba1cVal, setHba1cVal] = useState('5.9');

  const [fibAge, setFibAge] = useState('48');
  const [fibAst, setFibAst] = useState('38');
  const [fibAlt, setFibAlt] = useState('45');
  const [fibPlt, setFibPlt] = useState('210');

  // Hydrate initial tab/query/calculator from URL query parameters
  useEffect(() => {
    const tabParam = (searchParams.get('tab') || '').toLowerCase();
    const qParam = searchParams.get('q');
    const calcParam = (searchParams.get('calc') || '').toLowerCase();
    const pinParam = searchParams.get('pincode');

    if (tabParam === 'symptoms' || tabParam === 'prep' || tabParam === 'centers' || tabParam === 'calculators') {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate tab state from URL searchParams
      setActiveTab(tabParam);
    }
    if (qParam) setSymptomQuery(qParam);
    if (calcParam === 'bmi' || calcParam === 'egfr' || calcParam === 'hba1c' || calcParam === 'fib4') {
      setActiveCalc(calcParam);
    }
    if (pinParam && /^\d{6}$/.test(pinParam.trim())) {
      setCenterInput(pinParam.trim());
      setCenterResults(findNearestDiagnosticCenters({ pincode: pinParam.trim(), limit: 8 }));
    }
  }, [searchParams]);

  const symptomOutput = useMemo(
    () => matchSymptomsToTests({ query: symptomQuery, bodySystem, limit: 8 }),
    [symptomQuery, bodySystem],
  );

  const prepPlan = useMemo(
    () =>
      buildPersonalizedPrepPlan({
        testIds: selectedPrepIds,
        appointmentTime24h: appointmentTime,
        locale,
      }),
    [selectedPrepIds, appointmentTime, locale],
  );

  const togglePrepTest = (id: string) => {
    setSelectedPrepIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const handleFindCenters = useCallback(
    async (e?: React.FormEvent, gpsCoords?: { lat: number; lng: number }) => {
      if (e) e.preventDefault();
      setCenterLoading(true);
      setCenterError('');
      try {
        const sp = new URLSearchParams();
        sp.set('modality', centerModality);
        sp.set('limit', '8');
        if (gpsCoords) {
          sp.set('lat', String(gpsCoords.lat));
          sp.set('lng', String(gpsCoords.lng));
        } else {
          const cleaned = centerInput.trim();
          if (/^\d{6}$/.test(cleaned)) {
            sp.set('pincode', cleaned);
          } else if (cleaned) {
            sp.set('q', cleaned);
          }
        }

        const res = await fetch(`/api/tools/nearest-centers?${sp.toString()}`, {
          cache: 'no-store',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Could not locate centers.');
        setCenterResults(data as NearestCenterSearchResult);
      } catch (err) {
        setCenterError(err instanceof Error ? err.message : 'Unable to search centers right now.');
      } finally {
        setCenterLoading(false);
      }
    },
    [centerInput, centerModality],
  );

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setCenterError('GPS location is not supported by your browser. Enter a 6-digit PIN code instead.');
      return;
    }
    setGpsLoading(true);
    setCenterError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        void handleFindCenters(undefined, {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setGpsLoading(false);
        setCenterError('Location access denied. Please enter your 6-digit PIN code or locality name.');
      },
      { timeout: 8000 },
    );
  };

  const bmiResult = useMemo(() => {
    try {
      return {
        data: calculateAsianIndianBmi({
          heightCm: Number(heightCm),
          weightKg: Number(weightKg),
          waistCm: waistCm.trim() ? Number(waistCm) : undefined,
        }),
        error: '',
      };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Invalid input' };
    }
  }, [heightCm, weightKg, waistCm]);

  const egfrResult = useMemo(() => {
    try {
      return {
        data: calculateEgfrCkdEpi2021({
          creatinineMgDl: Number(egfrCr),
          ageYears: Number(egfrAge),
          sex: egfrSex,
        }),
        error: '',
      };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Invalid input' };
    }
  }, [egfrCr, egfrAge, egfrSex]);

  const hba1cResult = useMemo(() => {
    try {
      return {
        data: calculateHba1cToEag({ hba1cPercent: Number(hba1cVal) }),
        error: '',
      };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Invalid input' };
    }
  }, [hba1cVal]);

  const fib4Result = useMemo(() => {
    try {
      return {
        data: calculateFib4Score({
          ageYears: Number(fibAge),
          astUL: Number(fibAst),
          altUL: Number(fibAlt),
          platelets10e9L: Number(fibPlt),
        }),
        error: '',
      };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Invalid input' };
    }
  }, [fibAge, fibAst, fibAlt, fibPlt]);

  const tabs: Array<{ id: ToolTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'symptoms', label: t('tabSymptoms'), icon: Stethoscope },
    { id: 'prep', label: t('tabPrep'), icon: Clock },
    { id: 'centers', label: t('tabCenters'), icon: MapPin },
    { id: 'calculators', label: t('tabCalculators'), icon: Calculator },
  ];

  return (
    <div className="space-y-8">
      {/* Top Toolbar: Language Switcher + Quick Helpline */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <LocaleSwitcher variant="light" />
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 pl-2">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
            {t('toolsBadge')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="tel:08879327184"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            {t('callHelpline')}
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=918879327184&text=Hello%20Henotic%20Diagnostics%2C%20I%20need%20help%20choosing%20a%20diagnostic%20test."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            {t('whatsappHelp')}
          </a>
        </div>
      </div>

      {/* Main 4-Tab Bar */}
      <div
        role="tablist"
        aria-label="Clinical Tools"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ═══════════════ TAB 1: SYMPTOM-TO-TEST MATCHER ═══════════════ */}
      {activeTab === 'symptoms' && (
        <section aria-label={t('tabSymptoms')} className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="relative">
              <label htmlFor="clinical-symptom-search" className="sr-only">
                {t('symptomSearchPlaceholder')}
              </label>
              <Search
                className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="clinical-symptom-search"
                type="text"
                value={symptomQuery}
                onChange={(e) => setSymptomQuery(e.target.value)}
                placeholder={t('symptomSearchPlaceholder')}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {POPULAR_SYMPTOM_CHIPS.map((chip) => (
                <button
                  key={chip.query}
                  type="button"
                  onClick={() => setSymptomQuery(chip.query)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                    symptomQuery.toLowerCase() === chip.query
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  {chip.labels[locale]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setBodySystem('all')}
                className={`px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                  bodySystem === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t('symptomAllSystems')}
              </button>
              {CLINICAL_BODY_SYSTEMS.map((sys) => (
                <button
                  key={sys}
                  type="button"
                  onClick={() => setBodySystem(sys)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    bodySystem === sys ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {sys}
                </button>
              ))}
            </div>
          </div>

          {symptomOutput.urgentCareBanner && (
            <div
              role="alert"
              className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 sm:p-5 flex items-start gap-3 text-rose-900"
            >
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-black">{t('urgentCareTitle')}</p>
                <p className="text-xs sm:text-sm font-medium leading-relaxed">{t('urgentCareBody')}</p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="text-lg font-black text-slate-900">
              {t('symptomMatchesTitle')} ({symptomOutput.matches.length})
            </h2>

            {symptomOutput.matches.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm font-semibold text-slate-600">
                {t('symptomNoMatches')}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {symptomOutput.matches.map((match) => (
                  <article
                    key={match.id}
                    className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                          {match.bodySystem}
                        </span>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                            match.urgencyLevel === 'urgent'
                              ? 'bg-rose-100 text-rose-800 border-rose-200'
                              : match.urgencyLevel === 'moderate'
                                ? 'bg-amber-100 text-amber-900 border-amber-200'
                                : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                          }`}
                        >
                          {match.urgencyLevel === 'urgent'
                            ? t('urgencyUrgent')
                            : match.urgencyLevel === 'moderate'
                              ? t('urgencyModerate')
                              : t('urgencyRoutine')}
                        </span>
                      </div>
                      <Link
                        prefetch={false}
                        href={match.conditionHref}
                        className="block text-base font-black text-slate-900 hover:text-blue-700 transition"
                      >
                        {match.title}
                      </Link>
                      <p className="text-xs text-slate-600 leading-relaxed">{match.description}</p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      {match.recommendedServices.map((svc) => (
                        <div
                          key={svc.slug}
                          className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 border border-slate-100"
                        >
                          <div className="min-w-0">
                            <Link
                              prefetch={false}
                              href={svc.href}
                              className="block text-xs font-extrabold text-slate-900 hover:text-blue-700 truncate"
                            >
                              {svc.label}
                            </Link>
                            {svc.henoticPrice && (
                              <p className="text-[11px] font-bold text-emerald-700">
                                ₹{svc.henoticPrice.toLocaleString('en-IN')}
                                {svc.savingsPct ? ` · Save ${svc.savingsPct}%` : ''}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => openBooking(svc.label)}
                            className="shrink-0 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-extrabold cursor-pointer"
                          >
                            {t('bookNow')}
                          </button>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ═══════════════ TAB 2: FASTING & TEST PREP CHECKLIST ═══════════════ */}
      {activeTab === 'prep' && (
        <section aria-label={t('tabPrep')} className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 mb-1">
                  {t('prepSelectTestsLabel')}
                </p>
                <p className="text-xs text-slate-600">
                  Selected: <strong className="text-slate-900">{prepPlan.selectedTests.length}</strong> test(s)
                </p>
              </div>
              <div className="w-full sm:w-48">
                <label
                  htmlFor="prep-appointment-time"
                  className="block text-xs font-extrabold text-slate-700 mb-1"
                >
                  {t('prepAppointmentTimeLabel')}
                </label>
                <input
                  id="prep-appointment-time"
                  type="time"
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {PREP_TEST_PRESETS.map((preset) => {
                const selected = selectedPrepIds.includes(preset.id);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => togglePrepTest(preset.id)}
                    className={`text-left px-3.5 py-3 rounded-2xl border transition cursor-pointer ${
                      selected
                        ? 'bg-blue-50 border-blue-500 text-blue-950 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold leading-snug">{preset.label}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />}
                    </div>
                    <p className="text-[11px] font-semibold text-slate-600 mt-1">
                      {preset.category} · {preset.fastingHours > 0 ? `${preset.fastingHours}h fasting` : 'No fasting'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">{t('prepTimelineTitle')}</h2>
                <p className="text-xs font-bold text-blue-700 mt-0.5">
                  {t('prepFastingSummaryLabel')}:{' '}
                  {prepPlan.maxFastingHours > 0
                    ? `${prepPlan.maxFastingHours} hours`
                    : t('prepNoFasting')}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  {t('prepPrintBtn')}
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(prepPlan.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {t('prepWhatsappBtn')}
                </a>
              </div>
            </div>

            <ol className="space-y-3">
              {prepPlan.timeline.map((step) => {
                const done = Boolean(checkedSteps[step.id]);
                return (
                  <li
                    key={step.id}
                    className={`flex items-start gap-3 rounded-2xl border p-4 transition ${
                      done ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <input
                      id={`prep-step-${step.id}`}
                      type="checkbox"
                      checked={done}
                      onChange={() =>
                        setCheckedSteps((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                      }
                      aria-label={step.title}
                      className="mt-1 h-4 w-4 accent-blue-600 cursor-pointer shrink-0"
                    />
                    <label htmlFor={`prep-step-${step.id}`} className="flex-1 cursor-pointer">
                      <span className="inline-block text-[11px] font-black font-mono text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded-md mb-1">
                        {step.timeLabel}
                      </span>
                      <p className={`text-sm font-black ${done ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{step.detail}</p>
                    </label>
                  </li>
                );
              })}
            </ol>

            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-indigo-900">
                {t('prepTipsTitle')}
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs font-medium text-indigo-950">
                {prepPlan.optimizationTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════ TAB 3: NEAREST NABL CENTER & PIN FINDER ═══════════════ */}
      {activeTab === 'centers' && (
        <section aria-label={t('tabCenters')} className="space-y-6">
          <form
            onSubmit={handleFindCenters}
            className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-5">
              <label
                htmlFor="center-pin-input"
                className="block text-xs font-extrabold text-slate-700 mb-1.5"
              >
                {t('centerSearchLabel')}
              </label>
              <input
                id="center-pin-input"
                type="text"
                value={centerInput}
                onChange={(e) => setCenterInput(e.target.value)}
                placeholder={t('centerSearchPlaceholder')}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="center-modality-select"
                className="block text-xs font-extrabold text-slate-700 mb-1.5"
              >
                {t('centerModalityLabel')}
              </label>
              <select
                id="center-modality-select"
                value={centerModality}
                onChange={(e) => setCenterModality(e.target.value as PartnerServiceCategory | 'all')}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
              >
                {MODALITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={centerLoading}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
              >
                {centerLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Search className="w-4 h-4" aria-hidden="true" />
                )}
                {t('centerFindBtn')}
              </button>
              <button
                type="button"
                disabled={gpsLoading}
                onClick={handleUseGps}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                {gpsLoading ? t('centerGpsLoading') : t('centerUseGpsBtn')}
              </button>
            </div>
          </form>

          {centerError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-bold text-rose-700">
              {centerError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
            <span>
              Origin: <strong className="text-slate-900">{centerResults.resolvedOrigin.label}</strong> ·{' '}
              {centerResults.totalMatchingPartners} certified center(s) match
            </span>
            {centerResults.homeCollectionInfo?.available && (
              <span className="rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1">
                Home Collection: {centerResults.homeCollectionInfo.turnaround}
              </span>
            )}
          </div>

          {centerResults.matches.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm font-semibold text-slate-600">
              {t('centerNoMatches')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {centerResults.matches.map((center) => (
                <article
                  key={center.id}
                  className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                          center.exactPinMatch
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                            : 'bg-blue-50 text-blue-700 border-blue-200'
                        }`}
                      >
                        {center.exactPinMatch
                          ? `Exact PIN ${center.pincode}`
                          : `${center.distanceKm} km · ~${center.estimatedDriveMins} min`}
                      </span>
                      <span className="text-[11px] font-bold text-slate-600">{center.partnerTier}</span>
                    </div>
                    <h3 className="text-base font-black text-slate-900">{center.displayName}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{center.address}</p>
                    <p className="text-[11px] font-semibold text-slate-700 line-clamp-2">
                      {center.modalitiesText}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                    <a
                      href={center.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      {t('centerMapsBtn')}
                    </a>
                    <Link
                      prefetch={false}
                      href={center.detailUrl}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold"
                    >
                      {t('centerDetailsBtn')}
                    </Link>
                    <button
                      type="button"
                      onClick={() => openBooking(undefined, `${center.locality} (${center.pincode})`)}
                      className="ml-auto inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      {t('centerBookBtn')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ═══════════════ TAB 4: CLINICAL BIOMARKER CALCULATORS ═══════════════ */}
      {activeTab === 'calculators' && (
        <section aria-label={t('tabCalculators')} className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['bmi', t('calcBmiTab')],
                ['egfr', t('calcEgfrTab')],
                ['hba1c', t('calcHba1cTab')],
                ['fib4', t('calcFib4Tab')],
              ] as Array<[CalcKey, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeCalc === key}
                onClick={() => setActiveCalc(key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  activeCalc === key
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
            {activeCalc === 'bmi' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 content-start">
                  <div>
                    <label htmlFor="bmi-height" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Height (cm)
                    </label>
                    <input
                      id="bmi-height"
                      type="number"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="bmi-weight" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Weight (kg)
                    </label>
                    <input
                      id="bmi-weight"
                      type="number"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="bmi-waist" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Waist (cm, opt)
                    </label>
                    <input
                      id="bmi-waist"
                      type="number"
                      value={waistCm}
                      onChange={(e) => setWaistCm(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                </div>
                {bmiResult.data ? (
                  <CalcResultCard
                    headline={`${bmiResult.data.bmi} kg/m²`}
                    badge={bmiResult.data.category}
                    severity={bmiResult.data.severity}
                    summary={bmiResult.data.summary}
                    gaugePercent={bmiResult.data.gaugePercent}
                    extra={
                      bmiResult.data.waistToHeightRatio !== null
                        ? `Waist-to-Height Ratio: ${bmiResult.data.waistToHeightRatio} ${bmiResult.data.centralAdiposityFlag ? '(Elevated ≥0.50)' : '(Healthy <0.50)'}`
                        : undefined
                    }
                    tests={bmiResult.data.suggestedTests}
                    suggestedTitle={t('calcRecommendedTests')}
                    bookLabel={t('bookNow')}
                  />
                ) : (
                  <p className="text-sm font-bold text-rose-600">{bmiResult.error}</p>
                )}
              </div>
            )}

            {activeCalc === 'egfr' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 content-start">
                  <div>
                    <label htmlFor="egfr-cr" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Creatinine (mg/dL)
                    </label>
                    <input
                      id="egfr-cr"
                      type="number"
                      step="0.1"
                      value={egfrCr}
                      onChange={(e) => setEgfrCr(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="egfr-age" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Age (years)
                    </label>
                    <input
                      id="egfr-age"
                      type="number"
                      value={egfrAge}
                      onChange={(e) => setEgfrAge(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="egfr-sex" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Biological Sex
                    </label>
                    <select
                      id="egfr-sex"
                      value={egfrSex}
                      onChange={(e) => setEgfrSex(e.target.value as 'male' | 'female')}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
                {egfrResult.data ? (
                  <CalcResultCard
                    headline={`${egfrResult.data.egfr} mL/min/1.73m²`}
                    badge={`KDIGO ${egfrResult.data.kdigoStage} · ${egfrResult.data.contrastSafetyBand}`}
                    severity={egfrResult.data.severity}
                    summary={egfrResult.data.summary}
                    gaugePercent={egfrResult.data.gaugePercent}
                    tests={egfrResult.data.suggestedTests}
                    suggestedTitle={t('calcRecommendedTests')}
                    bookLabel={t('bookNow')}
                  />
                ) : (
                  <p className="text-sm font-bold text-rose-600">{egfrResult.error}</p>
                )}
              </div>
            )}

            {activeCalc === 'hba1c' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="max-w-xs">
                  <label htmlFor="hba1c-input" className="block text-xs font-extrabold text-slate-700 mb-1">
                    HbA1c Value (%)
                  </label>
                  <input
                    id="hba1c-input"
                    type="number"
                    step="0.1"
                    value={hba1cVal}
                    onChange={(e) => setHba1cVal(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                  />
                </div>
                {hba1cResult.data ? (
                  <CalcResultCard
                    headline={`${hba1cResult.data.eagMgDl} mg/dL (${hba1cResult.data.eagMmolL} mmol/L)`}
                    badge={hba1cResult.data.category}
                    severity={hba1cResult.data.severity}
                    summary={hba1cResult.data.summary}
                    gaugePercent={hba1cResult.data.gaugePercent}
                    tests={hba1cResult.data.suggestedTests}
                    suggestedTitle={t('calcRecommendedTests')}
                    bookLabel={t('bookNow')}
                  />
                ) : (
                  <p className="text-sm font-bold text-rose-600">{hba1cResult.error}</p>
                )}
              </div>
            )}

            {activeCalc === 'fib4' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="grid grid-cols-2 gap-4 content-start">
                  <div>
                    <label htmlFor="fib-age" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Age (years)
                    </label>
                    <input
                      id="fib-age"
                      type="number"
                      value={fibAge}
                      onChange={(e) => setFibAge(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="fib-ast" className="block text-xs font-extrabold text-slate-700 mb-1">
                      AST / SGOT (U/L)
                    </label>
                    <input
                      id="fib-ast"
                      type="number"
                      value={fibAst}
                      onChange={(e) => setFibAst(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="fib-alt" className="block text-xs font-extrabold text-slate-700 mb-1">
                      ALT / SGPT (U/L)
                    </label>
                    <input
                      id="fib-alt"
                      type="number"
                      value={fibAlt}
                      onChange={(e) => setFibAlt(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="fib-plt" className="block text-xs font-extrabold text-slate-700 mb-1">
                      Platelets (×10⁹/L)
                    </label>
                    <input
                      id="fib-plt"
                      type="number"
                      value={fibPlt}
                      onChange={(e) => setFibPlt(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900"
                    />
                  </div>
                </div>
                {fib4Result.data ? (
                  <CalcResultCard
                    headline={`FIB-4: ${fib4Result.data.score}`}
                    badge={fib4Result.data.riskTier}
                    severity={fib4Result.data.severity}
                    summary={fib4Result.data.summary}
                    gaugePercent={fib4Result.data.gaugePercent}
                    tests={fib4Result.data.suggestedTests}
                    suggestedTitle={t('calcRecommendedTests')}
                    bookLabel={t('bookNow')}
                  />
                ) : (
                  <p className="text-sm font-bold text-rose-600">{fib4Result.error}</p>
                )}
              </div>
            )}

            <div className="flex items-start gap-2.5 rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700">
              <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-medium leading-relaxed">{t('calcDisclaimer')}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function CalcResultCard({
  headline,
  badge,
  severity,
  summary,
  gaugePercent,
  extra,
  tests,
  suggestedTitle,
  bookLabel,
}: {
  headline: string;
  badge: string;
  severity: 'good' | 'warn' | 'high';
  summary: string;
  gaugePercent: number;
  extra?: string;
  tests: Array<{ slug: string; label: string; href: string }>;
  suggestedTitle: string;
  bookLabel: string;
}) {
  const tone = severityTone(severity);
  return (
    <div className={`rounded-2xl border p-5 space-y-4 ${tone.card}`}>
      <div className="space-y-1.5">
        <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${tone.badge}`}>
          {badge}
        </span>
        <p className="text-2xl font-black text-slate-900">{headline}</p>
        {extra && <p className="text-xs font-extrabold text-slate-700">{extra}</p>}
      </div>

      <div className="w-full h-2.5 bg-white/80 rounded-full overflow-hidden border border-slate-200">
        <div
          className={`h-full rounded-full transition-all ${tone.bar}`}
          style={{ width: `${gaugePercent}%` }}
        />
      </div>

      <p className="text-xs font-medium text-slate-700 leading-relaxed">{summary}</p>

      <div className="space-y-2 pt-2 border-t border-slate-200/70">
        <p className="text-[11px] font-black uppercase tracking-wider text-slate-700">
          {suggestedTitle}
        </p>
        {tests.map((test) => (
          <div key={test.slug} className="flex items-center justify-between gap-2 text-xs">
            <Link prefetch={false} href={test.href} className="font-bold text-slate-900 hover:text-blue-700 truncate">
              {test.label}
            </Link>
            <button
              type="button"
              onClick={() => openBooking(test.label)}
              className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-extrabold cursor-pointer"
            >
              {bookLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
