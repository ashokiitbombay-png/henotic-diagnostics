import type { DiagnosticPageData } from '@/config/diagnostic-center';
import type { DiagnosticHubLogistics } from '@/lib/pseo/haversine-hub';
import {
  buildDiagnosticPillarSchema,
  safeJsonLd,
  type BreadcrumbItem,
} from '@/lib/pseo/schema-graph';

interface DiagnosticSchemaProps {
  data: DiagnosticPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: DiagnosticHubLogistics;
}

export default function DiagnosticSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: DiagnosticSchemaProps) {
  const schema = buildDiagnosticPillarSchema({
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
