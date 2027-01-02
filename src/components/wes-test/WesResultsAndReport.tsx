'use client';

import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Dna,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import type { WesLocationContext, WesPanel } from '@/config/wes-test';
import {
  WES_BROCHURE_EMBED_URL,
  WES_BROCHURE_PDF_URL,
  WES_REPORT_HIGHLIGHTS,
  WES_RESULTS_GUIDE,
  WES_SAMPLE_REPORT_EMBED_URL,
  WES_SAMPLE_REPORT_PDF_URL,
} from '@/config/wes-test';

const HIGHLIGHT_ICONS = {
  dna: Dna,
  target: Target,
  sparkles: Sparkles,
  shield: ShieldCheck,
} as const;

export type WesPdfDocType = 'report' | 'brochure';

/**
 * Dual-Document Cloud PDF Viewer (Sample WES Report + Clinical Brochure).
 * Inline mode defaults to Visual Preview ('summary') so SSR/mobile hydration never blocks on heavy PDF iframes.
 */
export function SampleWesPdfViewer({
  docType = 'report',
  isFullScreen = false,
}: {
  docType?: WesPdfDocType;
  isFullScreen?: boolean;
}) {
  const [viewMode, setViewMode] = useState<'gdocs' | 'native' | 'summary'>(
    isFullScreen ? 'gdocs' : 'summary',
  );
  const [isLoading, setIsLoading] = useState(isFullScreen);
  const [reloadKey, setReloadKey] = useState(0);

  const pdfUrl = docType === 'brochure' ? WES_BROCHURE_PDF_URL : WES_SAMPLE_REPORT_PDF_URL;
  const embedUrl = docType === 'brochure' ? WES_BROCHURE_EMBED_URL : WES_SAMPLE_REPORT_EMBED_URL;
  const docTitle =
    docType === 'brochure'
      ? 'Whole Exome Sequencing Clinical Brochure (PDF)'
      : 'Sample Whole Exome Sequencing Medical Report (PDF)';

  useEffect(() => {
    if (viewMode === 'summary') {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync loading indicator on viewMode change
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(timer);
  }, [viewMode, reloadKey, docType]);

  return (
    <div
      className={`flex flex-col bg-slate-100 ${
        isFullScreen ? 'w-full flex-1 min-h-0' : 'w-full h-[460px] sm:h-[560px]'
      }`}
    >
      <div className="px-3 py-2 bg-slate-900/95 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-white/10">
          {(
            [
              { id: 'summary', label: 'Visual Preview' },
              { id: 'gdocs', label: 'PDF Viewer' },
              { id: 'native', label: 'Direct PDF' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg font-extrabold transition ${
                viewMode === mode.id ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {viewMode !== 'summary' && (
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setReloadKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-bold"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Reload</span>
            </button>
          )}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold"
          >
            <Download className="w-3 h-3" aria-hidden="true" />
            <span>Open PDF</span>
          </a>
        </div>
      </div>

      <div className="relative flex-1 min-h-0">
        {viewMode === 'summary' ? (
          <div className="h-full overflow-y-auto p-5 sm:p-8 bg-gradient-to-br from-white via-purple-50/40 to-emerald-50/40 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900">
                  {docType === 'brochure' ? 'Clinical Brochure' : 'ACMG / AMP 5-Tier Format'}
                </span>
                <h4 className="mt-1.5 text-lg sm:text-xl font-black text-slate-950">{docTitle}</h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Instant lightweight preview hosted on <span className="font-mono">cdn.henoticdiagnostics.com</span>. Switch tabs above to load the full interactive PDF renderer.
                </p>
              </div>
              <FileText className="w-9 h-9 text-purple-600 shrink-0" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WES_REPORT_HIGHLIGHTS.map((hl) => {
                const Icon = HIGHLIGHT_ICONS[hl.iconKey];
                return (
                  <div key={hl.code} className="rounded-xl bg-white border border-slate-200 p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Icon className="w-4 h-4 text-purple-700" aria-hidden="true" />
                      <span className="text-[10px] font-black uppercase text-emerald-700">{hl.tag}</span>
                    </div>
                    <p className="text-sm font-black text-slate-950">{hl.title}</p>
                    <p className="text-xs text-slate-600">{hl.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setViewMode('gdocs')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold hover:bg-purple-900 transition"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Load Interactive PDF Viewer</span>
              </button>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs font-extrabold hover:bg-slate-50 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Download Original PDF</span>
              </a>
            </div>
          </div>
        ) : viewMode === 'gdocs' ? (
          <iframe
            key={`gdocs-${docType}-${reloadKey}`}
            src={embedUrl}
            title={docTitle}
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
          />
        ) : (
          <iframe
            key={`native-${docType}-${reloadKey}`}
            src={pdfUrl}
            title={docTitle}
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
          />
        )}
      </div>
    </div>
  );
}

export default function WesResultsAndReport({
  defaultPanel,
  locationContext,
  onOpenSampleModal,
  onOpenBooking,
}: {
  defaultPanel?: WesPanel;
  locationContext?: WesLocationContext;
  onOpenSampleModal: (docType: WesPdfDocType) => void;
  onOpenBooking: (panel?: WesPanel) => void;
}) {
  const [activeResultId, setActiveResultId] = useState(WES_RESULTS_GUIDE[0].id);
  const [activeDoc, setActiveDoc] = useState<WesPdfDocType>('report');
  const activeResult = WES_RESULTS_GUIDE.find((r) => r.id === activeResultId) ?? WES_RESULTS_GUIDE[0];

  return (
    <section
      id="sample-wes-pdf-report"
      className="scroll-mt-28 rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-8"
    >
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Understanding Your WES Report (ACMG / AMP 5-Tier)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore how Pathogenic, VUS, and Negative Whole Exome results guide medical care
              {locationContext?.locationName ? ` for ${locationContext.locationName} families` : ''}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenSampleModal('report')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full-Screen Report</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking(defaultPanel)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-purple-900 text-white text-xs font-extrabold"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book WES</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {WES_RESULTS_GUIDE.map((item) => {
            const active = item.id === activeResultId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveResultId(item.id)}
                className={`text-left rounded-2xl border p-4 transition ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-purple-300'
                }`}
              >
                <span className={`text-[10px] font-black uppercase tracking-wider ${active ? 'text-emerald-300' : 'text-purple-700'}`}>
                  {item.zoneLabel}
                </span>
                <p className="text-sm font-black mt-1">{item.title}</p>
                <p className={`text-xs mt-0.5 ${active ? 'text-slate-300' : 'text-slate-600'}`}>{item.scoreRange}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-purple-50/75 via-white to-emerald-50/60 border border-purple-200/80 p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-purple-800">Clinical Interpretation</p>
            <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">{activeResult.meaning}</p>
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-emerald-800">Recommended Next Step</p>
            <p className="text-sm text-slate-800 mt-1.5 leading-relaxed flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" aria-hidden="true" />
              <span>{activeResult.clinicalFocus}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Embedded Dual PDF Viewer */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveDoc('report')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                activeDoc === 'report' ? 'bg-purple-700 text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              Sample WES Report (PDF)
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('brochure')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                activeDoc === 'brochure' ? 'bg-purple-700 text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              Clinical Brochure (PDF)
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenSampleModal(activeDoc)}
            className="inline-flex items-center gap-1 text-xs font-extrabold text-purple-700 hover:underline"
          >
            <Maximize2 className="w-3.5 h-3.5" /> Expand
          </button>
        </div>

        <SampleWesPdfViewer docType={activeDoc} />
      </div>
    </section>
  );
}
