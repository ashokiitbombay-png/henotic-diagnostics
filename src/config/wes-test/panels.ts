import type {
  WesAuthorityReference,
  WesChecklistItem,
  WesClinicalScenario,
  WesComparisonRow,
  WesExternalReference,
  WesFaqItem,
  WesGeneticsAddOn,
  WesInternalCluster,
  WesPanel,
  WesPanelArchTheme,
  WesPrerequisite,
  WesProcessStep,
  WesRegionalHubCard,
  WesReportHighlight,
  WesResultOutcome,
  WesSampleSpec,
  WesTimeSlotGroup,
} from './types';

export const WES_SPECTRUM_CSS =
  'linear-gradient(90deg, #6c6cf6 0%, #9f68c8 35%, #e7569b 70%, #f59e0b 100%)';

export const WES_PHONE_DISPLAY = '08879327184';
export const WES_PHONE_HREF = 'tel:08879327184';
export const WES_WHATSAPP_NUMBER = '918879327184';
export const WES_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const WES_GBP_PROFILE_URL = 'https://share.google/IcBtvtVjwozCBFMPp';

export const WES_HERO_CUTOUT_IMAGE =
  'https://cdn.henoticdiagnostics.com/Whole%20Exome%20Sequencing/whole-exome-sequencing-hero-image-henotic-diagnostics-mobile-no-bg.webp';

export const WES_HERO_SERP_IMAGE =
  'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-umi-hybrid-capture-sequencing-mobile-with-bg.webp';

export const WES_SINGLETON_CUTOUT_IMAGE =
  'https://cdn.henoticdiagnostics.com/Whole%20Exome%20Sequencing/singleton-whole-exome-sequencing-proband-wes-henotic-diagnostics-mobile-no-bg.webp';

export const WES_MTDNA_CUTOUT_IMAGE =
  'https://cdn.henoticdiagnostics.com/Whole%20Exome%20Sequencing/whole-exome-sequencing-mitochondrial-mtdna-cnv-henotic-diagnostics-mobile-no-bg.webp';

export const WES_TRIO_CUTOUT_IMAGE =
  'https://cdn.henoticdiagnostics.com/Whole%20Exome%20Sequencing/trio-whole-exome-sequencing-proband-mother-father-henotic-diagnostics-mobile-no-bg.webp';

export const WES_SAMPLE_REPORT_PDF_URL =
  'https://cdn.henoticdiagnostics.com/Whole%20Exome%20Sequencing/whole-exome-sequencing-medical-report.pdf';

export const WES_BROCHURE_PDF_URL =
  'https://cdn.henoticdiagnostics.com/Whole%20Exome%20Sequencing/whole-exome-sequencing-medical-brochure.pdf';

export const WES_SAMPLE_REPORT_EMBED_URL = `https://docs.google.com/gview?url=${encodeURIComponent(
  WES_SAMPLE_REPORT_PDF_URL,
)}&embedded=true`;

export const WES_BROCHURE_EMBED_URL = `https://docs.google.com/gview?url=${encodeURIComponent(
  WES_BROCHURE_PDF_URL,
)}&embedded=true`;

export const WES_SERVICE_AREAS = [
  'Kharghar',
  'Panvel',
  'Kamothe',
  'Kalamboli',
  'CBD Belapur',
  'Seawoods',
  'Nerul',
  'Vashi',
  'Airoli',
  'Thane',
  'South Mumbai',
  'Andheri / Bandra',
];

export const WES_ARCH_THEMES: Record<'purple' | 'emerald' | 'pink', WesPanelArchTheme> = {
  purple: {
    archBg: 'bg-gradient-to-b from-[#ebe4ff] via-[#f3eeff] to-[#faf8ff]',
    accentBorder: 'border-purple-300/80',
    glow: 'bg-purple-400',
    lineColor: '#7c3aed',
    gradientBelowImage: 'from-purple-200/90 via-violet-100/70 to-white',
    cardHeaderTint: 'from-purple-50/70 via-white to-white',
    badgeBg: 'bg-purple-100 text-purple-900 border-purple-200',
    ctaGradient: 'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
  },
  emerald: {
    archBg: 'bg-gradient-to-b from-[#d8f3ea] via-[#e8f8f3] to-[#f7fcfa]',
    accentBorder: 'border-emerald-300/80',
    glow: 'bg-teal-400',
    lineColor: '#0d9488',
    gradientBelowImage: 'from-emerald-200/90 via-teal-100/70 to-white',
    cardHeaderTint: 'from-emerald-50/70 via-white to-white',
    badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    ctaGradient: 'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
  },
  pink: {
    archBg: 'bg-gradient-to-b from-[#fde2ee] via-[#fef0f6] to-[#fff9fc]',
    accentBorder: 'border-pink-300/80',
    glow: 'bg-pink-400',
    lineColor: '#db2777',
    gradientBelowImage: 'from-pink-200/90 via-rose-100/70 to-white',
    cardHeaderTint: 'from-pink-50/70 via-white to-white',
    badgeBg: 'bg-pink-100 text-pink-900 border-pink-200',
    ctaGradient: 'from-rose-700 via-pink-700 to-purple-800 hover:from-rose-800 hover:to-purple-900',
  },
};

