import type { LiquidBiopsyGuideContent } from './types';

export const STATIC_LIQUID_BIOPSY_GUIDES: LiquidBiopsyGuideContent[] = [
  {
    slug: 'liquid-biopsy-vs-tissue-biopsy-vs-pcr',
    keyword: 'Liquid Biopsy vs Tissue Biopsy vs Single-Gene PCR',
    metaTitle: 'Liquid Biopsy vs Tissue Biopsy vs PCR | Oncology Guide',
    metaDescription:
      'Compare ctDNA Liquid Biopsy NGS vs Tissue Biopsy NGS vs Single-Gene PCR across sensitivity, invasiveness, TAT, bTMB/MSI, resistance tracking & India pricing.',
    h1: 'Liquid Biopsy vs Tissue Biopsy vs Single-Gene PCR: Clinical Comparison Guide',
    heroSubtitle:
      'Evidence-based guide comparing circulating tumor DNA (ctDNA) Liquid Biopsy NGS, traditional surgical/core tissue biopsy NGS, and hotspot single-gene PCR assays.',
    eyebrow: 'Clinical Molecular Oncology Comparison · India 2026',
    quickAnswer:
      'Liquid Biopsy NGS analyzes circulating tumor DNA (ctDNA) from a simple 2 × 10 mL blood draw to detect SNVs, InDels, CNVs, fusions, bTMB, and MSI across 50+ to 500+ genes in 7–12 days with zero surgical risk. Tissue biopsy NGS remains the gold standard for histology and PD-L1 IHC, while single-gene PCR tests only a few predefined hotspots and misses fusions or resistance co-mutations.',
    heroImage:
      'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-molecular-oncology-reporting-clinical-review-mobile-with-bg.webp',
    heroImageAlt:
      'Molecular oncology clinical review comparing Liquid Biopsy NGS vs Tissue Biopsy vs PCR at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Primary Specimen',
        liquidBiopsy: '2 × 10 mL peripheral venous blood (Streck/PAXgene ambient cfDNA)',
        tissueBiopsy: 'FFPE surgical resection or image-guided core needle biopsy',
        singleGenePcr: 'FFPE tissue block or plasma cfDNA (hotspot-only kits)',
      },
      {
        dimension: 'Invasiveness & Patient Risk',
        liquidBiopsy: 'Non-invasive blood draw (zero pneumothorax/bleeding risk)',
        tissueBiopsy: 'Invasive procedure (anesthesia, pain, biopsy complication risk)',
        singleGenePcr: 'Non-invasive (blood) or invasive (if FFPE tissue required)',
      },
      {
        dimension: 'Gene Breadth',
        liquidBiopsy: '50+ targeted genes up to 500+ pan-cancer CGP genes',
        tissueBiopsy: 'Single gene to 500+ gene comprehensive solid-tumor NGS',
        singleGenePcr: '1–3 predefined genes / hotspot exons only',
      },
      {
        dimension: 'Alteration Classes Detected',
        liquidBiopsy: 'SNVs, InDels, CNVs, gene fusions, bTMB & MSI-High',
        tissueBiopsy: 'SNVs, InDels, CNVs, RNA/DNA fusions, TMB, MSI, HRD & IHC',
        singleGenePcr: 'Known point mutations / small deletions only (misses fusions)',
      },
      {
        dimension: 'Tumor Heterogeneity Capture',
        liquidBiopsy: 'High — aggregates ctDNA shed across primary & metastatic sites',
        tissueBiopsy: 'Limited to the single needle-sampled region',
        singleGenePcr: 'Limited (single locus, tissue sampling bias)',
      },
      {
        dimension: 'Limit of Detection (LoD / VAF)',
        liquidBiopsy: '0.1% VAF (Targeted/CGP) · <0.01% VAF (ultra-deep MRD)',
        tissueBiopsy: '2%–5% VAF (requires ≥20% tumor cellularity)',
        singleGenePcr: '0.5%–1% (ddPCR higher, limited multiplexing)',
      },
      {
        dimension: 'Turnaround Time (TAT)',
        liquidBiopsy: '7–10 days (Targeted) · 10–12 days (CGP) · 10–14 days (MRD)',
        tissueBiopsy: '14–21+ days (including pathology block retrieval & QC)',
        singleGenePcr: '2–5 days (narrow single-gene answer)',
      },
      {
        dimension: 'Histology / PD-L1 IHC Capability',
        liquidBiopsy: 'Not applicable (molecular DNA assay; pair with tissue IHC)',
        tissueBiopsy: 'Yes — gold standard for histopathology & PD-L1 staining',
        singleGenePcr: 'Not applicable',
      },
      {
        dimension: 'Serial Resistance Monitoring',
        liquidBiopsy: 'Ideal — repeatable at progression (T790M, C797S, ESR1, KRAS)',
        tissueBiopsy: 'Difficult/risky to repeat core biopsies serially',
        singleGenePcr: 'Limited to single known resistance point (e.g. T790M only)',
      },
      {
        dimension: 'MRD / Post-Surgery Recurrence',
        liquidBiopsy: 'Yes — detects molecular relapse months before PET-CT/CT',
        tissueBiopsy: 'No — requires visible lesion for biopsy',
        singleGenePcr: 'Not validated for broad pan-clonal MRD',
      },
      {
        dimension: 'Immunotherapy Signatures',
        liquidBiopsy: 'Blood TMB (bTMB) & MSI-High included in 500+ CGP',
        tissueBiopsy: 'Tissue TMB (tTMB), MSI & PD-L1 CPS/TPS',
        singleGenePcr: 'Not included',
      },
      {
        dimension: 'Sample Failure / Insufficient Risk',
        liquidBiopsy: 'Low (<2% pre-analytical failure in Streck ambient tubes)',
        tissueBiopsy: '20%–30% QNS (quantity not sufficient) in lung/pancreas',
        singleGenePcr: 'Moderate if tissue block is exhausted or degraded',
      },
      {
        dimension: 'Fasting / Preparation',
        liquidBiopsy: 'Zero fasting; ambient 18–25°C draw (never freeze)',
        tissueBiopsy: 'Fasting/coagulation check required for invasive biopsy',
        singleGenePcr: 'Zero fasting for blood; standard FFPE block handling',
      },
      {
        dimension: 'Typical India Tariff Range',
        liquidBiopsy: '₹45,000 (50+) · ₹75,000 (MRD) · ₹90,000 (500+ CGP)',
        tissueBiopsy: '₹35,000–₹1,20,000 (+ invasive biopsy procedure fees)',
        singleGenePcr: '₹4,500–₹15,000 per single gene (adds up quickly)',
      },
    ],
    decisionCards: [
      {
        id: 'tissue-insufficient',
        title: 'Insufficient Biopsy Tissue or Newly Diagnosed Metastatic NSCLC',
        badge: 'First-Line Molecular Profiling',
        recommended: 'Targeted 50+ Gene Liquid Biopsy NGS',
        href: '/services/liquid-biopsy/targeted-liquid-biopsy-panel',
        ctaLabel: 'Explore Targeted 50+ Panel (₹45,000)',
        reason:
          'When FFPE tissue is exhausted or core biopsy is unsafe, a 50+ gene ctDNA panel rapidly covers EGFR, KRAS, ALK, ROS1, BRAF, MET, RET, PIK3CA, and BRCA in 7–10 days.',
      },
      {
        id: 'pan-cancer-cgp',
        title: 'Complex, Rare, or Multi-Line Refractory Solid Tumors',
        badge: 'Broadest Biomarker Coverage',
        recommended: 'Comprehensive Liquid Biopsy CGP (500+ Genes)',
        href: '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp',
        ctaLabel: 'Explore 500+ Gene CGP (₹90,000)',
        reason:
          'Profiles SNVs, InDels, CNVs, fusions, bTMB, and MSI-High simultaneously to unlock FDA/NCCN-aligned targeted drugs, immunotherapy eligibility, and clinical trials.',
      },
      {
        id: 'post-surgery-mrd',
        title: 'Post-Surgery / Post-Chemo Recurrence Surveillance',
        badge: 'Ultra-Deep <0.01% VAF',
        recommended: 'Minimal Residual Disease (MRD) ctDNA Assay',
        href: '/services/liquid-biopsy/ctdna-mrd-liquid-biopsy',
        ctaLabel: 'Explore ctDNA MRD Assay (₹75,000)',
        reason:
          'Tracks microscopic residual ctDNA fragments in blood to flag molecular relapse months ahead of conventional CT or PET-CT imaging.',
      },
      {
        id: 'resistance-guide',
        title: 'Tracking Drug Resistance by Cancer Type',
        badge: 'Oncology-Specific Guide',
        recommended: 'Cancer-Type Liquid Biopsy Guide',
        href: '/services/liquid-biopsy/liquid-biopsy-for-cancer',
        ctaLabel: 'View Cancer-Type Guide',
        reason:
          'See exact resistance pathways (EGFR T790M/C797S, ESR1, KRAS G12C, BRCA reversion) across lung, breast, colorectal, and prostate malignancies.',
      },
    ],
    sections: [
      {
        heading: 'When Is a Liquid Biopsy NGS Better Than a Repeat Tissue Biopsy?',
        body: 'In metastatic non-small cell lung cancer (NSCLC), breast, colorectal, and prostate cancers, NCCN and ESMO guidelines endorse plasma-first or complementary ctDNA NGS whenever biopsy tissue is insufficient (QNS), the tumor location carries procedural risk, or urgent treatment decisions cannot wait 3 weeks for FFPE retrieval. Because ctDNA originates from multiple metastatic lesions simultaneously, liquid biopsy also captures spatial tumor heterogeneity that a single needle core can miss.',
      },
      {
        heading: 'Why Sequential Single-Gene PCR Often Costs More & Misses Actionable Drivers',
        body: 'Ordering EGFR, KRAS, BRAF, ALK, and ROS1 sequentially by single-gene PCR consumes precious tissue block material, delays therapy initiation, and often exceeds the cost of a single multiplex Targeted 50+ Gene Liquid Biopsy NGS assay (₹45,000). Worse, PCR kits cannot reliably detect novel gene fusions, copy number amplifications, blood tumor mutational burden (bTMB), or polyclonal acquired resistance mutations emerging during TKI therapy.',
      },
      {
        heading: 'Understanding False Negatives & The "Plasma-First, Tissue-Reflex" Rule',
        body: 'A negative ctDNA result does not guarantee the absence of an actionable mutation—especially in low-shedding tumors (e.g. brain-only metastases, localized early-stage cancers, or indolent lesions responding to therapy). Per AMP/ASCO/CAP molecular oncology consensus, clinicians should confirm negative liquid biopsy results with reflex tissue biopsy NGS when clinically feasible, while a positive actionable ctDNA finding is sufficient to initiate matched targeted therapy directly.',
      },
    ],
    faqs: [
      {
        question: 'Can Liquid Biopsy NGS completely replace a traditional tissue biopsy for cancer diagnosis?',
        answer:
          'No. Initial cancer diagnosis, tumor histology, grading, and PD-L1 immunohistochemistry still require a tissue biopsy. Liquid Biopsy NGS replaces *repeat* invasive biopsies for molecular genomic profiling, treatment selection, acquired resistance detection, and MRD surveillance—or serves as a plasma-first option when tissue is insufficient.',
      },
      {
        question: 'How accurate is ctDNA Liquid Biopsy compared to FFPE tissue NGS?',
        answer:
          'Validated UMI-based hybrid-capture ctDNA NGS achieves high concordance (>85%–95%) with tissue NGS for actionable drivers such as EGFR, KRAS, ALK, BRAF, PIK3CA, and BRCA in shedding metastatic solid tumors. Low-shedding cancers may have lower ctDNA fractions, which is why reflex tissue testing is advised after a negative plasma test.',
      },
      {
        question: 'Why should I choose 500+ Gene Liquid Biopsy CGP over a single-gene PCR test?',
        answer:
          'Single-gene PCR only interrogates a handful of predetermined point mutations and misses fusions, CNVs, bTMB, and MSI-High status. A 500+ gene CGP liquid biopsy captures every major genomic class and immunotherapy signature from one blood draw, maximizing FDA/NCCN-aligned treatment options.',
      },
      {
        question: 'Is ambient Streck/PAXgene tube transport really necessary instead of a standard EDTA tube?',
        answer:
          'Yes. Standard EDTA blood tubes cause white blood cell lysis within hours, flooding the plasma with normal genomic DNA and masking low-frequency tumor ctDNA (0.1% VAF). Streck Cell-Free DNA BCT® and PAXgene® tubes stabilize leukocytes at 18–25°C ambient temperature for days—never freeze these tubes.',
      },
      {
        question: 'What turnaround time should oncologists expect for Liquid Biopsy vs Tissue NGS?',
        answer:
          'Targeted 50+ Gene Liquid Biopsy NGS reports arrive in 7–10 days, 500+ Gene CGP in 10–12 days, and ultra-deep MRD surveillance in 10–14 days—often 7–10 days faster than FFPE tissue NGS, which requires block retrieval, micro-dissection, and pathology QC.',
      },
      {
        question: 'Does Henotic Diagnostics offer 24/7 doorstep pickup for Liquid Biopsy blood draws?',
        answer:
          'Yes. Certified phlebotomists perform 24/7 ambient Streck/PAXgene home blood collection (2 × 10 mL, zero fasting required) across Navi Mumbai, Mumbai, Thane, Pune, and Raigad with direct courier routing to our Sector 15 Kharghar NGS cleanroom.',
      },
    ],
    lastReviewed: '2026-12-23',
  },
];

export const LIQUID_BIOPSY_GUIDES = STATIC_LIQUID_BIOPSY_GUIDES;

const GUIDE_MAP = new Map(STATIC_LIQUID_BIOPSY_GUIDES.map((g) => [g.slug, g]));

export function getLiquidBiopsyGuideBySlug(slug: string): LiquidBiopsyGuideContent | undefined {
  return GUIDE_MAP.get(slug.toLowerCase());
}

export function isLiquidBiopsyGuideSlug(slug: string): boolean {
  return GUIDE_MAP.has(slug.toLowerCase());
}
