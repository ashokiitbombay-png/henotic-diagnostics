import type { WesGuideContent } from './types';

export const STATIC_GENETIC_GUIDES: WesGuideContent[] = [
  {
    slug: 'whole-exome-sequencing-vs-clinical-exome-vs-wgs',
    keyword: 'Whole Exome Sequencing vs Clinical Exome vs WGS',
    metaTitle: 'WES vs Clinical Exome (CES) vs WGS Guide | Cost & Yield',
    metaDescription:
      'Compare Whole Exome Sequencing (WES) vs Clinical Exome (CES) vs Whole Genome Sequencing (WGS) by gene count, diagnostic yield, turnaround time & India pricing.',
    eyebrow: 'Clinical Genomics Decision Guide · CAP / NABL Aligned',
    h1: 'Whole Exome Sequencing (WES) vs Clinical Exome (CES) vs Whole Genome Sequencing (WGS)',
    heroSubtitle:
      'An evidence-based clinical comparison written for physicians, pediatricians, fetal medicine specialists, and families choosing between ~6,000-gene CES, 20,000+ gene WES (Singleton/mtDNA/Trio), and 100% genome WGS.',
    quickAnswer:
      'Clinical Exome Sequencing (CES, ₹14,500) covers ~6,000–8,000 known disease genes and suits classic Mendelian syndromes. Whole Exome Sequencing (WES, ₹40,000 Singleton / ₹60,000 WES+mtDNA & CNV / ₹85,000 Trio) reads all ~20,000 protein-coding genes (~85% of known disease variants) with strong reanalysis value. Whole Genome Sequencing (WGS, ₹45,000+) sequences both coding exons and non-coding introns for deep intronic or structural variants.',
    heroImage:
      'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-bioinformatics-genomic-data-analysis-mobile-with-bg.webp',
    heroImageAlt:
      'Comparison of Whole Exome Sequencing, Clinical Exome Sequencing, and Whole Genome Sequencing at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Genomic Scope',
        ces: 'Targeted known Mendelian disease genes only',
        wes: 'All ~20,000 human protein-coding genes (exons + splice sites)',
        wgs: 'Complete nuclear + mitochondrial DNA (coding & non-coding)',
      },
      {
        dimension: 'Approximate Gene Count',
        ces: '~6,000 – 8,000 OMIM Genes',
        wes: '~20,000+ Coding Genes (+ 37 mtDNA option)',
        wgs: '~20,000+ Genes + Regulatory / Intronic Regions',
      },
      {
        dimension: '% of Human Genome Sequenced',
        ces: '~0.4% – 0.6%',
        wes: '~1.0% – 2.0%',
        wgs: '~98% – 100%',
      },
      {
        dimension: '% of Known Disease Variants Covered',
        ces: '~70% – 75% (established genes only)',
        wes: '~85% of known Mendelian disease mutations',
        wgs: '~95%+ (adds deep intronic & structural)',
      },
      {
        dimension: 'Typical Mean Sequencing Depth',
        ces: '100 – 150× high targeted depth',
        wes: '100 – 120× mean depth',
        wgs: '30 – 40× uniform whole-genome depth',
      },
      {
        dimension: 'SNVs & Small InDels',
        ces: 'Included (high accuracy)',
        wes: 'Included (high accuracy)',
        wgs: 'Included (uniform GC coverage)',
      },
      {
        dimension: 'Exon-Level CNVs & Microdeletions',
        ces: 'Limited / selected exons',
        wes: 'Included in WES + mtDNA & CNV / Trio WES',
        wgs: 'Best-in-class structural & CNV calling',
      },
      {
        dimension: 'Mitochondrial Genome (37 Genes)',
        ces: 'Not standard',
        wes: 'Included in WES + mtDNA & Trio WES',
        wgs: 'Included (depth varies by tissue)',
      },
      {
        dimension: 'Deep Intronic & Regulatory Variants',
        ces: 'Not covered',
        wes: 'Canonical splice boundaries only (±10–20 bp)',
        wgs: 'Covered (best for cryptic splice defects)',
      },
      {
        dimension: 'Typical Diagnostic Yield (Rare Disease)',
        ces: '20% – 30%',
        wes: '25–35% (Singleton) · 40–55%+ (Trio)',
        wgs: '45% – 60%+ (highest in unsolved WES)',
      },
      {
        dimension: 'Future Reanalysis Value',
        ces: 'Limited (missed newly discovered genes)',
        wes: 'High (all 20,000+ genes already captured)',
        wgs: 'Maximum (coding + non-coding archival data)',
      },
      {
        dimension: 'Turnaround Time (TAT)',
        ces: '2 – 3 Weeks',
        wes: '3 – 4 Weeks',
        wgs: '4 – 6 Weeks',
      },
      {
        dimension: 'Henotic Transparent Tariff (INR)',
        ces: '₹14,500 (MRP ₹20,000)',
        wes: '₹40,000 (Singleton) · ₹60,000 (WES+mtDNA) · ₹85,000 (Trio)',
        wgs: 'Starting ₹45,000 (MRP ₹65,000)',
      },
      {
        dimension: 'Sample Type & Fasting',
        ces: '3–5 mL EDTA blood · No fasting',
        wes: '3–5 mL EDTA blood / Saliva · No fasting',
        wgs: '3–5 mL EDTA blood · No fasting',
      },
    ],
    decisionCards: [
      {
        id: 'choose-ces',
        badge: 'Cost-Effective Entry',
        title: 'Choose Clinical Exome (CES) When…',
        priceTag: '₹14,500',
        bestFor: [
          'Symptoms clearly match a well-known Mendelian disorder cataloged in OMIM',
          'You want a focused first-tier NGS test at the lowest entry cost',
          'A narrower gene list simplifies interpretation with fewer uncertain VUS calls',
        ],
        ctaLabel: 'Explore Clinical Exome (CES)',
        href: '/services/genetic-testing/clinical-exome-sequencing',
        accentClass: 'border-purple-200 bg-purple-50/70',
      },
      {
        id: 'choose-wes',
        badge: 'Most Ordered Balance',
        title: 'Choose Singleton / mtDNA WES When…',
        priceTag: '₹40,000 – ₹60,000',
        bestFor: [
          'Rare, multisystem, or overlapping neuro/metabolic symptoms defy a single panel',
          'Mitochondrial DNA (37 genes) and exon-level CNVs must be screened together',
          'You want future-proof 20,000+ gene data ready for 12–24 month reanalysis',
        ],
        ctaLabel: 'Explore Whole Exome (WES)',
        href: '/services/genetic-testing/whole-exome-sequencing',
        accentClass: 'border-emerald-200 bg-emerald-50/70',
      },
      {
        id: 'choose-trio',
        badge: 'Highest Exome Yield',
        title: 'Choose Trio WES When…',
        priceTag: '₹85,000',
        bestFor: [
          'Pediatric epilepsy, autism, developmental delay, or NICU diagnostic odysseys',
          'Prenatal ultrasound structural anomalies requiring definitive parental phasing',
          'Exact family-planning recurrence risk & fewest uncertain VUS calls are critical',
        ],
        ctaLabel: 'Explore Trio WES',
        href: '/services/genetic-testing/trio-whole-exome-sequencing',
        accentClass: 'border-pink-200 bg-pink-50/70',
      },
      {
        id: 'choose-wgs',
        badge: 'Comprehensive Escalation',
        title: 'Choose Whole Genome (WGS) When…',
        priceTag: 'From ₹45,000',
        bestFor: [
          'Prior Whole Exome Sequencing (Singleton or Trio) returned negative',
          'Deep intronic mutations, balanced translocations, or complex SVs are suspected',
          'Uniform coverage across GC-rich first exons and non-coding promoters is needed',
        ],
        ctaLabel: 'Explore Whole Genome (WGS)',
        href: '/services/whole-genome-sequencing',
        accentClass: 'border-indigo-200 bg-indigo-50/70',
      },
    ],
    sections: [
      {
        heading: '1. Clinical Exome (CES) vs Whole Exome Sequencing (WES): The Real Trade-Off',
        body: 'Both CES and WES use hybrid-capture Next-Generation Sequencing on the coding regions of DNA, yet their clinical horizon differs dramatically. CES enriches only ~6,000–8,000 genes already linked to human disease at panel design time—meaning it cannot detect mutations in newly discovered genes even on reanalysis. WES captures every protein-coding gene (~20,000+) at 100–120× mean depth, preserving full reanalysis value as medical genetics rapidly publishes hundreds of new disease genes each year.',
      },
      {
        heading: '2. Why Adding Mitochondrial DNA (mtDNA) & Trio Parents Changes Diagnostic Yield',
        body: 'Two practical upgrades routinely lift exome solve rates higher than jumping straight to WGS: first, pairing nuclear WES with complete 37-gene mitochondrial genome (mtDNA) and exon-level CNV detection captures maternally inherited OXPHOS defects and exon deletions missed by standard SNV pipelines. Second, sequencing both biological parents alongside the proband (Trio WES) boosts diagnostic yield by 15–20% by instantaneously identifying spontaneous de novo mutations and cis/trans compound heterozygotes.',
      },
      {
        heading: '3. When Whole Genome Sequencing (WGS) Becomes the Right Next Step',
        body: 'Whole Genome Sequencing reads nearly 100% of human DNA—including deep introns, enhancers, promoters, and intergenic breakpoints that exome capture probes do not target. Clinicians generally escalate to WGS when high-depth Trio WES + mtDNA is uninformative, when GC-rich exon dropout is suspected, or when balanced chromosomal rearrangements and cryptic splice-site variants must be resolved.',
      },
      {
        heading: '4. What None of Short-Read CES, WES, or WGS Reliably Replace Alone',
        body: 'Standard short-read NGS has well-known technical boundaries: triplet repeat expansions (such as Fragile X / FMR1, Huntington disease, or spinocerebellar ataxias), epigenetic imprinting/methylation disorders (Angelman, Prader-Willi, Beckwith-Wiedemann), and high-homology pseudogene regions (e.g. SMN1/SMN2 for SMA) often require dedicated PCR/MLPA/MS-MLPA or long-read sequencing confirmation alongside your geneticist.',
      },
    ],
    faqs: [
      {
        question: 'Is Whole Exome Sequencing better than Clinical Exome Sequencing?',
        answer:
          'Whole Exome Sequencing (WES) is broader and more future-proof than Clinical Exome Sequencing (CES) because it covers all ~20,000+ protein-coding genes instead of ~6,000–8,000 known disease genes. CES (₹14,500) is a cost-effective option for classic recognized syndromes, while WES (₹40,000–₹85,000) is superior for atypical, pediatric, or undiagnosed rare disorders.',
      },
      {
        question: 'Should I order Whole Exome Sequencing (WES) or Whole Genome Sequencing (WGS) first?',
        answer:
          'Most clinical geneticists and ACMG guidelines recommend Whole Exome Sequencing (especially Trio WES or WES + mtDNA & CNV) as the optimal first-tier broad test because it captures ~85% of known disease variants at high 100–120× depth. WGS is generally reserved for negative WES cases or suspected deep intronic/structural rearrangements.',
      },
      {
        question: 'What is the cost difference between CES, WES, Trio WES, and WGS in India?',
        answer:
          'At Henotic Diagnostics, Clinical Exome Sequencing (CES) is ₹14,500, Singleton WES is ₹40,000, WES + Mitochondrial DNA & CNV is ₹60,000, Trio WES (3 full exomes) is ₹85,000, and Whole Genome Sequencing (WGS) starts at ₹45,000—all with transparent billing and 24/7 home EDTA pickup.',
      },
      {
        question: 'Do CES, WES, and WGS use the same blood sample and require fasting?',
        answer:
          'Yes. All three tests use a simple 3–5 mL peripheral venous blood draw in a standard K2/K3 EDTA lavender-top tube (with validated saliva kits available for pediatric or remote patients). Zero fasting is required.',
      },
      {
        question: 'Can I upgrade from Clinical Exome (CES) to Whole Exome (WES) later without a new blood draw?',
        answer:
          'Because Henotic Diagnostics archives extracted genomic DNA at -80°C under LIMS barcode custody, patients with inconclusive CES results can reflex to extended WES + mtDNA & CNV or Trio WES without repeating phlebotomy.',
      },
      {
        question: 'How long do CES, WES, and WGS reports take?',
        answer:
          'Typical turnaround times are 2–3 weeks for Clinical Exome Sequencing (CES), 3–4 weeks for Singleton/Extended/Trio Whole Exome Sequencing (WES), and 4–6 weeks for Whole Genome Sequencing (WGS), including ACMG 5-tier variant curation and dual MD Molecular Genetics & Pathology sign-off.',
      },
      {
        question: 'Are ACMG v3.2 medically actionable secondary findings included?',
        answer:
          'Yes. Patients and families may opt in or opt out of ACMG v3.2 secondary actionable findings (covering hereditary cancer, cardiomyopathy, arrhythmia, and metabolic genes) during informed genomic consent.',
      },
      {
        question: 'Is genetic counselling recommended before choosing between CES, WES, and WGS?',
        answer:
          'Yes. Pre-test genetic counselling matches your clinical indication and pedigree to the single most cost-effective assay (CES vs WES vs Trio WES vs WGS) and prevents unnecessary repeat testing or unexpected incidental findings.',
      },
    ],
    lastReviewed: '2026-12-21',
  },
];

export function getStaticGeneticGuide(slug: string): WesGuideContent | undefined {
  return STATIC_GENETIC_GUIDES.find((g) => g.slug === slug);
}
