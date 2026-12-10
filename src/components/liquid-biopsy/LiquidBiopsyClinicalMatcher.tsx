'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  Calendar,
  Check,
  ChevronRight,
  ClipboardCheck,
  Dna,
  Microscope,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
} from 'lucide-react';
import type { LiquidBiopsyPanel, LiquidBiopsyPanelCode } from '@/config/liquid-biopsy';
import {
  CLINICAL_SCENARIOS,
  LIQUID_BIOPSY_SPECTRUM_CSS,
  ONCOLOGY_ADDONS,
  formatLiquidBiopsyINR,
} from '@/config/liquid-biopsy';

interface LiquidBiopsyClinicalMatcherProps {
  panels: LiquidBiopsyPanel[];
  onOpenBooking: (panel?: LiquidBiopsyPanel) => void;
}

const SCENARIO_ICONS = {
  tissue: AlertCircle,
  driver: Target,
  cgp: Dna,
  resistance: Activity,
  mrd: Microscope,
  longitudinal: ClipboardCheck,
} as const;

const ADDON_ICONS = {
  tissue: Microscope,
  germline: Dna,
  imaging: Target,
  markers: Activity,
  organ: Stethoscope,
} as const;

/**
 * Interactive 6-Scenario Precision Oncology Matcher + 5 Companion Oncology Add-Ons.
 */
export default function LiquidBiopsyClinicalMatcher({
  panels,
  onOpenBooking,
}: LiquidBiopsyClinicalMatcherProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'tissue-insufficient',
    'immunotherapy-cgp',
  ]);

  const toggleScenario = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const recommendedPanel = useMemo(() => {
    const selectedScenarios = CLINICAL_SCENARIOS.filter((s) => selectedIds.includes(s.id));
    const codes = new Set<LiquidBiopsyPanelCode>(
      selectedScenarios.map((s) => s.recommendedPanelCode),
    );
    const preferredCode: LiquidBiopsyPanelCode = codes.has('LB-CGP-500')
      ? 'LB-CGP-500'
      : codes.has('LB-MRD-DEEP')
      ? 'LB-MRD-DEEP'
      : 'LB-TARGETED-50';
    return panels.find((p) => p.code === preferredCode) ?? panels[0];
  }, [panels, selectedIds]);

  return (
    <section
      id="liquid-biopsy-eligibility"
      aria-labelledby="liquid-biopsy-eligibility-heading"
      className="relative rounded-[2rem] sm:rounded-[2.25rem] bg-white/95 backdrop-blur-xl border border-purple-200/75 shadow-[0_22px_60px_-18px_rgba(88,28,135,0.14)] overflow-hidden p-4 sm:p-8 lg:p-10 space-y-8"
    >
      <div
        className="absolute top-0 inset-x-0 h-1.5"
        style={{ background: LIQUID_BIOPSY_SPECTRUM_CSS }}
        aria-hidden="true"
      />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-1">
        <div className="max-w-3xl space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-extrabold uppercase tracking-wider text-purple-900">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>Interactive Precision Oncology Selector</span>
          </span>
          <h2
            id="liquid-biopsy-eligibility-heading"
            className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight"
          >
            Which Liquid Biopsy NGS Panel Fits Your Clinical Scenario?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Select one or more clinical needs below to dynamically match between our{' '}
            <strong>50+ Gene Targeted Panel</strong>,{' '}
            <strong>500+ Gene Pan-Cancer CGP</strong>, or{' '}
            <strong>Ultra-Deep MRD Assay</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedIds([])}
          className="self-start lg:self-auto inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Selection ({selectedIds.length})</span>
        </button>
      </div>

      {/* 6 Clinical Scenario Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CLINICAL_SCENARIOS.map((sc) => {
          const isSelected = selectedIds.includes(sc.id);
          const IconComp = SCENARIO_ICONS[sc.iconKey];
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => toggleScenario(sc.id)}
              aria-pressed={isSelected}
              className={`group relative overflow-hidden rounded-2xl border text-left p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between gap-3 ${
                isSelected
                  ? sc.selectedCard
                  : `bg-white border-slate-200/90 shadow-xs ${sc.hoverBorder}`
              }`}
            >
              <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${sc.topBar}`} />
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${sc.iconWrap}`}
                    >
                      <IconComp className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wider ${sc.tagClass}`}
                    >
                      {sc.tag}
                    </span>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition ${
                      isSelected
                        ? sc.selectedCheck
                        : 'bg-slate-50 border-slate-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-slate-950 leading-snug">
                  {sc.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{sc.desc}</p>
              </div>

              <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${sc.dotClass}`} />
                  <span>Best Match: {sc.matchHint}</span>
                </span>
                <span className="text-[10px] font-black text-slate-400">{sc.code}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Recommendation Strip */}
      {recommendedPanel && (
        <div className="rounded-2xl bg-gradient-to-r from-slate-950 via-[#1f1343] to-indigo-950 text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl border border-purple-400/20">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {selectedIds.length > 0
                  ? `Recommended Match (${selectedIds.length} Scenario${selectedIds.length > 1 ? 's' : ''} Selected)`
                  : 'Default Recommended Oncology Panel'}
              </span>
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white">
              {recommendedPanel.title} — ₹{formatLiquidBiopsyINR(recommendedPanel.offerPrice)}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {recommendedPanel.totalTestsCount} • {recommendedPanel.tat} • {recommendedPanel.sampleType}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking(recommendedPanel)}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shrink-0 transition"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Recommended Panel</span>
          </button>
        </div>
      )}

      {/* Companion Oncology Workup Add-Ons (5 Cards) */}
      <div className="pt-2 border-t border-slate-100 space-y-4">
        <div>
          <h3 className="text-lg sm:text-xl font-black text-slate-950">
            Companion Precision Oncology Workup Add-Ons
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Coordinate reflex tissue CGP, hereditary germline BRCA testing, PET-CT staging, and organ fitness labs alongside your ctDNA draw.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {ONCOLOGY_ADDONS.map((addon) => {
            const AddonIcon = ADDON_ICONS[addon.iconKey];
            return (
              <Link
                key={addon.href}
                href={addon.href}
                prefetch={false}
                className={`group relative overflow-hidden rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all p-4 flex flex-col justify-between gap-3 ${addon.hoverBorder}`}
              >
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${addon.topBar}`} />
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center ${addon.iconWrap}`}
                    >
                      <AddonIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wider ${addon.tagClass}`}
                    >
                      {addon.tag}
                    </span>
                  </div>
                  <span className="block text-sm font-black text-slate-950 group-hover:text-purple-800 transition-colors">
                    {addon.name}
                  </span>
                  <span className="block text-xs text-slate-600 leading-relaxed">
                    {addon.purpose}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${addon.dotClass}`} />
                    <span>{addon.footer}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
