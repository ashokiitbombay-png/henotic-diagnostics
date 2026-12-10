'use client';

import { useState } from 'react';
import {
  Calendar,
  CheckSquare,
  ClipboardCheck,
  Dna,
  Droplets,
  FileText,
  FlaskConical,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Square,
  Stethoscope,
  Target,
} from 'lucide-react';
import type { LiquidBiopsyPanel, LiquidBiopsyProcessIconName } from '@/config/liquid-biopsy';
import {
  PRE_TEST_CHECKLIST,
  PREREQUISITES_LIST,
  PROCESS_STEPS,
  SAMPLE_COLLECTION_SPECS,
} from '@/config/liquid-biopsy';

const STEP_ICONS: Record<LiquidBiopsyProcessIconName, typeof Stethoscope> = {
  Stethoscope,
  Target,
  Droplets,
  ShieldCheck,
  Dna,
  Microscope,
  FileText,
  HeartHandshake,
};

interface LiquidBiopsyProcessAndPrepProps {
  defaultPanel?: LiquidBiopsyPanel;
  onOpenBooking: (panel?: LiquidBiopsyPanel) => void;
}

/**
 * Prerequisites, 8-Step Liquid Biopsy NGS Workflow, Sample Collection Specs & Interactive Checklist.
 */
export default function LiquidBiopsyProcessAndPrep({
  defaultPanel,
  onOpenBooking,
}: LiquidBiopsyProcessAndPrepProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    tubes: true,
    nofasting: true,
  });

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = PRE_TEST_CHECKLIST.filter((i) => checkedItems[i.id]).length;

  return (
    <section
      id="liquid-biopsy-preparation"
      aria-labelledby="liquid-biopsy-process-heading"
      className="space-y-8"
    >
      {/* Top Split: Clinical Prerequisites + Pre-Test Interactive Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-extrabold uppercase tracking-wider text-purple-900">
              <ClipboardCheck className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
              <span>Pre-Analytical Guidelines</span>
            </span>
            <h2
              id="liquid-biopsy-process-heading"
              className="text-2xl sm:text-3xl font-black text-slate-950 mt-2 tracking-tight"
            >
              Prerequisites, Sample Specs &amp; 8-Step NGS Workflow
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Validated cfDNA stabilization and clinical record correlation maximize somatic ctDNA yield.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PREREQUISITES_LIST.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1"
              >
                <span className="block text-xs font-black text-purple-900">{item.req}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Checklist + Sample Specs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-emerald-200/80 shadow-lg p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-black text-slate-950">Pre-Collection Checklist</h3>
                <p className="text-xs text-slate-600">Tap to confirm readiness before blood draw</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black">
                {checkedCount} / {PRE_TEST_CHECKLIST.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {PRE_TEST_CHECKLIST.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className={`w-full text-left p-3 rounded-2xl border transition flex items-start gap-3 ${
                      isChecked
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-slate-50/70 border-slate-200 hover:border-purple-200'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-slate-950">{item.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded-md border text-[9px] font-extrabold uppercase tracking-wider shrink-0 ${item.badgeClass}`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-[#1a1338] to-slate-900 text-white p-5 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <h3 className="text-base font-black">cfDNA Sample Technical Specifications</h3>
            </div>
            <dl className="space-y-2 text-xs">
              {SAMPLE_COLLECTION_SPECS.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1.5 border-b border-white/10 last:border-b-0"
                >
                  <dt className="text-slate-400 font-bold">{spec.param}</dt>
                  <dd className="text-white font-semibold sm:text-right">{spec.detail}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onOpenBooking(defaultPanel)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black transition"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Schedule 24/7 Ambient cfDNA Pickup</span>
            </button>
          </div>
        </div>
      </div>

      {/* 8-Step End-to-End Diagnostic Workflow */}
      <div className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10 space-y-6">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
            End-to-End Chain of Custody
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            8-Step Liquid Biopsy NGS Diagnostic Journey
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((st) => {
            const StepIcon = STEP_ICONS[st.iconName];
            return (
              <div
                key={st.code}
                className={`relative overflow-hidden rounded-2xl bg-slate-50/75 border border-slate-200/90 p-4 flex flex-col justify-between gap-3 transition hover:bg-white hover:shadow-md ${st.hoverBorder}`}
              >
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${st.topBar}`} />
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center ${st.iconWrap}`}
                    >
                      <StepIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wider ${st.badgeClass}`}
                    >
                      {st.step}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-950 leading-snug">{st.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${st.dotClass}`} />
                    <span>{st.metric}</span>
                  </span>
                  <span className="text-[10px] font-black text-slate-400">{st.code}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
