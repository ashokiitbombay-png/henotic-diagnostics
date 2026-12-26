import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { DiagnosticMacroRegion } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/diagnostic-services/diagnostic-center/[locationSlug]
 *
 * Mirrors the WES, Ultrasound, Pregnancy, and Doppler 4-level physical silo architecture.
 * Supports hybrid fulfillment: 24/7 home phlebotomy for pathology/blood/NGS + in-center
 * AERB/PCPNDT-compliant radiology & imaging suites.
 */
export const DIAGNOSTIC_MACRO_REGIONS: DiagnosticMacroRegion[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'Integrated NABL-aligned Diagnostic Center, Radiology & Medical Imaging Suites, Automated Pathology Lab, and 24/7 home blood collection serving South Mumbai, Western, Central, and Eastern Suburbs.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Diagnostic & Imaging Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Home pickup: 45–75 min · Imaging same day',
    corridorSummary:
      'Unified PACS + LIMS coverage across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) with 24/7 doorstep phlebotomy and partner imaging suites.',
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
      'Full-service Diagnostic Center, 3T MRI/CT/USG/Doppler coordination, Automated Pathology Lab, and 24/7 fasting home collection serving Colaba, Fort, Marine Lines, Girgaon, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Partner Hub',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Home pickup: 45–75 min · Imaging same day',
    corridorSummary:
      'Direct South Mumbai diagnostic access via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) to verified radiology suites and cold-chain phlebotomy.',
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
      'Multi-specialty Diagnostic Center, PET-CT/MRI/CT/USG Radiology, Automated NABL Blood Lab, and 24/7 home pickup across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'Home pickup: 45–75 min · Imaging same day',
    corridorSummary:
      'Seamless Central Suburbs diagnostic routing via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with same-day WhatsApp MD PDFs.',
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
      'Accredited Diagnostic Center, Medical Imaging Suites, Automated Pathology & Preventive Checkups, and 24/7 home collection covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Home pickup: 45–75 min · Imaging same day',
    corridorSummary:
      'Fast Western Suburbs access via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link connecting imaging suites and doorstep phlebotomy.',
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
      'Integrated Diagnostic Center, Radiology & Pathology Lab, and 24/7 home sample collection serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Home pickup: 45–75 min · Imaging same day',
    corridorSummary:
      'Rapid Eastern Suburbs access via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar flagship center.',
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
      'Flagship Henotic Diagnostics Center at Millennium Empire Business Park, Sector 15, Kharghar — uniting Radiology (MRI/CT/PET-CT/USG/Doppler), Automated NABL Pathology, Health Checkups, NGS Genomics, and 24/7 free home blood pickup across Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship HQ)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Home pickup: 30–60 min · Walk-in 24×7',
    corridorSummary:
      'Direct flagship access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with 24×7 MD-supervised diagnostics.',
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
      'Multi-specialty Diagnostic Center, Radiology & Medical Imaging, Automated Pathology Lab, and 24/7 home pickup across Thane West, Ghodbunder Road, Hiranandani Estate, Majiwada, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Mira Road, Bhayandar, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane Regional Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Home pickup: 45–75 min · Imaging same day',
    corridorSummary:
      'Direct diagnostic access across Thane via Eastern Express Highway, Ghodbunder Road, and Thane–Belapur Road with same-day digital PDF reporting.',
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
      'Partner-anchored Diagnostic Center, Pathology Labs (Vijaya PH & Neuberg), Radiology & Imaging Suites, and 24/7 home blood collection serving Bavdhan, Baner, Wakad, Hinjewadi, Aundh, Kothrud, Shivajinagar, Viman Nagar, Kharadi, Hadapsar, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Partner Network',
    dispatchHubLocality: 'Baner / Pimple Saudagar / Kharadi, Pune',
    dispatchHubPincode: '411045',
    coldChainEta: 'Home pickup: 45–90 min · Imaging same day',
    corridorSummary:
      'Coordinated across Pune & PCMC via NH 48, Mumbai–Pune Expressway, Paud Road, Baner–Wakad Link, Nagar Road, and Solapur Highway with 41 verified in-city partner centers.',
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
      'Regional Diagnostic Center, Radiology & Pathology coordination, and doorstep blood collection serving Karjat, Neral, Pen, Alibag, Khopoli, Khalapur, Roha, Uran, Mangaon, Mahad, Rasayani, and surrounding Raigad towns.',
    dispatchHubName: 'Henotic Diagnostics Panvel / Kharghar Regional Hub',
    dispatchHubLocality: 'Sector 15, Kharghar / Panvel, Raigad Corridor',
    dispatchHubPincode: '410210',
    coldChainEta: 'Home pickup: 60–90 min · Imaging same day',
    corridorSummary:
      'Connected via NH 66 Mumbai–Goa Highway, Old Mumbai–Pune Highway (NH 48), and Konkan/Central rail corridors to our Sector 15 Kharghar flagship center and Raigad partner centers.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const DIAGNOSTIC_SITEMAP_REGIONS = DIAGNOSTIC_MACRO_REGIONS.filter(
  (hub) => hub.isSitemapShard,
);

const MACRO_BY_SLUG = new Map(DIAGNOSTIC_MACRO_REGIONS.map((hub) => [hub.slug, hub]));

/**
 * Legacy region / city aliases -> 4th-level canonical Diagnostic macro-hub slug (301 redirect).
 */
export const DIAGNOSTIC_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

export function getDiagnosticMacroRegion(slug: string): DiagnosticMacroRegion | undefined {
  return MACRO_BY_SLUG.get(slug.toLowerCase());
}

export function getDiagnosticMacroRegionForLocality(
  loc: Pick<LocationItem, 'region'>,
): DiagnosticMacroRegion {
  const match = DIAGNOSTIC_MACRO_REGIONS.find(
    (hub) => !hub.isComposite && hub.legacyRegionKeys.includes(loc.region),
  );
  return match ?? DIAGNOSTIC_MACRO_REGIONS[5]; // navi-mumbai flagship fallback
}

/** Deduplicated list of all 349 canonical indexable Maharashtra localities. */
export function getAllCanonicalDiagnosticLocalities(): LocationItem[] {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in DIAGNOSTIC_LOCATION_ALIASES) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    out.push(loc);
  }
  return out;
}

/** Full locality list including alias records (for llms-full.txt & catalog reporting). */
export function getAllDiagnostic350Localities(): LocationItem[] {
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
  getAllCanonicalDiagnosticLocalities().map((loc) => [loc.slug.toLowerCase(), loc]),
);

export function getCanonicalDiagnosticLocality(slug: string): LocationItem | undefined {
  return LOCALITY_BY_SLUG.get(slug.toLowerCase());
}

export function getDiagnosticLocalitiesForShard(shardSlug: string): LocationItem[] {
  const macro = getDiagnosticMacroRegion(shardSlug);
  if (!macro || macro.isComposite) return [];
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const legacyKey of macro.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] ?? [];
    for (const rawSlug of slugs) {
      const slug = rawSlug.toLowerCase();
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(slug)) continue;
      if (slug in DIAGNOSTIC_LOCATION_ALIASES) continue;
      if (seen.has(slug)) continue;
      const loc = LOCALITY_BY_SLUG.get(slug);
      if (!loc) continue;
      seen.add(slug);
      out.push(loc);
    }
  }
  return out;
}
