import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { PregnancyMacroRegion } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/pregnancy-fetal-medicine/pregnancy-sonography/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`) and Ultrasound (`/services/ultrasound-sonography`)
 * 4-level physical silo architecture.
 *
 * NOTE: All Pregnancy Sonography & Fetal Medicine scans are performed strictly IN-CENTER
 * under statutory PCPNDT Act compliance (Form F + government photo ID + signed OB/GYN prescription).
 */
export const PREGNANCY_MACRO_REGIONS: PregnancyMacroRegion[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'In-center PCPNDT-compliant Pregnancy Sonography, NT Scan (FMF UK), Level 2 Anomaly Scan, Growth Scan, Fetal Doppler, Fetal Echocardiography, BPP, and Twin Surveillance serving South Mumbai, Western, Central, and Eastern Suburbs.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Fetal Medicine Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Direct in-center obstetric scan appointments across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified PCPNDT-compliant fetal imaging suites.',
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
      'Priority same-day Early Pregnancy, Dating, NT Scan (11–13+6w), Level 2 Anomaly, Fetal Echo, and High-Risk Obstetric Doppler serving Colaba, Fort, Marine Lines, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Fetal Imaging Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Rapid South Mumbai access to PCPNDT-registered fetal medicine suites via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with female radiologist availability.',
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
      'FMF-aligned NT Scans, ISUOG Level 2 Anomaly Scans, TVS Cervical Length, Fetal Doppler, and Twin Pregnancy Surveillance across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Fetal Imaging Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Convenient in-center antenatal scan scheduling from Central Suburbs via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with WhatsApp PDF reporting.',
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
      'High-definition Pregnancy Sonography, Early Viability, NT/NB Screening, Level 2 Target Scan, Growth + Doppler + BPP, and Fetal Echo covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Fetal Medicine Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Direct access to verified Western Suburbs fetal medicine suites via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link with private maternal comfort rooms.',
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
      'PCPNDT-compliant Pregnancy Sonography, First Trimester NT, Level 2 Anomaly, Growth Scans, and Obstetric Doppler serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Fetal Imaging Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Short Eastern Suburbs transit via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar flagship fetal medicine wing.',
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
      'Flagship Pregnancy & Fetal Medicine Wing at Millennium Empire, Sector 15, Kharghar—delivering Early Viability, FMF NT Scan, Level 2 Anomaly, Fetal Echo, Doppler, BPP 8/8, and Twin Surveillance across Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Fetal Medicine Wing)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Walk-in / 20–45 min MD report',
    corridorSummary:
      'Immediate flagship in-center fetal imaging access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with senior MD Radiologists on site.',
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
      'In-center Obstetric Ultrasound, NT Screening, Targeted Level 2 Anomaly, Growth & Color Doppler, Fetal Echo, and High-Risk Twin Scans across Thane West/East, Naupada, Majiwada, Ghodbunder Road, Hiranandani Estate, Kalwa, Dombivli, Kalyan, Ulhasnagar, Ambernath, Badlapur, Bhiwandi, Mira-Bhayandar, Vasai, Virar, and Palghar.',
    dispatchHubName: 'Henotic Diagnostics Thane Fetal Medicine Partner Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Streamlined in-center obstetric scan appointments via Ghodbunder Road, Eastern Express Highway, Thane–Belapur Road, and Central/Western suburban rail corridors.',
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
      'Verified in-center Pregnancy Sonography, NT Scan, Level 2 Anomaly Scan, Growth + Doppler + BPP, Fetal Echocardiography, and Twin Pregnancy Surveillance across Pune City, Shivajinagar, Deccan, Kothrud, Bavdhan, Aundh, Baner, Balewadi, Wakad, Hinjewadi, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Fetal Medicine Partner Network',
    dispatchHubLocality: 'Kalyani Nagar / Bavdhan / Wakad, Pune',
    dispatchHubPincode: '411006',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Direct in-center antenatal ultrasound scheduling across Pune & PCMC via Mumbai–Pune Expressway, Paud Road, Baner–Wakad corridor, Mumbai–Bengaluru Highway (NH 48), and Nagar Road to verified partner fetal imaging centers.',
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
      'Regional Pregnancy Sonography, Dating, NT Scan, Level 2 Anomaly, Growth & Color Doppler access serving Karjat, Neral, Pen, Alibag, Khopoli, Khalapur, Roha, Uran, Mangaon, Mahad, Rasayani, and surrounding Raigad towns.',
    dispatchHubName: 'Henotic Diagnostics Panvel / Kharghar Regional Fetal Medicine Hub',
    dispatchHubLocality: 'Sector 15, Kharghar / Panvel, Raigad Corridor',
    dispatchHubPincode: '410210',
    coldChainEta: 'Same-day 20–45 min MD report',
    corridorSummary:
      'Connected via NH 66 Mumbai–Goa Highway, Old Mumbai–Pune Highway (NH 48), and Konkan/Central rail corridors to our Sector 15 Kharghar flagship fetal medicine suite and Raigad partner centers.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const PREGNANCY_SITEMAP_REGIONS = PREGNANCY_MACRO_REGIONS.filter(
  (hub) => hub.isSitemapShard,
);

const MACRO_BY_SLUG = new Map(PREGNANCY_MACRO_REGIONS.map((hub) => [hub.slug, hub]));

/**
 * Legacy region / city aliases -> 4th-level canonical Pregnancy macro-hub slug (301 redirect).
 */
export const PREGNANCY_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

export function getPregnancyMacroRegion(slug: string): PregnancyMacroRegion | undefined {
  return MACRO_BY_SLUG.get(slug.toLowerCase());
}

export function getPregnancyMacroRegionForLocality(
  loc: Pick<LocationItem, 'region'>,
): PregnancyMacroRegion {
  const match = PREGNANCY_MACRO_REGIONS.find(
    (hub) => !hub.isComposite && hub.legacyRegionKeys.includes(loc.region),
  );
  return match ?? PREGNANCY_MACRO_REGIONS[5]; // navi-mumbai flagship fallback
}

/** Deduplicated list of all 349 canonical indexable Maharashtra localities. */
export function getAllCanonicalPregnancyLocalities(): LocationItem[] {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in PREGNANCY_LOCATION_ALIASES) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    out.push(loc);
  }
  return out;
}

const LOCALITY_BY_SLUG = new Map(
  getAllCanonicalPregnancyLocalities().map((loc) => [loc.slug.toLowerCase(), loc]),
);

export function getCanonicalPregnancyLocality(slug: string): LocationItem | undefined {
  return LOCALITY_BY_SLUG.get(slug.toLowerCase());
}

export function getPregnancyLocalitiesForShard(shardSlug: string): LocationItem[] {
  const macro = getPregnancyMacroRegion(shardSlug);
  if (!macro || macro.isComposite) return [];
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const legacyKey of macro.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] ?? [];
    for (const rawSlug of slugs) {
      const slug = rawSlug.toLowerCase();
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(slug)) continue;
      if (slug in PREGNANCY_LOCATION_ALIASES) continue;
      if (seen.has(slug)) continue;
      const loc = LOCALITY_BY_SLUG.get(slug);
      if (!loc) continue;
      seen.add(slug);
      out.push(loc);
    }
  }
  return out;
}
