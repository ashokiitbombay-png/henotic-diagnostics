import { buildCtPillarSchemaGraph, type BreadcrumbItem } from '@/lib/pseo/schema-graph';
import type { CtHubLogistics } from '@/lib/pseo/haversine-hub';
import type { CtPageData } from '@/config/ct-scans';

interface CtSchemaProps {
  data: CtPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: CtHubLogistics;
}

export default function CtSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: CtSchemaProps) {
  const schema = buildCtPillarSchemaGraph({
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
