import { isSiloLocationEnabled } from '@/lib/pseo/urls';
import Link from 'next/link';
import { ArrowRight, BookOpen, Dna, MapPin } from 'lucide-react';
import {
  STATIC_WES_PAGES,
  WES_MACRO_REGIONS,
  type WesPageContent,
  type WesSiblingLink,
} from '@/config/wes-test';

interface RelatedWesLinksProps {
  currentSlug: string;
  relatedSlugs: string[];
  basePath?: string;
  showRegionDirectory?: boolean;
  nearestSiblings?: WesSiblingLink[];
}

const BY_SLUG = new Map(STATIC_WES_PAGES.map((p) => [p.slug, p]));

export default function RelatedWesLinks({
  currentSlug,
  relatedSlugs,
  basePath = '/services/genetic-testing',
  showRegionDirectory = false,
  nearestSiblings,
}: RelatedWesLinksProps) {
  const related = relatedSlugs
    .map((s) => BY_SLUG.get(s))
    .filter((p): p is WesPageContent => Boolean(p && p.slug !== currentSlug));

  return (
    <section
      aria-labelledby="wes-related-title"
      className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-purple-100 p-5 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 id="wes-related-title" className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2.5">
            <Dna className="w-6 h-6 text-purple-700" aria-hidden="true" />
            <span>Explore Genetic Testing &amp; Exome Sequencing Pillars</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Compare Singleton WES, Trio WES, Clinical Exome (CES), Prenatal WES, and WES + Mitochondrial DNA (mtDNA).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            prefetch={false}
            href="/services/genetic-testing"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-900"
          >
            Genetic Testing Hub
          </Link>
          <Link
            prefetch={false}
            href="/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-purple-900"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            WES vs CES vs WGS Guide
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {related.map((p) => (
          <li key={p.slug}>
            <Link
              href={`${basePath}/${p.slug}`}
              prefetch={false}
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:shadow-md hover:border-purple-300 transition"
            >
              <span className="text-sm font-black text-slate-900 group-hover:text-purple-800">{p.keyword}</span>
              <span className="mt-1 text-xs text-slate-600 line-clamp-2">{p.eyebrow}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                Explore {p.shortLabel}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {nearestSiblings && nearestSiblings.length > 0 && (
        <nav aria-label="Nearest Whole Exome Sequencing Localities" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>5 Nearest Neighbouring WES Pickup Localities</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {nearestSiblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={sib.href}
                  prefetch={false}
                  className="flex flex-col gap-0.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-emerald-50 hover:border-emerald-300 transition"
                >
                  <span className="text-xs font-black text-slate-900">{sib.name}</span>
                  <span className="text-[10px] font-semibold text-slate-600 font-mono">
                    PIN {sib.pincode} · {sib.distanceKm.toFixed(1)} km
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {showRegionDirectory && (
        <nav aria-label="Regional Whole Exome Sequencing Hubs" className="border-t border-slate-100 pt-5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-pink-600" aria-hidden="true" />
            <span>Whole Exome Sequencing Regional Macro-Hubs (9)</span>
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {WES_MACRO_REGIONS.map((reg) => (
              <li key={reg.slug}>
                <Link
                  href={`/services/genetic-testing/${isSiloLocationEnabled('genetic-testing', currentSlug) ? currentSlug : 'whole-exome-sequencing'}/${reg.slug}`}
                  prefetch={false}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-300 text-xs font-bold text-slate-800 hover:text-purple-900 transition"
                >
                  <span>{reg.shortName}</span>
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
