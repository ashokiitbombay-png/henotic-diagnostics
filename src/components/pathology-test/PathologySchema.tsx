import type { PathologyPageData } from '@/config/pathology-test';
import type { PathologyHubLogistics } from '@/lib/pseo/haversine-hub';
import { buildPathologyPillarSchema, type BreadcrumbItem } from '@/lib/pseo/schema-graph';

interface PathologySchemaProps {
  data: PathologyPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: PathologyHubLogistics;
}

export default function PathologySchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: PathologySchemaProps) {
  const schema = buildPathologyPillarSchema({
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
