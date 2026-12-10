import { CheckCircle2, Minus, ShieldCheck } from 'lucide-react';
import { COMPARISON_ROWS } from '@/config/liquid-biopsy';

function StatusCell({ val }: { val: string }) {
  if (val === 'included') {
    return (
      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-xs">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
        <span>Included</span>
      </span>
    );
  }
  if (val === 'excluded') {
    return (
      <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
        <Minus className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Not Covered</span>
      </span>
    );
  }
  return <span className="text-xs font-extrabold text-purple-900">{val}</span>;
}

/** Responsive Desktop Table + Mobile Cards comparing Targeted 50+, MRD, and Comprehensive 500+ CGP. */
export default function LiquidBiopsyComparisonTable() {
  return (
    <section
      id="liquid-biopsy-comparison"
      aria-labelledby="liquid-biopsy-comparison-heading"
      className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-extrabold uppercase tracking-wider text-purple-900">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>Clinical Genomic Matrix</span>
          </span>
          <h2
            id="liquid-biopsy-comparison-heading"
            className="text-2xl sm:text-3xl font-black text-slate-950 mt-2 tracking-tight"
          >
            Targeted 50+ vs Ultra-Deep MRD vs 500+ Pan-Cancer CGP
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Compare variant classes, VAF analytical sensitivity, immunotherapy biomarkers, and companion diagnostic depth.
          </p>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4 font-extrabold">Genomic Feature / Capability</th>
              <th className="py-3.5 px-4 font-extrabold text-purple-200">Targeted 50+ (₹45,000)</th>
              <th className="py-3.5 px-4 font-extrabold text-pink-200">MRD Assay (₹75,000)</th>
              <th className="py-3.5 px-4 font-extrabold text-emerald-300">500+ Gene CGP (₹90,000)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {COMPARISON_ROWS.map((row, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                <td className="py-3 px-4 font-bold text-slate-900">{row.parameter}</td>
                <td className="py-3 px-4"><StatusCell val={row.targeted} /></td>
                <td className="py-3 px-4"><StatusCell val={row.mrd} /></td>
                <td className="py-3 px-4"><StatusCell val={row.comprehensive} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {COMPARISON_ROWS.map((row, idx) => (
          <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
            <h3 className="text-xs font-black text-slate-950 leading-snug">{row.parameter}</h3>
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="rounded-xl bg-white p-2 border border-purple-100">
                <span className="block text-[10px] font-bold text-purple-700 mb-0.5">Targeted</span>
                <StatusCell val={row.targeted} />
              </div>
              <div className="rounded-xl bg-white p-2 border border-pink-100">
                <span className="block text-[10px] font-bold text-pink-700 mb-0.5">MRD</span>
                <StatusCell val={row.mrd} />
              </div>
              <div className="rounded-xl bg-white p-2 border border-emerald-100">
                <span className="block text-[10px] font-bold text-emerald-700 mb-0.5">500+ CGP</span>
                <StatusCell val={row.comprehensive} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
