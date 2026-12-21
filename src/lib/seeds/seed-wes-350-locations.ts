import {
  STATIC_WES_PAGES,
  STATIC_WES_PANELS,
  STATIC_WES_TRUST_CONTENT,
  WES_MACRO_REGIONS,
  getAll350WesLocalities,
} from '@/config/wes-test';
import { MASTER_PARTNERS } from '@/config/certified-partners';
import { computeWesHubLogistics } from '@/lib/pseo/haversine-hub';
import { evaluateWesDoorwayGuard } from '@/lib/pseo/doorway-guard';
import { GENETIC_SILO_REDIRECTS } from '@/lib/pseo/canonical-redirects';

export interface WesSeedBundle {
  pillars: Array<Record<string, unknown>>;
  panels: Array<Record<string, unknown>>;
  regions: Array<Record<string, unknown>>;
  locations: Array<Record<string, unknown>>;
  diagnosticCenters: Array<Record<string, unknown>>;
  medicalReviewers: Array<Record<string, unknown>>;
  slugRedirects: Array<Record<string, unknown>>;
}

/**
 * Builds the complete, deterministic, idempotent seed dataset covering:
 *  - 5 core WES/CES clinical pillars
 *  - 3 WES packages (Singleton, WES+mtDNA&CNV, Trio)
 *  - 9 regional macro-hubs
 *  - 350 Maharashtra localities enriched with Haversine distances, cold-chain ETAs & doorway scores
 *  - 126 certified diagnostic centers
 *  - 2 medical reviewers (Dr. Prathibha Patil & Dr. Amulya Patil)
 *  - Canonical 301 slug redirects
 */
