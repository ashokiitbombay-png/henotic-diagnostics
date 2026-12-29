'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type {
  UltrasoundAward,
  UltrasoundCertificate,
  UltrasoundFaqItem,
  UltrasoundTrustContent,
} from '@/config/ultrasound-scan';

interface UltrasoundTrustSectionsProps {
  trust: UltrasoundTrustContent;
  faqs: UltrasoundFaqItem[];
  onPreviewCertificate: (cert: UltrasoundCertificate) => void;
  onPreviewAward: (award: UltrasoundAward) => void;
}

export default function UltrasoundTrustSections({
  trust,
  faqs,
  onPreviewCertificate,
  onPreviewAward,
}: UltrasoundTrustSectionsProps) {
  const [suiteIdx, setSuiteIdx] = useState(0);
  const [awardIdx, setAwardIdx] = useState(0);
  const [testiIdx, setTestiIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stages = trust.infrastructure;
  const activeStage = stages[suiteIdx % Math.max(1, stages.length)];
  const awards = trust.awards;
  const activeAward = awards[awardIdx % Math.max(1, awards.length)];
  const testimonials = trust.testimonials;
  const visibleTestimonials = testimonials.length
    ? [0, 1, 2].map((offset) => testimonials[(testiIdx + offset) % testimonials.length])
    : [];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 6-Stage Imaging Suite Moving Carousel (Arrows + Dots) */}
      {activeStage && (
        <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
                Clinical Infrastructure · 6-Stage Walkthrough
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                Inside Our PCPNDT-Compliant Ultrasound Suite
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous suite slide"
                onClick={() => setSuiteIdx((prev) => (prev - 1 + stages.length) % stages.length)}
                className="w-10 h-10 rounded-full border border-purple-200 bg-white hover:bg-purple-50 text-purple-900 flex items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next suite slide"
                onClick={() => setSuiteIdx((prev) => (prev + 1) % stages.length)}
                className="w-10 h-10 rounded-full border border-purple-200 bg-white hover:bg-purple-50 text-purple-900 flex items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 items-center">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-[16/10] shadow-lg">
              <Image
                src={activeStage.image}
                alt={`${activeStage.title} — Henotic Diagnostics`}
                width={640}
                height={400}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                quality={75}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 text-white text-[11px] font-black uppercase tracking-wider backdrop-blur-sm">
                Step {activeStage.step} · {activeStage.tag}
              </span>
            </div>

            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-black">
                {activeStage.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                {activeStage.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeStage.subtitle}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                {stages.map((st, idx) => (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setSuiteIdx(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      idx === suiteIdx
                        ? 'bg-purple-700 text-white border-purple-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
                    }`}
                  >
                    <span className="block text-[10px] font-black opacity-80">{st.step}</span>
                    <span className="block text-[11px] font-bold truncate">{st.tag}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 pt-1">
            {stages.map((st, idx) => (
              <button
                key={st.step}
                type="button"
                aria-label={`View suite step ${st.step}`}
                onClick={() => setSuiteIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === suiteIdx ? 'w-8 bg-purple-700' : 'w-2 bg-purple-200 hover:bg-purple-400'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Senior Medical Leadership (Dr. Prathibha Patil & Dr. Amulya Patil) */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
            E-E-A-T Clinical Governance
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            MD Radiologist &amp; Pathologist Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {trust.doctors.map((doc) => (
            <article
              key={doc.id}
              className="rounded-[2rem] bg-white border border-purple-100 shadow-sm overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-44 bg-gradient-to-br from-purple-100 to-indigo-100 flex items-end justify-center shrink-0">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  width={200}
                  height={240}
                  sizes="(max-width: 640px) 160px, 220px"
                  quality={75}
                  className="w-40 h-52 sm:w-full sm:h-full object-cover object-top"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-2.5 flex-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black uppercase">
                  {doc.experienceBadge}
                </span>
                <h3 className="text-lg font-black text-slate-950">{doc.name}</h3>
                <p className="text-xs font-bold text-purple-800">{doc.roleTitle}</p>
                <p className="text-[11px] text-slate-500 font-semibold">
                  {doc.degrees} · {doc.registration}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.bio}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {doc.focus.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-purple-50 border border-purple-100 text-[10px] font-bold text-purple-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certificates & National Recognition */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
              Quality &amp; Accreditations
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Accreditations, Certificates &amp; National Awards
            </h2>
          </div>
          <a
            href={trust.googleRating.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-black text-slate-900 hover:bg-amber-100 transition"
          >
            <Image src={trust.googleGBadge} alt="Google" width={16} height={16} sizes="16px" quality={75} className="w-4 h-4 object-contain" />
            <span>{trust.googleRating.rating}</span>
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-slate-600 font-semibold">
              ({trust.googleRating.reviewCount}+ Reviews)
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {trust.certificates.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onPreviewCertificate(cert)}
              className="group text-left rounded-2xl border border-slate-200 hover:border-purple-400 bg-slate-50/70 hover:bg-white p-4 transition flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={cert.logo}
                  alt={cert.name}
                  width={48}
                  height={48}
                  sizes="80px"
                  quality={75}
                  className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0"
                />
                <div>
                  <h3 className="text-sm font-black text-slate-900 group-hover:text-purple-800">
                    {cert.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{cert.authority}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">{cert.desc}</p>
              <span className="text-[11px] font-extrabold text-purple-700 inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> View Certificate
              </span>
            </button>
          ))}
        </div>

        {activeAward && (
          <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-300">
                <Award className="w-4 h-4" /> Recognition Carousel ({awardIdx + 1}/{awards.length})
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous award"
                  onClick={() => setAwardIdx((prev) => (prev - 1 + awards.length) % awards.length)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next award"
                  onClick={() => setAwardIdx((prev) => (prev + 1) % awards.length)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-5 items-center">
              <button
                type="button"
                onClick={() => onPreviewAward(activeAward)}
                className="rounded-2xl overflow-hidden bg-white/10 aspect-[4/3] block"
              >
                <Image
                  src={activeAward.image}
                  alt={activeAward.title}
                  width={260}
                  height={195}
                  sizes="(max-width: 640px) 220px, 260px"
                  quality={75}
                  className="w-full h-full object-cover hover:scale-105 transition"
                />
              </button>
              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-black uppercase text-emerald-300">
                  {activeAward.badgeLabel} · {activeAward.year}
                </span>
                <h3 className="text-lg sm:text-xl font-black">{activeAward.title}</h3>
                <p className="text-xs text-purple-200 font-semibold">{activeAward.organization}</p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {activeAward.description}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-4">
              {awards.map((a, idx) => (
                <button
                  key={a.id}
                  type="button"
                  aria-label={`View award ${a.title}`}
                  onClick={() => setAwardIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === awardIdx ? 'w-6 bg-amber-300' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Verified Patient Testimonials */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
              Verified Patient Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Trusted by Patients Across Maharashtra
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() =>
                setTestiIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
              }
              className="w-9 h-9 rounded-full border border-purple-200 bg-white hover:bg-purple-50 text-purple-900 flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => setTestiIdx((prev) => (prev + 1) % testimonials.length)}
              className="w-9 h-9 rounded-full border border-purple-200 bg-white hover:bg-purple-50 text-purple-900 flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleTestimonials.map((t) => (
            <article
              key={`${t.id}-${testiIdx}`}
              className="rounded-2xl bg-white border border-purple-100 shadow-sm p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={44}
                  height={44}
                  sizes="44px"
                  quality={75}
                  className="w-11 h-11 rounded-full object-cover border border-purple-200 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-slate-900 truncate">{t.name}</h3>
                  <p className="text-[11px] text-purple-700 font-semibold truncate">{t.service}</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-purple-700">
            Clinical FAQs · AEO &amp; Patient Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-slate-200">
          {faqs.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.question} className="py-3.5">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-black text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-purple-700 shrink-0 transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Authoritative Radiology References */}
      <section className="rounded-[2rem] bg-white/90 border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-black text-slate-950">
          Clinical Reporting Standards &amp; Statutory References
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {trust.references.map((ref) => (
            <a
              key={ref.code}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 hover:border-purple-300 bg-slate-50/70 hover:bg-purple-50/40 p-3.5 transition flex flex-col gap-1"
            >
              <span className="text-[10px] font-black uppercase text-purple-700">{ref.code}</span>
              <span className="text-xs font-black text-slate-900">{ref.org}</span>
              <span className="text-[11px] text-slate-600 flex-1">{ref.title}</span>
              <span className="text-[10px] font-bold text-indigo-700 inline-flex items-center gap-1 pt-1">
                Reference <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
