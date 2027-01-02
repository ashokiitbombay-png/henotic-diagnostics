/**
 * Unified silo registry for the henotic-pseo 5-level services engine.
 *
 * Each of the 15 dedicated physical silos keeps its original page modules (moved
 * verbatim from src/app/services/{silo}) and is loaded lazily per request so a
 * single dynamic route tree serves every category without bundling all silos into
 * every page. Non-silo categories are rendered by the generic adapter.
 */
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { GENERIC_CATEGORIES, type GenericCategoryDef, type SiloCategorySlug } from '@/config/taxonomy/generic-categories';
import { getSiloPrimaryServiceMap, isSiloCategory } from '@/lib/pseo/urls';

type RouteParams = Record<string, string>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- heterogeneous per-silo dynamic route param objects
type PageProps = { params: Promise<any> };

export interface SiloHubModule {
  default: () => ReactNode | Promise<ReactNode>;
  metadata: Metadata;
}
export interface SiloPageModule {
  default: (props: PageProps) => ReactNode | Promise<ReactNode>;
  generateMetadata: (props: PageProps) => Promise<Metadata>;
  generateStaticParams: () => Promise<RouteParams[]>;
}
export interface SiloOgModule {
  default: (props: PageProps) => Promise<Response>;
}

interface SiloDef {
  paramName: string;
  hub: () => Promise<SiloHubModule>;
  service: () => Promise<SiloPageModule>;
  location: () => Promise<SiloPageModule>;
  og: () => Promise<SiloOgModule>;
}

