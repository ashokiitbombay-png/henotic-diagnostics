import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { services } from '@/config/services';
import { REGION_LOCATIONS, REGION_NAMES } from '@/config/locations';
import { SERVICE_CATEGORIES } from '@/config/categories';
import { GMC_PRODUCTS } from '@/config/gmc-products';
import { formatSlug } from '@/lib/utils';
import {
  STATIC_GENETIC_GUIDES,
  STATIC_WES_PAGES,
  WES_MACRO_REGIONS,
  isWesPillarSlug,
} from '@/config/wes-test';
import {
  ALLERGY_MACRO_REGIONS,
  ALLERGY_SILO_BASE_PATH,
  PRIMARY_ALLERGY_SLUG,
  STATIC_ALLERGY_GUIDES,
  STATIC_ALLERGY_PAGES,
  isAllergyPillarSlug,
} from '@/config/allergy-test';
import {
  NIPT_MACRO_REGIONS,
  NIPT_SILO_BASE_PATH,
  PRIMARY_NIPT_SLUG,
  STATIC_NIPT_GUIDES,
  STATIC_NIPT_PAGES,
  isNiptPillarSlug,
} from '@/config/nipt-test';
import {
  DEXA_MACRO_REGIONS,
  DEXA_SILO_BASE_PATH,
  PRIMARY_DEXA_SLUG,
  STATIC_DEXA_GUIDES,
  STATIC_DEXA_PAGES,
  isDexaPillarSlug,
} from '@/config/dexa-scan';
import {
  LIQUID_BIOPSY_MACRO_REGIONS,
  LIQUID_BIOPSY_SILO_BASE_PATH,
  PRIMARY_LIQUID_BIOPSY_SLUG,
  STATIC_LIQUID_BIOPSY_GUIDES,
  STATIC_LIQUID_BIOPSY_PAGES,
  isLiquidBiopsyPillarSlug,
} from '@/config/liquid-biopsy';
import {
  HEALTH_CHECKUP_MACRO_REGIONS,
  HEALTH_CHECKUP_SILO_BASE_PATH,
  PRIMARY_HEALTH_CHECKUP_SLUG,
  STATIC_HEALTH_CHECKUP_GUIDES,
  STATIC_HEALTH_CHECKUP_PAGES,
  isHealthCheckupPillarSlug,
} from '@/config/health-checkup';
import {
  PRIMARY_ULTRASOUND_SLUG,
  STATIC_ULTRASOUND_GUIDES,
  STATIC_ULTRASOUND_PAGES,
  ULTRASOUND_MACRO_REGIONS,
  ULTRASOUND_SILO_BASE_PATH,
  isUltrasoundPillarSlug,
} from '@/config/ultrasound-scan';
import {
  PREGNANCY_MACRO_REGIONS,
  PREGNANCY_SILO_BASE_PATH,
  PRIMARY_PREGNANCY_SLUG,
  STATIC_PREGNANCY_GUIDES,
  STATIC_PREGNANCY_PAGES,
  isPregnancyPillarSlug,
} from '@/config/pregnancy-scan';
import {
  DOPPLER_MACRO_REGIONS,
  DOPPLER_SILO_BASE_PATH,
  PRIMARY_DOPPLER_SLUG,
  STATIC_DOPPLER_GUIDES,
  STATIC_DOPPLER_PAGES,
  isDopplerPillarSlug,
} from '@/config/doppler-scan';
import {
  DIAGNOSTIC_MACRO_REGIONS,
  DIAGNOSTIC_SILO_BASE_PATH,
  PRIMARY_DIAGNOSTIC_SLUG,
  STATIC_DIAGNOSTIC_GUIDES,
  STATIC_DIAGNOSTIC_PAGES,
  isDiagnosticPillarSlug,
} from '@/config/diagnostic-center';
import {
  PATHOLOGY_MACRO_REGIONS,
  PATHOLOGY_SILO_BASE_PATH,
  PRIMARY_PATHOLOGY_SLUG,
  STATIC_PATHOLOGY_GUIDES,
  STATIC_PATHOLOGY_PAGES,
  isPathologyPillarSlug,
} from '@/config/pathology-test';
import {
  BREAST_MACRO_REGIONS,
  BREAST_SILO_BASE_PATH,
  PRIMARY_BREAST_SLUG,
  STATIC_BREAST_GUIDES,
  STATIC_BREAST_PAGES,
  isBreastPillarSlug,
} from '@/config/breast-imaging';
import {
  FERTILITY_MACRO_REGIONS,
  FERTILITY_SILO_BASE_PATH,
  PRIMARY_FERTILITY_SLUG,
  STATIC_FERTILITY_GUIDES,
  STATIC_FERTILITY_PAGES,
  isFertilityPillarSlug,
} from '@/config/womens-fertility';
import {
  MRI_COMPARISON_GUIDE,
  MRI_MACRO_HUBS,
  MRI_SILO_BASE_PATH,
  PRIMARY_MRI_SLUG,
  STATIC_MRI_PAGES,
  isMriPillarSlug,
} from '@/config/mri-services';
import { Map, FileText, Stethoscope, MapPin, ShoppingBag, BookOpen } from 'lucide-react';
import {
  ALLERGY_SILO_REDIRECTED_SLUGS,
  BREAST_SILO_REDIRECTED_SLUGS,
  DEPRECATED_REGIONS,
  DEXA_SILO_REDIRECTED_SLUGS,
  DIAGNOSTIC_SILO_REDIRECTED_SLUGS,
  DOPPLER_SILO_REDIRECTED_SLUGS,
  DUPLICATE_RAIGAD_LOCATIONS,
  FERTILITY_SILO_REDIRECTED_SLUGS,
  HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS,
  LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS,
  MRI_SILO_REDIRECTED_SLUGS,
  NIPT_SILO_REDIRECTED_SLUGS,
  PATHOLOGY_SILO_REDIRECTED_SLUGS,
  PREGNANCY_SILO_REDIRECTED_SLUGS,
  ULTRASOUND_SILO_REDIRECTED_SLUGS,
  getL2IndexingDirective,
  getL3IndexingDirective,
  isRedirectedServiceSlug,
} from '@/lib/seo/indexing-policy';

