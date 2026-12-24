import type { FertilityPageData } from '@/config/womens-fertility';
import type { FertilityHubLogistics } from '@/lib/pseo/haversine-hub';
import { buildFertilityPillarSchema, type BreadcrumbItem } from '@/lib/pseo/schema-graph';

interface FertilitySchemaProps {
  data: FertilityPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: FertilityHubLogistics;
}

export default function FertilitySchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: FertilitySchemaProps) {
  const schema = buildFertilityPillarSchema({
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
