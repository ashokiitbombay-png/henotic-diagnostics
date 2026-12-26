/**
 * Unified services taxonomy � generic (non-silo) categories.
 *
 * PURE DATA MODULE: no imports. Consumed by next.config.ts (redirect generation),
 * src/lib/pseo/urls.ts and the unified /services/[category]/[service]/[location] engine.
 * Generated from SERVICE_CATEGORIES + CANONICAL_PRIMARY_SERVICES during the henotic-pseo migration.
 */

export interface GenericCategoryDef {
  /** URL slug: /services/{slug} */
  slug: string;
  /** Retired /services/category/{legacyCategoryId} id */
  legacyCategoryId: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  /** Canonical generic L3 service slugs owned by this category */
  services: string[];
}

export const GENERIC_CATEGORIES: GenericCategoryDef[] = [
  {
    "slug": "pet-ct-scans",
    "legacyCategoryId": "pet-ct",
    "title": "PET CT & Nuclear Medicine",
    "shortTitle": "PET-CT Scans",
    "description": "PET CT scanning and nuclear medicine services for oncology, cardiology, and neurology. Includes whole-body PET CT, FDG PET CT, bone scintigraphy, thyroid scan, renal scan (DTPA/EC/MAG3), SPECT imaging, myocardial perfusion scan, and GFR estimation.",
    "icon": "Atom",
    "services": [
      "pet-ct",
      "whole-body-pet-ct",
      "fdg-pet-ct",
      "oncology-pet-ct",
      "cardiac-pet-ct",
      "neurology-pet-ct",
      "cancer-pet-scan",
      "pet-cancer-screening",
      "spect-scan",
      "nuclear-medicine",
      "dtpa-scan",
      "ec-scan",
      "renal-scan",
      "renal-function-scan",
      "mag3-scan",
      "bone-scan",
      "thyroid-scan",
      "thyroid-uptake-scan",
      "parathyroid-scan",
      "gfr-test",
      "myocardial-perfusion-scan",
      "lung-perfusion-scan",
      "gastric-emptying-study",
      "hepatobiliary-scan",
      "fapi-pet-ct",
      "dota-pet-ct",
      "dopa-pet-ct",
      "psma-pet-scan"
    ]
  },
  {
    "slug": "cardiology",
    "legacyCategoryId": "cardiology",
    "title": "Cardiology Diagnostics",
    "shortTitle": "Cardiology",
    "description": "Complete cardiac diagnostics including ECG, 2D echocardiography, stress echo, TMT (treadmill test), Holter monitoring (24/48/72-hour), ambulatory BP monitoring, cardiac risk assessment, coronary angiography, and interventional cardiology procedures.",
    "icon": "HeartPulse",
    "services": [
      "ecg",
      "2d-echo",
      "color-echo",
      "stress-echo",
      "dobutamine-stress-echo",
      "tmt-test",
      "stress-test",
      "holter-monitoring",
      "24-hour-holter",
      "48-hour-holter",
      "72-hour-holter",
      "ambulatory-ecg",
      "ambulatory-bp-monitoring",
      "bp-monitoring",
      "24-hour-bp-monitoring",
      "heart-screening",
      "cardiac-screening",
      "cardiac-risk-assessment",
      "cardiac-evaluation",
      "angiography",
      "coronary-angiography",
      "angioplasty",
      "tavr",
      "cardiac-catheterization"
    ]
  },
  {
    "slug": "liver-tests",
    "legacyCategoryId": "liver",
    "title": "Liver & Fibroscan",
    "shortTitle": "Liver Tests",
    "description": "Advanced liver diagnostics including FibroScan (transient elastography), liver stiffness measurement, fatty liver assessment, liver fibrosis staging, cirrhosis screening, and comprehensive chronic liver disease evaluation for NAFLD/NASH patients.",
    "icon": "Stethoscope",
    "services": [
      "fibroscan",
      "liver-elastography",
      "fatty-liver-assessment",
      "fatty-liver-screening",
      "fatty-liver-scan",
      "liver-health-assessment",
      "liver-screening",
      "liver-fibrosis-assessment",
      "liver-stiffness-test",
      "cirrhosis-screening",
      "chronic-liver-disease-screening"
    ]
  },
  {
    "slug": "genetic-testing",
    "legacyCategoryId": "genetics",
    "title": "Genetic Testing",
    "shortTitle": "Genetic Testing",
    "description": "Comprehensive genetic testing services including karyotyping, chromosomal analysis, carrier screening, DNA analysis, paternity testing, molecular diagnostics, cytogenetics, Whole Exome Sequencing (WES), and reproductive genetics for fertility and prenatal care.",
    "icon": "Dna",
    "services": [
      "prenatal-test",
      "prenatal-genetic-testing",
      "karyotype-test",
      "chromosomal-analysis",
      "genetic-test",
      "genetic-screening",
      "genetic-counselling",
      "carrier-screening",
      "dna-test",
      "dna-analysis",
      "paternity-test",
      "relationship-dna-test",
      "molecular-diagnostics",
      "cytogenetics",
      "fertility-genetic-test",
      "reproductive-genetics",
      "fetal-genetic-testing"
    ]
  },
  {
    "slug": "genomic-sequencing",
    "legacyCategoryId": "genomic-sequencing",
    "title": "Genomic Sequencing",
    "shortTitle": "Genomic Sequencing",
    "description": "Advanced genomic sequencing services including whole exome sequencing (WES), whole genome sequencing (WGS), clinical exome, targeted gene panels, next-generation sequencing (NGS), RNA sequencing, ctDNA liquid biopsy NGS, cancer biomarker profiling, MRD monitoring, and somatic/germline tumor sequencing for precision medicine.",
    "icon": "Dna",
    "services": [
      "whole-genome-sequencing",
      "targeted-gene-panel",
      "next-generation-sequencing",
      "rna-sequencing",
      "transcriptome-sequencing",
      "exome-plus-sequencing",
      "mitochondrial-genome-sequencing",
      "long-read-genome-sequencing",
      "copy-number-variation-analysis",
      "chromosomal-microarray",
      "whole-transcriptome-sequencing",
      "cell-free-dna-sequencing",
      "somatic-tumor-sequencing",
      "germline-sequencing"
    ]
  },
  {
    "slug": "microbiome-testing",
    "legacyCategoryId": "microbiome",
    "title": "Microbiome Testing",
    "shortTitle": "Microbiome Testing",
    "description": "Comprehensive gut microbiome testing and analysis services including stool microbiome sequencing, 16S rRNA analysis, metagenomic profiling, gut dysbiosis evaluation, gut flora mapping, and microbiome DNA sequencing for digestive health assessment.",
    "icon": "Bug",
    "services": [
      "gut-microbiome-test",
      "gut-health-test",
      "stool-microbiome-analysis",
      "16s-rrna-sequencing",
      "metagenomic-sequencing",
      "gut-dysbiosis-test",
      "gut-flora-analysis",
      "microbiome-dna-sequencing"
    ]
  },
  {
    "slug": "urology-tests",
    "legacyCategoryId": "urology",
    "title": "Urology Diagnostics",
    "shortTitle": "Urology Tests",
    "description": "Specialized urodynamic studies and urology diagnostics including uroflowmetry, cystometry, pressure-flow study, video urodynamics, post-void residual measurement, urethral pressure profiling, leak point pressure testing, and pelvic floor EMG for bladder and urinary tract evaluation.",
    "icon": "Droplets",
    "services": [
      "uroflowmetry",
      "urodynamic-study",
      "complete-urodynamic-study",
      "video-urodynamic-study",
      "cystometry",
      "pressure-flow-study",
      "post-void-residual-urine",
      "urethral-pressure-profile",
      "leak-point-pressure-test",
      "pelvic-floor-electromyography"
    ]
  }
];

