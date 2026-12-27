import {
  buildInterventionalPageSchemaGraph,
  safeJsonLd,
  type BreadcrumbItem,
} from '@/lib/pseo/schema-graph';
import type { InterventionalHubLogistics } from '@/lib/pseo/haversine-hub';
import type { InterventionalPageData } from '@/config/interventional-cardiology';

interface InterventionalCardiologySchemaProps {
  data: InterventionalPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: InterventionalHubLogistics;
}

export default function InterventionalCardiologySchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: InterventionalCardiologySchemaProps) {
  const schema = buildInterventionalPageSchemaGraph({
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
