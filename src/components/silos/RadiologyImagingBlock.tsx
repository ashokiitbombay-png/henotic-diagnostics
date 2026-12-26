import React from 'react';
import { ScanLine } from 'lucide-react';
import type { VerifiedPartnerRecord } from '@/lib/pseo/partner-coverage';

interface RadiologyImagingBlockProps {
  partner?: VerifiedPartnerRecord | null;
}

/** Displays ONLY partner-verified Tesla/slice/AERB specs; returns null when none exist. */
export default function RadiologyImagingBlock({ partner }: RadiologyImagingBlockProps) {
  if (!partner) return null;
  const { mriTesla, ctSlices, aerbLicence } = partner.equipment;
  if (!mriTesla && !ctSlices && !aerbLicence) return null;

  return (
    <section className="bg-blue-50/70 rounded-2xl border border-blue-200 p-5 space-y-2.5">
      <div className="flex items-center gap-2 text-blue-900 font-black text-sm">
        <ScanLine size={16} />
        Verified Imaging Equipment Specifications
      </div>
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        {mriTesla && (
          <div className="bg-white rounded-xl border border-blue-100 p-3">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">MRI Strength</dt>
            <dd className="text-sm font-black text-blue-900 mt-0.5">{mriTesla}</dd>
          </div>
        )}
        {ctSlices && (
          <div className="bg-white rounded-xl border border-blue-100 p-3">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">CT Detector</dt>
            <dd className="text-sm font-black text-blue-900 mt-0.5">{ctSlices}</dd>
          </div>
        )}
        {aerbLicence && (
          <div className="bg-white rounded-xl border border-blue-100 p-3">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Radiation Licence</dt>
            <dd className="text-sm font-black text-blue-900 mt-0.5">{aerbLicence}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
