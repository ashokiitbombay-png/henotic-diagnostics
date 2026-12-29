'use client';
import Image from 'next/image';

import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  PregnancyAward,
  PregnancyCertificate,
  PregnancyServiceItem,
} from '@/config/pregnancy-scan';

export function PregnancyProtocolDrawer({
  service,
  onClose,
  onOpenBooking,
}: {
  service: PregnancyServiceItem | null;
  onClose: () => void;
  onOpenBooking: (svc: PregnancyServiceItem) => void;
}) {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preg-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full overflow-y-auto bg-white shadow-2xl border-l border-purple-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-gradient-to-r from-slate-950 via-purple-950 to-rose-950 text-white">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-rose-200">
              {service.code} · {service.gestationalWindow} · {service.guidelineStandard}
            </p>
            <h3 id="preg-drawer-title" className="text-lg font-black leading-tight">
              {service.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol drawer"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 flex-1">
          <div className="rounded-2xl overflow-hidden border border-purple-100 aspect-[16/9] bg-slate-900">
            <Image
              src={service.imageUrl}
              alt={`${service.name} at Henotic Diagnostics`}
              className="w-full h-full object-cover"
              width={960}
              height={540}
              sizes="(max-width: 768px) 92vw, 640px"
              quality={75}
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-purple-50 border border-purple-100 p-2.5">
              <span className="text-[10px] font-bold uppercase text-purple-700 block">Tariff</span>
              <span className="text-xs font-black text-slate-900">{service.priceRange}</span>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-100 p-2.5">
              <span className="text-[10px] font-bold uppercase text-rose-700 block">Duration</span>
              <span className="text-xs font-black text-slate-900">{service.duration}</span>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-2.5">
              <span className="text-[10px] font-bold uppercase text-emerald-700 block">Report TAT</span>
              <span className="text-xs font-black text-slate-900">{service.tat}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">{service.summary}</p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {service.clinicalDetail}
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-900">
              <Clock className="w-3.5 h-3.5" />
              Why Timing Matters ({service.gestationalWindow})
            </span>
            <p className="text-xs text-amber-950 leading-relaxed">{service.whyTimingMatters}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-purple-900">
                Parameters Evaluated
              </h4>
              <ul className="space-y-1.5">
                {service.parametersEvaluated.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-rose-900">
                Key Indications
              </h4>
              <ul className="space-y-1.5">
                {service.keyIndications.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                    <Sparkles className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Preparation &amp; PCPNDT Form F
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-900">
                {service.prepTag}
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{service.prepInstructions}</p>
            <p className="text-[11px] text-slate-500">Platform: {service.transducer}</p>
          </div>

          {service.serviceFaqs.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                Quick FAQs — {service.name}
              </h4>
              {service.serviceFaqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl bg-white border border-slate-200 p-3 space-y-1"
                >
                  <p className="text-xs font-bold text-slate-900">{faq.q}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking(service);
            }}
            className="flex-1 min-h-[44px] rounded-xl bg-gradient-to-r from-purple-900 to-rose-700 text-white text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Book {service.name}
          </button>
          <Link
            prefetch={false}
            href={service.href}
            onClick={onClose}
            className="min-h-[44px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5"
          >
            Full Pillar Page
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function PregnancyCertificateLightbox({
  certificate,
  onClose,
}: {
  certificate: PregnancyCertificate | null;
  onClose: () => void;
}) {
  if (!certificate) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white p-4 sm:p-6 space-y-3 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-slate-900">{certificate.name}</h3>
            <p className="text-xs text-slate-600">{certificate.authority}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <Image
          src={certificate.certImage}
          alt={certificate.name}
          className="w-full max-h-[70vh] object-contain rounded-xl border border-slate-200"
          width={1200}
          height={900}
          sizes="(max-width: 768px) 92vw, 760px"
          quality={75}
        />
        <p className="text-xs text-slate-700">{certificate.desc}</p>
      </div>
    </div>
  );
}

export function PregnancyAwardLightbox({
  award,
  onClose,
}: {
  award: PregnancyAward | null;
  onClose: () => void;
}) {
  if (!award) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white p-4 sm:p-6 space-y-3 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">
              {award.year} · {award.organization}
            </span>
            <h3 className="text-lg font-black text-slate-900">{award.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close award preview"
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <Image
          src={award.image}
          alt={award.title}
          className="w-full max-h-[65vh] object-contain rounded-xl border border-slate-200"
          width={1200}
          height={900}
          sizes="(max-width: 768px) 92vw, 760px"
          quality={75}
        />
        <p className="text-xs text-slate-700">{award.description}</p>
      </div>
    </div>
  );
}
