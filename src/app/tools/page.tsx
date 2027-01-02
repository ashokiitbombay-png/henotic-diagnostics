import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ClinicalToolsHub from '@/components/tools/ClinicalToolsHub';
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd';
import { serializeJsonLd } from '@/lib/schema/globalSchema';

export const metadata: Metadata = {
  title: 'Clinical Tools, Symptom Matcher & Biomarker Calculators | Henotic',
  description:
    'Free interactive patient tools: Symptom-to-Test Matcher (EN/HI/MR), Fasting & Test Prep Checklist, Nearest NABL Center PIN/GPS Finder, Asian-Indian BMI, CKD-EPI 2021 eGFR, HbA1c eAG & FIB-4 Liver Index.',
  alternates: {
    canonical: 'https://www.henoticdiagnostics.com/tools',
  },
  openGraph: {
    title: 'Clinical Tools & Test Prep Suite | Henotic Diagnostics',
    description:
      'Match symptoms to NABL-accredited scans, plan fasting cutoffs, find your nearest imaging center by PIN/GPS, and compute eGFR, FIB-4, HbA1c eAG & Asian-Indian BMI.',
    url: 'https://www.henoticdiagnostics.com/tools',
    type: 'website',
    siteName: 'Henotic Diagnostics',
    images: [
      {
        url: 'https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp',
        width: 1200,
        height: 630,
        alt: 'Henotic Diagnostics Interactive Clinical Tools Suite',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clinical Tools & Biomarker Calculators | Henotic',
    description:
      'Symptom matcher, fasting checklist, PIN/GPS center finder, and CKD-EPI 2021 eGFR, FIB-4, HbA1c eAG & Asian-Indian BMI calculators.',
    images: [
      'https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp',
    ],
  },
};

const TOOLS_FAQS = [
  {
    q: 'Are the CKD-EPI 2021 eGFR, FIB-4, HbA1c eAG, and BMI calculators a medical diagnosis?',
    a: 'No. These tools provide standardized educational estimates based on published clinical formulas (2021 race-free CKD-EPI, Sterling FIB-4, ADA eAG, and WHO Asia-Pacific BMI). Always confirm treatment or contrast decisions with your physician or radiologist.',
  },
  {
    q: 'How does the Fasting & Test Prep Checklist handle multiple tests on the same day?',
    a: 'When you select multiple tests (for example, Full Body Checkup + Whole Abdomen Ultrasound), the tool automatically computes the longest required fasting window, sets the exact clock cutoff from your appointment time, and adds visit optimization tips.',
  },
  {
    q: 'Can I search symptoms and view tool instructions in Hindi or Marathi?',
    a: 'Yes. Use the EN / हिं / मरा switcher at the top of the tools page to switch interface instructions into English, Hindi, or Marathi. You can also search symptoms directly in Devanagari script such as कमर दर्द, पाठदुखी, मधुमेह, or थायरॉईड.',
  },
];

export default function ClinicalToolsPage() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': 'https://www.henoticdiagnostics.com/tools#webpage',
        url: 'https://www.henoticdiagnostics.com/tools',
        name: 'Clinical Tools, Symptom Matcher & Biomarker Calculators',
        description:
          'Interactive patient utility suite for diagnostic test matching, fasting prep timelines, nearest NABL center discovery, and biomarker indices.',
        publisher: { '@id': 'https://www.henoticdiagnostics.com/#diagnosticlab' },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Henotic Clinical Tools Suite',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'All',
        url: 'https://www.henoticdiagnostics.com/tools',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: TOOLS_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px]">
      <BreadcrumbJsonLd pathname="/tools" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webAppSchema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-[#1e1b4b] py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 text-blue-200 border border-white/20 font-extrabold text-xs tracking-widest uppercase">
            Patient Decision Support · Free
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Interactive Clinical Tools &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-pink-300">
              Test Prep Suite
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-blue-100 font-medium max-w-3xl mx-auto">
            Match symptoms in English, Hindi, or Marathi, plan your fasting timeline, locate the nearest NABL center by PIN or GPS, and compute Asian-Indian BMI, eGFR, HbA1c eAG, and FIB-4 scores.
          </p>
        </div>
      </section>

      {/* Main Interactive Hub */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
        <Suspense
          fallback={
            <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center text-sm font-bold text-slate-600">
              Loading Clinical Tools Suite...
            </div>
          }
        >
          <ClinicalToolsHub />
        </Suspense>

        {/* FAQs */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="divide-y divide-slate-100">
            {TOOLS_FAQS.map((faq) => (
              <details key={faq.q} className="py-4 group">
                <summary className="cursor-pointer font-extrabold text-sm text-slate-900 list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-blue-600 font-black text-lg group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