/** Flat L3 services that keep an L3 page but never get L4 locality pages (inpatient procedures). */
export const NO_LOCATION_SERVICES = new Set<string>(['angioplasty', 'tavr', 'cardiac-catheterization']);

/** Variant flat slugs consolidated (301) into their canonical primary service. */
export const VARIANT_SERVICE_TO_PRIMARY: Record<string, string> = {
  "brain-ct-scan": "ct-brain",
  "ct-coronary-angiography": "coronary-ct-angiography",
  "fapi-pet-scan": "fapi-pet-ct",
  "dota-pet-scan": "dota-pet-ct",
  "dopa-scan": "dopa-pet-ct",
  "bone-scintigraphy": "bone-scan",
  "thyroid-scintigraphy": "thyroid-scan",
  "ec-renal-scan": "ec-scan",
  "fibroscan-test": "fibroscan",
  "liver-fibroscan": "fibroscan",
  "hepatic-elastography": "liver-elastography",
  "genetic-counselling-service": "genetic-counselling",
  "chromosomal-testing": "chromosomal-analysis",
  "chromosome-analysis": "chromosomal-analysis",
  "carrier-testing": "carrier-screening",
  "fertility-genetic-screening": "fertility-genetic-test",
  "prenatal-whole-exome-sequencing": "whole-exome-sequencing",
  "whole-exome-sequencing-mitochondrial-dna": "whole-exome-sequencing"
};

