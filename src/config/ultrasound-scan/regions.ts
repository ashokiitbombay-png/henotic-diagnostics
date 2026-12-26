import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { UltrasoundMacroRegionHub } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/ultrasound-sonography/ultrasound-scan/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`), Allergy (`/services/allergy-testing`),
 * NIPT (`/services/prenatal-testing`), DEXA (`/services/bone-health`),
 * Liquid Biopsy (`/services/liquid-biopsy`), and Health Checkups (`/services/health-checkups`)
 * 4-level physical silo architecture.
 *
 * NOTE: Diagnostic Ultrasound, Sonography & USG-guided procedures are performed IN-CENTER
 * under strict PCPNDT compliance with stationary multi-frequency platforms (2–18 MHz).
 */
export const ULTRASOUND_MACRO_REGIONS: UltrasoundMacroRegionHub[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'In-center high-resolution Ultrasound, Sonography, Color Doppler, Small Parts (TI-RADS/BI-RADS), MSK, and USG-guided FNAC/Biopsy serving South Mumbai, Western Suburbs, Central Suburbs, and Eastern Suburbs with 20–45 min MD Radiologist reports.',
    dispatchHubName: 'Henotic Diagnostics South & Central Mumbai Ultrasound Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Direct in-center sonography appointments across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified PCPNDT-compliant imaging suites.',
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
      'Priority same-day Ultrasound & Sonography (Abdomen, Pelvis, KUB, Thyroid, Breast, TVS, Vascular Doppler & Guided FNAC) serving Colaba, Cuffe Parade, Fort, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Ultrasound Partner Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Rapid South Mumbai access to PCPNDT-registered high-resolution ultrasound suites via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with female radiologist availability.',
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
      'Multi-frequency 2–18 MHz Ultrasound, Whole Abdomen, KUB, Prostate, Thyroid TI-RADS & Guided Procedures across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Ultrasound Partner Hub',
    dispatchHubLocality: 'Ghatkopar / Chembur, Central Suburbs',
    dispatchHubPincode: '400086',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Convenient in-center sonography scheduling from Central Suburbs via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with instant digital PDFs.',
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
      'High-definition Sonography, Breast BI-RADS, TVS/TRUS Endocavitary Scans, Scrotal/Groin Doppler & MSK Ultrasound covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Ultrasound Partner Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Direct access to verified Western Suburbs ultrasound suites via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with private changing rooms.',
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
      'Verified in-center Ultrasound, Whole Abdomen & Pelvis USG, KUB Stone Screening, and Thyroid/Neck Sonography serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Ultrasound Partner Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Short Eastern Suburbs transit via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway directly to our Sector 15 Kharghar flagship ultrasound wing.',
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
      'Flagship Ultrasound, Sonography & Interventional USG-Guided Suite at Millennium Empire, Sector 15, Kharghar—serving Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Ultrasound Suite)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Walk-in / 20–45 min report',
    corridorSummary:
      'Immediate flagship in-center sonography access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with same-day MD Radiology sign-off.',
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
      'In-center Ultrasound, Color Doppler, Small Parts (TI-RADS/BI-RADS), MSK & Guided FNAC across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Ultrasound Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Streamlined in-center ultrasound appointments via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western suburban rail corridors.',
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
      'Verified in-center Ultrasound, Whole Abdomen & Pelvis Sonography, KUB Stone Scan, Thyroid/Breast Ultrasound & Doppler across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Ultrasound Partner Network',
    dispatchHubLocality: 'Kalyani Nagar / Bavdhan / Wakad, Pune',
    dispatchHubPincode: '411006',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Direct in-center sonography scheduling across Pune & PCMC via Mumbai–Pune Expressway, Paud Road, Baner–Wakad corridor, Mumbai–Bengaluru Highway (NH 48), and Nagar Road to verified partner ultrasound centers.',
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
      'Regional Ultrasound, Sonography, KUB, Abdomen-Pelvis & Interventional FNAC access serving Karjat, Neral, Pen, Alibag, Khopoli, Khalapur, Roha, Uran, Mangaon, Mahad, Rasayani, and surrounding Raigad towns.',
    dispatchHubName: 'Henotic Diagnostics Panvel / Kharghar Regional Ultrasound Hub',
    dispatchHubLocality: 'Sector 15, Kharghar / Panvel, Raigad Corridor',
    dispatchHubPincode: '410210',
    coldChainEta: 'Same-day 20–45 min report',
    corridorSummary:
      'Connected via NH 66 Mumbai–Goa Highway, Old Mumbai–Pune Highway (NH 48), and Konkan/Central rail corridors to our Sector 15 Kharghar flagship imaging suite and Raigad partner centers.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const ULTRASOUND_SITEMAP_REGIONS = ULTRASOUND_MACRO_REGIONS.filter(
  (hub) => hub.isSitemapShard,
);

const MACRO_BY_SLUG = new Map(ULTRASOUND_MACRO_REGIONS.map((hub) => [hub.slug, hub]));

/**
 * Legacy region / city aliases -> 4th-level canonical Ultrasound macro-hub slug (301 redirect).
 */
export const ULTRASOUND_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

export function getUltrasoundMacroRegion(slug: string): UltrasoundMacroRegionHub | undefined {
  return MACRO_BY_SLUG.get(slug.toLowerCase());
}

export function getUltrasoundMacroRegionForLocality(
  loc: Pick<LocationItem, 'region'>,
): UltrasoundMacroRegionHub {
  const match = ULTRASOUND_MACRO_REGIONS.find(
    (hub) => !hub.isComposite && hub.legacyRegionKeys.includes(loc.region),
  );
  return match ?? ULTRASOUND_MACRO_REGIONS[5]; // navi-mumbai flagship fallback
}

/** Deduplicated list of all 349 canonical indexable Maharashtra localities. */
export function getAllCanonicalUltrasoundLocalities(): LocationItem[] {
  const seen = new Set<string>();
  const out: LocationItem[] = [];

  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in ULTRASOUND_LOCATION_ALIASES) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    out.push(loc);
  }
  return out;
}

/** Full locality list including alias records (for llms-full.txt & catalog reporting). */
export function getAllUltrasound350Localities(): LocationItem[] {
  const seen = new Set<string>();
  const out: LocationItem[] = [];

  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    out.push(loc);
  }
  return out;
}

const LOCALITY_BY_SLUG = new Map(
  getAllCanonicalUltrasoundLocalities().map((loc) => [loc.slug.toLowerCase(), loc]),
);

export function getCanonicalUltrasoundLocality(slug: string): LocationItem | undefined {
  return LOCALITY_BY_SLUG.get(slug.toLowerCase());
}

export function getUltrasoundLocalitiesForSitemapRegion(regionSlug: string): LocationItem[] {
  const hub = getUltrasoundMacroRegion(regionSlug);
  if (!hub || hub.isComposite) return [];
  const allowedSlugs = new Set<string>();
  for (const key of hub.legacyRegionKeys) {
    for (const s of REGION_LOCATIONS[key] ?? []) {
      if (key === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(s)) continue;
      if (s in ULTRASOUND_LOCATION_ALIASES) continue;
      allowedSlugs.add(s);
    }
  }
  return getAllCanonicalUltrasoundLocalities().filter((loc) => allowedSlugs.has(loc.slug));
}
