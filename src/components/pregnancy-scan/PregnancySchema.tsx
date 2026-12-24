import type { PregnancyPageData } from '@/config/pregnancy-scan';
import type { PregnancyHubLogistics } from '@/lib/pseo/haversine-hub';
import {
  buildPregnancyPillarSchema,
  safeJsonLd,
  type BreadcrumbItem,
} from '@/lib/pseo/schema-graph';

interface PregnancySchemaProps {
  data: PregnancyPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: PregnancyHubLogistics;
}

export default function PregnancySchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: PregnancySchemaProps) {
  const schema = buildPregnancyPillarSchema({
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