const SILOS: Record<SiloCategorySlug, SiloDef> = {
  'allergy-testing': {
    paramName: 'allergyTestSlug',
    hub: () => import('./allergy-testing/hub') as Promise<SiloHubModule>,
    service: () => import('./allergy-testing/service') as Promise<SiloPageModule>,
    location: () => import('./allergy-testing/location') as Promise<SiloPageModule>,
    og: () => import('./allergy-testing/og') as Promise<SiloOgModule>,
  },
  'bone-health': {
    paramName: 'dexaScanSlug',
    hub: () => import('./bone-health/hub') as Promise<SiloHubModule>,
    service: () => import('./bone-health/service') as Promise<SiloPageModule>,
    location: () => import('./bone-health/location') as Promise<SiloPageModule>,
    og: () => import('./bone-health/og') as Promise<SiloOgModule>,
  },
  'breast-imaging': {
    paramName: 'breastSlug',
    hub: () => import('./breast-imaging/hub') as Promise<SiloHubModule>,
    service: () => import('./breast-imaging/service') as Promise<SiloPageModule>,
    location: () => import('./breast-imaging/location') as Promise<SiloPageModule>,
    og: () => import('./breast-imaging/og') as Promise<SiloOgModule>,
  },
  'diagnostic-services': {
    paramName: 'diagnosticSlug',
    hub: () => import('./diagnostic-services/hub') as Promise<SiloHubModule>,
    service: () => import('./diagnostic-services/service') as Promise<SiloPageModule>,
    location: () => import('./diagnostic-services/location') as Promise<SiloPageModule>,
    og: () => import('./diagnostic-services/og') as Promise<SiloOgModule>,
  },
  'doppler-studies': {
    paramName: 'dopplerSlug',
    hub: () => import('./doppler-studies/hub') as Promise<SiloHubModule>,
    service: () => import('./doppler-studies/service') as Promise<SiloPageModule>,
    location: () => import('./doppler-studies/location') as Promise<SiloPageModule>,
    og: () => import('./doppler-studies/og') as Promise<SiloOgModule>,
  },
  'genetic-testing': {
    paramName: 'geneticTestSlug',
    hub: () => import('./genetic-testing/hub') as Promise<SiloHubModule>,
    service: () => import('./genetic-testing/service') as Promise<SiloPageModule>,
    location: () => import('./genetic-testing/location') as Promise<SiloPageModule>,
    og: () => import('./genetic-testing/og') as Promise<SiloOgModule>,
  },
  'health-checkups': {
    paramName: 'healthCheckupSlug',
    hub: () => import('./health-checkups/hub') as Promise<SiloHubModule>,
    service: () => import('./health-checkups/service') as Promise<SiloPageModule>,
    location: () => import('./health-checkups/location') as Promise<SiloPageModule>,
    og: () => import('./health-checkups/og') as Promise<SiloOgModule>,
  },
  'liquid-biopsy': {
    paramName: 'liquidBiopsySlug',
    hub: () => import('./liquid-biopsy/hub') as Promise<SiloHubModule>,
    service: () => import('./liquid-biopsy/service') as Promise<SiloPageModule>,
    location: () => import('./liquid-biopsy/location') as Promise<SiloPageModule>,
    og: () => import('./liquid-biopsy/og') as Promise<SiloOgModule>,
  },
  'mri-services': {
    paramName: 'mriSlug',
    hub: () => import('./mri-services/hub') as Promise<SiloHubModule>,
    service: () => import('./mri-services/service') as Promise<SiloPageModule>,
    location: () => import('./mri-services/location') as Promise<SiloPageModule>,
    og: () => import('./mri-services/og') as Promise<SiloOgModule>,
  },
  'pathology-lab-tests': {
    paramName: 'pathologySlug',
    hub: () => import('./pathology-lab-tests/hub') as Promise<SiloHubModule>,
    service: () => import('./pathology-lab-tests/service') as Promise<SiloPageModule>,
    location: () => import('./pathology-lab-tests/location') as Promise<SiloPageModule>,
    og: () => import('./pathology-lab-tests/og') as Promise<SiloOgModule>,
  },
  'pregnancy-fetal-medicine': {
    paramName: 'pregnancySlug',
    hub: () => import('./pregnancy-fetal-medicine/hub') as Promise<SiloHubModule>,
    service: () => import('./pregnancy-fetal-medicine/service') as Promise<SiloPageModule>,
    location: () => import('./pregnancy-fetal-medicine/location') as Promise<SiloPageModule>,
    og: () => import('./pregnancy-fetal-medicine/og') as Promise<SiloOgModule>,
  },
  'prenatal-testing': {
    paramName: 'niptTestSlug',
    hub: () => import('./prenatal-testing/hub') as Promise<SiloHubModule>,
    service: () => import('./prenatal-testing/service') as Promise<SiloPageModule>,
    location: () => import('./prenatal-testing/location') as Promise<SiloPageModule>,
    og: () => import('./prenatal-testing/og') as Promise<SiloOgModule>,
  },
  'ultrasound-sonography': {
    paramName: 'ultrasoundSlug',
    hub: () => import('./ultrasound-sonography/hub') as Promise<SiloHubModule>,
    service: () => import('./ultrasound-sonography/service') as Promise<SiloPageModule>,
    location: () => import('./ultrasound-sonography/location') as Promise<SiloPageModule>,
    og: () => import('./ultrasound-sonography/og') as Promise<SiloOgModule>,
  },
  'womens-fertility': {
    paramName: 'fertilitySlug',
    hub: () => import('./womens-fertility/hub') as Promise<SiloHubModule>,
    service: () => import('./womens-fertility/service') as Promise<SiloPageModule>,
    location: () => import('./womens-fertility/location') as Promise<SiloPageModule>,
    og: () => import('./womens-fertility/og') as Promise<SiloOgModule>,
  },
  'ct-scans': {
    paramName: 'ctSlug',
    hub: () => import('./ct-scans/hub') as Promise<SiloHubModule>,
    service: () => import('./ct-scans/service') as Promise<SiloPageModule>,
    location: () => import('./ct-scans/location') as Promise<SiloPageModule>,
    og: () => import('./ct-scans/og') as Promise<SiloOgModule>,
  },
  'pet-ct-scans': {
    paramName: 'petSlug',
    hub: () => import('./pet-ct-scans/hub') as Promise<SiloHubModule>,
    service: () => import('./pet-ct-scans/service') as Promise<SiloPageModule>,
    location: () => import('./pet-ct-scans/location') as Promise<SiloPageModule>,
    og: () => import('./pet-ct-scans/og') as Promise<SiloOgModule>,
  },
};

