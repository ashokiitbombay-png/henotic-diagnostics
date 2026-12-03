import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import type { AllergyLocationContext, AllergyPageContent } from '@/config/allergy-test';

interface AllergyAuthorityContentProps {
  page: AllergyPageContent;
  locationContext?: AllergyLocationContext;
}

/** Keyword-Tailored AEO/LLMO/GEO Clinical Sections + "Who Should Book" Checklist. */
export default function AllergyAuthorityContent({ page, locationContext }: AllergyAuthorityContentProps) {
  const areaLabel =
    locationContext?.locationName && locationContext?.regionName
      ? `${locationContext.locationName}, ${locationContext.regionName}`
      : locationContext?.regionName || 'Navi Mumbai, Mumbai, Thane & Pune';

  return (
    <section
      id="allergy-clinical-guide"
      aria-labelledby="allergy-guide-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
    >
      <div className="lg:col-span-7 space-y-5">
        <div className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-purple-800 bg-purple-50 px-3 py-1 rounded-full border border-purple-200/70 mb-2">
              <Info className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
              <span>Evidence-Based Immunology Guide</span>
            </span>
            <h2 id="allergy-guide-heading" className="text-2xl sm:text-3xl font-black text-slate-950">
              {page.keyword} Guide &amp; Clinical Insights ({areaLabel})
            </h2>
          </div>

          <div className="space-y-5">
            {page.sections.map((section, idx) => (
              <article
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50/85 border border-slate-200/80 space-y-2"
              >
                <h3 className="text-base sm:text-lg font-black text-slate-950">{section.heading}</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <aside className="lg:col-span-5 space-y-5">
        <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white p-5 sm:p-8 shadow-xl border border-purple-800/40 h-full flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-wider text-amber-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clinical Indications</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Who Should Book a {page.keyword}?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 mb-5">
              Recommended candidates for quantitative Specific IgE allergy blood screening and trigger identification:
            </p>

            <ul className="space-y-3">
              {page.whoShouldBook.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-white/15 text-[11px] text-slate-300 flex flex-wrap items-center justify-between gap-2">
            <span>NABL &amp; ISO 15189 Aligned Assay</span>
            <span className="font-bold text-emerald-300">24–72 Hr MD Verification</span>
          </div>
        </div>
      </aside>
    </section>
  );
}
