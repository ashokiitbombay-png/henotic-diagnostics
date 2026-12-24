import { NextResponse } from 'next/server';
import {
  ALL_FERTILITY_SERVICES,
  FERTILITY_CARE_PACKAGES,
  FERTILITY_HERO_SERP_IMAGE,
  FERTILITY_REGIONAL_SITEMAP_SHARDS,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  STATIC_FERTILITY_TRUST_CONTENT,
  getFertilityLocalitiesForShard,
  getFertilityPageBySlug,
  localizeFertilityPageData,
  toAbsoluteFertilityImageUrl,
  type FertilityPageData,
} from '@/config/womens-fertility';
import { evaluateFertilityDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeFertilityHubLogistics } from '@/lib/pseo/haversine-hub';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(FERTILITY_REGIONAL_SITEMAP_SHARDS.map((r) => [r.slug, r]));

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
      "<?xml version=\"1.0\" encoding=\"UTF-8\"?><error>Unknown Women's Fertility sitemap region shard</error>",
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getFertilityPageBySlug(PRIMARY_FERTILITY_SLUG);
  if (!basePage) {
    return new NextResponse(
      "<?xml version=\"1.0\" encoding=\"UTF-8\"?><error>Missing Women's Fertility primary config</error>",
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const baseData: FertilityPageData = {
    routeSlug: PRIMARY_FERTILITY_SLUG,
    page: basePage,
    packages: FERTILITY_CARE_PACKAGES,
    services: ALL_FERTILITY_SERVICES,
    trust: STATIC_FERTILITY_TRUST_CONTENT,
    source: { page: 'static', packages: 'static', trust: 'static' },
  };

  const heroAbs = toAbsoluteFertilityImageUrl(FERTILITY_HERO_SERP_IMAGE);
  const localities = getFertilityLocalitiesForShard(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeFertilityHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeFertilityPageData(baseData, {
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

    const guard = evaluateFertilityDoorwayGuard({
      fertilitySlug: PRIMARY_FERTILITY_SLUG,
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
      `<loc>${BASE_URL}${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${loc.slug}</loc>`,
    );
    parts.push(`<lastmod>${basePage.lastReviewed}</lastmod>`);
    parts.push('<changefreq>weekly</changefreq>');
    parts.push(`<priority>${loc.region === 'navi-mumbai' ? '0.85' : '0.75'}</priority>`);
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
