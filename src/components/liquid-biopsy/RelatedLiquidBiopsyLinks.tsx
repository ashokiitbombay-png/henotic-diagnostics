import Link from 'next/link';
import { ArrowRight, Dna, MapPin } from 'lucide-react';
import { STATIC_LIQUID_BIOPSY_PAGES, type LiquidBiopsyPageContent } from '@/config/liquid-biopsy';
import { REGION_LOCATIONS, REGION_NAMES } from '@/config/locations';
import { getL2IndexingDirective } from '@/lib/seo/indexing-policy';

interface RelatedLiquidBiopsyLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  showRegionDirectory?: boolean;
}

const BY_SLUG = new Map(STATIC_LIQUID_BIOPSY_PAGES.map((p) => [p.slug, p]));
const CANONICAL_REGIONS = Object.keys(REGION_LOCATIONS).filter((r) => r !== 'mumbai-suburban');

/** Internal-linking topic cluster hub across all 16 Liquid Biopsy NGS & ctDNA authority guides. */
export default function RelatedLiquidBiopsyLinks({
  currentSlug,
  relatedSlugs,
  showRegionDirectory = false,
}: RelatedLiquidBiopsyLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is LiquidBiopsyPageContent => Boolean(p && p.slug !== currentSlug));
  const cluster = STATIC_LIQUID_BIOPSY_PAGES.filter((p) => p.slug !== currentSlug);

  return (
    <section
      aria-labelledby="liquid-biopsy-related-title"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div>
        <h2
          id="liquid-biopsy-related-title"
          className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5"
        >
          <Dna className="w-6 h-6 text-purple-700" aria-hidden="true" />
          <span>Related Liquid Biopsy NGS, Cost &amp; Molecular Oncology Guides</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Explore Targeted 50+ vs 500+ Pan-Cancer CGP pricing, Ultra-Deep MRD surveillance, Streck sample collection, and 24/7 home pickup hubs.
        </p>
      </div>

      {related.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/services/${p.slug}`}
                prefetch={false}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:shadow-md hover:border-purple-300 transition"
              >
                <span className="text-sm font-black text-slate-900 group-hover:text-purple-800">
                  {p.keyword}
                </span>
                <span className="mt-1 text-xs text-slate-600 line-clamp-2">{p.eyebrow}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                  Explore {p.keyword}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <nav aria-label="All Liquid Biopsy NGS Pages" className="border-t border-slate-100 pt-5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
          All Liquid Biopsy &amp; ctDNA Guides ({STATIC_LIQUID_BIOPSY_PAGES.length})
        </h3>
        <ul className="flex flex-wrap gap-2">
          {cluster.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/services/${p.slug}`}
                prefetch={false}
                className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-800 transition"
              >
                {p.keyword}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {showRegionDirectory && (
        <nav aria-label="Regional Liquid Biopsy NGS Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>Liquid Biopsy NGS &amp; 24/7 Ambient cfDNA Pickup by Region</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {CANONICAL_REGIONS.filter((region) =>
              getL2IndexingDirective('liquid-biopsy-ngs', region).includeInSitemap,
            ).map((region) => (
              <li key={region}>
                <Link
                  href={`/services/liquid-biopsy-ngs/${region}`}
                  prefetch={false}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 text-xs font-bold text-slate-800 hover:text-purple-900 transition"
                >
                  <span>{REGION_NAMES[region] || region}</span>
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
