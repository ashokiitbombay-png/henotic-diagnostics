import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categoryExists, getCategorySlugs, getGenericCategoryDef } from '@/lib/pseo/engine';
import { getSiloDef } from '@/components/silos/registry';
import GenericCategoryHub, {
  GenericServicesGrid,
  buildGenericCategoryMetadata,
} from '@/components/silos/generic/category-hub';
import { getCategoryLabel } from '@/lib/pseo/urls';
import { getRouteStatus } from '@/lib/queries/published-pages';

/**
 * L2 Category Silo Hub — `/services/[category]`.
 * Unified engine: 14 dedicated silos render their original hub module; generic
 * categories render the shared category hub. Silos that also own generic services
 * (Genetic Testing) append a "More tests" grid so every L3 page stays ≤ 3 clicks deep.
 */
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const silo = getSiloDef(category);
  if (silo) return (await silo.hub()).metadata;
  const def = getGenericCategoryDef(category);
  return def ? buildGenericCategoryMetadata(def) : {};
}

export default async function CategoryHubPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!categoryExists(category) || getRouteStatus(category) !== 'published') notFound();

  const silo = getSiloDef(category);
  const generic = getGenericCategoryDef(category);

  if (silo) {
    const { default: SiloHub } = await silo.hub();
    return (
      <>
        <SiloHub />
        {generic && generic.services.length > 0 && (
          <div className="bg-slate-50">
            <GenericServicesGrid def={generic} heading={`More ${getCategoryLabel(category)} Services`} />
          </div>
        )}
      </>
    );
  }

  return <GenericCategoryHub def={generic!} />;
}
