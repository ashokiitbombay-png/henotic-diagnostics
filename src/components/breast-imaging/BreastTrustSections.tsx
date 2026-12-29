'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  BREAST_SERVICE_AREAS,
  type BreastAward,
  type BreastCertificate,
  type BreastTrustContent,
} from '@/config/breast-imaging';
import { BreastAwardModal, BreastCertificateModal } from './BreastDetailModals';

interface BreastTrustSectionsProps {
  trust: BreastTrustContent;
}

export default function BreastTrustSections({ trust }: BreastTrustSectionsProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [selectedCert, setSelectedCert] = useState<BreastCertificate | null>(null);
  const [selectedAward, setSelectedAward] = useState<BreastAward | null>(null);

  const stages = trust.infrastructure;
  const activeStage = stages[stageIdx] ?? stages[0];

  return (
    <div className="space-y-12">
      {/* 6-Stage Women's Sanctuary Walkthrough Carousel */}
      {stages.length > 0 && activeStage && (
        <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
                Inside Our Women’s Sanctuary
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                6-Stage Private Breast Imaging Walkthrough
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous stage"
                onClick={() => setStageIdx((i) => (i - 1 + stages.length) % stages.length)}
                className="w-10 h-10 rounded-full border border-[#ead9df] bg-[#fdf9fa] hover:bg-[#be185d] hover:text-white hover:border-[#be185d] flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next stage"
                onClick={() => setStageIdx((i) => (i + 1) % stages.length)}
                className="w-10 h-10 rounded-full border border-[#ead9df] bg-[#fdf9fa] hover:bg-[#be185d] hover:text-white hover:border-[#be185d] flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 aspect-video rounded-2xl overflow-hidden border border-[#ead9df] bg-[#fdf2f8]">
              <Image
                src={activeStage.image}
                alt={activeStage.title}
                width={640}
                height={400}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                quality={75}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#be185d] text-white font-mono text-[10px] font-bold">
                  STAGE {activeStage.step}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200 text-[10px] font-bold">
                  {activeStage.tag}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-950">{activeStage.title}</h3>
              <p className="text-sm text-[#5a4552] leading-relaxed">{activeStage.subtitle}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {stages.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`View stage ${s.step}`}
                    onClick={() => setStageIdx(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === stageIdx ? 'w-8 bg-[#be185d]' : 'w-2.5 bg-[#ead9df] hover:bg-[#be185d]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Senior Female MD Leadership */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#0f766e]">
              100% Female Medical Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Senior MD Radiology &amp; Pathology Governance
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fdf2f8] border border-[#fbcfe8] text-xs font-bold text-[#be185d]">
            <HeartHandshake className="w-3.5 h-3.5" /> Verified MMC Specialists
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {trust.doctors.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl border border-[#ead9df] bg-[#fdf9fa] p-5 flex flex-col sm:flex-row gap-4"
            >
              <Image
                src={doc.image}
                alt={doc.name}
                width={112}
                height={112}
                sizes="112px"
                quality={75}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top border border-[#fbcfe8] shrink-0"
              />
              <div className="space-y-2 min-w-0">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#be185d]">
                    {doc.locationBadge} · {doc.experience}
                  </span>
                  <h3 className="text-lg font-black text-slate-950">{doc.name}</h3>
                  <p className="text-xs font-semibold text-[#0f766e]">{doc.role}</p>
                  <p className="text-[11px] text-[#5a4552] mt-0.5">
                    {doc.degrees} · Reg: {doc.registration}
                  </p>
                </div>
                <p className="text-xs italic text-[#831843] border-l-2 border-[#be185d] pl-2.5">
                  &ldquo;{doc.quote}&rdquo;
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {doc.focus.map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 rounded-full bg-white border border-[#ead9df] text-[10px] font-semibold text-slate-700"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certificates, Awards & Google Trust */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0f766e]" /> Accreditations
            </h2>
            <a
              href={trust.googleRating.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-black text-amber-900"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              {trust.googleRating.rating} ({trust.googleRating.reviewCount.toLocaleString('en-IN')})
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="space-y-3">
            {trust.certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="w-full text-left rounded-xl border border-[#ead9df] hover:border-[#0f766e] bg-[#fdf9fa] p-3.5 flex items-center gap-3 transition cursor-pointer"
              >
                <Image
                  src={cert.logo}
                  alt={cert.name}
                  width={48}
                  height={48}
                  sizes="80px"
                  quality={75}
                  className="w-12 h-12 rounded-lg object-contain bg-white border border-[#ead9df] p-1 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-black text-slate-950">{cert.name}</div>
                  <div className="text-[11px] text-[#5a4552] line-clamp-2">{cert.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#be185d]" /> Healthcare Honours &amp; Awards
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {trust.awards.map((award) => (
              <button
                key={award.id}
                type="button"
                onClick={() => setSelectedAward(award)}
                className="text-left rounded-xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] p-3 space-y-2 transition cursor-pointer"
              >
                <Image
                  src={award.image}
                  alt={award.title}
                  width={220}
                  height={96}
                  sizes="(max-width: 640px) 220px, 260px"
                  quality={75}
                  className="w-full h-24 object-contain rounded-lg bg-white border border-[#ead9df] p-1"
                />
                <div>
                  <div className="text-[10px] font-bold text-[#be185d]">{award.year} · {award.badgeLabel}</div>
                  <div className="text-xs font-black text-slate-950 leading-snug">{award.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
            Patient Voices
          </span>
          <h2 className="text-2xl font-black text-slate-950">
            Reassuring Experiences Inside Our Women’s Wing
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trust.testimonials.map((t) => (
            <article
              key={t.id}
              className="rounded-2xl border border-[#ead9df] bg-[#fdf9fa] p-4 flex flex-col justify-between gap-3"
            >
              <p className="text-xs text-[#5a4552] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-[#ead9df]">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={40}
                  height={40}
                  sizes="40px"
                  quality={75}
                  className="w-10 h-10 rounded-full object-cover object-top border border-[#fbcfe8]"
                />
                <div className="min-w-0">
                  <div className="text-xs font-black text-slate-950 truncate">{t.name}</div>
                  <div className="text-[10px] font-semibold text-[#0f766e] truncate">{t.service}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Clinical Reference Standards & Service Catchments */}
      <section className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-5">
        <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#be185d]" /> Clinical Standards &amp; Governance
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {trust.references.map((ref) => (
            <div key={ref.org} className="rounded-xl border border-[#ead9df] bg-[#fdf9fa] p-4 space-y-1">
              <div className="text-[11px] font-black text-[#be185d]">{ref.org}</div>
              <div className="text-xs font-bold text-slate-950">{ref.title}</div>
              <p className="text-[11px] text-[#5a4552] leading-snug">{ref.note}</p>
            </div>
          ))}
        </div>
        <div className="pt-3 border-t border-[#ead9df] flex flex-wrap gap-1.5">
          {BREAST_SERVICE_AREAS.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded-full bg-[#fdf2f8] border border-[#fbcfe8] text-[10px] font-bold text-[#831843]"
            >
              {area}
            </span>
          ))}
        </div>
      </section>

      <BreastCertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <BreastAwardModal award={selectedAward} onClose={() => setSelectedAward(null)} />
    </div>
  );
}
