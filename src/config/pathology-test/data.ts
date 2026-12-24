import type {
  CrossEcosystemHub,
  HomeCollectionStep,
  LabWalkthroughStage,
  PathologyCategory,
  PathologyDoctor,
  PathologyFeaturedPackage,
  PathologyReference,
  PathologyServiceItem,
  PathologyTestimonial,
  PreAnalyticalPrepRule,
  SixSigmaQaPillar,
  SmartReportPreview,
  SpecimenTubeGuide,
  SymptomTriageProfile,
  TubeColor,
} from './types';

export const PATHOLOGY_PHONE_DISPLAY = '088793 27184';
export const PATHOLOGY_PHONE_HREF = 'tel:+918879327184';
export const PATHOLOGY_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const PATHOLOGY_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const PATHOLOGY_GBP_PROFILE_URL = 'https://share.google/3vG7yE2b6Q2r9pX5a';

export const PATHOLOGY_BOOKING_TIME_SLOT_GROUPS = [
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
];

/**
 * Resolves any local `/images/pathology/*.jpg` or CDN image URL to a fully-qualified
 * HTTPS URL for OpenGraph, Twitter Cards, Schema.org JSON-LD, and XML image sitemaps.
 */
export function toAbsolutePathologyImageUrl(url: string): string {
  if (!url) return `${PATHOLOGY_LIVE_SITE_ORIGIN}/images/pathology/hero-automated-biochemistry.jpg`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${PATHOLOGY_LIVE_SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

// 6 bespoke generated 16:9 clinical images stored in /public/images/pathology/
export const PATHOLOGY_IMAGES = {
  heroBiochemistry: "/images/pathology/hero-automated-biochemistry.jpg",
  homePhlebotomy: "/images/pathology/home-phlebotomy-collection.jpg",
  hematologyMicroscopy: "/images/pathology/hematology-microscopy-station.jpg",
  immunoassayAnalyzer: "/images/pathology/endocrinology-biomarker-analyzer.jpg",
  molecularPcr: "/images/pathology/molecular-infection-pcr-lab.jpg",
  coldChainLogistics: "/images/pathology/cold-chain-sample-logistics.jpg",
};

export const TUBE_META: Record<
  TubeColor,
  { label: string; capClass: string; badgeClass: string; additive: string }
> = {
  lavender: {
    label: "EDTA Lavender Top",
    capClass: "bg-violet-600",
    badgeClass: "bg-violet-50 text-violet-800 border-violet-200",
    additive: "K2/K3 EDTA anticoagulant (whole blood)",
  },
  gold: {
    label: "SST Gold Gel Top",
    capClass: "bg-amber-500",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    additive: "Clot activator & serum-separator gel",
  },
  grey: {
    label: "Fluoride Grey Top",
    capClass: "bg-slate-500",
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
    additive: "Sodium fluoride / potassium oxalate",
  },
  sterile: {
    label: "Sterile Container",
    capClass: "bg-teal-600",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    additive: "Tamper-evident leakproof clinical cup",
  },
  swab: {
    label: "VTM Swab Vial",
    capClass: "bg-rose-600",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    additive: "Viral Transport Medium (cold chain)",
  },
  multi: {
    label: "Multi-Tube Panel",
    capClass: "bg-[#9f1239]",
    badgeClass: "bg-[#fff1f2] text-[#9f1239] border-[#fecdd3]",
    additive: "Combination EDTA + SST + Fluoride set",
  },
};

export const PATHOLOGY_CATEGORIES: PathologyCategory[] = [
  {
    id: "core-collection",
    code: "CAT 01",
    shortLabel: "Core Pathology & Home Pickup (4)",
    title: "Core Pathology & 24/7 Home Blood Collection",
    tagline: "General blood testing, routine diagnostics & doorstep phlebotomy",
    overview:
      "Seamless end-to-end clinical laboratory access from single-marker blood tests to complete physician-ordered workups — backed by barcode-tracked LIMS custody, cold-chain phlebotomy, and same-day MD Pathologist sign-off.",
    count: 4,
    qualityBadge: "ISO 15189 • 24/7 Cold-Chain",
    bannerImage: PATHOLOGY_IMAGES.homePhlebotomy,
    bannerAlt: "Trained phlebotomist preparing sterile home blood collection kit",
    accentPill: "bg-[#fff1f2] text-[#9f1239] border-[#fecdd3]",
  },
  {
    id: "organ-profiles",
    code: "CAT 02",
    shortLabel: "Hematology & Vital Organs (4)",
    title: "Hematology & Vital Organ Function Panels",
    tagline: "CBC, Lipid Profile, Liver Function (LFT) & Kidney Function (KFT)",
    overview:
      "High-precision 5-part automated hematology and robotic clinical chemistry assays evaluating blood cells, cardiovascular lipid risk, hepatic enzymes, and renal filtration efficiency.",
    count: 4,
    qualityBadge: "5-Part Automation • Daily IQC",
    bannerImage: PATHOLOGY_IMAGES.hematologyMicroscopy,
    bannerAlt: "MD pathologist reviewing hematology slides beside automated analyzer",
    accentPill: "bg-teal-50 text-teal-800 border-teal-200",
  },
  {
    id: "endocrine-metabolic",
    code: "CAT 03",
    shortLabel: "Thyroid, Diabetes & Hormones (5)",
    title: "Thyroid, Diabetes & Endocrinology Assays",
    tagline: "TSH, Free T3/T4, Glucose, HPLC HbA1c & Reproductive Hormones",
    overview:
      "Ultra-sensitive chemiluminescence immunoassay (CLIA) and NGSP-certified HPLC platforms delivering reproductive, adrenal, thyroid, and 3-month glycemic accuracy with biotin-interference advisories.",
    count: 5,
    qualityBadge: "CLIA & NGSP HPLC Certified",
    bannerImage: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    bannerAlt: "High-throughput chemiluminescence immunoassay lab bench",
    accentPill: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    id: "vitamins-anemia",
    code: "CAT 04",
    shortLabel: "Vitamins & Anemia Workup (3)",
    title: "Vitamins, Bone Health & Anemia Profiling",
    tagline: "25-OH Vitamin D, Vitamin B12 & Complete Iron Profile",
    overview:
      "Targeted nutritional and micronutrient diagnostics identifying fatigue, hair fall, neuropathy, bone demineralization, and iron-deficiency anemia long before organ strain develops.",
    count: 3,
    qualityBadge: "EQAS Benchmarked Immunoassays",
    bannerImage: PATHOLOGY_IMAGES.heroBiochemistry,
    bannerAlt: "Automated clinical biochemistry bench with blood sample racks",
    accentPill: "bg-violet-50 text-violet-800 border-violet-200",
  },
  {
    id: "microscopy-oncology",
    code: "CAT 05",
    shortLabel: "Microscopy & Tumor Markers (3)",
    title: "Clinical Microscopy & Oncology Tumor Markers",
    tagline: "Urine Routine, Stool Analysis & Serial Cancer Biomarkers",
    overview:
      "Structured urinalysis, gastrointestinal stool microscopy, and physician-correlated serum tumor markers (PSA, CA-125, CEA, AFP, CA 19-9) supporting monitoring, screening discussions, and staging workflows.",
    count: 3,
    qualityBadge: "MD Pathologist Verified Microscopy",
    bannerImage: PATHOLOGY_IMAGES.coldChainLogistics,
    bannerAlt: "Sterile specimen containers and color-coded blood tubes in cold-chain carrier",
    accentPill: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  {
    id: "fever-infection",
    code: "CAT 06",
    shortLabel: "Fever & Infection Lab (5)",
    title: "Rapid Acute Fever & Infectious Disease Testing",
    tagline: "Covid RT-PCR, Dengue NS1/IgM, Malaria, Typhoid & Infection Screens",
    overview:
      "Rapid biosafety-controlled testing for acute fever triage — combining day-matched dengue serology, dual smear/antigen malaria screening, typhoid markers, inflammatory panels (CRP/PCT), and RT-PCR diagnostics.",
    count: 5,
    qualityBadge: "Biosafety PCR • STAT Urgent Reporting",
    bannerImage: PATHOLOGY_IMAGES.molecularPcr,
    bannerAlt: "Laboratory technologist pipetting samples in biosafety PCR cabinet",
    accentPill: "bg-rose-50 text-rose-800 border-rose-200",
  },
];

const PATHOLOGY_PILLAR_OWNERSHIP: Record<string, string> = {
  'blood-test': 'blood-test',
  'lab-test': 'blood-test',
  'pathology-test': 'blood-test',
  'home-blood-collection': 'blood-test',
  'cbc-test': 'cbc-test',
  'lipid-profile': 'lipid-profile',
  'thyroid-test': 'thyroid-test',
  'thyroid-profile': 'thyroid-test',
  'liver-function-test': 'liver-function-test',
  'kidney-function-test': 'kidney-function-test',
  'hba1c-test': 'hba1c-test',
  'diabetes-test': 'hba1c-test',
  'vitamin-d-test': 'vitamin-d-b12-iron-profile',
  'vitamin-b12-test': 'vitamin-d-b12-iron-profile',
  'iron-profile': 'vitamin-d-b12-iron-profile',
  'urine-test': 'urine-stool-microscopy-test',
  'stool-test': 'urine-stool-microscopy-test',
  'hormone-test': 'hormone-tumor-marker-test',
  'tumor-marker-test': 'hormone-tumor-marker-test',
  'infection-test': 'fever-infection-blood-test',
  'covid-test': 'fever-infection-blood-test',
  'dengue-test': 'fever-infection-blood-test',
  'malaria-test': 'fever-infection-blood-test',
  'typhoid-test': 'fever-infection-blood-test',
};

const makeLab = (
  item: Omit<PathologyServiceItem, 'id' | 'pillarSlug' | 'href' | 'canonicalUrl'> & { href?: string },
): PathologyServiceItem => {
  const pillarSlug = PATHOLOGY_PILLAR_OWNERSHIP[item.slug] || 'blood-test';
  const href = `/services/pathology-lab-tests/${pillarSlug}`;
  return {
    ...item,
    id: item.slug,
    pillarSlug,
    href,
    canonicalUrl: `${PATHOLOGY_LIVE_SITE_ORIGIN}${href}`,
  };
};

const RAW_PATHOLOGY_SERVICES: Array<Omit<PathologyServiceItem, "id" | "pillarSlug" | "canonicalUrl">> = [
  // ── CAT 01: Core Pathology & Home Collection (4) ───────────────────────────
  {
    slug: "blood-test",
    code: "LAB-01",
    name: "Blood Test",
    href: "/services/blood-test",
    categoryId: "core-collection",
    tagline: "Comprehensive routine & specialized blood diagnostics",
    shortDesc:
      "Single-marker and multi-organ blood testing performed on closed-system sterile vacutainers with barcode LIMS tracking and same-day MD Pathologist reports.",
    clinicalOverview:
      "Our Blood Test hub supports every stage of healthcare — from routine annual checkups and pre-operative clearances to targeted specialist referrals. Samples are drawn by experienced phlebotomists using single-use sterile vacuum needles, mapped via unique 2D barcodes at bedside, and analyzed on automated hematology, biochemistry, and CLIA platforms under daily internal quality controls.",
    specimenType: "Venous Whole Blood / Serum / Plasma",
    tubeColor: "multi",
    fastingRequired: false,
    fastingNote: "Depends on test ordered (fasting required for lipids, FBS & iron studies; non-fasting for CBC, HbA1c, thyroid & vitamins).",
    turnaroundTime: "4–8 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "From ₹180",
    parametersMeasured: [
      "Complete Blood Count (CBC & Differential)",
      "Blood Glucose & HbA1c Glycemic Markers",
      "Lipid, Liver (LFT) & Kidney (KFT) Chemistries",
      "Thyroid & Reproductive Hormone Panels",
      "Vitamin D, Vitamin B12 & Iron Studies",
      "Inflammatory & Infection Markers (CRP, ESR)",
    ],
    whoShouldTest: [
      "Individuals scheduling annual preventive wellness screening",
      "Patients carrying physician prescriptions for organ or symptom workup",
      "Chronic condition monitoring (diabetes, thyroid, hypertension, liver/renal)",
      "Pre-employment, travel, or pre-surgical medical clearance",
    ],
    prepSteps: [
      "Carry your doctor's prescription if ordering specialized markers or tumor profiles.",
      "Drink plain water freely before your draw — hydration makes veins easier to access.",
      "Confirm whether fasting (10–12 hrs) applies if lipids, fasting sugar, or iron are included.",
      "Inform the phlebotomist about blood thinners, biotin supplements, or previous dizziness.",
    ],
    interpretationHighlights: [
      "Age- and sex-specific biological reference intervals printed beside every analyte.",
      "Abnormal or critical values trigger immediate MD Pathologist review and phone alert.",
      "Downloadable digital PDF formatted cleanly for longitudinal physician tracking.",
    ],
    image: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: "Automated clinical biochemistry analyzer and color-coded blood tubes",
    serviceFaqs: [
      {
        q: "Can I club multiple blood tests into a single needle prick?",
        a: "Yes — our trained phlebotomists connect color-coded vacutainer tubes sequentially through one closed-system sterile butterfly or straight needle draw.",
      },
      {
        q: "Are digital reports accepted by hospitals and specialists across Mumbai?",
        a: "Yes — reports carry MMC-registered MD Pathologist signatures, QR verification, analyzer traceability, and standard biological reference ranges.",
      },
    ],
  },
  {
    slug: "lab-test",
    code: "LAB-02",
    name: "Lab Test",
    href: "/services/lab-test",
    categoryId: "core-collection",
    tagline: "Multi-discipline diagnostic laboratory testing under one roof",
    shortDesc:
      "Over 3,000+ clinical pathology, biochemistry, serology, microbiology, molecular PCR, and allergy assays executed with Six-Sigma analytical rigor.",
    clinicalOverview:
      "Henotic Diagnostics' Lab Test menu extends far beyond basic blood chemistry — encompassing urinalysis, stool microscopy, culture & sensitivity, autoimmune serology, endocrinology, infectious-disease PCR, and preventive wellness panels. Seamless PACS + LIMS integration enables unified correlation whenever imaging scans are ordered alongside lab work.",
    specimenType: "Blood, Urine, Stool, Swabs & Body Fluids",
    tubeColor: "multi",
    fastingRequired: false,
    fastingNote: "No fasting for most routine lab tests; specific fasting instructions are shared at booking.",
    turnaroundTime: "4–12 Hours (Routine Panels)",
    homeCollectionAvailable: true,
    priceHint: "From ₹150",
    parametersMeasured: [
      "Clinical Biochemistry & Electrolytes",
      "Hematology & Coagulation Studies (PT/INR, D-Dimer)",
      "Serology, Immunology & Autoimmune Markers",
      "Clinical Microscopy (Urine, Stool, Semen, Fluids)",
      "Microbiology Culture & Antibiotic Sensitivity",
      "Molecular Diagnostics & Oncology Biomarkers",
    ],
    whoShouldTest: [
      "Patients needing multiple diagnostic modalities coordinated in a single order",
      "Corporate wellness & executive annual health checkup participants",
      "Expectant mothers completing antenatal laboratory screening profiles",
      "Chronic care patients requiring reproducible quarterly biomarker trends",
    ],
    prepSteps: [
      "Share your complete prescription via WhatsApp beforehand for itemized fee & prep guidance.",
      "Follow specimen-specific rules for midstream urine, stool cups, or fasting chemistry.",
      "Keep regular morning medications unless your ordering physician asks you to pause.",
    ],
    interpretationHighlights: [
      "Internal Quality Control (IQC) verified across low, normal, and high analyte levels daily.",
      "External Quality Assurance (EQAS) benchmarking minimizes inter-lab drift.",
      "Unified PDF packs group organ systems cleanly so doctors spot patterns quickly.",
    ],
    image: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: "Modern multi-discipline clinical laboratory analyzers in India",
    serviceFaqs: [
      {
        q: "How do I know which lab test corresponds to my prescription handwriting?",
        a: "Send a clear photo on WhatsApp to our pathology desk — our technicians decode abbreviations accurately and confirm transparent pricing before collection.",
      },
      {
        q: "Do you store leftover samples if my doctor adds an extra test later?",
        a: "Yes — stable serum and plasma specimens are preserved under monitored refrigeration (typically 24–72 hrs depending on analyte stability) for physician add-on requests.",
      },
    ],
  },
  {
    slug: "pathology-test",
    code: "LAB-03",
    name: "Pathology Test",
    href: "/services/pathology-test",
    categoryId: "core-collection",
    tagline: "MD-governed clinical pathology, cytology & tissue diagnostics",
    shortDesc:
      "Accreditation-aligned clinical pathology, peripheral blood smears, urine/stool microscopy, FNAC cytology, and histopathology led by Dr. Amulya Patil (MD, DNB).",
    clinicalOverview:
      "Every Pathology Test combines precision instrumentation with direct medical oversight by board-certified MD/DNB Pathologists. Whether evaluating automated serum markers, manually inspecting a peripheral blood smear for atypical cells or malarial parasites, or coordinating ultrasound-guided FNAC and biopsy reporting, our clinical pathology workflow prioritizes diagnostic certainty.",
    specimenType: "Blood, Urine, Stool, Cytology & Biopsy Tissue",
    tubeColor: "multi",
    fastingRequired: false,
    fastingNote: "Fasting depends on ordered biochemistry parameters; smears, microscopy & tissue studies need no fasting.",
    turnaroundTime: "Same Day (Routine) • 3–5 Days (Histopathology)",
    homeCollectionAvailable: true,
    priceHint: "From ₹200",
    parametersMeasured: [
      "Peripheral Blood Smear & Reticulocyte Morphology",
      "Automated Clinical Chemistry & Immunoassays",
      "Urine & Stool Routine / Microscopic Evaluation",
      "Body Fluid Analysis (Pleural, Ascitic, Synovial)",
      "Guided FNAC Cytology & Pap Smear Screening",
      "Oncology Histopathology & Immunohistochemistry",
    ],
    whoShouldTest: [
      "Patients requiring definitive physician-signed pathology confirmation",
      "Individuals with unexplained anemia, persistent fever, or abnormal ultrasound findings",
      "Oncology and pre-surgical patients needing cytology or histopathology correlation",
      "Families seeking ISO 15189-aligned quality standards over unverified collection stalls",
    ],
    prepSteps: [
      "Bring prior lab reports and relevant imaging (Ultrasound, CT, MRI) for clinicopathological correlation.",
      "Do not freeze cytology smears or formalin-fixed biopsy containers before drop-off.",
      "Confirm fasting window if metabolic chemistry accompanies your pathology order.",
    ],
    interpretationHighlights: [
      "Manual pathologist microscopy backs up every flagged automated cell-count alert.",
      "Histopathology & cytology integrate radiology imaging context directly.",
      "Direct doctor-to-doctor consultation available for complex or critical findings.",
    ],
    image: PATHOLOGY_IMAGES.hematologyMicroscopy,
    imageAlt: "MD pathologist examining glass slides on a clinical microscope",
    serviceFaqs: [
      {
        q: "Who signs off on Henotic Diagnostics pathology reports?",
        a: "Reports are reviewed and digitally authenticated by MMC-registered MD/DNB Pathologists led by Dr. Amulya Patil (MMC Reg. 2010/01/0129).",
      },
      {
        q: "Can I drop off a surgical biopsy specimen collected at another hospital?",
        a: "Yes — formalin-fixed tissue specimens with requisition forms and patient ID are accepted directly at our Kharghar flagship pathology desk.",
      },
    ],
  },
  {
    slug: "home-blood-collection",
    code: "LAB-04",
    name: "Home Blood Collection",
    href: "/services/home-blood-collection",
    categoryId: "core-collection",
    tagline: "24/7 sterile cold-chain doorstep phlebotomy across MMR",
    shortDesc:
      "Polite, uniformed phlebotomists arriving on time at your home with single-use sealed vacutainers, barcode labeling, and insulated cold-chain transport boxes.",
    clinicalOverview:
      "Skip early-morning traffic, crowded waiting rooms, and fasting discomfort. Our 24/7 Home Blood Collection service dispatches trained, background-verified phlebotomists across Kharghar, Panvel, Kamothe, CBD Belapur, Seawoods, Nerul, Vashi, Airoli, Thane, and Mumbai. Every sample is sealed, barcoded in front of you, placed inside temperature-monitored cold-chain carriers, and rushed directly to our automated laboratory.",
    specimenType: "Venous Blood, Urine & Stool Pickups",
    tubeColor: "multi",
    fastingRequired: false,
    fastingNote: "Early-morning 6:30–9:30 AM slots ideal for fasting tests; round-the-clock slots for urgent fever panels.",
    turnaroundTime: "4–8 Hours from Lab Receipt",
    homeCollectionAvailable: true,
    priceHint: "Nominal / Free on Panels",
    parametersMeasured: [
      "Complete Full-Body Preventive & Senior Citizen Panels",
      "Single Routine Tests (CBC, Thyroid, HbA1c, Vitamins)",
      "Acute Fever Pickups (Dengue, Malaria, Typhoid, CRP)",
      "Diabetes Fasting & Post-Prandial Dual-Visit Draws",
      "Midstream Urine & Stool Container Pickups",
      "Post-Surgical & Bedridden Patient Phlebotomy",
    ],
    whoShouldTest: [
      "Senior citizens, post-operative patients, and individuals with limited mobility",
      "Busy professionals preferring convenient 6:30 AM fasting collections before work",
      "Parents seeking gentle, compassionate pediatric blood draws at home",
      "Febrile patients needing rapid Dengue, Malaria, or Covid testing without travel",
    ],
    prepSteps: [
      "Book your preferred 30–60 minute arrival window via WhatsApp or the booking modal.",
      "Keep a comfortable chair ready near good lighting and drink plain water beforehand.",
      "Have your prescription (digital or paper) and ID handy for barcode verification.",
      "Watch our phlebotomist unseal fresh single-use needles and label your tubes at bedside.",
    ],
    interpretationHighlights: [
      "Live technician dispatch confirmation with name & contact shared before arrival.",
      "Phase-change gel packs maintain 2–8°C / ambient stability per analyte SOP.",
      "Itemized GST receipt + digital PDF report delivered straight to WhatsApp & email.",
    ],
    image: PATHOLOGY_IMAGES.homePhlebotomy,
    imageAlt: "Polite phlebotomist performing gentle sterile home blood collection in India",
    serviceFaqs: [
      {
        q: "How do you prevent blood samples from degrading during transit?",
        a: "Specimens travel inside insulated cold-chain carriers with temperature-calibrated gel packs and reach our automated analyzer bay promptly within strict pre-analytical time limits.",
      },
      {
        q: "Do you handle dual-visit Fasting + Post-Meal (PP) sugar home collections?",
        a: "Yes — your phlebotomist draws the fasting tube, times your meal cleanly, and returns approximately 2 hours after you start eating for the PP sample.",
      },
    ],
  },

  // ── CAT 02: Hematology & Vital Organ Panels (4) ────────────────────────────
  {
    slug: "cbc-test",
    code: "LAB-05",
    name: "CBC Test",
    href: "/services/cbc-test",
    categoryId: "organ-profiles",
    tagline: "5-part automated Complete Blood Count & platelet accuracy",
    shortDesc:
      "Quantitative red cell, white cell differential, hemoglobin, hematocrit, and dual-verified platelet measurement screening anemia, infection, and fever drops.",
    clinicalOverview:
      "The Complete Blood Count (CBC) is medicine's foundational hematology test. Run on 5-part laser-impedance analyzers with manual peripheral smear cross-verification whenever flags occur, our CBC accurately evaluates anemia subtypes (MCV, MCH, MCHC, RDW), bacterial vs viral leukocyte shifts, and critical platelet trends essential during dengue and acute monsoon fevers.",
    specimenType: "EDTA Whole Blood",
    tubeColor: "lavender",
    fastingRequired: false,
    fastingNote: "No fasting required — sample can be collected any time of day.",
    turnaroundTime: "2–4 Hours (Urgent Fever Priority)",
    homeCollectionAvailable: true,
    priceHint: "₹300 – ₹450",
    parametersMeasured: [
      "Hemoglobin (Hb) & Hematocrit (PCV)",
      "Total RBC Count & Indices (MCV, MCH, MCHC, RDW)",
      "Total WBC (TLC) & 5-Part Differential (Neut, Lymph, Mono, Eos, Baso)",
      "Platelet Count & Mean Platelet Volume (MPV)",
      "Absolute Eosinophil & Neutrophil Counts",
      "Manual Peripheral Smear Cross-Check (when flagged)",
    ],
    whoShouldTest: [
      "Acute fever monitoring (especially tracking daily platelet & PCV trends in dengue)",
      "Persistent fatigue, dizziness, pale skin, or suspected iron/vitamin anemia",
      "Frequent bruising, gum bleeding, or prolonged recovery from infection",
      "Routine annual health screening, pregnancy antenatal checkups & pre-surgery clearance",
    ],
    prepSteps: [
      "No fasting needed — eat normally and stay well hydrated.",
      "List recent viral illnesses, steroids, or chemotherapy drugs affecting cell counts.",
      "For serial dengue platelet monitoring, test at roughly the same time each day.",
    ],
    interpretationHighlights: [
      "Low MCV points toward iron deficiency or thalassemia trait; high MCV suggests B12/folate deficiency.",
      "Manual smear review eliminates false low platelets caused by EDTA clumping.",
      "Rising hematocrit (PCV) paired with falling platelets flags dengue plasma leakage early.",
    ],
    image: PATHOLOGY_IMAGES.hematologyMicroscopy,
    imageAlt: "Automated 5-part hematology analyzer and glass blood smear inspection",
    serviceFaqs: [
      {
        q: "How fast can I get a CBC report during dengue or high fever?",
        a: "STAT fever CBC reports are prioritized and shared via WhatsApp PDF within 2–3 hours of specimen receipt at our Kharghar lab.",
      },
      {
        q: "Why does the lab sometimes check a slide manually after the machine runs?",
        a: "Automated flags like low platelets or immature cells trigger MD Pathologist smear review to rule out pseudothrombocytopenia or spot parasites/atypical blasts.",
      },
    ],
  },
  {
    slug: "lipid-profile",
    code: "LAB-06",
    name: "Lipid Profile",
    href: "/services/lipid-profile",
    categoryId: "organ-profiles",
    tagline: "Cardiovascular cholesterol, LDL, HDL & triglyceride mapping",
    shortDesc:
      "Fasting enzymatic serum panel quantifying Total Cholesterol, direct/calculated LDL, HDL, VLDL, triglycerides, and atherogenic cardiac risk ratios.",
    clinicalOverview:
      "Evaluating cholesterol goes far beyond a single total number. Our Lipid Profile measures protective HDL, atherogenic LDL, Non-HDL cholesterol, triglycerides, and key ratios (TC/HDL, LDL/HDL) to help physicians assess long-term cardiovascular risk, guide lifestyle changes, and monitor statin therapy accurately.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: true,
    fastingNote: "10–12 hours overnight fasting required (plain water permitted; avoid tea, coffee, milk & alcohol).",
    turnaroundTime: "4–6 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "₹550 – ₹850",
    parametersMeasured: [
      "Total Cholesterol",
      "LDL Cholesterol (Bad Cholesterol)",
      "HDL Cholesterol (Protective Cholesterol)",
      "Triglycerides (TG)",
      "VLDL & Non-HDL Cholesterol",
      "TC/HDL & LDL/HDL Atherogenic Risk Ratios",
    ],
    whoShouldTest: [
      "Adults aged 25+ for baseline Indian cardiovascular risk profiling",
      "Patients with hypertension, diabetes, obesity, PCOS, or fatty liver",
      "Individuals with family history of early heart attack or stroke",
      "Patients on statins or lipid-lowering diets checking 3–6 month response",
    ],
    prepSteps: [
      "Fast strictly for 10–12 hours overnight before your morning draw (do not exceed 14 hrs).",
      "Drink plain water normally so blood flow stays brisk during venipuncture.",
      "Avoid alcohol and heavy fried meals for 24–48 hours prior to prevent false TG spikes.",
      "Continue prescribed cholesterol/BP tablets with water unless instructed otherwise.",
    ],
    interpretationHighlights: [
      "Non-HDL cholesterol captures all atherogenic particles alongside standard LDL.",
      "High triglycerides (>150 mg/dL) often pair with insulin resistance or fatty liver.",
      "Optimal LDL targets depend on your personal diabetic or cardiac risk category.",
    ],
    image: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: "Automated biochemistry analyzer processing fasting lipid serum tubes",
    serviceFaqs: [
      {
        q: "Can I drink black coffee or green tea while fasting for a Lipid Profile?",
        a: "No — stick strictly to plain water only, as caffeine and sweeteners can temporarily alter triglyceride and glucose metabolism.",
      },
      {
        q: "Should I skip my cholesterol statin tablet on the morning of the test?",
        a: "Usually no — take routine daily medications with plain water unless your cardiologist specifically asked to pause prior to baseline testing.",
      },
    ],
  },
  {
    slug: "liver-function-test",
    code: "LAB-07",
    name: "Liver Function Test",
    href: "/services/liver-function-test",
    categoryId: "organ-profiles",
    tagline: "Hepatic enzymes, bilirubin, proteins & fatty-liver screening",
    shortDesc:
      "Complete hepatic biochemistry panel covering SGOT/AST, SGPT/ALT, Bilirubin (Total/Direct/Indirect), ALP, GGT, Total Protein, Albumin, and A:G ratio.",
    clinicalOverview:
      "A Liver Function Test (LFT) evaluates liver cell injury, bile-duct obstruction, jaundice severity, and protein synthesis capacity. Essential for assessing non-alcoholic fatty liver disease (NAFLD), viral hepatitis, medication safety (statins, TB drugs, painkillers), and pre-surgical clearances.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No strict fasting needed; 8–10 hours fasting recommended if bundled with Lipid or Ultrasound.",
    turnaroundTime: "4–6 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "₹550 – ₹900",
    parametersMeasured: [
      "Bilirubin Total, Direct & Indirect",
      "SGPT (ALT) & SGOT (AST) Transaminases",
      "Alkaline Phosphatase (ALP)",
      "Gamma-Glutamyl Transferase (GGT)",
      "Total Protein, Albumin & Globulin",
      "Albumin-to-Globulin (A:G) Ratio",
    ],
    whoShouldTest: [
      "Yellowing of eyes/skin (jaundice), dark urine, nausea, or right upper abdominal discomfort",
      "Fatty liver diagnosed on abdominal ultrasound or metabolic syndrome workup",
      "Patients on long-term medications (statins, anti-TB, methotrexate, steroids)",
      "Routine annual health checkups or alcohol-related liver wellness monitoring",
    ],
    prepSteps: [
      "Avoid alcohol for at least 48 hours prior to prevent temporary GGT/AST elevation.",
      "Avoid strenuous heavy gym workouts 24 hrs before (muscle breakdown raises AST).",
      "Share all prescription drugs, OTC painkillers, and herbal supplements with your doctor.",
    ],
    interpretationHighlights: [
      "ALT/AST elevation indicates hepatocellular inflammation (e.g., fatty liver, viral hepatitis).",
      "Rising ALP + GGT + Direct Bilirubin points toward biliary/cholestatic congestion.",
      "Low serum albumin reflects chronic synthetic impairment or nutritional protein loss.",
    ],
    image: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: "Automated clinical chemistry instrument measuring hepatic liver panel markers",
    serviceFaqs: [
      {
        q: "Can intense gym workouts make my Liver Function Test look abnormal?",
        a: "Yes — heavy resistance exercise can briefly release SGOT (AST) from skeletal muscle; pausing intense workouts for 24 hours gives cleaner liver baseline values.",
      },
      {
        q: "Should I pair an LFT with an Abdominal Ultrasound?",
        a: "For fatty liver or gallstone symptoms, pairing LFT blood markers with a Whole Abdomen Ultrasound provides both biochemical and structural confirmation.",
      },
    ],
  },
  {
    slug: "kidney-function-test",
    code: "LAB-08",
    name: "Kidney Function Test",
    href: "/services/kidney-function-test",
    categoryId: "organ-profiles",
    tagline: "Renal filtration (eGFR), creatinine, urea & electrolytes",
    shortDesc:
      "Quantitative assessment of kidney filtration, nitrogen waste clearance, uric acid, calcium, and serum electrolytes (Sodium, Potassium, Chloride).",
    clinicalOverview:
      "Because early kidney strain rarely causes pain, a Kidney Function Test (KFT / RFT) is vital for detecting silent glomerular decline before symptoms appear. Our automated chemistry analyzers calculate standardized CKD-EPI eGFR alongside Creatinine, BUN/Urea, Uric Acid, Calcium, and essential electrolytes — mandatory before IV contrast CT/MRI scans.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No strict fasting required; stay comfortably hydrated with plain water.",
    turnaroundTime: "4–6 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "₹600 – ₹950",
    parametersMeasured: [
      "Serum Creatinine & Estimated GFR (eGFR)",
      "Blood Urea & Blood Urea Nitrogen (BUN)",
      "Serum Uric Acid (Gout & Stone Risk)",
      "Serum Sodium (Na+), Potassium (K+) & Chloride (Cl-)",
      "Serum Calcium & Phosphorus",
      "BUN / Creatinine Ratio",
    ],
    whoShouldTest: [
      "Patients with diabetes or high blood pressure requiring annual renal protection screening",
      "Individuals scheduled for contrast-enhanced CT or MRI imaging studies",
      "Foot/ankle swelling, foamy urine, frequent night urination, or kidney stone history",
      "Long-term NSAID/painkiller users or athletes evaluating protein supplement safety",
    ],
    prepSteps: [
      "Stay normally hydrated — dehydration artificially elevates BUN and creatinine.",
      "Avoid heavy red-meat meals and intense gym sessions the evening before testing.",
      "Bring prior creatinine readings to help your doctor track subtle eGFR trends.",
    ],
    interpretationHighlights: [
      "eGFR integrates age, sex, and serum creatinine for accurate renal staging.",
      "Critical potassium imbalances (>5.5 or <3.0 mmol/L) trigger urgent physician alerts.",
      "Elevated uric acid guides gout flare prevention and kidney stone diet planning.",
    ],
    image: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: "Precision electrolyte and creatinine biochemistry analyzer bench",
    serviceFaqs: [
      {
        q: "Is a Kidney Function Test mandatory before a Contrast CT scan?",
        a: "Yes — radiology centers routinely verify Serum Creatinine and eGFR prior to administering IV iodinated contrast to ensure safe renal clearance.",
      },
      {
        q: "Can creatine gym supplements raise my creatinine report?",
        a: "Yes — creatine supplements and very high protein intake can mildly elevate serum creatinine even when kidney filtration is completely healthy. Inform your doctor.",
      },
    ],
  },

  // ── CAT 03: Thyroid, Diabetes & Endocrinology (5) ──────────────────────────
  {
    slug: "thyroid-test",
    code: "LAB-09",
    name: "Thyroid Test",
    href: "/services/thyroid-test",
    categoryId: "endocrine-metabolic",
    tagline: "Ultra-sensitive CLIA TSH & targeted thyroid screening",
    shortDesc:
      "Third-generation chemiluminescence TSH assay detecting subtle hypothyroidism, hyperthyroidism, and monitoring levothyroxine dose stability.",
    clinicalOverview:
      "A Thyroid Test (commonly anchored by 3rd-generation ultra-sensitive TSH) is the primary gateway for evaluating metabolic speed, energy, weight fluctuations, hair fall, mood shifts, menstrual irregularity, and fertility. Performed on precision CLIA platforms delivering crisp analytical sensitivity down to 0.01 uIU/mL.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No strict fasting needed — morning 7:00–10:00 AM collection gives most consistent TSH baseline.",
    turnaroundTime: "Same Day (6–8 Hours)",
    homeCollectionAvailable: true,
    priceHint: "₹350 – ₹500",
    parametersMeasured: [
      "Ultra-Sensitive TSH (3rd Gen CLIA)",
      "Optional Add-On: Free T4 (FT4)",
      "Optional Add-On: Anti-TPO Antibodies",
      "Trimester-Specific Reference Ranges (Pregnancy)",
    ],
    whoShouldTest: [
      "Unexplained weight gain/loss, persistent fatigue, constipation, or heat/cold intolerance",
      "Hair thinning, dry skin, palpitations, or irregular menstrual cycles",
      "Patients adjusting levothyroxine / carbimazole dosage every 6–8 weeks",
      "Pre-conception and early pregnancy maternal thyroid optimization",
    ],
    prepSteps: [
      "Schedule your draw consistently in the morning (7:00–10:00 AM) for trend comparisons.",
      "Pause high-dose biotin (hair/nail/skin supplements) for 48–72 hours prior — biotin skews CLIA assays.",
      "If on thyroid tablets, clarify with your doctor whether to take the pill after your morning draw.",
    ],
    interpretationHighlights: [
      "Elevated TSH with low Free T4 confirms primary hypothyroidism.",
      "Suppressed TSH with elevated Free T3/T4 indicates hyperthyroidism.",
      "Pregnancy uses tighter trimester-specific TSH cutoffs than non-pregnant adults.",
    ],
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: "Chemiluminescence immunoassay analyzer running serum thyroid tests",
    serviceFaqs: [
      {
        q: "Should I take my morning thyroid tablet before giving blood?",
        a: "Many endocrinologists prefer drawing blood before taking your daily levothyroxine pill (especially if testing Free T4) to avoid a transient post-dose peak. Check with your physician.",
      },
      {
        q: "Why should I stop biotin gummies before a Thyroid Test?",
        a: "High-dose biotin (>5 mg in hair/skin supplements) can interfere with streptavidin-biotin CLIA assays and create falsely low TSH or falsely high T4 values.",
      },
    ],
  },
  {
    slug: "thyroid-profile",
    code: "LAB-10",
    name: "Thyroid Profile",
    href: "/services/thyroid-profile",
    categoryId: "endocrine-metabolic",
    tagline: "Complete T3, T4 & TSH (plus Free T3/T4 options) panel",
    shortDesc:
      "Full hormonal assessment combining Total or Free T3, T4, and ultra-sensitive TSH for deeper diagnostic evaluation of overt, subclinical, and autoimmune thyroid disease.",
    clinicalOverview:
      "While standalone TSH screens most healthy adults, a complete Thyroid Profile (T3, T4, TSH — or Free T3/Free T4 in pregnancy and complex endocrine cases) maps both pituitary drive and circulating active thyroid hormones simultaneously. Ideal for initial diagnosis, autoimmune Hashimoto's workup, and combining seamlessly with Thyroid Ultrasound.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No strict fasting needed; morning blood draw before biotin/thyroid dose recommended.",
    turnaroundTime: "Same Day (6–8 Hours)",
    homeCollectionAvailable: true,
    priceHint: "₹550 – ₹950",
    parametersMeasured: [
      "Total Triiodothyronine (T3) / Free T3",
      "Total Thyroxine (T4) / Free T4",
      "Ultra-Sensitive TSH (3rd Gen CLIA)",
      "Optional Add-On: Anti-TPO & Anti-TG Antibodies",
    ],
    whoShouldTest: [
      "First-time evaluation for thyroid symptoms, neck swelling, or nodules",
      "Monitoring hyperthyroidism (Graves' disease) or difficult-to-stabilize hypothyroidism",
      "Fertility, PCOS, recurrent miscarriage, and antenatal endocrine checks",
      "Patients with abnormal neck/thyroid ultrasound findings needing functional correlation",
    ],
    prepSteps: [
      "Avoid high-dose biotin supplements for 48–72 hours prior to sample collection.",
      "Collect sample between 7:00 AM and 10:00 AM for reproducible circadian TSH readings.",
      "Note oral contraceptives, pregnancy, or steroids (can alter Total T3/T4; Free T3/T4 preferred).",
    ],
    interpretationHighlights: [
      "Free T3/T4 reflect biologically active hormone unaffected by pregnancy binding proteins.",
      "High TSH + normal Free T4 points to subclinical hypothyroidism.",
      "Pairing with a Thyroid Ultrasound helps characterize visible nodules via TI-RADS.",
    ],
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: "Automated endocrinology analyzer running full T3 T4 TSH thyroid profiles",
    serviceFaqs: [
      {
        q: "What is the difference between Total T3/T4 and Free T3/T4?",
        a: "Total T3/T4 measure both protein-bound and active hormone, while Free T3/T4 measure only unbound active hormone — preferred in pregnancy, liver disease, or hormonal contraceptive use.",
      },
      {
        q: "Can I book a Thyroid Profile and Thyroid Ultrasound on the same morning?",
        a: "Yes — both are done under one roof in Kharghar so your endocrinologist receives structural and functional data together.",
      },
    ],
  },
  {
    slug: "diabetes-test",
    code: "LAB-11",
    name: "Diabetes Test",
    href: "/services/diabetes-test",
    categoryId: "endocrine-metabolic",
    tagline: "Fasting (FBS), Post-Meal (PPBS) & metabolic insulin workup",
    shortDesc:
      "Fluoride-stabilized venous glucose testing (Fasting, Post-Prandial, Random, or OGTT) ensuring glycolysis-free accuracy for diagnosing prediabetes and diabetes.",
    clinicalOverview:
      "Unlike capillary finger-prick strips that vary by ±15%, our Diabetes Test uses sodium-fluoride grey-top venous plasma to halt red-cell sugar breakdown instantly — delivering crisp laboratory accuracy for Fasting Blood Sugar (FBS), 2-Hour Post-Prandial (PPBS), Random Glucose, and antenatal Oral Glucose Tolerance Testing (OGTT).",
    specimenType: "Fluoride Venous Plasma",
    tubeColor: "grey",
    fastingRequired: true,
    fastingNote: "FBS requires 8–10 hrs overnight fast; PPBS is drawn exactly 2 hrs after starting your regular meal.",
    turnaroundTime: "3–5 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "₹180 – ₹450",
    parametersMeasured: [
      "Fasting Blood Glucose (FBS)",
      "Post-Prandial Blood Glucose (PPBS — 2 Hr)",
      "Random Blood Sugar (RBS — any time)",
      "Optional Add-On: HbA1c, Fasting Insulin & HOMA-IR",
      "Optional Add-On: Urine Microalbumin & ACR",
    ],
    whoShouldTest: [
      "Increased thirst, frequent urination, unexplained weight loss, or slow-healing cuts",
      "Routine annual screening for adults aged 30+, family history, or BMI risk",
      "Quarterly diabetes medication tracking alongside HbA1c",
      "Gestational diabetes screening (DIPSI / IADPSG OGTT) during pregnancy",
    ],
    prepSteps: [
      "Fast 8–10 hours overnight (plain water allowed) for Fasting Blood Sugar.",
      "For PPBS, eat your usual meal and note the exact time of the FIRST bite; return/draw at 2 hrs sharp.",
      "Avoid vigorous exercise, smoking, or caffeine during the 2-hour post-meal wait.",
    ],
    interpretationHighlights: [
      "ADA Fasting cutoffs: Normal <100 mg/dL, Prediabetes 100–125, Diabetes ≥126 mg/dL.",
      "2-hr PPBS <140 mg/dL is normal; ≥200 mg/dL warrants clinical diabetes confirmation.",
      "Adding HbA1c eliminates day-to-day dietary fluctuations for complete insight.",
    ],
    image: PATHOLOGY_IMAGES.coldChainLogistics,
    imageAlt: "Grey-cap fluoride plasma tubes racked for accurate glucose testing",
    serviceFaqs: [
      {
        q: "Should the 2-hour PPBS timer start from my first bite or last bite?",
        a: "Standard clinical guidelines count 2 hours from the START (first bite) of your meal — finish eating comfortably within 15–20 minutes and draw right at the 2-hour mark.",
      },
      {
        q: "Why does the lab use a grey-capped tube for sugar tests?",
        a: "Grey-cap tubes contain sodium fluoride, which stops red blood cells from consuming glucose inside the tube during transit — protecting against falsely low readings.",
      },
    ],
  },
  {
    slug: "hba1c-test",
    code: "LAB-12",
    name: "HbA1c Test",
    href: "/services/hba1c-test",
    categoryId: "endocrine-metabolic",
    tagline: "NGSP-certified HPLC 3-month average blood sugar marker",
    shortDesc:
      "Gold-standard cation-exchange HPLC Glycated Hemoglobin (HbA1c) measuring 90–120 day average blood glucose plus Estimated Average Glucose (eAG) — no fasting needed.",
    clinicalOverview:
      "HbA1c captures the percentage of red-cell hemoglobin coated with sugar over the past 2–3 months, giving an objective long-term view immune to last night's dessert. Analyzed on NGSP- and IFCC-traceable HPLC technology that also flags hemoglobin variants (e.g., sickle cell or thalassemia traits) that could skew simpler immunoassay strips.",
    specimenType: "EDTA Whole Blood",
    tubeColor: "lavender",
    fastingRequired: false,
    fastingNote: "NO fasting required — draw safely any time of day, before or after meals.",
    turnaroundTime: "4–6 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "₹450 – ₹650",
    parametersMeasured: [
      "Glycated Hemoglobin (HbA1c % — NGSP)",
      "IFCC Standardized Value (mmol/mol)",
      "Estimated Average Glucose (eAG — mg/dL)",
      "HPLC Chromatogram Variant Screening Alert",
    ],
    whoShouldTest: [
      "Quarterly glycemic monitoring for Type 1 and Type 2 diabetes patients",
      "Early screening for prediabetes in adults with family history, PCOS, or belly fat",
      "Baseline assessment alongside Fasting Glucose, Lipid Profile & Kidney ACR",
      "Evaluating long-term response to diet, exercise, GLP-1, or insulin therapy",
    ],
    prepSteps: [
      "Zero fasting needed — hydrate normally and keep taking regular medications.",
      "Inform our lab if you have known anemia, recent blood transfusion, or hemoglobinopathy.",
      "Compare serial HbA1c readings every 3 months for steady trend evaluation.",
    ],
    interpretationHighlights: [
      "ADA thresholds: Normal <5.7%, Prediabetes 5.7–6.4%, Diabetes ≥6.5%.",
      "Severe iron deficiency, hemolysis, or recent transfusion can artificially shift HbA1c.",
      "HPLC traces detect interfering HbE/HbS/HbD variants missed by rapid point-of-care meters.",
    ],
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: "Precision HPLC and immunoassay lab analyzer for HbA1c testing",
    serviceFaqs: [
      {
        q: "Does eating breakfast right before an HbA1c Test change the result?",
        a: "No — HbA1c reflects ~90 days of average sugar binding to hemoglobin, so a single meal immediately prior has zero impact on the measurement.",
      },
      {
        q: "Why is HPLC HbA1c better than rapid finger-prick HbA1c?",
        a: "NGSP-certified HPLC separates hemoglobin fractions chromatographically, ensuring higher precision and flagging structural variants that distort point-of-care cartridges.",
      },
    ],
  },
  {
    slug: "hormone-test",
    code: "LAB-13",
    name: "Hormone Test",
    href: "/services/hormone-test",
    categoryId: "endocrine-metabolic",
    tagline: "PCOS, fertility, reproductive & adrenal CLIA profiling",
    shortDesc:
      "Quantitative chemiluminescence hormone panels covering FSH, LH, Prolactin, AMH, Estradiol, Progesterone, Total/Free Testosterone, DHEA-S, and Morning Cortisol.",
    clinicalOverview:
      "Precision endocrine testing requires exact cycle-day and circadian timing. Our automated CLIA Hormone Test suite evaluates ovarian reserve, PCOS/androgen balance, hyperprolactinemia, male hypogonadism, adrenal cortisol rhythm, and early pregnancy beta-hCG with clear cycle-phase reference tables printed directly on every report.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No strict fasting for most hormones; morning 8–10 AM collection ideal for Cortisol, Testosterone & Prolactin.",
    turnaroundTime: "6–12 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "From ₹500",
    parametersMeasured: [
      "LH, FSH & Estradiol (E2) — Cycle Day 2–4 Panels",
      "Prolactin (Stress-Free Morning Sample)",
      "AMH (Ovarian Reserve — Any Cycle Day)",
      "Total / Free Testosterone & DHEA-S",
      "Serum Progesterone (Day 21 Ovulation Check)",
      "Morning Cortisol (8–10 AM) & Quantitative Beta-hCG",
    ],
    whoShouldTest: [
      "Irregular periods, acne, facial hair, or suspected PCOS/PCOD evaluation",
      "Couples planning fertility workups, IVF preparation, or recurrent loss reviews",
      "Men evaluating chronic low energy, reduced libido, or muscle/mood changes",
      "Suspected thyroid-adrenal overlap or pituitary prolactin imbalances",
    ],
    prepSteps: [
      "Confirm exact cycle day with your gynecologist (LH/FSH/E2 typically Day 2–4; Progesterone Day 21).",
      "For Prolactin, rest calmly for 20 minutes after waking/arriving and avoid breast stimulation or stress.",
      "Pause high-dose biotin supplements 48–72 hours prior to prevent CLIA assay interference.",
      "Book Testosterone & Cortisol between 8:00 AM and 10:00 AM when natural levels peak.",
    ],
    interpretationHighlights: [
      "Reports display follicular, mid-cycle peak, luteal, and post-menopausal ranges distinctly.",
      "AMH stays cycle-independent, making it reliable any day of the month.",
      "Abnormal prolactin or testosterone findings benefit from repeat morning confirmation.",
    ],
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: "Endocrinology immunoassay station analyzing reproductive hormone tubes",
    serviceFaqs: [
      {
        q: "Can I take an AMH ovarian reserve test on any day of my menstrual cycle?",
        a: "Yes — AMH fluctuates minimally across the cycle, so it can be drawn comfortably on any day (unlike LH, FSH, or Progesterone).",
      },
      {
        q: "Why did my doctor ask me to sit quietly before drawing Prolactin?",
        a: "Physical rush, poor sleep, or acute stress can transiently spike Prolactin; a calm morning draw produces accurate baseline values.",
      },
    ],
  },

  // ── CAT 04: Vitamins & Anemia Workup (3) ───────────────────────────────────
  {
    slug: "vitamin-d-test",
    code: "LAB-14",
    name: "Vitamin D Test",
    href: "/services/vitamin-d-test",
    categoryId: "vitamins-anemia",
    tagline: "25-Hydroxy Vitamin D (Total D2 + D3) bone & immunity assay",
    shortDesc:
      "Quantitative automated CLIA measurement of 25-OH Vitamin D (Total) detecting deficiency, bone-pain triggers, fatigue, and guiding safe supplementation dosing.",
    clinicalOverview:
      "Vitamin D deficiency is remarkably prevalent across urban India even in sunny months due to indoor desk routines and sunscreen use. Measuring 25-Hydroxy Vitamin D (Total D2 + D3) gives the most accurate picture of stored Vitamin D status — essential for bone mineralization, muscle strength, immunity, mood stability, and avoiding accidental over-supplementation toxicity.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "NO fasting required — collect smoothly any time of day.",
    turnaroundTime: "Same Day (6–10 Hours)",
    homeCollectionAvailable: true,
    priceHint: "₹900 – ₹1,450",
    parametersMeasured: [
      "25-Hydroxy Vitamin D (Total D2 + D3)",
      "Deficiency / Insufficiency / Sufficiency Grading",
      "Optional Pair: Serum Calcium & PTH (Bone Panel)",
      "Optional Pair: Vitamin B12 Vitality Combo",
    ],
    whoShouldTest: [
      "Chronic body aches, lower back pain, muscle cramps, or frequent fatigue",
      "Osteoporosis/osteopenia risk, postmenopausal women, and elderly fall prevention",
      "Indoor office professionals with minimal direct midday sunlight exposure",
      "Monitoring 8–12 week response after weekly 60,000 IU Vitamin D3 therapy",
    ],
    prepSteps: [
      "No fasting necessary — eat normally and hydrate with water.",
      "List any weekly high-dose Vitamin D3 sachets/injections taken in the past 3 months.",
      "Pause high-dose biotin supplements for 48 hrs before CLIA testing if used.",
    ],
    interpretationHighlights: [
      "Standard grading: Deficient <20 ng/mL, Insufficient 20–29 ng/mL, Sufficient 30–100 ng/mL.",
      "Levels >100 ng/mL indicate potential over-supplementation requiring physician review.",
      "Pairing with Calcium & Vitamin B12 isolates fatigue causes cleanly in one prick.",
    ],
    image: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: "Serum immunoassay analyzer processing 25-OH Vitamin D blood tubes",
    serviceFaqs: [
      {
        q: "Should I test right after taking my weekly Vitamin D3 dose?",
        a: "Doctors typically advise rechecking Vitamin D roughly 8–12 weeks after starting supplementation (or 1–2 weeks after finishing a loading course) to capture true steady-state levels.",
      },
      {
        q: "Can I get Vitamin D and Vitamin B12 tested together from home?",
        a: "Yes — both use the same single SST gold-top tube, so one gentle morning prick at home covers both vitamins completely.",
      },
    ],
  },
  {
    slug: "vitamin-b12-test",
    code: "LAB-15",
    name: "Vitamin B12 Test",
    href: "/services/vitamin-b12-test",
    categoryId: "vitamins-anemia",
    tagline: "Serum cobalamin testing for nerve health, energy & memory",
    shortDesc:
      "Chemiluminescence Serum Vitamin B12 assay uncovering hidden causes of tingling hands/feet, brain fog, megaloblastic anemia, and vegetarian dietary depletion.",
    clinicalOverview:
      "Vitamin B12 is critical for red blood cell maturation, nerve sheath protection (myelin), and cognitive sharpness. Because vegetarian diets, long-term acidity tablets (PPIs), and metformin diabetes therapy gradually deplete stores over years, our precision Vitamin B12 assay catches low or borderline levels early before irreversible nerve symptoms set in.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No strict fasting required (light fasting helps if paired with Iron or Lipids).",
    turnaroundTime: "Same Day (6–10 Hours)",
    homeCollectionAvailable: true,
    priceHint: "₹750 – ₹1,150",
    parametersMeasured: [
      "Serum Vitamin B12 (Cyanocobalamin)",
      "Optional Pair: CBC with MCV (Macrocytosis Check)",
      "Optional Pair: Folate (Vitamin B9) & Iron Profile",
      "Optional Pair: Methylmalonic Acid / Homocysteine",
    ],
    whoShouldTest: [
      "Tingling, numbness, or burning sensations in hands and feet",
      "Persistent exhaustion, poor concentration, memory fog, or mouth ulcers",
      "Strict vegetarian or vegan diets with limited fortified dairy intake",
      "Long-term metformin (diabetes) or antacid/PPI (omeprazole/pantoprazole) users",
    ],
    prepSteps: [
      "Pause oral B12 multivitamins for 48 hrs prior if assessing true un-supplemented baseline.",
      "Pause high-dose biotin for 48–72 hrs before immunoassay testing.",
      "Notify our team if you received a B12 injection within the past 2–4 weeks.",
    ],
    interpretationHighlights: [
      "Borderline levels (200–300 pg/mL) with symptoms may still reflect cellular deficiency.",
      "High MCV on CBC paired with low B12 confirms megaloblastic anemia pathway.",
      "Very high untreated B12 (>900 pg/mL) warrants physician review if no supplements are taken.",
    ],
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: "Modern clinical lab analyzer performing serum Vitamin B12 assays",
    serviceFaqs: [
      {
        q: "Can diabetes or acidity medicines cause low Vitamin B12?",
        a: "Yes — long-term Metformin and daily proton-pump inhibitors (acid reducers) measurably reduce intestinal B12 absorption, making annual B12 checks strongly advisable.",
      },
      {
        q: "How soon after B12 supplements should I retest?",
        a: "Doctors typically recheck after 8–12 weeks of consistent oral or injectable therapy to confirm sustained replenishment.",
      },
    ],
  },
  {
    slug: "iron-profile",
    code: "LAB-16",
    name: "Iron Profile",
    href: "/services/iron-profile",
    categoryId: "vitamins-anemia",
    tagline: "Complete Serum Iron, TIBC, UIBC, Ferritin & Transferrin Saturation",
    shortDesc:
      "Multi-parameter anemia panel measuring circulating iron, binding capacity, iron reserves (ferritin), and saturation percentage to diagnose deficiency accurately.",
    clinicalOverview:
      "Checking hemoglobin alone misses early iron depletion. Our comprehensive Iron Profile measures Serum Iron, TIBC, UIBC, calculated Transferrin Saturation (TSAT %), and stored Serum Ferritin — differentiating true iron-deficiency anemia from thalassemia trait, chronic inflammation, or iron overload cleanly in a single fasting morning draw.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: true,
    fastingNote: "8–12 hours overnight fasting preferred (morning 7:00–10:00 AM sample avoids diurnal iron swing).",
    turnaroundTime: "Same Day (6–10 Hours)",
    homeCollectionAvailable: true,
    priceHint: "₹650 – ₹1,100",
    parametersMeasured: [
      "Serum Iron (Circulating)",
      "Total Iron Binding Capacity (TIBC)",
      "Unsaturated Iron Binding Capacity (UIBC)",
      "Transferrin Saturation (TSAT %)",
      "Serum Ferritin (Stored Iron Reserves)",
    ],
    whoShouldTest: [
      "Unexplained fatigue, breathlessness on stairs, brittle nails, or hair fall",
      "Women with heavy menstrual cycles, pregnancy planning, or postpartum recovery",
      "Low hemoglobin / low MCV detected on a prior CBC blood test",
      "Tracking response to oral iron tablets or IV iron infusions",
    ],
    prepSteps: [
      "Fast overnight 8–10 hours (plain water allowed) and book an early morning slot.",
      "Pause oral iron tablets/tonics for 24 hours before the draw (unless your doctor says otherwise).",
      "Tell the lab if you have an active cold or infection — inflammation temporarily raises Ferritin.",
    ],
    interpretationHighlights: [
      "Low Ferritin is the earliest, most sensitive marker of depleted body iron stores.",
      "Low Serum Iron + High TIBC + Low Ferritin confirms classic iron-deficiency anemia.",
      "Ferritin can read falsely normal during fever or acute inflammation; correlate with CRP.",
    ],
    image: PATHOLOGY_IMAGES.coldChainLogistics,
    imageAlt: "Gold-cap SST serum tubes arranged for fasting iron profile testing",
    serviceFaqs: [
      {
        q: "Can hair fall occur even if my Hemoglobin is normal?",
        a: "Yes — depleted iron stores (low Serum Ferritin <30 ng/mL) frequently trigger diffuse hair shedding even before hemoglobin drops into overt anemia.",
      },
      {
        q: "Why must the Iron Profile be drawn in the morning while fasting?",
        a: "Serum iron shows strong daily variation (highest in the morning) and spikes rapidly after meals or iron supplements; a fasting morning draw gives reliable comparable numbers.",
      },
    ],
  },

  // ── CAT 05: Clinical Microscopy & Oncology Markers (3) ─────────────────────
  {
    slug: "urine-test",
    code: "LAB-17",
    name: "Urine Test",
    href: "/services/urine-test",
    categoryId: "microscopy-oncology",
    tagline: "Automated urinalysis, microscopy & kidney/UTI screening",
    shortDesc:
      "Complete Urine Routine & Microscopic Examination (CUE) screening UTIs, kidney stones, protein leakage, glucose, bilirubin, pus cells, RBCs, and crystals.",
    clinicalOverview:
      "A Urine Test provides fast, non-invasive insight into urinary tract infections, kidney filtration health, dehydration, diabetes overflow, and liver bile pigments. Our workflow combines automated multi-parameter reagent dipstick chemistry with manual microscopic sediment verification for pus cells, casts, RBCs, bacteria, and crystals — with optional Culture & Sensitivity reflex.",
    specimenType: "Clean-Catch Midstream Urine",
    tubeColor: "sterile",
    fastingRequired: false,
    fastingNote: "No fasting required — first morning midstream urine gives the most concentrated diagnostic sample.",
    turnaroundTime: "3–5 Hours (Routine) • 48–72 Hrs (Culture)",
    homeCollectionAvailable: true,
    priceHint: "₹150 – ₹350",
    parametersMeasured: [
      "Physical: Color, Clarity, Specific Gravity & pH",
      "Chemical: Protein/Albumin, Glucose, Ketones, Blood, Bilirubin",
      "Infection: Nitrite & Leukocyte Esterase",
      "Microscopy: Pus Cells (WBCs), RBCs & Epithelial Cells",
      "Sediment: Casts, Crystals (Oxalate/Urate) & Bacteria/Yeast",
    ],
    whoShouldTest: [
      "Burning urination, urgency, cloudy/foul-smelling urine, or lower pelvic pain",
      "Antenatal pregnancy visits screening asymptomatic UTI or proteinuria",
      "Annual diabetes & hypertension checkups (protein/microalbumin tracking)",
      "Flank pain or kidney stone history checking hematuria & crystals",
    ],
    prepSteps: [
      "Use only the sterile, leakproof, screw-cap container provided by Henotic Diagnostics.",
      "Collect a midstream clean-catch sample: void first few drops into toilet, catch middle stream, close tightly.",
      "Label with name/time immediately and deliver to lab/phlebotomist within 1–2 hours (or refrigerate briefly).",
      "For women, avoid collecting during heavy menstruation unless specifically instructed by your doctor.",
    ],
    interpretationHighlights: [
      "Elevated pus cells + nitrites + bacteria support acute UTI evaluation.",
      "Persistent RBCs or crystals warrant correlation with a KUB Ultrasound.",
      "Adding Urine Culture & Sensitivity identifies exact bacteria and targeted antibiotics.",
    ],
    image: PATHOLOGY_IMAGES.coldChainLogistics,
    imageAlt: "Sterile tamper-evident clinical containers ready for urinalysis",
    serviceFaqs: [
      {
        q: "Why does the lab emphasize a 'midstream' urine sample?",
        a: "Flushing the initial stream clears normal skin bacteria from the opening, preventing false-positive contamination in routine microscopy and urine cultures.",
      },
      {
        q: "Can I drop off a urine container at the center or request home pickup?",
        a: "Both are available — our phlebotomist can drop a sterile cup and pick it up promptly inside our cold-chain carrier.",
      },
    ],
  },
  {
    slug: "stool-test",
    code: "LAB-18",
    name: "Stool Test",
    href: "/services/stool-test",
    categoryId: "microscopy-oncology",
    tagline: "Digestive microscopy, parasites, occult blood & GI infection screening",
    shortDesc:
      "Structured Stool Routine & Microscopy (plus optional Occult Blood / Calprotectin / Culture) identifying parasites, amoebiasis, mucus, blood, and malabsorption.",
    clinicalOverview:
      "Our Stool Test provides discreet, high-clarity gastrointestinal diagnostics for acute diarrhea, persistent bloating, unexplained iron-deficiency anemia, and preventive colorectal screening. Experienced clinical pathologists examine wet-mount and stained smears carefully for trophozoites, cysts, ova, pus cells, undigested food, and occult microscopic bleeding.",
    specimenType: "Fresh Stool (Sterile Scoop Container)",
    tubeColor: "sterile",
    fastingRequired: false,
    fastingNote: "No fasting required — collect fresh sample into sterile dry container without mixing urine or water.",
    turnaroundTime: "4–8 Hours (Same Day)",
    homeCollectionAvailable: true,
    priceHint: "₹200 – ₹450",
    parametersMeasured: [
      "Macroscopic: Color, Consistency, Mucus & Visible Blood",
      "Chemical: pH, Reducing Substances & Occult Blood",
      "Microscopy: Pus Cells, RBCs & Macrophages",
      "Parasitology: Ova, Cysts & Active Trophozoites",
      "Optional Add-On: Fecal Calprotectin, H. pylori Antigen & Culture",
    ],
    whoShouldTest: [
      "Persistent loose motions, abdominal cramps, gas, or suspected food poisoning",
      "Unexplained weight loss or low hemoglobin requiring occult GI blood screening",
      "Adults 45+ discussing annual preventive fecal occult blood (FIT) checks",
      "Children or travelers suspected of intestinal worms, giardia, or amoebiasis",
    ],
    prepSteps: [
      "Collect a pea-to-walnut-sized fresh sample using the built-in sterile scoop — do NOT overfill.",
      "Ensure zero urine, toilet water, or tissue paper mixes into the sample cup.",
      "Deliver promptly (within 1–2 hrs) so delicate parasites remain identifiable.",
      "For Occult Blood tests, share iron/blood-thinner medications or bleeding gums/piles.",
    ],
    interpretationHighlights: [
      "Pus cells and RBCs help distinguish invasive bacterial diarrhea from viral causes.",
      "FIT/Occult Blood detects invisible trace bleeding in digestive tract screening.",
      "Multiple-day sampling may be recommended if intermittent parasites are suspected.",
    ],
    image: PATHOLOGY_IMAGES.hematologyMicroscopy,
    imageAlt: "Clinical pathologist performing stool microscopy evaluation",
    serviceFaqs: [
      {
        q: "How much stool sample do I need to collect?",
        a: "Only about 5–10 grams (roughly a marble or walnut-sized portion using the scoop attached to the sterile container cap), avoiding urine or toilet water contamination.",
      },
      {
        q: "Should I stop antibiotics before a Stool Culture?",
        a: "Do NOT stop prescribed antibiotics without your doctor's approval — ideally collect the sample before starting antibiotics whenever possible.",
      },
    ],
  },
  {
    slug: "tumor-marker-test",
    code: "LAB-19",
    name: "Tumor Marker Test",
    href: "/services/tumor-marker-test",
    categoryId: "microscopy-oncology",
    tagline: "Precision CLIA oncology biomarkers (PSA, CA-125, CEA, AFP, CA 19-9)",
    shortDesc:
      "Quantitative chemiluminescence cancer biomarker assays supporting physician-directed risk evaluation, treatment response monitoring, and post-therapy follow-up.",
    clinicalOverview:
      "Tumor markers are proteins produced by certain tissues in response to malignancy or benign inflammation. Executed on high-reproducibility CLIA platforms under strict inter-run calibration, our Tumor Marker Test menu supports oncologists, gynecologists, and urologists monitoring prostate (PSA), ovarian (CA-125), colorectal (CEA), liver (AFP), breast (CA 15-3), and pancreatic (CA 19-9) pathways.",
    specimenType: "Venous Serum",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "No fasting required; always review tumor markers with your ordering physician alongside imaging.",
    turnaroundTime: "6–18 Hours (Same / Next Day)",
    homeCollectionAvailable: true,
    priceHint: "From ₹700 per marker",
    parametersMeasured: [
      "PSA (Total & Free) — Prostate Health Monitoring",
      "CA-125 & HE4 — Ovarian / Pelvic Correlation",
      "CEA — Colorectal & GI Follow-Up",
      "AFP — Liver & Germ Cell Marker",
      "CA 19-9 — Pancreatic & Biliary Pathway",
      "CA 15-3 & Beta-hCG — Specialist Oncology Panels",
    ],
    whoShouldTest: [
      "Patients in active oncology treatment or post-surgery surveillance monitoring trends",
      "Men aged 50+ (or 45+ with family history) discussing PSA screening with a urologist",
      "Patients with ovarian cysts, liver cirrhosis, or GI masses ordered alongside CT/MRI/Ultrasound",
      "Specialist referrals requiring serial baseline vs follow-up consistency on one analyzer",
    ],
    prepSteps: [
      "Carry your ordering specialist's prescription and previous marker reports for analyzer continuity.",
      "For PSA, avoid cycling, ejaculation, or prostate exam (DRE) for 48 hours prior.",
      "For CA-125, note menstrual timing, pregnancy, endometriosis, or fibroids (can raise levels benignly).",
      "Pause high-dose biotin supplements 48–72 hours before immunoassay testing.",
    ],
    interpretationHighlights: [
      "Tumor markers alone do NOT confirm or rule out cancer — benign conditions can raise them.",
      "Using the exact same lab/CLIA platform keeps serial trend comparisons mathematically reliable.",
      "Always pair results with imaging (Ultrasound, CT, MRI, PET-CT) and clinical biopsy when indicated.",
    ],
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: "High-precision immunoassay platform quantifying serum tumor markers",
    serviceFaqs: [
      {
        q: "Does an elevated Tumor Marker Test mean I definitely have cancer?",
        a: "No — benign conditions like prostate enlargement, endometriosis, pancreatitis, liver disease, or smoking can elevate PSA, CA-125, CA 19-9, or CEA. Always interpret results with your physician and imaging.",
      },
      {
        q: "Why should serial tumor markers be run at the same diagnostic lab?",
        a: "Different analyzer brands use slightly different antibodies; repeating serial tests at Henotic Diagnostics ensures true apples-to-apples trend comparison.",
      },
    ],
  },

  // ── CAT 06: Rapid Fever & Infectious Disease Lab (5) ───────────────────────
  {
    slug: "infection-test",
    code: "LAB-20",
    name: "Infection Test",
    href: "/services/infection-test",
    categoryId: "fever-infection",
    tagline: "Targeted bacterial, viral & inflammatory marker workups",
    shortDesc:
      "Rapid clinical screens combining CBC, CRP, Procalcitonin, ESR, serology, and culture panels to differentiate viral illnesses from acute bacterial infections.",
    clinicalOverview:
      "Unexplained fever, chills, cough, or persistent body ache require fast, targeted clarity — preventing unnecessary antibiotic misuse. Our Infection Test suite pairs quantitative inflammatory biomarkers (CRP, Procalcitonin, ESR) with rapid pathogen serology and automated cultures so physicians prescribe targeted therapy on Day 1.",
    specimenType: "Venous Blood / Urine / Swab",
    tubeColor: "multi",
    fastingRequired: false,
    fastingNote: "NO fasting required — urgent fever draws available 24/7 at home or walk-in.",
    turnaroundTime: "3–6 Hours (STAT Rapid Panels)",
    homeCollectionAvailable: true,
    priceHint: "From ₹450",
    parametersMeasured: [
      "C-Reactive Protein (CRP — Quantitative)",
      "Procalcitonin (PCT — Bacterial Sepsis Marker)",
      "CBC with Differential & ESR",
      "Urine Routine / Rapid Fever Serology",
      "Optional Add-On: Blood / Urine Culture & Sensitivity",
    ],
    whoShouldTest: [
      "Fever lasting more than 24–48 hours with chills, fatigue, or sore throat",
      "Determining bacterial vs viral infection to guide accurate antibiotic decisions",
      "Post-surgical wound redness, suspected UTI, or respiratory chest infection",
      "Elderly or diabetic patients with sudden confusion, weakness, or low-grade fever",
    ],
    prepSteps: [
      "Zero fasting required — book an immediate urgent home collection or walk in.",
      "Note exact date fever began and any fever medicines or antibiotics already taken.",
      "Drink oral rehydration fluids freely before venipuncture to prevent dizziness.",
    ],
    interpretationHighlights: [
      "Procalcitonin distinguishes systemic bacterial infection far more specifically than CRP alone.",
      "Pairing CBC + CRP + Urine R/M isolates common hidden fever sources quickly.",
      "Critical high markers trigger immediate urgent phone notification to the patient/physician.",
    ],
    image: PATHOLOGY_IMAGES.molecularPcr,
    imageAlt: "Biosafety infectious disease laboratory performing rapid infection testing",
    serviceFaqs: [
      {
        q: "How quickly can I get an urgent Infection Panel done?",
        a: "We offer 24/7 doorstep fever pickups and walk-in priority slots; CBC, CRP, Dengue, Malaria, and Urine results are typically dispatched within 3–6 hours.",
      },
      {
        q: "What is the difference between CRP and Procalcitonin?",
        a: "CRP rises broadly in both inflammation and infection, while Procalcitonin rises more specifically in systemic bacterial infections and helps guide safe antibiotic stewardship.",
      },
    ],
  },
  {
    slug: "covid-test",
    code: "LAB-21",
    name: "Covid Test",
    href: "/services/covid-test",
    categoryId: "fever-infection",
    tagline: "ICMR-aligned RT-PCR & Rapid Antigen respiratory testing",
    shortDesc:
      "Real-time RT-PCR nasopharyngeal/oropharyngeal testing (with Ct values and QR travel certificates) plus rapid antigen screening in biosafety-controlled suites.",
    clinicalOverview:
      "Whether evaluating new respiratory symptoms, protecting vulnerable elderly family members, or meeting hospital admission requirements, our Covid Test workflow operates under strict biosafety Level-2 standards with cold-chain VTM swabs, dual-gene RT-PCR verification, and authenticated digital reports carrying QR verification.",
    specimenType: "Nasopharyngeal / Oropharyngeal Swab (VTM)",
    tubeColor: "swab",
    fastingRequired: false,
    fastingNote: "No fasting required; avoid eating, drinking, gargling, or nasal sprays 30–60 mins before swab.",
    turnaroundTime: "6–12 Hours (RT-PCR) • 30–60 Mins (RAT)",
    homeCollectionAvailable: true,
    priceHint: "₹250 (RAT) • ₹500–₹750 (RT-PCR)",
    parametersMeasured: [
      "SARS-CoV-2 Real-Time RT-PCR (Dual-Gene Detection)",
      "Cycle Threshold (Ct) Values Reported",
      "Rapid Antigen Test (RAT) Point-of-Care Option",
      "Optional Add-On: Influenza A/B + RSV Respiratory Panel",
    ],
    whoShouldTest: [
      "Fever, dry cough, sore throat, loss of smell/taste, or breathlessness",
      "Pre-hospitalization, pre-surgical, or oncology clinic clearance protocols",
      "Protecting elderly, newborn, or immunocompromised household contacts",
      "International/corporate travelers requiring QR-verified digital PCR certificates",
    ],
    prepSteps: [
      "Avoid mouthwash, gargles, nasal sprays, smoking, or food for 30–60 minutes before swabbing.",
      "Keep government Photo ID ready (Aadhaar/Passport) for official QR certificate accuracy.",
      "Wear a clean mask during home or center swab collection to protect staff and family.",
    ],
    interpretationHighlights: [
      "RT-PCR remains the gold standard for ruling in/out active SARS-CoV-2 viral RNA.",
      "Negative RAT with persistent symptoms may still require confirmatory RT-PCR.",
      "Multiplex respiratory PCR differentiates Covid, Flu A/B, and RSV in one swab.",
    ],
    image: PATHOLOGY_IMAGES.molecularPcr,
    imageAlt: "Technologist in PPE executing biosafety RT-PCR testing in laminar flow cabinet",
    serviceFaqs: [
      {
        q: "Does the Covid RT-PCR report include a QR code and Ct value?",
        a: "Yes — official RT-PCR reports carry a scannable QR verification code, patient ID details, and Cycle Threshold (Ct) values when positive.",
      },
      {
        q: "Can I book a home Covid swab for elderly parents?",
        a: "Yes — PPE-equipped technicians perform careful, hygienic home swabbing and transport VTM vials strictly inside cold-chain biohazard pouches.",
      },
    ],
  },
  {
    slug: "dengue-test",
    code: "LAB-22",
    name: "Dengue Test",
    href: "/services/dengue-test",
    categoryId: "fever-infection",
    tagline: "Day-matched Dengue NS1 Antigen, IgM/IgG & CBC platelet tracking",
    shortDesc:
      "Rapid STAT dengue confirmation matching the exact day of fever — NS1 antigen (Days 1–5) plus IgM/IgG antibodies (Day 5+) paired optionally with 5-part CBC platelet monitoring.",
    clinicalOverview:
      "Accurate Dengue testing depends critically on choosing the right marker for your fever day. During Days 1–5 of sudden high fever, headache, and behind-the-eye pain, NS1 Antigen detects viral protein directly; from Day 5 onward, IgM/IgG antibodies confirm primary or secondary infection. Pairing with our dual-verified CBC catches falling platelets and rising hematocrit early.",
    specimenType: "Venous Serum (+ EDTA if CBC added)",
    tubeColor: "multi",
    fastingRequired: false,
    fastingNote: "NO fasting required — prioritize immediate Day 1–5 testing when high fever begins.",
    turnaroundTime: "2–4 Hours (STAT Fever Priority)",
    homeCollectionAvailable: true,
    priceHint: "₹450 – ₹1,200 (Combo)",
    parametersMeasured: [
      "Dengue NS1 Antigen (Early Days 1–5)",
      "Dengue IgM Antibody (Active Infection Day 5+)",
      "Dengue IgG Antibody (Past / Secondary Exposure)",
      "Optional CBC: Platelets, PCV/Hematocrit & WBC",
    ],
    whoShouldTest: [
      "Sudden high fever with severe body ache, joint pain, rash, or pain behind eyes",
      "Monsoon fever evaluation in Kharghar, Navi Mumbai, Thane & Mumbai",
      "Daily platelet/PCV monitoring for confirmed or suspected dengue patients",
      "Excluding dengue safely alongside Malaria & Typhoid in acute fever workups",
    ],
    prepSteps: [
      "Record the exact day your fever started so the right marker (NS1 vs IgM) is reported.",
      "Maintain strong hydration (ORS, coconut water, fluids) before and after blood collection.",
      "Avoid aspirin/ibuprofen painkillers during suspected dengue until your doctor clears them.",
    ],
    interpretationHighlights: [
      "NS1 positive confirms early dengue before antibodies appear (Days 1–5).",
      "Rising PCV (hematocrit) + dropping platelets warrant urgent physician evaluation.",
      "IgG positive alone with negative NS1/IgM suggests past immunity rather than acute fever.",
    ],
    image: PATHOLOGY_IMAGES.molecularPcr,
    imageAlt: "Rapid STAT infectious disease bench processing dengue serology tests",
    serviceFaqs: [
      {
        q: "Should I pick Dengue NS1 or IgM if my fever started 2 days ago?",
        a: "Choose Dengue NS1 Antigen (or the complete NS1 + IgM + IgG combo) during Days 1–5. IgM typically turns positive only after Day 4–5 of fever onset.",
      },
      {
        q: "How fast do I get my Dengue & Platelet report?",
        a: "Dengue and CBC fever panels run on STAT priority and arrive via WhatsApp PDF within 2–4 hours of lab receipt.",
      },
    ],
  },
  {
    slug: "malaria-test",
    code: "LAB-23",
    name: "Malaria Test",
    href: "/services/malaria-test",
    categoryId: "fever-infection",
    tagline: "Dual-method rapid antigen & MD-verified peripheral blood smear",
    shortDesc:
      "Combined Rapid Malaria Antigen (P. falciparum / P. vivax) AND thick/thin gold-standard peripheral smear microscopy for maximum parasite detection sensitivity.",
    clinicalOverview:
      "High intermittent fever with shivering chills, sweating, and severe weakness demands accurate malaria exclusion. Rather than relying solely on a rapid card, Henotic Diagnostics pairs dual-species antigen detection (HRP2/pLDH for P. falciparum & P. vivax) with manual thick-and-thin smear examination reviewed directly by our MD Pathology team.",
    specimenType: "EDTA Whole Blood",
    tubeColor: "lavender",
    fastingRequired: false,
    fastingNote: "NO fasting required — ideally collect during or soon after a fever/chills spike.",
    turnaroundTime: "2–4 Hours (STAT Rapid Priority)",
    homeCollectionAvailable: true,
    priceHint: "₹250 – ₹550",
    parametersMeasured: [
      "Malaria Rapid Antigen (P. falciparum & P. vivax)",
      "Thick Blood Smear Microscopy (High Sensitivity)",
      "Thin Blood Smear Species Confirmation",
      "Optional Add-On: CBC (Platelets & Hemoglobin)",
    ],
    whoShouldTest: [
      "Periodic high fever with intense chills/rigors followed by profuse sweating",
      "Monsoon fever evaluation or recent travel to malaria-endemic zones",
      "Unexplained jaundice, sudden drop in platelets, or severe headache with fever",
      "Follow-up smear clearance confirming successful antimalarial response",
    ],
    prepSteps: [
      "No fasting needed — notify our desk if fever/chills are active right now for optimal timing.",
      "Disclose any self-medicated antimalarials or antibiotics taken in the past week.",
      "Drink plenty of water/ORS to stay comfortable during home or center blood draw.",
    ],
    interpretationHighlights: [
      "Dual Antigen + Smear catches low-density P. vivax & P. falciparum infections cleanly.",
      "Correct species identification determines exact radical-cure treatment duration.",
      "Persistent fever after 1 negative smear may require 2–3 serial checks 12–24 hrs apart.",
    ],
    image: PATHOLOGY_IMAGES.hematologyMicroscopy,
    imageAlt: "MD pathologist inspecting stained blood smear for malaria parasites",
    serviceFaqs: [
      {
        q: "Is a single negative Malaria Test enough to rule out malaria completely?",
        a: "Usually yes with dual antigen + smear, though if chills continue strongly, doctors sometimes repeat a peripheral smear after 12–24 hours as parasite density cycles.",
      },
      {
        q: "Why include both Rapid Antigen and a Peripheral Smear?",
        a: "Rapid cards provide fast triage within minutes, while stained microscopic smears remain the gold standard for confirming live species and monitoring treatment clearance.",
      },
    ],
  },
  {
    slug: "typhoid-test",
    code: "LAB-24",
    name: "Typhoid Test",
    href: "/services/typhoid-test",
    categoryId: "fever-infection",
    tagline: "TyphiDot IgM/IgG, Widal & gold-standard Blood Culture options",
    shortDesc:
      "Modern typhoid fever diagnostics prioritizing specific TyphiDot IgM/IgG serology and Blood Culture (Days 1–7) over standalone Widal to cut false positives.",
    clinicalOverview:
      "Stepwise rising fever with headache, abdominal discomfort, coated tongue, or loose stools warrants accurate enteric-fever testing. Because traditional Widal tests produce frequent false positives in endemic Indian populations, our Typhoid Test pathway offers rapid TyphiDot IgM/IgG alongside gold-standard automated Blood Culture (preferred in Week 1) so clinicians avoid misdiagnosis.",
    specimenType: "Venous Serum / Blood Culture Bottle",
    tubeColor: "gold",
    fastingRequired: false,
    fastingNote: "NO fasting required — blood culture should ideally be drawn before starting antibiotics.",
    turnaroundTime: "3–6 Hours (TyphiDot/Widal) • 48–72 Hrs (Culture)",
    homeCollectionAvailable: true,
    priceHint: "₹300 – ₹950",
    parametersMeasured: [
      "TyphiDot IgM & IgG (Higher Early Specificity)",
      "Widal Slide / Tube Titre (O & H Antigens)",
      "Optional Gold Standard: Automated Blood Culture & Sensitivity",
      "Optional Pair: CBC (Often Low/Normal WBC & Absent Eosinophils)",
    ],
    whoShouldTest: [
      "Gradually rising persistent fever lasting 3+ days with abdominal pain or headache",
      "Suspected food-borne or water-borne enteric illness after outside meals or travel",
      "Monitoring non-responsive fever failing initial symptomatic care",
      "Differentiating typhoid clearly from dengue, malaria, and viral fevers",
    ],
    prepSteps: [
      "If your doctor advises a Blood Culture, collect the blood sample BEFORE your first antibiotic dose.",
      "Share the exact day fever began so your physician picks TyphiDot, Culture, or paired Widal accurately.",
      "No fasting necessary — continue oral fluids and electrolyte hydration freely.",
    ],
    interpretationHighlights: [
      "Blood Culture in Days 1–7 is the definitive gold standard confirming exact antibiotic sensitivity.",
      "TyphiDot IgM turns positive earlier and more specifically than a single-timepoint Widal test.",
      "A single low Widal titre in India often reflects past exposure or vaccination, not active typhoid.",
    ],
    image: PATHOLOGY_IMAGES.molecularPcr,
    imageAlt: "Automated microbiology lab running typhoid serology and blood culture testing",
    serviceFaqs: [
      {
        q: "Is TyphiDot better than the Widal Test?",
        a: "Yes — TyphiDot IgM detects early specific antibodies faster with fewer false positives than a single Widal test, though Blood Culture remains the definitive gold standard in Week 1.",
      },
      {
        q: "Can I get Dengue, Malaria, Typhoid & CBC bundled in one home draw?",
        a: "Yes — our Complete Acute Fever Panel combines all four tests through a single sterile home venipuncture with STAT 4-hour digital reporting.",
      },
    ],
  },
];

export const ALL_PATHOLOGY_SERVICES: PathologyServiceItem[] = RAW_PATHOLOGY_SERVICES.map(makeLab);

// ── SYMPTOM-TO-BLOOD-TEST TRIAGE PROFILES (6) ───────────────────────────────
export const SYMPTOM_TRIAGE_PROFILES: SymptomTriageProfile[] = [
  {
    id: "fatigue-hair",
    icon: "Zap",
    title: "Constant Fatigue, Hair Fall or Brain Fog",
    summary:
      "Uncover silent anemia, vitamin depletion, and sluggish thyroid metabolism — all fasting-free in a single morning draw.",
    recommendedSlugs: ["cbc-test", "thyroid-profile", "vitamin-d-test", "vitamin-b12-test", "iron-profile"],
    fastingSummary: "10h fast only if Iron Profile included",
    badge: "Most Booked",
  },
  {
    id: "acute-fever",
    icon: "Thermometer",
    title: "Acute High Fever, Chills or Body Ache",
    summary:
      "Rapid STAT monsoon & viral fever exclusion pinpointing platelets, dengue NS1/IgM, malaria parasites, typhoid & CRP within 4 hours.",
    recommendedSlugs: ["cbc-test", "dengue-test", "malaria-test", "typhoid-test", "infection-test"],
    fastingSummary: "No fasting • 24/7 Home Pickup",
    badge: "STAT 4-Hr TAT",
  },
  {
    id: "weight-hormone",
    icon: "Activity",
    title: "Weight Shifts, Irregular Periods or PCOS",
    summary:
      "Complete CLIA endocrinology workup linking active thyroid hormones, cycle-timed reproductive markers, and long-term sugar balance.",
    recommendedSlugs: ["thyroid-profile", "hormone-test", "hba1c-test", "diabetes-test"],
    fastingSummary: "Morning 8–10 AM slot ideal",
    badge: "CLIA Precision",
  },
  {
    id: "heart-diabetes",
    icon: "HeartPulse",
    title: "BP, Cholesterol, Sugar or Family Risk",
    summary:
      "Preventive cardiometabolic & kidney protection profiling measuring atherogenic lipids, HPLC HbA1c, eGFR, and hepatic fatty-liver strain.",
    recommendedSlugs: ["lipid-profile", "diabetes-test", "hba1c-test", "kidney-function-test", "liver-function-test"],
    fastingSummary: "10–12h overnight fast required",
    badge: "Cardiometabolic",
  },
  {
    id: "urine-digestive",
    icon: "Droplets",
    title: "Burning Urination, Acidity or GI Distress",
    summary:
      "Discreet clinical microscopy & organ chemistry isolating UTIs, kidney stones, liver bile congestion, parasites, or occult bleeding.",
    recommendedSlugs: ["urine-test", "stool-test", "liver-function-test", "kidney-function-test"],
    fastingSummary: "No fasting • Sterile cup pickup",
    badge: "Microscopy",
  },
  {
    id: "respiratory-oncology",
    icon: "ShieldCheck",
    title: "Respiratory Illness or Specialist Screening",
    summary:
      "Biosafety RT-PCR Covid clearance and serial MD-verified oncology tumor markers calibrated for hospital & specialist continuity.",
    recommendedSlugs: ["covid-test", "tumor-marker-test", "pathology-test", "blood-test"],
    fastingSummary: "No fasting • MD Verified",
    badge: "Specialist Grade",
  },
];

// ── COLOR-CODED VACUTAINER & SPECIMEN GUIDE (5) ──────────────────────────────
export const SPECIMEN_TUBE_GUIDES: SpecimenTubeGuide[] = [
  {
    id: "edta-lavender",
    capName: "Lavender Top",
    code: "K2/K3 EDTA",
    capHex: "#7c3aed",
    tests: "CBC, HbA1c (HPLC), Malaria Smear & Antigen, ESR",
    fasting: "No Fasting",
    volume: "2–3 mL whole blood",
    note: "Inverted gently 8× immediately post-draw to prevent micro-clots and false platelet drops.",
  },
  {
    id: "sst-gold",
    capName: "Gold Gel Top",
    code: "SST Clot/Gel",
    capHex: "#d97706",
    tests: "Lipid, LFT, KFT, Thyroid, Vitamins D/B12, Iron, Hormones, Tumor Markers, Dengue/Typhoid",
    fasting: "Test-Specific",
    volume: "4–5 mL serum",
    note: "Gel barrier cleanly separates pure serum after centrifugation so analytes stay rock-steady.",
  },
  {
    id: "fluoride-grey",
    capName: "Grey Top",
    code: "NaF / Oxalate",
    capHex: "#64748b",
    tests: "Fasting Blood Sugar (FBS), Post-Prandial (PPBS), Random Glucose & OGTT",
    fasting: "8–10h for FBS",
    volume: "2 mL plasma",
    note: "Sodium fluoride halts glycolysis immediately so red cells never consume sugar in transit.",
  },
  {
    id: "sterile-cup",
    capName: "Sterile Container",
    code: "Tamper-Proof",
    capHex: "#0d9488",
    tests: "Urine Routine & Microscopy, Urine Culture, Stool Routine & Occult Blood",
    fasting: "No Fasting",
    volume: "10–30 mL / 5–10 g",
    note: "Leakproof sealed cups labeled at bedside and delivered cold inside insulated carriers.",
  },
  {
    id: "vtm-swab",
    capName: "VTM Swab Vial",
    code: "Biohazard Seal",
    capHex: "#e11d48",
    tests: "Covid-19 RT-PCR, Rapid Antigen & Multiplex Respiratory PCR Panels",
    fasting: "No Food 30m",
    volume: "Flocked swab",
    note: "Triple-packed viral transport medium preserving RNA integrity en route to BSL-2 PCR bay.",
  },
];

// ── INTERACTIVE SMART LAB REPORT PREVIEWS (3) ────────────────────────────────
export const SMART_REPORT_PREVIEWS: SmartReportPreview[] = [
  {
    id: "metabolic",
    tabLabel: "Metabolic & Diabetes",
    reportTitle: "Cardiometabolic & HPLC Glycemic Summary",
    sampleId: "HDX-LAB-90482",
    panelCode: "GLU / HBA1C / LIP",
    tatBadge: "Reported in 5h 18m",
    mdReviewer: "Dr. Amulya Patil, MD (Pathology)",
    summaryNote:
      "HbA1c borders prediabetes threshold while LDL sits mildly above optimal. Lifestyle adjustment & repeat 90-day HPLC review advised with physician.",
    metrics: [
      {
        analyte: "Fasting Blood Glucose",
        value: "96",
        unit: "mg/dL",
        refRange: "70 – 99",
        status: "optimal",
        fillPct: 68,
        note: "Within normal fasting ADA band",
      },
      {
        analyte: "HbA1c (NGSP HPLC)",
        value: "5.9",
        unit: "%",
        refRange: "< 5.7",
        status: "borderline",
        fillPct: 76,
        note: "Prediabetes range (5.7–6.4%)",
      },
      {
        analyte: "LDL Cholesterol",
        value: "118",
        unit: "mg/dL",
        refRange: "< 100",
        status: "borderline",
        fillPct: 72,
        note: "Mildly above optimal target",
      },
      {
        analyte: "HDL Cholesterol",
        value: "54",
        unit: "mg/dL",
        refRange: "> 40",
        status: "optimal",
        fillPct: 80,
        note: "Healthy protective level",
      },
      {
        analyte: "Estimated GFR (eGFR)",
        value: "98",
        unit: "mL/min",
        refRange: "> 90",
        status: "optimal",
        fillPct: 92,
        note: "Normal kidney filtration",
      },
    ],
  },
  {
    id: "thyroid-vitamins",
    tabLabel: "Thyroid & Vitamins",
    reportTitle: "Endocrine & Micronutrient Vitality Profile",
    sampleId: "HDX-LAB-90517",
    panelCode: "THY / VIT-D / B12 / IRON",
    tatBadge: "Reported in 6h 40m",
    mdReviewer: "Dr. Amulya Patil, MD (Pathology)",
    summaryNote:
      "Classic fatigue & hair-fall signature: thyroid remains euthyroid, while 25-OH Vitamin D and Serum Ferritin fall below optimal stores.",
    metrics: [
      {
        analyte: "Ultra-Sensitive TSH",
        value: "2.34",
        unit: "uIU/mL",
        refRange: "0.45 – 4.50",
        status: "optimal",
        fillPct: 50,
        note: "Euthyroid balanced drive",
      },
      {
        analyte: "Free T4 (FT4)",
        value: "1.28",
        unit: "ng/dL",
        refRange: "0.89 – 1.76",
        status: "optimal",
        fillPct: 54,
        note: "Normal active thyroid level",
      },
      {
        analyte: "25-OH Vitamin D",
        value: "16.4",
        unit: "ng/mL",
        refRange: "30 – 100",
        status: "attention",
        fillPct: 24,
        note: "Deficient — discuss D3 loading",
      },
      {
        analyte: "Vitamin B12",
        value: "268",
        unit: "pg/mL",
        refRange: "211 – 946",
        status: "borderline",
        fillPct: 32,
        note: "Low-normal borderline band",
      },
      {
        analyte: "Serum Ferritin",
        value: "19.2",
        unit: "ng/mL",
        refRange: "30 – 150",
        status: "attention",
        fillPct: 22,
        note: "Depleted iron reserve store",
      },
    ],
  },
  {
    id: "acute-fever",
    tabLabel: "Acute Fever Panel",
    reportTitle: "STAT Monsoon & Acute Fever Triage Report",
    sampleId: "HDX-LAB-90601",
    panelCode: "CBC / DENG / MAL / CRP",
    tatBadge: "STAT • Reported in 2h 45m",
    mdReviewer: "Dr. Amulya Patil, MD (Pathology)",
    summaryNote:
      "Illustrative Day-3 fever pattern: Dengue NS1 positive with mild thrombocytopenia requiring oral hydration and daily serial CBC monitoring.",
    metrics: [
      {
        analyte: "Platelet Count (Verified)",
        value: "1.18",
        unit: "Lakh/uL",
        refRange: "1.50 – 4.10",
        status: "attention",
        fillPct: 34,
        note: "Smear-confirmed mild drop",
      },
      {
        analyte: "Hematocrit (PCV)",
        value: "41.2",
        unit: "%",
        refRange: "36.0 – 46.0",
        status: "optimal",
        fillPct: 58,
        note: "No hemoconcentration yet",
      },
      {
        analyte: "Dengue NS1 Antigen",
        value: "Reactive",
        unit: "CLIA",
        refRange: "Non-Reactive",
        status: "attention",
        fillPct: 88,
        note: "Early acute marker (Day 1–5)",
      },
      {
        analyte: "Malaria Dual Antigen + Smear",
        value: "Negative",
        unit: "Microscopy",
        refRange: "Negative",
        status: "optimal",
        fillPct: 12,
        note: "No parasites observed",
      },
      {
        analyte: "Quantitative CRP",
        value: "11.4",
        unit: "mg/L",
        refRange: "< 5.0",
        status: "borderline",
        fillPct: 56,
        note: "Mild acute inflammatory rise",
      },
    ],
  },
];

// ── CURATED PREVENTIVE & FEVER BUNDLES (4) ───────────────────────────────────
export const FEATURED_LAB_PACKAGES: PathologyFeaturedPackage[] = [
  {
    id: 'full-body-68',
    code: 'LAB-PKG-01',
    badge: 'Best Value',
    title: 'Essential Full-Body Preventive Panel',
    params: '68 Parameters',
    fasting: '10–12h Fasting',
    tat: 'Same Day (6–8 Hrs)',
    price: '1,499',
    offerPrice: 1499,
    mrp: '3,200',
    mrpPrice: 3200,
    savings: '1,701',
    savingsPercent: 53,
    discountBadge: '53% OFF',
    idealFor: 'Annual baseline for adults aged 21–55 (Free Home Pickup included)',
    includes: [
      'CBC (5-Part) + ESR',
      'Lipid Profile + Cardiac Ratios',
      'Liver (LFT) & Kidney (KFT) + eGFR',
      'Thyroid Profile (T3, T4, TSH)',
      'Fasting Glucose + HbA1c (HPLC)',
      'Urine Routine & Microscopy',
    ],
    imageUrl: PATHOLOGY_IMAGES.heroBiochemistry,
    imageAlt: 'Automated biochemistry analyzer line running Essential Full-Body Preventive Panel',
    bookingName: 'Essential Full-Body Preventive Panel (68 Parameters)',
    visitMode: 'home',
  },
  {
    id: 'thyroid-vitamins-42',
    code: 'LAB-PKG-02',
    badge: 'Most Popular',
    title: 'Thyroid, Vitamin & Fatigue Vitality Panel',
    params: '42 Parameters',
    fasting: '8–10h Fasting',
    tat: 'Same Day (6–10 Hrs)',
    price: '1,899',
    offerPrice: 1899,
    mrp: '3,900',
    mrpPrice: 3900,
    savings: '2,001',
    savingsPercent: 51,
    discountBadge: '51% OFF',
    idealFor: 'Hair fall, exhaustion, irregular cycles, vegetarian diets & desk workers',
    includes: [
      'Thyroid Profile (TSH, T3, T4)',
      '25-OH Vitamin D (Total)',
      'Vitamin B12 (Cobalamin)',
      'Complete Iron Profile + Ferritin',
      'CBC 5-Part Differential',
      'HbA1c (3-Month Sugar)',
    ],
    imageUrl: PATHOLOGY_IMAGES.immunoassayAnalyzer,
    imageAlt: 'Chemiluminescence immunoassay bench testing thyroid, vitamin D, B12 and ferritin',
    bookingName: 'Thyroid, Vitamin & Fatigue Vitality Panel (42 Parameters)',
    visitMode: 'home',
  },
  {
    id: 'acute-fever-stat',
    code: 'LAB-PKG-03',
    badge: 'STAT 4-Hr',
    title: 'Complete Monsoon & Acute Fever Panel',
    params: '34 Parameters',
    fasting: 'No Fasting Needed',
    tat: '2–4 Hrs Priority',
    price: '1,299',
    offerPrice: 1299,
    mrp: '2,600',
    mrpPrice: 2600,
    savings: '1,301',
    savingsPercent: 50,
    discountBadge: '50% OFF',
    idealFor: 'Sudden high fever, chills, joint pain or persistent viral illness',
    includes: [
      'CBC with Dual-Verified Platelets',
      'Dengue NS1 Antigen + IgM/IgG',
      'Malaria Antigen + Thick/Thin Smear',
      'TyphiDot IgM/IgG + Widal',
      'Quantitative CRP Marker',
      'Urine Routine & Microscopy',
    ],
    imageUrl: PATHOLOGY_IMAGES.molecularPcr,
    imageAlt: 'Biosafety molecular PCR and rapid fever panel lab bench',
    bookingName: 'Complete Monsoon & Acute Fever Panel (STAT 4-Hr)',
    visitMode: 'home',
  },
  {
    id: 'senior-85',
    code: 'LAB-PKG-04',
    badge: 'Senior Care',
    title: 'Senior Citizen Comprehensive Health Panel',
    params: '85+ Parameters',
    fasting: '10–12h Fasting',
    tat: 'Same Day (6–10 Hrs)',
    price: '2,799',
    offerPrice: 2799,
    mrp: '5,800',
    mrpPrice: 5800,
    savings: '3,001',
    savingsPercent: 52,
    discountBadge: '52% OFF',
    idealFor: 'Gentle 6:30 AM home draw tailored for parents aged 55+',
    includes: [
      'CBC, Lipid, LFT, KFT & Electrolytes',
      'Diabetes FBS + HPLC HbA1c',
      'Thyroid Profile + Vitamin D & B12',
      'Complete Iron Profile + Calcium',
      'Urine Routine + hs-CRP Risk',
      'Stool Occult Blood / Optional PSA',
    ],
    imageUrl: PATHOLOGY_IMAGES.homePhlebotomy,
    imageAlt: 'Certified phlebotomist preparing sterile morning home collection kit for seniors',
    bookingName: 'Senior Citizen Comprehensive Health Panel (85+ Parameters)',
    visitMode: 'home',
  },
];

// ── 24/7 HOME BLOOD COLLECTION WORKFLOW (4) ──────────────────────────────────
export const HOME_COLLECTION_STEPS: HomeCollectionStep[] = [
  {
    step: "01",
    title: "Book 30-Min Doorstep Slot",
    desc: "Choose morning fasting (6:30–9:30 AM) or urgent 24/7 fever collection online or via WhatsApp — live technician details shared instantly.",
    tag: "Zero Waiting Room",
  },
  {
    step: "02",
    title: "Sealed Sterile Bedside Draw",
    desc: "Uniformed phlebotomist unseals fresh single-use vacutainer needles and affixes unique 2D LIMS barcodes directly in front of you.",
    tag: "Single-Use Closed Kit",
  },
  {
    step: "03",
    title: "Cold-Chain Insulated Transit",
    desc: "Color-coded tubes ride inside phase-change insulated carriers preserving strict temperature & glycolysis limits to our automated bay.",
    tag: "2–8°C Monitored",
  },
  {
    step: "04",
    title: "MD-Verified Digital Delivery",
    desc: "Automated IQC/EQAS analysis followed by MD Pathologist authentication — structured PDF lands on WhatsApp & email the same day.",
    tag: "QR Verified PDF",
  },
];

// ── 8-POINT PRE-ANALYTICAL PREPARATION RULES ─────────────────────────────────
export const PRE_ANALYTICAL_PREP_RULES: PreAnalyticalPrepRule[] = [
  {
    code: "PREP 01",
    title: "10–12 Hour Overnight Fast",
    applies: "Lipid Profile, FBS, Iron Profile, Full-Body",
    rule: "Plain water is encouraged. Strictly skip tea, coffee, milk, juices, and mints until blood is drawn.",
    fasting: true,
  },
  {
    code: "PREP 02",
    title: "Zero Fasting Needed",
    applies: "CBC, HbA1c, Vitamin D/B12, Dengue, Covid, Urine",
    rule: "Eat normally and stay hydrated — meals do not distort red-cell counts, HbA1c, or acute infection tests.",
    fasting: false,
  },
  {
    code: "PREP 03",
    title: "Morning Thyroid Consistency",
    applies: "TSH, Thyroid Profile (T3/T4/FT4)",
    rule: "Book between 7–10 AM for circadian stability; confirm with your doctor before taking morning thyroxine.",
    fasting: false,
  },
  {
    code: "PREP 04",
    title: "48-Hr Biotin Supplement Pause",
    applies: "Thyroid, Hormones, Vitamin D/B12, Tumor Markers",
    rule: "High-dose hair/skin biotin (>5 mg) interferes with CLIA immunoassays — pause 48–72 hrs before testing.",
    fasting: false,
  },
  {
    code: "PREP 05",
    title: "Clean-Catch Midstream Urine",
    applies: "Urine Routine, Culture & Sensitivity",
    rule: "Discard the initial stream, catch the middle flow in our sterile cup, and cap firmly without touching the rim.",
    fasting: false,
  },
  {
    code: "PREP 06",
    title: "Dry Contamination-Free Stool",
    applies: "Stool Microscopy, Occult Blood, Calprotectin",
    rule: "Use the built-in scoop to collect a walnut-sized sample; keep completely free of urine or toilet water.",
    fasting: false,
  },
  {
    code: "PREP 07",
    title: "Fever Day-Window Accuracy",
    applies: "Dengue NS1/IgM, Malaria Smear, Typhoid",
    rule: "Days 1–5 call for Dengue NS1 & Blood Culture; Day 5+ favors IgM antibodies. Note exact fever onset date.",
    fasting: false,
  },
  {
    code: "PREP 08",
    title: "PSA & Tumor Marker Context",
    applies: "Total/Free PSA, CA-125, CEA, AFP",
    rule: "For PSA, avoid cycling or ejaculation for 48 hrs. Always review markers alongside imaging and prior lab trends.",
    fasting: false,
  },
];

// ── SIX-SIGMA LAB QUALITY PILLARS (4) ────────────────────────────────────────
export const SIX_SIGMA_QA_PILLARS: SixSigmaQaPillar[] = [
  {
    code: "QA 01",
    title: "Automated CLIA, HPLC & 5-Part Hematology",
    desc: "Robotic random-access biochemistry, NGSP-certified HPLC HbA1c, and laser-impedance 5-part cell counters eliminate manual pipetting variability.",
  },
  {
    code: "QA 02",
    title: "100% 2D Barcode LIMS Chain of Custody",
    desc: "Every tube receives a unique bedside barcode synced straight from analyzer to digital PDF — virtually eliminating sample transcription errors.",
  },
  {
    code: "QA 03",
    title: "Daily Internal QC + External EQAS Benchmarks",
    desc: "Multi-level Levey-Jennings control runs execute every morning before patient samples, cross-checked monthly via external national proficiency panels.",
  },
  {
    code: "QA 04",
    title: "Senior MD Pathologist Verification & Critical Alerts",
    desc: "Board-certified MD/DNB Pathologists review flagged smears, microscopy, and critical values directly — issuing immediate physician phone alerts.",
  },
];

// ── 6-STAGE LAB WALKTHROUGH ──────────────────────────────────────────────────
export const LAB_WALKTHROUGH_STAGES: LabWalkthroughStage[] = [
  {
    step: "01",
    tag: "Core Automation",
    title: "Robotic Biochemistry & Multi-Test Analyzer Bay",
    subtitle:
      "High-throughput photometric and ISE chemistry lines delivering reproducible Lipid, LFT, KFT, and electrolyte reports.",
    image: PATHOLOGY_IMAGES.heroBiochemistry,
  },
  {
    step: "02",
    tag: "24/7 Home Care",
    title: "Sterile Doorstep Phlebotomy Across Navi Mumbai & MMR",
    subtitle:
      "Polite trained phlebotomists collecting sealed vacutainers calmly at home inside insulated cold-chain carriers.",
    image: PATHOLOGY_IMAGES.homePhlebotomy,
  },
  {
    step: "03",
    tag: "MD Microscopy",
    title: "5-Part Hematology & Peripheral Smear Station",
    subtitle:
      "Every flagged platelet drop, anemia index, or suspected malaria slide gets direct MD Pathologist microscopy.",
    image: PATHOLOGY_IMAGES.hematologyMicroscopy,
  },
  {
    step: "04",
    tag: "CLIA & HPLC",
    title: "Endocrinology, Vitamin & Tumor Marker Suite",
    subtitle:
      "Ultra-sensitive chemiluminescence analyzers quantifying Thyroid, Hormones, Vitamin D/B12, Ferritin & oncology markers.",
    image: PATHOLOGY_IMAGES.immunoassayAnalyzer,
  },
  {
    step: "05",
    tag: "Biosafety PCR",
    title: "Molecular & Acute Fever Diagnostics Cabinet",
    subtitle:
      "Clean BSL-2 laminar-flow suite dedicated to Covid RT-PCR, Dengue NS1/IgM, Typhoid, and STAT infection panels.",
    image: PATHOLOGY_IMAGES.molecularPcr,
  },
  {
    step: "06",
    tag: "Cold-Chain QA",
    title: "Closed-System Tube Racking & Sample Logistics",
    subtitle:
      "EDTA lavender, SST gold, fluoride grey, sterile cups & VTM vials tracked end-to-end inside temperature-controlled packs.",
    image: PATHOLOGY_IMAGES.coldChainLogistics,
  },
];

// ── SENIOR MEDICAL LEADERSHIP (DR. AMULYA PATIL FIRST) ───────────────────────
export const PATHOLOGY_DOCTORS: PathologyDoctor[] = [
  {
    id: "dr-amulya-patil",
    name: "Dr. Amulya Patil",
    role: "Lead Consultant Pathologist & Laboratory Quality Director",
    degrees: "MBBS, MD, DNB – Pathology",
    registration: "2010/01/0129 Maharashtra Medical Council, 2010",
    experience: "15+ Years Clinical Experience",
    locationBadge: "Kharghar & Navi Mumbai",
    quote:
      "Behind every blood tube is a patient waiting for clarity. Disciplined pre-analytical cold-chain care, daily EQAS controls, and manual smear verification turn numbers into trustworthy medicine.",
    bio: "With academic associations at MGM and Dr. D. Y. Patil institutions, Dr. Amulya Patil directs Henotic Diagnostics' automated clinical pathology, biochemistry, hematology, microbiology, guided FNAC/biopsy reporting, and ISO 15189 / Six-Sigma quality governance.",
    image: "https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp",
    focus: [
      "Clinical Pathology & Hematology",
      "ISO 15189 & EQAS QA",
      "Oncology Histopathology",
      "Preventive Biomarkers",
    ],
  },
  {
    id: "dr-prathibha-patil",
    name: "Dr. Prathibha Patil",
    role: "Senior Consulting Radiologist & Clinical Governance Lead",
    degrees: "MBBS, MD, DNB – Radiodiagnosis & Clinical Governance",
    registration: "61719 Maharashtra Medical Council, 1989",
    experience: "30+ Years Clinical Experience",
    locationBadge: "Kharghar & Navi Mumbai",
    quote:
      "True diagnostic precision happens when pathology biomarkers and radiology imaging speak the same language — giving patients faster answers without fragmented hospital visits.",
    bio: "Bringing over three decades of leadership with associations including MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil oversees cross-departmental clinical governance linking lab markers with Ultrasound, Doppler, CT/MRI & molecular pathways.",
    image: "https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp",
    focus: [
      "Diagnostic Governance",
      "Lab–Imaging Correlation",
      "Ultrasound & Doppler",
      "Quality Accreditation",
    ],
  },
];

// ── VERIFIED PATIENT TESTIMONIALS (6) ────────────────────────────────────────
export const PATHOLOGY_TESTIMONIALS: PathologyTestimonial[] = [
  {
    id: 1,
    name: "Amit Deshmukh",
    service: "24/7 Home Blood Collection (Senior Care)",
    quote:
      "The phlebotomist arrived right at 7:00 AM for my parents' senior citizen blood panels. Sealed sterile kits unboxed right before us, painless draw, and complete QR-verified PDFs by early afternoon.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp",
    rating: 5,
  },
  {
    id: 2,
    name: "Sneha Patil",
    service: "Thyroid Profile, Vitamin D & B12",
    quote:
      "Finally understood why I felt exhausted for months — Vitamin D and Ferritin were severely low while my TSH stayed normal. Smart color-coded report made reviewing everything with my doctor effortless.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp",
    rating: 5,
  },
  {
    id: 3,
    name: "Rahul Mehta",
    service: "Acute Fever Panel (Dengue NS1 + CBC)",
    quote:
      "Booked urgent home blood collection during high monsoon fever at 10 PM. Report with smear-verified platelets and Dengue NS1 hit WhatsApp in under 3 hours — saved us an anxious hospital run.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp",
    rating: 5,
  },
  {
    id: 4,
    name: "Priya Sharma",
    service: "Essential Full-Body Preventive Panel (68)",
    quote:
      "Single gentle needle prick covered CBC, Lipid, LFT, KFT, Thyroid, HbA1c, and urine pickup cleanly. Transparent pricing, GST receipt ready for 80D claim, and zero crowding.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp",
    rating: 5,
  },
  {
    id: 5,
    name: "Neha Kulkarni",
    service: "Pregnancy & Family Blood Tests",
    quote:
      "We rely on Henotic for our kids' CBC/infection tests and my antenatal thyroid and sugar checks. Gentle phlebotomists, spotless cold-chain kit, and dependable timing every single time.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp",
    rating: 5,
  },
  {
    id: 6,
    name: "Suresh Iyer",
    service: "Lipid, HbA1c (HPLC) & Kidney Function",
    quote:
      "Best-in-class diabetes and heart-risk tracking in Kharghar. Consistent NGSP HPLC HbA1c readings give my diabetologist complete confidence when fine-tuning medications.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp",
    rating: 5,
  },
];

// ── 12 COMPREHENSIVE PATHOLOGY FAQS ──────────────────────────────────────────
export const PATHOLOGY_FAQS = [
  {
    q: "Which blood tests require fasting and which do not?",
    a: "Fasting (10–12 hrs overnight, plain water allowed) is required for Lipid Profile, Fasting Blood Sugar (FBS), Iron Profile, and full-body preventive packages containing them. CBC, HbA1c, Thyroid, Vitamin D, Vitamin B12, LFT, KFT, Dengue, Malaria, Typhoid, Covid, Urine, Stool, and Tumor Markers do NOT require strict fasting.",
  },
  {
    q: "Is 24/7 home blood collection available across Kharghar, Navi Mumbai & Mumbai?",
    a: "Yes — our uniformed, trained phlebotomists serve Kharghar, Panvel, Kamothe, Kalamboli, CBD Belapur, Seawoods, Nerul, Vashi, Airoli, Thane, South Mumbai, and Western suburbs 24/7 using sterile single-use vacutainers and cold-chain carriers.",
  },
  {
    q: "How fast will I receive my blood and pathology lab reports?",
    a: "STAT fever tests (CBC, Dengue NS1/IgM, Malaria Smear, CRP) are shared within 2–4 hours. Routine blood tests (Lipid, LFT, KFT, HbA1c, Thyroid, Vitamins, Iron, Urine, Stool) arrive same day within 4–8 hours. RT-PCR takes 6–12 hours; urine/blood cultures take 48–72 hours; biopsy histopathology takes 3–5 days.",
  },
  {
    q: "How does Henotic Diagnostics guarantee lab accuracy and prevent sample mix-ups?",
    a: "Every sample gets a unique 2D LIMS barcode at bedside synced directly to our automated analyzers — eliminating manual typing. We run daily multi-level Internal QC (IQC), monthly external EQAS benchmarking, and MD Pathologist manual smear verification on every flagged alert.",
  },
  {
    q: "When should I book Dengue NS1 vs Dengue IgM during fever?",
    a: "Dengue NS1 Antigen detects the virus directly during Days 1–5 of fever onset. Dengue IgM antibodies typically rise from Day 5 onward. If unsure of your fever window, booking the combined Dengue NS1 + IgM + IgG + CBC panel covers both early and late stages cleanly.",
  },
  {
    q: "Why is TyphiDot or Blood Culture preferred over a standalone Widal test?",
    a: "Standalone Widal tests often produce false positives in endemic regions due to prior exposure or vaccination. TyphiDot IgM provides sharper early specificity, while automated Blood Culture (ideal in Days 1–7 before antibiotics) remains the gold standard for confirmed typhoid diagnosis.",
  },
  {
    q: "Should I pause biotin supplements or thyroid tablets before my blood test?",
    a: "Yes — pause high-dose biotin (>5 mg in hair, skin & nail gummies) for 48–72 hours prior to Thyroid, Hormone, Vitamin D/B12, or Tumor Marker tests as biotin interferes with CLIA assays. For morning levothyroxine pills, check with your doctor whether to take the tablet right after your draw.",
  },
  {
    q: "Can I drink plain water while fasting for a Lipid or Blood Sugar test?",
    a: "Yes — plain water is strongly encouraged. It keeps you comfortable and hydrated, helping veins stay full for an easy single-prick collection without altering cholesterol or glucose values.",
  },
  {
    q: "Does an elevated Tumor Marker Test automatically confirm cancer?",
    a: "No — markers like PSA, CA-125, CEA, AFP, and CA 19-9 can rise in benign inflammation, cysts, infections, or liver conditions. Always interpret tumor markers alongside your ordering specialist, imaging (Ultrasound/CT/MRI), and serial trend comparisons.",
  },
  {
    q: "How do I collect a clean-catch Urine or Stool sample correctly at home?",
    a: "Always use our sterile screw-cap containers. For urine, discard the first drops, collect the middle stream cleanly, and cap tightly. For stool, use the built-in scoop to collect a walnut-sized portion completely free of urine or toilet water. Send promptly or hand off to our phlebotomist.",
  },
  {
    q: "Are online WhatsApp PDF lab reports valid for doctors, hospitals & 80D tax claims?",
    a: "Yes — every PDF report carries MMC-registered MD Pathologist digital signatures, QR authentication, analyzer method details, and reference ranges accepted by specialists and hospitals. Itemized GST invoices are issued for corporate and Section 80D preventive health deductions.",
  },
  {
    q: "Can I combine my blood tests with an Ultrasound, Doppler or X-Ray in one visit?",
    a: "Yes — our flagship Kharghar hub coordinates your morning fasting blood draw straight into your imaging appointment so you complete both pathology and radiology seamlessly in one trip.",
  },
];

// ── CROSS-ECOSYSTEM HUB INTERLINKS (5) ───────────────────────────────────────
export const CROSS_ECOSYSTEM_HUBS: CrossEcosystemHub[] = [
  {
    label: 'Diagnostic Services Hub (5 Pillars)',
    href: '/services/diagnostic-services',
    desc: 'Unified multi-specialty radiology, pathology, home care & preventive center',
  },
  {
    label: 'Health Checkups & Screening (9 Pillars)',
    href: '/services/health-checkups',
    desc: 'Full Body, Master, Executive, Senior, Corporate, Women & Men checkups',
  },
  {
    label: 'Ultrasound & Sonography (34 Scans)',
    href: '/services/ultrasound-sonography',
    desc: 'Whole Abdomen, KUB, Thyroid, Breast, MSK & Guided FNAC',
  },
  {
    label: 'Pregnancy & Fetal Medicine (30 Scans)',
    href: '/services/pregnancy-fetal-medicine',
    desc: 'NT Scan, Anomaly Level 2, Fetal Echo, Growth & BPP (PCPNDT Form F)',
  },
  {
    label: 'Color Doppler & Vascular (21 Studies)',
    href: '/services/doppler-studies',
    desc: 'Carotid, Renal, DVT, Arterial/Venous & Obstetric Doppler',
  },
  {
    label: 'Allergy Testing & Specific IgE',
    href: '/services/allergy-testing',
    desc: '200+ allergen Specific IgE blood panels for food, drug & inhalant triggers',
  },
  {
    label: 'Liquid Biopsy & Oncology NGS',
    href: '/services/liquid-biopsy',
    desc: 'CAP/CLIA ctDNA molecular oncology, MRD & 500+ gene CGP panels',
  },
  {
    label: 'Genetic Testing & WES Hub',
    href: '/services/genetic-testing',
    desc: 'Whole Exome Sequencing, Trio WES, CES, Prenatal WES & WES + mtDNA',
  },
];

// ── AUTHORITATIVE CLINICAL REFERENCES (4) ────────────────────────────────────
export const PATHOLOGY_REFERENCES: PathologyReference[] = [
  {
    org: "NABL / ISO 15189:2022",
    title: "Medical Laboratories — Requirements for Quality and Competence",
    note: "Framework governing pre-analytical cold chain, IQC/EQAS proficiency, and MD reporting rigor.",
  },
  {
    org: "ICMR & WHO Guidelines",
    title: "Acute Febrile Illness & Biosafety RT-PCR Diagnostic Standards",
    note: "Day-window algorithms for Dengue NS1/IgM, Malaria microscopy, Typhoid & SARS-CoV-2 testing.",
  },
  {
    org: "ADA Standards of Care",
    title: "NGSP-Certified HPLC HbA1c & Venous Glucose Cutoffs",
    note: "Standardized diabetes & prediabetes reference ranges and fluoride plasma handling rules.",
  },
  {
    org: "ATA Laboratory Guidance",
    title: "Thyroid Function Assay Precision & Biotin Interference Advisory",
    note: "Third-generation TSH interpretation, pregnancy trimester targets & supplement pause protocols.",
  },
];

// ── JSON-LD STRUCTURED DATA ──────────────────────────────────────────────────
export const PATHOLOGY_HUB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Henotic Diagnostics — Pathology Lab & Blood Tests",
  url: `${PATHOLOGY_LIVE_SITE_ORIGIN}/services/pathology-lab-tests/blood-test`,
  telephone: PATHOLOGY_PHONE_DISPLAY,
  medicalSpecialty: ["Pathology", "ClinicalPathology", "Hematology"],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Second floor, Millennium Empire, Business Park, Plot No 47, D Mart Rd, Sector 15, Kharghar",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "410210",
    addressCountry: "IN",
  },
  availableService: ALL_PATHOLOGY_SERVICES.map((s) => ({
    "@type": "MedicalTest",
    name: s.name,
    url: `${PATHOLOGY_LIVE_SITE_ORIGIN}${s.href}`,
    description: s.shortDesc,
  })),
};

export function buildPathologyServiceJsonLd(service: PathologyServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalTest",
    name: `${service.name} — Henotic Diagnostics`,
    url: `${PATHOLOGY_LIVE_SITE_ORIGIN}${service.href}`,
    description: service.clinicalOverview,
    usedToDiagnose: service.whoShouldTest.join("; "),
    preparation: service.fastingNote,
    affectedBy: service.prepSteps.join(" "),
    provider: {
      "@type": "MedicalClinic",
      name: "Henotic Diagnostics",
      telephone: PATHOLOGY_PHONE_DISPLAY,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kharghar, Navi Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "410210",
        addressCountry: "IN",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${PATHOLOGY_LIVE_SITE_ORIGIN}${service.href}`,
    },
  };
}