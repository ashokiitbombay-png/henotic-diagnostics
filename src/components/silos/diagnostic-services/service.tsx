/**
 * diagnostic-services silo — service module (moved from src/app/services/diagnostic-services during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `diagnosticSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DIAGNOSTIC_CORE_PILLAR_SLUGS,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  isDiagnosticPillarSlug,
} from '@/config/diagnostic-center';
import { getDiagnosticPageData } from '@/lib/payload/diagnostic-services';
import DiagnosticAuthorityPage, {
  buildDiagnosticMetadata,
} from '@/components/diagnostic-center/DiagnosticAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return DIAGNOSTIC_CORE_PILLAR_SLUGS.map((diagnosticSlug) => ({ diagnosticSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ diagnosticSlug: string }>;
}): Promise<Metadata> {
  const { diagnosticSlug } = await params;
  if (!isDiagnosticPillarSlug(diagnosticSlug)) notFound();

  const data = await getDiagnosticPageData(diagnosticSlug);
  if (!data) notFound();

  return buildDiagnosticMetadata(data, {
    canonicalUrl: `${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${diagnosticSlug}`,
    index: true,
  });
}

export default async function DiagnosticPillarPage({
  params,
}: {
  params: Promise<{ diagnosticSlug: string }>;
}) {
  const { diagnosticSlug } = await params;
  if (!isDiagnosticPillarSlug(diagnosticSlug)) notFound();

  const data = await getDiagnosticPageData(diagnosticSlug);
  if (!data) notFound();

  return (
    <DiagnosticAuthorityPage
      data={data}
      basePath={DIAGNOSTIC_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${DIAGNOSTIC_SILO_BASE_PATH}/${diagnosticSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Diagnostic Services', url: DIAGNOSTIC_SILO_BASE_PATH },
        {
          name: data.page.keyword,
          url: `${DIAGNOSTIC_SILO_BASE_PATH}/${diagnosticSlug}`,
        },
      ]}
      showRegionDirectory={diagnosticSlug === PRIMARY_DIAGNOSTIC_SLUG}
    />
  );
}