export const WES_CORE_PILLAR_LINKS: Array<{ priority: number; keyword: string; shortLabel: string; slug: string }> = [
  { priority: 1, keyword: 'Whole Exome Sequencing', shortLabel: 'Whole Exome (WES)', slug: 'whole-exome-sequencing' },
  { priority: 2, keyword: 'Trio Whole Exome Sequencing', shortLabel: 'Trio WES', slug: 'trio-whole-exome-sequencing' },
  { priority: 3, keyword: 'Clinical Exome Sequencing', shortLabel: 'Clinical Exome (CES)', slug: 'clinical-exome-sequencing' },
  { priority: 4, keyword: 'Prenatal Whole Exome Sequencing', shortLabel: 'Prenatal WES', slug: 'prenatal-whole-exome-sequencing' },
  { priority: 5, keyword: 'Whole Exome Sequencing Mitochondrial DNA', shortLabel: 'WES + mtDNA & CNV', slug: 'whole-exome-sequencing-mitochondrial-dna' },
];

export const STATIC_WES_PANELS: WesPanel[] = [
  {
    id: 'wes-singleton',
    code: 'WES-SINGLETON',
    badgeNumber: '1',
    topPillLabel: 'ESSENTIAL',
    discountBadge: '20% OFF',
    tags: ['20,000+ GENES', '100× DEPTH', 'NO FASTING'],
    testsCountNumber: '20,000+',
    testsCountUnit: 'Genes',
    shortTag: 'Proband Whole Exome',
    title: 'Singleton Whole Exome Sequencing (Proband WES)',
    subtitle:
      'Comprehensive sequencing of all ~20,000 protein-coding genes (~85% of known disease-causing variants) in a single individual to pinpoint inherited or rare genetic disorders.',
    imageUrl: WES_SINGLETON_CUTOUT_IMAGE,
    imageAlt:
      'Singleton Whole Exome Sequencing (Proband WES) covering 20,000+ protein-coding genes at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '20,000+ Coding Genes',
    totalTestsCount: '20,000+ Coding Genes (~100× Mean Depth)',
    tat: '3–4 Weeks Turnaround',
    mrp: 50000,
    offerPrice: 40000,
    savings: 10000,
    sampleType: 'EDTA Whole Blood (3–5 mL) / Saliva',
    indication: 'Rare Disorders, Neuro, Adult Hereditary',
    popular: false,
    ribbonText: 'Singleton WES',
    colHeaders: ['Genomic Scope', 'Clinical Utility'],
    archTheme: WES_ARCH_THEMES.purple,
    parameters: [
      { param: '20,000+ Coding Genes', detail: 'Complete Human Exome (~1–2% Genome)' },
      { param: 'SNVs & Small InDels', detail: 'High-Accuracy ~100× Mean Coverage' },
      { param: 'ACMG / AMP 5-Tier', detail: 'Pathogenic, Likely Pathogenic & VUS' },
      { param: 'OMIM & HPO Matching', detail: 'Phenotype-Driven Clinical Prioritization' },
      { param: 'Genetic Counselling', detail: 'Pre- & Post-Test Interpretation Support' },
    ],
  },
  {
    id: 'wes-plus-mtdna-cnv',
    code: 'WES-MTDNA-CNV',
    badgeNumber: '2',
    topPillLabel: 'POPULAR',
    discountBadge: '20% OFF',
    tags: ['WES + mtDNA', 'EXON CNVs', 'ACMG v3.2'],
    testsCountNumber: '20K+ mtDNA',
    testsCountUnit: '& CNVs',
    shortTag: 'Complete Exome + Mitochondrial',
    title: 'Whole Exome Sequencing + Mitochondrial (mtDNA) & CNV',
    subtitle:
      'Clinician-preferred extended exome combining 20,000+ nuclear genes with full 37-gene mitochondrial genome (mtDNA) sequencing and exon-level Copy Number Variation (CNV) detection.',
    imageUrl: WES_MTDNA_CUTOUT_IMAGE,
    imageAlt:
      'Whole Exome Sequencing plus Mitochondrial Genome (mtDNA) and Exon-Level CNV Analysis at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '20,000+ Genes + 37 mtDNA + CNVs',
    totalTestsCount: '20,000+ Genes + 37 mtDNA + Exon CNVs',
    tat: '3–4 Weeks Turnaround',
    mrp: 75000,
    offerPrice: 60000,
    savings: 15000,
    sampleType: 'EDTA Whole Blood (4–5 mL)',
    indication: 'Complex Syndromes, Metabolic & Neuro',
    popular: true,
    ribbonText: 'Most Ordered',
    colHeaders: ['Genomic Scope', 'Extended Coverage'],
    archTheme: WES_ARCH_THEMES.emerald,
    parameters: [
      { param: 'Nuclear Exome (20,000+)', detail: '100–120× High-Uniformity Hybrid Capture' },
      { param: 'Mitochondrial Genome', detail: 'Complete 16.6 kb mtDNA (37 Genes + Heteroplasmy)' },
      { param: 'Exon-Level CNVs', detail: 'Microdeletions & Duplications Screening' },
      { param: 'ACMG Secondary Findings', detail: 'Opt-In Actionable Medically Relevant Genes' },
      { param: 'Splice-Site Variants', detail: 'Canonical Intron-Exon Boundary Coverage' },
      { param: 'OMIM / ClinVar Curation', detail: 'Phenotype-Matched Variant Prioritization' },
      { param: 'Carrier & Incidental Info', detail: 'Optional Recessive Carrier Reporting' },
      { param: 'Dual MD Genetics Sign-Off', detail: 'Molecular Genetics & Pathology Review' },
    ],
  },
  {
    id: 'wes-trio-family',
    code: 'WES-TRIO-FAMILY',
    badgeNumber: '3',
    topPillLabel: 'ADVANCED',
    discountBadge: '20% OFF',
    tags: ['TRIO WES', 'DE NOVO PHASING', 'HIGHEST YIELD'],
    testsCountNumber: '3 Exomes',
    testsCountUnit: 'Family Trio',
    shortTag: 'Proband + Both Parents',
    title: 'Trio Whole Exome Sequencing (Proband + Mother + Father)',
    subtitle:
      'Gold-standard family-based exome sequencing analyzing the child/proband alongside both biological parents to immediately pinpoint de novo mutations, compound heterozygotes, and recurrence risk.',
    imageUrl: WES_TRIO_CUTOUT_IMAGE,
    imageAlt:
      'Trio Whole Exome Sequencing for Proband and Both Parents at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '3 Full Exomes + Segregation',
    totalTestsCount: '3 Full Exomes + Parental Segregation',
    tat: '3–4 Weeks Turnaround',
    mrp: 106250,
    offerPrice: 85000,
    savings: 21250,
    sampleType: 'EDTA Blood (3 × 4 mL — Proband & Parents)',
    indication: 'Pediatric Rare Disease, Epilepsy, NICU',
    popular: false,
    ribbonText: 'Highest Yield',
    colHeaders: ['Trio Capability', 'Diagnostic Advantage'],
    archTheme: WES_ARCH_THEMES.pink,
    parameters: [
      { param: '3 Parallel Full Exomes', detail: 'Proband + Biological Mother + Father' },
      { param: 'De Novo Variant Calling', detail: 'Instantly Flags New Dominant Mutations' },
      { param: 'Compound Heterozygotes', detail: 'Confirms Cis vs Trans Parental Phasing' },
      { param: 'Higher Diagnostic Yield', detail: '+15–20% Higher Solve Rate vs Singleton' },
      { param: 'Fewer Uncertain VUS', detail: 'Parental Filtering Cuts Benign Noise' },
      { param: 'mtDNA & Exon CNV Check', detail: 'Included Maternal mtDNA & CNV Analysis' },
      { param: 'Family Planning Risk', detail: 'Accurate Recurrence Risk for Next Pregnancy' },
      { param: 'Dedicated Counsellor', detail: 'Comprehensive Family Genetic Counselling' },
    ],
  },
];

