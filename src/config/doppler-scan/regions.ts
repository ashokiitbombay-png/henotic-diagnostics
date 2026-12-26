import { LOCATION_DATABASE, REGION_LOCATIONS, type LocationItem } from '@/config/locations';
import { DUPLICATE_RAIGAD_LOCATIONS } from '@/lib/seo/location-constants';
import type { DopplerMacroRegion } from './types';

/**
 * 9 Regional Macro-Hubs served at the 4th physical silo level:
 *   /services/doppler-studies/color-doppler/[locationSlug]
 *
 * Mirrors the WES (`/services/genetic-testing`) and Pregnancy (`/services/pregnancy-fetal-medicine`)
 * 4-level physical silo architecture.
 *
 * NOTE: All Doppler Studies are performed strictly IN-CENTER (contrast-free, radiation-free).
 * Obstetric Dopplers enforce strict PCPNDT Form F compliance.
 */
export const DOPPLER_MACRO_REGIONS: DopplerMacroRegion[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    shortName: 'Mumbai',
    legacyRegionKeys: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs'],
    primaryLegacyRegion: 'south-mumbai',
    description:
      'In-center Color Doppler, Carotid & Vertebral Duplex, Renal Artery Doppler, Peripheral Arterial PAD, Standing Venous Reflux, Urgent DVT Exclusion, and Obstetric Doppler serving South Mumbai, Western, Central, and Eastern Suburbs.',
    dispatchHubName: 'Henotic Diagnostics Mumbai Vascular Doppler Network',
    dispatchHubLocality: 'Dadar West / Parel, Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Urgent DVT: 15–30 min · MD report 25–45 min',
    corridorSummary:
      'Direct in-center Color Doppler appointments across Mumbai via Western/Eastern Express Highways, Bandra–Worli Sea Link, Eastern Freeway, and Atal Setu (MTHL) to verified vascular duplex suites.',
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
      'Same-day Carotid Duplex (NASCET), Bilateral Renal Doppler, Urgent DVT, Limb Arterial/Venous, and Obstetric Color Doppler serving Colaba, Fort, Marine Lines, Girgaon, Breach Candy, Worli, Lower Parel, Parel, Dadar, Matunga, and Sion.',
    dispatchHubName: 'Henotic Diagnostics South Mumbai Vascular Imaging Center',
    dispatchHubLocality: 'Dadar West / Parel, South Mumbai',
    dispatchHubPincode: '400025',
    coldChainEta: 'Urgent DVT: 15–30 min · MD report 25–45 min',
    corridorSummary:
      'Rapid South Mumbai access to vascular duplex suites via Dr. Annie Besant Road, Eastern Freeway, and Atal Setu (MTHL) with zero contrast dye.',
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
      'SRU/NASCET Carotid, CKD-safe Renal, Lower/Upper Limb PAD, Standing Varicose Reflux, Urgent DVT & Obstetric Doppler across Kurla, Chembur, Ghatkopar, Vidyavihar, Vikhroli, Kanjurmarg, Bhandup, Mulund, and Powai.',
    dispatchHubName: 'Henotic Diagnostics Central Suburbs Vascular Doppler Hub',
    dispatchHubLocality: 'Ghatkopar East / Chembur, Central Suburbs',
    dispatchHubPincode: '400077',
    coldChainEta: 'Urgent DVT: 15–30 min · MD report 25–45 min',
    corridorSummary:
      'Convenient Central Suburbs access via LBS Marg, Eastern Express Highway, and Sion–Panvel Expressway with WhatsApp PDF waveform delivery.',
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
      'High-resolution Color Doppler, Carotid, Renal, Diabetic Foot PAD, Venous Insufficiency Mapping, Urgent DVT & Obstetric Doppler covering Bandra, BKC, Khar, Santacruz, Vile Parle, Juhu, Andheri, Goregaon, Malad, Kandivali, Borivali, and Dahisar.',
    dispatchHubName: 'Henotic Diagnostics Western Suburbs Vascular Doppler Hub',
    dispatchHubLocality: 'Andheri West / Bandra, Western Suburbs',
    dispatchHubPincode: '400053',
    coldChainEta: 'Urgent DVT: 15–30 min · MD report 25–45 min',
    corridorSummary:
      'Direct access to verified Western Suburbs duplex suites via Western Express Highway, SV Road, Link Road, and Bandra–Worli Sea Link.',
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
      'Triplex Color Doppler, Carotid & Vertebral, Renal RAR, Lower/Upper Limb Arterial & Venous, Urgent DVT & Obstetric Doppler serving Kurla East, Chembur East, Govandi, Deonar, Mankhurd, Anushakti Nagar, Ghatkopar East, Vikhroli East, Bhandup East, and Mulund East.',
    dispatchHubName: 'Henotic Diagnostics Eastern Suburbs Vascular Doppler Hub',
    dispatchHubLocality: 'Chembur East / Ghatkopar East, Mumbai',
    dispatchHubPincode: '400071',
    coldChainEta: 'Urgent DVT: 15–30 min · MD report 25–45 min',
    corridorSummary:
      'Fast Eastern Suburbs access via Eastern Express Highway, Deonar–Mankhurd link, and Sion–Panvel Expressway to our Sector 15 Kharghar flagship vascular suite.',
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
      'Flagship Vascular Color Doppler Suite at Millennium Empire, Sector 15, Kharghar—delivering urgent DVT triage, Carotid NASCET, Renal RAR, diabetic PAD, standing reflux mapping, AV fistula mapping, and Obstetric Doppler across Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Taloja, Ghansoli, Kopar Khairane, Airoli, and Ulwe.',
    dispatchHubName: 'Henotic Diagnostics — Sector 15, Kharghar (Flagship Vascular Suite)',
    dispatchHubLocality: 'Sector 15, Kharghar, Navi Mumbai',
    dispatchHubPincode: '410210',
    coldChainEta: 'Walk-in Urgent DVT: 15–30 min',
    corridorSummary:
      'Immediate flagship in-center vascular duplex access via Sion–Panvel Expressway, Palm Beach Road, Thane–Belapur Road, and Harbour Line rail with senior MD Radiologists on site.',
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
      'Contrast-free Color Doppler, Carotid, Renal, PAD, Venous Reflux, Urgent DVT & Obstetric Doppler across Thane West, Ghodbunder Road, Hiranandani Estate, Majiwada, Naupada, Kalyan, Dombivli, Ulhasnagar, Ambernath, Badlapur, Mira Road, Bhayandar, Vasai, and Virar.',
    dispatchHubName: 'Henotic Diagnostics Thane Vascular Doppler Hub',
    dispatchHubLocality: 'Majiwada / Naupada, Thane West',
    dispatchHubPincode: '400601',
    coldChainEta: 'Urgent DVT: 15–30 min · MD report 25–45 min',
    corridorSummary:
      'Direct vascular suite scheduling across Thane via Eastern Express Highway, Ghodbunder Road, and Thane–Belapur Road with same-day digital PDF reporting.',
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
      'Partner-anchored Color Doppler, Carotid, Renal, Lower/Upper Limb Arterial & Venous, Varicose Reflux, Urgent DVT & Obstetric Doppler serving Bavdhan, Baner, Wakad, Hinjewadi, Aundh, Kothrud, Shivajinagar, Viman Nagar, Kharadi, Hadapsar, Kondhwa, and PCMC.',
    dispatchHubName: 'Henotic Diagnostics Pune & PCMC Vascular Partner Network',
    dispatchHubLocality: 'Baner / Pimple Saudagar / Kharadi, Pune',
    dispatchHubPincode: '411045',
    coldChainEta: 'Same-day slot · MD report 25–45 min',
    corridorSummary:
      'Coordinated across Pune & PCMC via NH 48, Mumbai–Pune Expressway, Paud Road, Baner–Wakad Link, Nagar Road, and Solapur Highway to verified in-city Color Doppler suites.',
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
      'Regional Color Doppler, Carotid, Renal, Limb Arterial/Venous, Urgent DVT & Obstetric Doppler access serving Karjat, Neral, Pen, Alibag, Khopoli, Khalapur, Roha, Uran, Mangaon, Mahad, Rasayani, and surrounding Raigad towns.',
    dispatchHubName: 'Henotic Diagnostics Panvel / Kharghar Regional Vascular Hub',
    dispatchHubLocality: 'Sector 15, Kharghar / Panvel, Raigad Corridor',
    dispatchHubPincode: '410210',
    coldChainEta: 'Same-day slot · MD report 25–45 min',
    corridorSummary:
      'Connected via NH 66 Mumbai–Goa Highway, Old Mumbai–Pune Highway (NH 48), and Konkan/Central rail corridors to our Sector 15 Kharghar flagship vascular suite and Raigad partner centers.',
    isComposite: false,
    isSitemapShard: true,
  },
];

