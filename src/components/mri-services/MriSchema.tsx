import { buildMriPillarSchemaGraph } from '@/lib/pseo/schema-graph';
import type { BreadcrumbItem } from '@/lib/pseo/schema-graph';
import type { MriHubLogistics } from '@/lib/pseo/haversine-hub';
import type { MriPageData } from '@/config/mri-services';

interface MriSchemaProps {
  data: MriPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: MriHubLogistics;
}

export default function MriSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: MriSchemaProps) {
  const schema = buildMriPillarSchemaGraph({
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