export const WES_BOOKING_TIME_SLOT_GROUPS: WesTimeSlotGroup[] = [
  {
    id: 'early-morning',
    label: 'Early Morning',
    shortLabel: 'Early AM',
    window: '6:00 AM – 9:00 AM',
    badge: 'Fastest Pickup',
    slots: ['06:30 AM', '07:30 AM', '08:30 AM'],
  },
  {
    id: 'morning',
    label: 'Morning',
    shortLabel: 'Morning',
    window: '9:00 AM – 12:00 PM',
    badge: 'Most Popular',
    slots: ['09:30 AM', '10:30 AM', '11:30 AM'],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    shortLabel: 'Afternoon',
    window: '12:00 PM – 4:00 PM',
    badge: 'Low Wait',
    slots: ['12:30 PM', '02:00 PM', '03:30 PM'],
  },
  {
    id: 'evening',
    label: 'Evening',
    shortLabel: 'Evening',
    window: '4:00 PM – 8:00 PM',
    badge: 'Post-Consult',
    slots: ['04:30 PM', '06:00 PM', '07:30 PM'],
  },
  {
    id: 'night',
    label: 'Late / 24×7',
    shortLabel: '24×7',
    window: '8:00 PM – 11:00 PM',
    badge: '24/7 Desk',
    slots: ['08:30 PM', '09:30 PM', 'Urgent 24×7'],
  },
];

export const WES_CLINICAL_SCENARIOS: WesClinicalScenario[] = [
  {
    id: 'rare-undiagnosed',
    code: '01',
    tag: 'Diagnostic Odyssey',
    matchHint: 'WES + mtDNA & CNV',
    title: 'Undiagnosed Rare or Multisystem Genetic Disorder',
    desc: 'Prior targeted gene panels or karyotyping were inconclusive for complex developmental or congenital features.',
  },
  {
    id: 'pediatric-neuro',
    code: '02',
    tag: 'Pediatric & Neuro',
    matchHint: 'Trio WES Advised',
    title: 'Developmental Delay, Epilepsy, Autism or Hypotonia',
    desc: 'Pediatric neurological conditions where Trio WES identifies de novo mutations with the highest diagnostic yield.',
  },
  {
    id: 'mitochondrial-metabolic',
    code: '03',
    tag: 'Metabolic / mtDNA',
    matchHint: 'WES + mtDNA & CNV',
    title: 'Suspected Mitochondrial, Metabolic or Neuromuscular Disease',
    desc: 'Evaluate both nuclear genes and the full 37-gene mitochondrial genome (mtDNA) plus exon-level CNVs together.',
  },
  {
    id: 'family-planning-trio',
    code: '04',
    tag: 'Family Planning',
    matchHint: 'Trio Segregation',
    title: 'Recurrent Pregnancy Loss or Consanguineous Family History',
    desc: 'Determine autosomal recessive inheritance, carrier status, and exact recurrence risk for future pregnancies.',
  },
  {
    id: 'cardio-renal-eye',
    code: '05',
    tag: 'Organ-Specific',
    matchHint: 'Singleton / WES+',
    title: 'Inherited Cardiomyopathy, Renal Disease or Retinal Dystrophy',
    desc: 'Screen hundreds of overlapping hereditary cardiac, renal, skeletal, and ophthalmic genes in a single exome.',
  },
  {
    id: 'adult-hereditary',
    code: '06',
    tag: 'Adult Genetics',
    matchHint: 'Singleton WES',
    title: 'Adult-Onset Hereditary Syndrome or Multi-Gene Screening',
    desc: 'Broad 20,000+ gene analysis when family history spans hereditary cancer, neuropathy, or metabolic disorders.',
  },
];

