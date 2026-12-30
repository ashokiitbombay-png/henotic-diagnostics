/**
 * Safe, conflict-free BreadcrumbList JSON-LD generator for Next.js App Router.
 * Always begins at Position 1 (`Home` -> `https://www.henoticdiagnostics.com/`),
 * emits canonical HTTPS URLs, deduplicates consecutive identical URLs, and
 * serializes with `<` escaped as `\u003c`.
 */
import { SITE_URL, serializeJsonLd } from '@/lib/schema/globalSchema';

export { serializeJsonLd };

export interface BreadcrumbInputItem {
  name: string;
  path: string;
}

export interface BreadcrumbListItem {
  '@type': 'ListItem';
  position: number;
  name: string;
  item: string;
}

export interface BreadcrumbListSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: BreadcrumbListItem[];
}

const DEFAULT_SEGMENT_LABELS: Readonly<Record<string, string>> = {
  services: 'Services',
  'diagnostic-services': 'Diagnostic Services',
  'medical-imaging-center': 'Medical Imaging Center',
  'diagnostic-lab': 'Diagnostic Lab',
  'pathology-lab': 'Pathology Lab',
  'radiology-center': 'Radiology Center',
  'liver-health': 'Liver Health',
  'liver-fibrosis-assessment': 'Liver Fibrosis Assessment',
  'liver-fibroscan': 'Liver FibroScan',
  'navi-mumbai': 'Navi Mumbai',
  'south-mumbai': 'South Mumbai',
  'central-suburbs-mumbai': 'Central Suburbs Mumbai',
  'western-suburbs-mumbai': 'Western Suburbs Mumbai',
  'eastern-suburbs-mumbai': 'Eastern Suburbs Mumbai',
  conditions: 'Medical Conditions',
  gallery: 'Facility Gallery',
  reports: 'Download Reports',
  sitemap: 'Sitemap',
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  'refund-policy': 'Refund Policy',
  'cancellation-policy': 'Cancellation Policy',
  'delivery-policy': 'Report Delivery Policy',
  'grievance-policy': 'Grievance Redressal Policy',
  'medical-disclaimer': 'Medical Disclaimer',
  'pay-online': 'Pay Online',
  'about-us': 'About Us',
};

const ACRONYM_MAP: Readonly<Record<string, string>> = {
  mri: 'MRI',
  ct: 'CT',
  hrct: 'HRCT',
  pet: 'PET',
  usg: 'USG',
  ecg: 'ECG',
  tmt: 'TMT',
  nipt: 'NIPT',
  wes: 'WES',
  dexa: 'DEXA',
  bmd: 'BMD',
  cbc: 'CBC',
  hba1c: 'HbA1c',
  pns: 'PNS',
  kub: 'KUB',
  hsg: 'HSG',
  ssg: 'SSG',
  fnac: 'FNAC',
  ffr: 'FFR',
  ifr: 'iFR',
  oct: 'OCT',
  cbd: 'CBD',
  midc: 'MIDC',
};

function stripQueryAndHash(raw: string): string {
  return raw.split('#')[0].split('?')[0].trim();
}

export function normalizeCanonicalUrl(rawPath: string): string {
  const cleaned = stripQueryAndHash(rawPath);
  if (!cleaned || cleaned === '/') {
    return `${SITE_URL}/`;
  }
  if (/^https?:\/\//i.test(cleaned)) {
    const parsed = new URL(cleaned);
    const normalizedPathname =
      parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin.replace(/^http:\/\//i, 'https://')}${normalizedPathname}`;
  }
  const withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const withoutTrailing = withLeadingSlash === '/' ? '/' : withLeadingSlash.replace(/\/+$/, '');
  return `${SITE_URL}${withoutTrailing}`;
}

export function formatBreadcrumbSegment(segment: string): string {
  const lower = segment.toLowerCase();
  if (DEFAULT_SEGMENT_LABELS[lower]) {
    return DEFAULT_SEGMENT_LABELS[lower];
  }
  return segment
    .split('-')
    .filter(Boolean)
    .map((part) => {
      const partLower = part.toLowerCase();
      if (ACRONYM_MAP[partLower]) return ACRONYM_MAP[partLower];
      return partLower.charAt(0).toUpperCase() + partLower.slice(1);
    })
    .join(' ');
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbInputItem[]): BreadcrumbListSchema {
  const homeUrl = `${SITE_URL}/`;
  const normalized: Array<{ name: string; item: string }> = [
    { name: 'Home', item: homeUrl },
  ];

  for (const entry of items) {
    const itemUrl = normalizeCanonicalUrl(entry.path);
    const prev = normalized[normalized.length - 1];
    if (prev && prev.item === itemUrl) {
      continue;
    }
    const label = entry.name.trim();
    if (!label) continue;
    normalized.push({ name: label, item: itemUrl });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: normalized.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function buildBreadcrumbFromPathname(
  pathname: string,
  customLabels?: Readonly<Record<string, string>>,
): BreadcrumbListSchema {
  const clean = stripQueryAndHash(pathname);
  const segments = clean.split('/').filter(Boolean);
  const items: BreadcrumbInputItem[] = [];

  let cumulative = '';
  for (const segment of segments) {
    cumulative += `/${segment}`;
    const label =
      customLabels?.[segment] ??
      customLabels?.[cumulative] ??
      DEFAULT_SEGMENT_LABELS[segment.toLowerCase()] ??
      formatBreadcrumbSegment(segment);
    items.push({ name: label, path: cumulative });
  }

  return buildBreadcrumbJsonLd(items);
}
