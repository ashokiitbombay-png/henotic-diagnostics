import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, MapPin, Stethoscope } from 'lucide-react';
import {
  PRIMARY_ULTRASOUND_SLUG,
  STATIC_ULTRASOUND_GUIDES,
  ULTRASOUND_CORE_PILLAR_LINKS,
  ULTRASOUND_MACRO_REGIONS,
  ULTRASOUND_SILO_BASE_PATH,
  getStaticUltrasoundPage,
  type UltrasoundSiblingLocation,
} from '@/config/ultrasound-scan';

interface RelatedUltrasoundLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  nearestSiblings?: UltrasoundSiblingLocation[];
}

export default function RelatedUltrasoundLinks({
  currentSlug,
  relatedSlugs,
  basePath = ULTRASOUND_SILO_BASE_PATH,
  showRegionDirectory = false,
  nearestSiblings,
}: RelatedUltrasoundLinksProps) {
  const relatedPillars = relatedSlugs
    .filter((s) => s !== currentSlug)
    .map((s) => getStaticUltrasoundPage(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const guide = STATIC_ULTRASOUND_GUIDES[0];

  return (
    <section className="space-y-8" aria-label="Related Ultrasound & Sonography Links">
      {nearestSiblings && nearestSiblings.length > 0 && (
        <div className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-purple-700" aria-hidden="true" />
            Nearby Ultrasound Scan Locations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {nearestSiblings.map((sib) => (
              <Link
                key={sib.slug}
                href={sib.href}
                prefetch={false}
                className="group rounded-2xl border border-slate-200 hover:border-purple-400 bg-slate-50/70 hover:bg-purple-50/60 p-3.5 transition"
              >
                <p className="text-sm font-black text-slate-900 group-hover:text-purple-800 truncate">
                  {sib.name}
                </p>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                  PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-purple-700" aria-hidden="true" />
            Explore All Ultrasound &amp; Sonography Pillars
          </h2>
          <Link
            prefetch={false}
            href={ULTRASOUND_SILO_BASE_PATH}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-700 hover:text-purple-900"
          >
            Category Hub <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {relatedPillars.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {relatedPillars.map((p) => (
              <Link
                prefetch={false}
                key={p.slug}
                href={`${basePath}/${p.slug}`}
                className="group rounded-2xl border border-purple-100 hover:border-purple-400 bg-gradient-to-br from-white to-purple-50/40 p-4 transition flex flex-col"
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                  {p.startingPriceLabel || 'Same-Day Slot'}
                </span>
                <span className="mt-1 text-sm font-black text-slate-950 group-hover:text-purple-800">
                  {p.keyword}
                </span>
                <span className="mt-1.5 text-xs text-slate-600 line-clamp-2 flex-1">
                  {p.heroSubtitle}
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {ULTRASOUND_CORE_PILLAR_LINKS.map((item) => (
            <Link
              prefetch={false}
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-purple-300 hover:text-purple-800 text-xs font-semibold text-slate-700 transition"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-slate-950 via-purple-950 to-indigo-950 text-white p-5 hover:opacity-95 transition"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" /> Clinical Comparison Guide
              </span>
              <p className="text-base font-black">{guide.keyword}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300 shrink-0">
              Read 14-Point Matrix <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        )}
      </div>

      {showRegionDirectory && (
        <div className="rounded-[2rem] bg-white/95 border border-purple-100 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-purple-700" aria-hidden="true" />
            Ultrasound Scan — 9 Regional Macro-Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {ULTRASOUND_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${ULTRASOUND_SILO_BASE_PATH}/${isSiloLocationEnabled('ultrasound-sonography', currentSlug) ? currentSlug : PRIMARY_ULTRASOUND_SLUG}/${hub.slug}`}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-purple-400 hover:bg-purple-50/70 text-xs font-bold text-slate-800 hover:text-purple-800 text-center transition"
              >
                USG in {hub.shortName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