export const WES_GENETICS_ADDONS: WesGeneticsAddOn[] = [
  {
    code: '01',
    tag: 'Focused Exome',
    name: 'Clinical Exome (CES)',
    purpose: 'Focused ~6,000–8,000 OMIM disease genes',
    footer: 'Targeted Clinical',
    href: '/services/genetic-testing/clinical-exome-sequencing',
  },
  {
    code: '02',
    tag: 'Full Genome',
    name: 'Whole Genome (WGS)',
    purpose: 'Coding + deep intronic & structural variants',
    footer: '100% Genome',
    href: '/services/whole-genome-sequencing',
  },
  {
    code: '03',
    tag: 'Chromosomal',
    name: 'CNV / Microarray',
    purpose: 'High-resolution deletions & duplications',
    footer: 'Structural Check',
    href: '/services/copy-number-variation-analysis',
  },
  {
    code: '04',
    tag: 'Advisory',
    name: 'Genetic Counselling',
    purpose: 'Pedigree, ACMG report & recurrence guidance',
    footer: 'Pre & Post Test',
    href: '/services/genetic-counselling',
  },
  {
    code: '05',
    tag: 'Home Pickup',
    name: '24/7 Home EDTA Draw',
    purpose: 'Gentle pediatric & family blood collection',
    footer: 'Doorstep Service',
    href: '/services/pathology-lab-tests/blood-test',
  },
];

export const WES_COMPARISON_ROWS: WesComparisonRow[] = [
  { parameter: 'All ~20,000 Human Protein-Coding Genes (Exons)', singleton: 'included', extended: 'included', trio: 'included' },
  { parameter: 'Single Nucleotide Variants (SNVs) & Small InDels', singleton: 'included', extended: 'included', trio: 'included' },
  { parameter: 'Mean Sequencing Depth (Target Exome Coverage)', singleton: '~100× Depth', extended: '100–120× Depth', trio: '100–120× (×3)' },
  { parameter: 'Canonical Splice-Site & Exon-Intron Junction Analysis', singleton: 'included', extended: 'included', trio: 'included' },
  { parameter: 'Complete Mitochondrial Genome (mtDNA — 37 Genes)', singleton: 'Optional Add-On', extended: 'included', trio: 'included' },
  { parameter: 'Exon-Level Copy Number Variation (CNV) Screening', singleton: 'Selected', extended: 'included', trio: 'included' },
  { parameter: 'Parental Samples Sequenced (Proband + Mother + Father)', singleton: 'excluded', extended: 'excluded', trio: 'included' },
  { parameter: 'De Novo Mutation & Compound Heterozygote Phasing', singleton: 'Needs follow-up', extended: 'Needs follow-up', trio: 'included' },
  { parameter: 'ACMG v3.2 Secondary Actionable Findings (Opt-In)', singleton: 'included', extended: 'included', trio: 'included' },
  { parameter: 'HPO Phenotype-Driven OMIM & ClinVar Variant Curation', singleton: 'included', extended: 'included', trio: 'included' },
  { parameter: 'Diagnostic Yield for Rare & Pediatric Disorders', singleton: '25%–35%', extended: '30%–40%', trio: '40%–55%+' },
  { parameter: 'Post-Test Genetic Counselling & Recurrence Risk Notes', singleton: 'included', extended: 'included', trio: 'Family Trio Focus' },
];

export const WES_PREREQUISITES_LIST: WesPrerequisite[] = [
  {
    req: 'Clinical Indication',
    detail:
      'Suspected rare genetic disorder, pediatric developmental delay, epilepsy, syndromic congenital anomalies, hereditary cardiomyopathy/nephropathy, or complex familial condition',
  },
  {
    req: 'Sample Type',
    detail:
      'Peripheral venous whole blood in EDTA tube (3–5 mL) or validated saliva / buccal swab kit for pediatric or remote patients',
  },
  {
    req: 'Fasting Requirement',
    detail: 'Fasting is NOT required; eat, hydrate, and take regular medications normally',
  },
  {
    req: 'Detailed Clinical Phenotype',
    detail:
      'Share clinician notes, HPO symptoms, developmental milestones, MRI/EEG/Echo findings, and biochemical lab reports for accurate bioinformatics filtering',
  },
  {
    req: '3-Generation Family Pedigree',
    detail:
      'Family history of similar symptoms, consanguinity, or recurrent pregnancy loss significantly improves inheritance mapping',
  },
  {
    req: 'Trio WES Parental Samples',
    detail:
      'For Trio WES, both biological parents provide 3–5 mL EDTA blood alongside the proband for simultaneous de novo and phasing analysis',
  },
  {
    req: 'Prior Genetic Test Reports',
    detail:
      'Attach previous karyotype, chromosomal microarray (CMA), targeted gene panel, or metabolic newborn screening reports',
  },
  {
    req: 'Informed Genomic Consent',
    detail:
      'Signed clinical requisition form including ACMG v3.2 secondary findings opt-in / opt-out preference',
  },
  {
    req: 'Recent Blood Transfusion / BMT',
    detail:
      'Inform the lab if the patient had an allogeneic bone marrow transplant or blood transfusion within the last 4–6 weeks (saliva/fibroblast may be preferred)',
  },
];

