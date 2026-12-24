import type { UltrasoundPageData } from '@/config/ultrasound-scan';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import { buildUltrasoundPillarSchema, safeJsonLd } from '@/lib/pseo/schema-graph';
import type { UltrasoundHubLogistics } from '@/lib/pseo/haversine-hub';

export default function UltrasoundSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: {
  data: UltrasoundPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: UltrasoundHubLogistics;
}) {
  const schema = buildUltrasoundPillarSchema(data, canonicalUrl, breadcrumbs, logistics);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}
