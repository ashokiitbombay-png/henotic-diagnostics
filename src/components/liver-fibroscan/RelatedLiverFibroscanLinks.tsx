import Link from 'next/link';
import { Activity, ArrowRight, BookOpen, Compass, MapPin } from 'lucide-react';
import {
  LIVER_COMPARISON_GUIDE,
  LIVER_CORE_PILLAR_LINKS,
  LIVER_CROSS_ECOSYSTEM_HUBS,
  LIVER_HEALTH_HUB_PATH,
  LIVER_MACRO_HUBS,
  LIVER_SILO_BASE_PATH,
  PRIMARY_LIVER_SLUG,
  isLiverPillarSlug,
  type LiverSiblingLocation,
} from '@/config/liver-fibroscan';

interface RelatedLiverFibroscanLinksProps {
  currentSlug: string;
  relatedSlugs?: string[];
  nearestSiblings?: LiverSiblingLocation[];
  showRegionDirectory?: boolean;
}

export default function RelatedLiverFibroscanLinks({
  currentSlug,
  relatedSlugs,
  nearestSiblings,
  showRegionDirectory = true,
}: RelatedLiverFibroscanLinksProps) {
  const activeRegionSlug = isLiverPillarSlug(currentSlug)
    ? currentSlug
    : PRIMARY_LIVER_SLUG;

  const relatedSet = new Set(relatedSlugs ?? []);
  const orderedPillars = relatedSet.size
    ? [
        ...LIVER_CORE_PILLAR_LINKS.filter((p) => relatedSet.has(p.slug)),
        ...LIVER_CORE_PILLAR_LINKS.filter((p) => !relatedSet.has(p.slug)),
      ]
    : LIVER_CORE_PILLAR_LINKS;

  return (
    <section
      aria-label="Related Liver & FibroScan Services, Guides & Regional Hubs"
      className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Comparison Guide Spotlight */}
      <div className="overflow-hidden rounded-[2rem] border border-purple-200/60 bg-gradient-to-r from-[#1e1240] via-[#3b1e6d] to-[#5b21b6] p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>Hepatology Decision Guide</span>
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {LIVER_COMPARISON_GUIDE.keyword}
            </h2>
            <p className="text-sm leading-relaxed text-purple-100">
              {LIVER_COMPARISON_GUIDE.quickAnswer}
            </p>
          </div>
          <Link
            href={`/guides/${LIVER_COMPARISON_GUIDE.slug}`}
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
              Nearest Liver &amp; FibroScan® Locations Nearby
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

      {/* All 10 Canonical Liver & FibroScan® Pillars */}
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Activity className="h-5 w-5 text-purple-700" />
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Explore All 10 Liver &amp; FibroScan® Pillars
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <Link
              href={LIVER_SILO_BASE_PATH}
              prefetch={false}
              className="text-purple-700 hover:underline"
            >
              Liver Fibrosis Hub →
            </Link>
            <Link
              href={LIVER_HEALTH_HUB_PATH}
              prefetch={false}
              className="text-slate-600 hover:text-purple-700 hover:underline"
            >
              Liver Health Directory →
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {orderedPillars.map((p) => {
            const isActive = p.slug === currentSlug;
            return (
              <Link
                key={p.slug}
                href={`${LIVER_SILO_BASE_PATH}/${p.slug}`}
                prefetch={false}
                className={`group flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isActive
                    ? 'border-purple-400 bg-purple-50/80'
                    : 'border-slate-200 bg-slate-50/70 hover:border-purple-300 hover:bg-purple-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-slate-950 group-hover:text-purple-800">
                      {p.keyword}
                    </span>
                    <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-purple-800 border border-purple-200">
                      {p.startingPriceLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {p.metaDescription}
                  </p>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-purple-700">
                  {isActive ? 'Currently Viewing' : 'View Protocols'}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Regional Macro-Hubs */}
      {showRegionDirectory && (
        <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
          <div className="mb-4 flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-purple-700" />
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Liver &amp; FibroScan® Across 9 Regional Hubs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {LIVER_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${LIVER_SILO_BASE_PATH}/${activeRegionSlug}/${hub.slug}`}
                prefetch={false}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center text-xs font-bold text-slate-800 transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-900"
              >
                {hub.shortName}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Cross-Ecosystem Hubs */}
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 font-display text-lg font-extrabold text-slate-950">
          Complementary Diagnostic Departments
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LIVER_CROSS_ECOSYSTEM_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              prefetch={false}
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-purple-300 hover:bg-purple-50/60"
            >
              <p className="text-sm font-extrabold text-slate-900 group-hover:text-purple-800">
                {hub.label} →
              </p>
              <p className="mt-1 text-xs text-slate-600">{hub.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
