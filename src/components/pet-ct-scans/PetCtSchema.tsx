import { buildPetCtPillarSchemaGraph, safeJsonLd, type BreadcrumbItem } from '@/lib/pseo/schema-graph';
import type { PetCtHubLogistics } from '@/lib/pseo/haversine-hub';
import type { PetCtPageData } from '@/config/pet-ct-scans';

interface PetCtSchemaProps {
  data: PetCtPageData;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  logistics?: PetCtHubLogistics;
}

export default function PetCtSchema({
  data,
  canonicalUrl,
  breadcrumbs,
  logistics,
}: PetCtSchemaProps) {
  const schema = buildPetCtPillarSchemaGraph({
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
