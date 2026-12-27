import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { InterventionalMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the nested L4 route level:
 *   /services/cardiology/interventional-cardiology/[procedure]/[region]
 * And 349 canonical Maharashtra localities/sectors/landmarks at L5:
 *   /services/cardiology/interventional-cardiology/[procedure]/[region]/[location]
 *
 * Strictly zero Pune Sion–Panvel corridor leakage.
 */
export const INTERVENTIONAL_MACRO_HUBS: InterventionalMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'DM-led Interventional Cardiology & Cardiac Catheterization network serving South Mumbai, Central, Western, and Eastern Suburbs for angioplasty, stenting, FFR/iFR, IVUS/OCT, TAVR, and device closures.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Interventional Cardiology Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '24/7 Cath Lab & Transradial Day-Care · Same-Day Report',
    corridorSummary:
      'Rapid cath lab access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) connecting verified cardiac hospital partners.',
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
      'Transradial coronary angiography, DES angioplasty, CTO PCI, Rotational Atherectomy, Shockwave IVL, FFR/IVUS/OCT, and structural TAVR/ASD pathways across Colaba, Fort, Worli, Lower Parel, Parel, Dadar, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Cardiology Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '24/7 Cath Lab & Transradial Day-Care · Same-Day Report',
    corridorSummary:
      'Direct South Mumbai cardiac access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) to verified interventional cath lab partners.',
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
      'Interventional cardiology & complex PCI care serving Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai with 24/7 STEMI readiness and day-care radial angiography.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Cardiology Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: '24/7 Cath Lab & Transradial Day-Care · Same-Day Report',
    corridorSummary:
      'Convenient Central Suburbs access via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway to verified cardiac catheterization suites.',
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
      'Coronary angiography, angioplasty, drug-eluting stents, FFR/iFR, IVUS/OCT, TAVR/TMVR, and congenital device closure coordination for Bandra, BKC, Khar, Santacruz, Andheri, Goregaon, Malad, Kandivali, and Borivali.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Cardiology Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '24/7 Cath Lab & Transradial Day-Care · Same-Day Report',
    corridorSummary:
      'Seamless Western Suburbs connectivity via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link to verified interventional cardiology hubs.',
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
      'Transradial CAG, complex PCI, CTO/IVL calcium modification, BMV valvuloplasty, and emergency IABP/Impella care across Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Ghatkopar East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Cardiology Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '24/7 Cath Lab & Transradial Day-Care · Same-Day Report',
    corridorSummary:
      'Direct Eastern Suburbs reach via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to verified cath labs and our Kharghar HQ.',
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
      'Flagship Henotic Diagnostics Interventional Cardiology & Cardiac Catheterization desk anchored at Sector 15, Kharghar — serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Flagship Cardiac Desk · 4–6 hr Radial Day-Care & 24/7 STAT',
    corridorSummary:
      'Direct flagship access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with priority morning cath slots.',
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
      'Interventional cardiology, coronary stenting, bifurcation PCI, rotablation, IVL, FFR/IVUS/OCT, and structural valve interventions across Thane West, Ghodbunder Road, Majiwada, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira Road, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane Cardiology Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '24/7 Cath Lab & Transradial Day-Care · Same-Day Report',
    corridorSummary:
      'Coordinated Thane–Kalyan–Vasai-Virar access via Ghodbunder Road, Eastern Express Highway, and Mumbai–Nashik corridor connecting verified cardiac centers.',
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
      'Dedicated Pune & PCMC Interventional Cardiology network covering Wakad, Baner, Bavdhan, Aundh, Hinjewadi, Pimple Saudagar, Pimpri, Ravet, Shivajinagar, Kalyani Nagar, Kharadi, Hadapsar, and Kothrud for angioplasty, stenting, FFR/IVUS, TAVR & congenital closures.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Cardiology Network',
    dispatchHubLocality: 'Wakad / Baner / Shivajinagar, Pune',
    dispatchHubPincode: '411057',
    coldChainEta: '24/7 Cath Lab & Scheduled Heart-Team Slots · Same-Day Report',
    corridorSummary:
      'Dedicated Pune & PCMC cardiac access via Mumbai–Pune Expressway, NH-48 bypass, Paud Road, Baner–Wakad link, and Nagar Road connecting verified Pune cath lab hospitals.',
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
      'Coronary angiography, angioplasty, emergency PCI stabilization, and structural valve workups serving Alibag, Pen, Khopoli, Karjat, Uran, Roha, Mangaon, Nagothane, and Mahad via our flagship Kharghar hub and verified Raigad partners.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Cardiac Gateway',
    dispatchHubLocality: 'Karjat / Mangaon / Old Panvel Gateway',
    dispatchHubPincode: '410201',
    coldChainEta: 'Priority Cath Coordination · 4–6 hr Radial Day-Care & 24/7 STAT',
    corridorSummary:
      'Direct Raigad access via NH-66 Mumbai–Goa Highway, Karjat–Panvel corridor, and Atal Setu (MTHL) connecting rapidly to our Sector 15 Kharghar flagship desk.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const INTERVENTIONAL_SITEMAP_REGIONS: InterventionalMacroRegionHub[] =
  INTERVENTIONAL_MACRO_HUBS.filter((r) => r.isSitemapShard);

export const INTERVENTIONAL_REGION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

const MACRO_MAP = new Map<string, InterventionalMacroRegionHub>(
  INTERVENTIONAL_MACRO_HUBS.map((r) => [r.slug, r]),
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

export function isInterventionalLocationAlias(rawSlug: string): boolean {
  return rawSlug.toLowerCase() in INTERVENTIONAL_REGION_ALIASES;
}

export function getInterventionalMacroRegionSlugForLegacy(legacyRegion: string): string {
  return LEGACY_TO_MACRO_SLUG[legacyRegion.toLowerCase()] || 'navi-mumbai';
}

export function getInterventionalMacroRegion(slug: string): InterventionalMacroRegionHub | undefined {
  return MACRO_MAP.get(slug.toLowerCase());
}

export function getInterventionalMacroRegionForLocality(
  loc: LocationItem,
): InterventionalMacroRegionHub {
  const macroSlug = getInterventionalMacroRegionSlugForLegacy(loc.region);
  return MACRO_MAP.get(macroSlug) || INTERVENTIONAL_MACRO_HUBS[0];
}

const CANONICAL_LOCALITIES: LocationItem[] = (() => {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (!(loc.region in REGION_LOCATIONS)) continue;
    if (loc.region === 'mumbai-suburban') continue;
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in INTERVENTIONAL_REGION_ALIASES) continue;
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

export const ALL_INTERVENTIONAL_LOCALITY_SLUGS: string[] = CANONICAL_LOCALITIES.map((l) => l.slug);

export function getAllCanonicalInterventionalLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES;
}

export function getInterventionalLocationDetails(slug: string): LocationItem | undefined {
  return LOCALITY_MAP.get(slug.toLowerCase());
}

export function getInterventionalLocalitiesForShard(macroRegionSlug: string): LocationItem[] {
  const macro = MACRO_MAP.get(macroRegionSlug.toLowerCase());
  if (!macro) return [];
  const legacySet = new Set(macro.legacyRegionKeys);
  return CANONICAL_LOCALITIES.filter((loc) => legacySet.has(loc.region));
}
