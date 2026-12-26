import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { FertilityMacroRegion } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/womens-fertility/follicular-study/[locationSlug]
 *
 * Strictly in-center (`collectionMode: 'center'`) for TVS/TAS/HSG/SSG imaging:
 * private 100% female-led fertility suites, PCPNDT & AERB compliant.
 * Zero Pune Sion–Panvel leakage.
 */
export const FERTILITY_MACRO_REGIONS: FertilityMacroRegion[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Female-led Follicular Study, Ovulation Monitoring, Baseline Fertility Scan, Gynecology Ultrasound, HSG & radiation-free SSG suites serving South Mumbai, Central, Western, and Eastern Suburbs with rapid IVF/gynecologist WhatsApp relay.',
    dispatchHubName: "Henotic Diagnostics Mumbai Women's Fertility Network",
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'In-center female-led suite · 15–30 min PDF relay',
    corridorSummary:
      'Fast in-center access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified female-staffed fertility imaging suites.',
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
      'Private female-led Follicular Study, AFC Fertility Scan, Gynecology Ultrasound & gentle Day 7–10 HSG/SSG access across Colaba, Fort, Marine Lines, Girgaon, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: "Henotic Diagnostics South Mumbai Women's Fertility Hub",
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'In-center female-led suite · 15–30 min PDF relay',
    corridorSummary:
      'Direct South Mumbai in-center access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) connecting certified female-led TVS, HSG, and SSG suites.',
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
      'Serial Follicular Study, Ovulation Tracking, Fertility Assessment & Gynecology Ultrasound serving Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Fertility Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'In-center female-led suite · 15–30 min PDF relay',
    corridorSummary:
      'Convenient Central Suburbs in-center appointments via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway to verified female-led fertility suites.',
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
      'Private Follicular Study, Cycle Monitoring, PCOS Pelvic Ultrasound, HSG & SSG tubal patency access covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Fertility Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'In-center female-led suite · 15–30 min PDF relay',
    corridorSummary:
      'Seamless Western Suburbs connectivity via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link to private morning follicular tracking suites.',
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
      'In-center Follicular Study, Ovulation Confirmation, Fertility Scan & gentle SSG/HSG for Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Fertility Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'In-center female-led suite · 15–30 min PDF relay',
    corridorSummary:
      "Direct Eastern Suburbs reach via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our flagship Kharghar women's fertility sanctuary.",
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
      "Flagship Henotic Diagnostics Women's Health & Fertility Sanctuary at Millennium Empire Business Park, Sector 15, Kharghar — private 100% female-led Follicular Study, AFC + AMH, Gynecology Ultrasound, HSG & SSG serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.",
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Flagship in-center suite · Instant 15–30 min WhatsApp relay',
    corridorSummary:
      'Direct flagship sanctuary access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with prioritized 7:30 AM cycle monitoring slots.',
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
      'Private female-led Follicular Study, Ovulation Monitoring, Baseline Fertility Scan & HSG/SSG serving Thane West, Ghodbunder Road, Majiwada, Hiranandani Estate, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: "Henotic Diagnostics Thane Women's Fertility Partner Hub",
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'In-center female-led suite · 15–30 min PDF relay',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar suite access via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor connecting verified fertility imaging partners.',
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
      'Private female-led Follicular Study, AFC Fertility Scan, Gynecology Ultrasound, PCOS Screening & Day 7–10 HSG/SSG across Pune & PCMC — Wakad, Baner, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Bhosari, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, Kothrud, and Kondhwa.',
    dispatchHubName: "Henotic Diagnostics Pune & PCMC Women's Fertility Network",
    dispatchHubLocality: 'Wakad / Baner / Shivajinagar, Pune',
    dispatchHubPincode: '411057',
    coldChainEta: 'In-center female-led suite · Same-visit PDF relay',
    corridorSummary:
      'Dedicated Pune & PCMC in-center access via Mumbai–Pune Expressway, NH-48 bypass, Baner–Wakad link, and Nagar Road connecting verified female-led fertility partner centers.',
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
      "Private Follicular Study, Ovulation Tracking, Fertility Assessment & HSG/SSG serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad via our flagship Kharghar sanctuary and Raigad partner centers.",
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Express Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'In-center appointment · Instant PDF relay',
    corridorSummary:
      "Smooth Raigad access via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) connecting directly to our flagship Sector 15 Kharghar women's fertility wing.",
    isComposite: false,
    isSitemapShard: true,
  },
];

export const FERTILITY_REGIONAL_SITEMAP_SHARDS: FertilityMacroRegion[] =
  FERTILITY_MACRO_REGIONS.filter((r) => r.isSitemapShard);

/** 5 legacy macro-region aliases that 301-redirect in 1 hop to canonical Fertility macro-hubs. */
export const FERTILITY_REGION_ALIAS_MAP: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'south-central-mumbai': 'south-mumbai',
};

const MACRO_MAP = new Map<string, FertilityMacroRegion>(
  FERTILITY_MACRO_REGIONS.map((r) => [r.slug, r]),
);

const LEGACY_TO_MACRO_SLUG: Record<string, string> = {
  'south-mumbai': 'south-mumbai',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'navi-mumbai': 'navi-mumbai',
  thane: 'thane',
  pune: 'pune',
  raigad: 'raigad',
};

export function getFertilityMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getFertilityMacroRegion(slug: string): FertilityMacroRegion | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function isFertilityMacroRegionSlug(slug: string): boolean {
  return MACRO_MAP.has(slug.toLowerCase());
}

export function resolveFertilityLocationAlias(slug: string): string | undefined {
  return FERTILITY_REGION_ALIAS_MAP[slug.toLowerCase()];
}

export function getFertilityMacroRegionForLocality(loc: LocationItem): FertilityMacroRegion {
  const macroSlug = getFertilityMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || FERTILITY_MACRO_REGIONS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in FERTILITY_REGION_ALIAS_MAP) continue;
    if (MACRO_MAP.has(loc.slug)) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    out.push(loc);
  }
  return out;
})();

const LOCALITY_MAP = new Map<string, LocationItem>(
  CANONICAL_LOCALITIES.map((l) => [l.slug.toLowerCase(), l]),
);

/** Returns all 349 unique canonical Maharashtra localities (aliases & duplicate Raigad excluded). */
export function getAllCanonicalFertilityLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getCanonicalFertilityLocality(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function getFertilityLocalitiesForShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
