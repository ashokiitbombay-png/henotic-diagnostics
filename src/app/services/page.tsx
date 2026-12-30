import React from "react";
import Link from "next/link";
import { services } from "@/config/services";
import ServicesSearchFilter from "@/components/features/ServicesSearchFilter";
import ServiceHero from '@/components/blocks/ServiceHero';
import { ALLERGY_SILO_REDIRECTED_SLUGS, BREAST_SILO_REDIRECTED_SLUGS, DEXA_SILO_REDIRECTED_SLUGS, DIAGNOSTIC_SILO_REDIRECTED_SLUGS, DOPPLER_SILO_REDIRECTED_SLUGS, FERTILITY_SILO_REDIRECTED_SLUGS, HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS, LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS, NIPT_SILO_REDIRECTED_SLUGS, PATHOLOGY_SILO_REDIRECTED_SLUGS, PREGNANCY_SILO_REDIRECTED_SLUGS, ULTRASOUND_SILO_REDIRECTED_SLUGS, isRedirectedServiceSlug } from "@/lib/seo/indexing-policy";
import { isAllergyPillarSlug, ALLERGY_SILO_BASE_PATH } from "@/config/allergy-test";
import { isBreastPillarSlug, BREAST_SILO_BASE_PATH } from "@/config/breast-imaging";
import { isFertilityPillarSlug, FERTILITY_SILO_BASE_PATH } from "@/config/womens-fertility";
import { isMriPillarSlug, MRI_SILO_BASE_PATH } from "@/config/mri-services";
import { isDexaPillarSlug, DEXA_SILO_BASE_PATH } from "@/config/dexa-scan";
import { isDiagnosticPillarSlug, DIAGNOSTIC_SILO_BASE_PATH } from "@/config/diagnostic-center";
import { isDopplerPillarSlug, DOPPLER_SILO_BASE_PATH } from "@/config/doppler-scan";
import { isHealthCheckupPillarSlug, HEALTH_CHECKUP_SILO_BASE_PATH } from "@/config/health-checkup";
import { isLiquidBiopsyPillarSlug, LIQUID_BIOPSY_SILO_BASE_PATH } from "@/config/liquid-biopsy";
import { isNiptPillarSlug, NIPT_SILO_BASE_PATH } from "@/config/nipt-test";
import { isPathologyPillarSlug, PATHOLOGY_SILO_BASE_PATH } from "@/config/pathology-test";
import { isPregnancyPillarSlug, PREGNANCY_SILO_BASE_PATH } from "@/config/pregnancy-scan";
import { isUltrasoundPillarSlug, ULTRASOUND_SILO_BASE_PATH } from "@/config/ultrasound-scan";
import { isWesPillarSlug } from "@/config/wes-test";
import { Metadata } from "next";
import { servicePath } from '@/lib/pseo/urls';

