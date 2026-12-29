import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen } from 'lucide-react';
import ServiceHero from '@/components/blocks/ServiceHero';
import { STATIC_GENETIC_GUIDES } from '@/config/wes-test';
import { STATIC_ALLERGY_GUIDES } from '@/config/allergy-test';
import { STATIC_NIPT_GUIDES } from '@/config/nipt-test';
import { STATIC_DEXA_GUIDES } from '@/config/dexa-scan';
import { STATIC_LIQUID_BIOPSY_GUIDES } from '@/config/liquid-biopsy';
import { STATIC_HEALTH_CHECKUP_GUIDES } from '@/config/health-checkup';
import { STATIC_GENERIC_SILO_GUIDES } from '@/config/generic-silos';
import { buildRobotsMetadata } from '@/lib/seo/indexing-policy';

export const revalidate = 86400;

const BASE_URL = 'https://www.henoticdiagnostics.com';
const HERO_IMAGE =
  'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-bioinformatics-genomic-data-analysis-mobile-with-bg.webp';

export const metadata: Metadata = {
  title: { absolute: 'Clinical Genomics & Diagnostic Guides | Henotic Diagnostics' },
  description:
    'Evidence-based diagnostic comparison guides covering Whole Exome Sequencing (WES) vs Clinical Exome (CES) vs WGS, Specific IgE Allergy Blood Test vs Skin Prick Test vs Total IgE, NIPT vs Double Marker vs Amniocentesis, DEXA Scan vs Nuclear Bone Scan vs Quantitative CT, and Liquid Biopsy NGS vs Tissue Biopsy vs Single-Gene PCR.',
  alternates: { canonical: `${BASE_URL}/guides` },
  robots: buildRobotsMetadata(true),
};

export default function GuidesIndexPage() {
  const allGuides = [
    ...STATIC_GENETIC_GUIDES.map((g) => ({ ...g, category: 'Genetic Testing & WES' })),
    ...STATIC_ALLERGY_GUIDES.map((g) => ({ ...g, category: 'Allergy Testing & Specific IgE' })),
    ...STATIC_NIPT_GUIDES.map((g) => ({ ...g, category: 'NIPT & Prenatal Genetic Screening' })),
    ...STATIC_DEXA_GUIDES.map((g) => ({ ...g, category: 'Bone Health & DEXA Densitometry' })),
    ...STATIC_LIQUID_BIOPSY_GUIDES.map((g) => ({
      ...g,
      category: 'Liquid Biopsy NGS & ctDNA Oncology',
    })),
    ...STATIC_HEALTH_CHECKUP_GUIDES.map((g) => ({
      ...g,
      category: 'Health Checkups & Preventive Screening',
    })),
    ...STATIC_GENERIC_SILO_GUIDES.map((g) => ({
      ...g,
      category: g.categoryTitle,
    })),
  ];

  return (
    <div
      className="min-h-screen text-slate-900 font-sans antialiased mt-[80px] pb-16"
      style={{
        background:
          'linear-gradient(135deg, #eef4ff 0%, #f5f0ff 36%, #fdf2f8 70%, #ecfdf5 100%)',
      }}
    >
      <ServiceHero
        title="Clinical Genomics & Diagnostic Guides"
        subtitle="Physician-reviewed comparison guides explaining sequencing scope, Specific IgE allergy blood accuracy, diagnostic yield, and transparent India pricing."
        customBreadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/guides' },
        ]}
        heroImageOverride={HERO_IMAGE}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allGuides.map((guide) => (
            <Link
              prefetch={false}
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group rounded-[2rem] bg-white border border-purple-100 hover:border-purple-300 shadow-sm hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              <Image
                src={guide.heroImage}
                alt={guide.heroImageAlt}
                width={800}
                height={420}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
                quality={75}
                className="w-full h-52 object-cover"
              />
              <div className="p-6 space-y-3 flex-1 flex flex-col">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-purple-700">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {guide.category} · {guide.eyebrow}
                </span>
                <h2 className="text-xl font-black text-slate-950 group-hover:text-purple-800">{guide.h1}</h2>
                <p className="text-sm text-slate-600 flex-1">{guide.heroSubtitle}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-purple-700">
                  Read Comparison Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
