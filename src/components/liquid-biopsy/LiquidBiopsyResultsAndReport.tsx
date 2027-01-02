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
import type { LiquidBiopsyLocationContext, LiquidBiopsyPanel } from '@/config/liquid-biopsy';
import {
  LIQUID_BIOPSY_BROCHURE_EMBED_URL,
  LIQUID_BIOPSY_BROCHURE_PDF_URL,
  LIQUID_BIOPSY_REPORT_HIGHLIGHTS,
  LIQUID_BIOPSY_RESULTS_GUIDE,
  LIQUID_BIOPSY_SAMPLE_REPORT_EMBED_URL,
  LIQUID_BIOPSY_SAMPLE_REPORT_PDF_URL,
} from '@/config/liquid-biopsy';

const HIGHLIGHT_ICONS = {
  dna: Dna,
  target: Target,
  sparkles: Sparkles,
  shield: ShieldCheck,
} as const;

export type LiquidBiopsyPdfDocType = 'report' | 'brochure';

/**
 * Cross-Browser Dual-Document Cloud PDF Viewer (Sample Medical Report + Brochure).
 * Defaults inline to Visual Preview ('summary') so SSR/mobile hydration never blocks on heavy PDF iframes.
 */
export function SampleLiquidBiopsyPdfViewer({
  docType = 'report',
  isFullScreen = false,
}: {
  docType?: LiquidBiopsyPdfDocType;
  isFullScreen?: boolean;
}) {
  const [viewMode, setViewMode] = useState<'gdocs' | 'native' | 'summary'>(
    isFullScreen ? 'gdocs' : 'summary',
  );
  const [isLoading, setIsLoading] = useState(isFullScreen);
  const [reloadKey, setReloadKey] = useState(0);

  const pdfUrl =
    docType === 'brochure' ? LIQUID_BIOPSY_BROCHURE_PDF_URL : LIQUID_BIOPSY_SAMPLE_REPORT_PDF_URL;
  const embedUrl =
    docType === 'brochure' ? LIQUID_BIOPSY_BROCHURE_EMBED_URL : LIQUID_BIOPSY_SAMPLE_REPORT_EMBED_URL;
  const docTitle =
    docType === 'brochure'
      ? 'Liquid Biopsy NGS Clinical Brochure (PDF)'
      : 'Sample Liquid Biopsy NGS Medical Report (PDF)';

  useEffect(() => {
    if (viewMode === 'summary') {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync loading indicator on viewMode change
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const fallbackTimer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(fallbackTimer);
  }, [viewMode, reloadKey, docType]);

  const handleReload = () => {
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  return (
    <div
      className={`flex flex-col bg-slate-100 ${
        isFullScreen ? 'w-full flex-1 min-h-0' : 'w-full h-[460px] sm:h-[580px] lg:h-[640px]'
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
              onClick={handleReload}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-bold transition"
              title="Reload PDF Viewer"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Reload</span>
            </button>
          )}
          <span className="hidden sm:inline text-slate-400 font-medium">
            {viewMode === 'gdocs'
              ? 'Universal Cloud PDF Renderer'
              : viewMode === 'native'
              ? 'Browser Native PDF Plugin'
              : docType === 'brochure'
              ? 'Clinical Panel Brochure Preview'
              : 'Structured NGS Variant Preview'}
          </span>
        </div>
      </div>

      <div className="relative flex-1 w-full min-h-0 bg-slate-100 overflow-hidden">
        {isLoading && viewMode !== 'summary' && (
          <div className="absolute inset-0 z-10 bg-slate-50/95 backdrop-blur-xs flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center animate-pulse">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-black text-slate-900">Loading {docTitle}...</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Rendering high-resolution pages securely</p>
            </div>
          </div>
        )}

        {viewMode === 'gdocs' && (
          <iframe
            key={`gdocs-${docType}-${reloadKey}`}
            src={`${embedUrl}&r=${reloadKey}`}
            title={`${docTitle} - Henotic Diagnostics`}
            loading="lazy"
            onLoad={() => setIsLoading(false)}
            className="w-full h-full border-0 bg-white"
            allowFullScreen
          />
        )}

        {viewMode === 'native' && (
          <object
            key={`native-${docType}-${reloadKey}`}
            data={`${pdfUrl}#toolbar=1&navpanes=0&view=FitH`}
            type="application/pdf"
            aria-label={docTitle}
            onLoad={() => setIsLoading(false)}
            className="w-full h-full bg-white"
          >
            <div className="p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-800">Inline PDF preview is unavailable on this browser.</p>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-700 text-white text-xs font-extrabold"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          </object>
        )}

        {viewMode === 'summary' && (
          <div className="w-full h-full overflow-y-auto p-4 sm:p-6 bg-white space-y-4 text-left">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-[#1f1142] to-indigo-950 text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  HENOTIC DIAGNOSTICS • CAP / NABL-ALIGNED MOLECULAR ONCOLOGY
                </p>
                <p className="text-sm font-black mt-0.5">
                  {docType === 'brochure'
                    ? 'Clinical Physician Brochure — Liquid Biopsy NGS Panels'
                    : 'Sample Liquid Biopsy NGS Report — NSCLC / Solid Tumor CGP'}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[10px] font-black">
                {docType === 'brochure' ? 'Streck / PAXgene Protocol' : 'UMI Depth: 0.1% VAF LoD'}
              </span>
            </div>

            {docType === 'report' ? (
              <div className="rounded-xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                      <th className="py-2 px-3 font-black">Biomarker / Gene</th>
                      <th className="py-2 px-3 font-black">Alteration</th>
                      <th className="py-2 px-3 font-black">VAF / Score</th>
                      <th className="py-2 px-3 font-black">Clinical Match</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-emerald-50/40">
                      <td className="py-2 px-3 font-bold text-slate-900">EGFR Exon 19</td>
                      <td className="py-2 px-3">p.E746_A750del (Tier I)</td>
                      <td className="py-2 px-3 font-black text-emerald-700">4.2% VAF</td>
                      <td className="py-2 px-3 font-bold text-emerald-800">FDA/NCCN TKI Sensitive</td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="py-2 px-3 font-bold text-slate-900">EGFR Exon 20</td>
                      <td className="py-2 px-3">p.T790M Resistance</td>
                      <td className="py-2 px-3 font-black text-amber-700">0.8% VAF</td>
                      <td className="py-2 px-3 font-bold text-amber-800">3rd-Gen TKI Eligible</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-slate-900">bTMB Signature</td>
                      <td className="py-2 px-3">Blood Tumor Mutational Burden</td>
                      <td className="py-2 px-3 font-bold">11.4 mut/Mb</td>
                      <td className="py-2 px-3 font-semibold text-purple-800">IO Assessment Ready</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-slate-900">MSI Status</td>
                      <td className="py-2 px-3">Microsatellite Stability</td>
                      <td className="py-2 px-3 font-bold">MSS</td>
                      <td className="py-2 px-3 text-slate-600">Standard Chemotherapy / TKI</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 space-y-1">
                  <span className="font-black text-purple-950 block">1. Targeted 50+ Genes</span>
                  <span className="text-slate-700 block">EGFR, KRAS, ALK, BRAF, PIK3CA, BRCA — 7–10 Days TAT (₹45,000)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <span className="font-black text-emerald-950 block">2. Comprehensive 500+ CGP</span>
                  <span className="text-slate-700 block">SNVs, CNVs, Fusions, bTMB &amp; MSI-High — 10–12 Days (₹90,000)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-pink-50 border border-pink-200 space-y-1">
                  <span className="font-black text-pink-950 block">3. Ultra-Deep MRD Assay</span>
                  <span className="text-slate-700 block">&lt;0.01% VAF Recurrence &amp; Longitudinal Tracking — 10–14 Days (₹75,000)</span>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <strong>Dual MD Governance:</strong> Verified by Dr. Prathibha Patil (MD Molecular Genetics, MMC 61719) &amp; Dr. Amulya Patil (MD Pathology, MMC 2010/01/0129). Switch to <strong>PDF Viewer</strong> above or open fullscreen to inspect the complete official multi-page PDF.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface LiquidBiopsyResultsAndReportProps {
  defaultPanel?: LiquidBiopsyPanel;
  locationContext?: LiquidBiopsyLocationContext;
  onOpenSampleModal: (docType: LiquidBiopsyPdfDocType) => void;
  onOpenBooking: (panel?: LiquidBiopsyPanel) => void;
}

/**
 * Interactive 3-Zone Results Guide + 4 Report Highlights + Dual-Document PDF Viewer (Report & Brochure).
 */
export default function LiquidBiopsyResultsAndReport({
  defaultPanel,
  locationContext,
  onOpenSampleModal,
  onOpenBooking,
}: LiquidBiopsyResultsAndReportProps) {
  const [selectedOutcomeId, setSelectedOutcomeId] = useState('actionable');
  const [activeDocType, setActiveDocType] = useState<LiquidBiopsyPdfDocType>('report');
  const selectedOutcome =
    LIQUID_BIOPSY_RESULTS_GUIDE.find((z) => z.id === selectedOutcomeId) ??
    LIQUID_BIOPSY_RESULTS_GUIDE[0];

  const activePdfUrl =
    activeDocType === 'brochure' ? LIQUID_BIOPSY_BROCHURE_PDF_URL : LIQUID_BIOPSY_SAMPLE_REPORT_PDF_URL;

  return (
    <div className="space-y-10">
      {/* Understanding Liquid Biopsy Results (3 Outcomes) */}
      <section
        id="understanding-liquid-biopsy-results"
        aria-labelledby="understanding-liquid-biopsy-results-heading"
        className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
              Clinical Interpretation Explorer
            </span>
            <h2
              id="understanding-liquid-biopsy-results-heading"
              className="text-2xl sm:text-3xl font-black text-slate-950 mt-1"
            >
              Understanding Liquid Biopsy NGS Outcomes &amp; VAF %
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking(defaultPanel)}
            className="self-start lg:self-auto inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-extrabold hover:bg-purple-900 transition"
          >
            <Calendar className="w-4 h-4 text-emerald-300" aria-hidden="true" />
            <span>Book With Oncology Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LIQUID_BIOPSY_RESULTS_GUIDE.map((outcome) => {
            const isSelected = outcome.id === selectedOutcomeId;
            return (
              <button
                key={outcome.id}
                type="button"
                onClick={() => setSelectedOutcomeId(outcome.id)}
                className={`text-left rounded-2xl border p-4 sm:p-5 transition ${
                  isSelected
                    ? `ring-2 ${outcome.ringClass} bg-white shadow-md`
                    : 'border-slate-200 bg-slate-50/70 hover:bg-white'
                }`}
              >
                <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${outcome.barClass} mb-3`} />
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wider ${outcome.badgeClass}`}
                >
                  {outcome.zoneLabel}
                </span>
                <h3 className="text-base font-black text-slate-950 mt-2">{outcome.title}</h3>
                <p className="text-xs font-bold text-slate-500 mt-0.5">{outcome.scoreRange}</p>
              </button>
            );
          })}
        </div>

        <div className={`rounded-2xl border p-5 space-y-2 ${selectedOutcome.focusClass}`}>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${selectedOutcome.dotClass}`} />
            <h4 className="text-sm sm:text-base font-black">{selectedOutcome.title}</h4>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">
            <strong>Molecular Meaning:</strong> {selectedOutcome.meaning}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed">
            <strong>Next Oncology Action:</strong> {selectedOutcome.clinicalFocus}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {LIQUID_BIOPSY_REPORT_HIGHLIGHTS.map((hl) => {
            const HlIcon = HIGHLIGHT_ICONS[hl.iconKey];
            return (
              <div
                key={hl.code}
                className={`relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 flex flex-col justify-between gap-3 ${hl.hoverBorder}`}
              >
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${hl.topBar}`} />
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`w-8 h-8 rounded-xl border flex items-center justify-center ${hl.iconWrap}`}>
                      <HlIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase ${hl.tagClass}`}>
                      {hl.tag}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-950">{hl.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{hl.desc}</p>
                </div>
                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${hl.dotClass}`} />
                    <span>{hl.footer}</span>
                  </span>
                  <span className="text-[10px] font-black text-slate-400">{hl.code}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sample Report & Clinical Brochure Dual-Document PDF Showcase */}
      <section
        id="sample-liquid-biopsy-pdf-report"
        aria-labelledby="sample-liquid-biopsy-report-heading"
        className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg overflow-hidden"
      >
        <div className="p-5 sm:p-8 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Official Sample Oncology PDF &amp; Clinical Brochure</span>
            </span>
            <h2
              id="sample-liquid-biopsy-report-heading"
              className="text-2xl sm:text-3xl font-black text-slate-950"
            >
              Inspect Sample Liquid Biopsy NGS Report &amp; Brochure
              {locationContext?.locationName ? ` — ${locationContext.locationName}` : ''}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveDocType('report')}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                  activeDocType === 'report'
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                Sample Report PDF
              </button>
              <button
                type="button"
                onClick={() => setActiveDocType('brochure')}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                  activeDocType === 'brochure'
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                Clinical Brochure PDF
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenSampleModal(activeDocType)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-extrabold transition"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Fullscreen PDF</span>
            </button>

            <a
              href={activePdfUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs font-extrabold transition"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
          </div>
        </div>

        <SampleLiquidBiopsyPdfViewer docType={activeDocType} />
      </section>
    </div>
  );
}
