'use client';

import { useState } from 'react';
import {
  CheckSquare,
  ChevronDown,
  Dna,
  Droplets,
  FileText,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Square,
  Stethoscope,
  Target,
} from 'lucide-react';
import type { WesPanel } from '@/config/wes-test';
import {
  WES_PRE_TEST_CHECKLIST,
  WES_PREREQUISITES_LIST,
  WES_PROCESS_STEPS,
  WES_SAMPLE_COLLECTION_SPECS,
} from '@/config/wes-test';

const PROCESS_ICONS = {
  stethoscope: Stethoscope,
  target: Target,
  droplets: Droplets,
  shield: ShieldCheck,
  dna: Dna,
  microscope: Microscope,
  file: FileText,
  heart: HeartHandshake,
} as const;

export default function WesProcessAndPrep({
  defaultPanel,
  onOpenBooking,
}: {
  defaultPanel?: WesPanel;
  onOpenBooking: (panel?: WesPanel) => void;
}) {
  const [checkedIds, setCheckedIds] = useState<string[]>(['nofasting']);
  const [showAllPrereqs, setShowAllPrereqs] = useState(false);

  const toggle = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const progressPct = Math.round((checkedIds.length / WES_PRE_TEST_CHECKLIST.length) * 100);
  const visiblePrereqs = showAllPrereqs ? WES_PREREQUISITES_LIST : WES_PREREQUISITES_LIST.slice(0, 5);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Sample Specs & Pre-Test Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-2xl font-black text-slate-950">Prerequisites &amp; Sample Specifications</h2>
            <p className="text-sm text-slate-600 mt-1">
              Zero fasting needed. Prepare clinical notes and prior genetics reports to maximize diagnostic yield.
            </p>
          </div>

          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
            {visiblePrereqs.map((item, idx) => (
              <div key={idx} className="p-3.5 sm:p-4 bg-white grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-xs sm:text-sm">
                <span className="font-extrabold text-purple-900">{item.req}</span>
                <span className="sm:col-span-2 text-slate-600 leading-relaxed">{item.detail}</span>
              </div>
            ))}
          </div>

          {WES_PREREQUISITES_LIST.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAllPrereqs((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-700 hover:text-purple-900"
            >
              <span>{showAllPrereqs ? 'Show fewer prerequisites' : `Show all ${WES_PREREQUISITES_LIST.length} prerequisites`}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showAllPrereqs ? 'rotate-180' : ''}`} />
            </button>
          )}

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {WES_SAMPLE_COLLECTION_SPECS.map((spec, idx) => (
              <div key={idx} className="bg-white rounded-xl p-3 border border-slate-100">
                <span className="block text-[10px] font-black uppercase tracking-wider text-slate-500">{spec.param}</span>
                <span className="block font-bold text-slate-900 mt-0.5">{spec.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[2rem] bg-white/95 border border-emerald-100 p-5 sm:p-8 shadow-sm space-y-4 flex flex-col">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-black text-slate-950">Pre-Test Checklist</h3>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-black text-emerald-800">
                {progressPct}% Ready
              </span>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-2.5 flex-1">
            {WES_PRE_TEST_CHECKLIST.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item.id)}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-2.5 ${
                    checked ? 'bg-emerald-50/70 border-emerald-300' : 'bg-slate-50/70 border-slate-200 hover:bg-white'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">{item.badge}</span>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking(defaultPanel)}
            className="w-full min-h-[46px] rounded-2xl bg-slate-900 hover:bg-purple-900 text-white text-sm font-extrabold transition"
          >
            Schedule Home EDTA Collection
          </button>
        </div>
      </section>

      {/* 8-Step Laboratory Pipeline */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">8-Step Whole Exome Sequencing Workflow</h2>
          <p className="text-sm text-slate-600 mt-1">
            From HPO clinical intake and gentle EDTA venipuncture to GRCh38 bioinformatics and dual MD sign-off.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WES_PROCESS_STEPS.map((st) => {
            const Icon = PROCESS_ICONS[st.iconKey];
            return (
              <div
                key={st.code}
                className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50/70 to-white p-4 space-y-2 hover:border-purple-300 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-purple-100 text-purple-700">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-bold text-slate-500">{st.code} · {st.phase}</span>
                </div>
                <h3 className="text-sm font-black text-slate-950">{st.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                <span className="inline-block text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  {st.metric}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
