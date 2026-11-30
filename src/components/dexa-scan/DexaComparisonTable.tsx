'use client';

import { useState } from 'react';
import { Check, Layers, Minus } from 'lucide-react';
import { DEXA_COMPARISON_ROWS } from '@/config/dexa-scan';

function StatusBadge({ value, highlight = false }: { value: string; highlight?: boolean }) {
  if (value === 'included') {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold ${
          highlight ? 'bg-emerald-100 text-emerald-900' : 'bg-purple-50 text-purple-800'
        }`}
      >
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Included</span>
      </span>
    );
  }
  if (value === 'excluded') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-400 text-xs font-semibold">
        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return (
    <span className="inline-block px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-900 text-[11px] font-extrabold">
      {value}
    </span>
  );
}

const TIERS = [
  { key: 'single' as const, label: 'Single-Site', price: '₹4,500' },
  { key: 'dual' as const, label: '3 Body Parts', price: '₹4,950' },
  { key: 'whole' as const, label: 'Whole Body', price: '₹6,000' },
];

/** Mobile-native Tier Switcher (< md) + Desktop 4-Column Comparison Matrix (>= md). */
export default function DexaComparisonTable() {
  const [mobileTier, setMobileTier] = useState<'single' | 'dual' | 'whole'>('dual');

  return (
    <section
      id="dexa-comparison"
      aria-labelledby="dexa-comparison-title"
      className="rounded-[2rem] sm:rounded-[2.5rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-purple-800 bg-purple-50 px-3 py-1 rounded-full border border-purple-200/70 mb-2">
            <Layers className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>Side-by-Side Comparison Matrix</span>
          </span>
          <h2 id="dexa-comparison-title" className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Single-Site vs 3 Body Parts vs Whole Body DEXA Scan
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-md">
          Compare coverage across WHO T-Scores, FRAX® 10-year fracture probability, visceral fat (VAT), and lean muscle mass.
        </p>
      </div>

      {/* Mobile Tier Switcher (< md) */}
      <div className="md:hidden space-y-4">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200">
          {TIERS.map((tier) => (
            <button
              key={tier.key}
              type="button"
              onClick={() => setMobileTier(tier.key)}
              className={`min-h-[44px] py-2 px-2 rounded-xl text-center transition ${
                mobileTier === tier.key
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white/60'
              }`}
            >
              <span className="block text-[11px] font-extrabold leading-tight">{tier.label}</span>
              <span className="block text-xs font-black text-emerald-400">{tier.price}</span>
            </button>
          ))}
        </div>

        <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 overflow-hidden bg-white">
          {DEXA_COMPARISON_ROWS.map((row, idx) => (
            <li
              key={idx}
              className="flex items-center justify-between gap-3 px-4 py-3 text-xs bg-white even:bg-slate-50/70"
            >
              <span className="font-bold text-slate-900 leading-snug">{row.parameter}</span>
              <div className="shrink-0">
                <StatusBadge
                  value={row[mobileTier]}
                  highlight={mobileTier === 'dual'}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop Matrix (>= md) */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-950 text-white">
              <th className="py-4 px-5 font-black text-xs uppercase tracking-wider">
                Clinical Parameter &amp; Coverage
              </th>
              <th className="py-4 px-5 text-center font-black">
                <span className="block text-xs uppercase text-purple-300">Single-Site</span>
                <span className="text-base font-black text-white">₹4,500</span>
              </th>
              <th className="py-4 px-5 text-center font-black bg-emerald-950/60">
                <span className="block text-xs uppercase text-emerald-300">3 Body Parts ★</span>
                <span className="text-base font-black text-white">₹4,950</span>
              </th>
              <th className="py-4 px-5 text-center font-black">
                <span className="block text-xs uppercase text-pink-300">Whole Body</span>
                <span className="text-base font-black text-white">₹6,000</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {DEXA_COMPARISON_ROWS.map((row, idx) => (
              <tr key={idx} className="bg-white even:bg-slate-50/60 hover:bg-purple-50/30 transition-colors">
                <td className="py-3.5 px-5 font-bold text-slate-900">{row.parameter}</td>
                <td className="py-3.5 px-5 text-center">
                  <StatusBadge value={row.single} />
                </td>
                <td className="py-3.5 px-5 text-center bg-emerald-50/35">
                  <StatusBadge value={row.dual} highlight />
                </td>
                <td className="py-3.5 px-5 text-center">
                  <StatusBadge value={row.whole} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
