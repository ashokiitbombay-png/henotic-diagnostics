'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type {
  PathologyAward,
  PathologyCertificate,
  PathologyFaqItem,
  PathologyTrustContent,
} from '@/config/pathology-test';

interface PathologyTrustSectionsProps {
  trust: PathologyTrustContent;
  faqs: PathologyFaqItem[];
  onSelectCert: (cert: PathologyCertificate) => void;
  onSelectAward: (award: PathologyAward) => void;
}

export default function PathologyTrustSections({
  trust,
  faqs,
  onSelectCert,
  onSelectAward,
}: PathologyTrustSectionsProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [certIdx, setCertIdx] = useState(0);
  const [partnerIdx, setPartnerIdx] = useState(0);
  const [awardIdx, setAwardIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const stages = trust.infrastructure;
  const certs = trust.certificates;
  const partners = trust.partners;
  const awards = trust.awards;

  const prevStage = () => setStageIdx((i) => (i - 1 + stages.length) % stages.length);
  const nextStage = () => setStageIdx((i) => (i + 1) % stages.length);
  const prevCert = () => setCertIdx((i) => (i - 1 + certs.length) % certs.length);
  const nextCert = () => setCertIdx((i) => (i + 1) % certs.length);
  const prevPartner = () => setPartnerIdx((i) => (i - 1 + partners.length) % partners.length);
  const nextPartner = () => setPartnerIdx((i) => (i + 1) % partners.length);
  const prevAward = () => setAwardIdx((i) => (i - 1 + awards.length) % awards.length);
  const nextAward = () => setAwardIdx((i) => (i + 1) % awards.length);

  return (
    <div className="space-y-12">
      {/* 1. 6-Stage Automated Lab Walkthrough Carousel */}
      {stages.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-[#9f1239]">
                Inside Our ISO 15189 Automated Lab · {stages.length} Quality Stages
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                From Sterile Doorstep Draw to Dual-Verified MD Report
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevStage}
                aria-label="Previous lab stage"
                className="w-10 h-10 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 flex items-center justify-center text-[#881337] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextStage}
                aria-label="Next lab stage"
                className="w-10 h-10 rounded-full bg-[#881337] hover:bg-[#9f1239] text-white flex items-center justify-center cursor-pointer transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-rose-100 aspect-[16/10] bg-slate-900 relative">
              <Image
                src={stages[stageIdx].image}
                alt={stages[stageIdx].title}
                width={640}
                height={400}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                quality={75}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#881337]/90 text-amber-200 text-[11px] font-black px-3 py-1 backdrop-blur-sm">
                Stage {stages[stageIdx].step} · {stages[stageIdx].tag}
              </span>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                {stages[stageIdx].title}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{stages[stageIdx].subtitle}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {stages.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                      idx === stageIdx
                        ? 'bg-[#881337] text-white border-[#881337]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300'
                    }`}
                  >
                    <span className="text-[10px] font-black opacity-80 block">{s.step}</span>
                    <span className="text-[11px] font-bold block truncate">{s.tag}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2">
            {stages.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                aria-label={`View stage ${s.step}`}
                onClick={() => setStageIdx(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === stageIdx ? 'w-8 bg-[#9f1239]' : 'w-2.5 bg-rose-200 hover:bg-rose-300'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 2. MD Pathology Medical Leadership */}
      {trust.doctors.length > 0 && (
        <section className="space-y-5">
          <div className="text-center space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              Clinical Governance &amp; E-E-A-T
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Senior MD Pathologists &amp; Laboratory Directors
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {trust.doctors.map((doc) => (
              <article
                key={doc.id}
                className="rounded-3xl bg-white/95 border border-rose-200/70 p-5 shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    width={64}
                    height={64}
                    sizes="64px"
                    quality={75}
                    className="w-16 h-16 rounded-2xl object-cover border border-rose-200 shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-black text-slate-950">{doc.name}</h3>
                    <p className="text-xs font-bold text-[#9f1239]">{doc.role}</p>
                    <p className="text-[11px] text-slate-600">{doc.degrees}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{doc.bio}</p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {doc.focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[10px] font-bold text-[#881337]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-500 pt-2 border-t border-slate-100">
                  {doc.registration} · {doc.experience}
                </span>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Accreditations & Certificates Carousel */}
      {certs.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-teal-700">
                Verified Accreditations
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#9f1239]" /> NABL, CAP &amp; ISO Certifications
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevCert}
                aria-label="Previous certificate"
                className="w-9 h-9 rounded-full border border-slate-200 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextCert}
                aria-label="Next certificate"
                className="w-9 h-9 rounded-full bg-[#881337] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certs.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => {
                  setCertIdx(idx);
                  onSelectCert(cert);
                }}
                className={`rounded-2xl border p-4 text-left transition cursor-pointer flex flex-col gap-3 ${
                  idx === certIdx
                    ? 'border-[#9f1239] bg-rose-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-rose-300'
                }`}
              >
                <div className="h-12 flex items-center gap-3">
                  <Image src={cert.logo} alt={cert.name} width={80} height={40} sizes="80px" quality={75} className="h-10 w-auto object-contain" />
                  <h3 className="text-sm font-black text-slate-950">{cert.name}</h3>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed flex-1">{cert.desc}</p>
                <span className="text-[11px] font-black text-[#9f1239] inline-flex items-center gap-1">
                  Inspect Certificate <ExternalLink className="w-3 h-3" />
                </span>
              </button>
            ))}
          </div>
          <div className="flex justify-center gap-2">
            {certs.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`Select ${c.name}`}
                onClick={() => setCertIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === certIdx ? 'w-7 bg-[#9f1239]' : 'w-2 bg-rose-200'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Analyzer & Scientific Ecosystem Partners Carousel */}
      {partners.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-teal-200/80 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-teal-700">
                Clinical &amp; Analytical Ecosystem
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-teal-700" /> Diagnostic Technology &amp; EQAS Partners
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevPartner}
                aria-label="Previous partner"
                className="w-9 h-9 rounded-full border border-teal-200 hover:bg-teal-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextPartner}
                aria-label="Next partner"
                className="w-9 h-9 rounded-full bg-teal-800 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {partners.map((p, idx) => (
              <div
                key={p.id}
                className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-2 transition ${
                  idx === partnerIdx
                    ? 'border-teal-500 bg-teal-50/40'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                <Image src={p.logoUrl} alt={p.name} width={100} height={40} sizes="80px" quality={75} className="h-10 w-auto object-contain" />
                <span className="text-xs font-black text-slate-900">{p.name}</span>
                <span className="text-[10px] font-bold text-teal-800">{p.category}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2">
            {partners.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Highlight ${p.name}`}
                onClick={() => setPartnerIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === partnerIdx ? 'w-7 bg-teal-700' : 'w-2 bg-teal-200'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. Healthcare Excellence Awards */}
      {awards.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-700">
                National Recognition
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-600" /> Laboratory Quality Awards
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevAward}
                aria-label="Previous award"
                className="w-9 h-9 rounded-full border border-amber-200 hover:bg-amber-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextAward}
                aria-label="Next award"
                className="w-9 h-9 rounded-full bg-amber-600 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {awards.map((award, idx) => (
              <button
                key={award.id}
                type="button"
                onClick={() => {
                  setAwardIdx(idx);
                  onSelectAward(award);
                }}
                className={`rounded-2xl border p-3.5 text-left transition cursor-pointer flex flex-col gap-2 bg-white ${
                  idx === awardIdx ? 'border-amber-500 shadow-sm' : 'border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
                  <Image src={award.image} alt={award.title} width={240} height={160} sizes="(max-width: 640px) 220px, 260px" quality={75} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-black uppercase text-amber-700">
                  {award.badgeLabel} · {award.year}
                </span>
                <span className="text-xs font-black text-slate-900 leading-snug">{award.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 6. Patient Testimonials & Google Rating */}
      {trust.testimonials.length > 0 && (
        <section className="rounded-[2rem] bg-gradient-to-br from-[#881337] via-[#9f1239] to-[#0f766e] text-white p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-amber-200">
                Verified Patient Experiences
              </span>
              <h2 className="text-2xl font-black">
                Rated {trust.googleRating.rating}/5 Across {trust.googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews
              </h2>
            </div>
            <a
              href={trust.googleRating.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-4 py-2 text-xs font-black shrink-0"
            >
              <Image src={trust.googleGBadge} alt="Google" width={16} height={16} sizes="16px" quality={75} className="w-4 h-4 object-contain" />
              View Google Reviews <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trust.testimonials.slice(0, 6).map((t) => (
              <blockquote
                key={t.id}
                className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm p-4 space-y-3"
              >
                <div className="flex items-center gap-0.5 text-amber-300">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-rose-50 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="flex items-center gap-2.5 pt-2 border-t border-white/15">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={32}
                    height={32}
                    sizes="32px"
                    quality={75}
                    className="w-8 h-8 rounded-full object-cover border border-white/30"
                  />
                  <div>
                    <cite className="text-xs font-black not-italic block">{t.name}</cite>
                    <span className="text-[10px] text-amber-200">{t.service}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* 7. Clinical Reference Standards */}
      {trust.references.length > 0 && (
        <section className="rounded-3xl bg-white/95 border border-slate-200 p-5 sm:p-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#9f1239]" /> Authoritative Laboratory References
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {trust.references.map((ref) => (
              <div key={ref.org} className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                <span className="text-[10px] font-black uppercase text-[#9f1239] block">{ref.org}</span>
                <p className="text-xs font-black text-slate-900 leading-snug">{ref.title}</p>
                <p className="text-[11px] text-slate-600">{ref.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. FAQs Accordion */}
      {faqs.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-rose-200/80 p-5 sm:p-8 shadow-sm space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#9f1239]">
              Clinical &amp; Booking Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-slate-200">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-black text-slate-950">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9f1239] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-2 pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
