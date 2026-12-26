import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { HealthCheckupMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/health-checkups/full-body-checkup/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`), Allergy (`/services/allergy-testing`),
 * NIPT (`/services/prenatal-testing`), Bone Health (`/services/bone-health`), and
 * Liquid Biopsy (`/services/liquid-biopsy`) 4-level physical silo architecture:
 * composite `mumbai` hub plus 8 sharded regional XML sitemap hubs covering
 * 349 canonical Maharashtra localities.
 *
 * Protocol: 24/7 fasting home blood & urine sample collection (8–12 hr fasting;
 * reports digitally within 8–12 hrs with MD pathologist verification). Imaging
 * components (ECG, 2D Echo, Chest X-Ray, USG Abdomen) are performed in-center.
 */
export const HEALTH_CHECKUP_MACRO_REGIONS: HealthCheckupMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Complete Full Body & Preventive Health Checkup packages across South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with free 24/7 fasting home blood & urine collection and MD pathologist-verified reports in 8–12 hours.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Preventive Dispatch Hub',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Mumbai phlebotomy dispatch and barcoded cold-chain sample routing via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to our NABL-aligned automated laboratory.',
    isComposite: true,
    isSitemapShard: false,
  },
  {
    slug: 'south-mumbai',
    name: 'South Mumbai',
    shortName: 'South Mumbai',
    legacyRegionKeys: ['south-mumbai'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'NABL-aligned Full Body Checkup (85–110 tests), Master Health Checkup, Women/Men Advanced & Senior Saver packages serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Phlebotomy Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Priority early-morning fasting phlebotomy across South Mumbai via Dr. Annie Besant Road, Marine Drive, Eastern Freeway, and Atal Setu (MTHL) with 8–12 hour digital MD pathologist reporting.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'central-suburbs-mumbai',
    name: 'Central Suburbs Mumbai',
    shortName: 'Central Suburbs',
    legacyRegionKeys: ['central-suburbs'],
    primaryLegacyRegion: 'central-suburbs',
    description:
      '24/7 doorstep fasting blood & urine sample collection for Full Body Checkups covering Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai with transparent ₹1,650–₹9,999 tariffs.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Phlebotomy Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Fast Central Suburbs fasting home blood pickup via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with same-day automated analyser accessioning.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'western-suburbs-mumbai',
    name: 'Western Suburbs Mumbai',
    shortName: 'Western Suburbs',
    legacyRegionKeys: ['western-suburbs'],
    primaryLegacyRegion: 'western-suburbs',
    description:
      'Comprehensive Full Body Checkups, Cardiac Risk, Diabetes & Women/Men packages across Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Phlebotomy Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Early-morning fasting home sample collection along Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with barcoded cold-chain courier to our accredited pathology lab.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'eastern-suburbs-mumbai',
    name: 'Eastern Suburbs Mumbai',
    shortName: 'Eastern Suburbs',
    legacyRegionKeys: ['eastern-suburbs'],
    primaryLegacyRegion: 'eastern-suburbs',
    description:
      'Free 24/7 home fasting blood collection for 17 preventive health packages serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Phlebotomy Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Eastern Suburbs sample routing via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway straight to our Sector 15 Kharghar flagship automated lab.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'navi-mumbai',
    name: 'Navi Mumbai',
    shortName: 'Navi Mumbai',
    legacyRegionKeys: ['navi-mumbai'],
    primaryLegacyRegion: 'navi-mumbai',
    description:
      'Flagship automated pathology & radiology hub at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe 24/7.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Lab & Imaging)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: '30–45 mins',
    corridorSummary:
      'Fastest direct-to-analyser sample transit via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail, plus in-center ECG, 2D Echo, Chest X-Ray & USG Abdomen.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'thane',
    name: 'Thane',
    shortName: 'Thane',
    legacyRegionKeys: ['thane'],
    primaryLegacyRegion: 'thane',
    description:
      '24/7 fasting Full Body Checkup home collection across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Phlebotomy Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Barcoded fasting blood & urine home draws via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western rail corridors with 8–12 hour digital reports.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'pune',
    name: 'Pune',
    shortName: 'Pune',
    legacyRegionKeys: ['pune'],
    primaryLegacyRegion: 'pune',
    description:
      'NABL-aligned Full Body Checkup (85–110 parameters), Master Checkup, Women/Men Advanced, Diabetes, Cardiac & Senior Citizen packages across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Phlebotomy Dispatch Hub',
    dispatchHubLocality: 'Bavdhan / Kalyani Nagar / Wakad, Pune',
    dispatchHubPincode: '411021',
    coldChainEta: '60–90 mins',
    corridorSummary:
      'Dedicated Pune & PCMC early-morning fasting home blood & urine collection routed via Mumbai–Bengaluru Highway (NH 48), Paud Road, Baner–Wakad corridor, Old Mumbai–Pune Highway, and Nagar Road to verified Pune partner pathology laboratories.',
    isComposite: false,
    isSitemapShard: true,
  },
  {
    slug: 'raigad',
    name: 'Raigad',
    shortName: 'Raigad',
    legacyRegionKeys: ['raigad'],
    primaryLegacyRegion: 'raigad',
    description:
      'Doorstep fasting home blood collection for Full Body Checkup & Senior Citizen packages serving Alibag, Uran, JNPT Township, Pen, Karjat, Neral, Khopoli, Pali, Roha, Mangaon, and Murud via our Panvel & Kharghar gateway.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Gateway',
    dispatchHubLocality: 'Panvel / Sector 15 Kharghar Gateway',
    dispatchHubPincode: '410206',
    coldChainEta: '60–120 mins',
    corridorSummary:
      'District-wide Raigad fasting phlebotomy dispatch routed via NH 66 (Mumbai–Goa Highway), Uran–JNPT corridor, and Karjat–Panvel express link with temperature-monitored sample transport.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const HEALTH_CHECKUP_SITEMAP_REGIONS = HEALTH_CHECKUP_MACRO_REGIONS.filter(
  (r) => r.isSitemapShard,
);

export const HEALTH_CHECKUP_SITEMAP_SHARDS = HEALTH_CHECKUP_SITEMAP_REGIONS.map((r) => r.slug);

const MACRO_REGION_MAP = new Map<string, HealthCheckupMacroRegionHub>(
  HEALTH_CHECKUP_MACRO_REGIONS.map((r) => [r.slug, r]),
);

/**
 * Location alias slugs that permanently 301-redirect to a canonical 4th-level hub
 * (e.g. `pune-city` -> `pune`, `mumbai-suburban` -> `thane`).
 */
export const HEALTH_CHECKUP_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const ALL_350_LOCALITIES_LIST: LocationItem[] = (() => {
  const seen = new Set<string>();
  const list: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    list.push(loc);
  }
  return list;
})();

const CANONICAL_LOCALITIES_LIST: LocationItem[] = (() => {
  const seen = new Set<string>();
  const list: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in HEALTH_CHECKUP_LOCATION_ALIASES) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    list.push(loc);
  }
  return list;
})();

const CANONICAL_LOCALITY_MAP = new Map<string, LocationItem>(
  CANONICAL_LOCALITIES_LIST.map((l) => [l.slug, l]),
);

const LEGACY_TO_MACRO_SLUG = new Map<string, string>([
  ['south-mumbai', 'south-mumbai'],
  ['central-suburbs', 'central-suburbs-mumbai'],
  ['western-suburbs', 'western-suburbs-mumbai'],
  ['eastern-suburbs', 'eastern-suburbs-mumbai'],
  ['navi-mumbai', 'navi-mumbai'],
  ['thane', 'thane'],
  ['pune', 'pune'],
  ['raigad', 'raigad'],
  ['mumbai-suburban', 'thane'],
]);

export function getHealthCheckupMacroRegion(slug: string): HealthCheckupMacroRegionHub | undefined {
  return MACRO_REGION_MAP.get(slug.toLowerCase());
}

export function getMacroSlugForHealthCheckupLegacyRegion(legacyRegionSlug: string): string {
  return LEGACY_TO_MACRO_SLUG.get(legacyRegionSlug.toLowerCase()) ?? 'navi-mumbai';
}

export function getHealthCheckupMacroRegionForLocality(
  locality: LocationItem,
): HealthCheckupMacroRegionHub {
  const macroSlug = getMacroSlugForHealthCheckupLegacyRegion(locality.region);
  return (
    getHealthCheckupMacroRegion(macroSlug) ??
    HEALTH_CHECKUP_MACRO_REGIONS.find((r) => r.slug === 'navi-mumbai')!
  );
}

export function getCanonicalHealthCheckupLocality(slug: string): LocationItem | undefined {
  return CANONICAL_LOCALITY_MAP.get(slug.toLowerCase());
}

export function getAllCanonicalHealthCheckupLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES_LIST;
}

export function getAllHealthCheckup350Localities(): LocationItem[] {
  return ALL_350_LOCALITIES_LIST;
}

export function getLocalitiesForHealthCheckupMacroRegion(macroSlug: string): LocationItem[] {
  const hub = getHealthCheckupMacroRegion(macroSlug);
  if (!hub) return [];
  const allowedSlugs = new Set<string>();
  for (const legacyKey of hub.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] || [];
    for (const s of slugs) {
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in HEALTH_CHECKUP_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return CANONICAL_LOCALITIES_LIST.filter((loc) => allowedSlugs.has(loc.slug));
}

export function getHealthCheckupLocalitiesForShard(shardSlug: string): LocationItem[] {
  return getLocalitiesForHealthCheckupMacroRegion(shardSlug);
}
