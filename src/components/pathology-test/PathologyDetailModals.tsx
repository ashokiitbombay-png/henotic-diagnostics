'use client';
import Image from 'next/image';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Droplets,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  TUBE_META,
  type PathologyAward,
  type PathologyCertificate,
  type PathologyServiceItem,
} from '@/config/pathology-test';

interface ProtocolDrawerProps {
  service: PathologyServiceItem | null;
  onClose: () => void;
  onBook: (serviceName: string, mode: 'home' | 'walkin') => void;
}

export function PathologyProtocolDrawer({ service, onClose, onBook }: ProtocolDrawerProps) {
  if (!service) return null;
  const tube = TUBE_META[service.tubeColor];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${service.name} clinical protocol`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl border-l border-rose-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#881337] via-[#9f1239] to-[#0f766e] text-white px-5 py-4 flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-200 block">
              {service.code} · {tube.label}
            </span>
            <h3 className="text-lg font-black">{service.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol drawer"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-rose-100 bg-slate-900">
            <Image src={service.image} alt={service.imageAlt} className="w-full h-full object-cover" width={960} height={540} sizes="(max-width: 768px) 92vw, 640px" quality={75} />
          </div>

          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-black ${tube.badgeClass}`}>
              <span className={`w-2.5 h-2.5 rounded-full ${tube.capClass}`} />
              {tube.label}
            </span>
            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-black border ${
              service.fastingRequired
                ? 'bg-amber-50 text-amber-900 border-amber-200'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200'
            }`}>
              <Droplets className="w-3 h-3" />
              {service.fastingRequired ? 'Fasting Required' : 'Non-Fasting'}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 px-3 py-1 text-[11px] font-black">
              <Clock className="w-3 h-3" /> {service.turnaroundTime}
            </span>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{service.clinicalOverview}</p>

          <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 space-y-1">
            <span className="text-[11px] font-black uppercase text-[#9f1239] block">
              Fasting &amp; Specimen Handling
            </span>
            <p className="text-xs text-slate-800 font-semibold">{service.fastingNote}</p>
            <p className="text-xs text-slate-600">{service.specimenType} · {tube.additive}</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Parameters Measured
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {service.parametersMeasured.map((p) => (
                <li key={p} className="text-xs text-slate-700 flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Who Should Book
            </h4>
            <ul className="space-y-1.5">
              {service.whoShouldTest.map((w) => (
                <li key={w} className="text-xs text-slate-700 flex items-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9f1239] shrink-0 mt-0.5" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Preparation Steps
            </h4>
            <ol className="space-y-1.5 list-decimal list-inside text-xs text-slate-700">
              {service.prepSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>

          {service.serviceFaqs.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                Clinical FAQs
              </h4>
              {service.serviceFaqs.map((faq) => (
                <div key={faq.q} className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                  <p className="text-xs font-black text-slate-900">{faq.q}</p>
                  <p className="text-xs text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-rose-200 p-4 flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook(service.name, 'home');
            }}
            className="flex-1 rounded-xl bg-gradient-to-r from-[#881337] to-[#9f1239] text-white text-xs font-black py-3 cursor-pointer"
          >
            Book Home Pickup ({service.priceHint})
          </button>
          <Link
            prefetch={false}
            href={service.href}
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 text-[#881337] text-xs font-black px-4 py-3"
          >
            Pillar Page <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function PathologyCertLightbox({
  cert,
  onClose,
}: {
  cert: PathologyCertificate | null;
  onClose: () => void;
}) {
  if (!cert) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={cert.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white overflow-hidden shadow-2xl border border-rose-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#881337] text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-300" />
            <div>
              <h3 className="text-sm font-black">{cert.name}</h3>
              <p className="text-[11px] text-rose-100">{cert.authority}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden max-h-[60vh] flex items-center justify-center">
            <Image src={cert.certImage} alt={cert.name} className="w-full h-auto max-h-[58vh] object-contain" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">{cert.desc}</p>
        </div>
      </div>
    </div>
  );
}

export function PathologyAwardLightbox({
  award,
  onClose,
}: {
  award: PathologyAward | null;
  onClose: () => void;
}) {
  if (!award) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={award.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white overflow-hidden shadow-2xl border border-amber-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-950 text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-300" />
            <div>
              <h3 className="text-sm font-black">{award.title}</h3>
              <p className="text-[11px] text-amber-200">
                {award.organization} · {award.year}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close award preview"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden max-h-[56vh] flex items-center justify-center">
            <Image src={award.image} alt={award.title} className="w-full h-auto max-h-[54vh] object-contain" width={1200} height={900} sizes="(max-width: 768px) 92vw, 760px" quality={75} />
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">{award.description}</p>
        </div>
      </div>
    </div>
  );
}
