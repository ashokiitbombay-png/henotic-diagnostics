import { NextResponse } from 'next/server';
import {
  ALL_SONOGRAPHY_SERVICES,
  FEATURED_SONOGRAPHY_PACKAGES,
  PRIMARY_ULTRASOUND_SLUG,
  STATIC_ULTRASOUND_TRUST_CONTENT,
  ULTRASOUND_HERO_SERP_IMAGE,
  ULTRASOUND_SILO_BASE_PATH,
  ULTRASOUND_SITEMAP_REGIONS,
  getStaticUltrasoundPage,
  getUltrasoundLocalitiesForSitemapRegion,
  localizeUltrasoundPageData,
  type UltrasoundPageData,
} from '@/config/ultrasound-scan';
import { evaluateUltrasoundDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeUltrasoundHubLogistics } from '@/lib/pseo/haversine-hub';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(ULTRASOUND_SITEMAP_REGIONS.map((r) => [r.slug, r]));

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
      '<?xml version="1.0" encoding="UTF-8"?><error>Unknown Ultrasound sitemap region shard</error>',
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getStaticUltrasoundPage(PRIMARY_ULTRASOUND_SLUG);
  if (!basePage) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Missing Ultrasound primary config</error>',
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const baseData: UltrasoundPageData = {
    routeSlug: PRIMARY_ULTRASOUND_SLUG,
    page: basePage,
    packages: FEATURED_SONOGRAPHY_PACKAGES,
    services: ALL_SONOGRAPHY_SERVICES,
    trust: STATIC_ULTRASOUND_TRUST_CONTENT,
    source: { page: 'static', packages: 'static', trust: 'static' },
  };

  const localities = getUltrasoundLocalitiesForSitemapRegion(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeUltrasoundHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeUltrasoundPageData(baseData, {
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

    const guard = evaluateUltrasoundDoorwayGuard({
      ultrasoundSlug: PRIMARY_ULTRASOUND_SLUG,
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
      `<loc>${BASE_URL}${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${loc.slug}</loc>`,
    );
    parts.push(`<lastmod>${basePage.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push('<priority>0.80</priority>');
    parts.push(
      `<image:image><image:loc>${xmlEscape(ULTRASOUND_HERO_SERP_IMAGE)}</image:loc></image:image>`,
    );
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
