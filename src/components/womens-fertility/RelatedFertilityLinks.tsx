import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, Layers, MapPin, Navigation } from 'lucide-react';
import {
  CROSS_ECOSYSTEM_HUBS,
  FERTILITY_CORE_PILLAR_LINKS,
  FERTILITY_MACRO_REGIONS,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  STATIC_FERTILITY_GUIDES,
  type FertilityLocationContext,
} from '@/config/womens-fertility';

interface RelatedFertilityLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  locationContext?: FertilityLocationContext;
  showRegionDirectory?: boolean;
}

export default function RelatedFertilityLinks({
  currentSlug,
  relatedSlugs,
  locationContext,
  showRegionDirectory = false,
}: RelatedFertilityLinksProps) {
  const guide = STATIC_FERTILITY_GUIDES[0];
  const prioritized = FERTILITY_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && relatedSlugs.includes(p.slug),
  );
  const remaining = FERTILITY_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && !relatedSlugs.includes(p.slug),
  );
  const pillars = [...prioritized, ...remaining];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-14 space-y-8">
      {/* Sibling Pillars & Comparison Guide */}
      <div className="rounded-[2rem] bg-white/95 border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#115e59]">
              Women&apos;s Health &amp; Fertility 4-Level Silo
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#13221c]">
              Explore All 6 Female-Led Fertility &amp; Tubal Pillars
            </h2>
          </div>
          <Link
            prefetch={false}
            href={FERTILITY_SILO_BASE_PATH}
            className="text-xs font-extrabold text-[#115e59] hover:text-[#c2410c] inline-flex items-center gap-1"
          >
            All 6 Pillars Hub <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {pillars.map((p) => (
            <Link
              prefetch={false}
              key={p.slug}
              href={p.href}
              className="rounded-xl border border-[#dde4da] hover:border-[#115e59] bg-[#faf9f5] hover:bg-[#f0fdfa] px-4 py-3 flex items-center justify-between gap-2 transition"
            >
              <span className="text-xs font-black text-[#13221c]">{p.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#115e59] shrink-0" />
            </Link>
          ))}
        </div>

        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="rounded-2xl bg-gradient-to-r from-[#0f241e] via-[#115e59] to-[#c2410c] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg transition"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#99f6e4]">
                <BookOpen className="w-3.5 h-3.5" /> 14-Dimension Fertility Comparison Guide
              </span>
              <h3 className="text-base sm:text-lg font-black">{guide.keyword}</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#fdba74] shrink-0">
              Read Guide <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        )}
      </div>

      {/* Connected Specialty Hubs */}
      <div className="rounded-[2rem] bg-white/95 border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-[#13221c] flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#115e59]" />
          Connected Diagnostic &amp; Women&apos;s Health Hubs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CROSS_ECOSYSTEM_HUBS.map((hub) => (
            <Link
              prefetch={false}
              key={hub.href}
              href={hub.href}
              className="rounded-xl border border-[#dde4da] hover:border-[#115e59] bg-[#faf9f5] hover:bg-[#f0fdfa] p-3.5 transition flex flex-col gap-1"
            >
              <span className="text-xs font-black text-[#115e59]">{hub.label}</span>
              <span className="text-[11px] text-[#4b5c54] leading-snug">{hub.desc}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Nearby Sibling Localities on L4 Locality Pages */}
      {locationContext?.nearestSiblings && locationContext.nearestSiblings.length > 0 && (
        <div className="rounded-[2rem] bg-white/95 border border-[#99f6e4] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-[#13221c] flex items-center gap-2">
            <Navigation className="w-5 h-5 text-[#115e59]" />
            Nearest Follicular Study &amp; Fertility Scan Localities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {locationContext.nearestSiblings.map((sib) => (
              <Link
                prefetch={false}
                key={sib.slug}
                href={sib.href}
                className="rounded-xl border border-[#dde4da] hover:border-[#115e59] bg-[#faf9f5] hover:bg-[#f0fdfa] px-3.5 py-3 transition flex flex-col gap-0.5"
              >
                <span className="text-xs font-black text-[#13221c]">{sib.name}</span>
                <span className="text-[10px] font-bold text-[#4b5c54]">
                  PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 9 Regional Macro-Hub Directory */}
      {showRegionDirectory && (
        <div className="rounded-[2rem] bg-white/95 border border-[#dde4da] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-[#13221c] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#c2410c]" />
            Follicular Study &amp; Fertility Scans Across 9 Maharashtra Macro-Hubs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FERTILITY_MACRO_REGIONS.map((r) => (
              <Link
                prefetch={false}
                key={r.slug}
                href={`${FERTILITY_SILO_BASE_PATH}/${isSiloLocationEnabled('womens-fertility', currentSlug) ? currentSlug : PRIMARY_FERTILITY_SLUG}/${r.slug}`}
                className="rounded-xl border border-[#dde4da] hover:border-[#115e59] bg-[#faf9f5] hover:bg-[#f0fdfa] p-4 transition flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-[#13221c]">Follicular Study in {r.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#115e59] shrink-0" />
                </div>
                <span className="text-[11px] font-bold text-[#115e59]">{r.coldChainEta}</span>
                <span className="text-[11px] text-[#4b5c54]">{r.dispatchHubLocality}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