export const metadata: Metadata = {
  title: 'Sitemap — All Pages | Henotic Diagnostics',
  description: 'Browse the complete sitemap of Henotic Diagnostics — 114,480+ indexed pages across 414 diagnostic services, 8 regions, 350 locations, and 126 certified partner centers.',
  alternates: { canonical: 'https://www.henoticdiagnostics.com/sitemap' },
};

// Category emoji icons for visual distinction in the sitemap
const CATEGORY_ICONS: Record<string, string> = {
  "diagnostic-services": "🔍",
  "health-checkups": "❤️",
  "pathology": "🧪",
  "allergy-testing": "🌿",
  "ultrasound": "📡",
  "pregnancy": "🤰",
  "doppler": "🩺",
  "breast-imaging": "🎀",
  "womens-fertility": "👩",
  "mri": "🧲",
  "ct-scan": "🔬",
  "pet-ct": "☢️",
  "bone-health": "🦴",
  "cardiology": "❤️‍🔥",
  "liver": "🫁",
  "prenatal-testing": "🤰",
  "genetics": "🧬",
  "liquid-biopsy": "🧬",
  "genomic-sequencing": "🧬",
  "microbiome": "🦠",
  "urology": "🏥",
};

// Build grouped map from the authoritative categories config
const SITEMAP_CATEGORIES: Record<string, string[]> = {};
SERVICE_CATEGORIES.forEach(cat => {
  const icon = CATEGORY_ICONS[cat.id] || "📋";
  SITEMAP_CATEGORIES[`${icon} ${cat.title}`] = cat.services;
});