export const WES_PROCESS_STEPS: WesProcessStep[] = [
  {
    code: '01',
    step: 'Step 1',
    phase: 'Clinical Intake',
    title: 'Phenotype & Pedigree Review',
    desc: 'Document clinical features (HPO terms), family history, and select Singleton WES, WES + mtDNA & CNV, or Trio WES.',
    metric: 'HPO & Pedigree Sync',
    iconKey: 'stethoscope',
  },
  {
    code: '02',
    step: 'Step 2',
    phase: 'Consent & Opt-In',
    title: 'Informed Genomic Consent',
    desc: 'Complete pre-test genetic counselling and record preferences for ACMG secondary findings and carrier reporting.',
    metric: 'ACMG v3.2 Consent',
    iconKey: 'target',
  },
  {
    code: '03',
    step: 'Step 3',
    phase: 'Phlebotomy',
    title: 'Gentle EDTA Blood / Saliva Draw',
    desc: 'Simple 3–5 mL EDTA blood draw (no fasting) at our Kharghar lab or via 24/7 home collection across Navi Mumbai, Mumbai, Thane & Pune.',
    metric: 'EDTA Tube / Saliva',
    iconKey: 'droplets',
  },
  {
    code: '04',
    step: 'Step 4',
    phase: 'gDNA Isolation',
    title: 'Genomic DNA Extraction & QC',
    desc: 'Automated high-molecular-weight genomic DNA extraction with fluorometric purity and integrity verification.',
    metric: 'LIMS Barcoded QC',
    iconKey: 'shield',
  },
  {
    code: '05',
    step: 'Step 5',
    phase: 'Exome Capture',
    title: 'Hybrid Exome Library Capture',
    desc: 'Targeted probe enrichment capturing all ~20,000 protein-coding exons, canonical splice sites, and mtDNA.',
    metric: 'Uniform Exon Capture',
    iconKey: 'dna',
  },
  {
    code: '06',
    step: 'Step 6',
    phase: 'High-Depth NGS',
    title: 'High-Throughput NGS Sequencing',
    desc: 'Paired-end sequencing at ~100–120× mean depth ensuring >98% of target coding bases meet clinical quality thresholds.',
    metric: '100–120× Mean Depth',
    iconKey: 'microscope',
  },
  {
    code: '07',
    step: 'Step 7',
    phase: 'Bioinformatics',
    title: 'ACMG / AMP Variant Curation',
    desc: 'GRCh38 alignment, gnomAD filtering, OMIM/ClinVar annotation, and 5-tier ACMG classification with CNV & mtDNA calling.',
    metric: 'ACMG / OMIM Aligned',
    iconKey: 'file',
  },
  {
    code: '08',
    step: 'Step 8',
    phase: 'MD Governance',
    title: 'MD Sign-Off & Genetic Counselling',
    desc: 'CAP/NABL-aligned WES report verified by MD Molecular Genetics specialists with post-test family counselling.',
    metric: 'Dual MD Sign-Off',
    iconKey: 'heart',
  },
];

export const WES_SAMPLE_COLLECTION_SPECS: WesSampleSpec[] = [
  { param: 'Sample Type', detail: 'Peripheral venous whole blood (EDTA) or validated saliva kit' },
  { param: 'Sample Volume', detail: '3–5 mL EDTA blood per individual (2 mL for infants)' },
  { param: 'Collection Tube', detail: 'Standard K2/K3 EDTA lavender-top vacutainer' },
  { param: 'Storage & Transport', detail: '2–8°C refrigerated or controlled ambient transit within 48 hrs' },
  { param: 'Fasting', detail: 'Not required — eat and drink normally' },
  { param: 'Sequencing Platform', detail: 'Hybrid-capture paired-end NGS (~100–120× mean depth)' },
  { param: 'Reference Genome', detail: 'GRCh38 / hg38 aligned with ACMG / AMP 5-tier scoring' },
];

export const WES_PRE_TEST_CHECKLIST: WesChecklistItem[] = [
  {
    id: 'clinical-notes',
    badge: 'Essential',
    title: 'Gather Clinical Summary, MRI / EEG / Echo',
    desc: 'Detailed symptoms and imaging findings guide HPO phenotype matching for higher diagnostic accuracy.',
  },
  {
    id: 'pedigree',
    badge: 'Family History',
    title: 'Note 3-Generation Family History',
    desc: 'List affected relatives, consanguinity, or prior pregnancy losses to clarify inheritance patterns.',
  },
  {
    id: 'trio-parents',
    badge: 'For Trio WES',
    title: 'Coordinate Parental Samples (If Trio WES)',
    desc: 'Schedule proband, mother, and father blood draws together for streamlined de novo variant analysis.',
  },
  {
    id: 'prior-genetics',
    badge: 'Prior Labs',
    title: 'Share Prior Karyotype, CMA or Gene Panels',
    desc: 'Previous negative or VUS reports prevent duplication and sharpen clinical re-evaluation.',
  },
  {
    id: 'transfusion',
    badge: 'Safety Notice',
    title: 'Disclose Recent Transfusion or BMT',
    desc: 'Inform the desk of any bone marrow transplant or recent blood transfusion so the ideal sample type is chosen.',
  },
  {
    id: 'nofasting',
    badge: 'No Fasting',
    title: 'Eat & Hydrate Normally Before Draw',
    desc: 'No fasting is needed—being well-hydrated makes pediatric and adult EDTA blood collection comfortable.',
  },
];

