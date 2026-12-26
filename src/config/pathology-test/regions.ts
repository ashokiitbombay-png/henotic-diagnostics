import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { PathologyMacroRegion } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/pathology-lab-tests/blood-test/[locationSlug]
 *
 * Mirrors the WES, Ultrasound, Pregnancy, Doppler, and Diagnostic Services 4-level silo architecture.
 * Supports hybrid fulfillment: 24/7 cold-chain doorstep blood collection + walk-in NABL lab centers.
 */
export const PATHOLOGY_MACRO_REGIONS: PathologyMacroRegion[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'NABL/ISO 15189 automated pathology lab tests & 24/7 cold-chain home blood collection serving South Mumbai, Western, Central, and Eastern Suburbs — CBC, Lipid, Thyroid, LFT, KFT, HbA1c, Vitamins, Urine/Stool, Hormones & Fever Panels.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Pathology & Cold-Chain Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Home pickup: 30–60 min · Reports same day',
    corridorSummary:
      'Rapid barcode-tracked vacutainer dispatch across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) with 2–8°C cold-chain transport.',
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
      'Sterile 24/7 home blood pickup & walk-in NABL pathology labs across Colaba, Fort, Marine Lines, Girgaon, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion — same-day MD Pathologist reports.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Pathology Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Home pickup: 30–60 min · Reports same day',
    corridorSummary:
      'Direct South Mumbai cold-chain sample routing via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) to automated hematology, chemistry & CLIA analyzers.',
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
      '24/7 home blood collection & ISO 15189 lab tests serving Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai with STAT 2–4 hr fever panels.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Pathology Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'Home pickup: 30–60 min · Reports same day',
    corridorSummary:
      'Continuous Central Suburbs phlebotomy coverage via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with barcode LIMS chain of custody.',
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
      'Automated pathology & 24/7 doorstep blood tests covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Pathology Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Home pickup: 30–60 min · Reports same day',
    corridorSummary:
      'Fast Western Suburbs cold-chain dispatch via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link connecting certified partner collection centers.',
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
      'Doorstep morning fasting blood collection & walk-in pathology testing across Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Pathology Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Home pickup: 30–60 min · Reports same day',
    corridorSummary:
      'Rapid Eastern Suburbs sample transport via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar flagship laboratory.',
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
      'Flagship Henotic Diagnostics Automated Pathology Laboratory at Millennium Empire Business Park, Sector 15, Kharghar — 24/7 free doorstep blood pickup & walk-in lab across Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Home pickup: 20–45 min · Walk-in 24×7',
    corridorSummary:
      'Direct flagship laboratory access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with STAT 2–4 hr fever reporting.',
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
      'NABL/ISO 15189 blood tests & 24/7 home phlebotomy serving Thane West, Ghodbunder Road, Majiwada, Hiranandani Estate, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane Pathology Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Home pickup: 45–75 min · Reports same day',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar cold-chain dispatch via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor to verified partner laboratories.',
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
      '24/7 home blood collection & NABL-aligned pathology lab tests across Pune & PCMC — Wakad, Baner, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Bhosari, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, Kothrud, and Kondhwa.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Pathology Partner Network',
    dispatchHubLocality: 'Wakad / Baner / Shivajinagar, Pune',
    dispatchHubPincode: '411057',
    coldChainEta: 'Home pickup: 45–75 min · Reports same day',
    corridorSummary:
      'Dedicated Pune & PCMC sample logistics via Mumbai–Pune Expressway, NH-48 bypass, Baner–Wakad link, and Nagar Road connecting 41 verified partner laboratories.',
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
      'Doorstep fasting blood pickup & automated pathology testing serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad with same-day WhatsApp MD PDFs.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Express Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'Home pickup: 60–90 min · Reports same day',
    corridorSummary:
      'Express Raigad cold-chain courier via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) feeding our automated Kharghar laboratory.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const PATHOLOGY_SITEMAP_REGIONS: PathologyMacroRegion[] = PATHOLOGY_MACRO_REGIONS.filter(
  (r) => r.isSitemapShard,
);

/** 5 legacy macro-region aliases that 301-redirect in 1 hop to canonical Pathology macro-hubs. */
export const PATHOLOGY_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const MACRO_MAP = new Map<string, PathologyMacroRegion>(
  PATHOLOGY_MACRO_REGIONS.map((r) => [r.slug, r]),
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

export function getMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getPathologyMacroRegion(slug: string): PathologyMacroRegion | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function getPathologyMacroRegionForLocality(loc: LocationItem): PathologyMacroRegion {
  const macroSlug = getMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || PATHOLOGY_MACRO_REGIONS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in PATHOLOGY_LOCATION_ALIASES) continue;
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
export function getAllCanonicalPathologyLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getCanonicalPathologyLocality(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function getPathologyLocalitiesForShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
