import { CheckCircle2, Dna, ShieldCheck } from 'lucide-react';
import type { LiquidBiopsyLocationContext, LiquidBiopsyPageContent } from '@/config/liquid-biopsy';

interface LiquidBiopsyAuthorityContentProps {
  page: LiquidBiopsyPageContent;
  locationContext?: LiquidBiopsyLocationContext;
}

/**
 * Unique Keyword-Tailored Clinical Sections + Who Should Book Grid.
 * Differentiates each of the 16 Liquid Biopsy authority slugs + regional/micro-city pages.
 */
export default function LiquidBiopsyAuthorityContent({
  page,
  locationContext,
}: LiquidBiopsyAuthorityContentProps) {
  const locationLabel =
    locationContext?.locationName && locationContext?.regionName
      ? `${locationContext.locationName}, ${locationContext.regionName}`
      : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane & Pune';

  return (
    <section
      aria-labelledby="liquid-biopsy-authority-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      <div className="lg:col-span-7 rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-extrabold uppercase tracking-wider text-purple-900">
            <Dna className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>Precision Oncology Guide • {locationLabel}</span>
          </span>
          <h2
            id="liquid-biopsy-authority-heading"
            className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight"
          >
            Clinical Insights: {page.keyword}
          </h2>
        </div>

        <div className="space-y-5">
          {page.sections.map((section, idx) => (
            <article
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2"
            >
              <h3 className="text-base sm:text-lg font-black text-slate-950 leading-snug">
                {section.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{section.body}</p>
            </article>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-5 rounded-[2rem] bg-gradient-to-br from-slate-950 via-[#1d123d] to-indigo-950 text-white p-5 sm:p-8 shadow-xl border border-purple-500/20 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Who Should Book {page.keyword}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black leading-snug">
            Key Clinical Indications &amp; Patient Candidacy
          </h3>
          <ul className="space-y-3">
            {page.whoShouldBook.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.08] border border-white/15 text-xs text-slate-300 leading-relaxed">
          <strong className="text-white">Pre-Analytical Guarantee:</strong> Every sample is collected in validated Streck/PAXgene cfDNA stabilization tubes and maintained at 18–25°C ambient temperature until dual-spin plasma extraction.
        </div>
      </aside>
    </section>
  );
}
