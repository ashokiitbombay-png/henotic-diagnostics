import type {
  CrossEcosystemHub,
  DepartmentExplorerTab,
  DiagnosticChecklistItem,
  DiagnosticComparisonRow,
  DiagnosticFeaturedPackage,
  DiagnosticPillarGroup,
  DiagnosticPrepGuide,
  DiagnosticQualityPillar,
  DiagnosticReference,
  DiagnosticServiceItem,
  DiagnosticTestimonial,
  DiagnosticTriageScenario,
  DiagnosticWorkflowStep,
  FacilityWalkthroughStage,
  InstitutionalDoctor,
  SampleInstitutionalReport,
} from './types';

export const DIAGNOSTIC_PHONE_DISPLAY = '088793 27184';
export const DIAGNOSTIC_PHONE_HREF = 'tel:+918879327184';
export const DIAGNOSTIC_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const DIAGNOSTIC_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=10523291994997553402';
export const DIAGNOSTIC_GBP_PROFILE_URL = 'https://share.google/3vG7yE2b6Q2r9pX5a';

export const DIAGNOSTIC_BOOKING_TIME_SLOT_GROUPS = [
  {
    label: 'Morning Fasting (06:30 AM – 11:30 AM)',
    slots: ['06:30 AM', '07:30 AM', '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM'],
  },
  {
    label: 'Afternoon (12:00 PM – 04:30 PM)',
    slots: ['12:30 PM', '01:30 PM', '02:30 PM', '03:30 PM', '04:15 PM'],
  },
  {
    label: 'Evening (04:30 PM – 08:30 PM)',
    slots: ['04:45 PM', '05:30 PM', '06:15 PM', '07:00 PM', '08:00 PM'],
  },
];

/**
 * Resolves any local `/images/diagnostics/*.jpg` or CDN image URL to a fully-qualified
 * HTTPS URL for OpenGraph, Twitter Cards, Schema.org JSON-LD, and XML image sitemaps.
 */
