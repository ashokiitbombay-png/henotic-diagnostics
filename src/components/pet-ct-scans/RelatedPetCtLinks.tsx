import Link from 'next/link';
import { ArrowRight, Atom, BookOpen, Compass, MapPin } from 'lucide-react';
import {
  PET_CT_COMPARISON_GUIDE,
  PET_CT_CORE_PILLAR_LINKS,
  PET_CT_CROSS_ECOSYSTEM_HUBS,
  PET_CT_MACRO_HUBS,
  PET_CT_SILO_BASE_PATH,
  PRIMARY_PET_CT_SLUG,
  type PetCtSiblingLocation,
} from '@/config/pet-ct-scans';
import { isSiloLocationEnabled } from '@/lib/pseo/urls';

interface RelatedPetCtLinksProps {
  currentSlug: string;
  nearestSiblings?: PetCtSiblingLocation[];
  showRegionDirectory?: boolean;
}

export default function RelatedPetCtLinks({
  currentSlug,
  nearestSiblings,
  showRegionDirectory = true,
}: RelatedPetCtLinksProps) {
  const activeRegionSlug = isSiloLocationEnabled('pet-ct-scans', currentSlug)
    ? currentSlug
    : PRIMARY_PET_CT_SLUG;

  return (
    <section
      aria-label="Related PET-CT & Nuclear Medicine Services, Guides & Regional Hubs"
      className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Comparison Guide Spotlight */}
      <div className="overflow-hidden rounded-[2rem] border border-purple-200/60 bg-gradient-to-r from-[#1e1240] via-[#3b1e6d] to-[#5b21b6] p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>14-Dimension Clinical Comparison Guide</span>
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {PET_CT_COMPARISON_GUIDE.keyword}
            </h2>
            <p className="text-sm leading-relaxed text-purple-100">
              {PET_CT_COMPARISON_GUIDE.quickAnswer}
            </p>
          </div>
          <Link
            href={`/guides/${PET_CT_COMPARISON_GUIDE.slug}`}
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
              Nearest PET-CT &amp; Nuclear Medicine Locations Nearby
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

      {/* All 28 Canonical PET-CT & Nuclear Medicine Clinical Pillars */}
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Atom className="h-5 w-5 text-purple-700" />
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Explore All 28 PET-CT &amp; Nuclear Medicine Pillars
            </h2>
          </div>
          <Link
            href={PET_CT_SILO_BASE_PATH}
            prefetch={false}
            className="text-xs font-bold text-purple-700 hover:underline"
          >
            PET-CT &amp; Nuclear Hub →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PET_CT_CORE_PILLAR_LINKS.map((pillar) => {
            const isActive = pillar.slug === currentSlug;
            return (
              <Link
                key={pillar.slug}
                href={pillar.href}
                prefetch={false}
                className={`group flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isActive
                    ? 'border-purple-700 bg-slate-950 text-white shadow-md'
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
                      {pillar.defaultCategoryFilter === 'Nuclear Medicine & SPECT Gamma'
                        ? 'SPECT / Gamma'
                        : pillar.defaultCategoryFilter.replace(' PET-CT', '')}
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
              PET-CT &amp; Nuclear Medicine — 9 Regional Macro-Hubs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {PET_CT_MACRO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`${PET_CT_SILO_BASE_PATH}/${activeRegionSlug}/${hub.slug}`}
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
        {PET_CT_CROSS_ECOSYSTEM_HUBS.map((hub) => (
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