export const WES_RESULTS_GUIDE: WesResultOutcome[] = [
  {
    id: 'pathogenic',
    zoneLabel: 'ACMG Tier 1–2',
    title: 'Pathogenic / Likely Pathogenic',
    scoreRange: 'Confirmed Genetic Diagnosis',
    meaning:
      "A disease-causing DNA variant matching the patient's clinical phenotype (zygosity, inheritance mode, OMIM disorder) has been clearly identified.",
    clinicalFocus:
      'Guides targeted medical management, specialist surveillance, cascade testing of relatives, and accurate family recurrence risk counselling.',
  },
  {
    id: 'vus',
    zoneLabel: 'ACMG Tier 3',
    title: 'Variant of Uncertain Significance (VUS)',
    scoreRange: 'Requires Clinical Correlation',
    meaning:
      'A rare coding change was found in a phenotype-relevant gene, but current global evidence is not yet definitive to classify it as pathogenic or benign.',
    clinicalFocus:
      'Parental segregation testing (if Singleton), clinical re-phenotyping, or periodic 12–24 month exome data reanalysis can help reclassify VUS findings.',
  },
  {
    id: 'negative',
    zoneLabel: 'No Variant',
    title: 'No Clinically Significant Variant',
    scoreRange: 'Negative Exome Screen',
    meaning:
      'No pathogenic or likely pathogenic variants explaining the clinical indication were detected within the sequenced coding exons.',
    clinicalFocus:
      'Does not exclude deep intronic variants, repeat expansions, methylation disorders, or structural rearrangements—discuss WGS, CMA, or future reanalysis with your geneticist.',
  },
];

export const WES_REPORT_HIGHLIGHTS: WesReportHighlight[] = [
  {
    code: '01',
    tag: 'ACMG 5-Tier',
    title: 'Gene, Zygosity & ACMG Class',
    desc: 'Exact HGVS nomenclature, inheritance mode, zygosity & ACMG evidence codes',
    footer: 'ACMG / AMP Scored',
    iconKey: 'dna',
  },
  {
    code: '02',
    tag: 'mtDNA + CNV',
    title: 'Mitochondrial & Exon CNVs',
    desc: '37-gene mtDNA heteroplasmy & exon-level deletion/duplication calls',
    footer: 'Extended Yield',
    iconKey: 'target',
  },
  {
    code: '03',
    tag: 'OMIM Match',
    title: 'Clinical & Secondary Findings',
    desc: 'OMIM disease correlation, opt-in ACMG v3.2 actionable genes & follow-up steps',
    footer: 'Clinician Ready',
    iconKey: 'sparkles',
  },
  {
    code: '04',
    tag: 'MD Governance',
    title: 'MD Molecular Sign-Off',
    desc: 'Verified by MD Molecular Genetics & Pathology specialists',
    footer: 'Dual MD Audited',
    iconKey: 'shield',
  },
];

export const WES_REGIONAL_HUB_LINKS: WesRegionalHubCard[] = [
  {
    code: '01',
    label: 'Whole Exome Sequencing Hub',
    sub: 'Central Clinical Genomics Portal',
    badge: 'Main Silo',
    feature: 'Singleton, mtDNA & Trio WES',
    href: '/services/genetic-testing/whole-exome-sequencing',
  },
  {
    code: '02',
    label: 'Whole Exome Sequencing – Kharghar',
    sub: 'Sector 15 Flagship Molecular Genetics Lab',
    badge: 'Navi Mumbai',
    feature: 'Walk-In & 24/7 EDTA Pickup',
    href: '/services/genetic-testing/whole-exome-sequencing/kharghar',
  },
  {
    code: '03',
    label: 'Whole Exome Sequencing – Vashi',
    sub: '24/7 Home EDTA & Trio Blood Pickup',
    badge: 'Navi Mumbai',
    feature: 'Pediatric & Family Draws',
    href: '/services/genetic-testing/whole-exome-sequencing/vashi',
  },
  {
    code: '04',
    label: 'Whole Exome Sequencing – Dadar',
    sub: 'South & Central Mumbai Genetics Desk',
    badge: 'South Mumbai',
    feature: 'Priority City Dispatch',
    href: '/services/genetic-testing/whole-exome-sequencing/dadar',
  },
];

