import Link from 'next/link';
import { ArrowRight, Bone, MapPin } from 'lucide-react';
import { STATIC_DEXA_PAGES, type DexaPageContent } from '@/config/dexa-scan';
import { REGION_LOCATIONS, REGION_NAMES } from '@/config/locations';
import { TYPO_REDIRECT_SLUGS, getL2IndexingDirective } from '@/lib/seo/indexing-policy';

interface RelatedDexaLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  showRegionDirectory?: boolean;
}

const BY_SLUG = new Map(STATIC_DEXA_PAGES.map((p) => [p.slug, p]));

const CANONICAL_REGIONS = Object.keys(REGION_LOCATIONS).filter((r) => r !== 'mumbai-suburban');

/** Internal-linking topic cluster hub across all 47 DEXA & Bone Health authority guides. */
export default function RelatedDexaLinks({
  currentSlug,
  relatedSlugs,
  showRegionDirectory = false,
}: RelatedDexaLinksProps) {
  const related = relatedSlugs
    .filter((s) => !(s in TYPO_REDIRECT_SLUGS))
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is DexaPageContent => Boolean(p && p.slug !== currentSlug));
  const cluster = STATIC_DEXA_PAGES.filter(
    (p) => p.slug !== currentSlug && !(p.slug in TYPO_REDIRECT_SLUGS),
  );

  // Always link to canonical L1 topic guides rather than cross-canonicalized variant L2/L3 trees
  const buildHref = (slug: string) => `/services/${slug}`;

  return (
    <section
      aria-labelledby="dexa-related-title"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div>
        <h2
          id="dexa-related-title"
          className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5"
        >
          <Bone className="w-6 h-6 text-purple-700" aria-hidden="true" />
          <span>Related DEXA, BMD &amp; Osteoporosis Guides</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Explore pricing, body composition (VAT &amp; fat %), WHO T-Score diagnosis, and center availability across our Bone Health hub.
        </p>
      </div>

      {related.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                href={buildHref(p.slug)}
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

      <nav aria-label="All Bone Health and DEXA Pages" className="border-t border-slate-100 pt-5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
          All Bone Health &amp; DEXA Topics ({STATIC_DEXA_PAGES.length})
        </h3>
        <ul className="flex flex-wrap gap-2">
          {cluster.map((p) => (
            <li key={p.slug}>
              <Link
                href={buildHref(p.slug)}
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
        <nav aria-label="Regional DEXA Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>DEXA Bone Scan Hubs by Region</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {CANONICAL_REGIONS.filter((region) =>
              getL2IndexingDirective('dexa-bone-scan', region).includeInSitemap,
            ).map((region) => (
              <li key={region}>
                <Link
                  href={`/services/dexa-bone-scan/${region}`}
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
