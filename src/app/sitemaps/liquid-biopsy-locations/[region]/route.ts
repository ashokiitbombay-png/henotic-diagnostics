import { NextResponse } from 'next/server';
import {
  LIQUID_BIOPSY_HERO_SERP_IMAGE,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  LIQUID_BIOPSY_SITEMAP_REGIONS,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_PANELS,
  STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
  buildLiquidBiopsyTokenResolver,
  getLiquidBiopsyPageBySlug,
  getLocalitiesForLiquidBiopsyMacroRegion,
  localizeLiquidBiopsyPageData,
  orderLiquidBiopsyPanelsForPage,
  resolveLiquidBiopsyPageTokens,
  type LiquidBiopsyPageData,
} from '@/config/liquid-biopsy';
import { evaluateLiquidBiopsyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeLiquidBiopsyHubLogistics } from '@/lib/pseo/haversine-hub';

/**
 * Sharded Regional XML Sitemap for Liquid Biopsy NGS 4th-level localities.
 * Serves all 8 canonical regional shards:
 *   /sitemaps/liquid-biopsy-locations/<region>.xml  (also accepts without .xml)
 *
 * Strictly emits ONLY doorway-guard-approved (`isIndexable === true`) canonical nodes
 * and excludes alias slugs (`pune-city`, `thane-west`) and variant-location multiplication.
 */
export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(LIQUID_BIOPSY_SITEMAP_REGIONS.map((r) => [r.slug, r]));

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
      '<?xml version="1.0" encoding="UTF-8"?><error>Unknown Liquid Biopsy sitemap region shard</error>',
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getLiquidBiopsyPageBySlug(PRIMARY_LIQUID_BIOPSY_SLUG);
  if (!basePage) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Missing Liquid Biopsy primary config</error>',
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const resolvedBase: LiquidBiopsyPageData = {
    routeSlug: PRIMARY_LIQUID_BIOPSY_SLUG,
    page: resolveLiquidBiopsyPageTokens(
      basePage,
      buildLiquidBiopsyTokenResolver(STATIC_LIQUID_BIOPSY_PANELS, basePage.featuredPanelCodes),
    ),
    panels: orderLiquidBiopsyPanelsForPage(
      STATIC_LIQUID_BIOPSY_PANELS,
      basePage.featuredPanelCodes,
    ),
    trust: STATIC_LIQUID_BIOPSY_TRUST_CONTENT,
    source: { page: 'static', panels: 'static', trust: 'static' },
  };

  const localities = getLocalitiesForLiquidBiopsyMacroRegion(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeLiquidBiopsyHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeLiquidBiopsyPageData(resolvedBase, {
      regionSlug: loc.region,
      regionName: loc.regionName,
      macroRegionSlug: logistics.macroRegionSlug,
      macroRegionName: logistics.macroRegionName,
      locationSlug: loc.slug,
      locationName: loc.name,
      pincode: loc.pincode,
      latitude: loc.latitude,
      longitude: loc.longitude,
      coldChainEtaMinutes: logistics.coldChainEtaMinutes,
      nearestHubName: logistics.nearestHubName,
      nearestHubDistanceKm: logistics.distanceToNearestHubKm,
      corridorSummary: logistics.corridorSummary,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    });

    const guard = evaluateLiquidBiopsyDoorwayGuard({
      liquidBiopsySlug: PRIMARY_LIQUID_BIOPSY_SLUG,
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

    const locUrl = `${BASE_URL}${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${loc.slug}`;
    parts.push('<url>');
    parts.push(`<loc>${locUrl}</loc>`);
    parts.push(`<lastmod>${basePage.lastReviewed}</lastmod>`);
    parts.push('<changefreq>monthly</changefreq>');
    parts.push(`<priority>${loc.region === 'navi-mumbai' ? '0.80' : '0.70'}</priority>`);
    parts.push(
      `<image:image><image:loc>${xmlEscape(LIQUID_BIOPSY_HERO_SERP_IMAGE)}</image:loc></image:image>`,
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
