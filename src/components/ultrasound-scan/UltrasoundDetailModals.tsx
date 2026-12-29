'use client';
import Image from 'next/image';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, X } from 'lucide-react';
import type {
  SonographyServiceItem,
  UltrasoundAward,
  UltrasoundCertificate,
} from '@/config/ultrasound-scan';

export function ServiceDetailModal({
  service,
  onClose,
  onBook,
}: {
  service: SonographyServiceItem | null;
  onClose: () => void;
  onBook: (serviceName: string, price?: string) => void;
}) {
  if (!service) return null;
  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={service.name}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-purple-100">
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <Image
            src={service.imageUrl}
            alt={service.name}
            className="w-full h-full object-cover"
            width={960}
            height={540}
            sizes="(max-width: 768px) 92vw, 640px"
            quality={75}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol details"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow hover:bg-white transition"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-purple-600 text-[10px] font-black uppercase tracking-wider mb-1.5">
              {service.code} · {service.prepTag}
            </span>
            <h3 className="text-xl sm:text-2xl font-black leading-tight">{service.name}</h3>
            <p className="text-xs text-slate-200 mt-0.5">{service.tagline}</p>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-purple-50 border border-purple-100 p-3">
              <p className="text-[10px] font-black uppercase text-purple-700">Tariff</p>
              <p className="text-sm font-black text-slate-900 mt-0.5">{service.priceRange}</p>
            </div>
            <div className="rounded-xl bg-sky-50 border border-sky-100 p-3">
              <p className="text-[10px] font-black uppercase text-sky-700">Duration</p>
              <p className="text-sm font-black text-slate-900 mt-0.5">{service.duration}</p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-3">
              <p className="text-[10px] font-black uppercase text-emerald-700">Report TAT</p>
              <p className="text-sm font-black text-slate-900 mt-0.5">{service.tat}</p>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{service.clinicalDetail}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 mb-2">
                Structures Evaluated
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {service.structuresEvaluated.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 mb-2">
                Key Clinical Indications
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {service.keyIndications.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 text-xs text-amber-950 space-y-1">
            <p className="font-black uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Preparation &amp; Transducer Protocol
            </p>
            <p>{service.prepInstructions}</p>
            <p className="text-amber-800 font-semibold">Probe: {service.transducer}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook(service.name, service.priceRange);
              }}
              className="flex-1 min-w-[180px] py-3 px-4 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 text-white text-sm font-black shadow transition"
            >
              Book {service.name}
            </button>
            <Link
              prefetch={false}
              href={service.href}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
            >
              Open Pillar Page <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TrustLightboxModal({
  certificate,
  award,
  onClose,
}: {
  certificate: UltrasoundCertificate | null;
  award: UltrasoundAward | null;
  onClose: () => void;
}) {
  if (!certificate && !award) return null;
  const title = certificate?.name ?? award?.title ?? '';
  const subtitle = certificate?.authority ?? `${award?.organization ?? ''} · ${award?.year ?? ''}`;
  const desc = certificate?.desc ?? award?.description ?? '';
  const image = certificate?.certImage ?? award?.image ?? '';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-white overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="bg-slate-100 flex items-center justify-center p-4 max-h-[65vh] overflow-hidden">
          <Image src={image} alt={title} className="max-h-[58vh] w-auto object-contain rounded-xl" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
        </div>
        <div className="p-5 sm:p-6">
          <h3 className="text-lg font-black text-slate-900">{title}</h3>
          <p className="text-xs font-bold text-purple-700 mt-0.5">{subtitle}</p>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}
