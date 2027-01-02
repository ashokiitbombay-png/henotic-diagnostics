'use client';

import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Download, ExternalLink, FileText, Maximize2, RefreshCw } from 'lucide-react';
import type { DexaLocationContext, DexaPanel } from '@/config/dexa-scan';
import {
  DEXA_REPORT_HIGHLIGHTS,
  DEXA_RESULTS_GUIDE,
  DEXA_SAMPLE_REPORT_PDF_URL,
} from '@/config/dexa-scan';

const DEXA_SAMPLE_REPORT_EMBED_URL = `https://docs.google.com/gview?url=${encodeURIComponent(
  DEXA_SAMPLE_REPORT_PDF_URL,
)}&embedded=true`;

/** Cross-Browser Sample DEXA BMD Report PDF Viewer (Cloud Viewer / Direct / Structured Summary). */
export function SampleDexaPdfViewer({ isFullScreen = false }: { isFullScreen?: boolean }) {
  const [viewMode, setViewMode] = useState<'gdocs' | 'native' | 'summary'>(
    isFullScreen ? 'gdocs' : 'summary',
  );
  const [isLoading, setIsLoading] = useState(isFullScreen);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (viewMode === 'summary') {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync loading indicator on viewMode change
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const fallbackTimer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(fallbackTimer);
  }, [viewMode, reloadKey]);

  const handleReload = () => {
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  return (
    <div
      className={`flex flex-col bg-slate-100 ${
        isFullScreen ? 'w-full flex-1 min-h-0' : 'w-full h-[440px] sm:h-[580px] lg:h-[640px]'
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
              : 'Structured Sample Breakdown'}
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
              <p className="text-xs sm:text-sm font-black text-slate-900">
                Loading Sample DEXA BMD Report (PDF)...
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Rendering high-resolution pages securely</p>
            </div>
          </div>
        )}

        {viewMode === 'gdocs' && (
          <iframe
            key={`gdocs-${reloadKey}`}
            src={`${DEXA_SAMPLE_REPORT_EMBED_URL}&r=${reloadKey}`}
            title="Sample DEXA Bone Density Medical Report PDF - Henotic Diagnostics"
            loading="lazy"
            onLoad={() => setIsLoading(false)}
            className="w-full h-full border-0 bg-white"
            allowFullScreen
          />
        )}

        {viewMode === 'native' && (
          <object
            key={`native-${reloadKey}`}
            data={`${DEXA_SAMPLE_REPORT_PDF_URL}#toolbar=1&navpanes=0&view=FitH`}
            type="application/pdf"
            aria-label="Direct Sample DEXA Bone Density Medical Report PDF"
            onLoad={() => setIsLoading(false)}
            className="w-full h-full bg-white"
          >
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50 space-y-3">
              <FileText className="w-10 h-10 text-purple-700" aria-hidden="true" />
              <p className="text-sm font-black text-slate-900">Direct PDF plugin is unavailable in this view</p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setViewMode('gdocs')}
                  className="px-4 py-2 rounded-xl bg-purple-700 text-white text-xs font-extrabold"
                >
                  Use Cloud PDF Viewer
                </button>
                <a
                  href={DEXA_SAMPLE_REPORT_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold"
                >
                  Open PDF in New Tab
                </a>
              </div>
            </div>
          </object>
        )}

        {viewMode === 'summary' && (
          <div className="w-full h-full overflow-y-auto p-4 sm:p-6 bg-white">
            <div className="max-w-3xl mx-auto border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-5 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-700">
                    Henotic Diagnostics • Kharghar, Navi Mumbai
                  </span>
                  <h5 className="text-base sm:text-lg font-black text-slate-950">
                    DEXA Bone Mineral Density (BMD) Sample Report
                  </h5>
                  <p className="text-[11px] text-slate-500">
                    Patient: Anonymised Sample • Modality: Dual-Energy X-Ray Absorptiometry (DXA)
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-extrabold">
                  MD Radiology Verified
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-2.5 px-3 font-extrabold">Anatomical Site</th>
                      <th className="py-2.5 px-3 font-extrabold">BMD (g/cm²)</th>
                      <th className="py-2.5 px-3 font-extrabold">WHO T-Score</th>
                      <th className="py-2.5 px-3 font-extrabold">Z-Score</th>
                      <th className="py-2.5 px-3 font-extrabold">WHO Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="bg-white">
                      <td className="py-2.5 px-3 font-bold text-slate-900">Lumbar Spine (L1–L4)</td>
                      <td className="py-2.5 px-3 text-slate-700">0.942</td>
                      <td className="py-2.5 px-3 font-black text-amber-700">-1.6</td>
                      <td className="py-2.5 px-3 text-slate-700">-0.4</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                          Osteopenia
                        </span>
                      </td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="py-2.5 px-3 font-bold text-slate-900">Total Hip (Left)</td>
                      <td className="py-2.5 px-3 text-slate-700">0.895</td>
                      <td className="py-2.5 px-3 font-black text-emerald-700">-0.8</td>
                      <td className="py-2.5 px-3 text-slate-700">+0.2</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr className="bg-white">
                      <td className="py-2.5 px-3 font-bold text-slate-900">Femoral Neck</td>
                      <td className="py-2.5 px-3 text-slate-700">0.788</td>
                      <td className="py-2.5 px-3 font-black text-amber-700">-1.4</td>
                      <td className="py-2.5 px-3 text-slate-700">-0.3</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                          Osteopenia
                        </span>
                      </td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="py-2.5 px-3 font-bold text-slate-900">Forearm (33% Radius)</td>
                      <td className="py-2.5 px-3 text-slate-700">0.691</td>
                      <td className="py-2.5 px-3 font-black text-emerald-700">-0.6</td>
                      <td className="py-2.5 px-3 text-slate-700">+0.4</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                          Normal
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-3.5 rounded-xl bg-purple-50/80 border border-purple-200/80 text-xs text-slate-700 leading-relaxed">
                <strong className="text-purple-950 block mb-0.5">Radiologist Clinical Impression (Sample):</strong>
                Mild osteopenia noted at the Lumbar Spine (L1–L4) and Femoral Neck per WHO criteria. Total Hip and Distal Forearm BMD are within normal limits. Recommend clinical correlation with serum Vitamin D, Calcium, and 10-year FRAX® fracture risk assessment.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface DexaResultsAndReportProps {
  defaultPanel?: DexaPanel;
  locationContext?: DexaLocationContext;
  onOpenSampleModal: () => void;
  onOpenBooking: (panel?: DexaPanel) => void;
}

/** Interactive WHO T-Score Spectrum Explorer & Official Sample Report Showcase. */
export default function DexaResultsAndReport({
  defaultPanel,
  locationContext,
  onOpenSampleModal,
  onOpenBooking,
}: DexaResultsAndReportProps) {
  const [activeTScoreIdx, setActiveTScoreIdx] = useState(0);
  const selectedZone = DEXA_RESULTS_GUIDE[activeTScoreIdx] ?? DEXA_RESULTS_GUIDE[0];
  const areaSuffix = locationContext?.locationName
    ? ` for ${locationContext.locationName} Patients`
    : locationContext?.regionName
    ? ` Across ${locationContext.regionName}`
    : '';

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Interactive WHO T-Score Explorer */}
      <section
        id="dexa-tscore-explorer"
        aria-labelledby="dexa-tscore-title"
        className="rounded-[2rem] sm:rounded-[2.5rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10"
      >
        <div className="text-center max-w-2xl mx-auto mb-7">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>WHO Diagnostic Criteria Explorer</span>
          </span>
          <h3 id="dexa-tscore-title" className="text-2xl sm:text-3xl font-black text-slate-950">
            Understanding Your DEXA T-Score &amp; Z-Score
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
            Tap any WHO bone density zone below to inspect diagnostic thresholds, fracture risk, and next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {DEXA_RESULTS_GUIDE.map((zone, idx) => {
            const isActive = idx === activeTScoreIdx;
            return (
              <button
                key={zone.zone}
                type="button"
                onClick={() => setActiveTScoreIdx(idx)}
                aria-pressed={isActive}
                className={`text-left p-4 sm:p-5 rounded-2xl border bg-white transition-all ${
                  isActive
                    ? zone.ringClass
                    : 'border-slate-200 hover:border-purple-200 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${zone.badgeClass}`}>
                    {zone.zone}
                  </span>
                  <span className="text-xs font-black text-slate-900">T-Score: {zone.scoreRange}</span>
                </div>
                <h4 className="text-base font-black text-slate-950">{zone.title}</h4>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">{zone.riskLabel}</p>
                <div className={`mt-3 h-1.5 w-full rounded-full bg-gradient-to-r ${zone.barClass}`} />
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${selectedZone.badgeClass}`}>
                {selectedZone.title} (T-Score {selectedZone.scoreRange})
              </span>
              <span className="text-xs font-bold text-slate-500">{selectedZone.riskLabel}</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed font-medium">{selectedZone.meaning}</p>
            <p className="text-xs sm:text-sm text-purple-900 font-bold">
              Recommended Action: <span className="font-semibold text-slate-700">{selectedZone.nextStep}</span>
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenBooking(defaultPanel)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-slate-950 hover:bg-purple-950 text-white text-xs sm:text-sm font-extrabold shadow-md transition"
            >
              <Calendar className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Check Your BMD Score</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sample Medical Report Showcase */}
      <section
        id="sample-dexa-report"
        aria-labelledby="sample-dexa-report-title"
        className="rounded-[2rem] sm:rounded-[2.5rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg overflow-hidden"
      >
        <div className="p-5 sm:p-8 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-900 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              Verified Same-Day Radiology Output
            </span>
            <h3 id="sample-dexa-report-title" className="text-2xl sm:text-3xl font-black mt-0.5">
              Official Sample DEXA Medical Report{areaSuffix}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Inspect exact BMD (g/cm²), WHO T-Score, Z-Score, FRAX® risk, and radiologist clinical impression before your appointment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSampleModal}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold transition"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Full Screen</span>
            </button>
            <a
              href={DEXA_SAMPLE_REPORT_PDF_URL}
              download="Henotic-Diagnostics-Sample-DEXA-BMD-Report.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-black shadow-md transition"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={DEXA_SAMPLE_REPORT_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-white text-slate-950 hover:bg-purple-50 text-xs font-extrabold transition"
            >
              <span>Open Tab</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 sm:p-6 bg-slate-50 border-b border-slate-200">
          {DEXA_REPORT_HIGHLIGHTS.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <h4 className="text-xs font-black text-purple-950">{item.title}</h4>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <SampleDexaPdfViewer />
      </section>
    </div>
  );
}
