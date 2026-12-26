import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { CtMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/ct-scans/[ctSlug]/[region]
 * And 349 canonical Maharashtra localities/sectors/landmarks at the 5th level:
 *   /services/ct-scans/[ctSlug]/[region]/[location]
 *
 * Strictly in-center (`collectionMode: 'center'`) — AERB-aligned ALARA 128-slice MDCT.
 * Zero Pune Sion–Panvel leakage.
 */
export const CT_MACRO_HUBS: CtMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      '128-slice low-dose MDCT network serving South Mumbai, Central, Western, and Eastern Suburbs for CT Brain, HRCT Chest, CT KUB, CECT Abdomen, Coronary CTA & CT-Guided Biopsy.',
    dispatchHubName: 'Henotic Diagnostics Mumbai 128-Slice CT Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Fast in-center access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified MDCT suites.',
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
      'High-speed 128-slice CT Brain, HRCT Chest, CT Abdomen/Pelvis, CT Angiography & Virtual Colonoscopy across Colaba, Fort, Marine Lines, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai CT Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Direct South Mumbai in-center access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) connecting verified CT scan suites.',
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
      'Low-dose HRCT Chest, CT Brain, CT KUB, Triple-Phase Abdomen & Coronary CTA serving Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs CT Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Convenient Central Suburbs in-center appointments via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway to verified CT suites.',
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
      '128-slice CT Scan coverage for Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar — plain NCCT, contrast CECT, HRCT & CTA.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs CT Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Seamless Western Suburbs connectivity via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link to open-gantry MDCT suites.',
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
      'In-center CT Brain, HRCT Chest, CT Spine, CT KUB, Urography & CECT Abdomen for Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs CT Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Direct Eastern Suburbs reach via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our flagship Kharghar CT wing.',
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
      'Flagship Henotic Diagnostics 128-Slice Low-Dose MDCT Suite at Sector 15, Kharghar — serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Flagship 128-Slice CT · Urgent 2–4 hr & same-day DICOM',
    corridorSummary:
      'Direct flagship access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with priority morning & evening CT slots.',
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
      'In-center 128-slice CT Brain, HRCT Chest, CT PNS, Spine, KUB, Coronary CTA & Whole Body staging serving Thane West, Ghodbunder Road, Majiwada, Hiranandani Estate, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane CT Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar CT access via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor connecting verified imaging partners.',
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
      '128-slice MDCT Brain, HRCT Chest, CT Abdomen/Pelvis, CT KUB, Coronary CT Angiography & Whole Body CT across Pune & PCMC — Wakad, Baner, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Ravet, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, and Kothrud.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC 128-Slice CT Network',
    dispatchHubLocality: 'Wakad / Baner / Shivajinagar, Pune',
    dispatchHubPincode: '411057',
    coldChainEta: '128-Slice Low-Dose MDCT · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Dedicated Pune & PCMC in-center access via Mumbai–Pune Expressway, NH-48 bypass, Paud Road, Baner–Wakad link, and Nagar Road connecting verified CT partner centers.',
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
      'Low-dose 128-slice CT Scan access serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad via our flagship Kharghar hub and verified Raigad imaging centers.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel CT Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'In-center appointment · Same-day 3D DICOM & PDF',
    corridorSummary:
      'Smooth Raigad access via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) connecting directly to our flagship Sector 15 Kharghar CT suite.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const CT_SITEMAP_REGIONS: CtMacroRegionHub[] = CT_MACRO_HUBS.filter(
  (r) => r.isSitemapShard,
);

export const CT_REGION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const MACRO_MAP = new Map<string, CtMacroRegionHub>(CT_MACRO_HUBS.map((r) => [r.slug, r]));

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

export function getCtMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getCtMacroRegion(slug: string): CtMacroRegionHub | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function getCtMacroRegionForLocality(loc: LocationItem): CtMacroRegionHub {
  const macroSlug = getCtMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || CT_MACRO_HUBS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in CT_REGION_ALIASES) continue;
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

export const ALL_CT_LOCALITY_SLUGS: string[] = CANONICAL_LOCALITIES.map((l) => l.slug);

/** Returns all 349 unique canonical Maharashtra localities (aliases & duplicate Raigad excluded). */
export function getAllCanonicalCtLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getCtLocationDetails(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function getCtLocalitiesForShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
