import { NextResponse } from 'next/server';
import {
  DEXA_HERO_SERP_IMAGE,
  DEXA_SILO_BASE_PATH,
  DEXA_SITEMAP_REGIONS,
  PRIMARY_DEXA_SLUG,
  STATIC_DEXA_PANELS,
  STATIC_DEXA_TRUST_CONTENT,
  buildDexaTokenResolver,
  getLocalitiesForDexaMacroRegion,
  getStaticDexaPage,
  localizeDexaPageData,
  orderDexaPanelsForPage,
  resolveDexaPageTokens,
  type DexaPageData,
} from '@/config/dexa-scan';
import { evaluateDexaDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeDexaHubLogistics } from '@/lib/pseo/haversine-hub';

/**
 * Sharded Regional XML Sitemap for Bone Health & DEXA 4th-level localities.
 * Serves all 8 canonical regional shards:
 *   /sitemaps/bone-health-locations/<region>.xml  (also accepts without .xml)
 *
 * Strictly emits ONLY doorway-guard-approved (`isIndexable === true`) canonical nodes
 * and excludes alias slugs (`pune-city`) and variant-location multiplication.
 */
export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(DEXA_SITEMAP_REGIONS.map((r) => [r.slug, r]));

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
      '<?xml version="1.0" encoding="UTF-8"?><error>Unknown DEXA sitemap region shard</error>',
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getStaticDexaPage(PRIMARY_DEXA_SLUG);
  if (!basePage) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Missing DEXA primary config</error>',
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const resolvedBase: DexaPageData = {
    routeSlug: PRIMARY_DEXA_SLUG,
    page: resolveDexaPageTokens(
      basePage,
      buildDexaTokenResolver(STATIC_DEXA_PANELS, basePage.featuredPanelCodes),
    ),
    panels: orderDexaPanelsForPage(STATIC_DEXA_PANELS, basePage.featuredPanelCodes),
    trust: STATIC_DEXA_TRUST_CONTENT,
    source: { page: 'static', panels: 'static', trust: 'static' },
  };

  const localities = getLocalitiesForDexaMacroRegion(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeDexaHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeDexaPageData(resolvedBase, {
      regionSlug: loc.region,
      regionName: loc.regionName,
      macroRegionSlug: logistics.macroRegionSlug,
      macroRegionName: logistics.macroRegionName,
      isMacroHub: false,
      locationSlug: loc.slug,
      locationName: loc.name,
      pincode: loc.pincode,
      latitude: loc.latitude,
      longitude: loc.longitude,
      coldChainEta: logistics.coldChainEtaMinutes,
      nearestPartnerHub: logistics.nearestHubName,
      nearestHubLocality: logistics.nearestHubLocality,
      nearestHubPincode: logistics.nearestHubPincode,
      distanceToNearestHubKm: logistics.distanceToNearestHubKm,
      distanceToFlagshipKm: logistics.distanceToFlagshipKm,
      corridorSummary: logistics.corridorSummary,
      canonicalPath: `${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${loc.slug}`,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
      siblingLocations: logistics.nearestSiblings,
    });

    const guard = evaluateDexaDoorwayGuard({
      dexaScanSlug: PRIMARY_DEXA_SLUG,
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

    const images = Array.from(new Set([localized.page.primaryImage.url, DEXA_HERO_SERP_IMAGE]));
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${loc.slug}</loc>`);
    parts.push(`<lastmod>${localized.page.lastReviewed}</lastmod>`);
    parts.push('<changefreq>monthly</changefreq>');
    parts.push(`<priority>${loc.region === 'navi-mumbai' ? '0.80' : '0.75'}</priority>`);
    for (const src of images) {
      parts.push(`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`);
    }
    parts.push('</url>');
  }

  parts.push('</urlset>');

  return new NextResponse(parts.join('\n'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
