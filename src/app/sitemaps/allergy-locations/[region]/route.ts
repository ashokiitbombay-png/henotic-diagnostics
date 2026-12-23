import { NextResponse } from 'next/server';
import {
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_SILO_BASE_PATH,
  ALLERGY_SITEMAP_REGIONS,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_PANELS,
  STATIC_ALLERGY_TRUST_CONTENT,
  buildAllergyTokenResolver,
  getLocalitiesForAllergyMacroRegion,
  getStaticAllergyPage,
  localizeAllergyPageData,
  orderAllergyPanelsForPage,
  resolveAllergyPageTokens,
  type AllergyPageData,
} from '@/config/allergy-test';
import { evaluateAllergyDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeAllergyHubLogistics } from '@/lib/pseo/haversine-hub';

/**
 * Sharded Regional XML Sitemap for Allergy Blood Test 4th-level localities.
 * Serves all 8 canonical regional shards:
 *   /sitemaps/allergy-locations/<region>.xml  (also accepts without .xml)
 *
 * Strictly emits ONLY doorway-guard-approved (`isIndexable === true`) canonical nodes
 * and excludes alias slugs (`pune-city`) and variant-location multiplication.
 */
export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(ALLERGY_SITEMAP_REGIONS.map((r) => [r.slug, r]));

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
      '<?xml version="1.0" encoding="UTF-8"?><error>Unknown Allergy sitemap region shard</error>',
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getStaticAllergyPage(PRIMARY_ALLERGY_SLUG);
  if (!basePage) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Missing Allergy primary config</error>',
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const resolvedBase: AllergyPageData = {
    routeSlug: PRIMARY_ALLERGY_SLUG,
    page: resolveAllergyPageTokens(
      basePage,
      buildAllergyTokenResolver(STATIC_ALLERGY_PANELS, basePage.featuredPanelCodes),
    ),
    panels: orderAllergyPanelsForPage(STATIC_ALLERGY_PANELS, basePage.featuredPanelCodes),
    trust: STATIC_ALLERGY_TRUST_CONTENT,
    source: { page: 'static', panels: 'static', trust: 'static' },
  };

  const localities = getLocalitiesForAllergyMacroRegion(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeAllergyHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeAllergyPageData(resolvedBase, {
      regionSlug: loc.region,
      regionName: loc.regionName,
      macroRegionSlug: logistics.macroRegionSlug,
      macroRegionName: logistics.macroRegionName,
      locationSlug: loc.slug,
      locationName: loc.name,
      cityName: loc.city,
      pincode: loc.pincode,
      latitude: loc.latitude,
      longitude: loc.longitude,
      homeCollectionTurnaround: `Free home serum pickup in ${logistics.coldChainEtaMinutes}`,
      coldChainEta: logistics.coldChainEtaMinutes,
      sampleProtocol: logistics.sampleProtocol,
      nearestPartnerHub: logistics.nearestHubName,
      nearestHubLocality: logistics.nearestHubLocality,
      nearestHubPincode: logistics.nearestHubPincode,
      distanceToNearestHubKm: logistics.distanceToNearestHubKm,
      distanceToFlagshipKm: logistics.distanceToFlagshipKm,
      corridorSummary: logistics.corridorSummary,
      microNeighborhoods: logistics.microNeighborhoods,
      nearestSiblings: logistics.nearestSiblings,
    });

    const guard = evaluateAllergyDoorwayGuard({
      allergyTestSlug: PRIMARY_ALLERGY_SLUG,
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

    const images = Array.from(new Set([localized.page.primaryImage.url, ALLERGY_HERO_SERP_IMAGE]));
    parts.push('<url>');
    parts.push(`<loc>${BASE_URL}${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${loc.slug}</loc>`);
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
