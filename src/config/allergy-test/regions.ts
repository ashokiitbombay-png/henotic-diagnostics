import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { AllergyMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/allergy-testing/allergy-blood-test/[locationSlug]
 *
 * Mirrors the WES 4-level silo architecture: includes the umbrella `mumbai` hub
 * plus the 8 sharded regional XML sitemap hubs.
 */
export const ALLERGY_MACRO_REGIONS: AllergyMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Complete Allergy Blood Test (Specific IgE) coverage across South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with free doorstep SST serum phlebotomy and 24–72 hr MD Pathologist PDF reports.',
    dispatchHubName: 'Henotic Diagnostics South & Central Mumbai Allergy Desk',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Mumbai sample dispatch via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to our Sector 15 Kharghar Immunology Lab.',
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
      'Specific IgE Allergy Blood Testing (Veg Food, Non-Veg Food, Drug & 200+ Comprehensive Panels) serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Partner Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Rapid South Mumbai serum sample transit via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with barcoded SST gel cold-chain handling.',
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
      'Allergy Blood Test home collection and Specific IgE panels across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai with no fasting or antihistamine pause.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Partner Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Fast Central Suburbs phlebotomy logistics via LBS Marg, Eastern Express Highway, and Sion–Panvel corridor with same-day accession into our Kharghar lab.',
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
      'Quantitative Specific IgE Allergy Testing covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar with gentle pediatric & adult home draws.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Partner Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Seamless Western Suburbs doorstep collection via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with barcoded serum stability carriers.',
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
      'Doorstep Allergy Blood Test collection across Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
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
      'Flagship Allergy Testing hub anchored at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Lab)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: '30–45 mins',
    corridorSummary:
      'Immediate flagship immunology lab access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with fastest 30–45 min doorstep pickup.',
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
      'Allergy Blood Testing across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Temperature-controlled courier & phlebotomy coverage via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western suburban corridors.',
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
      'Specific IgE Allergy Blood Testing (Veg Food, Non-Veg Food, Drug & 200+ Comprehensive Panels) across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Partner Network',
    dispatchHubLocality: 'Bavdhan / Kalyani Nagar / Wakad, Pune',
    dispatchHubPincode: '411021',
    coldChainEta: '60–90 mins',
    corridorSummary:
      'Dedicated Pune & PCMC SST gel serum sample collection via Mumbai–Bengaluru Highway (NH 48), Old Mumbai–Pune Highway, Nagar Road, and daily overnight cold-chain express transit to our accredited lab.',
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
      'Allergy Blood Test home phlebotomy across Alibag, Uran, JNPT Township, Pen, Karjat, Neral, Khopoli, Pali, Roha, Mangaon, and Murud with barcoded serum transport.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Express Gateway',
    dispatchHubLocality: 'Karjat / Panvel Gateway, Raigad',
    dispatchHubPincode: '410201',
    coldChainEta: '60–120 mins',
    corridorSummary:
      'District-wide Raigad sample pickup routed via NH 66 (Mumbai–Goa Highway), Uran–JNPT corridor, and Karjat–Panvel express link with temperature-logged carriers.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const ALLERGY_SITEMAP_REGIONS = ALLERGY_MACRO_REGIONS.filter((r) => r.isSitemapShard);

const MACRO_REGION_MAP = new Map<string, AllergyMacroRegionHub>(
  ALLERGY_MACRO_REGIONS.map((r) => [r.slug, r]),
);

/**
 * Location alias slugs that permanently 301-redirect to a canonical 4th-level hub
 * (e.g. `pune-city` -> `pune`).
 */
export const ALLERGY_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const CANONICAL_LOCALITIES_LIST: LocationItem[] = (() => {
  const seen = new Set<string>();
  const list: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in ALLERGY_LOCATION_ALIASES) continue;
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

export function getAllergyMacroRegion(slug: string): AllergyMacroRegionHub | undefined {
  return MACRO_REGION_MAP.get(slug.toLowerCase());
}

export function getMacroSlugForAllergyLegacyRegion(legacyRegionSlug: string): string {
  return LEGACY_TO_MACRO_SLUG.get(legacyRegionSlug.toLowerCase()) ?? 'navi-mumbai';
}

export function getCanonicalAllergyLocality(slug: string): LocationItem | undefined {
  return CANONICAL_LOCALITY_MAP.get(slug.toLowerCase());
}

export function getAllCanonicalAllergyLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES_LIST;
}

export function getAllAllergy350Localities(): LocationItem[] {
  return ALL_350_LOCALITIES_LIST;
}

export function getLocalitiesForAllergyMacroRegion(macroSlug: string): LocationItem[] {
  const hub = getAllergyMacroRegion(macroSlug);
  if (!hub) return [];
  const allowedSlugs = new Set<string>();
  for (const legacyKey of hub.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] || [];
    for (const s of slugs) {
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in ALLERGY_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return CANONICAL_LOCALITIES_LIST.filter((loc) => allowedSlugs.has(loc.slug));
}
