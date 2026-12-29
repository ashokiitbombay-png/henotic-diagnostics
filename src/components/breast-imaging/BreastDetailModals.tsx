'use client';
import Image from 'next/image';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  MODALITY_BADGE,
  type BreastAward,
  type BreastCertificate,
  type BreastServiceItem,
} from '@/config/breast-imaging';

interface BreastProtocolDrawerProps {
  service: BreastServiceItem | null;
  onClose: () => void;
  onBookService: (service: BreastServiceItem) => void;
}

export function BreastProtocolDrawer({
  service,
  onClose,
  onBookService,
}: BreastProtocolDrawerProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;
  const modMeta = MODALITY_BADGE[service.modalityType];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="breast-drawer-title"
      className="fixed inset-0 z-50 bg-[#1b0e18]/70 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#fdf9fa] text-[#1d111a] h-full overflow-y-auto border-l border-[#ead9df] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#1b0e18] text-white px-5 py-4 flex items-start justify-between gap-3 border-b border-[#3e2439]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5d0a9]">
              {service.code} • Exam Comfort &amp; Protocol
            </p>
            <h2 id="breast-drawer-title" className="text-xl sm:text-2xl font-black leading-tight mt-0.5">
              {service.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol drawer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 flex-1">
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#ead9df]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              className="w-full h-full object-cover"
              width={960}
              height={540}
              sizes="(max-width: 768px) 92vw, 640px"
              quality={75}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold ${modMeta.style}`}>
              {modMeta.label}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white border border-[#ead9df] font-mono text-[10px] text-[#5a4552]">
              {service.comfortBadge}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white border border-[#ead9df] p-3">
              <div className="font-mono text-[10px] uppercase text-[#5a4552]">Duration &amp; Fee</div>
              <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-[#1d111a]">
                <Clock className="w-3.5 h-3.5 text-[#be185d] shrink-0" />
                <span>{service.examDuration}</span>
              </div>
              <div className="text-[10px] text-[#5a4552] mt-0.5">Guide Fee: {service.priceHint}</div>
            </div>
            <div className="rounded-xl bg-white border border-[#ead9df] p-3">
              <div className="font-mono text-[10px] uppercase text-[#5a4552]">Report Delivery</div>
              <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-[#0f766e]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{service.reportTurnaround}</span>
              </div>
              <div className="text-[10px] text-[#5a4552] mt-0.5">ACR BI-RADS Structured PDF</div>
            </div>
          </div>

          <p className="text-sm text-[#5a4552] leading-relaxed">{service.clinicalOverview}</p>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#be185d] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>What This Exam Evaluates</span>
            </h3>
            <ul className="space-y-1.5">
              {service.whatItDetects.map((item) => (
                <li
                  key={item}
                  className="text-xs text-[#1d111a] bg-white border border-[#ead9df] rounded-lg px-3 py-2 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f766e] mb-2">
              Comfort &amp; Preparation Checklist
            </h3>
            <ul className="space-y-1.5">
              {service.prepSteps.map((step) => (
                <li key={step} className="text-xs text-[#5a4552] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#be185d] shrink-0 mt-1.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookService(service);
              }}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#be185d] hover:bg-[#831843] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Private Slot</span>
            </button>
            <Link
              prefetch={false}
              href={service.href}
              onClick={onClose}
              className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#fdf2f8] border border-[#ead9df] text-[#1d111a] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <span>Open Pillar Page</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#be185d]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BreastCertificateModal({
  cert,
  onClose,
}: {
  cert: BreastCertificate | null;
  onClose: () => void;
}) {
  if (!cert) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#1b0e18]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white border border-[#ead9df] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#831843] text-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold">
            <ShieldCheck className="w-4 h-4 text-[#fbcfe8]" />
            <span>{cert.name}</span>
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
          <Image
            src={cert.certImage}
            alt={`${cert.name} accreditation certificate`}
            className="w-full max-h-[60vh] object-contain rounded-xl border border-[#ead9df] bg-slate-50"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 92vw, 760px"
            quality={75}
          />
          <p className="text-xs font-bold text-[#831843]">{cert.authority}</p>
          <p className="text-xs text-[#5a4552] leading-relaxed">{cert.desc}</p>
        </div>
      </div>
    </div>
  );
}

export function BreastAwardModal({
  award,
  onClose,
}: {
  award: BreastAward | null;
  onClose: () => void;
}) {
  if (!award) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#1b0e18]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white border border-[#ead9df] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#1b0e18] text-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Award className="w-4 h-4 text-[#f5d0a9]" />
            <span>{award.title}</span>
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
          <Image
            src={award.image}
            alt={award.title}
            className="w-full max-h-[55vh] object-contain rounded-xl border border-[#ead9df] bg-slate-50"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 92vw, 760px"
            quality={75}
          />
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#fdf2f8] text-[#be185d] font-bold">
              {award.year}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0f766e] font-bold">
              {award.category}
            </span>
          </div>
          <p className="text-xs font-bold text-[#1d111a]">{award.organization}</p>
          <p className="text-xs text-[#5a4552] leading-relaxed">{award.description}</p>
        </div>
      </div>
    </div>
  );
}
