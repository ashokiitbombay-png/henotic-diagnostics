import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, MapPin, Navigation } from 'lucide-react';
import {
  DOPPLER_CORE_PILLAR_LINKS,
  DOPPLER_MACRO_REGIONS,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  STATIC_DOPPLER_GUIDES,
  type DopplerLocationContext,
} from '@/config/doppler-scan';

interface RelatedDopplerLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  locationContext?: DopplerLocationContext;
  showRegionDirectory?: boolean;
}

export default function RelatedDopplerLinks({
  currentSlug,
  relatedSlugs,
  locationContext,
  showRegionDirectory = false,
}: RelatedDopplerLinksProps) {
  const guide = STATIC_DOPPLER_GUIDES[0];
  const prioritized = DOPPLER_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && relatedSlugs.includes(p.slug),
  );
  const remaining = DOPPLER_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && !relatedSlugs.includes(p.slug),
  );
  const pillars = [...prioritized, ...remaining];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-14 space-y-8">
      {/* Sibling Pillars & Comparison Guide */}
      <div className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-blue-700">
              Doppler Studies 4-Level Silo
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950">
              Explore Related Vascular &amp; Obstetric Doppler Pillars
            </h2>
          </div>
          <Link
            prefetch={false}
            href={DOPPLER_SILO_BASE_PATH}
            className="text-xs font-extrabold text-blue-700 hover:text-rose-600 inline-flex items-center gap-1"
          >
            All 9 Pillars Hub <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {pillars.map((p) => (
            <Link
              prefetch={false}
              key={p.slug}
              href={p.href}
              className="rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50 hover:bg-blue-50/70 px-4 py-3 flex items-center justify-between gap-2 transition"
            >
              <span className="text-xs font-black text-slate-900">{p.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-700 shrink-0" />
            </Link>
          ))}
        </div>

        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-rose-950 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg transition"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-sky-300">
                <BookOpen className="w-3.5 h-3.5" /> 14-Dimension Comparison Guide
              </span>
              <h3 className="text-base sm:text-lg font-black">{guide.keyword}</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300 shrink-0">
              Read Guide <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        )}
      </div>

      {/* 5 Nearest Sibling Localities (L4 Locality Pages) */}
      {locationContext?.nearestSiblings && locationContext.nearestSiblings.length > 0 && (
        <div className="rounded-[2rem] bg-white/95 border border-sky-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-blue-700" />
            Nearest Color Doppler Centers Around {locationContext.locationName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {locationContext.nearestSiblings.map((sib) => (
              <Link
                key={sib.slug}
                href={sib.href}
                prefetch={false}
                className="rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50 hover:bg-white p-3.5 transition"
              >
                <span className="block text-sm font-black text-slate-900">{sib.name}</span>
                <span className="block text-[11px] font-mono text-blue-700 mt-0.5">
                  PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 9 Regional Macro-Hubs Directory */}
      {showRegionDirectory && (
        <div className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-rose-600" />
            Color Doppler — 9 Regional Maharashtra Macro-Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {DOPPLER_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${DOPPLER_SILO_BASE_PATH}/${isSiloLocationEnabled('doppler-studies', currentSlug) ? currentSlug : PRIMARY_DOPPLER_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-rose-400 bg-slate-50 hover:bg-rose-50/70 px-3 py-2.5 text-center transition"
              >
                <span className="block text-xs font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[10px] font-semibold text-blue-700 mt-0.5">
                  {hub.coldChainEta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
