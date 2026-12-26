import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { NiptMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/prenatal-testing/nipt-test/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`) and Allergy (`/services/allergy-testing`)
 * 4-level physical silo architecture: includes the composite `mumbai` hub plus 8 sharded
 * regional XML sitemap hubs covering 349 canonical Maharashtra localities.
 */
export const NIPT_MACRO_REGIONS: NiptMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Complete Non-Invasive Prenatal Testing (NIPT / cfDNA) coverage across South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with doorstep maternal Streck BCT blood collection and 7–10 day MD Molecular Genetics reports.',
    dispatchHubName: 'Henotic Diagnostics South & Central Mumbai NIPT Desk',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Mumbai maternal cfDNA sample transit via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to our Sector 15 Kharghar NGS facility.',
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
      'NIPT prenatal cfDNA blood screening (Basic Trisomy 21/18/13, Comprehensive Genome-Wide & Advanced Microdeletions) serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Partner Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Rapid South Mumbai maternal cfDNA tube dispatch via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) inside ambient Streck cell-free DNA stabilization carriers.',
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
      'NIPT blood test home collection and prenatal Down syndrome screening across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai from 10+ weeks gestation.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Partner Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Priority Central Suburbs expectant-mother phlebotomy via LBS Marg, Eastern Express Highway, and Sion–Panvel corridor with same-day accession into our Kharghar NGS wing.',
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
      'NIPT prenatal genetic screening covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar with zero-fasting doorstep maternal draws.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Partner Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Seamless Western Suburbs doorstep collection via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with barcoded Streck BCT tube stability tracking.',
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
      'Doorstep NIPT maternal blood collection across Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Partner Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: '45–60 mins',
    corridorSummary:
      'Direct Eastern Suburbs sample routing via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar NGS laboratory.',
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
      'Flagship NIPT & Prenatal Genetics hub anchored at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship NGS Lab)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: '30–45 mins',
    corridorSummary:
      'Immediate flagship molecular genetics lab access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with fastest 30–45 min home collection.',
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
      'NIPT prenatal cfDNA screening across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: '45–75 mins',
    corridorSummary:
      'Ambient Streck BCT maternal blood pickup & courier routing via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western suburban rail corridors.',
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
      'Non-Invasive Prenatal Testing (NIPT Basic, Comprehensive & Advanced Microdeletions) across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Partner Network',
    dispatchHubLocality: 'Bavdhan / Kalyani Nagar / Wakad, Pune',
    dispatchHubPincode: '411021',
    coldChainEta: '60–90 mins',
    corridorSummary:
      'Dedicated Pune & PCMC maternal cfDNA home collection via Mumbai–Bengaluru Highway (NH 48), Old Mumbai–Pune Highway, Nagar Road, and daily temperature-monitored express transit to our accredited NGS lab.',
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
      'NIPT prenatal blood screening home collection across Alibag, Uran, JNPT Township, Pen, Karjat, Neral, Khopoli, Pali, Roha, Mangaon, and Murud with Streck cfDNA BCT stabilization.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel Express Gateway',
    dispatchHubLocality: 'Karjat / Panvel Gateway, Raigad',
    dispatchHubPincode: '410201',
    coldChainEta: '60–120 mins',
    corridorSummary:
      'District-wide Raigad expectant-mother pickup routed via NH 66 (Mumbai–Goa Highway), Uran–JNPT corridor, and Karjat–Panvel express link with ambient DNA stabilization carriers.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const NIPT_SITEMAP_REGIONS = NIPT_MACRO_REGIONS.filter((r) => r.isSitemapShard);

const MACRO_REGION_MAP = new Map<string, NiptMacroRegionHub>(
  NIPT_MACRO_REGIONS.map((r) => [r.slug, r]),
);

/**
 * Location alias slugs that permanently 301-redirect to a canonical 4th-level hub
 * (e.g. `pune-city` -> `pune`).
 */
export const NIPT_LOCATION_ALIASES: Record<string, string> = {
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
    if (loc.slug in NIPT_LOCATION_ALIASES) continue;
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

export function getNiptMacroRegion(slug: string): NiptMacroRegionHub | undefined {
  return MACRO_REGION_MAP.get(slug.toLowerCase());
}

export function getMacroSlugForNiptLegacyRegion(legacyRegionSlug: string): string {
  return LEGACY_TO_MACRO_SLUG.get(legacyRegionSlug.toLowerCase()) ?? 'navi-mumbai';
}

export function getCanonicalNiptLocality(slug: string): LocationItem | undefined {
  return CANONICAL_LOCALITY_MAP.get(slug.toLowerCase());
}

export function getAllCanonicalNiptLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES_LIST;
}

export function getAllNipt350Localities(): LocationItem[] {
  return ALL_350_LOCALITIES_LIST;
}

export function getLocalitiesForNiptMacroRegion(macroSlug: string): LocationItem[] {
  const hub = getNiptMacroRegion(macroSlug);
  if (!hub) return [];
  const allowedSlugs = new Set<string>();
  for (const legacyKey of hub.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] || [];
    for (const s of slugs) {
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in NIPT_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return CANONICAL_LOCALITIES_LIST.filter((loc) => allowedSlugs.has(loc.slug));
}