/** Synonym / typo flat slugs consolidated (301) into their canonical service. */
export const SYNONYM_SERVICE_TO_PRIMARY: Record<string, string> = {
  "ecg-test": "ecg",
  "electrocardiogram": "ecg",
  "2d-echo-test": "2d-echo",
  "echo-test": "2d-echo",
  "echocardiography": "2d-echo",
  "whole-body-pet-scan": "whole-body-pet-ct",
  "pet-scan": "pet-ct",
  "nippt": "nipt-test",
  "nip-t-test": "nipt-test",
  "npt-test-pregnancy": "nipt-test"
};

/** Flat WES slugs owned by the Genetic Testing silo pillars. */
export const WES_FLAT_TO_SILO: Record<string, string> = {
  'whole-exome-sequencing': 'whole-exome-sequencing',
  'trio-whole-exome-sequencing': 'trio-whole-exome-sequencing',
  'clinical-exome-sequencing': 'clinical-exome-sequencing',
  'prenatal-whole-exome-sequencing': 'prenatal-whole-exome-sequencing',
  'whole-exome-sequencing-mitochondrial-dna': 'whole-exome-sequencing-mitochondrial-dna',
};

/** The 15 dedicated physical silo categories (URL slugs unchanged from production). */
export const SILO_CATEGORY_SLUGS = [
  'genetic-testing',
  'allergy-testing',
  'prenatal-testing',
  'bone-health',
  'liquid-biopsy',
  'health-checkups',
  'ultrasound-sonography',
  'pregnancy-fetal-medicine',
  'doppler-studies',
  'diagnostic-services',
  'pathology-lab-tests',
  'breast-imaging',
  'womens-fertility',
  'mri-services',
  'ct-scans',
] as const;

export type SiloCategorySlug = (typeof SILO_CATEGORY_SLUGS)[number];

/** Retired /services/category/{id} -> unified /services/{slug}. */
export const LEGACY_CATEGORY_ID_TO_SLUG: Record<string, string> = {
  'diagnostic-services': 'diagnostic-services',
  'health-checkups': 'health-checkups',
  pathology: 'pathology-lab-tests',
  'allergy-testing': 'allergy-testing',
  ultrasound: 'ultrasound-sonography',
  pregnancy: 'pregnancy-fetal-medicine',
  doppler: 'doppler-studies',
  'breast-imaging': 'breast-imaging',
  'womens-fertility': 'womens-fertility',
  mri: 'mri-services',
  'bone-health': 'bone-health',
  'prenatal-testing': 'prenatal-testing',
  'liquid-biopsy': 'liquid-biopsy',
  genetics: 'genetic-testing',
  'ct-scan': 'ct-scans',
  'pet-ct': 'pet-ct-scans',
  cardiology: 'cardiology',
  liver: 'liver-tests',
  'genomic-sequencing': 'genomic-sequencing',
  microbiome: 'microbiome-testing',
  urology: 'urology-tests',
};

/** Legacy L2 region keys -> unified macro-hub location slugs. */
export const LEGACY_REGION_TO_MACRO: Record<string, string> = {
  'south-mumbai': 'south-mumbai',
  'central-suburbs': 'central-suburbs-mumbai',
  'western-suburbs': 'western-suburbs-mumbai',
  'eastern-suburbs': 'eastern-suburbs-mumbai',
  'navi-mumbai': 'navi-mumbai',
  thane: 'thane',
  pune: 'pune',
  raigad: 'raigad',
  'mumbai-suburban': 'thane',
};

/** Unified macro-hub slugs -> primary legacy region key. */
export const MACRO_TO_LEGACY_REGION: Record<string, string> = {
  'south-mumbai': 'south-mumbai',
  'central-suburbs-mumbai': 'central-suburbs',
  'western-suburbs-mumbai': 'western-suburbs',
  'eastern-suburbs-mumbai': 'eastern-suburbs',
  'navi-mumbai': 'navi-mumbai',
  thane: 'thane',
  pune: 'pune',
  raigad: 'raigad',
};

/** Legacy [region]/[location] pairs whose location slug changed. */
export const LEGACY_LOCATION_REWRITES: Array<[string, string, string]> = [
  ['mumbai-suburban', 'mira-bhayandar', 'mira-road'],
  ['western-suburbs', 'mira-bhayandar', 'mira-road'],
  ['mumbai-suburban', 'bhiwandi-town', 'bhiwandi'],
  ['mumbai-suburban', 'thane-city', 'thane-west'],
  ['mumbai-suburban', 'navi-mumbai-east', 'vashi'],
];

export const GENERIC_SERVICE_TO_CATEGORY: Record<string, string> = Object.fromEntries(
  GENERIC_CATEGORIES.flatMap((c) => c.services.map((s) => [s, c.slug] as const)),
);
