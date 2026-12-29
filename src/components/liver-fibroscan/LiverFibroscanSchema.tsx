import {
  buildLiverPageSchemaGraph,
  safeJsonLd,
  type BreadcrumbItem,
} from '@/lib/pseo/schema-graph';
import type { LiverHubLogistics } from '@/lib/pseo/haversine-hub';
import type { LiverPageData } from '@/config/liver-fibroscan';

interface LiverFibroscanSchemaProps {
  data: LiverPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: LiverHubLogistics;
}

export default function LiverFibroscanSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: LiverFibroscanSchemaProps) {
  const schema = buildLiverPageSchemaGraph({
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