export const WES_INTERNAL_SERVICE_CLUSTERS: WesInternalCluster[] = [
  {
    id: 'genomics',
    label: 'Genomics & Exome',
    title: 'Genomic Sequencing & Clinical Genetics',
    subtitle: 'Core exome, genome, germline, CNV & genetic counselling services',
    links: [
      { name: 'Clinical Exome Sequencing', href: '/services/genetic-testing/clinical-exome-sequencing' },
      { name: 'Trio Whole Exome Sequencing', href: '/services/genetic-testing/trio-whole-exome-sequencing' },
      { name: 'Prenatal Whole Exome Sequencing', href: '/services/genetic-testing/prenatal-whole-exome-sequencing' },
      { name: 'WES + Mitochondrial DNA', href: '/services/genetic-testing/whole-exome-sequencing-mitochondrial-dna' },
      { name: 'Whole Genome Sequencing', href: '/services/whole-genome-sequencing' },
      { name: 'Next-Generation Sequencing', href: '/services/next-generation-sequencing' },
      { name: 'Germline Sequencing', href: '/services/germline-sequencing' },
      { name: 'Copy Number Variation Analysis', href: '/services/copy-number-variation-analysis' },
      { name: 'Targeted Gene Panel', href: '/services/targeted-gene-panel' },
      { name: 'RNA Sequencing / Transcriptome', href: '/services/rna-sequencing' },
      { name: 'Liquid Biopsy NGS', href: '/services/liquid-biopsy' },
      { name: 'Genetic Counselling', href: '/services/genetic-counselling' },
    ],
  },
  {
    id: 'imaging',
    label: 'Specialty Imaging',
    title: 'Diagnostic Imaging & Phenotype Workup',
    subtitle: 'Complementary MRI, metabolic PET-CT & targeted screening scans',
    links: [
      { name: 'Whole Body MRI', href: '/services/mri-services/whole-body-mri' },
      { name: 'Oncology PET-CT', href: '/services/oncology-pet-ct' },
      { name: 'Whole Body PET-CT', href: '/services/whole-body-pet-ct' },
      { name: 'FDG PET-CT', href: '/services/fdg-pet-ct' },
      { name: 'PSMA PET Scan', href: '/services/psma-pet-scan' },
      { name: 'FAPI PET-CT', href: '/services/fapi-pet-ct' },
      { name: 'DOTA PET-CT', href: '/services/dota-pet-ct' },
      { name: 'CT Guided Biopsy', href: '/services/ct-guided-biopsy' },
      { name: 'Ultrasound Guided Biopsy', href: '/services/guided-biopsy' },
      { name: 'Lung Cancer Screening CT', href: '/services/lung-cancer-screening-ct' },
      { name: 'Breast Cancer Screening', href: '/services/breast-imaging/breast-cancer-screening' },
    ],
  },
  {
    id: 'pathology',
    label: 'Pathology & Home Lab',
    title: 'Metabolic Pathology & Home Collection',
    subtitle: 'Baseline biochemical screening & 24/7 EDTA home phlebotomy',
    links: [
      { name: 'CBC Test', href: '/services/pathology-lab-tests/cbc-test' },
      { name: 'Liver Function Test', href: '/services/pathology-lab-tests/liver-function-test' },
      { name: 'Kidney Function Test', href: '/services/pathology-lab-tests/kidney-function-test' },
      { name: 'Tumor Marker Test', href: '/services/pathology-lab-tests/hormone-tumor-marker-test' },
      { name: 'Cancer Screening', href: '/services/health-checkups/cancer-screening' },
      { name: 'Master Health Checkup', href: '/services/health-checkups/master-health-checkup' },
      { name: 'Home Blood Collection', href: '/services/pathology-lab-tests/blood-test' },
    ],
  },
];

export const WES_AUTHORITATIVE_REFERENCES: WesAuthorityReference[] = [
  {
    org: 'ACMG & AMP Guidelines',
    tag: 'Variant Scoring',
    title: 'Standards and Guidelines for the Interpretation of Sequence Variants (5-Tier ACMG Criteria)',
    href: 'https://www.acmg.net/',
  },
  {
    org: 'OMIM (Johns Hopkins)',
    tag: 'Gene-Disease',
    title: 'Online Mendelian Inheritance in Man — Human Genes & Genetic Phenotypes Catalog',
    href: 'https://www.omim.org/',
  },
  {
    org: 'NCBI ClinVar (NIH)',
    tag: 'Variant Database',
    title: 'Public Archive of Clinically Interpreted Germline & Hereditary Sequence Variants',
    href: 'https://www.ncbi.nlm.nih.gov/clinvar/',
  },
  {
    org: 'MedlinePlus Genetics (NIH)',
    tag: 'Patient Guide',
    title: 'What Are Whole Exome Sequencing and Whole Genome Sequencing?',
    href: 'https://medlineplus.gov/genetics/understanding/testing/sequencing/',
  },
  {
    org: 'gnomAD (Broad Institute)',
    tag: 'Population Freq',
    title: 'Genome Aggregation Database — Allele Frequency Reference for Rare Variant Filtering',
    href: 'https://gnomad.broadinstitute.org/',
  },
  {
    org: 'ClinGen (NIH)',
    tag: 'Clinical Validity',
    title: 'Clinical Genome Resource — Gene-Disease Validity & Actionability Curation',
    href: 'https://clinicalgenome.org/',
  },
  {
    org: 'Orphanet',
    tag: 'Rare Diseases',
    title: 'Portal for Rare Diseases, Phenotype Ontologies & Orphan Drugs',
    href: 'https://www.orpha.net/',
  },
  {
    org: 'CAP',
    tag: 'Lab Quality',
    title: 'College of American Pathologists — Molecular Genetics & NGS Accreditation Standards',
    href: 'https://www.cap.org/',
  },
  {
    org: 'NABL India',
    tag: 'ISO 15189',
    title: 'National Accreditation Board for Testing and Calibration Laboratories',
    href: 'https://nabl-india.org/',
  },
];