export function toAbsoluteDiagnosticImageUrl(url: string): string {
  if (!url) return `${DIAGNOSTIC_LIVE_SITE_ORIGIN}/images/diagnostics/hero-flagship-center.jpg`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${DIAGNOSTIC_LIVE_SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

// 6 Bespoke generated clinical images stored in /public/images/diagnostics/
export const DIAGNOSTIC_IMAGES = {
  flagshipAtrium: "/images/diagnostics/hero-flagship-center.jpg",
  radiologyMriCt: "/images/diagnostics/advanced-radiology-mri-ct.jpg",
  ultrasoundRoom: "/images/diagnostics/digital-ultrasound-imaging.jpg",
  pathologyLab: "/images/diagnostics/automated-pathology-lab.jpg",
  homeCollection: "/images/diagnostics/home-blood-collection-care.jpg",
  mdBoard: "/images/diagnostics/multidisciplinary-md-board.jpg",
};

export const DIAGNOSTIC_PILLARS: DiagnosticPillarGroup[] = [
  {
    id: "flagship-hub",
    code: "PILLAR 01",
    shortLabel: "Flagship Diagnostic Hub (3)",
    title: "Multi-Specialty Diagnostic Center & Clinical Ecosystem",
    tagline: "Radiology, pathology, genomics & preventive care under one roof",
    overview:
      "Henotic Diagnostics unites high-definition radiology, automated NABL/ISO/CAP-aligned pathology, molecular oncology (NGS), and 24/7 home phlebotomy inside one coordinated diagnostic ecosystem — eliminating fragmented clinic visits.",
    qualityBadge: "NABL • ISO • CAP • AERB • PCPNDT",
    clinicalScope: [
      "Unified PACS + LIMS patient record across imaging & blood labs",
      "Same-day MD-verified digital reports on WhatsApp, email & print",
      "24/7 home blood collection across Kharghar, Navi Mumbai & MMR",
    ],
    bannerImage: DIAGNOSTIC_IMAGES.flagshipAtrium,
    bannerAlt: "Sunlit reception atrium of Henotic Diagnostics flagship center",
    accentBadge: "bg-amber-400/20 text-amber-200 border-amber-300/35",
  },
  {
    id: "radiology-imaging",
    code: "PILLAR 02",
    shortLabel: "Radiology & Imaging (5)",
    title: "Radiology Center & Multi-Modality Medical Imaging",
    tagline: "Digital X-Ray, Ultrasound, Color Doppler, CT, MRI & PET-CT",
    overview:
      "Comprehensive anatomical and functional imaging overseen by senior MD/DNB Radiologists — pairing low-dose radiation governance (AERB & ALARA) with wide-bore comfort, private suites, and female radiologist availability.",
    qualityBadge: "AERB & PCPNDT Compliant Imaging",
    clinicalScope: [
      "34+ Ultrasound scans, 30+ Obstetric & 21+ Color Doppler studies",
      "Digital X-Ray, CT, MRI, Mammography & Oncology PET-CT pathways",
      "Subspecialty MD sign-off with urgent critical-finding alerts",
    ],
    bannerImage: DIAGNOSTIC_IMAGES.radiologyMriCt,
    bannerAlt: "Modern wide-bore MRI and CT radiology imaging suite",
    accentBadge: "bg-emerald-400/20 text-emerald-200 border-emerald-300/35",
  },
  {
    id: "pathology-lab",
    code: "PILLAR 03",
    shortLabel: "Pathology & Blood Lab (2)",
    title: "Automated Pathology & Clinical Diagnostic Laboratory",
    tagline: "Six-Sigma precision blood, hormone, biopsy & molecular testing",
    overview:
      "High-throughput automated biochemistry, immunoassay, hematology, microbiology, histopathology, and NGS genomics running daily internal QC and external EQAS proficiency checks under ISO 15189 standards.",
    qualityBadge: "ISO 15189 • EQAS Benchmarked",
    clinicalScope: [
      "Barcode-tracked LIMS chain of custody from draw to sign-off",
      "Same-day routine blood profiles (CBC, HbA1c, Thyroid, LFT, KFT)",
      "On-site histopathology, cytology (FNAC) & liquid biopsy coordination",
    ],
    bannerImage: DIAGNOSTIC_IMAGES.pathologyLab,
    bannerAlt: "Automated clinical pathology and biochemistry laboratory",
    accentBadge: "bg-teal-400/20 text-teal-200 border-teal-300/35",
  },
];

const DIAGNOSTIC_PILLAR_OWNERSHIP: Record<string, string> = {
  "diagnostic-center": "diagnostic-center",
  "medical-diagnostics": "diagnostic-center",
  "radiology-center": "radiology-center",
  "radiology-services": "radiology-center",
  "medical-imaging-center": "medical-imaging-center",
  "diagnostic-imaging": "medical-imaging-center",
  "medical-imaging": "medical-imaging-center",
  "pathology-lab": "pathology-lab",
  "diagnostic-lab": "diagnostic-lab",
  "diagnostic-services": "diagnostic-center"
};

const makeDx = (
  item: Omit<DiagnosticServiceItem, "id" | "href" | "pillarSlug" | "canonicalUrl">
): DiagnosticServiceItem => {
  const pillarSlug = DIAGNOSTIC_PILLAR_OWNERSHIP[item.slug] || 'diagnostic-center';
  const href = item.slug === 'diagnostic-services'
    ? '/services/diagnostic-services'
    : `/services/diagnostic-services/${pillarSlug}`;
  return {
    ...item,
    id: item.slug,
    pillarSlug,
    href,
    canonicalUrl: `${DIAGNOSTIC_LIVE_SITE_ORIGIN}${href}`,
  };
};

// ALL 10 EXACT DIAGNOSTIC SERVICES KEYWORDS & EXACT /services/<slug> PATHS
export const ALL_DIAGNOSTIC_SERVICES: DiagnosticServiceItem[] = [
  // ── PILLAR 01: FLAGSHIP DIAGNOSTIC HUB (3) ───────────────────────────────
  makeDx({
    slug: "diagnostic-center",
    code: "DX-01",
    name: "Diagnostic Center",
    pillarId: "flagship-hub",
    departmentScope: "Imaging + Pathology + Cardiac + NGS",
    accreditationTag: "NABL / ISO / CAP-Aligned",
    tagline: "Full-service flagship diagnostic center in Kharghar & Navi Mumbai",
    summary:
      "Trusted one-stop Diagnostic Center delivering radiology imaging, automated blood pathology, preventive full-body checkups, pregnancy & Doppler scans, cardiac evaluations, and molecular genomics with same-day MD-verified reporting.",
    clinicalDetail:
      "At Millennium Empire Business Park, Sector 15, Kharghar, Henotic Diagnostics eliminates multi-clinic travel by uniting walk-in imaging suites, a gleaming automated pathology lab, private maternal-fetal rooms, and 24/7 home blood collection under a single digitally integrated PACS + LIMS record.",
    qualityGovernance:
      "Every diagnostic pathway runs under ISO 15189 medical laboratory quality rules, Six Sigma error prevention, AERB radiation safety, and statutory PCPNDT compliance — audited by senior MD Radiologists and Pathologists.",
    coreCapabilities: [
      "Ultrasound, Color Doppler & Pregnancy Suites",
      "MRI, CT Scan, Digital X-Ray & PET-CT",
      "Automated Blood, Hormone & Tumor Marker Lab",
      "Full-Body Executive & Senior Health Checkups",
      "Guided FNAC, Core Biopsy & Molecular NGS",
    ],
    keyUseCases: [
      "Single-visit physician referral workups",
      "Annual family & corporate health checkups",
      "Emergency DVT, fever, cardiac & acute pain triage",
      "Coordinated oncology & chronic-disease tracking",
    ],
    technologyStack:
      "GE Voluson & Philips EPIQ Class Ultrasound • Wide-Bore MRI/CT • Automated Biochemistry & LIMS • Digital PACS",
    accessTag: "24/7 Home + Walk-In",
    prepInstructions:
      "Fasting (10–12h) is required for lipid/sugar blood panels; 6–8h fast for abdominal ultrasound. Many routine & urgent scans need zero prep — call 08879327184 to confirm before visiting.",
    tat: "20 min – Same Day",
    priceRange: "₹350 – ₹15,000+",
    popular: true,
    imageUrl: DIAGNOSTIC_IMAGES.flagshipAtrium,
    serviceFaqs: [
      {
        q: "What makes Henotic Diagnostics a full-service Diagnostic Center?",
        a: "We unite radiology imaging (Ultrasound, Doppler, X-Ray, CT, MRI, PET-CT), automated pathology labs, preventive health checkups, guided biopsies, and genomic NGS under one roof in Sector 15, Kharghar — plus 24/7 home blood collection.",
      },
      {
        q: "Are your reports accepted by major hospitals and specialists?",
        a: "Yes — all reports follow NABL/ISO/CAP-aligned QC standards and carry dual digital signatures from experienced MMC-registered MD Radiologists and Pathologists.",
      },
      {
        q: "Can I combine blood tests and ultrasound in a single appointment?",
        a: "Yes! Our desk coordinates fasting blood draws immediately upon arrival followed directly by your abdominal, pelvic, or preventive imaging slot.",
      },
    ],
  }),
  makeDx({
    slug: "diagnostic-services",
    code: "DX-06",
    name: "Diagnostic Services",
    pillarId: "flagship-hub",
    departmentScope: "End-to-End Clinical Testing",
    accreditationTag: "ISO 15189 Aligned",
    tagline: "Comprehensive routine, specialist & preventive diagnostic services",
    summary:
      "Complete clinical Diagnostic Services spanning pathology blood panels, high-resolution ultrasound, Color Doppler, cross-sectional CT/MRI imaging, preventive wellness packages, allergy testing, and precision oncology.",
    clinicalDetail:
      "Whether managing diabetes, thyroid health, fertility, pregnancy, acute infections, joint injury, or cancer screening, our coordinated diagnostic services deliver clinician-ready evidence rapidly — paired with transparent upfront pricing and GST-compliant invoices.",
    qualityGovernance:
      "Standardized SOPs govern every touchpoint: gentle phlebotomy, barcode accessioning, calibrated multi-vendor analyzers, EQAS external benchmarking, and dual specialist review before WhatsApp/PDF release.",
    coreCapabilities: [
      "Routine & Specialized Blood/Urine Pathology",
      "General, Small-Parts & MSK Ultrasound",
      "Pregnancy, NT, Anomaly & Fetal Medicine Scans",
      "Vascular & Obstetric Color Doppler Studies",
      "Liquid Biopsy NGS & Whole Exome Genomics",
    ],
    keyUseCases: [
      "Chronic care monitoring (DM, HTN, CKD, Thyroid)",
      "Pre-surgical fitness & anesthesia clearance",
      "Infectious fever panels & urgent triage",
      "Preventive executive & women's wellness",
    ],
    technologyStack:
      "Integrated LIMS + PACS Ecosystem • Automated Barcode Tracking • Multi-Modality Radiology & Lab Suites",
    accessTag: "24/7 Home + Walk-In",
    prepInstructions:
      "Our booking desk confirms exact fasting, hydration, or medication guidance immediately when you book via phone (08879327184) or WhatsApp.",
    tat: "Same-Day Routine",
    priceRange: "₹250 – ₹12,000+",
    popular: true,
    imageUrl: DIAGNOSTIC_IMAGES.homeCollection,
    serviceFaqs: [
      {
        q: "Do you offer 24/7 home sample collection for blood Diagnostic Services?",
        a: "Yes — trained, gloved phlebotomists provide temperature-controlled home collection across Kharghar, Panvel, Kamothe, CBD Belapur, Nerul, Vashi, Thane, and Mumbai.",
      },
      {
        q: "How are reports delivered to patients and doctors?",
        a: "Reports are sent directly as encrypted digital PDFs via WhatsApp and email, with optional crisp printed dossiers ready for pickup at our Kharghar desk.",
      },
      {
        q: "Are corporate, senior citizen & GST receipts supported?",
        a: "Yes — we accept UPI, cards, net banking, and cash, and issue itemized GST-compliant diagnostic invoices suitable for health-checkup reimbursements.",
      },
    ],
  }),
  makeDx({
    slug: "medical-diagnostics",
    code: "DX-07",
    name: "Medical Diagnostics",
    pillarId: "flagship-hub",
    departmentScope: "Evidence-Based Diagnostics",
    accreditationTag: "CAP / NABL Aligned",
    tagline: "Clinician-trusted medical diagnostics uniting labs, imaging & DNA",
    summary:
      "Precision Medical Diagnostics designed for physicians, hospitals, and families — bridging routine biochemistry, advanced histopathology, high-resolution radiology, Doppler hemodynamics, and next-generation sequencing.",
    clinicalDetail:
      "Modern clinical decisions rely on connecting the dots across specialties. When a thyroid panel flags abnormal TSH, we coordinate TI-RADS ultrasound and guided FNAC seamlessly; when D-dimer rises, urgent DVT Doppler happens the same afternoon.",
    qualityGovernance:
      "MD-governed critical-value escalation immediately alerts referring physicians whenever acute abnormalities appear (e.g., critical troponin/potassium, acute DVT, ectopic pregnancy, or abnormal Doppler).",
    coreCapabilities: [
      "Integrated Lab + Radiology Correlation",
      "Critical-Value Immediate Physician Alerts",
      "Histopathology, Cytology & IHC Biomarkers",
      "Advanced Cardiac, Renal & Metabolic Panels",
      "Molecular Oncology & Hereditary Genetics",
    ],
    keyUseCases: [
      "Complex diagnostic puzzles needing multi-test workup",
      "Second-opinion imaging & pathology correlation",
      "Hospital inpatient/outpatient referral support",
      "Early cancer screening & precision staging",
    ],
    technologyStack:
      "Automated Immunoassay & Chemistry • Multi-Frequency Imaging • Digital Pathology & NGS Pipelines",
    accessTag: "Integrated Care",
    prepInstructions:
      "Bring prior prescriptions, discharge summaries, and earlier scans/labs so our MD specialists can perform longitudinal trend correlation.",
    tat: "Same-Day Core • 1–14d Adv.",
    priceRange: "Transparent Packages",
    imageUrl: DIAGNOSTIC_IMAGES.mdBoard,
    serviceFaqs: [
      {
        q: "How does integrated Medical Diagnostics save time?",
        a: "Instead of visiting one center for blood tests, another for ultrasound, and a third for specialist review, all records live in one unified system for faster diagnosis.",
      },
      {
        q: "Can doctors speak directly with your MD radiologist or pathologist?",
        a: "Yes — direct peer-to-peer clinical consultation is always available for urgent findings, biopsy correlation, and complex referrals.",
      },
      {
        q: "Do you handle specialized molecular and cancer tests too?",
        a: "Yes — our ecosystem includes Liquid Biopsy NGS, Whole Exome Sequencing, PET-CT staging referrals, and ultrasound-guided core biopsies.",
      },
    ],
  }),

  // ── PILLAR 02: RADIOLOGY & MEDICAL IMAGING WING (5) ──────────────────────
  makeDx({
    slug: "medical-imaging-center",
    code: "DX-02",
    name: "Medical Imaging Center",
    pillarId: "radiology-imaging",
    departmentScope: "Full-Spectrum Imaging Suites",
    accreditationTag: "AERB / PCPNDT Certified",
    tagline: "Calm, high-definition digital imaging suites built for accuracy",
    summary:
      "Modern Medical Imaging Center equipped with wide-bore comfort radiology suites, high-resolution ultrasound & Color Doppler consoles, digital X-ray, mammography coordination, and interventional guidance.",
    clinicalDetail:
      "Designed around patient dignity and image clarity, our suites feature soft architectural lighting, elevator & wheelchair accessibility, private changing rooms, warmed acoustic gel, and quiet wide-bore environments minimizing anxiety and claustrophobia.",
    qualityGovernance:
      "Strict radiation-dose optimization (AERB & ALARA), daily phantom calibration checks, permanent encrypted PACS archival for side-by-side comparison, and subspecialty MD Radiologist sign-off.",
    coreCapabilities: [
      "34+ Diagnostic & Small-Parts Ultrasounds",
      "30+ Pregnancy, NT, Anomaly & Fetal Echo Scans",
      "21+ Vascular & Obstetric Color Doppler Studies",
      "Digital X-Ray, Wide-Bore CT & MRI Access",
      "Ultrasound-Guided FNAC & Core Needle Biopsy",
    ],
    keyUseCases: [
      "Same-day physician-referred imaging",
      "Claustrophobia-friendly patient experience",
      "Serial follow-up with PACS prior comparisons",
      "Women's private breast, pelvic & prenatal care",
    ],
    technologyStack:
      "Wide-Bore CT/MRI Suites • Digital DR X-Ray • GE Voluson / Philips EPIQ Ultrasound • Encrypted PACS",
    accessTag: "Walk-In Imaging Suite",
    prepInstructions:
      "Prep varies by modality: metal removal for MRI, 6–8h fast for abdominal ultrasound/contrast CT, photo ID for pregnancy scans. Confirm exact instructions at booking.",
    tat: "20–45 min (USG) / Same Day",
    priceRange: "₹450 – ₹12,500+",
    popular: true,
    imageUrl: DIAGNOSTIC_IMAGES.radiologyMriCt,
    serviceFaqs: [
      {
        q: "Are your Medical Imaging Center suites wheelchair-friendly?",
        a: "Yes — elevator access, wide doorways, and attentive staff support senior citizens, expectant mothers, and patients with limited mobility.",
      },
      {
        q: "How are past scans compared during follow-up visits?",
        a: "Every study is archived digitally in our secure PACS system so our radiologists measure exact millimeter changes in nodules, cysts, stones, or plaques over time.",
      },
      {
        q: "Is a female radiologist available for sensitive imaging exams?",
        a: "Yes — please request a female radiologist or chaperone when booking Breast, Axilla, Pelvic, TVS, or Obstetric scans.",
      },
    ],
  }),
  makeDx({
    slug: "radiology-center",
    code: "DX-03",
    name: "Radiology Center",
    pillarId: "radiology-imaging",
    departmentScope: "MD-Led Subspecialty Radiology",
    accreditationTag: "AERB / PCPNDT Compliant",
    tagline: "Senior MD/DNB Radiologists delivering subspecialty clarity",
    summary:
      "Accredited Radiology Center offering general & obstetric ultrasound, Color Doppler, digital X-Ray, CT, MRI, DEXA, mammography, and image-guided biopsies — signed rapidly by senior MMC-registered radiologists.",
    clinicalDetail:
      "Equipment is only half the story — diagnostic accuracy depends on the radiologist reading the image. Every report uses globally recognized structured lexicons (ACR TI-RADS, ACR BI-RADS, SRU/NASCET, ISUOG, FMF UK) so referring specialists get instant clarity.",
    qualityGovernance:
      "100% adherence to AERB radiation shielding audits, dose-length monitoring, PCPNDT Form F compliance, and urgent direct physician calls for acute trauma, DVT, stroke, or obstetric alerts.",
    coreCapabilities: [
      "ACR TI-RADS & BI-RADS Small-Parts Scoring",
      "Musculoskeletal (MSK) & Dynamic Tendon Scans",
      "Neuro, Spine, Chest & Abdominal CT / MRI",
      "Urgent DVT, Carotid & Renal Color Doppler",
      "Real-Time Guided FNAC & Core Biopsies",
    ],
    keyUseCases: [
      "Orthopedic injury, fracture & joint evaluation",
      "Stroke/neuro, chest & abdominal diagnostics",
      "Cancer staging & biopsy targeting",
      "Second-opinion radiology film/CD reviews",
    ],
    technologyStack:
      "Multi-Modality Digital DR, Ultrasound, Doppler, CT & MRI • Structured Reporting Workstations",
    accessTag: "Walk-In Imaging Suite",
    prepInstructions:
      "Bring signed doctor prescription, prior X-ray/CT/MRI films or CDs, and recent creatinine report if contrast CT/MRI is ordered.",
    tat: "20–60 min / Same Day",
    priceRange: "₹450 – ₹14,500+",
    imageUrl: DIAGNOSTIC_IMAGES.ultrasoundRoom,
    serviceFaqs: [
      {
        q: "Can I walk into the Radiology Center for urgent X-Ray or Ultrasound?",
        a: "Yes — we reserve daily rapid-triage slots for urgent fractures, chest X-rays, kidney colic, reduced fetal movements, and suspected DVT.",
      },
      {
        q: "Do you provide digital imaging links alongside printed plates?",
        a: "Yes — printed diagnostic plates/films plus shareable digital PDF reports are sent promptly via WhatsApp and email.",
      },
      {
        q: "Do I need a doctor's prescription for CT, X-Ray, or pregnancy scans?",
        a: "Yes — prescriptions are required for ionizing radiation studies (AERB) and legally mandatory for obstetric ultrasound (PCPNDT Act).",
      },
    ],
  }),
  makeDx({
    slug: "diagnostic-imaging",
    code: "DX-08",
    name: "Diagnostic Imaging",
    pillarId: "radiology-imaging",
    departmentScope: "Cross-Modality Diagnosis",
    accreditationTag: "ALARA Safety Protocol",
    tagline: "First-line & advanced diagnostic imaging tailored to symptoms",
    summary:
      "Precision Diagnostic Imaging matching every symptom to the safest, most informative modality — prioritizing radiation-free ultrasound & Doppler first, backed by low-dose Digital X-Ray, CT, and wide-bore MRI.",
    clinicalDetail:
      "Choosing the right imaging test avoids unnecessary cost, radiation, or delay. Our clinical desk and MD Radiologists verify referral suitability (e.g., creatinine check prior to contrast, non-metal check prior to MRI, fasting vs full-bladder prep for USG).",
    qualityGovernance:
      "Peer-reviewed protocol matching ensures pediatric, obstetric, and CKD patients receive optimal non-contrast / radiation-free pathways whenever clinically equivalent.",
    coreCapabilities: [
      "Radiation-Free Ultrasound & Color Doppler",
      "Low-Dose Digital Radiography (X-Ray)",
      "High-Resolution CT & Wide-Bore MRI",
      "Women's Imaging (BI-RADS / TVS / Prenatal)",
      "Interventional Image-Guided Sampling",
    ],
    keyUseCases: [
      "Abdominal pain, gallstones & kidney stones",
      "Sports injury, back pain & arthritis imaging",
      "Thyroid, breast & neck lump characterization",
      "Unexplained fever, chest cough & trauma",
    ],
    technologyStack:
      "DR Flat-Panel X-Ray • Multi-Frequency Linear/Curvilinear USG • Spectral Doppler • CT/MRI Workstations",
    accessTag: "Walk-In Imaging Suite",
    prepInstructions:
      "Check modality-specific rules during booking — no fasting for X-Ray/MSK/Thyroid/Doppler; 6–8h fast for abdominal USG or contrast CT.",
    tat: "20 min – Same Day",
    priceRange: "₹450 – ₹12,500+",
    imageUrl: DIAGNOSTIC_IMAGES.ultrasoundRoom,
    serviceFaqs: [
      {
        q: "When do doctors choose Ultrasound vs CT vs MRI?",
        a: "Ultrasound excels for soft organs, gallbladder, kidneys, thyroid, breast, pregnancy & blood flow with zero radiation. CT excels for bones, lungs, trauma & tiny renal stones. MRI excels for brain, spine, ligaments & deep pelvic soft tissue.",
      },
      {
        q: "Is Digital X-Ray radiation very low?",
        a: "Yes — modern flat-panel Digital Radiography uses a fraction of the radiation dose of older film X-rays while delivering sharper contrast.",
      },
      {
        q: "Can I get second-opinion interpretation on scans done elsewhere?",
        a: "Yes — bring your DICOM CD/link and prior reports for senior MD Radiologist review.",
      },
    ],
  }),
  makeDx({
    slug: "medical-imaging",
    code: "DX-09",
    name: "Medical Imaging",
    pillarId: "radiology-imaging",
    departmentScope: "Anatomical & Functional Imaging",
    accreditationTag: "ISO / PACS Digital",
    tagline: "High-contrast digital medical imaging built for specialist care",
    summary:
      "Seamless Medical Imaging spanning routine screening, prenatal monitoring, vascular hemodynamics, orthopedic evaluations, and oncology staging — delivered through crisp DICOM archiving and structured MD reports.",
    clinicalDetail:
      "From crisp 18 MHz superficial tendon and thyroid images to detailed spectral waveforms and whole-body cross-sectional scans, every image meets clinical standards demanded by tertiary hospitals across Navi Mumbai and Mumbai.",
    qualityGovernance:
      "Automated calibration logs, ALARA power indexing, double-check patient identity protocols, and encrypted digital delivery safeguard privacy and precision.",
    coreCapabilities: [
      "Superficial Small-Parts (12–18 MHz Linear)",
      "Fetal Medicine & Cardiac Outflow Imaging",
      "Dynamic Joint, Tendon & Vascular Flow",
      "Cross-Sectional Neuro, Body & Chest Imaging",
      "DICOM Cloud Storage & Print Dossiers",
    ],
    keyUseCases: [
      "Pre-operative surgical road-mapping",
      "Oncology staging & response tracking",
      "Endocrine, ENT, urology & OB/GYN care",
      "Executive preventive organ screening",
    ],
    technologyStack:
      "Calibrated Digital Modality Fleet • High-Resolution Diagnostic Monitors • Secure PACS Archive",
    accessTag: "Integrated Care",
    prepInstructions:
      "Bring prior imaging plates or cloud links whenever tracking a known cyst, nodule, fibroid, stone, or lesion for accurate interval comparison.",
    tat: "20–60 min / Same Day",
    priceRange: "₹450 – ₹15,000+",
    imageUrl: DIAGNOSTIC_IMAGES.radiologyMriCt,
    serviceFaqs: [
      {
        q: "What is DICOM / PACS archiving?",
        a: "It stores full-resolution original digital scans securely so future appointments can measure exact interval changes down to millimeters.",
      },
      {
        q: "Are your Medical Imaging consoles calibrated regularly?",
        a: "Yes — routine quality-assurance phantom checks and preventive engineering ensure consistent resolution and contrast accuracy.",
      },
      {
        q: "Can doctors access my images digitally?",
        a: "Yes — reports and key annotated plates are shareable instantly via WhatsApp PDF and digital links.",
      },
    ],
  }),
  makeDx({
    slug: "radiology-services",
    code: "DX-10",
    name: "Radiology Service",
    pillarId: "radiology-imaging",
    departmentScope: "End-to-End Radiology Portfolio",
    accreditationTag: "MD Radiologist Led",
    tagline: "Rapid, clinician-ready radiology services across every specialty",
    summary:
      "Complete Radiology Services uniting general sonography, pregnancy/fetal medicine, vascular Color Doppler, digital X-Ray, CT/MRI access, and minimally invasive ultrasound-guided FNAC & core biopsies.",
    clinicalDetail:
      "Built for zero friction for both walk-in families and referring physicians: fast registration, minimal waiting times, private dignity-first scan rooms, transparent discounted tariffs, and clear action-oriented impressions signed by senior MD Radiologists.",
    qualityGovernance:
      "Structured checklists (TI-RADS, BI-RADS, NASCET, ISUOG, FMF UK) guarantee reproducible diagnostic quality regardless of exam complexity.",
    coreCapabilities: [
      "Same-Day General & Small-Parts Sonography",
      "Urgent DVT & Multi-Vessel Color Doppler",
      "Complete Antenatal & Fetal Medicine Scans",
      "Digital X-Ray, CT & MRI Coordination",
      "Image-Guided FNAC, Biopsy & Aspiration",
    ],
    keyUseCases: [
      "Physician, surgeon & ER imaging referrals",
      "Pre-employment & insurance health checks",
      "Comprehensive cancer diagnostic workups",
      "Routine preventive organ checkups",
    ],
    technologyStack:
      "Broadband Multi-Frequency Ultrasound • Color/Spectral Doppler • Digital X-Ray & Interventional Suite",
    accessTag: "Walk-In Imaging Suite",
    prepInstructions:
      "Call 08879327184 for immediate slot scheduling and customized fasting, hydration, or photo ID guidance.",
    tat: "20–45 min (USG/Doppler)",
    priceRange: "₹450 – ₹15,000+",
    popular: true,
    imageUrl: DIAGNOSTIC_IMAGES.mdBoard,
    serviceFaqs: [
      {
        q: "How quickly do I get reports from your Radiology Service?",
        a: "Ultrasound, Pregnancy, and Doppler reports are typically released within 20–45 minutes (15–30 min for urgent DVT); Digital X-Ray is fast-tracked same hour; CT/MRI same day.",
      },
      {
        q: "Do you handle ultrasound-guided FNAC and biopsies on-site?",
        a: "Yes — minimally invasive guided FNAC and core needle biopsies are performed under sterile local anesthesia with integrated MD Pathology correlation.",
      },
      {
        q: "Are evening and weekend radiology slots available?",
        a: "Yes — Henotic Diagnostics operates daily with convenient morning, afternoon, and evening appointment windows.",
      },
    ],
  }),

  // ── PILLAR 03: AUTOMATED PATHOLOGY & DIAGNOSTIC LAB (2) ──────────────────
  makeDx({
    slug: "pathology-lab",
    code: "DX-04",
    name: "Pathology Lab",
    pillarId: "pathology-lab",
    departmentScope: "Hematology, Biochem, Histopath",
    accreditationTag: "NABL / ISO 15189 Aligned",
    tagline: "Automated clinical pathology lab with 24/7 home blood collection",
    summary:
      "Precision NABL/ISO 15189-aligned Pathology Lab executing CBC, HbA1c, Thyroid, Lipid, LFT, KFT, Vitamin D/B12, Allergy IgE, Tumor Markers, Microbiology, Cytology (FNAC), and Histopathology with barcode-tracked LIMS accuracy.",
    clinicalDetail:
      "From gentle morning home phlebotomy using single-use sterile vacutainers to cold-chain transport, robotic automated analyzers, daily internal QC, and dual MD Pathologist verification — our Pathology Lab protects specimen integrity at every millimeter.",
    qualityGovernance:
      "Strict Six Sigma workflow controls, daily Westgard QC checks, external EQAS proficiency comparisons, and barcode accessioning prevent sample mix-ups and minimize turnaround delays.",
    coreCapabilities: [
      "Hematology (CBC, ESR, Coagulation, PT-INR)",
      "Biochemistry (HbA1c, Lipid, LFT, KFT, Electrolytes)",
      "Hormones & Vitamins (TSH, Free T3/T4, Vit D/B12)",
      "Tumor Markers, Allergy IgE & Infectious Panels",
      "Cytology (FNAC), Histopathology & IHC Biopsies",
    ],
    keyUseCases: [
      "Annual full-body preventive blood checkups",
      "Diabetes, thyroid, cardiac & renal monitoring",
      "Fever panels (Dengue, Malaria, Typhoid, CRP)",
      "Oncology biopsy, Pap smear & dual marker labs",
    ],
    technologyStack:
      "Automated Clinical Chemistry & Immunoassay Analyzers • Barcode LIMS • Cold-Chain Home Pickup Kits",
    accessTag: "24/7 Home + Walk-In",
    prepInstructions:
      "Fasting blood profiles (Lipid, Fasting Glucose, Iron) require 10–12 hours overnight fast (plain water allowed). CBC, HbA1c, Thyroid, Vitamin & Dengue tests need NO fasting.",
    tat: "Same-Day Routine (4–8 hrs)",
    priceRange: "₹150 – ₹4,500+",
    popular: true,
    imageUrl: DIAGNOSTIC_IMAGES.pathologyLab,
    serviceFaqs: [
      {
        q: "How does 24/7 home blood collection work?",
        a: "Book a morning or urgent slot via phone/WhatsApp. A gloved, trained phlebotomist arrives with sealed sterile vacutainers and temperature-controlled transport packs — reports arrive same day on WhatsApp.",
      },
      {
        q: "Which blood tests require fasting?",
        a: "Fasting Blood Sugar, Lipid Profile, Iron Studies, and Insulin typically require 10–12 hours of fasting (plain water is allowed). CBC, HbA1c, Thyroid, Vitamin D/B12, LFT/KFT can usually be drawn any time.",
      },
      {
        q: "How do you prevent sample mix-ups inside the Pathology Lab?",
        a: "Every tube receives a unique LIMS barcode sticker in front of the patient at collection time, scanned automatically at every analyzer station right through MD Pathologist sign-off.",
      },
    ],
  }),
  makeDx({
    slug: "diagnostic-lab",
    code: "DX-05",
    name: "Diagnostic Lab",
    pillarId: "pathology-lab",
    departmentScope: "Clinical Lab + Molecular DNA",
    accreditationTag: "ISO 15189 • Six Sigma",
    tagline: "Fast, accurate diagnostic laboratory for families & specialists",
    summary:
      "Comprehensive Diagnostic Lab combining routine blood/urine testing, specialized allergy & autoimmune profiles, prenatal Dual/Quad screening, advanced cardiac biomarkers, and cutting-edge molecular NGS testing.",
    clinicalDetail:
      "Whether a child needs a gentle rapid fever panel or an oncologist requires ambient Streck-tube cfDNA profiling for Liquid Biopsy NGS, our Diagnostic Lab ensures strict pre-analytical handling, reliable reference ranges, and crisp color-coded patient-friendly reports.",
    qualityGovernance:
      "Calibrated instruments, certified reagents, temperature-monitored storage (-20°C / -80°C), and MD Pathologist oversight ensure every number your doctor reads can be trusted.",
    coreCapabilities: [
      "Routine Blood, Urine & Stool Diagnostics",
      "Allergy IgE, Autoimmune & Fertility Panels",
      "Prenatal Dual / Quad Marker & GDM Profiles",
      "Cardiac Biomarkers (hs-CRP, Troponin, NT-proBNP)",
      "Molecular PCR, Liquid Biopsy & Whole Exome NGS",
    ],
    keyUseCases: [
      "Fast fever & seasonal infection screening",
      "Preventive health checkup packages",
      "Fertility, PCOS & antenatal lab tracking",
      "Rare-disease & precision oncology DNA tests",
    ],
    technologyStack:
      "Automated Lab Analyzers • Real-Time PCR • Ambient cfDNA & NGS Logistics • Digital Smart Reporting",
    accessTag: "24/7 Home + Walk-In",
    prepInstructions:
      "Zero fasting for routine non-fasting panels; 10–12h overnight fast for fasting glucose/lipid executive packages. Stay well hydrated before blood draw.",
    tat: "4–8 hrs Routine • 7–14d NGS",
    priceRange: "₹150 – ₹90,000",
    imageUrl: DIAGNOSTIC_IMAGES.homeCollection,
    serviceFaqs: [
      {
        q: "How fast are routine Diagnostic Lab reports released?",
        a: "Most routine blood tests (CBC, Sugar, Thyroid, LFT, KFT, Lipid, Fever Panel) are verified and shared via WhatsApp PDF within 4–8 hours of collection.",
      },
      {
        q: "Do you provide pediatric & gentle senior blood collection?",
        a: "Yes — experienced phlebotomists use fine-gauge butterfly needles for painless draws in children, seniors, and patients with delicate veins.",
      },
      {
        q: "Are test results plotted visually for easy reading?",
        a: "Yes — our digital reports highlight out-of-range values clearly alongside adult/pediatric reference intervals and trend history when available.",
      },
    ],
  }),
];

// ── 5 INTERACTIVE DEPARTMENT EXPLORER TABS ───────────────────────────────────
export const DEPARTMENT_EXPLORER_TABS: DepartmentExplorerTab[] = [
  {
    id: "dept-radiology",
    label: "Radiology & Imaging",
    tagline: "34+ USG • 30+ Obstetric • 21+ Doppler • X-Ray / CT / MRI",
    highlights: [
      "Whole Abdomen, Pelvic, KUB, Thyroid, Breast, Neck & MSK USG",
      "NT Scan, Level 2 Anomaly, Fetal Echo, Growth & BPP",
      "Urgent DVT, Carotid, Renal, PAD & Varicose Reflux Doppler",
      "Digital X-Ray, Low-Dose CT, Wide-Bore MRI & PET-CT",
    ],
    tat: "20–45 min (USG/Doppler)",
    mode: "Walk-In Suites",
    linkedSlugs: ["radiology-center", "medical-imaging-center", "radiology-services"],
  },
  {
    id: "dept-pathology",
    label: "Pathology & Blood Lab",
    tagline: "CBC • HbA1c • Thyroid • LFT/KFT • Vitamins • Biopsy",
    highlights: [
      "Automated Biochemistry, Immunoassay & Hematology",
      "Thyroid (TSH/FT3/FT4), Vitamin D/B12 & Anemia Panels",
      "Fever Panels (Dengue, Malaria, Typhoid, CRP) & Cultures",
      "Guided FNAC Cytology, Core Biopsy Histopathology & IHC",
    ],
    tat: "4–8 Hours Routine",
    mode: "24/7 Home + Walk-In",
    linkedSlugs: ["pathology-lab", "diagnostic-lab"],
  },
  {
    id: "dept-preventive",
    label: "Full-Body Checkups",
    tagline: "Curated Blood + Ultrasound + Cardiac Screening Packages",
    highlights: [
      "Complete Master Blood Profile (80+ parameters) — ₹1,999",
      "Integrated Blood + Whole Abdomen USG Executive — ₹4,999",
      "Senior Citizen Bone, Heart, Kidney & Diabetes Wellness",
      "Corporate Annual Wellness & Pre-Employment Screening",
    ],
    tat: "Same-Day Reports",
    mode: "24/7 Home + Walk-In",
    linkedSlugs: ["diagnostic-center", "diagnostic-services"],
  },
  {
    id: "dept-oncology",
    label: "Oncology & Genomics",
    tagline: "Liquid Biopsy NGS • Whole Exome • PET-CT • Tumor Markers",
    highlights: [
      "ctDNA Liquid Biopsy NGS (500+ Gene Pan-Cancer & MRD)",
      "Whole Exome Sequencing (Singleton, +mtDNA/CNV, Trio)",
      "USG-Guided Biopsy Tissue & IHC Receptor Profiling",
      "CA-125, PSA, CEA, AFP, CA 19-9 Tumor Marker Panels",
    ],
    tat: "Same-Day Markers • 7–14d NGS",
    mode: "Ambient Home Pickup",
    linkedSlugs: ["medical-diagnostics", "diagnostic-lab"],
  },
  {
    id: "dept-cardiac",
    label: "Cardiac & Allergy Care",
    tagline: "Lipid / hs-CRP / Troponin • Carotid • Allergy IgE",
    highlights: [
      "Carotid IMT & Plaque Stroke-Risk Color Doppler",
      "Advanced Lipid Profile, ApoA/B, Lp(a), hs-CRP & HbA1c",
      "Allergy Blood Testing (Total & Specific IgE Panels)",
      "Pre-Surgical Fitness & Cardiac Clearance Bundles",
    ],
    tat: "Same-Day Core",
    mode: "24/7 Home + Walk-In",
    linkedSlugs: ["diagnostic-center", "diagnostic-imaging"],
  },
];

// ── 4 FEATURED INSTITUTIONAL PACKAGES ────────────────────────────────────────
export const FEATURED_DIAGNOSTIC_PACKAGES: DiagnosticFeaturedPackage[] = [
  {
    id: "pkg-master-blood",
    code: "DX-PKG-01",
    offerPrice: 1999,
    mrpPrice: 4500,
    savingsPercent: 56,
    topPillLabel: "80+ Blood Parameters",
    title: "Master Full-Body Blood Profile",
    subtitle:
      "CBC, HbA1c, Fasting Sugar, Lipid, LFT, KFT, Thyroid (TSH/T3/T4), Vitamin D, B12, Iron & Urine Routine.",
    price: "1,999",
    mrp: "4,500",
    savings: "2,501",
    discountBadge: "56% OFF",
    tat: "Same-day PDF (6–8h)",
    tags: ["HOME PICKUP", "FASTING", "NABL"],
    imageUrl: DIAGNOSTIC_IMAGES.homeCollection,
    imageAlt: "Morning home blood collection for full body health checkup",
    highlights: [
      "Free 24/7 home collection in Kharghar & Navi Mumbai",
      "Color-coded smart PDF report signed by MD Pathologist",
      "Diabetes, heart, liver, kidney, thyroid & vitamin check",
      "Barcode-tracked sterile vacutainer draw",
    ],
    bookingName: "Pathology Lab",
    visitMode: "home" as const,
  },
  {
    id: "pkg-exec-combo",
    code: "DX-PKG-02",
    offerPrice: 4999,
    mrpPrice: 8200,
    savingsPercent: 39,
    topPillLabel: "Imaging + Blood Combo",
    title: "Executive Health + Whole Abdomen USG",
    subtitle:
      "Master 80+ parameter blood checkup seamlessly paired with MD-led Whole Abdomen & Pelvis Ultrasound.",
    price: "4,999",
    mrp: "8,200",
    savings: "3,201",
    discountBadge: "39% OFF",
    tat: "Reports Same Day",
    popular: true,
    tags: ["BLOOD + USG", "MD SIGNED", "POPULAR"],
    imageUrl: DIAGNOSTIC_IMAGES.flagshipAtrium,
    imageAlt: "Henotic Diagnostics flagship atrium for executive health checkup",
    highlights: [
      "Fasting blood draw + Whole Abdomen/Pelvis USG in 1 visit",
      "Fatty liver grading, gallstones, kidney stones & PVR",
      "Complete cardiac, metabolic, thyroid & vitamin screen",
      "Single unified digital dossier for physician review",
    ],
    bookingName: "Diagnostic Center",
    visitMode: "walkin" as const,
  },
  {
    id: "pkg-senior-wellness",
    code: "DX-PKG-03",
    offerPrice: 2999,
    mrpPrice: 6200,
    savingsPercent: 52,
    topPillLabel: "Senior Care 60+",
    title: "Senior Citizen Comprehensive Panel",
    subtitle:
      "Tailored heart, kidney, bone, diabetes, thyroid, vitamin & anemia screening with gentle butterfly-needle home draw.",
    price: "2,999",
    mrp: "6,200",
    savings: "3,201",
    discountBadge: "52% OFF",
    tat: "Same-day PDF (6–8h)",
    tags: ["60+ CARE", "GENTLE DRAW", "HOME"],
    imageUrl: DIAGNOSTIC_IMAGES.pathologyLab,
    imageAlt: "Automated laboratory analyzing senior citizen wellness panel",
    highlights: [
      "CBC, HbA1c, eGFR/KFT, LFT, Calcium, Vitamin D & B12",
      "Lipid, hs-CRP, Electrolytes & PSA / Thyroid screen",
      "Experienced phlebotomists for delicate senior veins",
      "Priority morning slots at home or elevator-access center",
    ],
    bookingName: "Diagnostic Services",
    visitMode: "home" as const,
  },
  {
    id: "pkg-radiology-express",
    code: "DX-PKG-04",
    offerPrice: 1200,
    mrpPrice: 1800,
    savingsPercent: 33,
    topPillLabel: "Walk-In Imaging Suites",
    title: "Same-Day Radiology & Doppler Access",
    subtitle:
      "Fast-track appointments for Digital X-Ray, Ultrasound, Color Doppler, Pregnancy Scans & CT/MRI coordination.",
    price: "1,200",
    mrp: "1,800",
    savings: "600",
    discountBadge: "FROM ₹1,200",
    tat: "USG/Doppler: 20–45 min",
    tags: ["RADIOLOGY", "AERB", "PCPNDT"],
    imageUrl: DIAGNOSTIC_IMAGES.radiologyMriCt,
    imageAlt: "Modern wide-bore radiology suite for same-day imaging",
    highlights: [
      "MD Radiologist-signed plates + instant WhatsApp PDF",
      "Urgent same-day DVT & obstetric priority slots",
      "Female radiologist & private chaperone available",
      "Permanent PACS digital comparison archiving",
    ],
    bookingName: "Radiology Service",
    visitMode: "walkin" as const,
  },
];

// ── INTERACTIVE TRIAGE SCENARIOS (6) ─────────────────────────────────────────
export const DIAGNOSTIC_TRIAGE_SCENARIOS: DiagnosticTriageScenario[] = [
  {
    id: "full-body-home",
    code: "T01",
    tag: "Preventive",
    title: "Annual Full-Body Blood Checkup From Home",
    desc: "Routine diabetes, thyroid, cholesterol, liver, kidney & vitamin screening without hospital travel.",
    matchHint: "Maps to Pathology Lab & Diagnostic Lab",
    recommendedSlugs: ["pathology-lab", "diagnostic-lab", "diagnostic-services"],
    prepTip: "Book a 6:30–8:30 AM fasting slot (10–12h overnight fast, plain water allowed).",
  },
  {
    id: "imaging-plus-blood",
    code: "T02",
    tag: "Integrated",
    title: "Doctor Ordered Both Scans & Blood Tests Together",
    desc: "Want one single center handling abdominal/pelvic ultrasound, X-ray & blood panels in one trip.",
    matchHint: "Maps to Diagnostic Center & Medical Diagnostics",
    recommendedSlugs: ["diagnostic-center", "medical-diagnostics", "diagnostic-services"],
    prepTip: "Fast 10–12h for blood + abdominal scan; drink water 1h prior if KUB/pelvis ordered.",
  },
  {
    id: "mri-ct-xray",
    code: "T03",
    tag: "Radiology",
    title: "Need Digital X-Ray, Ultrasound, CT, or MRI Scan",
    desc: "Joint pain, back pain, chest cough, trauma, stone colic, or specialist imaging referral.",
    matchHint: "Maps to Radiology Center & Medical Imaging",
    recommendedSlugs: ["radiology-center", "medical-imaging-center", "radiology-services"],
    prepTip: "Bring doctor slip, prior films/CDs, and recent creatinine report for contrast scans.",
  },
  {
    id: "fever-urgent",
    code: "T04",
    tag: "Urgent",
    title: "Fever, Infection, Acute Pain or Swelling Today",
    desc: "Fast-track Dengue/Malaria/CRP blood panel or urgent same-day DVT/abdominal scan.",
    matchHint: "Maps to Diagnostic Lab & Diagnostic Imaging",
    recommendedSlugs: ["diagnostic-lab", "diagnostic-imaging", "radiology-services"],
    prepTip: "Zero fasting required for fever blood tests or urgent DVT/abdominal triage.",
  },
  {
    id: "women-pregnancy",
    code: "T05",
    tag: "Women's Care",
    title: "Pregnancy, Breast, Thyroid or Fertility Workup",
    desc: "Private female-friendly suites combining NT/Level 2/TVS scans with hormone & marker labs.",
    matchHint: "Maps to Medical Imaging & Diagnostic Center",
    recommendedSlugs: ["medical-imaging-center", "diagnostic-center", "pathology-lab"],
    prepTip: "Carry valid government photo ID & OB/GYN prescription for PCPNDT scans.",
  },
  {
    id: "oncology-dna",
    code: "T06",
    tag: "Precision Dx",
    title: "Biopsy, Cancer Staging, NGS or Rare Genetics",
    desc: "Guided core biopsy/FNAC, tumor markers, Liquid Biopsy NGS, or Whole Exome Sequencing.",
    matchHint: "Maps to Medical Diagnostics & Pathology Lab",
    recommendedSlugs: ["medical-diagnostics", "pathology-lab", "medical-imaging"],
    prepTip: "Bring prior histopathology, PET-CT/MRI reports & oncology prescriptions.",
  },
];

// ── 10-ROW INSTITUTIONAL CAPABILITY MATRIX ───────────────────────────────────
export const CAPABILITY_COMPARISON_ROWS: DiagnosticComparisonRow[] = [
  {
    parameter: "Core Clinical Focus",
    radiology: "Imaging & Scans",
    pathology: "Blood, Urine & Path",
    checkups: "Preventive Bundles",
    molecular: "DNA, NGS & Oncology",
    homeCare: "Mobile Phlebotomy",
  },
  {
    parameter: "24/7 Home Sample Pickup",
    radiology: "Walk-In Only",
    pathology: "included",
    checkups: "included",
    molecular: "included",
    homeCare: "included",
  },
  {
    parameter: "MD Specialist Sign-Off",
    radiology: "MD Radiologist",
    pathology: "MD Pathologist",
    checkups: "Dual MD Reviewed",
    molecular: "MD Genetics + Path",
    homeCare: "MD Pathologist",
  },
  {
    parameter: "Digital WhatsApp PDF",
    radiology: "included",
    pathology: "included",
    checkups: "included",
    molecular: "included",
    homeCare: "included",
  },
  {
    parameter: "Quality Accreditation",
    radiology: "AERB / PCPNDT",
    pathology: "NABL / ISO 15189",
    checkups: "NABL / ISO Aligned",
    molecular: "CAP / CLIA / NABL",
    homeCare: "Cold-Chain SOP",
  },
  {
    parameter: "Fasting Requirement",
    radiology: "Modality-Specific",
    pathology: "Lipid/Sugar Only",
    checkups: "10–12 Hours",
    molecular: "No Fasting",
    homeCare: "As Per Test",
  },
  {
    parameter: "PACS / LIMS Trend History",
    radiology: "included",
    pathology: "included",
    checkups: "included",
    molecular: "included",
    homeCare: "included",
  },
  {
    parameter: "GST & Insurance Invoice",
    radiology: "included",
    pathology: "included",
    checkups: "included",
    molecular: "included",
    homeCare: "included",
  },
  {
    parameter: "Typical Turnaround Time",
    radiology: "20 min – Same Day",
    pathology: "4–8 Hours",
    checkups: "Same Day",
    molecular: "7–14 Days",
    homeCare: "Same-Day Routine",
  },
  {
    parameter: "Indicative Starting Tariff",
    radiology: "₹450+",
    pathology: "₹150+",
    checkups: "₹1,999+",
    molecular: "₹18,000+",
    homeCare: "Free w/ Packages",
  },
];

// ── 8-STEP PATIENT WORKFLOW ──────────────────────────────────────────────────
export const DIAGNOSTIC_WORKFLOW_STEPS: DiagnosticWorkflowStep[] = [
  {
    code: "01",
    phase: "Booking",
    title: "Online, Phone or WhatsApp",
    desc: "Choose walk-in imaging, pathology, or 24/7 home pickup with instant slot & prep confirmation.",
    metric: "Same-Day Slots",
    iconKey: "calendar",
  },
  {
    code: "02",
    phase: "Collection",
    title: "Home Draw or Center Intake",
    desc: "5-minute paperless desk registration or punctual morning phlebotomist visit at home.",
    metric: "Gentle Sterile Draw",
    iconKey: "home",
  },
  {
    code: "03",
    phase: "Tracking",
    title: "Barcode LIMS & PACS Sync",
    desc: "Tamper-proof barcodes scanned in front of you; imaging files auto-linked to your unified record.",
    metric: "Zero Mix-Up SOP",
    iconKey: "shield",
  },
  {
    code: "04",
    phase: "Analysis",
    title: "Automated Lab / HD Scan",
    desc: "Calibrated multi-analyzer testing or high-definition ultrasound/Doppler/X-ray acquisition.",
    metric: "ISO 15189 Fleet",
    iconKey: "microscope",
  },
  {
    code: "05",
    phase: "QC Audit",
    title: "Six Sigma & ALARA Checks",
    desc: "Daily internal QC, EQAS proficiency benchmarking & radiation safety verification.",
    metric: "Verified Precision",
    iconKey: "target",
  },
  {
    code: "06",
    phase: "Review",
    title: "MD Specialist Sign-Off",
    desc: "Qualified MD Radiologists & Pathologists sign off every report with critical alerts flagged.",
    metric: "MMC Registered",
    iconKey: "stethoscope",
  },
  {
    code: "07",
    phase: "Delivery",
    title: "WhatsApp PDF + Print Dossier",
    desc: "Encrypted digital report delivered within minutes/hours; printed plates available anytime.",
    metric: "20m – Same Day",
    iconKey: "file",
  },
  {
    code: "08",
    phase: "Follow-Up",
    title: "Trend Archive & Doctor Sync",
    desc: "Permanent digital archive compares future tests & scans seamlessly for lifelong care.",
    metric: "Longitudinal Record",
    iconKey: "activity",
  },
];

// ── PREPARATION GUIDES & INTERACTIVE CHECKLIST ───────────────────────────────
export const PRE_VISIT_PREP_GUIDES: DiagnosticPrepGuide[] = [
  {
    group: "10–12h Overnight Fast",
    tests: "Fasting Sugar, Lipid Profile, Iron Studies & Master Blood Checkup",
    rule: "No food, milk, tea, coffee, or juice for 10–12 hours. Drink plain water freely and take regular BP/heart medicines unless advised otherwise.",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
  {
    group: "No Fasting Required",
    tests: "CBC, HbA1c, Thyroid, Vitamin D/B12, Dengue, CRP, Allergy & NGS",
    rule: "Convenient walk-in or home collection any time of day. Stay normally hydrated for easy gentle venipuncture.",
    badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
  },
  {
    group: "6–8h Fast / Full Bladder",
    tests: "Abdominal, Whole Abdomen, KUB & Pelvic Ultrasound",
    rule: "Abdomen needs 6–8h fast; KUB/Pelvis needs 4–5 glasses of water 1h prior; Whole Abdomen combines both. No fast for Thyroid/Breast/MSK.",
    badgeClass: "bg-teal-50 text-teal-900 border-teal-200",
  },
  {
    group: "Metal-Free / Creatinine",
    tests: "Digital X-Ray, CT Scan & Wide-Bore MRI",
    rule: "Remove jewelry/watches/belts. Bring recent serum creatinine lab if contrast CT/MRI is ordered, and inform staff of any pacemaker or implants.",
    badgeClass: "bg-sky-50 text-sky-900 border-sky-200",
  },
  {
    group: "Mandatory PCPNDT Docs",
    tests: "All Pregnancy, Obstetric & Fetal Doppler Scans",
    rule: "Original valid government photo ID (Aadhaar/Passport/PAN) and signed OB/GYN prescription with registration number are legally required.",
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
  },
];

export const PATIENT_READINESS_CHECKLIST: DiagnosticChecklistItem[] = [
  {
    id: "dx-rx",
    badge: "Documents",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    title: "Doctor Prescription / Test List Ready",
    desc: "Ensures exact test codes, panels, and imaging regions are booked accurately.",
  },
  {
    id: "dx-id",
    badge: "Identity",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    title: "Valid Government Photo ID (Mandatory for USG/Insurance)",
    desc: "Aadhaar, PAN, Passport, or Driving License for quick PCPNDT & GST billing.",
  },
  {
    id: "dx-fast",
    badge: "Prep",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    title: "Fasting or Hydration Window Checked",
    desc: "10–12h fast for Lipid/FBS; 6–8h for Abdomen USG; no fast for routine non-fasting panels.",
  },
  {
    id: "dx-prior",
    badge: "Trends",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    title: "Previous Lab Reports / Scan CDs (If Follow-Up)",
    desc: "Allows MD specialists to track exact interval changes in markers or imaging.",
  },
  {
    id: "dx-meds",
    badge: "Safety",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    title: "Current Medications & Contrast/Metal Disclosure",
    desc: "Mention blood thinners (for biopsies), implants (for MRI), or kidney history (for CT).",
  },
  {
    id: "dx-mode",
    badge: "Access",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    title: "Confirmed Home Pickup Address or Kharghar Slot",
    desc: "Receive SMS/WhatsApp reminders for zero-wait check-in or punctual home phlebotomy.",
  },
];

// ── QUALITY PILLARS & ANONYMIZED SAMPLE REPORTS ──────────────────────────────
export const QUALITY_PILLARS: DiagnosticQualityPillar[] = [
  {
    code: "01",
    tag: "ISO 15189",
    title: "NABL & EQAS Benchmarked",
    desc: "Daily multi-level internal QC plus external proficiency comparison guaranteeing reproducible laboratory precision.",
    footer: "Six Sigma Verified",
  },
  {
    code: "02",
    tag: "Global Tier",
    title: "CAP / CLIA-Aligned NGS",
    desc: "Molecular oncology, cfDNA liquid biopsy & whole exome pathways follow rigorous international genomic standards.",
    footer: "Oncology Ready",
  },
  {
    code: "03",
    tag: "Statutory",
    title: "AERB & PCPNDT Compliant",
    desc: "Strict radiation-dose monitoring, ALARA fetal safety presets, Form F compliance & zero sex determination.",
    footer: "100% Ethical Care",
  },
  {
    code: "04",
    tag: "Digital Hub",
    title: "Unified PACS + LIMS Archive",
    desc: "Every blood test, ultrasound plate & Doppler waveform stored securely for instant WhatsApp PDF & trend checks.",
    footer: "Clinician-Ready",
  },
];

export const SAMPLE_INSTITUTIONAL_REPORTS: SampleInstitutionalReport[] = [
  {
    id: "rpt-path",
    tabLabel: "Pathology Blood Report",
    code: "SAMPLE • DX-04 / DX-05",
    title: "Master Preventive Biochemistry & Hematology Report",
    meta: "Specimen: EDTA + Serum + Fluoride • LIMS Barcode Verified",
    rows: [
      { label: "Hemoglobin (CBC)", value: "13.9 g/dL • Ref: 13.0–17.0 • Normal" },
      { label: "HbA1c (HPLC)", value: "5.4% • Non-Diabetic (<5.7%) • Optimal" },
      { label: "Total Cholesterol / LDL", value: "178 / 98 mg/dL • Desirable Range" },
      { label: "TSH (Ultrasensitive)", value: "2.18 µIU/mL • Ref: 0.4–4.0 • Euthyroid" },
      { label: "Vitamin D (25-OH) / B12", value: "38.4 ng/mL (Sufficient) • 412 pg/mL (Normal)" },
    ],
    summary:
      "All core hematologic, glycemic, lipid, hepatic, renal, thyroid, and vitamin indices within healthy adult reference ranges.",
    signedBy: "Dr. Amulya Patil • MBBS, MD, DNB Pathology (MMC 2010/01/0129)",
  },
  {
    id: "rpt-rad",
    tabLabel: "Radiology Imaging Report",
    code: "SAMPLE • DX-03 / DX-10",
    title: "Structured Multi-Modality Radiology Imaging Report",
    meta: "Modality: High-Resolution Ultrasound & Color Doppler • PACS Archived",
    rows: [
      { label: "Hepatobiliary System", value: "Normal liver span (13.8 cm), homogeneous echo; no gallstones or duct dilation." },
      { label: "Renal & KUB Tract", value: "Bilateral normal kidneys, preserved cortex, no calculi or hydronephrosis; PVR 10 mL." },
      { label: "Thyroid / Neck (TI-RADS)", value: "Normal gland volume, homogeneous echotexture, no suspicious nodules (TR1)." },
      { label: "Color Doppler Flow", value: "Patent portal, renal & target vessels with normal low/high resistance spectra." },
    ],
    summary:
      "Unremarkable diagnostic ultrasound and Color Doppler study. No acute focal lesion, calculus, or hemodynamic abnormality.",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
  {
    id: "rpt-combo",
    tabLabel: "Integrated Executive Dossier",
    code: "SAMPLE • DX-01 / DX-06",
    title: "Unified Imaging + Pathology Executive Wellness Summary",
    meta: "Combined LIMS + PACS Dossier • Physician Consultation Ready",
    rows: [
      { label: "Metabolic Risk Score", value: "Optimal — HbA1c 5.4%, FBS 88 mg/dL, Triglycerides 112 mg/dL." },
      { label: "Liver Correlation", value: "Normal SGOT/SGPT (24 / 22 U/L) matching Grade 0 ultrasound parenchyma." },
      { label: "Renal Correlation", value: "Creatinine 0.88 mg/dL, eGFR >90, matched with normal bilateral KUB ultrasound." },
      { label: "Recommended Next Step", value: "Maintain healthy lifestyle; routine annual preventive review in 12 months." },
    ],
    summary:
      "Dual-verified multi-specialty wellness assessment correlating lab biomarkers directly with anatomical ultrasound findings.",
    signedBy: "Dr. Prathibha Patil & Dr. Amulya Patil • Dual MD Sign-Off",
  },
];

// ── 6-STATION FACILITY WALKTHROUGH (ALL 6 BESPOKE IMAGES) ────────────────────
export const FACILITY_WALKTHROUGH_STAGES: FacilityWalkthroughStage[] = [
  {
    step: "01",
    tag: "Flagship Hub",
    title: "Sector 15, Kharghar Atrium & Paperless Check-In",
    subtitle:
      "Calm sandstone-and-glass reception designed for rapid 5-minute check-in, elevator access & zero crowding.",
    image: DIAGNOSTIC_IMAGES.flagshipAtrium,
  },
  {
    step: "02",
    tag: "MRI / CT Suite",
    title: "Wide-Bore Comfort Radiology Suites",
    subtitle:
      "Low-dose, AERB-compliant architectural imaging suites minimizing patient anxiety with ambient lighting.",
    image: DIAGNOSTIC_IMAGES.radiologyMriCt,
  },
  {
    step: "03",
    tag: "USG & Doppler",
    title: "High-Definition Ultrasound & Maternal Suites",
    subtitle:
      "GE Voluson / Philips EPIQ class platforms for general, obstetric, MSK, breast & Color Doppler precision.",
    image: DIAGNOSTIC_IMAGES.ultrasoundRoom,
  },
  {
    step: "04",
    tag: "Pathology Lab",
    title: "Automated NABL / ISO 15189 Clinical Laboratory",
    subtitle:
      "Barcode-tracked analyzers running daily internal QC and external EQAS benchmarks for reproducible results.",
    image: DIAGNOSTIC_IMAGES.pathologyLab,
  },
  {
    step: "05",
    tag: "24/7 Home Care",
    title: "Punctual Sterile Home Blood Collection",
    subtitle:
      "Polite trained phlebotomists serving Kharghar, Panvel, Navi Mumbai, Thane & Mumbai with cold-chain kits.",
    image: DIAGNOSTIC_IMAGES.homeCollection,
  },
  {
    step: "06",
    tag: "MD Governance",
    title: "Multidisciplinary PACS & LIMS Reporting Board",
    subtitle:
      "MD Radiologists and Pathologists collaborating directly to correlate imaging, blood, biopsy & DNA findings.",
    image: DIAGNOSTIC_IMAGES.mdBoard,
  },
];

// ── SENIOR MEDICAL LEADERSHIP ────────────────────────────────────────────────
export const INSTITUTIONAL_DOCTORS: InstitutionalDoctor[] = [
  {
    id: "dr-prathibha-patil",
    name: "Dr. Prathibha Patil",
    role: "Senior Consulting Radiologist & Clinical Governance Lead",
    degrees: "MBBS, MD, DNB – Radiodiagnosis & Clinical Governance",
    registration: "61719 Maharashtra Medical Council, 1989",
    experience: "30+ Years Clinical Experience",
    locationBadge: "Kharghar & Navi Mumbai",
    quote:
      "World-class diagnostics start with listening to the patient and upholding unwavering clinical rigor—whether interpreting a routine checkup scan or a complex multi-modality referral.",
    bio: "Bringing over three decades of clinical leadership with associations including MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil governs imaging quality, ALARA/AERB safety, PCPNDT compliance, and diagnostic excellence across Henotic Diagnostics.",
    image: "https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp",
    focus: [
      "Diagnostic Radiology",
      "Ultrasound & Doppler",
      "Molecular & Imaging QA",
      "PCPNDT Governance",
    ],
  },
  {
    id: "dr-amulya-patil",
    name: "Dr. Amulya Patil",
    role: "Consultant Pathologist & Laboratory Quality Lead",
    degrees: "MBBS, MD, DNB – Pathology",
    registration: "2010/01/0129 Maharashtra Medical Council, 2010",
    experience: "15+ Years Clinical Experience",
    locationBadge: "Kharghar & Navi Mumbai",
    quote:
      "Accurate laboratory medicine requires disciplined pre-analytical handling, continuous EQAS benchmarking, and thoughtful correlation with every patient's clinical history.",
    bio: "With academic associations at MGM and Dr. D. Y. Patil institutions, Dr. Amulya Patil oversees automated clinical pathology, biochemistry, histopathology, guided FNAC/biopsy reporting, and Six Sigma laboratory quality assurance.",
    image: "https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp",
    focus: [
      "Clinical Pathology",
      "Oncology Histopathology",
      "ISO 15189 / EQAS QA",
      "Preventive Biomarkers",
    ],
  },
];

// ── VERIFIED PATIENT TESTIMONIALS ────────────────────────────────────────────
export const DIAGNOSTIC_TESTIMONIALS: DiagnosticTestimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    service: "Executive Health Checkup + Ultrasound",
    quote:
      "Getting both my fasting blood panel and Whole Abdomen Ultrasound done under one roof in Kharghar saved an entire day. Spotless atrium, zero crowd, and every report arrived on WhatsApp by evening.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Mehta",
    service: "Radiology Center — CT & Color Doppler",
    quote:
      "Transparent pricing, punctual appointment slots, and crystal-clear structured reports my specialist immediately praised. Easily the most reliable medical imaging center in Navi Mumbai.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    service: "24/7 Home Blood Collection (Senior Care)",
    quote:
      "The phlebotomist arrived right on time at 7:00 AM for my parents' senior citizen blood panels. Sealed sterile kits, gentle painless draw, and complete digital PDF reports within 6 hours.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp",
    rating: 5,
  },
  {
    id: 4,
    name: "Sneha Patil",
    service: "Pathology Lab & Thyroid Ultrasound",
    quote:
      "Impressed by how seamlessly the pathology lab and ultrasound department coordinated. My TSH, Free T4, and TI-RADS scan were reviewed together cleanly — compassionate female staff throughout.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp",
    rating: 5,
  },
  {
    id: 5,
    name: "Neha Kulkarni",
    service: "Diagnostic Services — Family Wellness",
    quote:
      "We trust Henotic Diagnostics for our entire family's annual checkups, kids' fever tests, and parents' diabetes monitoring. Consistent accuracy, polite desk team, and fair GST-invoiced billing.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp",
    rating: 5,
  },
  {
    id: 6,
    name: "Suresh Iyer",
    service: "Medical Diagnostics & Cardiology Risk Panel",
    quote:
      "Booked Lipid, hs-CRP, HbA1c, and Carotid Doppler together before my cardiology review. Clean automated smart reports with clear trend formatting made discussing treatment effortless.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp",
    rating: 5,
  },
];

// ── 12 COMPREHENSIVE INSTITUTIONAL FAQS ──────────────────────────────────────
export const DIAGNOSTIC_FAQS = [
  {
    q: "What services are available at Henotic Diagnostics' flagship center in Kharghar?",
    a: "We offer complete multi-specialty diagnostics under one roof: automated Pathology & Blood Labs, full-body preventive checkups, 34+ Ultrasound & Small-Parts scans, 30+ Pregnancy & Fetal Medicine scans, 21+ Color Doppler studies, Digital X-Ray, CT/MRI access, Guided FNAC/Biopsies, Allergy IgE testing, and molecular NGS genomics.",
  },
  {
    q: "Is Henotic Diagnostics accredited and compliant with medical quality standards?",
    a: "Yes — our laboratory and imaging workflows align strictly with NABL (ISO 15189), CAP/CLIA genomic benchmarks, Six Sigma quality control, AERB radiation safety, and statutory PCPNDT Act regulations, led by MMC-registered MD Radiologists and Pathologists.",
  },
  {
    q: "Do you provide 24/7 home blood collection across Navi Mumbai & Mumbai?",
    a: "Yes. Our trained, uniformed phlebotomists perform gentle sterile home collection 24/7 across Kharghar, Panvel, Kamothe, Kalamboli, CBD Belapur, Seawoods, Nerul, Vashi, Airoli, Thane, South Mumbai, and Western suburbs using cold-chain transport packs.",
  },
  {
    q: "Can I book both radiology imaging (Ultrasound / X-Ray) and blood tests in one visit?",
    a: "Yes — our unified desk sequences your fasting blood draw immediately upon arrival followed straight by your imaging slot so everything completes efficiently in a single morning trip.",
  },
  {
    q: "How fast will I receive my pathology and radiology reports?",
    a: "Ultrasound, Pregnancy, and Color Doppler reports are signed and shared via WhatsApp PDF & print within 20–45 minutes (15–30 min urgent DVT). Routine blood tests arrive within 4–8 hours the same day. Biopsy histopathology takes 3–5 days; advanced NGS panels take 7–14 days.",
  },
  {
    q: "Which blood tests and scans require fasting?",
    a: "Fasting Blood Sugar, Lipid Profile, Iron Studies, and Full-Body Executive blood packages require a 10–12 hour overnight fast (plain water allowed). Abdominal & Whole Abdomen Ultrasound require a 6–8 hour fast. CBC, HbA1c, Thyroid, Vitamin D/B12, Dengue, Carotid/Limb Doppler, Breast, Thyroid, and Pregnancy scans need NO fasting.",
  },
  {
    q: "How do you guarantee lab report accuracy and prevent sample mix-ups?",
    a: "Every specimen receives a unique LIMS barcode scanned directly in front of the patient. Automated analyzers undergo daily multi-level Westgard internal QC and external EQAS proficiency benchmarking before dual MD Pathologist verification.",
  },
  {
    q: "Are female radiologists and chaperones available for sensitive scans?",
    a: "Yes — please request a female radiologist or attendant when booking Breast, Axilla, Pelvic, Transvaginal (TVS), or Obstetric examinations. All rooms offer complete privacy and warmed hypoallergenic gel.",
  },
  {
    q: "Do you issue GST invoices and insurance-ready diagnostic bills?",
    a: "Yes — we accept UPI, credit/debit cards, net banking, and cash, and issue itemized GST-compliant receipts suitable for preventive health tax benefits (Section 80D) and corporate/mediclaim reimbursements.",
  },
  {
    q: "What is required by law for obstetric and X-Ray / CT imaging?",
    a: "Under the PCPNDT Act, pregnancy scans legally require original government photo ID and a signed OB/GYN prescription (sex determination is strictly prohibited). Ionizing radiation scans (X-Ray/CT) require a valid doctor prescription under AERB guidelines.",
  },
  {
    q: "Is the center wheelchair-accessible and senior-friendly?",
    a: "Yes — our Sector 15, Kharghar flagship facility at Millennium Empire Business Park offers elevator access, wide corridors, comfortable seating, and dedicated gentle-draw phlebotomists for elderly patients.",
  },
  {
    q: "How do I book an appointment or check package pricing?",
    a: "Click any 'Book Appointment' button on this page to generate an instant WhatsApp slot request, or call our 24/7 desk directly at 08879327184 for transparent tariff quotes and urgent triage.",
  },
];

// ── CROSS-ECOSYSTEM SPECIALTY HUBS ───────────────────────────────────────────
export const CROSS_ECOSYSTEM_SERVICES: CrossEcosystemHub[] = [
  {
    code: "HUB 01",
    name: "Ultrasound & Sonography",
    count: "34 Scans",
    desc: "Abdomen, Pelvis, KUB, Thyroid, Breast, Neck, MSK, TVS/TRUS & Guided FNAC/Biopsy.",
    href: "/services/ultrasound-sonography",
  },
  {
    code: "HUB 02",
    name: "Pregnancy & Fetal Medicine",
    count: "30 Scans",
    desc: "Early Viability, Dating, NT Scan, Level 2 Anomaly, Growth, Fetal Echo & Twins.",
    href: "/services/pregnancy-fetal-medicine",
  },
  {
    code: "HUB 03",
    name: "Color Doppler Studies",
    count: "21 Scans",
    desc: "Carotid, Renal, PAD, Varicose Reflux, Urgent DVT & Obstetric UtA/UA/MCA Doppler.",
    href: "/services/doppler-studies",
  },
  {
    code: "HUB 04",
    name: "Liquid Biopsy NGS",
    count: "ctDNA Oncology",
    desc: "Ultra-deep 500+ gene pan-cancer blood profiling, bTMB, MSI & MRD tracking.",
    href: "/services/liquid-biopsy",
  },
  {
    code: "HUB 05",
    name: "Whole Exome Sequencing",
    count: "20,000+ Genes",
    desc: "Singleton, WES + mtDNA & CNV, and Trio WES rare-disease genomic diagnostics.",
    href: "/services/genetic-testing",
  },
];

// ── AUTHORITATIVE QUALITY & REGULATORY REFERENCES ────────────────────────────
export const INSTITUTIONAL_REFERENCES: DiagnosticReference[] = [
  {
    code: "REF 01",
    org: "NABL — ISO 15189",
    title: "Medical Testing Laboratory Competence & Accreditation Standards",
    url: "https://nabl-india.org/",
  },
  {
    code: "REF 02",
    org: "CAP — College of American Pathologists",
    title: "Global Laboratory Quality & Molecular Oncology Checklists",
    url: "https://www.cap.org/",
  },
  {
    code: "REF 03",
    org: "AERB India — Radiation Safety",
    title: "Diagnostic Radiology Equipment & Dose-Safety Governance",
    url: "https://www.aerb.gov.in/",
  },
  {
    code: "REF 04",
    org: "MoHFW India — PCPNDT Act",
    title: "Statutory Diagnostic Imaging Compliance & Form F Mandate",
    url: "https://pcpndt.mohfw.gov.in/",
  },
];