export function buildWesSeedBundle(): WesSeedBundle {
  const panels = STATIC_WES_PANELS.map((p, idx) => ({
    code: p.code,
    badgeNumber: p.badgeNumber,
    topPillLabel: p.topPillLabel,
    title: p.title,
    subtitle: p.subtitle,
    shortTag: p.shortTag,
    tags: p.tags.map((text) => ({ text })),
    testsCountNumber: p.testsCountNumber,
    testsCountUnit: p.testsCountUnit,
    totalTestsLabel: p.totalTestsLabel,
    totalTestsCount: p.totalTestsCount,
    tat: p.tat,
    sampleType: p.sampleType,
    indication: p.indication,
    ribbonText: p.ribbonText,
    colHeaders: p.colHeaders.map((text) => ({ text })),
    pricing: { mrp: p.mrp, sellingPrice: p.offerPrice, currency: 'INR' },
    discountLabel: p.discountBadge,
    imageUrl: p.imageUrl,
    imageAlt: p.imageAlt,
    imageWidth: p.imageWidth,
    imageHeight: p.imageHeight,
    popular: p.popular,
    parameters: p.parameters,
    sortOrder: (idx + 1) * 10,
    isActive: true,
  }));

  const pillars = STATIC_WES_PAGES.map((page) => ({
    slug: page.slug,
    keyword: page.keyword,
    shortLabel: page.shortLabel,
    secondaryKeywords: page.secondaryKeywords.map((text) => ({ text })),
    metaTitle: page.metaTitle,
    metaDescription: page.metaDescription,
    eyebrow: page.eyebrow,
    h1: page.h1,
    heroSubtitle: page.heroSubtitle,
    intro: page.intro,
    quickAnswer: page.quickAnswer,
    cutoutImage: page.cutoutImage,
    primaryImage: page.primaryImage,
    featuredPanelCodes: page.featuredPanelCodes.map((text) => ({ text })),
    whoShouldBook: page.whoShouldBook.map((text) => ({ text })),
    sections: page.sections,
    faqs: page.faqs,
    relatedSlugs: page.relatedSlugs.map((text) => ({ text })),
    lastReviewed: page.lastReviewed,
    isActive: true,
  }));

  const regions = WES_MACRO_REGIONS.map((r) => ({
    name: r.name,
    slug: r.slug,
    primaryLegacyRegion: r.primaryLegacyRegion,
    description: r.description,
    dispatchHubName: r.dispatchHubName,
    dispatchHubLocality: r.dispatchHubLocality,
    dispatchHubPincode: r.dispatchHubPincode,
    coldChainEta: r.coldChainEta,
    corridorSummary: r.corridorSummary,
    isComposite: r.isComposite,
    isSitemapShard: r.isSitemapShard,
    isActive: true,
  }));

  const locations = getAll350WesLocalities().map((loc) => {
    const logistics = computeWesHubLogistics(loc.slug);
    const guard = evaluateWesDoorwayGuard({
      geneticTestSlug: 'whole-exome-sequencing',
      locationSlug: loc.slug,
      latitude: loc.latitude,
      longitude: loc.longitude,
      pincode: loc.pincode,
      distanceToNearestHubKm: logistics?.distanceToNearestHubKm ?? null,
      coldChainEta: logistics?.coldChainEtaMinutes ?? loc.homeCollectionTurnaround,
      corridorSummary: logistics?.corridorSummary ?? '',
      metaTitle: `Whole Exome Sequencing in ${loc.name} | From ₹40,000`,
      metaDescription: `Book Whole Exome Sequencing in ${loc.name}, ${loc.regionName} (PIN ${loc.pincode}) from ₹40,000 with 24/7 cold-chain EDTA pickup and dual MD sign-off.`,
      h1: `Whole Exome Sequencing in ${loc.name}, ${loc.regionName}`,
      quickAnswer: `Whole Exome Sequencing in ${loc.name}, ${loc.regionName} (PIN ${loc.pincode}) starts at ₹40,000 for Singleton WES, ₹60,000 for WES + mtDNA & CNV, and ₹85,000 for Trio WES with 24/7 cold-chain EDTA blood collection and MD sign-off.`,
      faqCount: 9,
      nearestSiblingCount: logistics?.nearestSiblings.length ?? 0,
      microNeighborhoodCount: logistics?.microNeighborhoods.length ?? 0,
      exactPincodePartnersCount: logistics?.exactPincodePartnersCount ?? 0,
    });

    return {
      name: loc.name,
      slug: loc.slug,
      city: loc.city,
      region: loc.region,
      macroRegionSlug: logistics?.macroRegionSlug ?? loc.region,
      pincode: loc.pincode,
      latitude: loc.latitude,
      longitude: loc.longitude,
      nearestHubName: logistics?.nearestHubName ?? loc.nearestPartnerHub,
      distanceToNearestHubKm: logistics?.distanceToNearestHubKm ?? null,
      distanceToFlagshipKm: logistics?.distanceToFlagshipKm ?? null,
      coldChainEta: logistics?.coldChainEtaMinutes ?? loc.homeCollectionTurnaround,
      corridorSummary: logistics?.corridorSummary ?? '',
      serviceTier: loc.serviceTier,
      doorwayScore: guard.score,
      isIndexable: guard.isIndexable,
      hasHomeCollection: loc.hasHomeCollection,
      microNeighborhoods: (logistics?.microNeighborhoods ?? []).map((text) => ({ text })),
      isActive: true,
    };
  });

  const diagnosticCenters = MASTER_PARTNERS.map((p) => ({
    masterId: p.masterId,
    partnerName: p.partnerName,
    locality: p.locality,
    address: p.address,
    pincode: p.pincode,
    regionGroup: p.regionGroup,
    tier: p.partnerTier,
    latitude: p.latitude,
    longitude: p.longitude,
    isFlagship: Boolean(p.isFlagship),
    mapsUrl: p.mapsUrl,
    modalities: p.serviceCategories.map((text) => ({ text })),
    isActive: true,
  }));

  const medicalReviewers = STATIC_WES_TRUST_CONTENT.doctors.map((d) => ({
    doctorId: d.id,
    name: d.name,
    roleTitle: d.roleTitle,
    degrees: d.degrees,
    registration: d.registration,
    location: d.location,
    experienceBadge: d.experienceBadge,
    quote: d.quote,
    bio: d.bio,
    imageUrl: d.image,
    focus: d.focus.map((text) => ({ text })),
    isActive: true,
  }));

  const slugRedirects = GENETIC_SILO_REDIRECTS.map((r) => ({
    source: r.source,
    destination: r.destination,
    statusCode: r.statusCode,
    reason: 'Canonical 4-level WES physical silo alias consolidation',
    isActive: true,
  }));

  return {
    pillars,
    panels,
    regions,
    locations,
    diagnosticCenters,
    medicalReviewers,
    slugRedirects,
  };
}

function sqlEscape(val: unknown): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return Number.isFinite(val) ? String(val) : 'NULL';
  if (typeof val === 'boolean') return val ? 'TRUE' : 'FALSE';
  return `'${String(val).replace(/'/g, "''")}'`;
}

