import Image from 'next/image';
import { Calendar, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import type { LiquidBiopsyDoctor } from '@/config/liquid-biopsy';
import CurvedMedicalLines from './CurvedMedicalLines';

interface LiquidBiopsyDoctorsSectionProps {
  doctors: LiquidBiopsyDoctor[];
  onBook: () => void;
}

/** Clinical Governance & MD Molecular Genetics / Pathology Leadership Cards. */
export default function LiquidBiopsyDoctorsSection({
  doctors,
  onBook,
}: LiquidBiopsyDoctorsSectionProps) {
  return (
    <section
      id="liquid-biopsy-specialists"
      aria-labelledby="liquid-biopsy-doctors-heading"
      className="space-y-6"
    >
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-purple-200 text-xs font-extrabold text-purple-900 uppercase tracking-wider shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          <span>Dual MD Molecular Governance</span>
        </span>
        <h2
          id="liquid-biopsy-doctors-heading"
          className="text-2xl sm:text-4xl font-black text-slate-950 mt-3 tracking-tight"
        >
          Verified by Molecular Genetics &amp; Oncology Pathology Specialists
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-2">
          Every ctDNA variant, VAF %, and FDA/NCCN therapeutic alignment undergoes dual-specialist sign-off.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {doctors.map((doc) => (
          <article
            key={doc.id}
            className="rounded-[2rem] bg-white border border-slate-200/90 shadow-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div
                className={`relative p-5 sm:p-6 bg-gradient-to-r ${doc.theme.banner} text-white overflow-hidden`}
              >
                <CurvedMedicalLines strokeColor={doc.theme.line} />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Image
                    src={doc.image}
                    alt={`${doc.name} — ${doc.roleTitle}`}
                    width={96}
                    height={96}
                    sizes="96px"
                    quality={75}
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top ring-2 ${doc.theme.ring} shadow-lg bg-white shrink-0`}
                  />
                  <div className="min-w-0 space-y-1">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold uppercase tracking-wider ${doc.theme.badge}`}
                    >
                      {doc.experienceBadge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white leading-tight">{doc.name}</h3>
                    <p className="text-xs font-bold text-slate-200">{doc.roleTitle}</p>
                    <p className="text-[11px] text-slate-300">{doc.degrees}</p>
                    <p className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{doc.location} · {doc.registration}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <blockquote className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm italic text-slate-800 leading-relaxed">
                  &ldquo;{doc.quote}&rdquo;
                </blockquote>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{doc.bio}</p>

                <div className="grid grid-cols-2 gap-2.5">
                  {doc.highlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border ${doc.theme.pill}`}
                    >
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                        {hl.label}
                      </span>
                      <span className="block text-xs sm:text-sm font-black mt-0.5">{hl.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {doc.focus.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold"
                    >
                      <CheckCircle2 className={`w-3 h-3 ${doc.theme.check}`} aria-hidden="true" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-5">
              <button
                type="button"
                onClick={onBook}
                className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-gradient-to-r ${doc.theme.btn} text-white text-xs sm:text-sm font-extrabold shadow-md transition`}
              >
                <Calendar className="w-4 h-4 text-amber-200" aria-hidden="true" />
                <span>Book MD-Verified Liquid Biopsy</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
