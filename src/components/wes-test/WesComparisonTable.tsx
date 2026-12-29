'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { WES_COMPARISON_ROWS } from '@/config/wes-test';

function MatrixValue({ value, dark = false }: { value: string; dark?: boolean }) {
  if (value === 'included') {
    return (
      <span
        role="img"
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
          dark ? 'bg-emerald-400/20 text-emerald-300' : 'bg-emerald-100 text-emerald-700'
        }`}
        aria-label="Included"
      >
        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
      </span>
    );
  }
  if (value === 'excluded') {
    return (
      <span
        role="img"
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
          dark ? 'text-slate-400' : 'text-slate-600'
        }`}
        aria-label="Not included"
      >
        <Minus className="w-3.5 h-3.5" />
      </span>
    );
  }
  return (
    <span className={`text-xs font-extrabold ${dark ? 'text-emerald-200' : 'text-slate-900'}`}>
      {value}
    </span>
  );
}

export default function WesComparisonTable() {
  const [mobileTab, setMobileTab] = useState<'singleton' | 'extended' | 'trio'>('extended');

  return (
    <section
      aria-labelledby="wes-comparison-heading"
      className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 id="wes-comparison-heading" className="text-2xl sm:text-3xl font-black text-slate-950">
            Singleton WES vs WES + mtDNA &amp; CNV vs Trio WES
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Side-by-side comparison of sequencing depth, variant coverage, mitochondrial genome, parental phasing, and diagnostic yield.
          </p>
        </div>

        <Link
          prefetch={false}
          href="/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900 transition shrink-0"
        >
          <span>Full Guide: WES vs CES vs WGS</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Mobile Tab Selector */}
      <div className="md:hidden grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-100">
        {(
          [
            { id: 'singleton', label: 'Singleton' },
            { id: 'extended', label: 'WES+mtDNA' },
            { id: 'trio', label: 'Trio WES' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileTab(tab.id)}
            className={`py-2 px-2 rounded-xl text-xs font-extrabold transition ${
              mobileTab === tab.id ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
              <th className="p-4">Genomic Feature</th>
              <th className="p-4 text-center hidden md:table-cell">Singleton WES (₹40K)</th>
              <th className="p-4 text-center hidden md:table-cell bg-purple-800">WES + mtDNA &amp; CNV (₹60K)</th>
              <th className="p-4 text-center hidden md:table-cell">Trio WES (₹85K)</th>
              <th className="p-4 text-center md:hidden bg-purple-800">
                {mobileTab === 'singleton' ? 'Singleton' : mobileTab === 'extended' ? 'WES+mtDNA' : 'Trio WES'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {WES_COMPARISON_ROWS.map((row, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900">{row.parameter}</td>
                <td className="p-4 text-center hidden md:table-cell">
                  <MatrixValue value={row.singleton} />
                </td>
                <td className="p-4 text-center hidden md:table-cell bg-slate-900 text-white">
                  <MatrixValue value={row.extended} dark />
                </td>
                <td className="p-4 text-center hidden md:table-cell">
                  <MatrixValue value={row.trio} />
                </td>
                <td className="p-3.5 text-center md:hidden bg-purple-50/50">
                  <MatrixValue value={row[mobileTab]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