export const WES_EXTERNAL_CLINICAL_REFERENCES: WesExternalReference[] = [
  { code: '01', name: 'ACMG / AMP Variant Guidelines', tag: '5-Tier Scoring', domain: 'acmg.net', authority: 'Clinical Variant Classification', url: 'https://www.acmg.net/', iconKey: 'shield' },
  { code: '02', name: 'OMIM Gene-Phenotype Catalog', tag: 'Mendelian DB', domain: 'omim.org', authority: 'Johns Hopkins University', url: 'https://www.omim.org/', iconKey: 'dna' },
  { code: '03', name: 'NCBI ClinVar Variant Archive', tag: 'NIH Database', domain: 'ncbi.nlm.nih.gov', authority: 'National Library of Medicine', url: 'https://www.ncbi.nlm.nih.gov/clinvar/', iconKey: 'microscope' },
  { code: '04', name: 'MedlinePlus Genetics (NIH)', tag: 'WES Guide', domain: 'medlineplus.gov', authority: 'NIH Clinical Genetics Guide', url: 'https://medlineplus.gov/genetics/understanding/testing/sequencing/', iconKey: 'book' },
  { code: '05', name: 'gnomAD Population Database', tag: 'Allele Freq', domain: 'gnomad.broadinstitute.org', authority: 'Broad Institute Reference', url: 'https://gnomad.broadinstitute.org/', iconKey: 'target' },
  { code: '06', name: 'ClinGen Clinical Validity', tag: 'NIH Curation', domain: 'clinicalgenome.org', authority: 'Gene-Disease Actionability', url: 'https://clinicalgenome.org/', iconKey: 'clipboard' },
  { code: '07', name: 'CAP Laboratory Standards', tag: 'Accreditation', domain: 'cap.org', authority: 'College of American Pathologists', url: 'https://www.cap.org/', iconKey: 'award' },
  { code: '08', name: 'NABL ISO 15189 Framework', tag: 'Accreditation', domain: 'nabl-india.org', authority: 'National Accreditation Board', url: 'https://nabl-india.org/', iconKey: 'file' },
];

export const WES_BASE_FAQS: WesFaqItem[] = [
  {
    question: 'What is Whole Exome Sequencing (WES) and why does it cover 20,000+ genes?',
    answer:
      'Whole Exome Sequencing (WES) is an advanced Next-Generation Sequencing (NGS) test that reads all ~20,000 protein-coding genes (the exome) in human DNA. Although the exome represents only ~1–2% of the entire genome, it harbors approximately 85% of all known disease-causing genetic mutations—making WES the most cost-effective first-tier genomic test for rare and inherited disorders.',
  },
  {
    question: 'What is the difference between Singleton WES, WES + mtDNA & CNV, and Trio WES?',
    answer:
      'Singleton WES (₹{singletonPrice}) sequences the 20,000+ coding genes of one patient. WES + mtDNA & CNV (₹{extendedPrice}) adds complete 37-gene mitochondrial genome sequencing and exon-level Copy Number Variation (CNV) deletion/duplication screening for higher yield. Trio WES (₹{trioPrice}) sequences the proband plus both biological parents simultaneously—boosting diagnostic yield by 15–20% by instantly identifying de novo mutations and parental phasing.',
  },
  {
    question: 'Whole Exome Sequencing (WES) vs Clinical Exome Sequencing (CES) vs Whole Genome Sequencing (WGS)?',
    answer:
      'Clinical Exome Sequencing (CES) targets ~6,000–8,000 genes currently linked to known human diseases, whereas Whole Exome Sequencing (WES) captures all ~20,000+ protein-coding genes—enabling future reanalysis as new disease genes are discovered. Whole Genome Sequencing (WGS) covers both coding exons and non-coding intronic regions, typically used when WES is negative and deep intronic or complex structural variants are suspected.',
  },
  {
    question: 'How are variants classified in a Whole Exome Sequencing report (ACMG / AMP)?',
    answer:
      'Every clinically relevant variant is scored using the international 5-tier ACMG/AMP classification system: Pathogenic, Likely Pathogenic, Variant of Uncertain Significance (VUS), Likely Benign, or Benign. Reports also include HGVS gene nomenclature, zygosity (heterozygous/homozygous), OMIM disease correlation, and optional ACMG v3.2 medically actionable secondary findings.',
  },
  {
    question: 'What sample is required for WES, and is fasting needed?',
    answer:
      'Whole Exome Sequencing requires a simple 3–5 mL peripheral venous blood draw in a standard EDTA lavender-top tube (or a validated saliva/buccal swab kit for pediatric or remote patients). Fasting is NOT required—you may eat, drink water, and take regular medications normally.',
  },
  {
    question: 'How long does Whole Exome Sequencing take and is genetic counselling included?',
    answer:
      'Standard turnaround time for Singleton WES, WES + mtDNA & CNV, and Trio WES is 3–4 weeks, covering gDNA extraction, hybrid exome capture, ~100–120× sequencing, GRCh38 bioinformatics, ACMG curation, and dual MD Molecular Genetics & Pathology sign-off. Pre- and post-test genetic counselling is available to walk your family through every finding.',
  },
  {
    question: 'What is the cost of Whole Exome Sequencing in Kharghar, Navi Mumbai & Mumbai?',
    answer:
      'At Henotic Diagnostics, transparent WES pricing starts at ₹{singletonPrice} for Singleton WES (MRP ₹50,000), ₹{extendedPrice} for WES + Mitochondrial (mtDNA) & CNV Analysis (MRP ₹75,000), and ₹{trioPrice} for Trio Whole Exome Sequencing covering proband and both parents (MRP ₹1,06,250), with 24/7 cold-chain home EDTA blood pickup across Navi Mumbai, Panvel, Thane, Mumbai, Pune, and Raigad.',
  },
];
