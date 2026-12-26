/**
 * health-checkups silo — service module (moved from src/app/services/health-checkups during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `healthCheckupSlug` / `locationSlug`.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  HEALTH_CHECKUP_CORE_PILLAR_SLUGS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  isHealthCheckupPillarSlug,
} from '@/config/health-checkup';
import { getHealthCheckupPageData } from '@/lib/payload/health-checkups';
import HealthCheckupAuthorityPage, {
  buildHealthCheckupMetadata,
} from '@/components/health-checkup/HealthCheckupAuthorityPage';

const BASE_URL = 'https://www.henoticdiagnostics.com';

export async function generateStaticParams() {
  return HEALTH_CHECKUP_CORE_PILLAR_SLUGS.map((healthCheckupSlug) => ({ healthCheckupSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ healthCheckupSlug: string }>;
}): Promise<Metadata> {
  const { healthCheckupSlug } = await params;
  if (!isHealthCheckupPillarSlug(healthCheckupSlug)) notFound();

  const data = await getHealthCheckupPageData(healthCheckupSlug);
  if (!data) notFound();

  return buildHealthCheckupMetadata(data, {
    canonicalUrl: `${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${healthCheckupSlug}`,
    isIndexable: true,
  });
}

export default async function HealthCheckupPillarPage({
  params,
}: {
  params: Promise<{ healthCheckupSlug: string }>;
}) {
  const { healthCheckupSlug } = await params;
  if (!isHealthCheckupPillarSlug(healthCheckupSlug)) notFound();

  const data = await getHealthCheckupPageData(healthCheckupSlug);
  if (!data) notFound();

  return (
    <HealthCheckupAuthorityPage
      data={data}
      basePath={HEALTH_CHECKUP_SILO_BASE_PATH}
      canonicalUrl={`${BASE_URL}${HEALTH_CHECKUP_SILO_BASE_PATH}/${healthCheckupSlug}`}
      customBreadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: 'Health Checkups', url: HEALTH_CHECKUP_SILO_BASE_PATH },
        { name: data.page.keyword, url: `${HEALTH_CHECKUP_SILO_BASE_PATH}/${healthCheckupSlug}` },
      ]}
      showRegionDirectory={healthCheckupSlug === PRIMARY_HEALTH_CHECKUP_SLUG}
    />
  );
}
