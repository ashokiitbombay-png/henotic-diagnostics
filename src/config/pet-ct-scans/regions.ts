import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { PetCtMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/pet-ct-scans/[petSlug]/[region]
 * And 349 canonical Maharashtra localities/sectors/landmarks at the 5th level:
 *   /services/pet-ct-scans/[petSlug]/[region]/[location]
 *
 * Explicitly preserves sector/landmark slugs such as `vashi-sector-17` and
 * `apmc-market-vashi`. Strictly in-center (`collectionMode: 'center'`) and
 * zero Pune Sion–Panvel leakage.
 */
export const PET_CT_MACRO_HUBS: PetCtMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Digital ToF PET-CT & Nuclear Medicine Gamma SPECT network serving South Mumbai, Central, Western, and Eastern Suburbs for 18F-FDG, 68Ga-PSMA, DOTANOC, FAPI, DTPA, Bone & Thyroid scans.',
    dispatchHubName: 'Henotic Diagnostics Mumbai PET-CT & Nuclear Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Fast in-center access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified nuclear medicine suites.',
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
      'Oncology 18F-FDG, 68Ga-PSMA, DOTANOC, Cardiac Viability PET-CT & Renal DTPA/EC/MAG3 scans across Colaba, Fort, Marine Lines, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai PET-CT Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Direct South Mumbai in-center access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) connecting verified nuclear medicine suites.',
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
      'Digital ToF PET-CT, 18F-FDG Lymphoma Deauville, PSMA, FAPI & Gamma SPECT Scintigraphy serving Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs PET-CT Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Convenient Central Suburbs in-center appointments via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway to verified nuclear medicine suites.',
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
      'PET-CT & Nuclear Medicine coverage for Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar — FDG, PSMA, DOTANOC, Brain, Bone & Thyroid scans.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs PET-CT Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Seamless Western Suburbs connectivity via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link to wide-bore PET-CT suites.',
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
      'In-center Whole-Body FDG PET-CT, PSMA, DOTANOC, DTPA Renal & Thyroid Scintigraphy for Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs PET-CT Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Direct Eastern Suburbs reach via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our flagship Kharghar nuclear medicine wing.',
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
      'Flagship Henotic Diagnostics Digital ToF PET-CT & Nuclear Medicine Suite at Sector 15, Kharghar — serving Vashi, Vashi Sector 17, APMC Market Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Flagship Digital ToF PET-CT · Daily batches & 24–48 hr MD report',
    corridorSummary:
      'Direct flagship access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with priority morning tracer slots.',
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
      'In-center 18F-FDG PET-CT, 68Ga-PSMA, DOTANOC, Bone Scan, Thyroid Uptake & DTPA Renal Scintigraphy serving Thane West, Ghodbunder Road, Majiwada, Hiranandani Estate, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane PET-CT Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Digital ToF PET-CT · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar access via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor connecting verified nuclear medicine partners.',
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
      'Digital ToF PET-CT, 68Ga-PSMA, DOTANOC, FAPI, Brain/Cardiac Metabolic PET & Gamma SPECT scans across Pune & PCMC — Wakad, Baner, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Ravet, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, and Kothrud.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC PET-CT Network',
    dispatchHubLocality: 'Wakad / Baner / Shivajinagar, Pune',
    dispatchHubPincode: '411057',
    coldChainEta: 'Digital ToF PET-CT · Scheduled tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Dedicated Pune & PCMC in-center access via Mumbai–Pune Expressway, NH-48 bypass, Paud Road, Baner–Wakad link, and Nagar Road connecting verified nuclear medicine partner centers.',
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
      'Nuclear Medicine, Digital ToF PET-CT, DTPA Renal & Whole-Body Bone Scan access serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad via our flagship Kharghar hub and verified Raigad centers.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel PET-CT Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'In-center appointment · Daily tracer batches & 24–48 hr MD report',
    corridorSummary:
      'Smooth Raigad access via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) connecting directly to our flagship Sector 15 Kharghar nuclear medicine wing.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const PET_CT_SITEMAP_REGIONS: PetCtMacroRegionHub[] = PET_CT_MACRO_HUBS.filter(
  (r) => r.isSitemapShard,
);

export const PET_CT_REGION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const MACRO_MAP = new Map<string, PetCtMacroRegionHub>(PET_CT_MACRO_HUBS.map((r) => [r.slug, r]));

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

export function getPetCtMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getPetCtMacroRegion(slug: string): PetCtMacroRegionHub | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function getPetCtMacroRegionForLocality(loc: LocationItem): PetCtMacroRegionHub {
  const macroSlug = getPetCtMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || PET_CT_MACRO_HUBS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in PET_CT_REGION_ALIASES) continue;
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

export const ALL_PET_CT_LOCALITY_SLUGS: string[] = CANONICAL_LOCALITIES.map((l) => l.slug);

/** Returns all canonical Maharashtra localities & sectors (incl. `vashi-sector-17` & `apmc-market-vashi`). */
export function getAllCanonicalPetCtLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getPetCtLocationDetails(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function getPetCtLocalitiesForShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
