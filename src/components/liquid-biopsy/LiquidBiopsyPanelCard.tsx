import Image from 'next/image';
import { Activity, Calendar, CheckCircle2, ChevronRight, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import type { LiquidBiopsyPanel } from '@/config/liquid-biopsy';
import { formatLiquidBiopsyINR } from '@/config/liquid-biopsy';
import CurvedMedicalLines from './CurvedMedicalLines';

interface LiquidBiopsyPanelCardProps {
  panel: LiquidBiopsyPanel;
  locationName?: string;
  onOpenDrawer: (panel: LiquidBiopsyPanel) => void;
  onOpenBooking: (panel: LiquidBiopsyPanel) => void;
}

function getCardHighlights(panel: LiquidBiopsyPanel): string[] {
  const formatted = panel.parameters.map((row) =>
    row.detail ? `${row.param} — ${row.detail}` : row.param,
  );
  if (formatted.length <= 4) {
    return formatted;
  }
  const remaining = formatted.length - 3;
  return [...formatted.slice(0, 3), `+ ${remaining} more markers (${panel.totalTestsLabel})`];
}

/** 3D Pop-Out Color-Arch Liquid Biopsy NGS Rate Card matching Health Checkup & Allergy cards. */
export default function LiquidBiopsyPanelCard({
  panel,
  locationName,
  onOpenDrawer,
  onOpenBooking,
}: LiquidBiopsyPanelCardProps) {
  const highlights = getCardHighlights(panel);
  const viewAllLabel =
    panel.parameters.length <= 4
      ? `View All ${panel.parameters.length} Groups`
      : `View All ${panel.parameters.length} Biomarkers`;

  return (
    <article
      id={`panel-${panel.id}`}
      aria-labelledby={`panel-title-${panel.id}`}
      className={`group relative flex flex-col rounded-[2rem] bg-white border ${
        panel.popular ? 'border-emerald-300 ring-2 ring-emerald-200/70 shadow-xl' : 'border-slate-200/90 shadow-lg'
      } transition-all duration-300 hover:-translate-y-1.5 overflow-hidden scroll-mt-28 w-full`}
    >
      {/* Top-Left Obsidian Badge */}
      <div className="absolute top-3 left-4 z-20">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-900 text-white shadow-sm tracking-wider uppercase">
          <Sparkles className="w-3 h-3 text-amber-400" aria-hidden="true" />
          <span>{panel.topPillLabel}</span>
        </span>
      </div>

      {/* Top-Right Discount Pill */}
      <div className="absolute top-3 right-4 z-20">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-black tracking-wide bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md">
          {panel.discountBadge}
        </span>
      </div>

      {/* Top Pastel Arched Backdrop + 3D Cutout */}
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
            loading="eager"
            sizes="(max-width: 640px) 220px, 260px"
            quality={75}
            className="h-[228px] max-h-[228px] w-auto object-contain object-bottom drop-shadow-[0_18px_20px_rgba(0,0,0,0.22)] select-none pointer-events-none"
          />
        </div>

        {/* Floating Price Pill */}
        <div className="absolute bottom-4 right-4 z-20 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-slate-200/90 text-right">
          <div className="text-[10px] sm:text-xs text-slate-400 line-through font-bold">
            MRP ₹{formatLiquidBiopsyINR(panel.mrp)}
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
            ₹{formatLiquidBiopsyINR(panel.offerPrice)}
          </div>
        </div>

        <div
          className={`absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t ${panel.archTheme.gradientBelowImage} pointer-events-none z-10`}
          aria-hidden="true"
        />
      </div>

      {/* Bottom Body */}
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
          id={`panel-title-${panel.id}`}
          className="text-lg sm:text-xl font-black text-slate-900 tracking-tight group-hover:text-purple-900 transition-colors duration-200 leading-snug"
        >
          {panel.badgeNumber}. {panel.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-slate-500 font-medium line-clamp-2 mt-1 mb-3">
          {panel.subtitle}
        </p>

        <ul className="space-y-1.5 mb-4">
          {highlights.map((item, hIdx) => (
            <li key={hIdx} className="flex items-center gap-2 text-xs text-slate-700 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" aria-hidden="true" />
              <span className="font-medium truncate">{item}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-1.5 py-2 px-2.5 sm:py-2.5 sm:px-3 bg-slate-50 rounded-xl text-[11px] font-semibold text-slate-600 mb-4 border border-slate-100">
          <div className="flex items-center gap-1.5 truncate">
            <Clock className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{panel.tat}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{locationName ? `For ${locationName}` : panel.recommendedFor}</span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 mt-auto">
          <div className="flex items-baseline justify-between mb-3 gap-2">
            <div>
              <span className="text-[10px] sm:text-xs text-slate-500 font-medium block">
                Save ₹{formatLiquidBiopsyINR(panel.savings)} Today
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-slate-950">
                  ₹{formatLiquidBiopsyINR(panel.offerPrice)}
                </span>
                <span className="text-xs line-through text-slate-600 font-semibold">
                  <span className="sr-only">Original price </span>MRP ₹{formatLiquidBiopsyINR(panel.mrp)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenDrawer(panel)}
              className="min-h-[44px] px-2 text-xs font-bold text-purple-700 hover:text-purple-900 inline-flex items-center gap-0.5 underline-offset-2 hover:underline transition-colors text-right shrink-0"
            >
              <span>{viewAllLabel}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking(panel)}
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-xl bg-gradient-to-r ${panel.archTheme.ctaGradient} text-white text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transition-all active:scale-[0.98]`}
          >
            <Calendar className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span>Book {panel.testsCountNumber} {panel.testsCountUnit}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
