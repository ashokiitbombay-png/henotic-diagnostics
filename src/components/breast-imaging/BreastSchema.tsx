import type { BreastPageData } from '@/config/breast-imaging';
import type { BreastHubLogistics } from '@/lib/pseo/haversine-hub';
import { buildBreastPillarSchema, type BreadcrumbItem } from '@/lib/pseo/schema-graph';

interface BreastSchemaProps {
  data: BreastPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: BreastHubLogistics;
}

export default function BreastSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: BreastSchemaProps) {
  const schema = buildBreastPillarSchema({
    data,
    canonicalUrl,
    breadcrumbs,
    logistics,
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
