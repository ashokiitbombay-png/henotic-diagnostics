import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { LiverMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the nested L4 route level:
 *   /services/liver-health/liver-fibrosis-assessment/[service]/[region]
 * And 349 canonical Maharashtra localities/sectors/landmarks at L5:
 *   /services/liver-health/liver-fibrosis-assessment/[service]/[region]/[location]
 *
 * Strictly zero Pune Sion–Panvel corridor leakage.
 */
export const LIVER_MACRO_HUBS: LiverMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Painless FibroScan® VCTE (kPa), CAP™ fatty liver quantification, MASLD/MASH risk staging, and 100 Hz Spleen Stiffness (SSM) network serving South Mumbai, Central, Western, and Eastern Suburbs.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Liver & FibroScan® Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Direct FibroScan® access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) connecting verified hepatology-ready imaging partners.',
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
      'FibroScan® VCTE + CAP™, cirrhosis cACLD screening, 100 Hz spleen elastography, and viral hepatitis monitoring serving Colaba, Fort, Worli, Lower Parel, Parel, Dadar, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai FibroScan® Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Convenient South Mumbai elastography access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with early 7:30 AM diabetic fasting slots.',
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
      'Liver FibroScan®, fatty liver CAP™ quantification, Type 2 diabetes MASLD screening, and XL-probe high-BMI elastography across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs FibroScan® Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Rapid Central Suburbs connectivity via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway to verified FibroScan® suites and Kharghar flagship HQ.',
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
      'Non-invasive liver stiffness (kPa), fatty liver grading, MASLD/MASH protocols, and HBV/HCV fibrosis staging serving Bandra, BKC, Khar, Santacruz, Andheri, Goregaon, Malad, Kandivali, and Borivali.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs FibroScan® Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Seamless Western Suburbs access via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with morning fasting elastography slots.',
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
      'Painless VCTE + CAP™ fatty liver scans, alcohol-related liver screening, and serial fibrosis regression tracking across Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Ghatkopar East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs FibroScan® Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Direct Eastern Suburbs reach via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to verified partners and our Sector 15 Kharghar HQ.',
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
      'Flagship Henotic Diagnostics Liver & FibroScan® Centre at Sector 15, Kharghar — serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Flagship Suite · 10–15 Min Scan & ~2 hr MD PDF',
    corridorSummary:
      'Direct flagship access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with dedicated S, M, XL & 100 Hz Spleen SSM probes.',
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
      'FibroScan® VCTE, CAP™ steatosis grading, cirrhosis cACLD workups, and diabetes fatty liver screening across Thane West, Ghodbunder Road, Majiwada, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane FibroScan® Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar access via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor connecting verified elastography centers.',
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
      'Dedicated Pune & PCMC Liver & FibroScan® network covering Baner, Wakad, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Ravet, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, and Kothrud for VCTE, CAP™, MASLD & 100 Hz SSM.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC FibroScan® Network',
    dispatchHubLocality: 'Baner / Wakad / Shivajinagar, Pune',
    dispatchHubPincode: '411045',
    coldChainEta: '10–15 Min Painless Scan · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Dedicated Pune & PCMC diagnostic access via Mumbai–Pune Expressway, NH-48 bypass, Baner–Wakad link, Paud Road, and Nagar Road connecting verified Pune hepatology imaging partners.',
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
      'Quantitative FibroScan® liver stiffness, fatty liver CAP™ assessment, and viral hepatitis monitoring serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad via our flagship Kharghar hub and verified Raigad partners.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel FibroScan® Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'Priority Fasting Slots · Same-Day ~2 hr MD PDF',
    corridorSummary:
      'Direct Raigad connectivity via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) to our Sector 15 Kharghar flagship elastography suite.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const LIVER_SITEMAP_REGIONS: LiverMacroRegionHub[] = LIVER_MACRO_HUBS.filter(
  (r) => r.isSitemapShard,
);

export const LIVER_REGION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const MACRO_MAP = new Map<string, LiverMacroRegionHub>(
  LIVER_MACRO_HUBS.map((r) => [r.slug, r]),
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

export function isLiverLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in LIVER_REGION_ALIASES;
}

export function getLiverMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getLiverMacroRegion(slug: string): LiverMacroRegionHub | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function getLiverMacroRegionForLocality(loc: LocationItem): LiverMacroRegionHub {
  const macroSlug = getLiverMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || LIVER_MACRO_HUBS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in LIVER_REGION_ALIASES) continue;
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

export const ALL_LIVER_LOCALITY_SLUGS: string[] = CANONICAL_LOCALITIES.map((l) => l.slug);

export function getAllCanonicalLiverLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getLiverLocationDetails(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function getLiverLocalitiesForShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
