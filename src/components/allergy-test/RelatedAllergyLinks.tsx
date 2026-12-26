import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, FlaskConical, MapPin } from 'lucide-react';
import {
  ALLERGY_MACRO_REGIONS,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_GUIDES,
  STATIC_ALLERGY_PAGES,
  type AllergyPageContent,
  type AllergySiblingLink,
} from '@/config/allergy-test';

interface RelatedAllergyLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  nearestSiblings?: AllergySiblingLink[];
}

const BY_SLUG = new Map(STATIC_ALLERGY_PAGES.map((p) => [p.slug, p]));

/**
 * Internal-linking hub inside the 4-level Allergy Testing physical silo:
 * - Links all 5 Core Clinical Pillars (zero cannibalization)
 * - Links Category Hub & Comparison Guide
 * - Links 9 Regional Macro-Hubs (allergy-blood-test only)
 * - Links 5 Nearest Haversine Sibling Localities on hyperlocal pages
 */
export default function RelatedAllergyLinks({
  currentSlug,
  relatedSlugs,
  basePath = ALLERGY_SILO_BASE_PATH,
  showRegionDirectory = false,
  nearestSiblings,
}: RelatedAllergyLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is AllergyPageContent => Boolean(p && p.slug !== currentSlug));
  const cluster = STATIC_ALLERGY_PAGES.filter((p) => p.slug !== currentSlug);
  const guide = STATIC_ALLERGY_GUIDES[0];

  const buildHref = (slug: string) => `${basePath}/${slug}`;

  return (
    <section
      aria-labelledby="allergy-related-title"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div>
        <h2
          id="allergy-related-title"
          className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5"
        >
          <FlaskConical className="w-6 h-6 text-purple-700" aria-hidden="true" />
          <span>Related Allergy Testing, Specific IgE &amp; Panel Pillars</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Explore the Allergy Testing Category Hub, all 5 clinical pillars, and our Specific IgE vs Skin Prick vs Total IgE comparison guide.
        </p>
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

      <nav aria-label="Allergy Testing Silo Navigation" className="border-t border-slate-100 pt-5 space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
          Allergy Testing Category Hub, Pillars &amp; Comparison Guide
        </h3>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href={ALLERGY_SILO_BASE_PATH}
              prefetch={false}
              className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1.5 text-xs font-extrabold text-purple-900 hover:bg-purple-100 transition"
            >
              Allergy Testing Hub
            </Link>
          </li>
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
          {guide && (
            <li>
              <Link
                href={`/guides/${guide.slug}`}
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-3.5 py-1.5 text-xs font-extrabold text-fuchsia-900 hover:bg-fuchsia-100 transition"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{guide.keyword}</span>
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {nearestSiblings && nearestSiblings.length > 0 && (
        <nav aria-label="Nearest Allergy Testing Localities" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>5 Nearest Allergy Blood Test Localities</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {nearestSiblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={sib.href}
                  prefetch={false}
                  className="flex flex-col gap-0.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 px-3.5 py-2.5 transition"
                >
                  <span className="text-xs font-black text-slate-900 truncate">{sib.name}</span>
                  <span className="text-[11px] text-slate-600 font-mono">
                    {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {showRegionDirectory && (
        <nav aria-label="Regional Allergy Blood Test Macro-Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>Allergy Blood Test — 9 Regional Macro-Hubs</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {ALLERGY_MACRO_REGIONS.map((hub) => (
              <li key={hub.slug}>
                <Link
                  href={`${ALLERGY_SILO_BASE_PATH}/${isSiloLocationEnabled('allergy-testing', currentSlug) ? currentSlug : PRIMARY_ALLERGY_SLUG}/${hub.slug}`}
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
