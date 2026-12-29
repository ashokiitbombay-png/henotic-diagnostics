import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, Baby, BookOpen, Dna, MapPin } from 'lucide-react';
import {
  NIPT_MACRO_REGIONS,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  STATIC_NIPT_GUIDES,
  STATIC_NIPT_PAGES,
  type NiptPageContent,
  type NiptSiblingLink,
} from '@/config/nipt-test';

interface RelatedNiptLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  nearestSiblings?: NiptSiblingLink[];
}

const BY_SLUG = new Map(STATIC_NIPT_PAGES.map((p) => [p.slug, p]));

/**
 * Silo-internal linking hub for the 4-level NIPT & Prenatal Genetic Screening silo:
 * Category Hub, 5 core non-cannibalizing pillars, Comparison Guide, 9 Regional Macro-Hubs,
 * and 5 nearest Haversine sibling localities (on hyperlocal nodes).
 */
export default function RelatedNiptLinks({
  currentSlug,
  relatedSlugs,
  basePath = NIPT_SILO_BASE_PATH,
  showRegionDirectory = false,
  nearestSiblings = [],
}: RelatedNiptLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is NiptPageContent => Boolean(p && p.slug !== currentSlug));
  const cluster = STATIC_NIPT_PAGES.filter((p) => p.slug !== currentSlug);
  const guide = STATIC_NIPT_GUIDES[0];

  const buildHref = (slug: string) => `${basePath}/${slug}`;

  return (
    <section
      aria-labelledby="nipt-related-title"
      className="bg-white/85 backdrop-blur-xl rounded-[2rem] border border-white/90 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 id="nipt-related-title" className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
            <Dna className="w-6 h-6 text-purple-700" aria-hidden="true" />
            <span>NIPT &amp; Prenatal Genetic Screening Silo</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Explore Basic Trisomy, Comprehensive Genome-Wide, Advanced Microdeletions, Twin/IVF screening, and clinical guides.
          </p>
        </div>
        <Link
          prefetch={false}
          href={NIPT_SILO_BASE_PATH}
          className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-900 hover:bg-purple-900 text-white px-4 py-2 text-xs font-extrabold transition"
        >
          <Baby className="w-3.5 h-3.5" aria-hidden="true" />
          Prenatal Testing Hub
        </Link>
      </div>

      {related.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                href={buildHref(p.slug)}
                prefetch={false}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:shadow-md hover:border-purple-300 transition"
              >
                <span className="text-sm font-black text-slate-900 group-hover:text-purple-800">{p.keyword}</span>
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

      {guide && (
        <Link
          href={`/guides/${guide.slug}`}
          prefetch={false}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 via-pink-50 to-emerald-50 p-4 hover:border-purple-400 transition"
        >
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                Clinical Comparison Guide
              </p>
              <p className="text-sm font-black text-slate-950">{guide.keyword}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-purple-800 shrink-0">
            Read 14-Row Matrix <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </Link>
      )}

      <nav aria-label="Core NIPT Clinical Pillars" className="border-t border-slate-100 pt-5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
          Core Prenatal Screening Pillars ({STATIC_NIPT_PAGES.length})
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

      {nearestSiblings.length > 0 && (
        <nav aria-label="Nearest NIPT Test Localities" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>5 Nearest NIPT cfDNA Pickup Localities (Haversine)</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {nearestSiblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={sib.href}
                  prefetch={false}
                  className="flex flex-col gap-0.5 px-3.5 py-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/40 hover:bg-emerald-50 hover:border-emerald-400 transition"
                >
                  <span className="text-xs font-black text-slate-900 truncate">{sib.name}</span>
                  <span className="text-[10px] font-semibold text-emerald-800 font-mono">
                    {sib.distanceKm.toFixed(1)} km · PIN {sib.pincode}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {showRegionDirectory && (
        <nav aria-label="Regional NIPT Macro-Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>NIPT Test — 9 Regional Macro-Hubs</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {NIPT_MACRO_REGIONS.map((hub) => (
              <li key={hub.slug}>
                <Link
                  href={`${NIPT_SILO_BASE_PATH}/${isSiloLocationEnabled('prenatal-testing', currentSlug) ? currentSlug : PRIMARY_NIPT_SLUG}/${hub.slug}`}
                  prefetch={false}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 text-xs font-bold text-slate-800 hover:text-purple-900 transition"
                >
                  <span className="truncate">{hub.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