/**
 * Generates idempotent PostgreSQL DDL + `INSERT ... ON CONFLICT (slug) DO UPDATE` statements
 * for seeding all 9 macro-regions, 350 localities, and 5 WES pillars.
 */
export function generateWesPostgresSql(): string {
  const bundle = buildWesSeedBundle();
  const lines: string[] = [
    '-- Idempotent PostgreSQL Seed for Henotic Diagnostics Genetic Testing & WES pSEO Silo',
    'BEGIN;',
    '',
    'CREATE TABLE IF NOT EXISTS wes_regions (',
    '  slug TEXT PRIMARY KEY,',
    '  name TEXT NOT NULL,',
    '  dispatch_hub_name TEXT,',
    '  dispatch_hub_pincode TEXT,',
    '  cold_chain_eta TEXT,',
    '  corridor_summary TEXT,',
    '  is_composite BOOLEAN DEFAULT FALSE,',
    '  is_sitemap_shard BOOLEAN DEFAULT TRUE,',
    '  updated_at TIMESTAMPTZ DEFAULT NOW()',
    ');',
    '',
    'CREATE TABLE IF NOT EXISTS wes_locations (',
    '  slug TEXT PRIMARY KEY,',
    '  name TEXT NOT NULL,',
    '  city TEXT NOT NULL,',
    '  region TEXT NOT NULL,',
    '  macro_region_slug TEXT NOT NULL,',
    '  pincode VARCHAR(6) NOT NULL,',
    '  latitude DOUBLE PRECISION NOT NULL,',
    '  longitude DOUBLE PRECISION NOT NULL,',
    '  nearest_hub_name TEXT,',
    '  distance_to_nearest_hub_km DOUBLE PRECISION,',
    '  distance_to_flagship_km DOUBLE PRECISION,',
    '  cold_chain_eta TEXT,',
    '  doorway_score INTEGER NOT NULL,',
    '  is_indexable BOOLEAN NOT NULL,',
    '  updated_at TIMESTAMPTZ DEFAULT NOW()',
    ');',
    '',
  ];

  for (const r of bundle.regions) {
    lines.push(
      `INSERT INTO wes_regions (slug, name, dispatch_hub_name, dispatch_hub_pincode, cold_chain_eta, corridor_summary, is_composite, is_sitemap_shard) VALUES (${sqlEscape(r.slug)}, ${sqlEscape(r.name)}, ${sqlEscape(r.dispatchHubName)}, ${sqlEscape(r.dispatchHubPincode)}, ${sqlEscape(r.coldChainEta)}, ${sqlEscape(r.corridorSummary)}, ${sqlEscape(r.isComposite)}, ${sqlEscape(r.isSitemapShard)}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, dispatch_hub_name = EXCLUDED.dispatch_hub_name, cold_chain_eta = EXCLUDED.cold_chain_eta, corridor_summary = EXCLUDED.corridor_summary, updated_at = NOW();`,
    );
  }

  lines.push('');

  for (const loc of bundle.locations) {
    lines.push(
      `INSERT INTO wes_locations (slug, name, city, region, macro_region_slug, pincode, latitude, longitude, nearest_hub_name, distance_to_nearest_hub_km, distance_to_flagship_km, cold_chain_eta, doorway_score, is_indexable) VALUES (${sqlEscape(loc.slug)}, ${sqlEscape(loc.name)}, ${sqlEscape(loc.city)}, ${sqlEscape(loc.region)}, ${sqlEscape(loc.macroRegionSlug)}, ${sqlEscape(loc.pincode)}, ${sqlEscape(loc.latitude)}, ${sqlEscape(loc.longitude)}, ${sqlEscape(loc.nearestHubName)}, ${sqlEscape(loc.distanceToNearestHubKm)}, ${sqlEscape(loc.distanceToFlagshipKm)}, ${sqlEscape(loc.coldChainEta)}, ${sqlEscape(loc.doorwayScore)}, ${sqlEscape(loc.isIndexable)}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, pincode = EXCLUDED.pincode, nearest_hub_name = EXCLUDED.nearest_hub_name, distance_to_nearest_hub_km = EXCLUDED.distance_to_nearest_hub_km, cold_chain_eta = EXCLUDED.cold_chain_eta, doorway_score = EXCLUDED.doorway_score, is_indexable = EXCLUDED.is_indexable, updated_at = NOW();`,
    );
  }

  lines.push('', 'COMMIT;');
  return lines.join('\n');
}
