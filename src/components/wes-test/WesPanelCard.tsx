import Image from 'next/image';
import { Activity, Calendar, CheckCircle2, ChevronRight, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import type { WesPanel } from '@/config/wes-test';
import { formatWesINR } from '@/config/wes-test';
import CurvedMedicalLines from './CurvedMedicalLines';

interface WesPanelCardProps {
  panel: WesPanel;
  locationName?: string;
  onOpenDrawer: (panel: WesPanel) => void;
  onOpenBooking: (panel: WesPanel) => void;
}

export default function WesPanelCard({
  panel,
  locationName,
  onOpenDrawer,
  onOpenBooking,
}: WesPanelCardProps) {
  const highlights = panel.parameters
    .slice(0, 3)
    .map((row) => (row.detail ? `${row.param} — ${row.detail}` : row.param));
  if (panel.parameters.length > 3) {
    highlights.push(`+ ${panel.parameters.length - 3} more (${panel.totalTestsLabel})`);
  }

  return (
    <article
      id={`panel-${panel.id}`}
      aria-labelledby={`wes-panel-title-${panel.id}`}
      className={`group relative flex flex-col rounded-[2rem] bg-white border ${
        panel.popular ? 'border-emerald-300 ring-2 ring-emerald-200/70 shadow-xl' : 'border-slate-200/90 shadow-lg'
      } transition-all duration-300 hover:-translate-y-1.5 overflow-hidden scroll-mt-28 w-full`}
    >
      <div className="absolute top-3 left-4 z-20">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-900 text-white shadow-sm tracking-wider uppercase">
          <Sparkles className="w-3 h-3 text-amber-400" aria-hidden="true" />
          <span>{panel.topPillLabel}</span>
        </span>
      </div>

      <div className="absolute top-3 right-4 z-20">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-black tracking-wide bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md">
          {panel.discountBadge}
        </span>
      </div>

      <div
        className={`relative h-64 pt-4 pb-0 px-4 flex justify-center items-end overflow-visible shrink-0 bg-gradient-to-b ${panel.archTheme.cardHeaderTint}`}
      >
        <div
          className={`absolute bottom-0 w-[86%] sm:w-[84%] h-[200px] rounded-t-[105px] ${panel.archTheme.archBg} border-t-2 border-x ${panel.archTheme.accentBorder} shadow-inner transition-transform duration-300 group-hover:scale-[1.02] overflow-hidden`}
        >
          <CurvedMedicalLines strokeColor={panel.archTheme.lineColor} />
        </div>

        <div
          className={`absolute bottom-6 w-44 h-44 rounded-full ${panel.archTheme.glow} blur-2xl opacity-50 pointer-events-none`}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full flex justify-center items-end -mt-10 group-hover:-translate-y-2 transition-transform duration-300 ease-out">
          <Image
            src={panel.imageUrl}
            alt={panel.imageAlt}
            width={panel.imageWidth}
            height={panel.imageHeight}
            sizes="(max-width: 640px) 220px, 260px"
            quality={75}
            className="h-[224px] max-h-[224px] w-auto object-contain object-bottom drop-shadow-[0_18px_20px_rgba(0,0,0,0.22)] select-none pointer-events-none"
          />
        </div>

        <div className="absolute bottom-4 right-4 z-20 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-slate-200/90 text-right">
          <div className="text-[10px] sm:text-xs text-slate-400 line-through font-bold">
            MRP ₹{formatWesINR(panel.mrp)}
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
            ₹{formatWesINR(panel.offerPrice)}
          </div>
        </div>

        <div
          className={`absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t ${panel.archTheme.gradientBelowImage} pointer-events-none z-10`}
          aria-hidden="true"
        />
      </div>

      <div className="flex-1 flex flex-col p-5 sm:p-6 bg-white rounded-b-[2rem] border-t border-slate-100">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex flex-wrap gap-1">
            {panel.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border ${panel.archTheme.badgeBg}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 text-white font-extrabold text-xs shadow-sm shrink-0">
            <Activity className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>{panel.testsCountNumber}</span>
          </div>
        </div>

        <h3
          id={`wes-panel-title-${panel.id}`}
          className="text-lg sm:text-xl font-black text-slate-950 leading-snug"
        >
          {panel.title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{panel.subtitle}</p>

        <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
          {highlights.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-purple-600 shrink-0" aria-hidden="true" />
            {panel.tat}
          </span>
          <span className="inline-flex items-center gap-1 justify-end text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Save ₹{formatWesINR(panel.savings)}
          </span>
        </div>

        <div className="mt-auto pt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => onOpenBooking(panel)}
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-2xl bg-gradient-to-r ${panel.archTheme.ctaGradient} text-white font-extrabold text-sm shadow-md transition hover:-translate-y-0.5 active:scale-[0.98]`}
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>
              Book{locationName ? ` in ${locationName}` : ' This Panel'} — ₹{formatWesINR(panel.offerPrice)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer(panel)}
            className="w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-purple-50 hover:border-purple-200 text-slate-800 hover:text-purple-900 font-bold text-xs transition"
          >
            <span>View All {panel.parameters.length} Parameters</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
