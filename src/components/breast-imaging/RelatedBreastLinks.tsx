import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, Layers, MapPin, Navigation } from 'lucide-react';
import {
  BREAST_CORE_PILLAR_LINKS,
  BREAST_MACRO_REGIONS,
  BREAST_SILO_BASE_PATH,
  CROSS_ECOSYSTEM_HUBS,
  PRIMARY_BREAST_SLUG,
  STATIC_BREAST_GUIDES,
  type BreastLocationContext,
} from '@/config/breast-imaging';

interface RelatedBreastLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  locationContext?: BreastLocationContext;
  showRegionDirectory?: boolean;
}

export default function RelatedBreastLinks({
  currentSlug,
  relatedSlugs,
  locationContext,
  showRegionDirectory = false,
}: RelatedBreastLinksProps) {
  const guide = STATIC_BREAST_GUIDES[0];
  const prioritized = BREAST_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && relatedSlugs.includes(p.slug),
  );
  const remaining = BREAST_CORE_PILLAR_LINKS.filter(
    (p) => p.slug !== currentSlug && !relatedSlugs.includes(p.slug),
  );
  const pillars = [...prioritized, ...remaining];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-14 space-y-8">
      {/* Sibling Pillars & Comparison Guide */}
      <div className="rounded-[2rem] bg-white/95 border border-[#fbcfe8] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#be185d]">
              Breast Imaging 4-Level Silo
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950">
              Explore All 5 Female-Led Mammography &amp; Breast Pillars
            </h2>
          </div>
          <Link
            prefetch={false}
            href={BREAST_SILO_BASE_PATH}
            className="text-xs font-extrabold text-[#be185d] hover:text-[#0f766e] inline-flex items-center gap-1"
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
              className="rounded-xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] hover:bg-[#fdf2f8] px-4 py-3 flex items-center justify-between gap-2 transition"
            >
              <span className="text-xs font-black text-slate-900">{p.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#be185d] shrink-0" />
            </Link>
          ))}
        </div>

        {guide && (
          <Link
            prefetch={false}
            href={`/guides/${guide.slug}`}
            className="rounded-2xl bg-gradient-to-r from-[#831843] via-[#be185d] to-[#0f766e] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg transition"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#fbcfe8]">
                <BookOpen className="w-3.5 h-3.5" /> 14-Dimension Women’s Imaging Guide
              </span>
              <h3 className="text-base sm:text-lg font-black">{guide.keyword}</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f5d0a9] shrink-0">
              Read Guide <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        )}
      </div>

      {/* Connected Specialty Hubs */}
      <div className="rounded-[2rem] bg-white/95 border border-[#ead9df] p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#0f766e]" />
          Connected Diagnostic &amp; Women’s Health Hubs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CROSS_ECOSYSTEM_HUBS.map((hub) => (
            <Link
              prefetch={false}
              key={hub.href}
              href={hub.href}
              className="rounded-xl border border-[#ead9df] hover:border-[#0f766e] bg-[#fdf9fa] hover:bg-teal-50/50 p-3.5 transition flex flex-col gap-1"
            >
              <span className="text-xs font-black text-[#831843]">{hub.label}</span>
              <span className="text-[11px] text-slate-600 leading-snug">{hub.desc}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Nearby Sibling Localities on L4 Locality Pages */}
      {locationContext?.nearestSiblings && locationContext.nearestSiblings.length > 0 && (
        <div className="rounded-[2rem] bg-white/95 border border-teal-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-[#0f766e]" />
            Nearest Digital Mammography &amp; 3D DBT Localities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {locationContext.nearestSiblings.map((sib) => (
              <Link
                prefetch={false}
                key={sib.slug}
                href={sib.href}
                className="rounded-xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] hover:bg-[#fdf2f8] px-3.5 py-3 transition flex flex-col gap-0.5"
              >
                <span className="text-xs font-black text-slate-900">{sib.name}</span>
                <span className="text-[10px] font-bold text-slate-500">
                  PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 9 Regional Macro-Hub Directory */}
      {showRegionDirectory && (
        <div className="rounded-[2rem] bg-white/95 border border-[#fbcfe8] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#be185d]" />
            Mammography &amp; 3D DBT Across 9 Maharashtra Macro-Hubs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BREAST_MACRO_REGIONS.map((r) => (
              <Link
                prefetch={false}
                key={r.slug}
                href={`${BREAST_SILO_BASE_PATH}/${isSiloLocationEnabled('breast-imaging', currentSlug) ? currentSlug : PRIMARY_BREAST_SLUG}/${r.slug}`}
                className="rounded-xl border border-[#ead9df] hover:border-[#be185d] bg-[#fdf9fa] hover:bg-[#fdf2f8] p-4 transition flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-slate-950">Mammography in {r.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#be185d] shrink-0" />
                </div>
                <span className="text-[11px] font-bold text-[#0f766e]">{r.coldChainEta}</span>
                <span className="text-[11px] text-slate-600">{r.dispatchHubLocality}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
