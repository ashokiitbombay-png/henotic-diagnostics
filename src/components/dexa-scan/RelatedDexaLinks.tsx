import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, Bone, BookOpen, MapPin } from 'lucide-react';
import {
  DEXA_MACRO_REGIONS,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  STATIC_DEXA_GUIDES,
  STATIC_DEXA_PAGES,
  type DexaPageContent,
  type DexaSiblingLink,
} from '@/config/dexa-scan';

interface RelatedDexaLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  nearestSiblings?: DexaSiblingLink[];
}

const BY_SLUG = new Map(STATIC_DEXA_PAGES.map((p) => [p.slug, p]));

/**
 * Silo-internal linking hub for the 4-level Bone Health & DEXA physical silo:
 * Category Hub, 5 core non-cannibalizing pillars, Comparison Guide, 9 Regional Macro-Hubs,
 * and 5 nearest Haversine sibling localities (on hyperlocal nodes).
 */
export default function RelatedDexaLinks({
  currentSlug,
  relatedSlugs,
  basePath = DEXA_SILO_BASE_PATH,
  showRegionDirectory = false,
  nearestSiblings = [],
}: RelatedDexaLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is DexaPageContent => Boolean(p && p.slug !== currentSlug));
  const cluster = STATIC_DEXA_PAGES.filter((p) => p.slug !== currentSlug);
  const guide = STATIC_DEXA_GUIDES[0];

  const buildHref = (slug: string) => `${basePath}/${slug}`;

  return (
    <section
      aria-labelledby="dexa-related-title"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2
            id="dexa-related-title"
            className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5"
          >
            <Bone className="w-6 h-6 text-purple-700" aria-hidden="true" />
            <span>Bone Health &amp; DEXA Scan Silo</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Explore Lumbar Spine &amp; Hip 3-Site BMD, Osteoporosis Screening, Body Fat &amp; Visceral Fat (VAT), Single-Site BMD, and clinical guides.
          </p>
        </div>
        <Link
          prefetch={false}
          href={DEXA_SILO_BASE_PATH}
          className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-900 hover:bg-purple-900 text-white px-4 py-2 text-xs font-extrabold transition"
        >
          <Bone className="w-3.5 h-3.5" aria-hidden="true" />
          Bone Health Hub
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

      <nav aria-label="Core Bone Health and DEXA Pillars" className="border-t border-slate-100 pt-5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
          Core Bone Health &amp; DEXA Pillars ({STATIC_DEXA_PAGES.length})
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
        <nav aria-label="Nearest DEXA Bone Scan Localities" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>5 Nearest In-Center DEXA Bone Scan Localities (Haversine)</span>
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
        <nav aria-label="Regional DEXA Macro-Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>DEXA Bone Scan — 9 Regional Macro-Hubs</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {DEXA_MACRO_REGIONS.map((hub) => (
              <li key={hub.slug}>
                <Link
                  href={`${DEXA_SILO_BASE_PATH}/${isSiloLocationEnabled('bone-health', currentSlug) ? currentSlug : PRIMARY_DEXA_SLUG}/${hub.slug}`}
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
