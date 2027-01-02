import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd';
import { getCategorySlugs } from '@/lib/pseo/engine';
import { getEffectiveStatus } from '@/lib/pseo/route-action-cache';
import { getCategoryLabel, listSitemapShards } from '@/lib/pseo/sitemaps';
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
import {
  CT_COMPARISON_GUIDE,
  CT_MACRO_HUBS,
  CT_SILO_BASE_PATH,
  PRIMARY_CT_SLUG,
  STATIC_CT_PAGES,
  isCtPillarSlug,
} from '@/config/ct-scans';
import {
  PET_CT_COMPARISON_GUIDE,
  PET_CT_MACRO_HUBS,
  PET_CT_SILO_BASE_PATH,
  PET_CT_VARIANT_ALIAS_REDIRECT_MAP,
  PRIMARY_PET_CT_SLUG,
  STATIC_PET_CT_PAGES,
  isPetCtPillarSlug,
} from '@/config/pet-ct-scans';
import {
  INTERVENTIONAL_COMPARISON_GUIDE,
  INTERVENTIONAL_MACRO_HUBS,
  INTERVENTIONAL_SILO_BASE_PATH,
  PRIMARY_INTERVENTIONAL_SLUG,
  STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES,
  isInterventionalPillarSlug,
} from '@/config/interventional-cardiology';
import {
  LIVER_COMPARISON_GUIDE,
  LIVER_HEALTH_HUB_PATH,
  LIVER_MACRO_HUBS,
  LIVER_SILO_BASE_PATH,
  LIVER_VARIANT_ALIAS_REDIRECT_MAP,
  PRIMARY_LIVER_SLUG,
  STATIC_LIVER_FIBROSCAN_PAGES,
  isLiverPillarSlug,
} from '@/config/liver-fibroscan';
import { GENERIC_SILO_CATEGORIES, STATIC_GENERIC_SILO_GUIDES } from '@/config/generic-silos';
import { Map, FileText, Stethoscope, MapPin, ShoppingBag, BookOpen } from 'lucide-react';
import { servicePath } from '@/lib/pseo/urls';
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
  description: 'Browse the complete sitemap of Henotic Diagnostics — 114,480+ indexed pages across 414 diagnostic services, 8 regions, 350 locations, and 136 certified partner centers.',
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
      <BreadcrumbJsonLd pathname="/sitemap" />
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
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <a href="/sitemap.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> XML Sitemap Index
            </a>
            <a href="/sitemaps/core.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Core XML
            </a>
            <a href="/sitemaps/locations.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Locations XML
            </a>
            <a href="/sitemaps/partners.xml" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Partners XML
            </a>
            {/* eslint-disable @next/next/no-html-link-for-pages */}
            <a href="/api/schema/genetic-testing" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Genetic Testing JSON-LD
            </a>
            <a href="/api/schema/mri-services" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> MRI JSON-LD
            </a>
            <a href="/api/schema/ct-scans" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> CT Scan JSON-LD
            </a>
            <a href="/api/schema/pet-ct-scans" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> PET-CT &amp; Nuclear JSON-LD
            </a>
            <a href="/api/schema/interventional-cardiology" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Interventional Cardiology JSON-LD
            </a>
            <a href="/api/schema/liver-fibroscan" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/20 transition-all">
              <FileText size={16} /> Liver &amp; FibroScan® JSON-LD
            </a>
            {/* eslint-enable @next/next/no-html-link-for-pages */}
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
              { name: 'Pay Online (UPI / ICICI Bank)', href: '/pay-online' },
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
              { name: 'PET CT & Nuclear Medicine Hub', href: '/services/pet-ct-scans' },
              { name: 'PET-CT vs SPECT Gamma vs CT & MRI Guide', href: '/guides/digital-tof-pet-ct-vs-spect-gamma-vs-ct-mri' },
              { name: 'Interventional Cardiology Hub (26 Procedures)', href: INTERVENTIONAL_SILO_BASE_PATH },
              { name: 'Angioplasty vs Stenting vs FFR/IVUS vs TAVR Guide', href: `/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}` },
              { name: 'Pregnancy & Fetal Medicine Hub', href: '/services/pregnancy-fetal-medicine' },
              { name: 'NT vs Anomaly vs Growth Doppler BPP Guide', href: '/guides/nt-scan-vs-level-2-anomaly-scan-vs-growth-doppler-bpp' },
              { name: 'Doppler Studies & Color Doppler Hub', href: '/services/doppler-studies' },
              { name: 'Color Doppler vs CTA vs MRA Guide', href: '/guides/color-doppler-vs-ct-angiography-vs-mr-angiography' },
              { name: 'Diagnostic Services Hub', href: '/services/diagnostic-services' },
              { name: 'Diagnostic Center vs Pathology vs Radiology Guide', href: '/guides/diagnostic-center-vs-pathology-lab-vs-radiology-center' },
              { name: 'CT Scan Services Hub (128-Slice MDCT)', href: CT_SILO_BASE_PATH },
              { name: 'CT Scan vs HRCT vs MRI & Ultrasound Guide', href: `/guides/${CT_COMPARISON_GUIDE.slug}` },
              { name: GENERIC_SILO_CATEGORIES.cardiology.h1, href: '/services/cardiology' },
              { name: 'Liver Health & FibroScan® Hub (107 Protocols)', href: LIVER_SILO_BASE_PATH },
              { name: 'FibroScan vs Ultrasound vs LFT Guide', href: `/guides/${LIVER_COMPARISON_GUIDE.slug}` },
              { name: GENERIC_SILO_CATEGORIES['genomic-sequencing'].h1, href: '/services/genomic-sequencing' },
              { name: GENERIC_SILO_CATEGORIES['microbiome-testing'].h1, href: '/services/microbiome-testing' },
              { name: GENERIC_SILO_CATEGORIES['urology-tests'].h1, href: '/services/urology-tests' },
              ...STATIC_GENERIC_SILO_GUIDES.map((g) => ({
                name: `${g.keyword} Guide`,
                href: `/guides/${g.slug}`,
              })),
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
              <Link prefetch={false} key={page.href} href={page.href} className="px-4 py-3 rounded-xl bg-white border border-slate-100 shadow-sm text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition-all">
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
              <Link prefetch={false} key={product.slug} href={`/gmc/${product.slug}`} className="px-4 py-3 rounded-xl bg-white border border-slate-100 shadow-sm text-sm font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-600 hover:shadow-md transition-all">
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
                  prefetch={false}
                  href="/services/genetic-testing"
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  Genetic Testing Category Hub
                </Link>
                {STATIC_WES_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`/services/genetic-testing/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_GENETIC_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={ALLERGY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-all"
                >
                  Allergy Testing Category Hub
                </Link>
                {STATIC_ALLERGY_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${ALLERGY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-emerald-100 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_ALLERGY_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={NIPT_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-violet-50 border border-violet-200 text-xs font-bold text-violet-900 hover:bg-violet-100 transition-all"
                >
                  Prenatal Testing (NIPT) Category Hub
                </Link>
                {STATIC_NIPT_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${NIPT_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-violet-100 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_NIPT_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={DEXA_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all"
                >
                  Bone Health &amp; DEXA Category Hub
                </Link>
                {STATIC_DEXA_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${DEXA_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-amber-100 text-xs font-semibold text-slate-700 hover:border-amber-300 hover:text-amber-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_DEXA_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={LIQUID_BIOPSY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  Liquid Biopsy Category Hub
                </Link>
                {STATIC_LIQUID_BIOPSY_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${LIQUID_BIOPSY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_LIQUID_BIOPSY_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={HEALTH_CHECKUP_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 hover:bg-rose-100 transition-all"
                >
                  Health Checkups Category Hub
                </Link>
                {STATIC_HEALTH_CHECKUP_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${HEALTH_CHECKUP_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_HEALTH_CHECKUP_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={ULTRASOUND_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900 hover:bg-sky-100 transition-all"
                >
                  Ultrasound &amp; Sonography Category Hub
                </Link>
                {STATIC_ULTRASOUND_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${ULTRASOUND_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-sky-100 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_ULTRASOUND_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={PREGNANCY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 hover:bg-rose-100 transition-all"
                >
                  Pregnancy &amp; Fetal Medicine Category Hub
                </Link>
                {STATIC_PREGNANCY_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${PREGNANCY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_PREGNANCY_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={DOPPLER_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900 hover:bg-sky-100 transition-all"
                >
                  Doppler Studies Category Hub
                </Link>
                {STATIC_DOPPLER_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${DOPPLER_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-sky-100 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_DOPPLER_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={DIAGNOSTIC_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-all"
                >
                  Diagnostic Services Category Hub
                </Link>
                {STATIC_DIAGNOSTIC_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${DIAGNOSTIC_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-emerald-100 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_DIAGNOSTIC_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={PATHOLOGY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-[#881337] hover:bg-rose-100 transition-all"
                >
                  Pathology &amp; Lab Tests Category Hub
                </Link>
                {STATIC_PATHOLOGY_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${PATHOLOGY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-100 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-[#9f1239] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_PATHOLOGY_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={BREAST_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#fdf2f8] border border-[#fbcfe8] text-xs font-bold text-[#831843] hover:bg-pink-100 transition-all"
                >
                  Breast Imaging Category Hub
                </Link>
                {STATIC_BREAST_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${BREAST_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-pink-100 text-xs font-semibold text-slate-700 hover:border-pink-300 hover:text-[#be185d] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_BREAST_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={FERTILITY_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#f0fdfa] border border-[#99f6e4] text-xs font-bold text-[#115e59] hover:bg-teal-100 transition-all"
                >
                  Women&apos;s Health &amp; Fertility Category Hub
                </Link>
                {STATIC_FERTILITY_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${FERTILITY_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-[#dde4da] text-xs font-semibold text-slate-700 hover:border-[#115e59] hover:text-[#115e59] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                {STATIC_FERTILITY_GUIDES.map((g) => (
                  <Link
                    prefetch={false}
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
                    prefetch={false}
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
                  prefetch={false}
                  href={MRI_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F1F6FC] border border-[#0F4C81]/30 text-xs font-bold text-[#0F4C81] hover:bg-blue-100 transition-all"
                >
                  MRI Services Category Hub (92 Scans)
                </Link>
                {STATIC_MRI_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${MRI_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0F4C81] hover:text-[#0F4C81] transition-all"
                  >
                    {p.keyword}
                  </Link>
                ))}
                <Link
                  prefetch={false}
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
                    prefetch={false}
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

        {/* CT Scan Services 5-Level Silo */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center"><BookOpen size={20} className="text-[#0E7490]" /></div>
            CT Scan Services — 128-Slice Low-Dose MDCT (5-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-cyan-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#0F4C81] mb-3">
                Category Hub, 27 Core CT Scan Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  prefetch={false}
                  href={CT_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F1F6FC] border border-[#0F4C81]/30 text-xs font-bold text-[#0F4C81] hover:bg-blue-100 transition-all"
                >
                  CT Scan Services Category Hub (89 Scans)
                </Link>
                {STATIC_CT_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${CT_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0F4C81] hover:text-[#0F4C81] transition-all"
                  >
                    {p.keyword} ({p.startingPriceLabel})
                  </Link>
                ))}
                <Link
                  prefetch={false}
                  href={`/guides/${CT_COMPARISON_GUIDE.slug}`}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFFBF2] border border-[#B88A44]/40 text-xs font-bold text-[#6B3309] hover:bg-amber-100 transition-all"
                >
                  Guide: {CT_COMPARISON_GUIDE.keyword}
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#0F4C81] mb-3">
                128-Slice CT Scan — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {CT_MACRO_HUBS.map((hub) => (
                  <Link
                    prefetch={false}
                    key={hub.slug}
                    href={`${CT_SILO_BASE_PATH}/${PRIMARY_CT_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-[#F8FBFF] border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0F4C81] hover:text-[#0F4C81] transition-all text-center"
                  >
                    CT Scan in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PET CT & Nuclear Medicine 5-Level Silo */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center"><BookOpen size={20} className="text-purple-700" /></div>
            PET CT &amp; Nuclear Medicine — Digital ToF &amp; Gamma SPECT (5-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-purple-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Category Hub, 28 Core PET-CT &amp; Nuclear Medicine Pillars &amp; Comparison Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  prefetch={false}
                  href={PET_CT_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  PET CT &amp; Nuclear Medicine Hub (63 Protocols)
                </Link>
                {STATIC_PET_CT_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${PET_CT_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-purple-400 hover:text-purple-800 transition-all"
                  >
                    {p.keyword} ({p.startingPriceLabel})
                  </Link>
                ))}
                <Link
                  prefetch={false}
                  href={`/guides/${PET_CT_COMPARISON_GUIDE.slug}`}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all"
                >
                  Guide: {PET_CT_COMPARISON_GUIDE.keyword}
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                PET-CT &amp; Nuclear Medicine — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {PET_CT_MACRO_HUBS.map((hub) => (
                  <Link
                    prefetch={false}
                    key={hub.slug}
                    href={`${PET_CT_SILO_BASE_PATH}/${PRIMARY_PET_CT_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-purple-50/40 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-purple-400 hover:text-purple-800 transition-all text-center"
                  >
                    PET-CT in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cardiology -> Interventional Cardiology (5-Level Nested Silo — 26 Procedures) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center"><BookOpen size={20} className="text-rose-600" /></div>
            Cardiology &rarr; Interventional Cardiology (26 Procedures &amp; 5-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-purple-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Nested Sub-Silo Hub, All 26 Interventional Cardiology Procedures &amp; Decision Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  prefetch={false}
                  href={INTERVENTIONAL_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  Interventional Cardiology Hub (26 Procedures)
                </Link>
                {STATIC_INTERVENTIONAL_CARDIOLOGY_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${INTERVENTIONAL_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all"
                  >
                    {p.keyword} ({p.startingPriceLabel})
                  </Link>
                ))}
                <Link
                  prefetch={false}
                  href={`/guides/${INTERVENTIONAL_COMPARISON_GUIDE.slug}`}
                  className="px-3.5 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs font-bold text-fuchsia-900 hover:bg-fuchsia-100 transition-all"
                >
                  Guide: {INTERVENTIONAL_COMPARISON_GUIDE.keyword}
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Coronary Angioplasty &amp; Interventional Cardiology — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {INTERVENTIONAL_MACRO_HUBS.map((hub) => (
                  <Link
                    prefetch={false}
                    key={hub.slug}
                    href={`${INTERVENTIONAL_SILO_BASE_PATH}/${PRIMARY_INTERVENTIONAL_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-purple-50/40 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-purple-400 hover:text-purple-800 transition-all text-center"
                  >
                    Angioplasty in {hub.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Liver Health -> Liver Fibrosis Assessment & FibroScan® (5-Level Nested Silo — 10 Pillars + Sub-Hub) */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center"><BookOpen size={20} className="text-emerald-700" /></div>
            Liver Health &rarr; Liver Fibrosis Assessment &amp; FibroScan&reg; (5-Level Silo)
          </h2>
          <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-800 mb-3">
                Hubs, All 10 Canonical Liver &amp; FibroScan&reg; Pages &amp; Clinical Guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <Link
                  prefetch={false}
                  href={LIVER_HEALTH_HUB_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-all"
                >
                  Liver Health Category Hub
                </Link>
                <Link
                  prefetch={false}
                  href={LIVER_SILO_BASE_PATH}
                  className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100 transition-all"
                >
                  Liver Fibrosis Assessment Hub (107 Protocols)
                </Link>
                {STATIC_LIVER_FIBROSCAN_PAGES.map((p) => (
                  <Link
                    prefetch={false}
                    key={p.slug}
                    href={`${LIVER_SILO_BASE_PATH}/${p.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:text-purple-700 transition-all"
                  >
                    {p.keyword} ({p.startingPriceLabel})
                  </Link>
                ))}
                <Link
                  prefetch={false}
                  href={`/guides/${LIVER_COMPARISON_GUIDE.slug}`}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all"
                >
                  Guide: {LIVER_COMPARISON_GUIDE.keyword}
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-800 mb-3">
                Liver FibroScan&reg; Test — 9 Regional Macro-Hubs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {LIVER_MACRO_HUBS.map((hub) => (
                  <Link
                    prefetch={false}
                    key={hub.slug}
                    href={`${LIVER_SILO_BASE_PATH}/${PRIMARY_LIVER_SLUG}/${hub.slug}`}
                    className="px-3 py-2 rounded-lg bg-purple-50/40 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-purple-400 hover:text-purple-800 transition-all text-center"
                  >
                    FibroScan&reg; in {hub.shortName}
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
                !(s in PET_CT_VARIANT_ALIAS_REDIRECT_MAP) &&
                !(s in LIVER_VARIANT_ALIAS_REDIRECT_MAP) &&
                s !== 'brain-ct-scan' &&
                s !== 'ct-coronary-angiography' &&
                s !== 'diagnostic-services' &&
                s !== 'pathology-lab-tests' &&
                s !== 'breast-imaging' &&
                s !== 'womens-fertility' &&
                s !== 'mri-services' &&
                getEffectiveStatus(servicePath(s)) === 'published',
            );
            if (slugs.length === 0) return null;
            return (
              <div key={category} className="mb-8">
                <h3 className="text-lg font-bold text-slate-800 mb-3 pb-2 border-b border-slate-200">{category} ({slugs.length})</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {slugs.map(slug => (
                    <Link
                      prefetch={false}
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
                    : isCtPillarSlug(slug)
                      ? `${CT_SILO_BASE_PATH}/${slug}`
                      : isPetCtPillarSlug(slug)
                        ? `${PET_CT_SILO_BASE_PATH}/${slug}`
                        : isInterventionalPillarSlug(slug)
                          ? `${INTERVENTIONAL_SILO_BASE_PATH}/${slug}`
                          : isLiverPillarSlug(slug)
                            ? `${LIVER_SILO_BASE_PATH}/${slug}`
                            : slug === 'liver-fibrosis-assessment'
                              ? LIVER_SILO_BASE_PATH
                              : servicePath(slug)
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

        {/* XML Sitemaps & JSON-LD Catalogs Reference */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center"><FileText size={20} className="text-slate-600" /></div>
            XML Sitemaps &amp; Schema APIs (for Search Engines)
          </h2>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
            <div>
              <p className="text-sm text-slate-500 font-medium mb-4">
                Dynamic machine-readable XML sitemap shards generated strictly from published pages (`status = &apos;published&apos;`).
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-all text-center flex flex-col items-center justify-center gap-0.5">
                  <span>Master Index</span>
                  <span className="text-[10px] text-blue-500 font-normal">/sitemap.xml</span>
                </a>
                {listSitemapShards().map((file) => {
                  const label = file.replace(/^services-/, '').replace(/\.xml$/, '').replace(/-/g, ' ').toUpperCase();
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
                })}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-700 mb-3">
                Unified JSON-LD Catalog Endpoints (/api/schema/[category])
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                {getCategorySlugs().map((cat) => (
                  <a
                    key={cat}
                    href={`/api/schema/${cat}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-violet-50 border border-violet-100 text-xs font-semibold text-violet-800 hover:border-violet-300 hover:bg-violet-100 transition-all text-center"
                  >
                    {getCategoryLabel(cat)}
                  </a>
                ))}
                <a
                  href="/api/schema/interventional-cardiology"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900 hover:border-rose-300 hover:bg-rose-100 transition-all text-center"
                >
                  Interventional Cardiology
                </a>
                <a
                  href="/api/schema/liver-fibroscan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 hover:border-emerald-300 hover:bg-emerald-100 transition-all text-center"
                >
                  Liver &amp; FibroScan&reg;
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
