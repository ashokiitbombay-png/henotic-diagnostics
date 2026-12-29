'use client';
import Image from 'next/image';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Radio, ShieldCheck, X } from 'lucide-react';
import type {
  DopplerAward,
  DopplerCertificate,
  DopplerServiceItem,
} from '@/config/doppler-scan';

export function DopplerProtocolDrawer({
  service,
  onClose,
  onBook,
}: {
  service: DopplerServiceItem | null;
  onClose: () => void;
  onBook: (scanName: string) => void;
}) {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full overflow-y-auto bg-white shadow-2xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
              {service.code} · {service.dopplerMode}
            </span>
            <h3 className="text-2xl font-black text-slate-950 mt-0.5">{service.name}</h3>
            <p className="text-xs text-slate-600 mt-1">{service.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol drawer"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <span className="block text-[10px] font-bold uppercase text-slate-500">Tariff</span>
            <span className="block text-sm font-black text-slate-950 mt-0.5">{service.priceRange}</span>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <span className="block text-[10px] font-bold uppercase text-slate-500">Duration</span>
            <span className="block text-sm font-black text-slate-950 mt-0.5">{service.duration}</span>
          </div>
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
            <span className="block text-[10px] font-bold uppercase text-sky-700">MD TAT</span>
            <span className="block text-sm font-black text-sky-950 mt-0.5">{service.tat}</span>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-rose-600" /> Clinical Overview
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">{service.clinicalDetail}</p>
        </div>

        <div className="rounded-2xl bg-slate-950 text-white p-4 space-y-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
            Hemodynamic Thresholds · {service.guidelineStandard}
          </span>
          <p className="text-xs text-slate-200 leading-relaxed">{service.clinicalThresholds}</p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
            Vessels &amp; Territories Mapped
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.vesselsMapped.map((v) => (
              <li
                key={v}
                className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-100 rounded-xl p-2.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-1">
          <span className="text-xs font-black text-amber-900 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Preparation · {service.prepTag}
          </span>
          <p className="text-xs text-amber-950 leading-relaxed">{service.prepInstructions}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook(service.name);
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-slate-950 hover:bg-rose-600 text-white text-sm font-black transition cursor-pointer"
          >
            Book {service.name}
          </button>
          <Link
            prefetch={false}
            href={service.href}
            onClick={onClose}
            className="py-3 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-sm font-black inline-flex items-center justify-center gap-1.5"
          >
            Open Pillar <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CertificateLightbox({
  certificate,
  onClose,
}: {
  certificate: DopplerCertificate | null;
  onClose: () => void;
}) {
  if (!certificate) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase text-blue-700 inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> {certificate.authority}
            </span>
            <h3 className="text-xl font-black text-slate-950 mt-0.5">{certificate.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate lightbox"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 max-h-[60vh] flex items-center justify-center">
          <Image
            src={certificate.certImage}
            alt={certificate.name}
            className="max-h-[58vh] w-auto object-contain"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 92vw, 760px"
            quality={75}
          />
        </div>
        <p className="text-sm text-slate-600">{certificate.desc}</p>
      </div>
    </div>
  );
}

export function AwardLightbox({
  award,
  onClose,
}: {
  award: DopplerAward | null;
  onClose: () => void;
}) {
  if (!award) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase text-rose-700">
              {award.badgeLabel} · {award.year}
            </span>
            <h3 className="text-xl font-black text-slate-950 mt-0.5">{award.title}</h3>
            <p className="text-xs text-slate-500">{award.organization}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close award lightbox"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 max-h-[55vh] flex items-center justify-center">
          <Image
            src={award.image}
            alt={award.title}
            className="max-h-[52vh] w-auto object-contain"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 92vw, 760px"
            quality={75}
          />
        </div>
        <p className="text-sm text-slate-600">{award.description}</p>
      </div>
    </div>
  );
}
