import type { DopplerPageData } from '@/config/doppler-scan';
import type { DopplerHubLogistics } from '@/lib/pseo/haversine-hub';
import {
  buildDopplerPillarSchema,
  safeJsonLd,
  type BreadcrumbItem,
} from '@/lib/pseo/schema-graph';

interface DopplerSchemaProps {
  data: DopplerPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: DopplerHubLogistics;
}

export default function DopplerSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: DopplerSchemaProps) {
  const schema = buildDopplerPillarSchema({
    data,
    canonicalUrl,
    breadcrumbs,
    logistics,
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}