export default function HTMLSitemap() {
  const canonicalServices = services.filter(
    (s) =>
      !isRedirectedServiceSlug(s) &&
      s !== 'allergy-testing' &&
      s !== 'prenatal-testing' &&
      s !== 'bone-health' &&
      s !== 'liquid-biopsy' &&
      s !== 'health-checkups' &&
      s !== 'ultrasound-sonography' &&
      s !== 'pregnancy-fetal-medicine' &&
      s !== 'doppler-studies' &&
      s !== 'diagnostic-services' &&
      s !== 'pathology-lab-tests' &&
      s !== 'breast-imaging' &&
      s !== 'womens-fertility' &&
      s !== 'mri-services' &&
      !(s in ALLERGY_SILO_REDIRECTED_SLUGS && !isAllergyPillarSlug(s)) &&
      !(s in NIPT_SILO_REDIRECTED_SLUGS && !isNiptPillarSlug(s)) &&
      !(s in DEXA_SILO_REDIRECTED_SLUGS && !isDexaPillarSlug(s)) &&
      !(s in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS && !isLiquidBiopsyPillarSlug(s)) &&
      !(s in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS && !isHealthCheckupPillarSlug(s)) &&
      !(s in ULTRASOUND_SILO_REDIRECTED_SLUGS && !isUltrasoundPillarSlug(s)) &&
      !(s in PREGNANCY_SILO_REDIRECTED_SLUGS && !isPregnancyPillarSlug(s)) &&
      !(s in DOPPLER_SILO_REDIRECTED_SLUGS && !isDopplerPillarSlug(s)) &&
      !(s in DIAGNOSTIC_SILO_REDIRECTED_SLUGS && !isDiagnosticPillarSlug(s)) &&
      !(s in PATHOLOGY_SILO_REDIRECTED_SLUGS && !isPathologyPillarSlug(s)) &&
      !(s in BREAST_SILO_REDIRECTED_SLUGS && !isBreastPillarSlug(s)) &&
      !(s in FERTILITY_SILO_REDIRECTED_SLUGS && !isFertilityPillarSlug(s)) &&
      !(s in MRI_SILO_REDIRECTED_SLUGS && !isMriPillarSlug(s)),
  );
  const regions = Object.entries(REGION_LOCATIONS)
    .filter(([region]) => !DEPRECATED_REGIONS.has(region))
    .map(([region, locs]) => [
      region,
      region === 'raigad' ? locs.filter((l) => !DUPLICATE_RAIGAD_LOCATIONS.has(l)) : locs,
    ] as [string, string[]]);
  const totalLocations = regions.reduce((sum, [, locs]) => sum + locs.length, 0);

  let indexableCount = canonicalServices.length;
  for (const service of canonicalServices) {
    for (const [region, locs] of regions) {
      if (getL2IndexingDirective(service, region).includeInSitemap) indexableCount++;
      for (const loc of locs) {
        if (getL3IndexingDirective(service, region, loc).includeInSitemap) indexableCount++;
      }
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 mt-[80px] pb-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-black uppercase tracking-widest mb-6">
            <Map size={14} /> Site Navigation
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Sitemap
          </h1>
          <p className="text-blue-200/80 text-lg font-medium max-w-2xl mx-auto">
            Browse {indexableCount.toLocaleString('en-IN')}+ indexed pages across {canonicalServices.length} diagnostic services, {regions.length} regions, and {totalLocations} locations.
          </p>
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <a href="/sitemap.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> XML Sitemap Index
            </a>
            <a href="/sitemap-dexa-scans.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> DEXA &amp; Bone Health XML
            </a>
            <a href="/sitemaps/bone-health-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> DEXA Silo Core XML
            </a>
            <a href="/api/schema/dexa-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> DEXA JSON-LD Catalog
            </a>
            <a href="/sitemap-liquid-biopsy.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Liquid Biopsy XML
            </a>
            <a href="/sitemap-health-checkups.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Health Checkups XML
            </a>
            <a href="/sitemap-pathology-tests.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Pathology XML
            </a>
            <a href="/sitemaps/pathology-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Pathology Core XML
            </a>
            <a href="/api/schema/pathology-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Pathology JSON-LD Catalog
            </a>
            <a href="/sitemap-breast-imaging.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Breast Imaging XML
            </a>
            <a href="/sitemaps/breast-imaging-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Breast Core XML
            </a>
            <a href="/api/schema/breast-imaging-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Breast JSON-LD Catalog
            </a>
            <a href="/sitemap-womens-fertility.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Fertility XML
            </a>
            <a href="/sitemaps/womens-fertility-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Fertility Core XML
            </a>
            <a href="/sitemap-mri-scans.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> MRI Scans XML
            </a>
            <a href="/sitemaps/mri-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> MRI Core XML
            </a>
            <a href="/api/schema/mri-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> MRI JSON-LD Catalog
            </a>
            <a href="/api/schema/womens-fertility-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Fertility JSON-LD Catalog
            </a>
            <a href="/sitemaps/health-checkups-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Health Checkups Core XML
            </a>
            <a href="/api/schema/health-checkups-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Health Checkups JSON-LD Catalog
            </a>
            <a href="/sitemap-ultrasound-scans.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Ultrasound &amp; Sonography XML
            </a>
            <a href="/sitemaps/ultrasound-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Ultrasound Core XML
            </a>
            <a href="/api/schema/ultrasound-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Ultrasound JSON-LD Catalog
            </a>
            <a href="/sitemap-pregnancy-scans.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Pregnancy &amp; Fetal Medicine XML
            </a>
            <a href="/sitemaps/pregnancy-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Pregnancy Core XML
            </a>
            <a href="/api/schema/pregnancy-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Pregnancy JSON-LD Catalog
            </a>
            <a href="/sitemap-doppler-scans.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Doppler Studies XML
            </a>
            <a href="/sitemaps/doppler-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Doppler Core XML
            </a>
            <a href="/api/schema/doppler-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Doppler JSON-LD Catalog
            </a>
            <a href="/sitemap-diagnostic-services.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Diagnostic Services XML
            </a>
            <a href="/sitemaps/diagnostic-services-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Diagnostic Services Core XML
            </a>
            <a href="/api/schema/diagnostic-services-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Diagnostic Services JSON-LD Catalog
            </a>
            <a href="/sitemaps/liquid-biopsy-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Liquid Biopsy Silo Core XML
            </a>
            <a href="/api/schema/liquid-biopsy-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Liquid Biopsy JSON-LD Catalog
            </a>
            <a href="/sitemap-allergy-tests.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Allergy Testing XML
            </a>
            <a href="/sitemaps/allergy-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Allergy Silo Core XML
            </a>
            <a href="/api/schema/allergy-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Allergy JSON-LD Catalog
            </a>
            <a href="/sitemaps/prenatal-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> NIPT Silo Core XML
            </a>
            <a href="/api/schema/nipt-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> NIPT JSON-LD Catalog
            </a>
            <a href="/sitemap-liquid-biopsy.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Liquid Biopsy NGS XML
            </a>
            <a href="/sitemaps/genetics-core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Genetic Testing &amp; WES XML
            </a>
            <a href="/api/schema/wes-catalog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> WES JSON-LD Catalog
            </a>
            <a href="/robots.txt" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Robots.txt
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

        {/* Core Pages */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><BookOpen size={20} className="text-blue-600" /></div>
            Core Pages
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              { name: 'Home', href: '/' },
              { name: 'About Us', href: '/about-us' },
              { name: 'Contact', href: '/contact' },
              { name: 'Services Directory', href: '/services' },
              { name: 'Genetic Testing & WES Hub', href: '/services/genetic-testing' },
              { name: 'WES vs CES vs WGS Guide', href: '/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs' },
              { name: 'Allergy Testing & Specific IgE Hub', href: '/services/allergy-testing' },
              { name: 'Allergy Blood vs Skin Prick Guide', href: '/guides/allergy-blood-test-vs-skin-prick-test-vs-total-ige' },
              { name: 'NIPT & Prenatal Testing Hub', href: '/services/prenatal-testing' },
              { name: 'NIPT vs Double Marker vs Amniocentesis Guide', href: '/guides/nipt-vs-double-marker-vs-amniocentesis' },
              { name: 'Bone Health & DEXA Hub', href: '/services/bone-health' },
              { name: 'DEXA vs Bone Scan vs QCT Guide', href: '/guides/dexa-scan-vs-bone-scan-vs-quantitative-ct' },
              { name: 'Liquid Biopsy NGS Hub', href: '/services/liquid-biopsy' },
              { name: 'Liquid Biopsy vs Tissue Biopsy vs PCR Guide', href: '/guides/liquid-biopsy-vs-tissue-biopsy-vs-pcr' },
              { name: 'Health Checkups & Screening Hub', href: '/services/health-checkups' },
              { name: 'Full Body vs Master vs Executive Checkup Guide', href: '/guides/full-body-checkup-vs-master-health-checkup-vs-executive-screening' },
              { name: 'Ultrasound & Sonography Hub', href: '/services/ultrasound-sonography' },
              { name: 'Ultrasound vs Doppler vs CT & MRI Guide', href: '/guides/ultrasound-vs-sonography-vs-doppler-vs-ct-mri' },
              { name: 'Pregnancy & Fetal Medicine Hub', href: '/services/pregnancy-fetal-medicine' },
              { name: 'NT vs Anomaly vs Growth Doppler BPP Guide', href: '/guides/nt-scan-vs-level-2-anomaly-scan-vs-growth-doppler-bpp' },
              { name: 'Doppler Studies & Color Doppler Hub', href: '/services/doppler-studies' },
              { name: 'Color Doppler vs CTA vs MRA Guide', href: '/guides/color-doppler-vs-ct-angiography-vs-mr-angiography' },
              { name: 'Diagnostic Services Hub', href: '/services/diagnostic-services' },
              { name: 'Diagnostic Center vs Pathology vs Radiology Guide', href: '/guides/diagnostic-center-vs-pathology-lab-vs-radiology-center' },
              { name: 'Geographical Directory (350+ Areas)', href: '/locations' },
              { name: 'City Diagnostic Hubs', href: '/city' },
              { name: 'Doctors', href: '/doctors' },
              { name: 'Conditions', href: '/conditions' },
              { name: 'Blog', href: '/blog' },
              { name: 'Privacy Policy', href: '/privacy' },
              { name: 'Terms & Conditions', href: '/terms' },
              { name: 'Cancellation Policy', href: '/cancellation-policy' },
              { name: 'Refund Policy', href: '/refund-policy' },
              { name: 'Medical Disclaimer', href: '/medical-disclaimer' },
            ].map(page => (
              <Link key={page.href} href={page.href} className="px-4 py-3 rounded-xl bg-white border border-slate-100 shadow-sm text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition-all">
                {page.name}
              </Link>
            ))}
          </div>
        </section>

        {/* GMC Products */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center"><ShoppingBag size={20} className="text-emerald-600" /></div>
            Diagnostic Products ({GMC_PRODUCTS.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {GMC_PRODUCTS.map(product => (
              <Link key={product.slug} href={`/gmc/${product.slug}`} className="px-4 py-3 rounded-xl bg-white border border-slate-100 shadow-sm text-sm font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-600 hover:shadow-md transition-all">
                {product.title}
              </Link>
            ))}
          </div>
        </section>

        {/* Genetic Testing & Whole Exome Sequencing (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-fuchsia-100 flex items-center justify-center"><BookOpen size={20} className="text-fuchsia-600" /></div>
            Genetic Testing &amp; Whole Exome Sequencing (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-purple-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Category Hub, Core WES Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href="/services/genetic-testing"
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  Genetic Testing Category Hub
                </Link>
                {STATIC_WES_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/services/genetic-testing/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_GENETIC_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-900 hover:bg-fuchsia-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Whole Exome Sequencing — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {WES_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/services/genetic-testing/whole-exome-sequencing/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all text-center"
                  >
                    WES in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Allergy Testing & Specific IgE (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center"><BookOpen size={20} className="text-emerald-600" /></div>
            Allergy Testing &amp; Specific IgE (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-800 mb-3">
                Category Hub, Core Allergy Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={ALLERGY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-all"
                >
                  Allergy Testing Category Hub
                </Link>
                {STATIC_ALLERGY_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${ALLERGY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-emerald-100 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_ALLERGY_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900 hover:bg-teal-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-800 mb-3">
                Allergy Blood Test — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {ALLERGY_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${ALLERGY_SILO_BASE_PATH}/${PRIMARY_ALLERGY_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 transition-all text-center"
                  >
                    Allergy in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* NIPT & Prenatal Genetic Screening (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center"><BookOpen size={20} className="text-violet-600" /></div>
            NIPT &amp; Prenatal Genetic Screening (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-violet-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-violet-800 mb-3">
                Category Hub, Core NIPT Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={NIPT_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-violet-50 border border-violet-200 text-xs font-bold text-violet-900 hover:bg-violet-100 transition-all"
                >
                  Prenatal Testing (NIPT) Category Hub
                </Link>
                {STATIC_NIPT_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${NIPT_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-violet-100 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_NIPT_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-900 hover:bg-fuchsia-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-violet-800 mb-3">
                NIPT Test — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {NIPT_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${NIPT_SILO_BASE_PATH}/${PRIMARY_NIPT_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-all text-center"
                  >
                    NIPT in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bone Health & DEXA Scan (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center"><BookOpen size={20} className="text-amber-700" /></div>
            Bone Health &amp; DEXA Scan (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-amber-800 mb-3">
                Category Hub, Core DEXA Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={DEXA_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all"
                >
                  Bone Health &amp; DEXA Category Hub
                </Link>
                {STATIC_DEXA_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${DEXA_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-amber-100 text-xs font-semibold text-slate-700 hover:border-amber-300 hover:text-amber-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_DEXA_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-orange-900 hover:bg-orange-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-amber-800 mb-3">
                DEXA Bone Scan — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {DEXA_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${DEXA_SILO_BASE_PATH}/${PRIMARY_DEXA_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-amber-300 hover:text-amber-700 transition-all text-center"
                  >
                    DEXA in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Liquid Biopsy NGS & ctDNA Oncology (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center"><BookOpen size={20} className="text-purple-700" /></div>
            Liquid Biopsy NGS &amp; ctDNA Oncology (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-purple-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Category Hub, Core Liquid Biopsy Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={LIQUID_BIOPSY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  Liquid Biopsy Category Hub
                </Link>
                {STATIC_LIQUID_BIOPSY_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_LIQUID_BIOPSY_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-900 hover:bg-fuchsia-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Liquid Biopsy NGS — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {LIQUID_BIOPSY_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${PRIMARY_LIQUID_BIOPSY_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all text-center"
                  >
                    Liquid Biopsy in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Health Checkups & Preventive Screening (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center"><BookOpen size={20} className="text-rose-700" /></div>
            Health Checkups &amp; Preventive Screening (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-rose-800 mb-3">
                Category Hub, Core Health Checkup Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={HEALTH_CHECKUP_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 hover:bg-rose-100 transition-all"
                >
                  Health Checkups Category Hub
                </Link>
                {STATIC_HEALTH_CHECKUP_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_HEALTH_CHECKUP_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-pink-900 hover:bg-pink-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-rose-800 mb-3">
                Full Body Checkup — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {HEALTH_CHECKUP_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${PRIMARY_HEALTH_CHECKUP_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 transition-all text-center"
                  >
                    Checkup in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ultrasound & Sonography (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center"><BookOpen size={20} className="text-sky-700" /></div>
            Ultrasound &amp; Sonography (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-sky-800 mb-3">
                Category Hub, Core Ultrasound Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={ULTRASOUND_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900 hover:bg-sky-100 transition-all"
                >
                  Ultrasound &amp; Sonography Category Hub
                </Link>
                {STATIC_ULTRASOUND_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${ULTRASOUND_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-sky-100 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_ULTRASOUND_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-900 hover:bg-indigo-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-sky-800 mb-3">
                Ultrasound Scan — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {ULTRASOUND_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${ULTRASOUND_SILO_BASE_PATH}/${PRIMARY_ULTRASOUND_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 transition-all text-center"
                  >
                    USG in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pregnancy & Fetal Medicine (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center"><BookOpen size={20} className="text-rose-600" /></div>
            Pregnancy &amp; Fetal Medicine (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-rose-800 mb-3">
                Category Hub, Core Prenatal Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={PREGNANCY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 hover:bg-rose-100 transition-all"
                >
                  Pregnancy &amp; Fetal Medicine Category Hub
                </Link>
                {STATIC_PREGNANCY_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${PREGNANCY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_PREGNANCY_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-pink-900 hover:bg-pink-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-rose-800 mb-3">
                Pregnancy Sonography — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {PREGNANCY_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${PREGNANCY_SILO_BASE_PATH}/${PRIMARY_PREGNANCY_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 transition-all text-center"
                  >
                    Pregnancy Scan in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Doppler Studies & Vascular Hemodynamics (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center"><BookOpen size={20} className="text-sky-700" /></div>
            Doppler Studies &amp; Vascular Hemodynamics (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-sky-800 mb-3">
                Category Hub, Core Doppler Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={DOPPLER_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900 hover:bg-sky-100 transition-all"
                >
                  Doppler Studies Category Hub
                </Link>
                {STATIC_DOPPLER_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${DOPPLER_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-sky-100 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_DOPPLER_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 hover:bg-rose-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-sky-800 mb-3">
                Color Doppler — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {DOPPLER_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${DOPPLER_SILO_BASE_PATH}/${PRIMARY_DOPPLER_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 transition-all text-center"
                  >
                    Doppler in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Diagnostic Services & Multi-Specialty Center (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center"><BookOpen size={20} className="text-emerald-700" /></div>
            Diagnostic Services &amp; Multi-Specialty Center (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-800 mb-3">
                Category Hub, Core Diagnostic Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={DIAGNOSTIC_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-all"
                >
                  Diagnostic Services Category Hub
                </Link>
                {STATIC_DIAGNOSTIC_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${DIAGNOSTIC_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-emerald-100 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_DIAGNOSTIC_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-800 mb-3">
                Diagnostic Center — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {DIAGNOSTIC_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${DIAGNOSTIC_SILO_BASE_PATH}/${PRIMARY_DIAGNOSTIC_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 transition-all text-center"
                  >
                    Diagnostic Center in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pathology & Lab Tests (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center"><BookOpen size={20} className="text-[#9f1239]" /></div>
            Pathology &amp; Lab Tests (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#9f1239] mb-3">
                Category Hub, 11 Core Pathology Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={PATHOLOGY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-[#881337] hover:bg-rose-100 transition-all"
                >
                  Pathology &amp; Lab Tests Category Hub
                </Link>
                {STATIC_PATHOLOGY_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${PATHOLOGY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-[#9f1239] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_PATHOLOGY_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900 hover:bg-teal-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#9f1239] mb-3">
                Blood Test &amp; Home Collection — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {PATHOLOGY_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${PATHOLOGY_SILO_BASE_PATH}/${PRIMARY_PATHOLOGY_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-[#9f1239] transition-all text-center"
                  >
                    Blood Test in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Breast Imaging (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center"><BookOpen size={20} className="text-[#be185d]" /></div>
            Breast Imaging (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#be185d] mb-3">
                Category Hub, 5 Core Breast Imaging Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={BREAST_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#fdf2f8] border border-[#fbcfe8] text-xs font-bold text-[#831843] hover:bg-pink-100 transition-all"
                >
                  Breast Imaging Category Hub
                </Link>
                {STATIC_BREAST_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${BREAST_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-pink-100 text-xs font-semibold text-slate-700 hover:border-pink-300 hover:text-[#be185d] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_BREAST_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900 hover:bg-teal-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#be185d] mb-3">
                Digital Mammography &amp; 3D DBT — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {BREAST_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${BREAST_SILO_BASE_PATH}/${PRIMARY_BREAST_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 hover:border-pink-300 hover:text-[#be185d] transition-all text-center"
                  >
                    Mammography in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Women's Health & Fertility Services (4-Level Silo) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center"><BookOpen size={20} className="text-[#115e59]" /></div>
            Women&apos;s Health &amp; Fertility Services (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-teal-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#115e59] mb-3">
                Category Hub, 6 Core Fertility Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={FERTILITY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#f0fdfa] border border-[#99f6e4] text-xs font-bold text-[#115e59] hover:bg-teal-100 transition-all"
                >
                  Women&apos;s Health &amp; Fertility Category Hub
                </Link>
                {STATIC_FERTILITY_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${FERTILITY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-[#dde4da] text-xs font-semibold text-slate-700 hover:border-[#115e59] hover:text-[#115e59] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_FERTILITY_GUIDES.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-[#c2410c] hover:bg-orange-100 transition-all"
                  >
                    Guide: {g.keyword}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#115e59] mb-3">
                Follicular Study &amp; Fertility Scans — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {FERTILITY_MACRO_REGIONS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${FERTILITY_SILO_BASE_PATH}/${PRIMARY_FERTILITY_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-[#faf9f5] border border-[#dde4da] text-xs font-semibold text-slate-700 hover:border-[#115e59] hover:text-[#115e59] transition-all text-center"
                  >
                    Follicular Study in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MRI Services 4-Level Silo */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><BookOpen size={20} className="text-[#0F4C81]" /></div>
            MRI Services (4-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#0F4C81] mb-3">
                Category Hub, 14 Core MRI Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  href={MRI_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F1F6FC] border border-[#0F4C81]/30 text-xs font-bold text-[#0F4C81] hover:bg-blue-100 transition-all"
                >
                  MRI Services Category Hub (92 Scans)
                </Link>
                {STATIC_MRI_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`${MRI_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0F4C81] hover:text-[#0F4C81] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                <Link
                  href={`/guides/${MRI_COMPARISON_GUIDE.slug}`}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFFBF2] border border-[#B88A44]/40 text-xs font-bold text-[#6B3309] hover:bg-amber-100 transition-all"
                >
                  Guide: {MRI_COMPARISON_GUIDE.keyword}
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#0F4C81] mb-3">
                3.0T MRI Scan — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {MRI_MACRO_HUBS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`${MRI_SILO_BASE_PATH}/${PRIMARY_MRI_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-[#F8FBFF] border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0F4C81] hover:text-[#0F4C81] transition-all text-center"
                  >
                    MRI in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services by Category */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center"><Stethoscope size={20} className="text-purple-600" /></div>
            All Services ({canonicalServices.length})
          </h2>
          {Object.entries(SITEMAP_CATEGORIES).map(([category, rawSlugs]) => {
            const slugs = rawSlugs.filter(
              (s) =>
                !isRedirectedServiceSlug(s) &&
                !(s in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS && !isLiquidBiopsyPillarSlug(s)) &&
                !(s in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS && !isHealthCheckupPillarSlug(s)) &&
                !(s in ULTRASOUND_SILO_REDIRECTED_SLUGS && !isUltrasoundPillarSlug(s)) &&
                !(s in PREGNANCY_SILO_REDIRECTED_SLUGS && !isPregnancyPillarSlug(s)) &&
                !(s in DOPPLER_SILO_REDIRECTED_SLUGS && !isDopplerPillarSlug(s)) &&
                !(s in DIAGNOSTIC_SILO_REDIRECTED_SLUGS && !isDiagnosticPillarSlug(s)) &&
                !(s in PATHOLOGY_SILO_REDIRECTED_SLUGS && !isPathologyPillarSlug(s)) &&
                !(s in BREAST_SILO_REDIRECTED_SLUGS && !isBreastPillarSlug(s)) &&
                !(s in FERTILITY_SILO_REDIRECTED_SLUGS && !isFertilityPillarSlug(s)) &&
                !(s in MRI_SILO_REDIRECTED_SLUGS && !isMriPillarSlug(s)) &&
                s !== 'diagnostic-services' &&
                s !== 'pathology-lab-tests' &&
                s !== 'breast-imaging' &&
                s !== 'womens-fertility' &&
                s !== 'mri-services',
            );
            if (slugs.length === 0) return null;
            return (
              <div key={category} className="mb-8">
                <h3 className="text-lg font-bold text-slate-800 mb-3 pb-2 border-b border-slate-200">{category} ({slugs.length})</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {slugs.map(slug => (
                    <Link
                      key={slug}
                      href={
                        isWesPillarSlug(slug)
                          ? `/services/genetic-testing/${slug}`
                          : isAllergyPillarSlug(slug)
                            ? `${ALLERGY_SILO_BASE_PATH}/${slug}`
                            : isNiptPillarSlug(slug)
                              ? `${NIPT_SILO_BASE_PATH}/${slug}`
                              : isDexaPillarSlug(slug)
                                ? `${DEXA_SILO_BASE_PATH}/${slug}`
                                : isLiquidBiopsyPillarSlug(slug)
                                  ? `${LIQUID_BIOPSY_SILO_BASE_PATH}/${slug}`
                                  : isHealthCheckupPillarSlug(slug)
                                    ? `${HEALTH_CHECKUP_SILO_BASE_PATH}/${slug}`
                                    : isUltrasoundPillarSlug(slug)
                                      ? `${ULTRASOUND_SILO_BASE_PATH}/${slug}`
                                      : isPregnancyPillarSlug(slug)
                                        ? `${PREGNANCY_SILO_BASE_PATH}/${slug}`
                                        : isDopplerPillarSlug(slug)
                                          ? `${DOPPLER_SILO_BASE_PATH}/${slug}`
                                          : isDiagnosticPillarSlug(slug)
                                            ? `${DIAGNOSTIC_SILO_BASE_PATH}/${slug}`
                                            : isPathologyPillarSlug(slug)
                                              ? `${PATHOLOGY_SILO_BASE_PATH}/${slug}`
                                              : isBreastPillarSlug(slug)
                                                ? `${BREAST_SILO_BASE_PATH}/${slug}`
                                                : isFertilityPillarSlug(slug)
                                                  ? `${FERTILITY_SILO_BASE_PATH}/${slug}`
                    : isMriPillarSlug(slug)
                      ? `${MRI_SILO_BASE_PATH}/${slug}`
                                                  : `/services/${slug}`
                      }
                      className="px-3 py-2 rounded-lg bg-white border border-slate-100 text-xs font-semibold text-slate-600 hover:border-purple-300 hover:text-purple-600 transition-all truncate"
                      title={formatSlug(slug)}
                    >
                      {formatSlug(slug)}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Regions & Locations */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center"><MapPin size={20} className="text-orange-600" /></div>
            Regions & Locations ({totalLocations} cities)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.map(([region, locations]) => (
              <div key={region} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h3 className="font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100 text-sm uppercase tracking-wider">
                  {REGION_NAMES[region] || formatSlug(region)} ({locations.length})
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {locations.map(loc => (
                    <span key={loc} className="px-2.5 py-1 rounded-md bg-slate-50 text-xs font-medium text-slate-600 border border-slate-100">
                      {formatSlug(loc)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* XML Sitemaps Reference */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center"><FileText size={20} className="text-slate-600" /></div>
            XML Sitemaps (for Search Engines)
          </h2>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <p className="text-sm text-slate-500 font-medium mb-4">
              These machine-readable XML sitemaps are used by Google, Bing, and other search engines to discover all pages on this website.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📋 Master Index</span>
                <span className="text-[10px] text-blue-500 font-normal">XML Sitemaps</span>
              </a>
              <a href="/sitemap-nipt-tests.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-700 hover:bg-purple-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🤰 NIPT Authority</span>
                <span className="text-[10px] text-purple-500 font-normal">Hub + 5 Pillars</span>
              </a>
              <a href="/sitemaps/prenatal-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-violet-50 border border-violet-200 text-xs font-bold text-violet-700 hover:bg-violet-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🤰 NIPT Core</span>
                <span className="text-[10px] text-violet-500 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/nipt-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-pink-700 hover:bg-pink-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 NIPT Catalog</span>
                <span className="text-[10px] text-pink-500 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-dexa-scans.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-700 hover:bg-amber-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🦴 DEXA Authority</span>
                <span className="text-[10px] text-amber-600 font-normal">Hub + 5 Pillars</span>
              </a>
              <a href="/sitemaps/bone-health-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-orange-700 hover:bg-orange-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🦴 DEXA Core</span>
                <span className="text-[10px] text-orange-500 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/dexa-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-yellow-50 border border-yellow-200 text-xs font-bold text-yellow-800 hover:bg-yellow-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 DEXA Catalog</span>
                <span className="text-[10px] text-yellow-600 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-liquid-biopsy.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-700 hover:bg-purple-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧬 Liquid Biopsy Auth</span>
                <span className="text-[10px] text-purple-500 font-normal">Hub + 5 Pillars</span>
              </a>
              <a href="/sitemaps/liquid-biopsy-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧬 Liquid Biopsy Core</span>
                <span className="text-[10px] text-indigo-500 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/liquid-biopsy-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-700 hover:bg-fuchsia-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 LB NGS Catalog</span>
                <span className="text-[10px] text-fuchsia-500 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-health-checkups.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>❤️ Health Checkups</span>
                <span className="text-[10px] text-emerald-500 font-normal">Hub + 9 Pillars</span>
              </a>
              <a href="/sitemaps/health-checkups-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>❤️ Checkups Core</span>
                <span className="text-[10px] text-rose-500 font-normal">9 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/health-checkups-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-pink-700 hover:bg-pink-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Checkups Catalog</span>
                <span className="text-[10px] text-pink-500 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-ultrasound-scans.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-700 hover:bg-sky-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📡 Ultrasound</span>
                <span className="text-[10px] text-sky-500 font-normal">Hub + 9 Pillars</span>
              </a>
              <a href="/sitemaps/ultrasound-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-cyan-50 border border-cyan-200 text-xs font-bold text-cyan-700 hover:bg-cyan-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📡 Ultrasound Core</span>
                <span className="text-[10px] text-cyan-600 font-normal">9 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/ultrasound-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 USG Catalog</span>
                <span className="text-[10px] text-indigo-500 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-pregnancy-scans.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🤰 Pregnancy</span>
                <span className="text-[10px] text-rose-500 font-normal">Hub + 10 Pillars</span>
              </a>
              <a href="/sitemaps/pregnancy-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-pink-700 hover:bg-pink-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🤰 Pregnancy Core</span>
                <span className="text-[10px] text-pink-600 font-normal">10 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/pregnancy-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-700 hover:bg-fuchsia-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Fetal Med API</span>
                <span className="text-[10px] text-fuchsia-500 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-doppler-scans.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-700 hover:bg-sky-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🩺 Doppler</span>
                <span className="text-[10px] text-sky-500 font-normal">Hub + 9 Pillars</span>
              </a>
              <a href="/sitemaps/doppler-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🩺 Doppler Core</span>
                <span className="text-[10px] text-blue-500 font-normal">9 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/doppler-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-cyan-50 border border-cyan-200 text-xs font-bold text-cyan-700 hover:bg-cyan-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Doppler API</span>
                <span className="text-[10px] text-cyan-600 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-diagnostic-services.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🏥 Diagnostics</span>
                <span className="text-[10px] text-emerald-600 font-normal">Hub + 5 Pillars</span>
              </a>
              <a href="/sitemaps/diagnostic-services-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-700 hover:bg-teal-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🏥 Dx Core</span>
                <span className="text-[10px] text-teal-600 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/diagnostic-services-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Dx Catalog</span>
                <span className="text-[10px] text-amber-600 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-pathology-tests.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-[#881337] hover:bg-rose-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧪 Pathology</span>
                <span className="text-[10px] text-[#9f1239] font-normal">Hub + 11 Pillars</span>
              </a>
              <a href="/sitemaps/pathology-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-800 hover:bg-teal-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧪 Path Core</span>
                <span className="text-[10px] text-teal-600 font-normal">11 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/pathology-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Path Catalog</span>
                <span className="text-[10px] text-amber-600 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-breast-imaging.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-[#831843] hover:bg-pink-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🎀 Breast Imaging</span>
                <span className="text-[10px] text-[#be185d] font-normal">Hub + 5 Pillars</span>
              </a>
              <a href="/sitemaps/breast-imaging-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-800 hover:bg-teal-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🎀 Breast Core</span>
                <span className="text-[10px] text-teal-600 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/breast-imaging-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Breast Catalog</span>
                <span className="text-[10px] text-amber-600 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-mri-scans.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-[#0F4C81] hover:bg-blue-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧲 MRI Scans XML</span>
                <span className="text-[10px] text-blue-700 font-normal">Hub + 14 Pillars</span>
              </a>
              <a href="/sitemaps/mri-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-bold text-[#061428] hover:bg-slate-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧲 MRI Core</span>
                <span className="text-[10px] text-slate-600 font-normal">14 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/mri-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-[#6B3309] hover:bg-amber-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 MRI Catalog</span>
                <span className="text-[10px] text-amber-700 font-normal">92 Scans JSON-LD</span>
              </a>
              <a href="/sitemap-womens-fertility.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-[#115e59] hover:bg-teal-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>👩 Fertility XML</span>
                <span className="text-[10px] text-teal-700 font-normal">Hub + 6 Pillars</span>
              </a>
              <a href="/sitemaps/womens-fertility-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>👩 Fertility Core</span>
                <span className="text-[10px] text-emerald-700 font-normal">6 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/womens-fertility-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-[#c2410c] hover:bg-orange-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Fertility Catalog</span>
                <span className="text-[10px] text-orange-700 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-allergy-tests.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧪 Allergy Authority</span>
                <span className="text-[10px] text-rose-500 font-normal">Hub + 5 Pillars</span>
              </a>
              <a href="/sitemaps/allergy-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🌿 Allergy Core</span>
                <span className="text-[10px] text-emerald-500 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/allergy-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-700 hover:bg-teal-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 Allergy Catalog</span>
                <span className="text-[10px] text-teal-500 font-normal">JSON-LD API</span>
              </a>
              <a href="/sitemap-liquid-biopsy.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧬 Liquid Biopsy NGS</span>
                <span className="text-[10px] text-indigo-500 font-normal">16 Slugs + Images</span>
              </a>
              <a href="/sitemaps/genetics-core.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-700 hover:bg-fuchsia-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>🧬 Genetics Core</span>
                <span className="text-[10px] text-fuchsia-500 font-normal">5 Pillars + 9 Hubs</span>
              </a>
              <a href="/api/schema/wes-catalog" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-violet-50 border border-violet-200 text-xs font-bold text-violet-700 hover:bg-violet-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                <span>📊 WES Catalog</span>
                <span className="text-[10px] text-violet-500 font-normal">JSON-LD API</span>
              </a>
              {(() => {
                const sitemapsDir = path.join(process.cwd(), 'public', 'sitemaps');
                const xmlFiles = fs.existsSync(sitemapsDir)
                  ? fs.readdirSync(sitemapsDir).filter((f) => f.endsWith('.xml')).sort()
                  : [];
                return xmlFiles.map((file) => {
                  const label = file
                    .replace(/^sitemap-/, '')
                    .replace(/\.xml$/, '')
                    .toUpperCase();
                  return (
                    <a
                      key={file}
                      href={`/sitemaps/${file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:bg-white hover:shadow-sm transition-all text-center flex flex-col items-center justify-center gap-0.5"
                    >
                      <span>{label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{file}</span>
                    </a>
                  );
                });
              })()}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
