import { Metadata } from 'next';
import React from "react";
import { notFound } from 'next/navigation';
import ServiceTemplate from '@/templates/ServiceTemplate';
import { getService } from '@/lib/wordpress/getService';
import { formatSlug } from '@/lib/utils';
import { isValidServiceSlug } from '@/lib/seo/slug-validator';
import { isHealthCheckupService } from '@/config/health-packages';
import { getHeroImageForService } from '@/config/services';
import { isHealthCheckupAuthoritySlug } from '@/config/health-checkup';
import { getHealthCheckupPageData } from '@/lib/payload/health-checkups';
import HealthCheckupAuthorityPage, { buildHealthCheckupMetadata } from '@/components/health-checkup/HealthCheckupAuthorityPage';
import { isNiptService } from '@/config/nipt-test';
import { getNiptPageData } from '@/lib/payload/nipt-tests';
import NiptAuthorityPage, { buildNiptMetadata } from '@/components/nipt-test/NiptAuthorityPage';
import { isDexaService } from '@/config/dexa-scan';
import { getDexaPageData } from '@/lib/payload/dexa-scans';
import DexaAuthorityPage, { buildDexaMetadata } from '@/components/dexa-scan/DexaAuthorityPage';
import { isAllergyService } from '@/config/allergy-test';
import { getAllergyPageData } from '@/lib/payload/allergy-tests';
import AllergyAuthorityPage, { buildAllergyMetadata } from '@/components/allergy-test/AllergyAuthorityPage';
import { isLiquidBiopsyService } from '@/config/liquid-biopsy';
import { getLiquidBiopsyPageData } from '@/lib/payload/liquid-biopsy';
import LiquidBiopsyAuthorityPage, { buildLiquidBiopsyMetadata } from '@/components/liquid-biopsy/LiquidBiopsyAuthorityPage';
import { isWesService } from '@/config/wes-test';
import { getWesPageData } from '@/lib/payload/wes-tests';
import WesAuthorityPage, { buildWesMetadata } from '@/components/wes-test/WesAuthorityPage';
import { buildRobotsMetadata, getL1IndexingDirective } from '@/lib/seo/indexing-policy';

