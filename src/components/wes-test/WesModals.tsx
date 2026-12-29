'use client';
import Image from 'next/image';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { WesAwardItem, WesCertificateItem } from '@/config/wes-test';
import { SampleWesPdfViewer, type WesPdfDocType } from './WesResultsAndReport';

function useEscapeLock(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);
}

export function WesCertificateModal({
  cert,
  onClose,
}: {
  cert: WesCertificateItem | null;
  onClose: () => void;
}) {
  useEscapeLock(Boolean(cert), onClose);
  if (!cert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="max-w-2xl w-full rounded-3xl bg-white p-5 sm:p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-slate-950">{cert.name}</h3>
            <p className="text-xs font-bold text-purple-700">{cert.authority}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close certificate preview" className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <Image src={cert.certImage} alt={cert.name} className="w-full max-h-[65vh] object-contain rounded-xl border border-slate-200 bg-slate-50" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
        <p className="text-xs sm:text-sm text-slate-600">{cert.desc}</p>
      </div>
    </div>
  );
}

export function WesAwardModal({
  award,
  onClose,
}: {
  award: WesAwardItem | null;
  onClose: () => void;
}) {
  useEscapeLock(Boolean(award), onClose);
  if (!award) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="max-w-lg w-full rounded-3xl bg-white p-5 sm:p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-600">{award.year} · {award.category}</span>
            <h3 className="text-lg font-black text-slate-950">{award.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close award preview" className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <Image src={award.image} alt={award.title} className="w-full max-h-[50vh] object-contain rounded-xl bg-slate-50 p-4 border border-slate-200" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
        <p className="text-xs font-bold text-purple-700">{award.organization}</p>
        <p className="text-sm text-slate-600 leading-relaxed">{award.description}</p>
      </div>
    </div>
  );
}

export function WesSampleReportModal({
  open,
  docType,
  onClose,
}: {
  open: boolean;
  docType: WesPdfDocType;
  onClose: () => void;
}) {
  useEscapeLock(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/80 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="w-full max-w-6xl h-[92vh] rounded-3xl bg-white overflow-hidden shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-black text-slate-950">
            {docType === 'brochure' ? 'Whole Exome Sequencing Clinical Brochure (PDF)' : 'Sample Whole Exome Sequencing Report (PDF)'}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close document preview" className="p-1.5 rounded-xl border border-slate-200 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <SampleWesPdfViewer docType={docType} isFullScreen />
      </div>
    </div>
  );
}
