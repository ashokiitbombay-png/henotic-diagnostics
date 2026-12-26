import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, Dna, MapPin, Navigation } from 'lucide-react';
import {
  LIQUID_BIOPSY_MACRO_REGIONS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_PAGES,
  type LiquidBiopsyPageContent,
  type LiquidBiopsySiblingLink,
} from '@/config/liquid-biopsy';

interface RelatedLiquidBiopsyLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  nearestSiblings?: LiquidBiopsySiblingLink[];
}

const BY_SLUG = new Map(STATIC_LIQUID_BIOPSY_PAGES.map((p) => [p.slug, p]));

/**
 * Internal-linking topic cluster hub across the Liquid Biopsy NGS 4-level physical silo:
 * Category Hub, 5 Clinical Pillars, Comparison Guide, 9 Regional Macro-Hubs, and
 * 5 nearest sibling localities (on L4 locality pages).
 */
export default function RelatedLiquidBiopsyLinks({
  currentSlug,
  relatedSlugs,
  basePath = LIQUID_BIOPSY_SILO_BASE_PATH,
  showRegionDirectory = false,
  nearestSiblings,
}: RelatedLiquidBiopsyLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is LiquidBiopsyPageContent => Boolean(p && p.slug !== currentSlug));
  const otherPillars = STATIC_LIQUID_BIOPSY_PAGES.filter((p) => p.slug !== currentSlug);

  return (
    <section
      aria-labelledby="liquid-biopsy-related-title"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2
            id="liquid-biopsy-related-title"
            className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5"
          >
            <Dna className="w-6 h-6 text-purple-700" aria-hidden="true" />
            <span>Liquid Biopsy NGS Pillars &amp; Comparison Guide</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Explore Targeted 50+ vs 500+ Gene Pan-Cancer CGP, Ultra-Deep ctDNA MRD surveillance, cancer-type pathways, and 24/7 ambient pickup hubs.
          </p>
        </div>
        <Link
          href={LIQUID_BIOPSY_SILO_BASE_PATH}
          prefetch={false}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-extrabold text-purple-900 hover:bg-purple-100 transition"
        >
          <span>Liquid Biopsy Hub</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {related.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                href={`${basePath}/${p.slug}`}
                prefetch={false}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:shadow-md hover:border-purple-300 transition"
              >
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-purple-700 mb-1">
                    {p.priceLabel || 'From ₹45,000'}
                  </span>
                  <span className="block text-sm font-black text-slate-900 group-hover:text-purple-800">
                    {p.keyword}
                  </span>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                  Explore Pillar
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/80 via-purple-50/70 to-pink-50/70 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 border border-indigo-200">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-black text-slate-900">
              Liquid Biopsy vs Tissue Biopsy vs Single-Gene PCR
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Compare ctDNA NGS concordance, turnaround time, bTMB/MSI coverage, resistance tracking &amp; India tariffs across 14 clinical dimensions.
            </p>
          </div>
        </div>
        <Link
          href="/guides/liquid-biopsy-vs-tissue-biopsy-vs-pcr"
          prefetch={false}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-purple-800 transition"
        >
          Read Comparison Guide
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {otherPillars.length > 0 && (
        <nav aria-label="All Liquid Biopsy Clinical Pillars" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
            Core Liquid Biopsy Pillars ({STATIC_LIQUID_BIOPSY_PAGES.length})
          </h3>
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link
                href={LIQUID_BIOPSY_SILO_BASE_PATH}
                prefetch={false}
                className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-900 hover:border-purple-400 transition"
              >
                Liquid Biopsy Category Hub
              </Link>
            </li>
            {otherPillars.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`${basePath}/${p.slug}`}
                  prefetch={false}
                  className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-800 transition"
                >
                  {p.keyword}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {nearestSiblings && nearestSiblings.length > 0 && (
        <nav aria-label="Nearest Liquid Biopsy NGS Localities" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>5 Nearest Liquid Biopsy NGS Pickup Localities</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {nearestSiblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={sib.href}
                  prefetch={false}
                  className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 hover:bg-emerald-50 hover:border-emerald-300 transition"
                >
                  <span className="text-xs font-bold text-slate-900">{sib.name}</span>
                  <span className="text-[11px] text-slate-500 mt-0.5">
                    {sib.pincode ? `PIN ${sib.pincode} · ` : ''}
                    {sib.distanceKm.toFixed(1)} km away
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {showRegionDirectory && (
        <nav aria-label="Regional Liquid Biopsy NGS Macro-Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>Liquid Biopsy NGS — 9 Regional Macro-Hubs</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {LIQUID_BIOPSY_MACRO_REGIONS.map((region) => (
              <li key={region.slug}>
                <Link
                  href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${isSiloLocationEnabled('liquid-biopsy', currentSlug) ? currentSlug : PRIMARY_LIQUID_BIOPSY_SLUG}/${region.slug}`}
                  prefetch={false}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 text-xs font-bold text-slate-800 hover:text-purple-900 transition"
                >
                  <span>{region.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
