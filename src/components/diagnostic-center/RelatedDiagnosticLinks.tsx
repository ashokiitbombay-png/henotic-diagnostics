import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, Layers, MapPin, Navigation } from 'lucide-react';
import {
  CROSS_ECOSYSTEM_SERVICES,
  DIAGNOSTIC_CORE_PILLAR_LINKS,
  DIAGNOSTIC_MACRO_REGIONS,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  STATIC_DIAGNOSTIC_GUIDES,
  type DiagnosticLocationContext,
} from '@/config/diagnostic-center';

interface RelatedDiagnosticLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  locationContext?: DiagnosticLocationContext;
  showRegionDirectory?: boolean;
}

export default function RelatedDiagnosticLinks({
  currentSlug,
  relatedSlugs,
  locationContext,
  showRegionDirectory = false,
}: RelatedDiagnosticLinksProps) {
  const guide = STATIC_DIAGNOSTIC_GUIDES[0];
  const prioritized = DIAGNOSTIC_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && relatedSlugs.includes(p.slug),
  );
  const remaining = DIAGNOSTIC_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && !relatedSlugs.includes(p.slug),
  );
  const pillars = [...prioritized, ...remaining];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-14 space-y-8">
      {/* Sibling Pillars & Comparison Guide */}
      <div className="rounded-[2rem] bg-white/95 border border-emerald-200/80 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
              Diagnostic Services 4-Level Silo
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950">
              Explore All Diagnostic, Radiology &amp; Pathology Pillars
            </h2>
          </div>
          <Link
            prefetch={false}
            href={DIAGNOSTIC_SILO_BASE_PATH}
            className="text-xs font-extrabold text-emerald-800 hover:text-amber-700 inline-flex items-center gap-1"
          >
            All 5 Pillars Hub <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {pillars.map((p) => (
            <Link
              prefetch={false}
              key={p.slug}
              href={p.href}
              className="rounded-xl border border-slate-200 hover:border-emerald-400 bg-slate-50 hover:bg-emerald-50/70 px-4 py-3 flex items-center justify-between gap-2 transition"
            >
              <span className="text-xs font-black text-slate-900">{p.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            </Link>
          ))}
        </div>

        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-950 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg transition"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
                <BookOpen className="w-3.5 h-3.5" /> 14-Dimension Comparison Guide
              </span>
              <h3 className="text-base sm:text-lg font-black">{guide.keyword}</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 shrink-0">
              Read Guide <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        )}
      </div>

      {/* 5 Cross-Ecosystem Specialty Hubs */}
      <div className="rounded-[2rem] bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-700" />
          Connected Specialty Diagnostic Hubs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CROSS_ECOSYSTEM_SERVICES.map((hub) => (
            <Link
              prefetch={false}
              key={hub.code}
              href={hub.href}
              className="rounded-xl border border-slate-200 hover:border-teal-400 bg-slate-50 hover:bg-teal-50/50 p-3.5 transition flex flex-col gap-1"
            >
              <span className="text-[10px] font-black uppercase text-emerald-700">
                {hub.code} · {hub.count}
              </span>
              <span className="text-xs font-black text-slate-950">{hub.name}</span>
              <span className="text-[11px] text-slate-600 line-clamp-2 flex-1">{hub.desc}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 5 Nearest Sibling Localities (L4 Locality Pages) */}
      {locationContext?.nearestSiblings && locationContext.nearestSiblings.length > 0 && (
        <div className="rounded-[2rem] bg-white/95 border border-teal-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-emerald-700" />
            Nearest Diagnostic Centers Around {locationContext.locationName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {locationContext.nearestSiblings.map((sib) => (
              <Link
                key={sib.slug}
                href={sib.href}
                prefetch={false}
                className="rounded-xl border border-slate-200 hover:border-emerald-400 bg-slate-50 hover:bg-white p-3.5 transition"
              >
                <span className="block text-sm font-black text-slate-900">{sib.name}</span>
                <span className="block text-[11px] font-mono text-emerald-700 mt-0.5">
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
            <MapPin className="w-5 h-5 text-amber-600" />
            Diagnostic Center — 9 Regional Maharashtra Macro-Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {DIAGNOSTIC_MACRO_REGIONS.map((hub) => (
              <Link
                prefetch={false}
                key={hub.slug}
                href={`${DIAGNOSTIC_SILO_BASE_PATH}/${isSiloLocationEnabled('diagnostic-services', currentSlug) ? currentSlug : PRIMARY_DIAGNOSTIC_SLUG}/${hub.slug}`}
                className="rounded-xl border border-slate-200 hover:border-amber-400 bg-slate-50 hover:bg-amber-50/70 px-3 py-2.5 text-center transition"
              >
                <span className="block text-xs font-black text-slate-900">{hub.shortName}</span>
                <span className="block text-[10px] font-semibold text-emerald-700 mt-0.5">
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
