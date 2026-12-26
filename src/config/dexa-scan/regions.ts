import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { DexaMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/bone-health/dexa-bone-scan/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`), Allergy (`/services/allergy-testing`),
 * and NIPT (`/services/prenatal-testing`) 4-level physical silo architecture:
 * composite `mumbai` hub plus 8 sharded regional XML sitemap hubs covering 349 canonical
 * Maharashtra localities.
 *
 * NOTE: DEXA Bone Densitometry is strictly an IN-CENTER open-table imaging examination
 * requiring a stationary Dual-Energy X-Ray Absorptiometry scanner (NO home collection).
 */
export const DEXA_MACRO_REGIONS: DexaMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'In-center open-table DEXA Bone Mineral Density (BMD), Osteoporosis Screening, and Whole Body Fat/Visceral Fat analysis serving South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with same-day MD Radiologist reports.',
    dispatchHubName: 'Henotic Diagnostics South & Central Mumbai DEXA Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Direct in-center DEXA appointment access across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to our Sector 15 Kharghar imaging wing and verified DEXA partner centers.',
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
      'Priority in-center DEXA Bone Scan appointments (Single-Site, 3 Body Parts Lumbar Spine/Hip/Forearm & Whole Body) serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai DEXA Partner Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Fast South Mumbai transit to calibrated open-table DEXA scanners via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with zero fasting and wheelchair-accessible imaging bays.',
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
      'Open-table DEXA bone density testing, FRAX® fracture risk, and body composition scanning across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai with same-day WHO T-Score PDFs.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs DEXA Partner Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Convenient in-center DEXA scheduling from Central Suburbs via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with under 15-minute scan turnaround.',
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
      'In-center DEXA Bone Densitometry & Whole Body fat percentage scanning covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs DEXA Partner Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Direct access to verified Western Suburbs Dual-Energy X-Ray scanners via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with senior-friendly registration.',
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
      'Verified in-center BMD DEXA scans and osteoporosis screening serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs DEXA Partner Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Short Eastern Suburbs transit via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway directly to our Sector 15 Kharghar flagship open-table DXA suite.',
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
      'Flagship open-table DEXA Bone Densitometry wing at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe 24/7.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship DEXA Suite)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Walk-in / 15-min slot',
    corridorSummary:
      'Immediate flagship in-center DEXA scanner access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with 24/7 scheduling and same-day MD Radiology sign-off.',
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
      'In-center DEXA bone density scans and visceral fat (VAT) body composition testing across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane DEXA Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Streamlined in-center DEXA appointments via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western suburban rail corridors with zero fasting needed.',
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
      'Verified in-center DEXA Bone Mineral Density (BMD), Osteoporosis Screening & Whole Body Composition scans across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC DEXA Partner Network',
    dispatchHubLocality: 'Kalyani Nagar / Bavdhan / Wakad, Pune',
    dispatchHubPincode: '411006',
    coldChainEta: 'Same-day 15-min slot',
    corridorSummary:
      'Direct in-center DEXA scheduling across Pune & PCMC via Mumbai–Pune Expressway, Paud Road, Baner–Wakad corridor, Mumbai–Bengaluru Highway (NH 48), and Nagar Road to verified partner densitometry centers.',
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
      'Priority in-center open-table DEXA Bone Scan scheduling serving Alibag, Uran, JNPT Township, Pen, Karjat, Neral, Khopoli, Pali, Roha, Mangaon, and Murud via Panvel and Kharghar flagship imaging suites.',
    dispatchHubName: 'Henotic Diagnostics Raigad & Panvel DEXA Gateway',
    dispatchHubLocality: 'Panvel / Sector 15 Kharghar Gateway',
    dispatchHubPincode: '410206',
    coldChainEta: 'Priority scheduled slot',
    corridorSummary:
      'District-wide Raigad access to our calibrated open-table DEXA scanner via NH 66 (Mumbai–Goa Highway), Uran–JNPT corridor, and Karjat–Panvel express link with same-day digital WhatsApp PDF delivery.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const DEXA_SITEMAP_REGIONS = DEXA_MACRO_REGIONS.filter((r) => r.isSitemapShard);

const MACRO_REGION_MAP = new Map<string, DexaMacroRegionHub>(
  DEXA_MACRO_REGIONS.map((r) => [r.slug, r]),
);

/**
 * Location alias slugs that permanently 301-redirect to a canonical 4th-level hub
 * (e.g. `pune-city` -> `pune`).
 */
export const DEXA_LOCATION_ALIASES: Record<string, string> = {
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
    if (loc.slug in DEXA_LOCATION_ALIASES) continue;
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

export function getDexaMacroRegion(slug: string): DexaMacroRegionHub | undefined {
  return MACRO_REGION_MAP.get(slug.toLowerCase());
}

export function getMacroSlugForDexaLegacyRegion(legacyRegionSlug: string): string {
  return LEGACY_TO_MACRO_SLUG.get(legacyRegionSlug.toLowerCase()) ?? 'navi-mumbai';
}

export function getCanonicalDexaLocality(slug: string): LocationItem | undefined {
  return CANONICAL_LOCALITY_MAP.get(slug.toLowerCase());
}

export function getAllCanonicalDexaLocalities(): LocationItem[] {
  return CANONICAL_LOCALITIES_LIST;
}

export function getAllDexa350Localities(): LocationItem[] {
  return ALL_350_LOCALITIES_LIST;
}

export function getLocalitiesForDexaMacroRegion(macroSlug: string): LocationItem[] {
  const hub = getDexaMacroRegion(macroSlug);
  if (!hub) return [];
  const allowedSlugs = new Set<string>();
  for (const legacyKey of hub.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] || [];
    for (const s of slugs) {
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in DEXA_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return CANONICAL_LOCALITIES_LIST.filter((loc) => allowedSlugs.has(loc.slug));
}
