'use client';

import Image from 'next/image';
import { useState, type MouseEvent } from 'react';
import { Award, Calendar, CheckCircle2, MapPin, Phone, Stethoscope } from 'lucide-react';
import type { AllergyDoctorProfile } from '@/config/allergy-test';
import { ALLERGY_PHONE_HREF } from '@/config/allergy-test';
import CurvedMedicalLines from './CurvedMedicalLines';

function SpecialistCard3D({
  doc,
  onBook,
}: {
  doc: AllergyDoctorProfile;
  onBook: () => void;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 8,
      rotateY: (x - 0.5) * 10,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30 });
  };

  return (
    <div
      className="relative group"
      style={{ perspective: '1400px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-3 inset-x-8 h-10 rounded-full blur-2xl transition-all duration-500 ${
          doc.theme.shadowGlow
        } ${isHovered ? 'opacity-90 scale-105' : 'opacity-55 scale-95'}`}
      />

      <article
        className={`relative h-full rounded-[1.75rem] sm:rounded-[2rem] bg-white border ${doc.theme.ringBorder} shadow-[0_18px_48px_rgba(15,23,42,0.08)] hover:shadow-[0_32px_75px_rgba(88,28,135,0.16)] transition-all duration-200 ease-out overflow-hidden flex flex-col`}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) ${
            isHovered ? 'translateY(-4px)' : 'translateY(0px)'
          }`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.85 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 58%)`,
          }}
        />

        <div className={`relative bg-gradient-to-br ${doc.theme.headerBg} px-5 sm:px-6 pt-5 pb-6 text-white overflow-hidden`}>
          <CurvedMedicalLines strokeColor={doc.theme.accentLine} />

          <div
            className="relative z-10 flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-5"
            style={{
              transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)',
              transition: 'transform 220ms ease-out',
            }}
          >
            <div className="relative shrink-0">
              <div className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl p-1 bg-gradient-to-b from-white/40 via-white/15 to-transparent shadow-2xl">
                <Image
                  src={doc.image}
                  alt={`${doc.name} - ${doc.roleTitle}`}
                  width={128}
                  height={144}
                  sizes="128px"
                  quality={75}
                  className="w-full h-full object-cover object-top rounded-xl bg-slate-900"
                />
              </div>
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md border border-emerald-300/60">
                <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                <span>{doc.verificationTag}</span>
              </span>
            </div>

            <div className="text-center sm:text-left min-w-0 flex-1 pb-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 mb-2">
                <Award className="w-3 h-3" aria-hidden="true" />
                <span>
                  {doc.experienceYears} • {doc.patientsGuided}
                </span>
              </span>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">
                {doc.name}
              </h3>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-200 mt-0.5 leading-snug">
                {doc.roleTitle}
              </p>
              <p className="text-[11px] font-bold text-emerald-300 mt-1.5 inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{doc.location}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4 bg-white">
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-extrabold ${doc.theme.pillBg}`}>
              <Stethoscope className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{doc.degrees}</span>
            </div>

            <blockquote
              className={`p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 border-l-4 ${doc.theme.quoteBorder} text-xs sm:text-[13px] italic text-slate-700 leading-relaxed`}
            >
              “{doc.quote}”
            </blockquote>

            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{doc.bio}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {doc.highlights.map((h, hIdx) => (
                <div key={hIdx} className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/70">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {h.label}
                  </span>
                  <span className="block text-xs font-black text-slate-900 mt-0.5">{h.value}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {doc.focus.map((item, fIdx) => (
                <div key={fIdx} className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${doc.theme.checkColor}`} aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onBook}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-xl bg-gradient-to-r ${doc.theme.ctaBg} text-white text-xs font-extrabold shadow-md transition active:scale-[0.98]`}
            >
              <Calendar className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>Book Allergy Test</span>
            </button>
            <a
              href={ALLERGY_PHONE_HREF}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-950 hover:text-white text-slate-950 text-xs font-extrabold transition active:scale-[0.98]"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

/** Pulmonology, Allergy & Clinical Pathology Leadership (Dr. Ananya Deshmukh & Dr. Rajesh Kulkarni). */
export default function AllergyDoctorsSection({
  doctors,
  onBook,
}: {
  doctors: AllergyDoctorProfile[];
  onBook: () => void;
}) {
  return (
    <section
      id="allergy-clinical-advisory"
      aria-labelledby="allergy-doctors-heading"
      className="space-y-6"
    >
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-purple-200 text-[11px] font-extrabold uppercase tracking-wider text-purple-800 mb-2">
          <Stethoscope className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
          <span>Clinical Immunology &amp; Pathology Leadership</span>
        </span>
        <h2 id="allergy-doctors-heading" className="text-2xl sm:text-3xl font-black text-slate-950">
          Verified by MD Pathology &amp; Respiratory Specialists
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
          Every Specific IgE Class 0–6 report aligns to ISO 15189 calibration and pulmonary allergy standards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {doctors.map((doc) => (
          <SpecialistCard3D key={doc.id} doc={doc} onBook={onBook} />
        ))}
      </div>
    </section>
  );
}
