import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Building2, ArrowRight } from 'lucide-react';
import BreadcrumbNav from '@/components/seo/BreadcrumbNav';
import SchemaGraph from '@/components/seo/SchemaGraph';
import VerifiedPartnerCard from '@/components/partners/VerifiedPartnerCard';
import {
  getLegacyRegionForMacro,
  getLocationRegionMap,
  getMacroHubSlugs,
  getRegionDisplayName,
} from '@/lib/pseo/locations-index';
import { listPartners } from '@/lib/pseo/partner-coverage';
import { getCategorySlugs } from '@/lib/pseo/engine';
import { getEffectiveStatus } from '@/lib/pseo/route-action-cache';
import { absoluteUrl, categoryPath, getCategoryLabel } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return getMacroHubSlugs().map((region) => ({ region }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string }>;
}): Promise<Metadata> {
  const { region } = await params;
  const legacyRegion = getLegacyRegionForMacro(region);
  if (!legacyRegion) return {};
  const label = getRegionDisplayName(legacyRegion);
  const url = absoluteUrl(`/locations/${region}`);
  return {
    title: `Diagnostic Centers & Locations in ${label} | Henotic`,
    description: `Browse verified Henotic Diagnostics partner centers, PIN codes, and 24/7 doorstep blood collection across ${label}.`,
    alternates: { canonical: url },
    openGraph: {
      title: `Diagnostic Locations in ${label} | Henotic Diagnostics`,
      description: `Verified NABL & AERB diagnostic centers and home sample collection across ${label}.`,
      url,
      type: 'website',
    },
  };
}

export default async function LocationRegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const legacyRegion = getLegacyRegionForMacro(region);
  if (!legacyRegion) notFound();

  const regionName = getRegionDisplayName(legacyRegion);
  const regionMap = getLocationRegionMap();
  const localities = [...regionMap.entries()]
    .filter(([, reg]) => reg === legacyRegion)
    .map(([slug]) => slug)
    .sort();

  const regionalPartners = listPartners().filter(
    (p) => p.isActive && (p.regionGroup === legacyRegion || p.regionSlugs.includes(legacyRegion) || p.regionSlugs.includes(region)),
  );

  const publishedCategories = getCategorySlugs()
    .filter((cat) => getEffectiveStatus(categoryPath(cat)) === 'published')
    .slice(0, 12);

  const pageUrl = absoluteUrl(`/locations/${region}`);

  return (
    <div className="min-h-screen bg-slate-50 mt-[80px] pb-20">
      <SchemaGraph
        nodes={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Locations', item: absoluteUrl('/locations') },
              { '@type': 'ListItem', position: 3, name: regionName, item: pageUrl },
            ],
          },
          {
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#webpage`,
            name: `Diagnostic Locations in ${regionName}`,
            url: pageUrl,
            description: `Verified partner centers and ${localities.length} covered localities in ${regionName}.`,
          },
        ]}
      />

      <section className="bg-gradient-to-br from-[#0c1e3e] via-[#1a2d54] to-[#254680] text-white py-14 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <BreadcrumbNav
            items={[
              { label: 'Home', href: '/' },
              { label: 'Locations', href: '/locations' },
              { label: regionName },
            ]}
            className="text-blue-200 mb-5"
          />
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3">
            Diagnostic Centers in {regionName}
          </h1>
          <p className="text-blue-100 text-base md:text-lg max-w-3xl leading-relaxed">
            Explore {localities.length} covered localities and {regionalPartners.length} verified Henotic Diagnostics partner centers across {regionName}.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
        {/* Localities Grid */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
            <MapPin size={22} className="text-blue-600" />
            Covered Localities ({localities.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {localities.map((locSlug) => (
              <Link
                prefetch={false}
                key={locSlug}
                href={`/locations/${region}/${locSlug}`}
                className="px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-800 hover:border-blue-400 hover:text-blue-700 hover:shadow-sm transition-all flex items-center justify-between gap-2"
              >
                <span className="truncate">{formatSlug(locSlug)}</span>
                <ArrowRight size={14} className="text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Verified Partners */}
        {regionalPartners.length > 0 && (
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
              <Building2 size={22} className="text-emerald-600" />
              Verified Partner Centers in {regionName} ({regionalPartners.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {regionalPartners.slice(0, 12).map((partner) => (
                <VerifiedPartnerCard key={partner.slug} partner={partner} />
              ))}
            </div>
          </section>
        )}

        {/* Top Published Service Categories */}
        <section>
          <h2 className="text-xl font-black text-slate-900 mb-4">Popular Diagnostic Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {publishedCategories.map((cat) => (
              <Link
                prefetch={false}
                key={cat}
                href={categoryPath(cat)}
                className="px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition-all"
              >
                {getCategoryLabel(cat)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
