import { GENERIC_SILO_CATEGORIES, GENERIC_SILO_CATEGORY_SLUGS } from './categories';
import { STATIC_GENERIC_SILO_GUIDES } from './guides';
import { GENERIC_SILO_SERVICES_PART_1 } from './services-part1';
import { GENERIC_SILO_SERVICES_PART_2 } from './services-part2';
import type {
  GenericSiloCategoryConfig,
  GenericSiloCategorySlug,
  GenericSiloComparisonGuide,
  GenericSiloServiceProfile,
} from './types';

export * from './types';
export { GENERIC_SILO_CATEGORIES, GENERIC_SILO_CATEGORY_SLUGS, STATIC_GENERIC_SILO_GUIDES };

export const GENERIC_SILO_SERVICES: GenericSiloServiceProfile[] = [
  ...GENERIC_SILO_SERVICES_PART_1,
  ...GENERIC_SILO_SERVICES_PART_2,
];

const SERVICE_MAP = new Map<string, GenericSiloServiceProfile>(
  GENERIC_SILO_SERVICES.map((s) => [s.slug.toLowerCase(), s]),
);

const GUIDE_MAP = new Map<string, GenericSiloComparisonGuide>(
  STATIC_GENERIC_SILO_GUIDES.map((g) => [g.slug.toLowerCase(), g]),
);

export function getGenericSiloCategory(slug: string): GenericSiloCategoryConfig | undefined {
  return GENERIC_SILO_CATEGORIES[slug.toLowerCase() as GenericSiloCategorySlug];
}

export function getGenericSiloService(slug: string): GenericSiloServiceProfile | undefined {
  return SERVICE_MAP.get(slug.toLowerCase());
}

export function getGenericSiloServicesForCategory(
  categorySlug: GenericSiloCategorySlug | 'genetic-testing',
): GenericSiloServiceProfile[] {
  return GENERIC_SILO_SERVICES.filter((s) => s.category === categorySlug);
}

export function getGenericSiloGuideBySlug(slug: string): GenericSiloComparisonGuide | undefined {
  return GUIDE_MAP.get(slug.toLowerCase());
}
