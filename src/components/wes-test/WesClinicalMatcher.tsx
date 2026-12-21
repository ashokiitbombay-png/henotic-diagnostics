'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, CheckSquare, Sparkles, Square } from 'lucide-react';
import type { WesPanel } from '@/config/wes-test';
import {
  WES_CLINICAL_SCENARIOS,
  WES_GENETICS_ADDONS,
  formatWesINR,
} from '@/config/wes-test';

interface WesClinicalMatcherProps {
  panels: WesPanel[];
  onOpenBooking: (panel: WesPanel) => void;
}

export default function WesClinicalMatcher({ panels, onOpenBooking }: WesClinicalMatcherProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const recommended = (() => {
    const byId = (id: string) => panels.find((p) => p.id === id);
    if (selectedIds.includes('pediatric-neuro') || selectedIds.includes('family-planning-trio')) {
      return byId('wes-trio-family') ?? panels[0];
    }
    if (selectedIds.includes('rare-undiagnosed') || selectedIds.includes('mitochondrial-metabolic')) {
      return byId('wes-plus-mtdna-cnv') ?? panels[0];
    }
    if (selectedIds.length > 0) {
      return byId('wes-singleton') ?? panels[0];
    }
    return byId('wes-plus-mtdna-cnv') ?? panels[0];
  })();

  return (
    <section
      aria-labelledby="wes-matcher-heading"
      className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-extrabold uppercase tracking-wider text-purple-900">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>Interactive Panel Matcher</span>
          </span>
          <h2 id="wes-matcher-heading" className="mt-2 text-2xl sm:text-3xl font-black text-slate-950">
            Which Whole Exome Sequencing Panel Fits Your Case?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select one or more clinical indications below to preview the recommended WES tier.
          </p>
        </div>

        {recommended && (
          <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 text-white p-4 shrink-0 md:max-w-xs w-full space-y-2 shadow-lg">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              Recommended Match ({selectedIds.length || 'Default'} selected)
            </p>
            <p className="text-sm font-black leading-snug">{recommended.title}</p>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-lg font-black text-white">₹{formatWesINR(recommended.offerPrice)}</span>
              <button
                type="button"
                onClick={() => onOpenBooking(recommended)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-slate-950 hover:bg-purple-50 text-xs font-extrabold transition"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book Match</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {WES_CLINICAL_SCENARIOS.map((sc) => {
          const active = selectedIds.includes(sc.id);
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => toggle(sc.id)}
              aria-pressed={active}
              className={`text-left rounded-2xl border p-4 transition-all ${
                active
                  ? 'border-purple-500 bg-purple-50/80 ring-2 ring-purple-200 shadow-sm'
                  : 'border-slate-200 bg-slate-50/50 hover:border-purple-300 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white border border-slate-200 text-purple-800">
                  {sc.code} · {sc.tag}
                </span>
                {active ? (
                  <CheckSquare className="w-4 h-4 text-purple-700 shrink-0" aria-hidden="true" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                )}
              </div>
              <h3 className="text-sm font-black text-slate-950 leading-snug">{sc.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{sc.desc}</p>
              <span className="mt-2 inline-block text-[10px] font-extrabold text-emerald-700">
                Suggests: {sc.matchHint}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-4 border-t border-slate-100">
        <p className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
          Companion Genetics &amp; Collection Services
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {WES_GENETICS_ADDONS.map((addon) => (
            <Link
              key={addon.code}
              href={addon.href}
              prefetch={false}
              className="group rounded-xl border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/40 p-3.5 transition flex flex-col justify-between gap-2"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">{addon.tag}</span>
                <p className="text-sm font-black text-slate-900 mt-0.5 group-hover:text-purple-800">{addon.name}</p>
                <p className="text-xs text-slate-600 mt-1">{addon.purpose}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 group-hover:text-purple-800">
                {addon.footer} <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
