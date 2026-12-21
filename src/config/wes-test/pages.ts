import {
  WES_BASE_FAQS,
  WES_HERO_CUTOUT_IMAGE,
  WES_HERO_SERP_IMAGE,
  WES_MTDNA_CUTOUT_IMAGE,
  WES_SINGLETON_CUTOUT_IMAGE,
  WES_TRIO_CUTOUT_IMAGE,
} from './panels';
import type { WesPageContent } from './types';

const REVIEW_DATE = '2026-12-21';

const CDN_HERO = {
  wes: WES_HERO_SERP_IMAGE,
  trio: 'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-bioinformatics-genomic-data-analysis-mobile-with-bg.webp',
  ces: 'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-somatic-variant-detection-genomic-interpretation-mobile-with-bg.webp',
  prenatal: 'https://cdn.henoticdiagnostics.com/NIPT/next-generation-sequencing-lab-henotic-diagnostics.webp',
  mtdna: 'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-ngs-library-preparation-automation-mobile-with-bg.webp',
};

export const STATIC_WES_PAGES: WesPageContent[] = [
  {
    slug: 'whole-exome-sequencing',
    keyword: 'Whole Exome Sequencing',
    shortLabel: 'Whole Exome (WES)',
    secondaryKeywords: [
      'WES DNA test',
      '20000 gene exome sequencing',
      'whole exome sequencing cost India',
      'whole exome sequencing Navi Mumbai',
      'ACMG variant classification WES',
    ],
    metaTitle: 'Whole Exome Sequencing | 20,000+ Gene Test ₹{singletonPrice}',
    metaDescription:
      'Book CAP/NABL-aligned Whole Exome Sequencing (Singleton ₹{singletonPrice}, WES+mtDNA ₹{extendedPrice}, Trio ₹{trioPrice}). 24/7 home EDTA pickup & MD sign-off.',
    h1: 'Whole Exome Sequencing (WES) — 20,000+ Gene DNA Analysis',
    heroSubtitle:
      'High-depth Singleton WES, WES + Mitochondrial DNA (mtDNA) & CNV, and Family Trio WES reading ~85% of known disease-causing variants with dual MD Molecular Genetics sign-off.',
    eyebrow: 'CAP / CLIA & NABL-Aligned Molecular Genetics Lab',
    intro:
      'Whole Exome Sequencing at Henotic Diagnostics decodes every protein-coding exon across 20,000+ human genes using hybrid-capture paired-end NGS at 100–120× mean depth—ending years of diagnostic uncertainty for rare disorders, pediatric neurology, and inherited syndromes.',
    quickAnswer:
      'Whole Exome Sequencing (WES) at Henotic Diagnostics analyzes all ~20,000 protein-coding genes (~85% of known disease-causing variants) starting at ₹{singletonPrice} for Singleton WES, ₹{extendedPrice} for WES + mtDNA & CNV, and ₹{trioPrice} for Trio WES. Requiring only 3–5 mL EDTA blood with zero fasting and 24/7 home pickup, ACMG-classified MD-verified reports arrive in 3–4 weeks.',
    cutoutImage: WES_HERO_CUTOUT_IMAGE,
    primaryImage: {
      url: CDN_HERO.wes,
      alt: 'Whole Exome Sequencing 20,000+ Gene Hybrid Capture NGS Laboratory at Henotic Diagnostics',
      caption: 'CAP/NABL-aligned Whole Exome Sequencing (Singleton, WES + mtDNA & CNV, and Trio WES).',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['WES-MTDNA-CNV', 'WES-SINGLETON', 'WES-TRIO-FAMILY'],
    whoShouldBook: [
      'Children or adults with undiagnosed rare, multisystem, or neurodevelopmental disorders',
      'Pediatric epilepsy, autism spectrum, hypotonia, or unexplained developmental delay cases',
      'Families with suspected mitochondrial, metabolic, neuromuscular, or storage disorders',
      'Inherited cardiomyopathy, nephropathy, skeletal dysplasia, or retinal dystrophy workups',
      'Consanguineous couples or families with recurrent pregnancy loss seeking recurrence risk clarity',
    ],
    sections: [
      {
        heading: 'Why Whole Exome Sequencing Captures ~85% of Disease-Causing Mutations',
        body: 'Protein-coding exons make up roughly 1–2% of total human DNA yet harbor an estimated 85% of all clinically recognized Mendelian disease mutations. By concentrating sequencing capacity at 100–120× mean depth across all ~20,000 coding genes and canonical splice-site boundaries, Whole Exome Sequencing achieves dramatically higher analytical sensitivity per rupee than unfocused low-pass sequencing.',
      },
      {
        heading: 'ACMG / AMP 5-Tier Bioinformatics & GRCh38 Variant Prioritization',
        body: 'Every sample undergoes GRCh38 alignment, PCR duplicate removal, SNV/InDel calling, exon-level CNV depth profiling, and population frequency filtering against gnomAD. Variants are cross-referenced with OMIM, ClinVar, and ClinGen using HPO phenotype terms from your clinician, then rigorously classified into Pathogenic, Likely Pathogenic, VUS, Likely Benign, or Benign tiers.',
      },
      {
        heading: 'Long-Term Clinical Reanalysis & Cryogenic gDNA Archival',
        body: 'Unlike narrow targeted gene panels that become outdated quickly, your Whole Exome Sequencing raw genomic dataset and -80°C archived gDNA remain available for 12–24 month reanalysis as global researchers publish new gene-disease associations—often unlocking diagnoses years later without requiring a repeat blood draw.',
      },
    ],
    faqs: [
      {
        question: 'Who should choose Whole Exome Sequencing instead of a targeted gene panel?',
        answer:
          'Whole Exome Sequencing is preferred when a patient has overlapping or non-specific clinical symptoms involving multiple organ systems, when prior targeted gene panels or karyotyping returned negative, or when your geneticist wants future-proof data covering all 20,000+ protein-coding genes.',
      },
      {
        question: 'Are raw FASTQ/VCF files and genetic counselling available with Whole Exome Sequencing?',
        answer:
          'Yes. Every Whole Exome Sequencing report includes HGVS nomenclature, zygosity, OMIM correlation, and post-test genetic counselling guidance. Clinician-requested VCF/raw data coordination and cascade family variant confirmation via Sanger sequencing are also supported.',
      },
      ...WES_BASE_FAQS,
    ],
    relatedSlugs: [
      'trio-whole-exome-sequencing',
      'clinical-exome-sequencing',
      'prenatal-whole-exome-sequencing',
      'whole-exome-sequencing-mitochondrial-dna',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'trio-whole-exome-sequencing',
    keyword: 'Trio Whole Exome Sequencing',
    shortLabel: 'Trio WES',
    secondaryKeywords: [
      'trio WES test India',
      'proband mother father exome sequencing',
      'de novo mutation DNA test',
      'pediatric trio exome sequencing',
    ],
    metaTitle: 'Trio Whole Exome Sequencing | Family WES ₹{trioPrice}',
    metaDescription:
      'Trio Whole Exome Sequencing (Proband + Mother + Father) at ₹{trioPrice}. Pinpoint de novo mutations & compound heterozygotes with +15–20% higher diagnostic yield.',
    h1: 'Trio Whole Exome Sequencing — Proband & Parental Phasing',
    heroSubtitle:
      'Simultaneous 3-exome analysis sequencing the affected child alongside both biological parents to uncover de novo variants, confirm cis/trans phasing, and slash uncertain VUS results.',
    eyebrow: 'Gold-Standard Family-Based Rare Disease Genomics',
    intro:
      'Trio Whole Exome Sequencing is the highest-yield exome strategy for pediatric neurology, NICU emergencies, and undiagnosed developmental disorders. Sequencing mother, father, and proband side by side enables immediate Mendelian inheritance filtering and exact recurrence-risk counseling.',
    quickAnswer:
      'Trio Whole Exome Sequencing at Henotic Diagnostics sequences the proband plus both biological parents (3 full exomes at 100–120× depth) for ₹{trioPrice} (MRP ₹1,06,250). It increases diagnostic solve rates to 40–55%+ by flagging de novo mutations and phasing compound heterozygotes while cutting uncertain VUS reports, with 24/7 family home EDTA collection and 3–4 week MD-verified reporting.',
    cutoutImage: WES_TRIO_CUTOUT_IMAGE,
    primaryImage: {
      url: CDN_HERO.trio,
      alt: 'Trio Whole Exome Sequencing Bioinformatics and Parental Segregation Analysis at Henotic Diagnostics',
      caption: 'Simultaneous Proband + Mother + Father exome sequencing boosting diagnostic yield to 40–55%+.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹85,000',
    featuredPanelCodes: ['WES-TRIO-FAMILY', 'WES-MTDNA-CNV', 'WES-SINGLETON'],
    whoShouldBook: [
      'Infants and children with unexplained epilepsy, autism, global developmental delay, or hypotonia',
      'Critically ill NICU/PICU neonates needing decisive inheritance phasing for clinical decisions',
      'Couples seeking accurate recurrence risk percentages before planning a subsequent pregnancy',
      'Complex syndromic cases where prior Singleton WES or CES returned multiple uncertain VUS findings',
    ],
    sections: [
      {
        heading: 'How Trio Segregation Unlocks De Novo Mutations Immediately',
        body: 'Severe early-onset pediatric disorders are frequently caused by spontaneous (de novo) variants absent in both biological parents. Because Singleton WES cannot distinguish a rare inherited benign change from a brand-new mutation without follow-up testing, Trio Whole Exome Sequencing compares every coding call across all three exomes simultaneously—flagging true de novo events on the very first bioinformatics pass.',
      },
      {
        heading: 'Resolving Compound Heterozygotes (Cis vs Trans Parental Phasing)',
        body: 'For autosomal recessive disorders, carrying two rare variants in the same gene is only diagnostic if one comes from the mother and the other from the father (in trans). Trio Whole Exome Sequencing proves parental phase directly from sequencing reads, eliminating weeks of extra Sanger segregation delays and preventing false-positive misinterpretation.',
      },
      {
        heading: 'Substantially Fewer VUS Findings & Clearer Recurrence Risk',
        body: 'By filtering out harmless inherited polymorphisms shared with an unaffected parent, Trio WES reduces the burden of Variants of Uncertain Significance (VUS) and delivers clear recurrence-risk counseling (<1–2% baseline for most de novo events vs 25% for autosomal recessive inheritance) for family planning.',
      },
    ],
    faqs: [
      {
        question: 'Why does Trio Whole Exome Sequencing have a 15–20% higher solve rate than Singleton WES?',
        answer:
          'Sequencing both biological parents alongside the proband lets bioinformaticians immediately filter out benign inherited rare variants, confirm spontaneous de novo mutations, and prove cis/trans phasing of autosomal recessive compound heterozygotes—raising diagnostic yield from 25–35% (Singleton) to 40–55%+.',
      },
      {
        question: 'Do both parents have to give blood at the exact same time for Trio WES?',
        answer:
          'Simultaneous collection is ideal for fastest turnaround and barcode pairing, and our 24/7 home phlebotomy team can draw proband, mother, and father in a single visit. If a parent is temporarily travelling, a validated saliva kit or staggered EDTA draw within 7 days can be coordinated.',
      },
      {
        question: 'Does Trio WES verify biological parentage automatically?',
        answer:
          'Quality-control relatedness checks (IBD/identity-by-descent) run internally during Trio bioinformatics to ensure accurate Mendelian segregation. Families should disclose donor egg/sperm or adoption history during informed consent prior to sequencing.',
      },
      ...WES_BASE_FAQS,
    ],
    relatedSlugs: [
      'whole-exome-sequencing',
      'prenatal-whole-exome-sequencing',
      'whole-exome-sequencing-mitochondrial-dna',
      'clinical-exome-sequencing',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'clinical-exome-sequencing',
    keyword: 'Clinical Exome Sequencing',
    shortLabel: 'Clinical Exome (CES)',
    secondaryKeywords: [
      'CES test cost India',
      '6000 gene clinical exome',
      'OMIM disease gene sequencing',
      'clinical exome vs whole exome',
    ],
    metaTitle: 'Clinical Exome Sequencing (CES) | 6,000+ Genes ₹14,500',
    metaDescription:
      'Focused Clinical Exome Sequencing (CES) covering ~6,000–8,000 OMIM disease genes from ₹14,500. High-depth ACMG reporting with seamless upgrade path to WES.',
    h1: 'Clinical Exome Sequencing (CES) — Focused OMIM Gene Panel',
    heroSubtitle:
      'High-depth sequencing of ~6,000–8,000 clinically characterized Mendelian disease genes—ideal first-tier targeted investigation when patient symptoms match established OMIM phenotypes.',
    eyebrow: 'Targeted Mendelian Disease Genomics (₹14,500)',
    intro:
      'Clinical Exome Sequencing (CES) concentrates sequencing reads onto the subset of human genes already definitively linked to inherited diseases in OMIM and ClinVar. It provides an affordable, rapid clinical entry point when a physician suspects a recognized genetic syndrome—with a seamless reflex upgrade to full Whole Exome Sequencing when needed.',
    quickAnswer:
      'Clinical Exome Sequencing (CES) at Henotic Diagnostics sequences ~6,000–8,000 known OMIM disease-associated coding genes starting at ₹14,500 (MRP ₹20,000), offering faster interpretation and lower cost than full 20,000+ gene Whole Exome Sequencing (₹{singletonPrice}). Requiring 3–5 mL EDTA blood with no fasting, CES delivers ACMG-scored MD-verified reports with optional upgrade to WES + mtDNA & CNV.',
    cutoutImage: WES_SINGLETON_CUTOUT_IMAGE,
    primaryImage: {
      url: CDN_HERO.ces,
      alt: 'Clinical Exome Sequencing Targeted OMIM Disease Gene Interpretation at Henotic Diagnostics',
      caption: 'Focused Clinical Exome Sequencing (CES) targeting 6,000–8,000 known human disease genes.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹14,500',
    featuredPanelCodes: ['WES-SINGLETON', 'WES-MTDNA-CNV', 'WES-TRIO-FAMILY'],
    whoShouldBook: [
      'Patients with classic Mendelian phenotypes matching known OMIM disease-gene lists',
      'Budget-conscious families seeking targeted first-tier NGS before escalating to full WES/WGS',
      'Inherited metabolic, hematologic, renal, cardiac, or ophthalmic disorders with clear clinical clues',
      'Physicians ordering rapid high-depth confirmation across multiple overlapping gene panels simultaneously',
    ],
    sections: [
      {
        heading: 'When Clinical Exome Sequencing (CES) Outperforms Single-Gene Panels',
        body: 'Conditions such as epilepsy, hereditary neuropathy, hearing loss, and cardiomyopathy can each arise from 100 to 400 different genes. Clinical Exome Sequencing evaluates every recognized Mendelian disease gene in a single assay—avoiding the higher cumulative cost and delayed diagnostic timeline of ordering sequential small gene panels.',
      },
      {
        heading: 'Clinical Exome (CES) vs Whole Exome Sequencing (WES): Choosing Wisely',
        body: 'CES targets ~6,000–8,000 genes with well-established human disease associations, generating fewer ambiguous variants and starting at ₹14,500. However, if a child has a novel or atypical presentation where the causative gene may have been discovered recently (or not yet published), full 20,000+ gene Whole Exome Sequencing (₹{singletonPrice}) provides wider coverage and stronger future reanalysis value.',
      },
      {
        heading: 'Structured Reflex Pathway from CES to WES + mtDNA or Trio WES',
        body: 'Because Henotic Diagnostics archives extracted genomic DNA at -80°C with end-to-end barcode custody, patients with an inconclusive Clinical Exome can escalate directly to Extended Whole Exome Sequencing + mtDNA & CNV or Trio WES without scheduling an extra venipuncture.',
      },
    ],
    faqs: [
      {
        question: 'How much does Clinical Exome Sequencing (CES) cost compared to Whole Exome Sequencing?',
        answer:
          'Clinical Exome Sequencing (CES) covering ~6,000–8,000 known disease genes starts at ₹14,500 (MRP ₹20,000), while full 20,000+ gene Singleton Whole Exome Sequencing is ₹{singletonPrice}, WES + mtDNA & CNV is ₹{extendedPrice}, and Trio WES is ₹{trioPrice}.',
      },
      {
        question: 'Can a Clinical Exome miss newly discovered rare disease genes?',
        answer:
          'Yes. Because CES capture probes only enrich the ~6,000–8,000 genes included at panel design time, variants in the remaining ~12,000–14,000 coding genes cannot be interrogated—even during future reanalysis. For atypical or multisystem presentations, full Whole Exome Sequencing is advised.',
      },
      ...WES_BASE_FAQS,
    ],
    relatedSlugs: [
      'whole-exome-sequencing',
      'trio-whole-exome-sequencing',
      'whole-exome-sequencing-mitochondrial-dna',
      'prenatal-whole-exome-sequencing',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'prenatal-whole-exome-sequencing',
    keyword: 'Prenatal Whole Exome Sequencing',
    shortLabel: 'Prenatal WES',
    secondaryKeywords: [
      'fetal exome sequencing India',
      'prenatal WES amniocentesis CVS',
      'structural anomaly fetal DNA test',
      'PCPNDT compliant prenatal genetics',
    ],
    metaTitle: 'Prenatal Whole Exome Sequencing | Fetal WES ₹{extendedPrice}',
    metaDescription:
      'Prenatal Whole Exome Sequencing (Fetal WES) for ultrasound anomalies after normal QF-PCR/CMA. Maternal Cell Contamination QC & strict PCPNDT compliance.',
    h1: 'Prenatal Whole Exome Sequencing (Fetal WES) for Anomalies',
    heroSubtitle:
      'High-depth fetal exome sequencing on amniocentesis or CVS DNA when structural anomalies are detected on Level-2 ultrasound and karyotype / chromosomal microarray are non-diagnostic.',
    eyebrow: 'Fetal Medicine Genomics · Strict PCPNDT Compliant',
    intro:
      'When targeted anomaly ultrasound identifies skeletal dysplasia, CNS malformations, cardiac defects, renal anomalies, or hydrops fetalis and routine QF-PCR/CMA returns normal, Prenatal Whole Exome Sequencing uncovers underlying monogenic syndromes—empowering fetal medicine specialists and expectant parents with objective clinical clarity.',
    quickAnswer:
      'Prenatal Whole Exome Sequencing (Fetal WES) at Henotic Diagnostics evaluates ~20,000+ fetal protein-coding genes from clinician-collected amniotic fluid, CVS, or cord blood starting at ₹{extendedPrice} (Trio Fetal WES ₹{trioPrice}). Every case includes Maternal Cell Contamination (MCC) QC, ACMG variant curation, genetic counselling, and strict compliance with India’s PCPNDT Act (strictly zero fetal sex determination).',
    cutoutImage: WES_HERO_CUTOUT_IMAGE,
    primaryImage: {
      url: CDN_HERO.prenatal,
      alt: 'Prenatal Whole Exome Sequencing Fetal Genomics Laboratory at Henotic Diagnostics',
      caption: 'PCPNDT-compliant Prenatal Whole Exome Sequencing with Maternal Cell Contamination (MCC) QC.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['WES-TRIO-FAMILY', 'WES-MTDNA-CNV', 'WES-SINGLETON'],
    whoShouldBook: [
      'Pregnancies with major or multisystem structural anomalies seen on Level-2 / Targeted Anomaly Scan',
      'Fetal cases with normal rapid aneuploidy (QF-PCR/FISH) and normal Chromosomal Microarray (CMA)',
      'Recurrent fetal anomalies across pregnancies or families with suspected autosomal recessive syndromes',
      'Fetal medicine specialists requiring Trio (fetus + mother + father) phasing with strict MCC verification',
    ],
    sections: [
      {
        heading: 'Mandatory Maternal Cell Contamination (MCC) Check & Sample Integrity',
        body: 'In prenatal diagnostics, even trace maternal blood or decidual tissue in amniotic fluid or chorionic villus samples (CVS) can mask fetal mutations. Every Prenatal Whole Exome Sequencing order at Henotic Diagnostics begins with validated Maternal Cell Contamination (MCC) short-tandem-repeat verification against maternal EDTA blood before variant calling proceeds.',
      },
      {
        heading: 'Why Trio Fetal WES Is Strongly Preferred During Pregnancy',
        body: 'Because prenatal imaging reveals structural signs rather than full postnatal cognitive or behavioral features, Trio Prenatal WES (fetus + mother + father) is the global ACMG/ISPD standard. Simultaneous parental comparison rapidly distinguishes lethal de novo syndromes from benign inherited variants and gives families an expedited, high-confidence report.',
      },
      {
        heading: 'Strict PCPNDT Act Governance & Ethical Fetal Reporting',
        body: 'Henotic Diagnostics operates under strict PCPNDT Act registration and ethical clinical genetics guidelines. Fetal sex determination, disclosure, or reporting is strictly prohibited and completely excluded from all prenatal WES reports. Every requisition requires Form F / specialist obstetric referral and informed parental genomic consent with pre- and post-test counselling.',
      },
    ],
    faqs: [
      {
        question: 'Does Prenatal Whole Exome Sequencing disclose fetal sex?',
        answer:
          'No. In strict compliance with India’s PCPNDT Act, Henotic Diagnostics never performs, reports, or discloses fetal sex under any circumstance. Prenatal WES strictly reports clinically relevant autosomal or disease-associated pathogenic variants pertinent to the fetal ultrasound anomaly.',
      },
      {
        question: 'Does Henotic Diagnostics collect amniotic fluid or CVS samples?',
        answer:
          'Amniocentesis, CVS, and fetal cordocentesis are invasive obstetric procedures performed solely by your fetal medicine specialist or gynecologist. Henotic Diagnostics coordinates sterile LIMS-barcoded transport kits, cold-chain pickup, maternal/paternal EDTA blood draws, MCC testing, and full NGS sequencing.',
      },
      {
        question: 'Why should QF-PCR and Chromosomal Microarray (CMA) precede Prenatal WES?',
        answer:
          'Rapid aneuploidy testing (QF-PCR) and Chromosomal Microarray (CMA) detect common trisomies and large microdeletions/microduplications quickly and cost-effectively. Prenatal WES is typically ordered concurrently or sequentially to detect single-gene point mutations and small InDels missed by CMA.',
      },
      ...WES_BASE_FAQS,
    ],
    relatedSlugs: [
      'trio-whole-exome-sequencing',
      'whole-exome-sequencing',
      'clinical-exome-sequencing',
      'whole-exome-sequencing-mitochondrial-dna',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'whole-exome-sequencing-mitochondrial-dna',
    keyword: 'Whole Exome Sequencing Mitochondrial DNA',
    shortLabel: 'WES + mtDNA & CNV',
    secondaryKeywords: [
      'WES plus mtDNA test',
      'mitochondrial genome sequencing India',
      'exome plus mitochondrial heteroplasmy',
      'WES with exon CNV analysis',
    ],
    metaTitle: 'Whole Exome Sequencing + Mitochondrial DNA | ₹{extendedPrice}',
    metaDescription:
      'Dual-genome Whole Exome Sequencing + 37-gene Mitochondrial DNA (mtDNA) & exon CNV analysis at ₹{extendedPrice}. Detects heteroplasmy, Leigh, MELAS & metabolic disorders.',
    h1: 'Whole Exome Sequencing + Mitochondrial DNA (mtDNA) & CNV',
    heroSubtitle:
      'Dual-genome diagnostic assay combining 20,000+ nuclear protein-coding genes with complete 16.6 kb circular mitochondrial genome (37 genes) sequencing, heteroplasmy grading, and exon-level CNVs.',
    eyebrow: 'Dual-Genome Nuclear + 37-Gene mtDNA Sequencing',
    intro:
      'Over 1,500 nuclear genes and all 37 mitochondrial DNA (mtDNA) genes work together to power cellular energy (OXPHOS). Standard exome panels miss maternal mtDNA point mutations, heteroplasmic shifts, and large mitochondrial deletions—our combined WES + mtDNA & CNV assay evaluates both genomes simultaneously in one EDTA blood draw.',
    quickAnswer:
      'Whole Exome Sequencing + Mitochondrial DNA (mtDNA) & CNV at Henotic Diagnostics sequences 20,000+ nuclear coding genes (100–120× depth) plus the complete 16.6 kb, 37-gene mitochondrial genome (with heteroplasmy quantification) and exon-level CNVs for ₹{extendedPrice} (MRP ₹75,000). Ideal for Leigh syndrome, MELAS, lactic acidosis, optic neuropathy, and unexplained neuromuscular or metabolic disorders.',
    cutoutImage: WES_MTDNA_CUTOUT_IMAGE,
    primaryImage: {
      url: CDN_HERO.mtdna,
      alt: 'Whole Exome Sequencing with Complete 37-Gene Mitochondrial DNA and CNV Analysis at Henotic Diagnostics',
      caption: 'Dual-genome capture covering 20,000+ nuclear genes, full 16.6 kb mtDNA genome & exon-level CNVs.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹60,000',
    featuredPanelCodes: ['WES-MTDNA-CNV', 'WES-TRIO-FAMILY', 'WES-SINGLETON'],
    whoShouldBook: [
      'Patients with suspected mitochondrial encephalomyopathies (Leigh syndrome, MELAS, MERRF, LHON, KSS)',
      'Children with elevated serum/CSF lactate, multisystem regression, cardiomyopathy, or sensorineural deafness',
      'Neuromuscular cases presenting with progressive external ophthalmoplegia, ptosis, or ragged-red fibers',
      'Negative prior Singleton WES or CES where maternal mtDNA heteroplasmy or exon-level CNVs were unexamined',
    ],
    sections: [
      {
        heading: 'Closing the Blind Spot Between Nuclear Genes and Circular mtDNA',
        body: 'Because mitochondrial disorders exhibit vast clinical overlap—seizures, ataxia, diabetes, deafness, cardiomyopathy, and liver failure can stem from either nuclear OXPHOS genes or maternally inherited mtDNA mutations—testing only one genome risks missing up to 20–25% of primary mitochondrial etiologies. Dual-genome WES + mtDNA resolves both pathways in a single unified bioinformatics workflow.',
      },
      {
        heading: 'High-Depth Heteroplasmy Quantification & MITOMAP Curation',
        body: 'Cells contain hundreds to thousands of mitochondrial DNA copies, and pathogenic variants frequently occur as a mixture of mutant and normal molecules (heteroplasmy). Our capture pipeline delivers high read depth across the entire 16.6 kb mitochondrial ring—calling low-level heteroplasmy and annotating every variant against MITOMAP, HmtVar, and ClinVar alongside ACMG/mtDNA scoring criteria.',
      },
      {
        heading: 'Integrated Exon-Level CNV Microdeletion & Duplication Detection',
        body: 'In addition to SNVs, small InDels, and 37-gene mtDNA variants, our extended read-depth normalization pipeline screens for exon-level nuclear Copy Number Variations (CNVs), maximizing diagnostic yield for metabolic, syndromic, and neurodevelopmental patients while minimizing repeat testing.',
      },
    ],
    faqs: [
      {
        question: 'What is mitochondrial heteroplasmy and can blood-based WES + mtDNA detect it?',
        answer:
          'Heteroplasmy is the percentage of mutated mitochondrial DNA molecules inside a patient’s cells. Our high-depth 16.6 kb mtDNA enrichment detects heteroplasmic variants in peripheral blood; however, in some adult-onset myopathies where blood heteroplasmy declines with age, urine sediment or muscle biopsy DNA may occasionally be recommended by your neurologist.',
      },
      {
        question: 'Does WES + Mitochondrial DNA also include exon-level CNV deletion screening?',
        answer:
          'Yes. Our ₹{extendedPrice} package combines 20,000+ nuclear coding genes, all 37 mitochondrial DNA genes (plus control regions), and exon-level Copy Number Variation (CNV) calling with dual MD Molecular Genetics & Pathology sign-off.',
      },
      ...WES_BASE_FAQS,
    ],
    relatedSlugs: [
      'whole-exome-sequencing',
      'trio-whole-exome-sequencing',
      'clinical-exome-sequencing',
      'prenatal-whole-exome-sequencing',
    ],
    lastReviewed: REVIEW_DATE,
  },
];
