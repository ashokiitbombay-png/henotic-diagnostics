import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, HeartPulse, MapPin } from 'lucide-react';
import {
  INTERVENTIONAL_COMPARISON_GUIDE,
  INTERVENTIONAL_CORE_PILLAR_LINKS,
  INTERVENTIONAL_CROSS_ECOSYSTEM_HUBS,
  INTERVENTIONAL_MACRO_HUBS,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  isInterventionalPillarSlug,
  type InterventionalSiblingLocation,
} from '@/config/interventional-cardiology';

interface RelatedInterventionalCardiologyLinksProps {
  currentSlug: string;
  relatedSlugs?: string[];
  nearestSiblings?: InterventionalSiblingLocation[];
  showRegionDirectory?: boolean;
}

export default function RelatedInterventionalCardiologyLinks({
  currentSlug,
  relatedSlugs,
  nearestSiblings,
  showRegionDirectory = true,
}: RelatedInterventionalCardiologyLinksProps) {
  const activeRegionSlug = isInterventionalPillarSlug(currentSlug)
    ? currentSlug
    : PRIMARY_INTERVENTIONAL_SLUG;

  const relatedSet = new Set(relatedSlugs ?? []);
  const orderedPillars = relatedSet.size
    ? [
        ...INTERVENTIONAL_CORE_PILLAR_LINKS.filter((p) => relatedSet.has(p.slug)),
        ...INTERVENTIONAL_CORE_PILLAR_LINKS.filter((p) => !relatedSet.has(p.slug)),
      ]
    : INTERVENTIONAL_CORE_PILLAR_LINKS;

  return (
    <section
      aria-label="Related Interventional Cardiology Procedures, Guides & Regional Hubs"
      className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Comparison Guide Spotlight */}
      <div className="overflow-hidden rounded-[2rem] border border-purple-200/60 bg-gradient-to-r from-[#1e1240] via-[#3b1e6d] to-[#5b21b6] p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>DM Cardiology Decision Guide</span>
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {INTERVENTIONAL_COMPARISON_GUIDE.keyword}
            </h2>
            <p className="text-sm leading-relaxed text-purple-100">
              {INTERVENTIONAL_COMPARISON_GUIDE.quickAnswer}
            </p>
          </div>
          <Link
            href={`/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}`}
            prefetch={false}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300/60 bg-amber-400/20 px-5 py-3 text-sm font-bold text-amber-100 transition hover:bg-amber-300 hover:text-slate-950"
          >
            <span>Read Comparison Guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Nearby Haversine Siblings (L5 Locality Pages) */}
      {nearestSiblings && nearestSiblings.length > 0 && (
        <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <MapPin className="h-5 w-5 text-purple-700" />
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Nearest Interventional Cardiology Locations Nearby
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {nearestSiblings.map((sib) => (
              <Link
                key={sib.slug}
                href={sib.href}
                prefetch={false}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition hover:border-purple-400 hover:bg-purple-50/70"
              >
                <div>
                  <p className="text-sm font-extrabold text-slate-950 group-hover:text-purple-800">
                    {sib.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-bold text-slate-500">
                    PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                  View Rates <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* All 26 Canonical Interventional Cardiology Procedures */}
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <HeartPulse className="h-5 w-5 text-purple-700" />
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Explore All 26 Interventional Cardiology Procedures
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <Link
              href={INTERVENTIONAL_SILO_BASE_PATH}
              prefetch={false}
              className="text-purple-700 hover:underline"
            >
              Interventional Cardiology Hub →
            </Link>
            <Link
              href="/services/cardiology"
              prefetch={false}
              className="text-slate-600 hover:text-purple-700 hover:underline"
            >
              Cardiology Hub →
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {orderedPillars.map((pillar) => {
            const isActive = pillar.slug === currentSlug;
            const isRelated = relatedSet.has(pillar.slug) && !isActive;
            return (
              <Link
                key={pillar.slug}
                href={pillar.href}
                prefetch={false}
                className={`group flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isActive
                    ? 'border-purple-700 bg-slate-950 text-white shadow-md'
                    : isRelated
                      ? 'border-purple-300 bg-purple-50/40 hover:border-purple-500 hover:bg-purple-50'
                      : 'border-slate-200 bg-white hover:border-purple-400 hover:bg-purple-50/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`truncate text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-amber-200' : 'text-purple-700'
                      }`}
                    >
                      {isRelated ? 'Related' : pillar.defaultCategoryFilter.split(' ')[0]}
                    </span>
                    <span
                      className={`shrink-0 text-[11px] font-black tabular-nums ${
                        isActive ? 'text-emerald-300' : 'text-emerald-700'
                      }`}
                    >
                      {pillar.startingPriceLabel}
                    </span>
                  </div>
                  <h3
                    className={`mt-2 text-sm font-extrabold ${
                      isActive ? 'text-white' : 'text-slate-950 group-hover:text-purple-800'
                    }`}
                  >
                    {pillar.keyword}
                  </h3>
                </div>
                <span
                  className={`mt-3 inline-flex items-center gap-1 text-[11px] font-bold ${
                    isActive ? 'text-amber-300' : 'text-slate-500 group-hover:text-purple-700'
                  }`}
                >
                  {isActive ? 'Viewing Now' : 'Protocol & Rates'}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 9 Regional Macro-Hubs */}
      {showRegionDirectory && (
        <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-indigo-700" />
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Interventional Cardiology — 9 Regional Macro-Hubs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {INTERVENTIONAL_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${INTERVENTIONAL_SILO_BASE_PATH}/${activeRegionSlug}/${hub.slug}`}
                prefetch={false}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-800"
              >
                <span className="truncate">{hub.shortName}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Cross-Ecosystem Links */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INTERVENTIONAL_CROSS_ECOSYSTEM_HUBS.map((hub) => (
          <Link
            key={hub.href}
            href={hub.href}
            prefetch={false}
            className="rounded-2xl border border-slate-200 bg-white/95 p-4 transition hover:border-purple-400 hover:shadow-sm"
          >
            <p className="text-sm font-extrabold text-slate-950">{hub.label} →</p>
            <p className="mt-1 text-xs text-slate-600">{hub.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