export const revalidate = 604800; // 7 days cache revalidation

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const resolvedParams = await params;

  // 🧬 NIPT prenatal genetic screening authority pages (20 slugs + synonyms)
  if (isNiptService(resolvedParams.service)) {
    const niptData = await getNiptPageData(resolvedParams.service);
    if (niptData) return buildNiptMetadata(niptData);
  }

  // 🦴 DEXA Bone Density & Osteoporosis authority pages (47 slugs)
  if (isDexaService(resolvedParams.service)) {
    const dexaData = await getDexaPageData(resolvedParams.service);
    if (dexaData) return buildDexaMetadata(dexaData);
  }

  // 🧪 Allergy Testing & Specific IgE authority pages (12 slugs)
  if (isAllergyService(resolvedParams.service)) {
    const allergyData = await getAllergyPageData(resolvedParams.service);
    if (allergyData) return buildAllergyMetadata(allergyData);
  }

  // 🧬 Liquid Biopsy NGS & ctDNA Oncology authority pages (16 slugs)
  if (isLiquidBiopsyService(resolvedParams.service)) {
    const lbData = await getLiquidBiopsyPageData(resolvedParams.service);
    if (lbData) return buildLiquidBiopsyMetadata(lbData);
  }

  // 🧬 Whole Exome Sequencing (WES) & Clinical Exome authority pages (5 pillars)
  if (isWesService(resolvedParams.service)) {
    const wesDirective = getL1IndexingDirective(resolvedParams.service);
    const wesData = await getWesPageData(resolvedParams.service);
    if (wesData) {
      return buildWesMetadata(wesData, {
        canonicalUrl: wesDirective.canonicalUrl,
        index: wesDirective.index,
      });
    }
  }

  const directive = getL1IndexingDirective(resolvedParams.service);

  // 🩺 Health checkup authority pages (26 slugs) — Payload CMS-driven metadata
  if (isHealthCheckupAuthoritySlug(resolvedParams.service)) {
    const data = await getHealthCheckupPageData(resolvedParams.service);
    if (data) {
      const baseMeta = buildHealthCheckupMetadata(data);
      return {
        ...baseMeta,
        alternates: { canonical: directive.canonicalUrl },
        robots: buildRobotsMetadata(directive.index),
      };
    }
  }

  const serviceName = formatSlug(resolvedParams.service);
  const heroImage = getHeroImageForService(resolvedParams.service);

  return {
    title: `Best ${serviceName} | Book Online | Henotic Diagnostics`,
    description: isHealthCheckupService(resolvedParams.service)
      ? `Book comprehensive ${serviceName} packages at Henotic Diagnostics. Up to 63% off on 17 certified profiles with NABL-accredited pathology, 24/7 home blood sample pickup, and same-day digital reports.`
      : `Looking for a reliable ${serviceName}? Henotic Diagnostics offers highly accurate, NABL-accredited diagnostic services with state-of-the-art technology. Same-day reports available.`,
    robots: buildRobotsMetadata(directive.index),
    alternates: {
      canonical: directive.canonicalUrl
    },
    openGraph: {
      title: `${serviceName} — Henotic Diagnostics`,
      description: `Book ${serviceName} at Henotic Diagnostics. NABL certified, same-day reports, 24/7 availability.`,
      url: directive.canonicalUrl,
      images: [{
        url: heroImage,
        width: 1200,
        height: 630,
        alt: `${serviceName} at Henotic Diagnostics`,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${serviceName} — Henotic Diagnostics`,
      images: [heroImage],
    },
  };
} 

import { getServicePriorities } from '@/lib/seo/build-priorities';

// Pre-render top priority services at build time from the ISR manifest.
// Remaining 490k+ services render on-demand via ISR (dynamicParams = true).
export async function generateStaticParams() {
  return getServicePriorities();
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const resolvedParams = await params;

  // Slug validation: prevent CDN cache pollution from invalid URLs
  if (!isValidServiceSlug(resolvedParams.service)) {
    notFound();
  }

  // 🧬 NIPT prenatal genetic screening authority pages
  if (isNiptService(resolvedParams.service)) {
    const niptData = await getNiptPageData(resolvedParams.service);
    if (niptData) return <NiptAuthorityPage data={niptData} showRegionDirectory />;
  }

  // 🦴 DEXA Bone Density & Osteoporosis authority pages (47 slugs — no PartnerCenters on L1)
  if (isDexaService(resolvedParams.service)) {
    const dexaData = await getDexaPageData(resolvedParams.service);
    if (dexaData) return <DexaAuthorityPage data={dexaData} showRegionDirectory />;
  }

  // 🧪 Allergy Testing & Specific IgE authority pages (12 slugs — no PartnerCenters on L1)
  if (isAllergyService(resolvedParams.service)) {
    const allergyData = await getAllergyPageData(resolvedParams.service);
    if (allergyData) return <AllergyAuthorityPage data={allergyData} showRegionDirectory />;
  }

  // 🧬 Liquid Biopsy NGS & ctDNA Oncology authority pages (16 slugs — no PartnerCenters on L1)
  if (isLiquidBiopsyService(resolvedParams.service)) {
    const lbData = await getLiquidBiopsyPageData(resolvedParams.service);
    if (lbData) return <LiquidBiopsyAuthorityPage data={lbData} showRegionDirectory />;
  }

  // 🧬 Whole Exome Sequencing (WES) & Clinical Exome authority pages (5 pillars)
  if (isWesService(resolvedParams.service)) {
    const wesData = await getWesPageData(resolvedParams.service);
    if (wesData) {
      const wesDirective = getL1IndexingDirective(resolvedParams.service);
      return (
        <WesAuthorityPage
          data={wesData}
          basePath="/services"
          canonicalUrl={wesDirective.canonicalUrl}
          customBreadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services' },
            { name: wesData.page.keyword, url: `/services/${resolvedParams.service}` },
          ]}
          showRegionDirectory
        />
      );
    }
  }

  // 🩺 Health checkup authority pages (26 slugs) — dedicated template with
  // Payload CMS content + static fallback. All other services unchanged.
  if (isHealthCheckupAuthoritySlug(resolvedParams.service)) {
    const data = await getHealthCheckupPageData(resolvedParams.service);
    if (data) return <HealthCheckupAuthorityPage data={data} />;
  }

  let wpContent: any = null;
  let wpTitle: string = formatSlug(resolvedParams.service);

  try {
    const serviceData = await getService(resolvedParams.service);
    if (serviceData) {
      wpContent = serviceData.content;
      wpTitle = serviceData.title || wpTitle;
    }
  } catch (error) {
    console.error("Failed to fetch WordPress content:", error);
  }

  return (
    <ServiceTemplate 
      service={resolvedParams.service}
      content={wpContent}
      formattedService={wpTitle}
    />
  );
}
