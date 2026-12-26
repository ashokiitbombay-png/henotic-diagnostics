import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { LiquidBiopsyMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/liquid-biopsy/liquid-biopsy-ngs/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`), Allergy (`/services/allergy-testing`),
 * NIPT (`/services/prenatal-testing`), and Bone Health (`/services/bone-health`) 4-level
 * physical silo architecture: composite `mumbai` hub plus 8 sharded regional XML sitemap
 * hubs covering 349 canonical Maharashtra localities.
 *
 * Sample protocol: 24/7 doorstep ambient 18–25°C Streck Cell-Free DNA BCT® / PAXgene®
 * venous blood collection (2 × 10 mL, NEVER frozen, zero fasting required).
 */
export const LIQUID_BIOPSY_MACRO_REGIONS: LiquidBiopsyMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Complete Liquid Biopsy NGS & ctDNA oncology profiling across South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with 24/7 ambient Streck/PAXgene doorstep blood pickup and dual MD Molecular Genetics & Pathology reporting.',
    dispatchHubName: 'Henotic Diagnostics South & Central Mumbai Oncology Dispatch',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Mumbai ambient cfDNA (18–25°C) sample transit via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to our Sector 15 Kharghar NGS cleanroom facility.',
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
      'CAP/NABL-aligned Liquid Biopsy NGS (Targeted 50+ Genes, 500+ Gene Pan-Cancer CGP & Ultra-Deep ctDNA MRD) serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Molecular Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Priority South Mumbai oncology phlebotomy & ambient 18–25°C Streck BCT tube transport via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) supporting Parel and Tata/tertiary hospital corridors.',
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
      '24/7 ambient cfDNA Liquid Biopsy blood collection covering Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai with FDA/NCCN-aligned therapy matching in 7–14 days.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Oncology Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Fast Central Suburbs ambient cfDNA (18–25°C) sample pickup via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with same-day accessioning into our Sector 15 Kharghar cleanroom.',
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
      'Non-invasive ctDNA Liquid Biopsy NGS across Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar for NSCLC, breast, colorectal, and prostate oncology profiling.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Oncology Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Barcoded Streck/PAXgene ambient cfDNA home blood draws via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link—never frozen, delivered intact to our accredited NGS lab.',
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
      'Doorstep 2 × 10 mL Streck tube Liquid Biopsy NGS sampling serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Oncology Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Eastern Suburbs sample routing via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar flagship molecular oncology laboratory.',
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
      'Flagship Liquid Biopsy NGS cleanroom hub at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe 24/7.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship NGS Cleanroom)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: '30–45 mins',
    corridorSummary:
      'Fastest direct-to-cleanroom ambient cfDNA transit via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with same-hour accessioning.',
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
      '24/7 ambient cfDNA Liquid Biopsy NGS profiling across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Oncology Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Validated ambient 18–25°C Streck/PAXgene phlebotomy & priority courier dispatch via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western rail corridors.',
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
      'CAP/NABL-aligned Liquid Biopsy NGS (Targeted 50+, 500+ Gene Pan-Cancer CGP & MRD ctDNA Surveillance) across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Molecular Dispatch Hub',
    dispatchHubLocality: 'Bavdhan / Kalyani Nagar / Wakad, Pune',
    dispatchHubPincode: '411021',
    coldChainEta: '60–90 mins',
    corridorSummary:
      'Dedicated Pune & PCMC ambient cfDNA (18–25°C) home blood collection via Mumbai–Bengaluru Highway (NH 48), Paud Road, Baner–Wakad corridor, Old Mumbai–Pune Highway, and Nagar Road with daily temperature-monitored express transit to our accredited NGS lab.',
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
      'Doorstep 2 × 10 mL Streck/PAXgene Liquid Biopsy NGS collection serving Alibag, Uran, JNPT Township, Pen, Karjat, Neral, Khopoli, Pali, Roha, Mangaon, and Murud via our Panvel & Kharghar molecular oncology gateway.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Oncology Gateway',
    dispatchHubLocality: 'Panvel / Sector 15 Kharghar Gateway',
    dispatchHubPincode: '410206',
    coldChainEta: '60–120 mins',
    corridorSummary:
      'District-wide Raigad ambient cfDNA (18–25°C) doorstep pickup routed via NH 66 (Mumbai–Goa Highway), Uran–JNPT corridor, and Karjat–Panvel express link with sealed DNA-stabilization kits.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const LIQUID_BIOPSY_SITEMAP_REGIONS = LIQUID_BIOPSY_MACRO_REGIONS.filter(
  (r) => r.isSitemapShard,
);

export const LIQUID_BIOPSY_SITEMAP_SHARDS = LIQUID_BIOPSY_SITEMAP_REGIONS.map((r) => r.slug);

const MACRO_REGION_MAP = new Map<string, LiquidBiopsyMacroRegionHub>(
  LIQUID_BIOPSY_MACRO_REGIONS.map((r) => [r.slug, r]),
);

/**
 * Location alias slugs that permanently 301-redirect to a canonical 4th-level hub
 * (e.g. `pune-city` -> `pune`, `mumbai-suburban` -> `thane`).
 */
export const LIQUID_BIOPSY_LOCATION_ALIASES: Record<string, string> = {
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
    if (loc.slug in LIQUID_BIOPSY_LOCATION_ALIASES) continue;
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

export function getLiquidBiopsyMacroRegion(slug: string): LiquidBiopsyMacroRegionHub | undefined {
  return MACRO_REGION_MAP.get(slug.toLowerCase());
}

export function getMacroSlugForLiquidBiopsyLegacyRegion(legacyRegionSlug: string): string {
  return LEGACY_TO_MACRO_SLUG.get(legacyRegionSlug.toLowerCase()) ?? 'navi-mumbai';
}

export function getLiquidBiopsyMacroRegionForLocality(
  locality: LocationItem,
): LiquidBiopsyMacroRegionHub {
  const macroSlug = getMacroSlugForLiquidBiopsyLegacyRegion(locality.region);
  return (
    getLiquidBiopsyMacroRegion(macroSlug) ??
    LIQUID_BIOPSY_MACRO_REGIONS.find((r) => r.slug === 'navi-mumbai')!
  );
}

export function getCanonicalLiquidBiopsyLocality(slug: string): LocationItem | undefined {
  return CANONICAL_LOCALITY_MAP.get(slug.toLowerCase());
}

export function getAllCanonicalLiquidBiopsyLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES_LIST;
}

export function getAllLiquidBiopsy350Localities(): LocationItem[] {
  return ALL_350_LOCALITIES_LIST;
}

export function getLocalitiesForLiquidBiopsyMacroRegion(macroSlug: string): LocationItem[] {
  const hub = getLiquidBiopsyMacroRegion(macroSlug);
  if (!hub) return [];
  const allowedSlugs = new Set<string>();
  for (const legacyKey of hub.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] || [];
    for (const s of slugs) {
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in LIQUID_BIOPSY_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return CANONICAL_LOCALITIES_LIST.filter((loc) => allowedSlugs.has(loc.slug));
}

export function getLiquidBiopsyLocalitiesForShard(shardSlug: string): LocationItem[] {
  return getLocalitiesForLiquidBiopsyMacroRegion(shardSlug);
}
