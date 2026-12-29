import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, HeartPulse, MapPin } from 'lucide-react';
import {
  HEALTH_CHECKUP_MACRO_REGIONS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  STATIC_HEALTH_CHECKUP_GUIDES,
  STATIC_HEALTH_CHECKUP_PAGES,
} from '@/config/health-checkup';
import type { HealthCheckupHubLogistics } from '@/lib/pseo/haversine-hub';

interface RelatedCheckupLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  logistics?: HealthCheckupHubLogistics | null;
}

const BY_SLUG = new Map(STATIC_HEALTH_CHECKUP_PAGES.map((p) => [p.slug, p]));

/**
 * Internal-linking hub for the 9 canonical Health Checkup clinical pillars,
 * comparison guide, 9 regional macro-hubs, and 5 nearest sibling localities.
 */
export default function RelatedCheckupLinks({
  currentSlug,
  relatedSlugs,
  basePath = HEALTH_CHECKUP_SILO_BASE_PATH,
  showRegionDirectory = false,
  logistics,
}: RelatedCheckupLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.slug !== currentSlug);
  const cluster = STATIC_HEALTH_CHECKUP_PAGES.filter((p) => p.slug !== currentSlug);
  const guide = STATIC_HEALTH_CHECKUP_GUIDES[0];

  return (
    <section aria-labelledby="hc-related-title" className="bg-white/85 backdrop-blur-md rounded-3xl border border-white/60 p-5 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2 id="hc-related-title" className="text-2xl sm:text-3xl font-black text-gray-950 flex items-center gap-2">
          <HeartPulse className="w-6 h-6 text-pink-600" aria-hidden="true" />
          Related Health Checkups &amp; Screening
        </h2>
        <Link prefetch={false} href={basePath} className="text-xs font-black text-purple-700 hover:text-purple-900 underline underline-offset-2">
          View Health Checkups Hub →
        </Link>
      </div>

      {related.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                prefetch={false}
                href={`${basePath}/${p.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-purple-200 transition"
              >
                <span className="text-sm font-black text-gray-900 group-hover:text-purple-800">{p.keyword}</span>
                <span className="mt-1 text-xs text-gray-600 line-clamp-2">{p.eyebrow}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                  Compare {p.keyword.toLowerCase()} packages
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {guide && (
        <Link
          prefetch={false}
          href={`/guides/${guide.slug}`}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-purple-200 bg-purple-50/70 hover:bg-purple-50 p-4 transition"
        >
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block text-[11px] font-black uppercase tracking-wider text-purple-700">
                Clinical Comparison Guide
              </span>
              <span className="block text-sm font-black text-gray-950">{guide.h1}</span>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-black text-purple-800">
            Read 14-Row Matrix <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </Link>
      )}

      {logistics?.nearestSiblings && logistics.nearestSiblings.length > 0 && (
        <nav aria-label="Nearby health checkup localities" className="border-t border-gray-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            5 Nearest Localities to {logistics.location.name}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {logistics.nearestSiblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={sib.href}
                  prefetch={false}
                  className="flex flex-col rounded-xl border border-gray-200 bg-white px-3 py-2.5 hover:border-purple-300 hover:bg-purple-50/50 transition"
                >
                  <span className="text-xs font-black text-gray-900 truncate">{sib.name}</span>
                  <span className="text-[11px] text-gray-500">
                    PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {showRegionDirectory && (
        <nav aria-label="Health checkup regional macro-hubs" className="border-t border-gray-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            Full Body Checkup — 9 Regional Macro-Hubs
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {HEALTH_CHECKUP_MACRO_REGIONS.map((hub) => (
              <li key={hub.slug}>
                <Link
                  href={`${basePath}/${isSiloLocationEnabled('health-checkups', currentSlug) ? currentSlug : PRIMARY_HEALTH_CHECKUP_SLUG}/${hub.slug}`}
                  prefetch={false}
                  className="block rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-800 hover:border-purple-300 hover:text-purple-800 transition truncate"
                >
                  {hub.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <nav aria-label="All health checkup and screening pillars" className="border-t border-gray-100 pt-5">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3">
          Core Health Checkup Pillars ({STATIC_HEALTH_CHECKUP_PAGES.length})
        </h3>
        <ul className="flex flex-wrap gap-2">
          {cluster.map((p) => (
            <li key={p.slug}>
              <Link
                prefetch={false}
                href={`${basePath}/${p.slug}`}
                className="inline-block rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-purple-300 hover:text-purple-800 transition"
              >
                {p.keyword}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
