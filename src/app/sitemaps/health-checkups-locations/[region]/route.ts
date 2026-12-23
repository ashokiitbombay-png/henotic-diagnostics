import { NextResponse } from 'next/server';
import {
  HEALTH_CHECKUP_HERO_SERP_IMAGE,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  HEALTH_CHECKUP_SITEMAP_REGIONS,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  STATIC_HEALTH_PACKAGES,
  STATIC_TRUST_CONTENT,
  buildTokenResolver,
  getHealthCheckupPageBySlug,
  getLocalitiesForHealthCheckupMacroRegion,
  localizeHealthCheckupPageData,
  orderPackagesForPage,
  resolvePageTokens,
  type HealthCheckupPageData,
} from '@/config/health-checkup';
import { evaluateHealthCheckupDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { computeHealthCheckupHubLogistics } from '@/lib/pseo/haversine-hub';

/**
 * Sharded Regional XML Sitemap for Health Checkups 4th-level localities.
 * Serves all 8 canonical regional shards:
 *   /sitemaps/health-checkups-locations/<region>.xml  (also accepts without .xml)
 *
 * Strictly emits ONLY doorway-guard-approved (`isIndexable === true`) canonical nodes
 * and excludes alias slugs and variant-location multiplication.
 */
export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const VALID_SHARDS = new Map(HEALTH_CHECKUP_SITEMAP_REGIONS.map((r) => [r.slug, r]));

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
      '<?xml version="1.0" encoding="UTF-8"?><error>Unknown Health Checkups sitemap region shard</error>',
      {
        status: 404,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const basePage = getHealthCheckupPageBySlug(PRIMARY_HEALTH_CHECKUP_SLUG);
  if (!basePage) {
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><error>Missing Health Checkups primary config</error>',
      {
        status: 500,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      },
    );
  }

  const resolvedBase: HealthCheckupPageData = {
    routeSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
    page: resolvePageTokens(
      basePage,
      buildTokenResolver(STATIC_HEALTH_PACKAGES, basePage.featuredPackageCodes),
    ),
    packages: orderPackagesForPage(STATIC_HEALTH_PACKAGES, basePage.featuredPackageCodes),
    trust: STATIC_TRUST_CONTENT,
    source: { page: 'static', packages: 'static', trust: 'static' },
  };

  const localities = getLocalitiesForHealthCheckupMacroRegion(macroHub.slug);
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const loc of localities) {
    const logistics = computeHealthCheckupHubLogistics(loc.slug);
    if (!logistics) continue;

    const localized = localizeHealthCheckupPageData(resolvedBase, {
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

    const guard = evaluateHealthCheckupDoorwayGuard({
      healthCheckupSlug: PRIMARY_HEALTH_CHECKUP_SLUG,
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

    const locUrl = `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${loc.slug}`;
    parts.push('<url>');
    parts.push(`<loc>${locUrl}</loc>`);
    parts.push(`<lastmod>${basePage.lastReviewed}</lastmod>`);
    parts.push('<changefreq>monthly</changefreq>');
    parts.push(`<priority>${loc.region === 'navi-mumbai' ? '0.80' : '0.70'}</priority>`);
    parts.push(
      `<image:image><image:loc>${xmlEscape(HEALTH_CHECKUP_HERO_SERP_IMAGE)}</image:loc></image:image>`,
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
