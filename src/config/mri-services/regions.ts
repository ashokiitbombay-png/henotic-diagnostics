import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { MriMacroRegion } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/mri-services/mri-scan/[locationSlug]
 *
 * Strictly in-center (`collectionMode: 'center'`) — 0 mSv wide-bore 3.0T MRI suites,
 * mandatory implant & contrast renal safety pre-screening.
 * Zero Pune Sion–Panvel leakage.
 */
export const MRI_MACRO_HUBS: MriMacroRegion[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Wide-bore 3.0 Tesla MRI Scan network serving South Mumbai, Central, Western, and Eastern Suburbs for Brain, Spine, Knee, Shoulder, MRCP, Prostate, Cardiac & Whole Body MRI with specialist FRCR/MD reporting.',
    dispatchHubName: 'Henotic Diagnostics Mumbai 3T MRI Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Fast in-center access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified 3T wide-bore MRI suites.',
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
      'High-field 3.0T MRI Brain, Spine, Knee, MRCP, Prostate & Cardiac imaging across Colaba, Fort, Marine Lines, Girgaon, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai MRI Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Direct South Mumbai in-center access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) connecting verified MRI suites.',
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
      'Dedicated 3.0T MRI Brain, Cervical/Lumbar Spine, Joints, Abdomen & Whole Body MRI serving Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs MRI Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Convenient Central Suburbs in-center appointments via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway to verified 3T MRI centers.',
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
      'Wide-bore 3.0T MRI Scan coverage for Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar — plain, contrast, neuro & MSK protocols.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs MRI Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Seamless Western Suburbs connectivity via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link to calm wide-bore MRI suites.',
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
      'In-center 3.0T MRI Brain, Spine, Knee, Shoulder, MRCP & Contrast studies for Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs MRI Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Direct Eastern Suburbs reach via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our flagship Kharghar 3T MRI wing.',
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
      'Flagship Henotic Diagnostics 3.0 Tesla Wide-Bore MRI Suite at Millennium Empire Business Park, Sector 15, Kharghar — serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Flagship in-center 3.0T suite · Same-day DICOM & PDF relay',
    corridorSummary:
      'Direct flagship access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with priority morning & evening MRI slots.',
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
      'In-center 3.0T MRI Brain, Spine, Knee, Hip, MRCP, Prostate & Cardiac imaging serving Thane West, Ghodbunder Road, Majiwada, Hiranandani Estate, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane 3T MRI Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar MRI access via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor connecting verified imaging partners.',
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
      'High-field 3.0T MRI Brain, Spine, Knee, Shoulder, Abdomen, Pelvis, MRCP, Prostate & Whole Body MRI across Pune & PCMC — Wakad, Baner, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Bhosari, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, Kothrud, and Kondhwa.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC 3T MRI Network',
    dispatchHubLocality: 'Wakad / Baner / Shivajinagar, Pune',
    dispatchHubPincode: '411057',
    coldChainEta: 'In-center 3.0T wide-bore suite · Same-day digital films & PDF',
    corridorSummary:
      'Dedicated Pune & PCMC in-center access via Mumbai–Pune Expressway, NH-48 bypass, Baner–Wakad link, and Nagar Road connecting verified 3T MRI partner centers.',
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
      'Wide-bore 3.0T MRI Scan access serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad via our flagship Kharghar hub and verified Raigad imaging centers.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel MRI Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'In-center appointment · Same-day DICOM & PDF relay',
    corridorSummary:
      'Smooth Raigad access via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) connecting directly to our flagship Sector 15 Kharghar MRI suite.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const MRI_REGION_SHARD_KEYS = MRI_MACRO_HUBS.filter((r) => r.isSitemapShard).map(
  (r) => r.slug,
);

export const MRI_REGIONAL_SITEMAP_SHARDS: MriMacroRegion[] = MRI_MACRO_HUBS.filter(
  (r) => r.isSitemapShard,
);

/** 5 legacy macro-region aliases that 301-redirect in 1 hop to canonical MRI macro-hubs. */
export const MRI_REGION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'western-suburbs-mumbai',
};

const MACRO_MAP = new Map<string, MriMacroRegion>(MRI_MACRO_HUBS.map((r) => [r.slug, r]));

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

export function getMriMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getMriMacroRegion(slug: string): MriMacroRegion | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function isMriMacroHubSlug(slug: string): boolean {
  return MACRO_MAP.has(slug.toLowerCase());
}

export function resolveMriLocationAlias(slug: string): string | undefined {
  return MRI_REGION_ALIASES[slug.toLowerCase()];
}

export function canonicalizeMriLocationSlug(slug: string): string {
  const s = slug.toLowerCase();
  return MRI_REGION_ALIASES[s] || s;
}

export function getMriMacroRegionForLocality(loc: LocationItem): MriMacroRegion {
  const macroSlug = getMriMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || MRI_MACRO_HUBS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in MRI_REGION_ALIASES) continue;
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

export const ALL_MRI_LOCALITY_SLUGS: string[] = CANONICAL_LOCALITIES.map((l) => l.slug);

/** Returns all 349 unique canonical Maharashtra localities (aliases & duplicate Raigad excluded). */
export function getAllCanonicalMriLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getMriLocationDetails(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function isValidMriLocationSlug(slug: string): boolean {
  const s = slug.toLowerCase();
  return MACRO_MAP.has(s) || LOCALITY_MAP.has(s);
}

export function getMriLocalitiesByShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
