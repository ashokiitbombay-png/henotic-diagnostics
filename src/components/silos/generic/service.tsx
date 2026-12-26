/**
 * Generic L3 service pillar (`/services/{category}/{service}`) for non-silo categories.
 * Carries the content & template of the retired flat `/services/[service]` route
 * (WordPress clinical copy rendered through ServiceTemplate).
 */
import React from 'react';
import type { Metadata } from 'next';
import ServiceTemplate from '@/templates/ServiceTemplate';
import { getService } from '@/lib/wordpress/getService';
import { formatSlug } from '@/lib/utils';
import { isHealthCheckupService } from '@/config/health-packages';
import { getHeroImageForService } from '@/config/services';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';
import { absoluteUrl, servicePath } from '@/lib/pseo/urls';

export function buildGenericServiceMetadata(service: string): Metadata {
  const canonical = absoluteUrl(servicePath(service));
  const serviceName = formatSlug(service);
  const heroImage = getHeroImageForService(service);

  return {
    title: `Best ${serviceName} | Book Online | Henotic Diagnostics`,
    description: isHealthCheckupService(service)
      ? `Book comprehensive ${serviceName} packages at Henotic Diagnostics. Up to 63% off on 17 certified profiles with NABL-accredited pathology, 24/7 home blood sample pickup, and same-day digital reports.`
      : `Looking for a reliable ${serviceName}? Henotic Diagnostics offers highly accurate, NABL-accredited diagnostic services with state-of-the-art technology. Same-day reports available.`,
    robots: buildRobotsMetadata(true),
    alternates: { canonical },
    openGraph: {
      title: `${serviceName} — Henotic Diagnostics`,
      description: `Book ${serviceName} at Henotic Diagnostics. NABL certified, same-day reports, 24/7 availability.`,
      url: canonical,
      images: [{ url: heroImage, width: 1200, height: 630, alt: `${serviceName} at Henotic Diagnostics` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${serviceName} — Henotic Diagnostics`,
      images: [heroImage],
    },
  };
}

export default async function GenericServicePage({ service }: { service: string }) {
  let wpContent: unknown = null;
  let wpTitle: string = formatSlug(service);

  try {
    const serviceData = await getService(service);
    if (serviceData) {
      wpContent = serviceData.content;
      wpTitle = serviceData.title || wpTitle;
    }
  } catch (error) {
    console.error('Failed to fetch WordPress content:', error);
  }

  return (
    <ServiceTemplate
      service={service}
      content={wpContent as React.ComponentProps<typeof ServiceTemplate>['content']}
      formattedService={wpTitle}
    />
  );
}
