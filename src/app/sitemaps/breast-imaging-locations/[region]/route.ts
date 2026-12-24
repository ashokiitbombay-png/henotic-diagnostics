import { NextResponse } from 'next/server';
import {
  ALL_BREAST_SERVICES,
  BREAST_CARE_PACKAGES,
  BREAST_HERO_SERP_IMAGE,
  BREAST_SILO_BASE_PATH,
  BREAST_SITEMAP_REGIONS,
  PRIMARY_BREAST_SLUG,
  STATIC_BREAST_TRUST_CONTENT,
  getBreastLocalitiesForShard,
  getBreastPageBySlug,
  localizeBreastPageData,
  toAbsoluteBreastImageUrl,
  type BreastPageData,
} from '@/config/breast-imaging';
import { evaluateBreastDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeBreastHubLogistics } from '@/lib/pseo/haversine-hub';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(BREAST_SITEMAP_REGIONS.map((r) => [r.slug, r]));

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ region: string }> },
) {
  const { region: rawRegion } = await context.params;
  const normalizedRegion = rawRegion.toLowerCase().replace(/\.xml$/i, '');
  const macroHub = VALID_SHARDS.get(normalizedRegion);

  if (!macroHub) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Unknown Breast Imaging sitemap region shard</error>',
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getBreastPageBySlug(PRIMARY_BREAST_SLUG);
  if (!basePage) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Missing Breast Imaging primary config</error>',
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const baseData: BreastPageData = {
    routeSlug: PRIMARY_BREAST_SLUG,
    page: basePage,
    packages: BREAST_CARE_PACKAGES,
    services: ALL_BREAST_SERVICES,
    trust: STATIC_BREAST_TRUST_CONTENT,
    source: { page: 'static', packages: 'static', trust: 'static' },
  };

  const heroAbs = toAbsoluteBreastImageUrl(BREAST_HERO_SERP_IMAGE);
  const localities = getBreastLocalitiesForShard(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeBreastHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeBreastPageData(baseData, {
      regionSlug: loc.region,
      regionName: loc.regionName,
      macroRegionSlug: logistics.macroRegionSlug,
      macroRegionName: logistics.macroRegionName,
      locationSlug: loc.slug,
      locationName: loc.name,
      pincode: loc.pincode,
      latitude: loc.latitude,
      longitude: loc.longitude,
      coldChainEta: logistics.coldChainEtaMinutes,
      nearestPartnerHub: logistics.nearestHubName,
      distanceToNearestHubKm: logistics.distanceToNearestHubKm,
      corridorSummary: logistics.corridorSummary,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    });

    const guard = evaluateBreastDoorwayGuard({
      breastSlug: PRIMARY_BREAST_SLUG,
      locationSlug: loc.slug,
      latitude: loc.latitude,
      longitude: loc.longitude,
      pincode: loc.pincode,
      distanceToNearestHubKm: logistics.distanceToNearestHubKm,
      coldChainEta: logistics.coldChainEtaMinutes,
      corridorSummary: logistics.corridorSummary,
      metaTitle: localized.page.metaTitle,
      metaDescription: localized.page.metaDescription,
      h1: localized.page.h1,
      quickAnswer: localized.page.quickAnswer,
      faqCount: localized.page.faqs.length,
      nearestSiblingCount: logistics.nearestSiblings.length,
      microNeighborhoodCount: logistics.microNeighborhoods.length,
      exactPincodePartnersCount: logistics.exactPincodePartnersCount,
    });

    if (!guard.isIndexable) continue;

    parts.push('<url>');
    parts.push(
      `<loc>${BASE_URL}${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${loc.slug}</loc>`,
    );
    parts.push(`<lastmod>${basePage.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push('<priority>0.80</priority>');
    parts.push(`<image:image><image:loc>${xmlEscape(heroAbs)}</image:loc></image:image>`);
    parts.push('</url>');
  }

  parts.push('</urlset>');

  return new NextResponse(parts.join('\n'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
