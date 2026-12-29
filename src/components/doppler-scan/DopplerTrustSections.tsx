'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  Award,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type {
  DopplerAward,
  DopplerCertificate,
  DopplerFaqItem,
  DopplerTrustContent,
} from '@/config/doppler-scan';

interface DopplerTrustSectionsProps {
  trust: DopplerTrustContent;
  faqs: DopplerFaqItem[];
  onSelectCert: (cert: DopplerCertificate) => void;
  onSelectAward: (award: DopplerAward) => void;
}

export default function DopplerTrustSections({
  trust,
  faqs,
  onSelectCert,
  onSelectAward,
}: DopplerTrustSectionsProps) {
  const [suiteIdx, setSuiteIdx] = useState(0);
  const [certIdx, setCertIdx] = useState(0);
  const [partnerIdx, setPartnerIdx] = useState(0);
  const [awardIdx, setAwardIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const stages = trust.infrastructure;
  const certs = trust.certificates;
  const partners = trust.partners;
  const awards = trust.awards;

  const prevSuite = () => setSuiteIdx((i) => (i - 1 + stages.length) % stages.length);
  const nextSuite = () => setSuiteIdx((i) => (i + 1) % stages.length);
  const prevCert = () => setCertIdx((i) => (i - 1 + certs.length) % certs.length);
  const nextCert = () => setCertIdx((i) => (i + 1) % certs.length);
  const prevPartner = () => setPartnerIdx((i) => (i - 1 + partners.length) % partners.length);
  const nextPartner = () => setPartnerIdx((i) => (i + 1) % partners.length);
  const prevAward = () => setAwardIdx((i) => (i - 1 + awards.length) % awards.length);
  const nextAward = () => setAwardIdx((i) => (i + 1) % awards.length);

  return (
    <div className="space-y-12">
      {/* 1. 5-Station Vascular Duplex Imaging Suite Carousel */}
      {stages.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-sky-200/80 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-rose-700">
                Vascular Duplex Suite · {stages.length} Clinical Stations
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                Inside Our Contrast-Free Color Doppler Cleanroom Wing
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSuite}
                aria-label="Previous suite station"
                className="w-10 h-10 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 flex items-center justify-center text-slate-900 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSuite}
                aria-label="Next suite station"
                className="w-10 h-10 rounded-full bg-slate-950 hover:bg-rose-700 text-white flex items-center justify-center cursor-pointer transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-sky-100 aspect-[16/10] bg-slate-900 relative">
              <Image
                src={stages[suiteIdx].image}
                alt={stages[suiteIdx].title}
                width={640}
                height={400}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                quality={75}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-slate-950/80 text-white text-[11px] font-black px-3 py-1 backdrop-blur-sm">
                Station {stages[suiteIdx].step} · {stages[suiteIdx].tag}
              </span>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                {stages[suiteIdx].title}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{stages[suiteIdx].subtitle}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {stages.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setSuiteIdx(idx)}
                    className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                      idx === suiteIdx
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300'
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
                aria-label={`View station ${s.step}`}
                onClick={() => setSuiteIdx(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === suiteIdx ? 'w-8 bg-rose-700' : 'w-2.5 bg-sky-200 hover:bg-sky-300'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 2. Senior Medical Specialists */}
      <section className="space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-blue-800">
            Clinical Governance &amp; E-E-A-T Leadership
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            MD Radiologists &amp; Pathologists Leading Vascular Hemodynamics
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {trust.doctors.map((doc) => (
            <article
              key={doc.id}
              className="rounded-[2rem] bg-white/95 border border-sky-200/80 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row gap-5"
            >
              <Image
                src={doc.image}
                alt={doc.name}
                width={112}
                height={112}
                sizes="112px"
                quality={75}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top border border-sky-100 shrink-0"
              />
              <div className="space-y-2">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                    {doc.experienceBadge} · {doc.location}
                  </span>
                  <h3 className="text-lg font-black text-slate-950">{doc.name}</h3>
                  <p className="text-xs font-bold text-blue-800">{doc.roleTitle}</p>
                  <p className="text-[11px] text-slate-500">
                    {doc.degrees} · MMC {doc.registration}
                  </p>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{doc.bio}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {doc.focus.map((f) => (
                    <span
                      key={f}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-blue-900 border border-sky-200"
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

      {/* 3. Accreditations & Certificates Carousel */}
      {certs.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-sky-200/80 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-blue-800 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Accreditations &amp; Quality Certificates
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                NABL, CAP-Aligned &amp; ISO 9001:2015 Certified Standards
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevCert}
                aria-label="Previous certificate"
                className="w-9 h-9 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 flex items-center justify-center text-slate-900 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextCert}
                aria-label="Next certificate"
                className="w-9 h-9 rounded-full bg-slate-950 text-white flex items-center justify-center cursor-pointer"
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
                onClick={() => onSelectCert(cert)}
                className={`text-left rounded-2xl border p-4 transition flex flex-col gap-3 cursor-pointer ${
                  idx === certIdx
                    ? 'bg-sky-50/80 border-blue-400 shadow-md'
                    : 'bg-slate-50/60 border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white border border-slate-200 p-2">
                  <Image
                    src={cert.certImage}
                    alt={cert.name}
                    width={360}
                    height={240}
                    sizes="(max-width: 640px) 220px, 260px"
                    quality={75}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-slate-950">{cert.name}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{cert.desc}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="flex justify-center gap-2">
            {certs.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`Highlight ${c.name}`}
                onClick={() => setCertIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === certIdx ? 'w-7 bg-blue-800' : 'w-2 bg-sky-200'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Clinical & Scientific Standards Ecosystem Carousel */}
      {partners.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-slate-200 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-blue-800 inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-rose-600" />
                Vascular, Clinical &amp; Scientific Ecosystem
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                International Duplex Criteria &amp; Quality Alliances
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevPartner}
                aria-label="Previous standard"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-900 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextPartner}
                aria-label="Next standard"
                className="w-9 h-9 rounded-full bg-blue-900 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((p, idx) => (
              <div
                key={p.id}
                onClick={() => setPartnerIdx(idx)}
                className={`rounded-2xl border p-4 text-center transition cursor-pointer flex flex-col items-center gap-3 ${
                  idx === partnerIdx
                    ? 'bg-sky-50 border-blue-400 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="w-full h-14 flex items-center justify-center bg-white rounded-xl border border-slate-100 p-2">
                  <Image
                    src={p.logoUrl}
                    alt={p.name}
                    width={120}
                    height={40}
                    sizes="80px"
                    quality={75}
                    className="max-h-10 max-w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-950">{p.name}</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">{p.category}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2">
            {partners.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Select ${p.name}`}
                onClick={() => setPartnerIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === partnerIdx ? 'w-7 bg-rose-700' : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. Awards & Recognition Carousel */}
      {awards.length > 0 && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-rose-700 inline-flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                National Healthcare Recognition
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                Awards &amp; Clinical Excellence Honours
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevAward}
                aria-label="Previous award"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-900 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextAward}
                aria-label="Next award"
                className="w-9 h-9 rounded-full bg-slate-950 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {awards.map((award, idx) => (
              <button
                key={award.id}
                type="button"
                onClick={() => {
                  setAwardIdx(idx);
                  onSelectAward(award);
                }}
                className={`rounded-2xl bg-white/95 border p-3 text-left shadow-sm transition flex flex-col gap-2 cursor-pointer ${
                  idx === awardIdx
                    ? 'border-blue-500 ring-2 ring-blue-100'
                    : 'border-sky-100 hover:border-blue-400'
                }`}
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
                  <Image
                    src={award.image}
                    alt={award.title}
                    width={240}
                    height={180}
                    sizes="(max-width: 640px) 220px, 260px"
                    quality={75}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-black text-blue-700 block">{award.year}</span>
                  <span className="text-xs font-black text-slate-900 line-clamp-2">
                    {award.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 6. Verified Patient Testimonials */}
      {trust.testimonials.length > 0 && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-blue-800">
                Patient Stories · {trust.googleRating.rating}/5 ({trust.googleRating.reviewCount}+
                Reviews)
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                Trusted by Vascular &amp; Expectant Patients Across Maharashtra
              </h2>
            </div>
            <a
              href={trust.googleRating.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800 hover:text-rose-700"
            >
              View Google Reviews <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trust.testimonials.map((t) => (
              <article
                key={t.id}
                className="rounded-2xl bg-white/95 border border-sky-100 p-5 shadow-sm flex flex-col gap-3"
              >
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={40}
                    height={40}
                    sizes="40px"
                    quality={75}
                    className="w-10 h-10 rounded-full object-cover border border-sky-100"
                  />
                  <div>
                    <p className="text-xs font-black text-slate-900">{t.name}</p>
                    <p className="text-[11px] text-blue-800 font-semibold">{t.service}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 7. FAQs Accordion */}
      {faqs.length > 0 && (
        <section className="rounded-[2rem] bg-white/95 border border-sky-200/80 p-5 sm:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-blue-800">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Clinical, Contrast-Free Safety, Prep &amp; PCPNDT Answers
            </h2>
          </div>
          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-black text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-blue-700 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. Authoritative Guidelines */}
      {trust.references.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
            Clinical References &amp; Statutory Guidelines
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {trust.references.map((ref) => (
              <a
                key={ref.code}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white/95 border border-slate-200 hover:border-blue-400 p-4 transition flex flex-col gap-1"
              >
                <span className="text-[10px] font-black text-rose-700">
                  {ref.code} · {ref.org}
                </span>
                <span className="text-xs font-bold text-slate-900 leading-snug">{ref.title}</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