export type SiloTemplateBlockType =
  | 'genetics'
  | 'pathology_allergy'
  | 'radiology_imaging'
  | 'nuclear_pet_ct';

/**
 * Maps every active category (15 dedicated silos + all generic categories)
 * to its verified-data clinical block type.
 */
export const CATEGORY_TEMPLATE_BLOCK_MAP: Record<string, SiloTemplateBlockType> = {
  'genetic-testing': 'genetics',
  'genomic-sequencing': 'genetics',
  'liquid-biopsy': 'genetics',
  'prenatal-testing': 'genetics',
  'allergy-testing': 'pathology_allergy',
  'pathology-lab-tests': 'pathology_allergy',
  'health-checkups': 'pathology_allergy',
  'microbiome-testing': 'pathology_allergy',
  'diagnostic-services': 'pathology_allergy',
  'bone-health': 'radiology_imaging',
  'breast-imaging': 'radiology_imaging',
  'doppler-studies': 'radiology_imaging',
  'mri-services': 'radiology_imaging',
  'mri-scans': 'radiology_imaging',
  'ct-scans': 'radiology_imaging',
  'pregnancy-fetal-medicine': 'radiology_imaging',
  'ultrasound-sonography': 'radiology_imaging',
  'womens-fertility': 'radiology_imaging',
  cardiology: 'radiology_imaging',
  'liver-tests': 'radiology_imaging',
  'urology-tests': 'radiology_imaging',
  'pet-ct-scans': 'nuclear_pet_ct',
};

export function getTemplateBlockForCategory(category: string): SiloTemplateBlockType {
  return CATEGORY_TEMPLATE_BLOCK_MAP[category.toLowerCase()] ?? 'pathology_allergy';
}

export function getSiloDef(category: string): SiloDef | undefined {
  return isSiloCategory(category) ? SILOS[category as SiloCategorySlug] : undefined;
}

/** Generic services attached to a category (pure generic categories + silo extensions). */
export function getGenericCategory(category: string): GenericCategoryDef | undefined {
  return GENERIC_CATEGORIES.find((c) => c.slug === category);
}

const pillarMemo = new Map<string, string[]>();

/** Canonical silo L3 pillar slugs (from the silo service module's static params). */
export async function getSiloPillars(category: string): Promise<string[]> {
  const cached = pillarMemo.get(category);
  if (cached) return cached;
  const def = getSiloDef(category);
  if (!def) return [];
  const mod = await def.service();
  const params = await mod.generateStaticParams();
  const pillars = params.map((p) => String(p[def.paramName]).toLowerCase());
  pillarMemo.set(category, pillars);
  return pillars;
}

/** Statically pre-rendered silo L4/L5 location params (macro-hubs + priority localities). */
export async function getSiloLocationStaticParams(
  category: string,
): Promise<Array<{ service: string; region?: string; location: string }>> {
  const def = getSiloDef(category);
  if (!def) return [];
  const mod = await def.location();
  const params = await mod.generateStaticParams();
  return params.map((p) => ({
    service: String(p[def.paramName]),
    region: p.regionSlug ? String(p.regionSlug) : undefined,
    location: String(p.locationSlug),
  }));
}

export function siloParams(
  category: string,
  service: string,
  location?: string,
  region?: string,
): Promise<RouteParams> {
  const def = getSiloDef(category)!;
  const params: RouteParams = { [def.paramName]: service };
  if (location !== undefined) params.locationSlug = location;
  if (region !== undefined) params.regionSlug = region;
  return Promise.resolve(params);
}

/** Silo primary L3 pillar (the primary silo service owning L4/L5 location pages). */
export function getSiloPrimaryService(category: string): string | undefined {
  return getSiloPrimaryServiceMap()[category];
}
