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
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  METHOD_BADGE,
  type FertilityAwardItem,
  type FertilityCertificateItem,
  type FertilityServiceItem,
} from '@/config/womens-fertility';

interface FertilityProtocolDrawerProps {
  service: FertilityServiceItem | null;
  onClose: () => void;
  onBookService: (service: FertilityServiceItem) => void;
}

export function FertilityProtocolDrawer({
  service,
  onClose,
  onBookService,
}: FertilityProtocolDrawerProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  const methodMeta = METHOD_BADGE[service.scanMethod];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fert-drawer-title"
      className="fixed inset-0 z-50 bg-[#0f241e]/70 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#faf9f5] text-[#13221c] h-full overflow-y-auto border-l border-[#dde4da] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#0f241e] text-white px-5 py-4 flex items-start justify-between gap-3 border-b border-[#284d42]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#fdba74]">
              {service.code} • Cycle Window &amp; Protocol
            </p>
            <h2 id="fert-drawer-title" className="text-xl sm:text-2xl font-black leading-tight mt-0.5">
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
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#dde4da]">
            <Image src={service.image} alt={service.imageAlt} className="w-full h-full object-cover" width={960} height={540} sizes="(max-width: 768px) 92vw, 640px" quality={75} />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold ${methodMeta.style}`}>
              {methodMeta.label}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white border border-[#dde4da] font-mono text-[10px] text-[#4b5c54]">
              {service.cycleWindow}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white border border-[#dde4da] p-3">
              <div className="font-mono text-[10px] uppercase text-[#4b5c54]">Visit Time &amp; Fee</div>
              <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-[#13221c]">
                <Clock className="w-3.5 h-3.5 text-[#115e59] shrink-0" />
                <span>{service.examDuration}</span>
              </div>
              <div className="text-[10px] text-[#4b5c54] mt-0.5">Guide Fee: {service.priceHint}</div>
            </div>
            <div className="rounded-xl bg-white border border-[#dde4da] p-3">
              <div className="font-mono text-[10px] uppercase text-[#4b5c54]">Report Relay</div>
              <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-[#c2410c]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{service.reportTurnaround}</span>
              </div>
              <div className="text-[10px] text-[#4b5c54] mt-0.5">WhatsApp PDF to Specialist</div>
            </div>
          </div>

          <div className="rounded-xl bg-[#f0fdfa] border border-[#99f6e4] px-3.5 py-2.5 text-xs font-medium text-[#115e59]">
            Bladder Prep: {service.bladderPrep}
          </div>

          <p className="text-sm text-[#4b5c54] leading-relaxed">{service.clinicalOverview}</p>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#115e59] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Key Measurements Evaluated</span>
            </h3>
            <ul className="space-y-1.5">
              {service.parametersEvaluated.map((item) => (
                <li
                  key={item}
                  className="text-xs text-[#13221c] bg-white border border-[#dde4da] rounded-lg px-3 py-2 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#115e59] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c2410c] mb-2">
              Cycle Timing &amp; Comfort Prep
            </h3>
            <ul className="space-y-1.5">
              {service.prepSteps.map((step) => (
                <li key={step} className="text-xs text-[#4b5c54] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c2410c] shrink-0 mt-1.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#115e59] bg-white border border-[#dde4da] rounded-lg px-3 py-2">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>100% female-staffed private suite led by Dr. Prathibha Patil (MD, DNB Radiology).</span>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-[#dde4da] p-4 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => {
              const target = service;
              onClose();
              onBookService(target);
            }}
            className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#115e59] hover:bg-[#0f4c48] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Private Slot</span>
          </button>
          <Link
            prefetch={false}
            href={service.href}
            onClick={onClose}
            className="min-h-[44px] px-4 rounded-xl bg-[#faf9f5] hover:bg-[#f2f5f0] border border-[#dde4da] text-[#13221c] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition"
          >
            <span>Open Dedicated Page</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CertificateLightbox({
  cert,
  onClose,
}: {
  cert: FertilityCertificateItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#0f241e]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#dde4da] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#0f241e] text-white flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#fdba74]">
              {cert.authority}
            </p>
            <h3 className="text-sm sm:text-base font-semibold">{cert.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-6 bg-[#faf9f5] max-h-[75vh] overflow-y-auto">
          <Image
            src={cert.certImage}
            alt={cert.name}
            className="w-full rounded-xl border border-[#dde4da] bg-white object-contain max-h-[55vh]"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 92vw, 760px"
            quality={75}
          />
          <p className="text-xs text-[#4b5c54] mt-3 leading-relaxed">{cert.desc}</p>
        </div>
      </div>
    </div>
  );
}

export function AwardLightbox({
  award,
  onClose,
}: {
  award: FertilityAwardItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!award) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [award, onClose]);

  if (!award) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#0f241e]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white border border-[#dde4da] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#0f241e] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#fdba74]" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#fdba74]">
                {award.year} · {award.category}
              </p>
              <h3 className="text-sm sm:text-base font-semibold">{award.title}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close award preview"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-6 bg-[#faf9f5] space-y-3">
          <Image
            src={award.image}
            alt={award.title}
            className="w-full rounded-xl border border-[#dde4da] bg-white object-contain max-h-[52vh]"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 92vw, 760px"
            quality={75}
          />
          <p className="text-xs font-bold text-[#115e59]">{award.organization}</p>
          <p className="text-xs text-[#4b5c54] leading-relaxed">{award.description}</p>
        </div>
      </div>
    </div>
  );
}
