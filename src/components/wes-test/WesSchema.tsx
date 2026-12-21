import type { WesPageData } from '@/config/wes-test';
import {
  buildWesPillarOrLocalSchema,
  safeJsonLd,
  type BreadcrumbItem,
} from '@/lib/pseo/schema-graph';
import type { WesHubLogistics } from '@/lib/pseo/haversine-hub';

interface WesSchemaProps {
  data: WesPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: WesHubLogistics;
}

export default function WesSchema({ data, canonicalUrl, breadcrumbs, logistics }: WesSchemaProps) {
  const schema = buildWesPillarOrLocalSchema(data, { canonicalUrl, breadcrumbs, logistics });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}