export const metadata: Metadata = {
  title: "Diagnostic Services Directory | Henotic Diagnostics",
  description: "Browse our directory of 400+ NABL-accredited diagnostic services, including 3T MRI, 128-Slice CT, Ultrasound, Cardiology, and Pathology tests.",
  alternates: {
    canonical: "https://www.henoticdiagnostics.com/services"
  },
  openGraph: {
    title: "Diagnostic Services Directory | Henotic Diagnostics",
    description: "Browse our directory of 400+ NABL-accredited diagnostic services, including 3T MRI, 128-Slice CT, Ultrasound, Cardiology, and Pathology tests.",
    url: "https://www.henoticdiagnostics.com/services",
    type: "website",
    images: [{
      url: "https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp",
      width: 1200,
      height: 630,
      alt: "Henotic Diagnostics Services Directory",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diagnostic Services Directory | Henotic Diagnostics",
    description: "Browse 400+ NABL-accredited diagnostic services in Mumbai & Navi Mumbai.",
    images: ["https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp"],
  },
};

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  href?: string;
}

// Helper to determine category based on slug
function getServiceCategory(slug: string): string {
  const s = slug.toLowerCase();
  
  if (s.includes("cardiac-ct") || s.includes("cardiac-mri") || s.includes("cardiac-pet") || s.includes("renal-scan")) {
    return "Imaging";
  }
  
  if (
    s.includes("2d-echo") || 
    s.includes("echo-test") || 
    s.includes("echocardiography") || 
    s.includes("tmt") || 
    s.includes("stress") || 
    s.includes("holter") || 
    s.includes("ecg") || 
    s.includes("electrocardiogram") || 
    s.includes("angiography") || 
    s.includes("angioplasty") || 
    s.includes("tavr") || 
    s.includes("catheterization") || 
    s.includes("heart-health") || 
    s.includes("cardiac-health") ||
    s.includes("cardiac-risk") ||
    s.includes("cardiac-evaluation") ||
    s.includes("cardiac-screening")
  ) {
    return "Cardiology";
  }
  
  if (
    s.includes("checkup") || 
    s.includes("check-up") || 
    s.includes("screening") || 
    s.includes("wellness") || 
    s.includes("diagnostic-center") || 
    s.includes("imaging-center") || 
    s.includes("radiology-center") || 
    s.includes("pathology-lab") || 
    s.includes("diagnostic-lab") || 
    s.includes("diagnostic-services") || 
    s.includes("medical-diagnostics") ||
    s.includes("radiology-services")
  ) {
    return "Preventive";
  }
  
  if (
    s.includes("blood") || 
    s.includes("lab-test") || 
    s.includes("pathology-test") || 
    s.includes("cbc") || 
    s.includes("lipid") || 
    s.includes("thyroid") || 
    s.includes("liver") || 
    s.includes("kidney") || 
    s.includes("diabetes") || 
    s.includes("hba1c") || 
    s.includes("vitamin") || 
    s.includes("iron") || 
    s.includes("urine") || 
    s.includes("stool") || 
    s.includes("hormone") || 
    s.includes("allergy") || 
    s.includes("tumor") || 
    s.includes("infection") || 
    s.includes("covid") || 
    s.includes("dengue") || 
    s.includes("malaria") || 
    s.includes("typhoid") || 
    s.includes("prenatal") || 
    s.includes("nipt") || 
    s.includes("nips") || 
    s.includes("nippt") || 
    s.includes("karyotype") || 
    s.includes("chromosomal") || 
    s.includes("chromosome") || 
    s.includes("genetic") || 
    s.includes("dna") || 
    s.includes("paternity") || 
    s.includes("molecular") || 
    s.includes("cytogenetics")
  ) {
    return "Pathology";
  }
  
  return "Imaging";
}

// Helper to construct a Title Case representation of slugs
function getServiceTitle(slug: string): string {
  const uppercaseWords = new Set([
    "mri", "ct", "pet", "dexa", "ecg", "tmt", "bmd", "kub", "hba1c", "nipt", 
    "nips", "nippt", "hsg", "ssg", "dtpa", "ec", "gfr", "bpp", "dvt", "hrct", 
    "fdg", "spect", "abpm", "tavr", "usg", "wes", "ces", "wgs", "mtdna", "cnv", "ngs"
  ]);
  
  return slug
    .split("-")
    .map(word => {
      const w = word.toLowerCase();
      if (uppercaseWords.has(w)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

// Helper to generate description
function getServiceDesc(slug: string, title: string, category: string): string {
  if (category === "Imaging") {
    return `Advanced high-resolution ${title} imaging services utilizing state-of-the-art diagnostic technology for precise results.`;
  }
  if (category === "Pathology") {
    return `Accurate clinical pathology testing for ${title} under strict NABL quality control guidelines with same-day reports.`;
  }
  if (category === "Cardiology") {
    return `Comprehensive cardiac diagnostics including ${title} to monitor heart functions, guided by experienced cardiologists.`;
  }
  return `Preventive healthcare package for ${title} to assess overall health parameters and identify early risk indicators.`;
}

export default function ServicesIndexPage() {
  // Map canonical/non-redirected slugs from database to full service items
  const mappedServices: ServiceItem[] = services
    .filter(
      (slug) =>
        !isRedirectedServiceSlug(slug) &&
        slug !== 'allergy-testing' &&
        slug !== 'prenatal-testing' &&
        slug !== 'bone-health' &&
        slug !== 'liquid-biopsy' &&
        slug !== 'health-checkups' &&
        slug !== 'ultrasound-sonography' &&
        slug !== 'pregnancy-fetal-medicine' &&
        slug !== 'doppler-studies' &&
        slug !== 'diagnostic-services' &&
        slug !== 'pathology-lab-tests' &&
        slug !== 'breast-imaging' &&
        slug !== 'womens-fertility' &&
      slug !== 'mri-services' &&
        !(slug in ALLERGY_SILO_REDIRECTED_SLUGS && !isAllergyPillarSlug(slug)) &&
        !(slug in NIPT_SILO_REDIRECTED_SLUGS && !isNiptPillarSlug(slug)) &&
        !(slug in DEXA_SILO_REDIRECTED_SLUGS && !isDexaPillarSlug(slug)) &&
        !(slug in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS && !isLiquidBiopsyPillarSlug(slug)) &&
        !(slug in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS && !isHealthCheckupPillarSlug(slug)) &&
        !(slug in ULTRASOUND_SILO_REDIRECTED_SLUGS && !isUltrasoundPillarSlug(slug)) &&
        !(slug in PREGNANCY_SILO_REDIRECTED_SLUGS && !isPregnancyPillarSlug(slug)) &&
        !(slug in DOPPLER_SILO_REDIRECTED_SLUGS && !isDopplerPillarSlug(slug)) &&
        !(slug in DIAGNOSTIC_SILO_REDIRECTED_SLUGS && !isDiagnosticPillarSlug(slug)) &&
        !(slug in PATHOLOGY_SILO_REDIRECTED_SLUGS && !isPathologyPillarSlug(slug)) &&
        !(slug in BREAST_SILO_REDIRECTED_SLUGS && !isBreastPillarSlug(slug)) &&
        !(slug in FERTILITY_SILO_REDIRECTED_SLUGS && !isFertilityPillarSlug(slug)),
    )
    .map(slug => {
      const title = getServiceTitle(slug);
      const category = getServiceCategory(slug);
      const desc = getServiceDesc(slug, title, category);
      const href = isWesPillarSlug(slug)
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
                                : servicePath(slug);

      return {
        id: slug,
        title,
        category,
        desc,
        href,
      };
    });

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px] overflow-hidden">
      
      {/* 🤖 SSR ItemList Schema — helps AI systems enumerate all diagnostic services */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Diagnostic Services at Henotic Diagnostics",
          "description": "Complete directory of 400+ diagnostic tests including MRI, CT scan, PET-CT, ultrasound, blood tests, and health checkup packages.",
          "numberOfItems": mappedServices.length,
          "itemListElement": mappedServices.slice(0, 50).map((service, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": service.title,
            "url": `https://www.henoticdiagnostics.com${service.href ?? servicePath(service.id)}`,
          })),
        }) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.henoticdiagnostics.com" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.henoticdiagnostics.com/services" },
          ],
        }) }}
      />

      {/* 🌟 Premium Service Hero with Breadcrumbs & Accreditations */}
      <ServiceHero isServicesIndex hideBreadcrumbSchema />

      {/* Featured Genetic Testing & Whole Exome Sequencing Physical Silo Callout */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        <div className="rounded-3xl bg-gradient-to-r from-purple-900 via-violet-800 to-fuchsia-800 text-white p-6 md:p-8 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-purple-200 mb-1">
              Molecular Genetics Physical Silo
            </p>
            <h2 className="text-xl md:text-2xl font-black">
              Whole Exome Sequencing (WES) &amp; Clinical Genomics Hub
            </h2>
            <p className="text-sm text-purple-100/90 mt-1 max-w-2xl">
              Explore Singleton WES, Trio WES, Clinical Exome Sequencing (CES), Prenatal WES, WES + mtDNA, and our WES vs CES vs WGS comparison guide across 350 Maharashtra localities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              prefetch={false}
              href="/services/genetic-testing"
              className="px-5 py-2.5 rounded-xl bg-white text-purple-900 font-extrabold text-sm hover:bg-purple-50 transition-all"
            >
              Open Genetic Testing Hub →
            </Link>
            <Link
              prefetch={false}
              href="/guides/whole-exome-sequencing-vs-clinical-exome-vs-wgs"
              className="px-5 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-sm hover:bg-white/25 transition-all"
            >
              WES vs CES vs WGS Guide
            </Link>
            <Link
              prefetch={false}
              href="/services/allergy-testing"
              className="px-5 py-2.5 rounded-xl bg-emerald-400/20 border border-emerald-200/40 text-white font-bold text-sm hover:bg-emerald-400/30 transition-all"
            >
              Allergy Testing Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/prenatal-testing"
              className="px-5 py-2.5 rounded-xl bg-pink-400/20 border border-pink-200/40 text-white font-bold text-sm hover:bg-pink-400/30 transition-all"
            >
              NIPT &amp; Prenatal Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/bone-health"
              className="px-5 py-2.5 rounded-xl bg-amber-400/20 border border-amber-200/40 text-white font-bold text-sm hover:bg-amber-400/30 transition-all"
            >
              Bone Health &amp; DEXA Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/liquid-biopsy"
              className="px-5 py-2.5 rounded-xl bg-indigo-400/20 border border-indigo-200/40 text-white font-bold text-sm hover:bg-indigo-400/30 transition-all"
            >
              Liquid Biopsy Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/ultrasound-sonography"
              className="px-5 py-2.5 rounded-xl bg-sky-400/20 border border-sky-200/40 text-white font-bold text-sm hover:bg-sky-400/30 transition-all"
            >
              Ultrasound &amp; Sonography Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/pregnancy-fetal-medicine"
              className="px-5 py-2.5 rounded-xl bg-rose-400/20 border border-rose-200/40 text-white font-bold text-sm hover:bg-rose-400/30 transition-all"
            >
              Pregnancy &amp; Fetal Medicine Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/doppler-studies"
              className="px-5 py-2.5 rounded-xl bg-cyan-400/20 border border-cyan-200/40 text-white font-bold text-sm hover:bg-cyan-400/30 transition-all"
            >
              Doppler Studies Hub →
            </Link>
            <Link
              prefetch={false}
              href="/services/diagnostic-services"
              className="px-5 py-2.5 rounded-xl bg-emerald-400/25 border border-emerald-200/40 text-white font-bold text-sm hover:bg-emerald-400/35 transition-all"
            >
              Diagnostic Services Hub →
            </Link>
          </div>
        </div>
      </section>

      {/* Services search/filter (Client Component Wrapper) */}
      <ServicesSearchFilter initialServices={mappedServices} />

      {/* Static directory list for crawlers (Aids Search Indexing & Internal Linking) */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <h2 className="text-lg font-black text-slate-800 uppercase tracking-widest mb-6">Complete A-Z Diagnostics Directory</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 text-xs font-semibold text-slate-600">
            {mappedServices.map((service) => (
              <Link
                prefetch={false} 
                key={service.id}
                href={service.href ?? servicePath(service.id)}
                className="hover:text-blue-600 transition-colors p-2 bg-slate-50 hover:bg-blue-50 rounded-xl border border-slate-100 truncate block"
                title={`View ${service.title}`}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Need a Customized Health Package?</h2>
          <p className="text-lg text-slate-600 font-medium mb-10">Our medical experts can help you select the exact tests required based on your doctor's prescription or health goals.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link prefetch={false} href="/contact#booking" className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-8 rounded-2xl shadow-lg transition-all text-lg">
              Book Appointment
            </Link>
            <a href="tel:08879327184" className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold py-4 px-8 rounded-2xl shadow-sm border border-slate-200 transition-all text-lg flex items-center justify-center gap-2">
              Call Support
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}