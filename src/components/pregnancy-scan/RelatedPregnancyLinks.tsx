import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, MapPin, Sparkles } from 'lucide-react';
import {
  PREGNANCY_MACRO_REGIONS,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  STATIC_PREGNANCY_GUIDES,
  STATIC_PREGNANCY_PAGES,
  type PregnancyLocationContext,
} from '@/config/pregnancy-scan';

interface RelatedPregnancyLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  locationContext?: PregnancyLocationContext;
  showRegionDirectory?: boolean;
}

export default function RelatedPregnancyLinks({
  currentSlug,
  relatedSlugs,
  locationContext,
  showRegionDirectory = false,
}: RelatedPregnancyLinksProps) {
  const guide = STATIC_PREGNANCY_GUIDES[0];
  const relatedPages = relatedSlugs
    .map((slug) => STATIC_PREGNANCY_PAGES.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p && p.slug !== currentSlug));

  const siblings = locationContext?.nearestSiblings ?? [];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-6 mt-12">
      <div className="rounded-[2rem] bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              Related Prenatal &amp; Fetal Medicine Pillars
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950">
              Explore Connected Pregnancy Scan Milestones
            </h2>
          </div>
          <Link
            prefetch={false}
            href={PREGNANCY_SILO_BASE_PATH}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-purple-800 hover:text-rose-700"
          >
            Pregnancy &amp; Fetal Medicine Hub
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {relatedPages.map((p) => (
            <Link
              prefetch={false}
              key={p.slug}
              href={`${PREGNANCY_SILO_BASE_PATH}/${p.slug}`}
              className="group rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50/50 to-rose-50/40 hover:border-purple-400 p-4 transition flex flex-col gap-1.5"
            >
              <span className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                {p.startingPriceLabel || 'Prenatal Scan'}
              </span>
              <span className="text-sm font-black text-slate-900 group-hover:text-purple-900 flex items-center justify-between gap-2">
                {p.keyword}
                <ArrowRight className="w-4 h-4 text-purple-600 shrink-0 group-hover:translate-x-0.5 transition" />
              </span>
              <span className="text-xs text-slate-600 line-clamp-2">{p.heroSubtitle}</span>
            </Link>
          ))}
        </div>

        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-purple-900 via-fuchsia-900 to-rose-900 text-white p-5 hover:opacity-95 transition"
          >
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-rose-200 shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-rose-200">
                  14-Row Clinical Comparison Guide
                </p>
                <p className="text-sm sm:text-base font-black">{guide.keyword}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black bg-white/15 px-3.5 py-2 rounded-full shrink-0 self-start sm:self-center">
              Compare Scans <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        )}

        {siblings.length > 0 && (
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-600" />
              Nearby Maharashtra Locations
            </h3>
            <div className="flex flex-wrap gap-2">
              {siblings.map((sib) => (
                <Link
                  prefetch={false}
                  key={sib.slug}
                  href={sib.href}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-300 px-3 py-1.5 text-xs font-semibold text-slate-800 transition"
                >
                  <span>{sib.name}</span>
                  <span className="text-[10px] text-slate-500">
                    {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {showRegionDirectory && (
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-purple-700" />
              Pregnancy Sonography — 9 Regional Macro-Hubs
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {PREGNANCY_MACRO_REGIONS.map((hub) => (
                <Link
                  prefetch={false}
                  key={hub.slug}
                  href={`${PREGNANCY_SILO_BASE_PATH}/${isSiloLocationEnabled('pregnancy-fetal-medicine', currentSlug) ? currentSlug : PRIMARY_PREGNANCY_SLUG}/${hub.slug}`}
                  className="rounded-xl bg-white hover:bg-purple-50 border border-purple-100 hover:border-purple-300 px-3 py-2 text-xs font-bold text-slate-800 text-center transition"
                >
                  {hub.shortName}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
