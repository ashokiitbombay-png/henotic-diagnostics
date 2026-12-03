'use client';

import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Droplets,
  FileText,
  FlaskConical,
  Gauge,
  HeartHandshake,
  Home,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import type { AllergyPanel, AllergyProcessIconName } from '@/config/allergy-test';
import {
  ALLERGY_PREREQUISITES,
  ALLERGY_PRE_TEST_INSTRUCTIONS,
  ALLERGY_PROCEDURE_SPECS,
  ALLERGY_PROCESS_STEPS,
} from '@/config/allergy-test';

const STEP_ICONS: Record<AllergyProcessIconName, typeof Stethoscope> = {
  Stethoscope,
  Home,
  Droplets,
  ShieldCheck,
  FlaskConical,
  Gauge,
  FileText,
  HeartHandshake,
};

interface AllergyProcessAndPrepProps {
  defaultPanel?: AllergyPanel;
  onOpenBooking: (panel?: AllergyPanel) => void;
}

/** Prerequisites, Immunoassay Specs, Interactive 6-item Readiness Checklist & 8-Step Process. */
export default function AllergyProcessAndPrep({
  defaultPanel,
  onOpenBooking,
}: AllergyProcessAndPrepProps) {
  const [checkedPrepIds, setCheckedPrepIds] = useState<string[]>(['nofasting', 'antihistamines']);

  const togglePrepItem = (id: string) => {
    setCheckedPrepIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const progressPct = Math.round((checkedPrepIds.length / ALLERGY_PRE_TEST_INSTRUCTIONS.length) * 100);

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Row 1: Prerequisites + Procedure Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-7 rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8">
          <div className="mb-5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
              Clinical Screening Eligibility &amp; Safety Notes
            </span>
            <h2 id="allergy-process-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Allergy Test Prerequisites &amp; Preparation
            </h2>
          </div>

          <div className="divide-y divide-slate-200/80 rounded-2xl border border-slate-200 overflow-hidden">
            {ALLERGY_PREREQUISITES.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 p-3.5 sm:px-4 bg-white even:bg-slate-50/70"
              >
                <span className="sm:col-span-4 text-xs font-extrabold text-purple-950">{item.req}</span>
                <span className="sm:col-span-8 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specs + Interactive Checklist */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white p-5 sm:p-7 shadow-xl border border-purple-800/40">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              Laboratory &amp; Safety Overview
            </span>
            <h3 className="text-xl sm:text-2xl font-black mt-1 mb-4">
              Specific IgE Assay Specifications
            </h3>
            <dl className="divide-y divide-white/10">
              {ALLERGY_PROCEDURE_SPECS.map((spec, idx) => (
                <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                  <dt className="text-xs font-bold text-slate-300">{spec.param}</dt>
                  <dd className="text-xs sm:text-[13px] font-extrabold text-white sm:text-right">{spec.detail}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onOpenBooking(defaultPanel)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Home Collection Slot</span>
            </button>
          </div>

          <div className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950">
                  Pre-Test Readiness Checklist
                </h3>
                <p className="text-[11px] text-slate-500 font-semibold">
                  Tap items before blood draw ({checkedPrepIds.length}/{ALLERGY_PRE_TEST_INSTRUCTIONS.length})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckedPrepIds(['nofasting', 'antihistamines'])}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition"
                aria-label="Reset readiness checklist"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden mb-4">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="space-y-2.5">
              {ALLERGY_PRE_TEST_INSTRUCTIONS.map((item) => {
                const checked = checkedPrepIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePrepItem(item.id)}
                    aria-pressed={checked}
                    className={`w-full text-left p-3 rounded-2xl border transition-all ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-300 shadow-xs'
                        : 'bg-slate-50/80 border-slate-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          checked ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-xs font-extrabold text-slate-900">{item.title}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${item.badgeStyle}`}>
                            {item.timing}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: 8-Step Clinical Workflow */}
      <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[11px] font-extrabold uppercase tracking-wider text-purple-800 mb-2">
            <FlaskConical className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>Step-by-Step Clinical Workflow</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
            How Your 5-Minute Allergy Blood Test Works
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ALLERGY_PROCESS_STEPS.map((step, idx) => {
            const IconComp = STEP_ICONS[step.iconName];
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-purple-300 transition flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 text-[11px] font-black uppercase tracking-wider">
                    {step.step}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <IconComp className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  </div>
                </div>
                <h4 className="text-sm sm:text-base font-black text-slate-950 leading-snug">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