export const DOPPLER_SITEMAP_REGIONS = DOPPLER_MACRO_REGIONS.filter((hub) => hub.isSitemapShard);

const MACRO_BY_SLUG = new Map(DOPPLER_MACRO_REGIONS.map((hub) => [hub.slug, hub]));

/**
 * Legacy region / city aliases -> 4th-level canonical Doppler macro-hub slug (301 redirect).
 */
export const DOPPLER_LOCATION_ALIASES: Record<string, string> = {
  'pune-city': 'pune',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'mumbai-suburban': 'thane',
};

export function getDopplerMacroRegion(slug: string): DopplerMacroRegion | undefined {
  return MACRO_BY_SLUG.get(slug.toLowerCase());
}

export function getDopplerMacroRegionForLocality(
  loc: Pick<LocationItem, 'region'>,
): DopplerMacroRegion {
  const match = DOPPLER_MACRO_REGIONS.find(
    (hub) => !hub.isComposite && hub.legacyRegionKeys.includes(loc.region),
  );
  return match ?? DOPPLER_MACRO_REGIONS[5]; // navi-mumbai flagship fallback
}

/** Deduplicated list of all 349 canonical indexable Maharashtra localities. */
export function getAllCanonicalDopplerLocalities(): LocationItem[] {
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const loc of LOCATION_DATABASE) {
    if (loc.region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(loc.slug)) continue;
    if (loc.slug in DOPPLER_LOCATION_ALIASES) continue;
    if (seen.has(loc.slug)) continue;
    seen.add(loc.slug);
    out.push(loc);
  }
  return out;
}

/** Full locality list including alias records (for llms-full.txt & catalog reporting). */
export function getAllDoppler350Localities(): LocationItem[] {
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
  getAllCanonicalDopplerLocalities().map((loc) => [loc.slug.toLowerCase(), loc]),
);

export function getCanonicalDopplerLocality(slug: string): LocationItem | undefined {
  return LOCALITY_BY_SLUG.get(slug.toLowerCase());
}

export function getDopplerLocalitiesForShard(shardSlug: string): LocationItem[] {
  const macro = getDopplerMacroRegion(shardSlug);
  if (!macro || macro.isComposite) return [];
  const seen = new Set<string>();
  const out: LocationItem[] = [];
  for (const legacyKey of macro.legacyRegionKeys) {
    const slugs = REGION_LOCATIONS[legacyKey] ?? [];
    for (const rawSlug of slugs) {
      const slug = rawSlug.toLowerCase();
      if (legacyKey === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(slug)) continue;
      if (slug in DOPPLER_LOCATION_ALIASES) continue;
      if (seen.has(slug)) continue;
      const loc = LOCALITY_BY_SLUG.get(slug);
      if (!loc) continue;
      seen.add(slug);
      out.push(loc);
    }
  }
  return out;
}
