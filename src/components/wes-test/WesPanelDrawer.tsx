'use client';

import { useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, Droplets, ShieldCheck, X } from 'lucide-react';
import type { WesPanel } from '@/config/wes-test';
import { formatWesINR } from '@/config/wes-test';

interface WesPanelDrawerProps {
  panel: WesPanel | null;
  onClose: () => void;
  onBook: (panel: WesPanel) => void;
}

export default function WesPanelDrawer({ panel, onClose, onBook }: WesPanelDrawerProps) {
  useEffect(() => {
    if (!panel) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [panel, onClose]);

  if (!panel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wes-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 px-5 py-4 flex items-start justify-between gap-3">
          <div>
            <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${panel.archTheme.badgeBg}`}>
              {panel.topPillLabel} · {panel.code}
            </span>
            <h3 id="wes-drawer-title" className="mt-1.5 text-lg font-black text-slate-950 leading-snug">
              {panel.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel details"
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div className="rounded-2xl bg-purple-50/70 border border-purple-200/80 p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-slate-500 line-through">MRP ₹{formatWesINR(panel.mrp)}</p>
              <p className="text-2xl font-black text-slate-950">₹{formatWesINR(panel.offerPrice)}</p>
              <p className="text-xs font-bold text-emerald-700">Save ₹{formatWesINR(panel.savings)} ({panel.discountBadge})</p>
            </div>
            <div className="text-right text-xs font-semibold text-slate-600 space-y-1">
              <p className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-purple-600" /> {panel.tat}</p>
              <p className="inline-flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-rose-500" /> {panel.sampleType}</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{panel.subtitle}</p>

          <div className="rounded-2xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-2 bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider px-4 py-2.5">
              <span>{panel.colHeaders[0]}</span>
              <span>{panel.colHeaders[1]}</span>
            </div>
            <div className="divide-y divide-slate-100">
              {panel.parameters.map((row, idx) => (
                <div key={idx} className="grid grid-cols-2 gap-3 px-4 py-3 text-xs sm:text-sm">
                  <span className="font-bold text-slate-900 flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.param}</span>
                  </span>
                  <span className="text-slate-600 font-medium">{row.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 text-xs text-emerald-900 flex items-center gap-2 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>CAP/CLIA &amp; NABL-aligned GRCh38 pipeline with dual MD Molecular Genetics &amp; Pathology sign-off.</span>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4">
          <button
            type="button"
            onClick={() => {
              const selected = panel;
              onClose();
              onBook(selected);
            }}
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-2xl bg-gradient-to-r ${panel.archTheme.ctaGradient} text-white font-extrabold text-sm shadow-lg`}
          >
            <Calendar className="w-4 h-4" />
            <span>Book Now — ₹{formatWesINR(panel.offerPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
