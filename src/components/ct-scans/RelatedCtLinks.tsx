import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, MapPin, Scan } from 'lucide-react';
import {
  CT_COMPARISON_GUIDE,
  CT_CORE_PILLAR_LINKS,
  CT_CROSS_ECOSYSTEM_HUBS,
  CT_MACRO_HUBS,
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  type CtSiblingLocation,
} from '@/config/ct-scans';
import { isSiloLocationEnabled } from '@/lib/pseo/urls';

interface RelatedCtLinksProps {
  currentSlug: string;
  nearestSiblings?: CtSiblingLocation[];
  showRegionDirectory?: boolean;
}

export default function RelatedCtLinks({
  currentSlug,
  nearestSiblings,
  showRegionDirectory = true,
}: RelatedCtLinksProps) {
  const activeRegionSlug = isSiloLocationEnabled('ct-scans', currentSlug)
    ? currentSlug
    : PRIMARY_CT_SLUG;

  return (
    <section
      aria-label="Related CT Scan Services, Guides & Regional Hubs"
      className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Comparison Guide Spotlight */}
      <div className="overflow-hidden rounded-[2rem] border border-[#0F4C81]/20 bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5E1B8]">
              <BookOpen className="h-3.5 w-3.5 text-[#D4AF6A]" />
              <span>14-Dimension Clinical Comparison Guide</span>
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {CT_COMPARISON_GUIDE.keyword}
            </h2>
            <p className="text-sm leading-relaxed text-slate-200">
              {CT_COMPARISON_GUIDE.quickAnswer}
            </p>
          </div>
          <Link
            href={`/guides/${CT_COMPARISON_GUIDE.slug}`}
            prefetch={false}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D4AF6A]/60 bg-[#D4AF6A]/20 px-5 py-3 text-sm font-bold text-[#F5E1B8] transition hover:bg-[#D4AF6A] hover:text-[#061428]"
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
            <MapPin className="h-5 w-5 text-[#0F4C81]" />
            <h2 className="font-display text-xl font-extrabold text-[#061428]">
              Nearest 128-Slice CT Scan Locations Nearby
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {nearestSiblings.map((sib) => (
              <Link
                key={sib.slug}
                href={sib.href}
                prefetch={false}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition hover:border-[#0F4C81]/50 hover:bg-[#F1F6FC]"
              >
                <div>
                  <p className="text-sm font-extrabold text-[#061428] group-hover:text-[#0F4C81]">
                    {sib.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-bold text-slate-500">
                    PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0F4C81]">
                  View Rates <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 27 Canonical CT Scan Clinical Pillars */}
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Scan className="h-5 w-5 text-[#0F4C81]" />
            <h2 className="font-display text-xl font-extrabold text-[#061428]">
              Explore All 27 CT Scan Clinical Pillars
            </h2>
          </div>
          <Link
            href={CT_SILO_BASE_PATH}
            prefetch={false}
            className="text-xs font-bold text-[#0F4C81] hover:underline"
          >
            CT Scan Services Hub →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CT_CORE_PILLAR_LINKS.map((pillar) => {
            const isActive = pillar.slug === currentSlug;
            return (
              <Link
                key={pillar.slug}
                href={pillar.href}
                prefetch={false}
                className={`group flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isActive
                    ? 'border-[#0F4C81] bg-[#061428] text-white shadow-md'
                    : 'border-slate-200 bg-white hover:border-[#0F4C81]/40 hover:bg-[#F1F6FC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-[#F5E1B8]' : 'text-[#0F4C81]'
                      }`}
                    >
                      {pillar.defaultCategoryFilter}
                    </span>
                    <span
                      className={`text-[11px] font-black tabular-nums ${
                        isActive ? 'text-emerald-300' : 'text-[#047857]'
                      }`}
                    >
                      {pillar.startingPriceLabel}
                    </span>
                  </div>
                  <h3
                    className={`mt-2 text-sm font-extrabold ${
                      isActive ? 'text-white' : 'text-[#061428] group-hover:text-[#0F4C81]'
                    }`}
                  >
                    {pillar.keyword}
                  </h3>
                </div>
                <span
                  className={`mt-3 inline-flex items-center gap-1 text-[11px] font-bold ${
                    isActive ? 'text-[#D4AF6A]' : 'text-slate-500 group-hover:text-[#0F4C81]'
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
            <Compass className="h-5 w-5 text-[#0E7490]" />
            <h2 className="font-display text-xl font-extrabold text-[#061428]">
              128-Slice CT Scan — 9 Regional Macro-Hubs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {CT_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${CT_SILO_BASE_PATH}/${activeRegionSlug}/${hub.slug}`}
                prefetch={false}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#0F4C81]/40 hover:bg-[#F1F6FC] hover:text-[#0F4C81]"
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
        {CT_CROSS_ECOSYSTEM_HUBS.map((hub) => (
          <Link
            key={hub.href}
            href={hub.href}
            prefetch={false}
            className="rounded-2xl border border-slate-200 bg-white/95 p-4 transition hover:border-[#0F4C81]/40 hover:shadow-sm"
          >
            <p className="text-sm font-extrabold text-[#061428]">{hub.label} →</p>
            <p className="mt-1 text-xs text-slate-600">{hub.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
