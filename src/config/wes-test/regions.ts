import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { WesMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/genetic-testing/whole-exome-sequencing/[macroRegionSlug]
 *
 * Includes the umbrella `mumbai` hub plus the 8 sharded regional XML sitemap hubs.
 */
export const WES_MACRO_REGIONS: WesMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Complete Whole Exome Sequencing (WES) coverage across South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with 24/7 cold-chain EDTA doorstep phlebotomy and priority Molecular Genetics lab dispatch.',
    dispatchHubName: 'Henotic Diagnostics South & Central Mumbai Genetics Desk',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Mumbai dispatch via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to our Sector 15 Kharghar Molecular Genetics Lab.',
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
      'Whole Exome Sequencing (Singleton, WES + mtDNA & CNV, Trio WES) serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Partner Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Rapid South Mumbai EDTA sample transit via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with 2–8°C temperature-logged chain of custody.',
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
      'Whole Exome Sequencing home EDTA phlebotomy and genetics support across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Partner Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Fast Central Suburbs logistics via LBS Marg, Eastern Express Highway, and Sion–Panvel corridor with same-day accession into our Kharghar genomics lab.',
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
      'Whole Exome Sequencing covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar with 24/7 pediatric & Trio family draws.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Partner Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Seamless Western Suburbs phlebotomy dispatch via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with 48-hour EDTA stability protection.',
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
      'Whole Exome Sequencing doorstep EDTA blood collection across Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Partner Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Eastern Suburbs sample routing via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar flagship lab.',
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
      'Flagship Whole Exome Sequencing hub anchored at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Lab)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: '30–45 mins',
    corridorSummary:
      'Immediate flagship molecular lab access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with fastest 30–45 min home EDTA pickup.',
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
      'Whole Exome Sequencing across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Cold-chain courier & phlebotomy coverage via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western suburban corridors.',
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
      'Whole Exome Sequencing (Singleton, WES + mtDNA & CNV, Trio WES) across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Partner Network',
    dispatchHubLocality: 'Bavdhan / Kalyani Nagar / Wakad, Pune',
    dispatchHubPincode: '411021',
    coldChainEta: '60–90 mins',
    corridorSummary:
      'Dedicated Pune & PCMC temperature-logged EDTA sample collection via Mumbai–Bengaluru Highway (NH 48), Old Mumbai–Pune Highway, Nagar Road, and daily overnight cold-chain air/express courier to our accredited molecular lab.',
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
      'Whole Exome Sequencing home EDTA phlebotomy & saliva-kit logistics across Alibag, Uran, JNPT Township, Pen, Karjat, Neral, Khopoli, Pali, Roha, Mangaon, and Murud.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Express Gateway',
    dispatchHubLocality: 'Karjat / Panvel Gateway, Raigad',
    dispatchHubPincode: '410201',
    coldChainEta: '60–120 mins',
    corridorSummary:
      'District-wide Raigad sample pickup routed via NH 66 (Mumbai–Goa Highway), Uran–JNPT corridor, and Karjat–Panvel express link with 48-hour EDTA stability packaging.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const WES_SITEMAP_REGIONS = WES_MACRO_REGIONS.filter((r) => r.isSitemapShard);

const MACRO_REGION_MAP = new Map<string, WesMacroRegionHub>(
  WES_MACRO_REGIONS.map((r) => [r.slug, r]),
);

/**
 * Location alias slugs that permanently 301-redirect to a canonical 4th-level hub
 * (e.g. `pune-city` -> `pune`).
 */
export const WES_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

/**
 * Canonical deduplicated locality catalog:
 * - Excludes Raigad duplicate slugs (`old-panvel`, `khandeshwar`, `karanjade`) that canonically live in `navi-mumbai`.
 * - Excludes `pune-city` alias (301-redirects to the `pune` macro-hub).
 */
const CANONICAL_LOCALITIES_LIST: LocationItem[] = (() => {
  const seen = new Set<string>();
  const list: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in WES_LOCATION_ALIASES) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    list.push(loc);
  }
  return list;
})();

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

export function getWesMacroRegion(slug: string): WesMacroRegionHub | undefined {
  return MACRO_REGION_MAP.get(slug.toLowerCase());
}

export function getMacroSlugForLegacyRegion(legacyRegionSlug: string): string {
  return LEGACY_TO_MACRO_SLUG.get(legacyRegionSlug.toLowerCase()) ?? 'navi-mumbai';
}

export function getCanonicalWesLocality(slug: string): LocationItem | undefined {
  return CANONICAL_LOCALITY_MAP.get(slug.toLowerCase());
}

export function getAllCanonicalWesLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES_LIST;
}

export function getAll350WesLocalities(): LocationItem[] {
  return ALL_350_LOCALITIES_LIST;
}

export function getLocalitiesForMacroRegion(macroSlug: string): LocationItem[] {
  const hub = getWesMacroRegion(macroSlug);
  if (!hub) return [];
  const allowedSlugs = new Set<string>();
  for (const legacyKey of hub.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] || [];
    for (const s of slugs) {
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in WES_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return CANONICAL_LOCALITIES_LIST.filter((loc) => allowedSlugs.has(loc.slug));
}
