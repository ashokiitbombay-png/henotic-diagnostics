import type { GenericSiloCategoryConfig, GenericSiloCategorySlug } from './types';

export const GENERIC_SILO_CATEGORY_SLUGS: GenericSiloCategorySlug[] = [
  'cardiology',
  'liver-tests',
  'genomic-sequencing',
  'microbiome-testing',
  'urology-tests',
];

export const GENERIC_SILO_CATEGORIES: Record<GenericSiloCategorySlug, GenericSiloCategoryConfig> = {
  cardiology: {
    slug: 'cardiology',
    eyebrow: 'Non-Invasive Cardiology Diagnostics · 19 Tests',
    h1: 'Cardiology Diagnostics & Heart Testing',
    metaTitle: 'Cardiology Diagnostics: ECG, 2D Echo & TMT | Henotic',
    metaDescription:
      'Book ECG, 2D Echo, Stress Echo, TMT, 24/48/72-hr Holter & Ambulatory BP monitoring with specialist reporting and same-day digital PDF reports.',
    quickAnswer:
      'Henotic Diagnostics provides comprehensive non-invasive cardiac evaluation including resting 12-lead ECG, 2D Echocardiography with Color Doppler, Dobutamine & Exercise Stress Echo, Treadmill Test (TMT), extended 24/48/72-hour Holter rhythm telemetry, and 24-hour Ambulatory BP Monitoring — reviewed by qualified specialists with fast digital PDF reporting.',
    heroGradientClass: 'from-rose-950 via-[#2a1026] to-[#1e1b4b]',
    accentBadgeClass: 'bg-rose-500/20 text-rose-100 border-rose-300/30',
    clinicalReviewer: {
      name: 'Dr. Siddharth Sonkamble',
      credentials: 'MD',
      role: 'Clinical Governance Lead',
    },
    accreditationBadges: [
      'NABL ISO 15189 Network',
      'ISO 9001:2015 Certified',
      'Specialist-Reviewed Curves',
      'Same-Day Digital PDF',
    ],
    modalityComparisonTitle: 'Choosing the Right Non-Invasive Cardiac Test',
    modalityComparisonHeaders: ['Clinical Parameter', 'Resting ECG', '2D Echo / Color Doppler', 'TMT / Stress Echo & Holter'],
    modalityComparisonRows: [
      {
        label: 'Primary Diagnostic Question',
        col1: 'Heart rhythm, rate, conduction block & acute ischemia snapshot',
        col2: 'Valve structure, chamber size, wall motion & ejection fraction (LVEF)',
        col3: 'Exertional ischemia (TMT/Stress Echo) or intermittent arrhythmia (Holter)',
      },
      {
        label: 'Duration of Recording',
        col1: '10-second resting tracing (~5 min visit)',
        col2: '20–30 min real-time ultrasound imaging',
        col3: '15–45 min supervised exercise or 24–72 hr continuous wearable telemetry',
      },
      {
        label: 'Radiation Exposure',
        col1: 'None (electrical surface electrodes)',
        col2: 'None (acoustic ultrasound waves)',
        col3: 'None (TMT, Stress Echo & Holter are radiation-free)',
      },
      {
        label: 'Preparation Needed',
        col1: 'Avoid chest lotions; wear loose upper-body clothing',
        col2: 'No fasting required; carry prior Echo/ECG reports',
        col3: 'Light meal 2–3 hrs prior; running shoes & beta-blocker review for TMT',
      },
      {
        label: 'Typical Report Turnaround',
        col1: '30–60 minutes digital PDF',
        col2: 'Same-day (2–4 hours)',
        col3: 'Same-day for TMT/Stress Echo; 24 hrs post-return for Holter',
      },
    ],
    prepProtocolCards: [
      {
        title: 'Pre-Test Medication Review',
        detail: 'Never stop beta-blockers or blood pressure tablets without asking your prescribing physician before TMT or Stress Echo.',
      },
      {
        title: 'Clothing & Skin Prep',
        detail: 'Wear a loose two-piece outfit and avoid oils or body lotions on the chest so ECG and Holter electrodes adhere securely.',
      },
      {
        title: 'Hydration & Light Meal',
        detail: 'For TMT and Dobutamine Stress Echo, have a light meal 2–3 hours prior and avoid heavy caffeine or smoking before testing.',
      },
      {
        title: 'Bring Prior Cardiac Records',
        detail: 'Carry previous ECGs, echocardiograms, discharge summaries, or lipid/troponin results for accurate side-by-side comparison.',
      },
    ],
    reportTatSummary: '30 min–4 hrs for ECG/Echo/TMT; 24 hrs post-device return for Holter & ABPM.',
    collectionMode: 'center',
    guideSlug: 'ecg-vs-2d-echo-vs-tmt-vs-holter-cardiac-test-guide',
    guideTitle: 'ECG vs 2D Echo vs TMT vs Holter: Cardiac Test Guide',
    guideCtaSummary: 'Compare accuracy, duration, prep, and when cardiologists combine resting ECG, 2D Echo, TMT, and 24–72 hr Holter telemetry.',
    featuredSlugs: ['ecg', '2d-echo', 'tmt-test', 'holter-monitoring', 'ambulatory-bp-monitoring', 'stress-echo'],
    faqs: [
      {
        question: 'When should I choose a 2D Echo instead of a resting ECG?',
        answer: 'A resting ECG captures electrical rhythm and conduction for about 10 seconds, making it ideal for baseline screening or immediate chest symptoms. A 2D Echo uses ultrasound to visualize heart valves, muscle thickness, chambers, and ejection fraction (LVEF), so doctors order it when evaluating murmurs, breathlessness, heart failure, or structural changes.',
      },
      {
        question: 'How do 24-hour, 48-hour, and 72-hour Holter monitors differ?',
        answer: 'All three use a compact wearable recorder to track every heartbeat continuously during daily life. A 24-hour Holter suits daily palpitations, a 48-hour study catches symptoms occurring every other day, and a 72-hour monitor raises detection sensitivity for infrequent paroxysmal atrial fibrillation or unexplained dizziness.',
      },
      {
        question: 'Is fasting required for ECG, 2D Echo, or TMT testing?',
        answer: 'Resting ECG and 2D Echocardiography do not require fasting. For Treadmill Test (TMT) or Stress Echo, avoid heavy meals for 2–3 hours before the slot, skip caffeine and tobacco for 4 hours, and carry comfortable walking shoes along with any prior prescriptions.',
      },
      {
        question: 'What is the difference between Exercise Stress Echo and Dobutamine Stress Echo?',
        answer: 'Exercise Stress Echo raises heart rate naturally using a treadmill or bicycle while imaging heart wall motion. Dobutamine Stress Echo is chosen when orthopedic pain, frailty, or peripheral vascular limits prevent brisk treadmill walking; a carefully monitored medication replicates exercise stress safely.',
      },
      {
        question: 'Why do doctors order 24-hour Ambulatory BP Monitoring (ABPM)?',
        answer: 'Single clinic readings can spike from white-coat anxiety or miss masked nocturnal hypertension. ABPM records brachial blood pressure automatically every 20–30 minutes during daytime and 30–60 minutes overnight to reveal true 24-hour average load and dipping patterns.',
      },
      {
        question: 'How soon are digital cardiac test reports delivered?',
        answer: 'Resting ECG PDFs are typically issued within 30–60 minutes, while 2D Echo, Color Echo, TMT, and Stress Echo reports are delivered the same day within 2–4 hours. Holter and ABPM reports are delivered within 24 hours after the wearable monitor is returned and analyzed.',
      },
    ],
  },
  'liver-tests': {
    slug: 'liver-tests',
    eyebrow: 'Non-Invasive Hepatology & Elastography · 11 Tests',
    h1: 'Liver FibroScan & Elastography Testing',
    metaTitle: 'Liver FibroScan, Elastography & Fatty Liver | Henotic',
    metaDescription:
      'Painless FibroScan (kPa + CAP), liver elastography, fatty liver grading & cirrhosis screening with fast specialist reporting and transparent pricing.',
    quickAnswer:
      'Our liver diagnostics suite offers painless, radiation-free FibroScan (transient elastography) measuring both liver stiffness (kPa for F0–F4 fibrosis staging) and Controlled Attenuation Parameter (CAP dB/m for S0–S3 fatty liver grading), alongside shear-wave liver elastography, cirrhosis monitoring, and chronic liver disease screening panels.',
    heroGradientClass: 'from-amber-950 via-[#2c1a0e] to-[#1e1b4b]',
    accentBadgeClass: 'bg-amber-400/20 text-amber-100 border-amber-300/30',
    clinicalReviewer: {
      name: 'Dr. Pratibha Patil',
      credentials: 'MD Radiodiagnosis',
      role: 'Senior Consultant Radiologist',
    },
    accreditationBadges: [
      'NABL ISO 15189 Lab Partner',
      'Painless 10-Min Scan',
      'kPa + CAP Quantitative Report',
      'Same-Day Digital PDF',
    ],
    modalityComparisonTitle: 'Comparing Liver FibroScan, Ultrasound & LFT Blood Panels',
    modalityComparisonHeaders: ['Clinical Dimension', 'FibroScan (TE + CAP)', 'Abdominal Ultrasound', 'LFT & FIB-4 Blood Panel'],
    modalityComparisonRows: [
      {
        label: 'What It Quantifies',
        col1: 'Exact liver stiffness (kPa, F0–F4) & fat content (CAP dB/m, S0–S3)',
        col2: 'Liver size, gross echogenicity, gallstones, ducts, spleen & ascites',
        col3: 'Liver enzymes (AST/ALT/GGT/ALP), bilirubin, albumin & platelets',
      },
      {
        label: 'Detects Early Fibrosis?',
        col1: 'Yes — quantifies subtle F1–F2 stiffening before cirrhosis appears',
        col2: 'Limited — mainly detects late nodular or shrunken cirrhotic liver',
        col3: 'Indirect — normal LFTs do NOT rule out significant fibrosis',
      },
      {
        label: 'Invasiveness & Comfort',
        col1: 'Non-invasive probe touch on right ribs (~10 minutes)',
        col2: 'Non-invasive gel scan (~15 minutes)',
        col3: 'Single venous blood draw (home pickup available)',
      },
      {
        label: 'Recommended Fasting',
        col1: 'Strict 3–4 hours fasting (prevents false high kPa)',
        col2: '6–8 hours fasting recommended for gallbladder assessment',
        col3: '8–12 hours if paired with lipid/glucose metabolic panels',
      },
      {
        label: 'Ideal Monitoring Cadence',
        col1: 'Every 6–12 months for MASLD/NAFLD, alcohol or hepatitis follow-up',
        col2: 'Every 6 months for focal lesion surveillance in cirrhosis',
        col3: 'Every 3–6 months during metabolic or antiviral therapy',
      },
    ],
    prepProtocolCards: [
      {
        title: 'Fast for 3–4 Hours',
        detail: 'Eating increases hepatic blood flow and artificially elevates stiffness (kPa) readings; plain water is allowed.',
      },
      {
        title: 'Wear Loose Clothing',
        detail: 'Wear a shirt or top that easily exposes the right lower rib cage while lying comfortably flat with your right arm raised.',
      },
      {
        title: 'Share Body Habitus Notes',
        detail: 'Tell the desk at booking if you have ascites or a higher BMI so the appropriate probe size (M or XL) is scheduled.',
      },
      {
        title: 'Carry Recent LFT & USG',
        detail: 'Bring ALT, AST, platelets, HbA1c, and prior ultrasound reports so stiffness scores correlate cleanly with FIB-4 risk.',
      },
    ],
    reportTatSummary: 'Same-day quantitative PDF (2–4 hrs) with kPa, IQR/Med validity & CAP score.',
    collectionMode: 'center',
    guideSlug: 'fibroscan-vs-liver-ultrasound-vs-lft-fatty-liver-guide',
    guideTitle: 'FibroScan vs Liver Ultrasound vs LFT: Fatty Liver Guide',
    guideCtaSummary: 'Understand why normal LFT enzymes can miss silent fibrosis and when doctors pair FibroScan (kPa/CAP) with ultrasound.',
    featuredSlugs: ['fibroscan', 'liver-elastography', 'fatty-liver-scan', 'liver-stiffness-test', 'cirrhosis-screening', 'liver-fibrosis-assessment'],
    faqs: [
      {
        question: 'Can FibroScan replace a liver biopsy?',
        answer: 'For routine fatty liver (MASLD/NAFLD) grading and tracking fibrosis progression over time, FibroScan reliably separates mild from advanced scarring without needles, pain, or recovery time. Biopsy is still reserved for ambiguous autoimmune, overlap, or unexplained cholestatic liver diseases.',
      },
      {
        question: 'What do kPa and CAP numbers mean on a FibroScan report?',
        answer: 'kPa (kilopascals) measures stiffness reflecting fibrosis — typically below ~7 kPa suggests minimal scarring (F0–F1), while higher values indicate advancing fibrosis requiring hepatologist correlation. CAP (dB/m) measures liver fat (steatosis), typically graded S0 to S3 above ~240–290 dB/m.',
      },
      {
        question: 'Why must I fast for 3–4 hours before a liver stiffness test?',
        answer: 'Digesting a meal transiently increases blood flow through the portal vein into the liver, which can artificially raise stiffness readings by 1–3 kPa and overstate fibrosis stage. Plain water is fine during the fast.',
      },
      {
        question: 'Can acute hepatitis or heavy alcohol skew FibroScan results?',
        answer: 'Yes. Active inflammation (very high ALT/AST), acute congestion, biliary obstruction, or non-fasting state can elevate kPa independently of true scarring. Doctors always interpret kPa alongside recent LFTs, clinical context, and IQR/Median validity below 30%.',
      },
      {
        question: 'What is the difference between FibroScan and shear-wave liver elastography?',
        answer: 'FibroScan uses dedicated vibration-controlled transient elastography (VCTE) with CAP fat quantification on a non-imaging probe. Ultrasound shear-wave elastography (SWE/ARFI) overlays stiffness maps directly onto live B-mode liver images, which helps avoid cysts or focal masses.',
      },
      {
        question: 'How quickly will I receive my fatty liver or cirrhosis screening report?',
        answer: 'Quantitative FibroScan and liver elastography reports — including valid measurement count, median kPa, IQR/Med percentage, and CAP score — are delivered digitally on the same day, usually within 2–4 hours.',
      },
    ],
  },
  'genomic-sequencing': {
    slug: 'genomic-sequencing',
    eyebrow: 'Precision Molecular Genomics & NGS · 14 Tests',
    h1: 'Genomic Sequencing & Advanced NGS Testing',
    metaTitle: 'Genomic Sequencing: WGS, Gene Panels & RNA-Seq | Henotic',
    metaDescription:
      'Clinical Whole Genome Sequencing (WGS), targeted gene panels, RNA-seq, chromosomal microarray, CNV & tumor NGS with ACMG-classified reports.',
    quickAnswer:
      'Our Genomic Sequencing specialty delivers clinical-grade Next-Generation Sequencing beyond standard exome testing — including 30× Whole Genome Sequencing (WGS), disease-focused Targeted Gene Panels, RNA/Transcriptome Sequencing, Long-Read Genomics, Chromosomal Microarray (CMA), CNV analysis, cell-free DNA assays, and somatic/germline oncology sequencing.',
    heroGradientClass: 'from-indigo-950 via-[#1f1646] to-[#1e1b4b]',
    accentBadgeClass: 'bg-indigo-400/20 text-indigo-100 border-indigo-300/30',
    clinicalReviewer: {
      name: 'Dr. Siddharth Sonkamble',
      credentials: 'MD',
      role: 'Clinical Governance Lead',
    },
    accreditationBadges: [
      'NABL ISO 15189 Partner Labs',
      'ACMG/AMP Variant Grading',
      'Pre & Post-Test Counseling',
      'Doorstep EDTA Pickup',
    ],
    modalityComparisonTitle: 'Comparing WGS, Targeted Gene Panels & Chromosomal Microarray',
    modalityComparisonHeaders: ['Clinical Parameter', 'Whole Genome Sequencing (WGS)', 'Targeted Gene Panel', 'Chromosomal Microarray (CMA)'],
    modalityComparisonRows: [
      {
        label: 'Genomic Coverage',
        col1: '~99% of nuclear coding + non-coding DNA (~3 billion bp) + mtDNA',
        col2: 'Focused 10–500 clinically relevant genes at very high depth',
        col3: 'Genome-wide submicroscopic deletions/duplications (CNVs) & AOH',
      },
      {
        label: 'Best Clinical Use Case',
        col1: 'Negative prior WES/CMA, complex rare disease, structural variants',
        col2: 'Clear phenotype (cardiomyopathy, epilepsy, BRCA/hereditary cancer)',
        col3: 'Developmental delay, autism spectrum, dysmorphism, prenatal anomalies',
      },
      {
        label: 'Detects Deep Intronic / SV?',
        col1: 'Yes — captures regulatory, intronic & structural breakpoints',
        col2: 'Only within targeted introns/exons included in panel design',
        col3: 'Large CNVs only (does NOT detect single-letter point mutations)',
      },
      {
        label: 'Specimen Requirement',
        col1: '4 mL EDTA blood (no fasting) or qualified DNA extract',
        col2: '4 mL EDTA blood or FFPE tumor block (panel-dependent)',
        col3: '4 mL EDTA blood, amniotic fluid, or CVS sample',
      },
      {
        label: 'Typical Turnaround',
        col1: '3–5 weeks (ACMG/AMP bioinformatics report)',
        col2: '2–3 weeks depending on panel size & confirmation needs',
        col3: '10–14 working days',
      },
    ],
    prepProtocolCards: [
      {
        title: 'No Fasting Required',
        detail: 'Standard EDTA blood draws for germline DNA sequencing can be completed anytime at home or in-center.',
      },
      {
        title: 'Clinical Phenotype Summary',
        detail: 'Include physician notes, HPO symptoms, pedigree, and prior negative genetic tests so analysts prioritize accurately.',
      },
      {
        title: 'Signed Informed Consent',
        detail: 'Written genomic consent is mandatory to document primary findings, optional secondary findings, and data privacy.',
      },
      {
        title: 'Tissue / Tumor QC Notes',
        detail: 'For somatic tumor or RNA sequencing, ensure recent FFPE blocks or PAXgene tubes are coordinated via our molecular desk.',
      },
    ],
    reportTatSummary: '10–14 days for CMA/CNV; 2–3 weeks for Gene Panels; 3–5 weeks for WGS/RNA-Seq.',
    collectionMode: 'both',
    guideSlug: 'wgs-vs-wes-vs-targeted-gene-panel-vs-microarray-guide',
    guideTitle: 'WGS vs WES vs Targeted Gene Panel vs Microarray Guide',
    guideCtaSummary: 'Compare diagnostic yield, non-coding coverage, CNV detection, cost efficiency, and turnaround across major genomic assays.',
    featuredSlugs: ['whole-genome-sequencing', 'targeted-gene-panel', 'chromosomal-microarray', 'rna-sequencing', 'somatic-tumor-sequencing', 'germline-sequencing'],
    faqs: [
      {
        question: 'When is Whole Genome Sequencing (WGS) preferred over Whole Exome Sequencing (WES)?',
        answer: 'WGS evaluates both coding exons and non-coding regulatory/intronic regions plus balanced structural variants and mitochondrial DNA without capture bias. Clinicians typically order WGS after an inconclusive WES/CMA, or as a first-tier test in critically ill neonates with suspected rare genetic disorders.',
      },
      {
        question: 'Should I choose a Targeted Gene Panel instead of broader sequencing?',
        answer: 'Yes, when the clinical presentation points clearly to a known gene group — such as hereditary breast/ovarian cancer, inherited arrhythmias, or familial hypercholesterolemia. Targeted panels offer deeper read coverage, faster turnaround, lower cost, and far fewer variants of uncertain significance (VUS).',
      },
      {
        question: 'What is the difference between Chromosomal Microarray (CMA) and NGS point-mutation tests?',
        answer: 'CMA scans the genome for missing or extra chunks of DNA called copy number variants (CNVs) and loss of heterozygosity. It does not detect single-base spelling mistakes (SNVs), so clinicians often combine CMA with exome or targeted NGS in neurodevelopmental evaluations.',
      },
      {
        question: 'When is RNA or Transcriptome Sequencing clinically useful?',
        answer: 'RNA-seq measures active gene expression, gene fusions, and abnormal splicing. It helps reclassify ambiguous intronic or splice-site DNA variants found on WES/WGS and uncovers actionable fusion drivers in solid tumors and hematologic malignancies.',
      },
      {
        question: 'How do somatic tumor sequencing and germline sequencing differ?',
        answer: 'Somatic sequencing tests tumor tissue (or ctDNA) to identify acquired mutations driving cancer growth and guiding targeted therapy. Germline sequencing tests normal blood DNA to uncover inherited cancer or rare-disease predisposition that can affect family members.',
      },
      {
        question: 'Is genetic counseling available before and after genomic sequencing?',
        answer: 'Yes. Every genomic sequencing booking can be paired with pre-test counseling to confirm assay selection and post-test counseling to explain Pathogenic, Likely Pathogenic, or VUS classifications and family screening implications.',
      },
    ],
  },
  'microbiome-testing': {
    slug: 'microbiome-testing',
    eyebrow: 'Gut Microbiome & Metagenomics · 8 Tests',
    h1: 'Gut Microbiome & Stool DNA Sequencing',
    metaTitle: 'Gut Microbiome Test: 16S rRNA & Metagenomics | Henotic',
    metaDescription:
      'At-home stabilized stool microbiome testing with 16S rRNA & shotgun metagenomic DNA sequencing, dysbiosis scoring, and dietary/probiotic insights.',
    quickAnswer:
      'Henotic Diagnostics provides ambient-stabilized home stool microbiome testing using Next-Generation Sequencing — offering both cost-effective 16S rRNA amplicon profiling (genus-level bacterial diversity) and deep Shotgun Metagenomic Sequencing (species/strain resolution, fungi, archaea, SCFA production pathways & antibiotic resistance genes).',
    heroGradientClass: 'from-emerald-950 via-[#0f2d2a] to-[#1e1b4b]',
    accentBadgeClass: 'bg-emerald-400/20 text-emerald-100 border-emerald-300/30',
    clinicalReviewer: {
      name: 'Dr. Siddharth Sonkamble',
      credentials: 'MD',
      role: 'Clinical Governance Lead',
    },
    accreditationBadges: [
      'Home Stabilized Stool Kit',
      'Ambient Transit Buffer',
      'NGS Taxonomic Profiling',
      'Digital Diversity Report',
    ],
    modalityComparisonTitle: '16S rRNA Amplicon vs Shotgun Metagenomic Sequencing vs Routine Stool Test',
    modalityComparisonHeaders: ['Clinical Dimension', '16S rRNA Sequencing', 'Shotgun Metagenomics', 'Routine Stool R/M & Culture'],
    modalityComparisonRows: [
      {
        label: 'Organisms Detected',
        col1: 'Bacteria & archaea (family/genus level)',
        col2: 'Bacteria, fungi, parasites, viruses & archaea (species/strain)',
        col3: 'Microscopic ova/cysts, pus cells, occult blood & limited pathogens',
      },
      {
        label: 'Functional Pathway Analysis',
        col1: 'Inferred metabolic profile only',
        col2: 'Direct sequencing of SCFA, butyrate & resistance genes',
        col3: 'None',
      },
      {
        label: 'Best Use Case',
        col1: 'Baseline gut diversity & wellness/dysbiosis tracking',
        col2: 'Complex IBS, post-antibiotic recovery & deep clinical research',
        col3: 'Acute infectious diarrhea, blood in stool, or parasitic infection',
      },
      {
        label: 'Collection & Stability',
        col1: 'Doorstep DNA-stabilizing tube (no freezer needed)',
        col2: 'Doorstep DNA-stabilizing tube (no freezer needed)',
        col3: 'Fresh sterile container within 2 hours of collection',
      },
      {
        label: 'Typical Turnaround',
        col1: '10–14 working days',
        col2: '2–3 weeks',
        col3: 'Same-day (4–6 hours)',
      },
    ],
    prepProtocolCards: [
      {
        title: 'Wait After Antibiotics',
        detail: 'Unless your doctor orders an urgent baseline, wait 2–4 weeks after completing oral antibiotics for representative gut flora.',
      },
      {
        title: 'Pause Optional Probiotics',
        detail: 'Pause non-prescription probiotic supplements 3–5 days prior if you want to measure your unassisted baseline microbiome.',
      },
      {
        title: 'Use the Stabilizing Tube',
        detail: 'Collect a pea-sized sample avoiding toilet water or urine, seal firmly, and shake gently so DNA preservation buffer mixes thoroughly.',
      },
      {
        title: 'Not an Acute Infection Screen',
        detail: 'For fever, bloody diarrhea, or suspected acute infection, pair with rapid stool routine, culture, or PCR panels instead.',
      },
    ],
    reportTatSummary: '10–14 working days for 16S rRNA; 2–3 weeks for Shotgun Metagenomics.',
    collectionMode: 'home',
    guideSlug: '16s-rrna-vs-shotgun-metagenomic-gut-microbiome-guide',
    guideTitle: '16S rRNA vs Shotgun Metagenomic Gut Microbiome Guide',
    guideCtaSummary: 'Compare taxonomic resolution, SCFA functional pathways, cost, turnaround, and when to order routine stool testing instead.',
    featuredSlugs: ['gut-microbiome-test', '16s-rrna-sequencing', 'metagenomic-sequencing', 'gut-dysbiosis-test', 'stool-microbiome-analysis', 'gut-health-test'],
    faqs: [
      {
        question: 'Is a gut microbiome test a substitute for stool culture or colonoscopy?',
        answer: 'No. Gut microbiome DNA sequencing maps ecosystem diversity, beneficial taxa, and dysbiosis trends for chronic digestive and metabolic wellness. It does not replace acute pathogen culture, fecal calprotectin, occult blood testing, or colonoscopy for red-flag symptoms like bleeding or unexplained weight loss.',
      },
      {
        question: 'Should I choose 16S rRNA sequencing or Shotgun Metagenomics?',
        answer: 'Choose 16S rRNA for an affordable baseline view of bacterial diversity, Firmicutes/Bacteroidetes balance, and longitudinal tracking. Choose Shotgun Metagenomics when you need species/strain resolution, fungal/viral profiling, or direct measurement of butyrate, neurotransmitter, and antibiotic-resistance gene pathways.',
      },
      {
        question: 'Do I need to keep the stool sample refrigerated before pickup?',
        answer: 'No. Our microbiome collection kits use a liquid nucleic-acid stabilizing buffer that locks microbial DNA profiles at room temperature for several days, preventing bacterial overgrowth during doorstep pickup and lab transit.',
      },
      {
        question: 'Should I stop prescription medicines before microbiome testing?',
        answer: 'Never pause prescribed medications (such as PPIs, metformin, or IBD therapies) without consulting your doctor. Only pause optional over-the-counter probiotics for 3–5 days if you wish to inspect your unassisted flora baseline.',
      },
      {
        question: 'How soon after antibiotics can I take a gut dysbiosis test?',
        answer: 'Allow 2–4 weeks after completing a course of antibiotics unless your clinician specifically wants to measure post-antibiotic depletion or recovery dynamics.',
      },
      {
        question: 'How do I interpret Firmicutes-to-Bacteroidetes ratio and diversity scores?',
        answer: 'Healthy microbiomes generally exhibit high alpha diversity and robust short-chain fatty acid (butyrate) producers. Individual ratios vary widely with Indian regional diets, fiber intake, and age, so results should always be reviewed holistically with a physician or clinical nutritionist.',
      },
    ],
  },
  'urology-tests': {
    slug: 'urology-tests',
    eyebrow: 'Urodynamics & Bladder Function · 10 Tests',
    h1: 'Urology Diagnostics & Urodynamic Studies',
    metaTitle: 'Uroflowmetry & Urodynamic Study Testing | Henotic',
    metaDescription:
      'Private specialist-supervised uroflowmetry, complete urodynamic study, cystometry, pressure-flow, video urodynamics, PVR ultrasound & pelvic floor EMG.',
    quickAnswer:
      'Henotic Diagnostics coordinates private, clinician-supervised bladder and urinary tract function studies — including non-invasive Uroflowmetry, Post-Void Residual (PVR) Ultrasound, Filling Cystometry, Pressure-Flow Studies, Complete & Video Urodynamics, Urethral Pressure Profiling, Leak Point Pressure Testing, and Pelvic Floor EMG.',
    heroGradientClass: 'from-sky-950 via-[#0c2847] to-[#1e1b4b]',
    accentBadgeClass: 'bg-sky-400/20 text-sky-100 border-sky-300/30',
    clinicalReviewer: {
      name: 'Dr. Pratibha Patil',
      credentials: 'MD Radiodiagnosis',
      role: 'Senior Consultant Radiologist',
    },
    accreditationBadges: [
      'Private Dignity-First Suites',
      'Sterile Single-Use Catheters',
      'Digital Flow & Pressure Curves',
      'Same-Day Urologist PDF',
    ],
    modalityComparisonTitle: 'Choosing the Right Bladder Function & Urodynamic Test',
    modalityComparisonHeaders: ['Clinical Parameter', 'Uroflowmetry + PVR', 'Complete Urodynamic Study', 'Video Urodynamics'],
    modalityComparisonRows: [
      {
        label: 'Invasiveness',
        col1: 'Completely non-invasive (urinate into sensor + belly ultrasound)',
        col2: 'Minimally invasive (fine sterile bladder & rectal pressure catheters)',
        col3: 'Minimally invasive + low-dose fluoroscopic X-ray contrast imaging',
      },
      {
        label: 'Primary Clinical Use',
        col1: 'First-line screen for slow stream, BPH/prostate & incomplete emptying',
        col2: 'Overactive bladder, incontinence, neurogenic bladder & obstruction index',
        col3: 'Complex reflux, surgical planning & failed prior incontinence procedures',
      },
      {
        label: 'Measures Detrusor Pressure?',
        col1: 'No — measures urine flow rate (Qmax) & residual volume only',
        col2: 'Yes — distinguishes weak bladder muscle vs outlet obstruction',
        col3: 'Yes — synchronizes real-time bladder neck anatomy with pressure traces',
      },
      {
        label: 'Appointment Duration',
        col1: '15–20 minutes (arrive with comfortably full bladder)',
        col2: '45–60 minutes',
        col3: '60–75 minutes (confirm no contrast allergy or pregnancy)',
      },
      {
        label: 'Typical Report Turnaround',
        col1: 'Same-day curve & PVR PDF (2–4 hrs)',
        col2: 'Same-day specialist trace & summary PDF',
        col3: 'Same-day to 24 hrs with imaging plates',
      },
    ],
    prepProtocolCards: [
      {
        title: 'Arrive Comfortably Full',
        detail: 'Drink 500–700 mL of plain water 45–60 minutes before uroflowmetry so you can void naturally without over-distension pain.',
      },
      {
        title: 'Rule Out Active UTI First',
        detail: 'Bring a recent urine routine/culture if available; catheter-based urodynamics are deferred if active urinary infection is present.',
      },
      {
        title: '3-Day Voiding Diary Helps',
        detail: 'Jotting fluid intake, void volumes, and urgency/leak episodes for 2–3 days before the visit sharpens clinical interpretation.',
      },
      {
        title: 'Empty Bowels Gently',
        detail: 'For cystometry and pressure-flow studies, emptying your rectum earlier that day improves abdominal pressure catheter comfort.',
      },
    ],
    reportTatSummary: 'Same-day digital curve & specialist interpretation PDF (2–4 hrs for uroflowmetry).',
    collectionMode: 'center',
    guideSlug: 'uroflowmetry-vs-urodynamic-study-vs-video-urodynamics-guide',
    guideTitle: 'Uroflowmetry vs Urodynamic Study vs Video Urodynamics',
    guideCtaSummary: 'Learn when a simple non-invasive flow test suffices and when urologists need pressure-flow or fluoroscopic video urodynamics.',
    featuredSlugs: ['uroflowmetry', 'urodynamic-study', 'complete-urodynamic-study', 'video-urodynamic-study', 'cystometry', 'post-void-residual-urine'],
    faqs: [
      {
        question: 'Is uroflowmetry painful or invasive?',
        answer: 'Not at all. Uroflowmetry is completely non-invasive: you simply urinate privately into a calibrated sensor commode when your bladder feels comfortably full, followed by a quick painless belly ultrasound to measure any leftover post-void residual (PVR) urine.',
      },
      {
        question: 'Can I undergo a urodynamic study if I have a burning sensation or UTI?',
        answer: 'Catheter-based urodynamic studies are generally postponed until an active urinary tract infection is treated, because inserting a fine catheter during acute infection can worsen discomfort and trigger false bladder spasms. A quick urine routine/culture check is recommended beforehand.',
      },
      {
        question: 'Why does a pressure-flow study use both bladder and rectal/vaginal sensors?',
        answer: 'Abdominal straining (coughing or pushing) raises pressure inside the bladder from the outside. Subtracting rectal/vaginal abdominal pressure (Pabd) from total bladder pressure (Pves) isolates true bladder muscle squeeze (Pdet), distinguishing weak muscle from prostate or urethral blockage.',
      },
      {
        question: 'How long does a complete urodynamic study take?',
        answer: 'Plan approximately 45–60 minutes, including uroflowmetry, catheter placement with soothing sterile lubricant, slow filling cystometry, leak/cough checks, voiding pressure-flow phase, and post-procedure hydration advice.',
      },
      {
        question: 'When do urologists specifically request Video Urodynamics?',
        answer: 'Video Urodynamics pairs pressure tracing with real-time low-dose fluoroscopic contrast imaging. It is reserved for complex cases such as vesicoureteral reflux, neurogenic bladder, urethral diverticula, or planning revision incontinence surgery.',
      },
      {
        question: 'Will I feel discomfort after catheter-based urodynamics?',
        answer: 'Mild temporary stinging on the first 1–2 voids is common and eases rapidly with extra water intake over the next 24 hours. Seek medical care promptly if you notice fever, persistent blood in urine, or inability to pass urine.',
      },
    ],
  },
};
