import type {
  ImagingSuiteStage,
  ModalityComparisonRow,
  PreScanChecklistItem,
  PreparationProtocol,
  ReportingStandard,
  SampleSonographyReport,
  SonographyCategory,
  SonographyServiceItem,
  SonographyWorkflowStep,
  SymptomMatcherScenario,
  UltrasoundFeaturedPackage,
  UltrasoundReference,
} from './types';

export const ULTRASOUND_PHONE_DISPLAY = '08879327184';
export const ULTRASOUND_PHONE_HREF = 'tel:08879327184';
export const ULTRASOUND_WHATSAPP_NUMBER = '918879327184';
export const ULTRASOUND_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const ULTRASOUND_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=11779150789147957572';
export const ULTRASOUND_GBP_PROFILE_URL = 'https://share.google/cfhShzzofe7LmgiPN';

/**
 * Verified first-party Henotic Diagnostics CDN image URLs (strictly zero
 * legacy GCS bucket or third-party hosts).
 */
export const SONO_CDN_IMAGES = {
  heroUltrasound:
    'https://cdn.henoticdiagnostics.com/Ultrasound/henotic-diagnostics-sonography-ultrasound-pregnancy-scan-anomaly%20scan-nt-scan-kharghar-taloja%2C%20roadpali-navi%20mumbai.webp',
  ultrasoundSuite:
    'https://cdn.henoticdiagnostics.com/GMC/SONOGRAPHY/ultrasound-scan-roadpali-navi-mumbai-henotic-diagnostics_service.webp',
  labImagingWing:
    'https://cdn.henoticdiagnostics.com/Laboratory/laboratory-henotic-diagnostics-ct-scan-dexa-bone-scan-mri-scan-sonography-ultrasound-pet-scan-dopa-scan-kharghar-navi-mumbai.webp',
  medicalImagingHero:
    'https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp',
  ntScanSuite:
    'https://cdn.henoticdiagnostics.com/GMC/SONOGRAPHY/nt-scan-belapur-navi-mumbai-henotic-diagnostics_service.webp',
  anomalyScanSuite:
    'https://cdn.henoticdiagnostics.com/GMC/SONOGRAPHY/pregnancy-anomaly-scan-koparkhairane-navi-mumbai-henotic-diagnostics_service.webp',
  fetalDopplerSuite:
    'https://cdn.henoticdiagnostics.com/GMC/SONOGRAPHY/fetal-2d-echo-scan-kamothe-henotic-diagnostics_service.webp',
  flagshipBuilding:
    'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-oncology-molecular-hub-main-building-mobile-with-bg.webp',
  requisitionDesk:
    'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-digital-requisition-consent-desk-mobile-with-bg.webp',
  diagnosticTeam:
    'https://cdn.henoticdiagnostics.com/Allergy/modern-diagnostic-laboratory-team-1-mobile-with-bg.webp',
  modernLab:
    'https://cdn.henoticdiagnostics.com/Allergy/modern-henotic-diagnostics-laboratory-mobile-with-bg.webp',
} as const;

export const ULTRASOUND_TIME_SLOT_GROUPS = [
  {
    id: 'early-morning',
    label: 'Early Morning',
    shortLabel: 'Early AM',
    window: '6:00 AM – 9:00 AM',
    badge: 'Fasting Friendly',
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
    label: 'Late / Urgent',
    shortLabel: '24×7',
    window: '8:00 PM – 11:00 PM',
    badge: 'Priority Desk',
    slots: ['08:30 PM', '09:30 PM', 'Urgent Priority'],
  },
];

export const SONOGRAPHY_CATEGORIES: SonographyCategory[] = [
  {
    id: 'core-usg',
    code: 'CAT 01',
    shortLabel: 'Core Ultrasound (3)',
    title: 'Core Ultrasound, Sonography & USG Scans',
    tagline: 'Radiation-free real-time diagnostic acoustic imaging',
    overview:
      'High-definition B-mode greyscale, Harmonic imaging, and spectral Color Doppler studies performed by senior MD Radiologists on calibrated digital suites—delivering painless first-line answers without ionizing radiation.',
    probeRange: '2–18 MHz Multi-Transducer Array',
    clinicalScope: [
      'Zero ionizing radiation — safe for all ages & repeat follow-ups',
      'Real-time dynamic organ motion & vascular flow assessment',
      'Digital + printed MD-signed report in 20–45 minutes',
    ],
    bannerImage: SONO_CDN_IMAGES.ultrasoundSuite,
    bannerAlt: 'Digital high-resolution ultrasound console inside Henotic Diagnostics suite',
    accentBadge: 'bg-sky-100 text-sky-900 border-sky-200',
  },
  {
    id: 'abdomen-pelvis',
    code: 'CAT 02',
    shortLabel: 'Abdomen & Pelvis (7)',
    title: 'Abdominal & Pelvic Sonography',
    tagline: 'Hepatobiliary, GI, gynecologic & lower abdominal mapping',
    overview:
      'Targeted and combined upper, lower, whole abdomen, and pelvic ultrasound protocols evaluating the liver, gallbladder, biliary tree, pancreas, spleen, kidneys, urinary bladder, uterus, ovaries, and adnexa.',
    probeRange: 'Curvilinear 2–5 MHz + Linear Complement',
    clinicalScope: [
      'Fatty liver grading, gallstones, biliary dilation & pancreatitis',
      'Uterine fibroids, ovarian cysts, endometriosis & pelvic pain',
      'Appendicitis, bowel wall thickening & free abdominal fluid',
    ],
    bannerImage: SONO_CDN_IMAGES.heroUltrasound,
    bannerAlt: 'Abdominal and pelvic ultrasound examination at Henotic Diagnostics',
    accentBadge: 'bg-cyan-100 text-cyan-900 border-cyan-200',
  },
  {
    id: 'kub-urology',
    code: 'CAT 03',
    shortLabel: 'KUB, Male & Groin (7)',
    title: 'Urological, KUB, Male Pelvis & Inguinal Ultrasound',
    tagline: 'Renal stone, prostate, scrotal & hernia diagnostics',
    overview:
      'Dedicated renal-tract and male pelvic imaging combining curvilinear KUB sweeps with high-frequency Color Doppler assessment for calculi, hydronephrosis, BPH/prostate volume, torsion, varicocele, and dynamic groin hernias.',
    probeRange: 'Curvilinear 2–5 MHz & Linear 7.5–15 MHz Doppler',
    clinicalScope: [
      'Renal calculi, ureteric obstruction & post-void residual (PVR)',
      'Prostate volume, median lobe hypertrophy & bladder outlet check',
      'Dynamic Valsalva maneuver for inguinal & femoral hernias',
    ],
    bannerImage: SONO_CDN_IMAGES.labImagingWing,
    bannerAlt: 'Urological and Doppler ultrasound imaging wing at Henotic Diagnostics',
    accentBadge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  },
  {
    id: 'small-parts-neck',
    code: 'CAT 04',
    shortLabel: 'Thyroid, Breast & Neck (7)',
    title: 'Thyroid, Breast, Neck, Salivary & Axilla Ultrasound',
    tagline: 'High-frequency superficial & glandular resolution',
    overview:
      'Superficial small-parts imaging using high-resolution linear transducers (12–18 MHz) with standardized ACR TI-RADS and ACR BI-RADS risk stratification for thyroid nodules, breast lumps, cervical lymph nodes, salivary stones, and axillary nodes.',
    probeRange: 'High-Frequency Linear 12–18 MHz + Elastography',
    clinicalScope: [
      'ACR TI-RADS nodule scoring & thyroiditis vascular profiling',
      'ACR BI-RADS dense breast screening & cyst vs solid differentiation',
      'Parotid, submandibular ducts, calculi & cervical/axillary nodes',
    ],
    bannerImage: SONO_CDN_IMAGES.medicalImagingHero,
    bannerAlt: 'High-frequency superficial thyroid, breast, and neck ultrasound suite',
    accentBadge: 'bg-teal-100 text-teal-900 border-teal-200',
  },
  {
    id: 'msk-vascular-endo',
    code: 'CAT 05',
    shortLabel: 'MSK, Vascular & Endo (6)',
    title: 'Soft Tissue, MSK, Vascular, Small Parts & Endocavitary Scans',
    tagline: 'Dynamic tendons, blood flow Doppler & high-res pelvic probes',
    overview:
      'Specialized diagnostic protocols spanning subcutaneous lump mapping, dynamic musculoskeletal tendon/joint imaging, arterial and venous Color Doppler studies, and high-resolution transvaginal (TVS) and transrectal (TRUS) endocavitary scans.',
    probeRange: 'Linear 12–18 MHz • Phased/Doppler • Endocavitary 5–9 MHz',
    clinicalScope: [
      'Dynamic rotator cuff, Achilles, carpal tunnel & joint effusion checks',
      'DVT screening, arterial stenosis & venous reflux Color Doppler',
      'High-resolution TVS endometrial & TRUS prostate zonal anatomy',
    ],
    bannerImage: SONO_CDN_IMAGES.fetalDopplerSuite,
    bannerAlt: 'Modern Color Doppler and endocavitary ultrasound workstation',
    accentBadge: 'bg-purple-100 text-purple-900 border-purple-200',
  },
  {
    id: 'guided-procedures',
    code: 'CAT 06',
    shortLabel: 'Guided Procedures (4)',
    title: 'Ultrasound-Guided FNAC, Biopsy & Interventions',
    tagline: 'Real-time needle visualization for precision sampling',
    overview:
      'Minimally invasive, radiation-free interventional procedures performed under continuous real-time ultrasound guidance by senior radiologists—maximizing diagnostic yield while avoiding major vessels and vital structures.',
    probeRange: 'Sterile Real-Time Linear / Curvilinear Needle Guidance',
    clinicalScope: [
      'Precision cytology (FNAC) & core needle histopathology biopsies',
      'Continuous vascular Doppler mapping to safeguard adjacent vessels',
      'Integrated cytology/histopathology correlation with MD Pathologist',
    ],
    bannerImage: SONO_CDN_IMAGES.diagnosticTeam,
    bannerAlt: 'Interventional radiology team coordinating guided ultrasound biopsy protocol',
    accentBadge: 'bg-amber-100 text-amber-900 border-amber-200',
  },
];

const SILO_BASE = '/services/ultrasound-sonography';

/** All 34 requested Ultrasound & Sonography services mapped to their 9 canonical pillars. */
export const ALL_SONOGRAPHY_SERVICES: SonographyServiceItem[] = [
  // ── CATEGORY 1: CORE ULTRASOUND & SONOGRAPHY (3) ─────────────────────────
  {
    id: 'ultrasound',
    code: 'USG-01',
    name: 'Ultrasound',
    href: `${SILO_BASE}/ultrasound-scan`,
    pillarSlug: 'ultrasound-scan',
    categoryId: 'core-usg',
    tagline: 'Radiation-free high-frequency sound wave diagnostic imaging',
    summary:
      'Comprehensive real-time diagnostic ultrasound across abdominal, pelvic, small-parts, obstetric, vascular, and musculoskeletal systems—safe for children, adults, and serial clinical monitoring.',
    clinicalDetail:
      'Diagnostic ultrasound utilizes high-frequency acoustic waves reflected from internal soft tissues and flowing blood to create live cross-sectional images without X-ray exposure. At Henotic Diagnostics, every scan is performed and reported by an MD Radiologist using harmonic tissue imaging, speckle reduction, and spectral Color Doppler.',
    structuresEvaluated: [
      'Solid abdominal organs',
      'Pelvic & reproductive anatomy',
      'Superficial glands & lymph nodes',
      'Peripheral blood vessels',
      'Muscles, tendons & joints',
    ],
    keyIndications: [
      'Unexplained pain, swelling, or lump evaluation',
      'First-line radiation-free screening & follow-up',
      'Organ size, texture & vascularity assessment',
      'Pre-surgical anatomical mapping',
    ],
    transducer: 'Multi-Frequency Curvilinear, Linear & Endocavitary Suite',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'Depends on target region: abdominal scans need a 6–8h fast; pelvic/KUB scans require a full bladder; superficial scans need no preparation.',
    duration: '15–25 min',
    tat: '20–45 min',
    priceRange: '₹1,200 – ₹3,500',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.heroUltrasound,
  },
  {
    id: 'sonography',
    code: 'USG-02',
    name: 'Sonography',
    href: `${SILO_BASE}/ultrasound-scan`,
    pillarSlug: 'ultrasound-scan',
    categoryId: 'core-usg',
    tagline: 'PCPNDT-compliant clinical sonography with MD-signed reporting',
    summary:
      'Complete clinical sonography covering general, abdominal, gynecologic, small-parts, and Doppler examinations with printed high-resolution plates and instant digital WhatsApp reports.',
    clinicalDetail:
      'Often used interchangeably with ultrasound, clinical sonography at our Sector 15 Kharghar flagship center operates on calibrated high-end platforms (GE Voluson & Philips EPIQ class) with strict PCPNDT regulatory compliance, private changing rooms, and female radiologist availability on request.',
    structuresEvaluated: [
      'Liver, gallbladder & pancreas',
      'Kidneys, ureters & bladder',
      'Uterus, endometrium & ovaries',
      'Thyroid, breast & neck nodes',
      'Superficial soft tissues',
    ],
    keyIndications: [
      'Routine preventive health & organ screening',
      'Acute or chronic abdominal/pelvic discomfort',
      'Hormonal, thyroid, or menstrual evaluation',
      'Post-treatment disease tracking',
    ],
    transducer: 'GE Voluson / Philips EPIQ Class Digital Transducers',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'Confirm your target scan region during booking for exact fasting or hydration instructions. Wear comfortable, loose two-piece clothing.',
    duration: '15–30 min',
    tat: '20–45 min',
    priceRange: '₹1,200 – ₹3,800',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'usg-scan',
    code: 'USG-03',
    name: 'USG Scan',
    href: `${SILO_BASE}/ultrasound-scan`,
    pillarSlug: 'ultrasound-scan',
    categoryId: 'core-usg',
    tagline: 'Rapid same-day ultrasonography (USG) for urgent & routine orders',
    summary:
      'Fast-track ultrasonography (USG) scan appointments for physician referrals, health checkups, and urgent symptom triage—combining B-mode clarity with Color Doppler vascular flow analysis.',
    clinicalDetail:
      'A USG scan is the preferred first-line diagnostic investigation recommended across internal medicine, gynecology, urology, endocrinology, and orthopedics. Digital PACS archiving ensures prior scans can be directly compared during follow-up examinations for accurate interval growth or resolution tracking.',
    structuresEvaluated: [
      'Abdominal & retroperitoneal organs',
      'Urinary & pelvic tracts',
      'Vascular arterial/venous flow',
      'Small parts & soft tissue planes',
      'Dynamic cavity effusions',
    ],
    keyIndications: [
      'Urgent physician or ER diagnostic referral',
      'Pre-operative or corporate health evaluation',
      'Abnormal LFT, KFT, or tumor marker follow-up',
      'Free fluid, abscess, or cyst detection',
    ],
    transducer: 'Broadband B-Mode + Color / Power / Spectral Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      "Bring prior ultrasound/CT reports, doctor's prescription, and valid government photo ID (mandatory for PCPNDT-regulated scans).",
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,200 – ₹3,200',
    imageUrl: SONO_CDN_IMAGES.labImagingWing,
  },

  // ── CATEGORY 2: ABDOMEN & PELVIS SONOGRAPHY (7) ──────────────────────────
  {
    id: 'abdominal-ultrasound',
    code: 'USG-04',
    name: 'Abdominal Ultrasound',
    href: `${SILO_BASE}/whole-abdomen-ultrasound`,
    pillarSlug: 'whole-abdomen-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Detailed hepatobiliary, pancreatic, splenic & renal evaluation',
    summary:
      'High-resolution assessment of the liver, gallbladder, common bile duct, pancreas, spleen, abdominal aorta, and kidneys to diagnose fatty liver, gallstones, cysts, masses, and ascites.',
    clinicalDetail:
      'Fasting distends the gallbladder and minimizes overlying bowel gas, allowing razor-sharp visualization of the hepatobiliary tree and pancreatic head/body. Color Doppler overlays confirm portal vein patency, hepatic venous outflow, and intra-lesional vascular patterns for comprehensive clinical grading.',
    structuresEvaluated: [
      'Liver parenchyma & portal vein',
      'Gallbladder & common bile duct',
      'Pancreas & splenic axis',
      'Both kidneys (cortex & sinus)',
      'Abdominal aorta & IVC',
    ],
    keyIndications: [
      'Right upper quadrant pain or jaundice',
      'Elevated liver enzymes (SGOT/SGPT/ALP)',
      'Fatty liver (NAFLD/MASLD) grading',
      'Suspected gallstones or abdominal bloating',
    ],
    transducer: 'Curvilinear 2–5 MHz + High-Res Linear Gallbladder Sweep',
    prepTag: '6–8h Fast',
    prepInstructions:
      'Fast strictly for 6–8 hours prior to the scan (plain water sips allowed). Avoid milk, tea, coffee, or smoking to prevent gallbladder contraction.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,500 – ₹2,200',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'pelvic-ultrasound',
    code: 'USG-05',
    name: 'Pelvic Ultrasound',
    href: `${SILO_BASE}/pelvic-ultrasound`,
    pillarSlug: 'pelvic-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Transabdominal uterus, ovary, bladder & prostate mapping',
    summary:
      'Non-invasive evaluation of pelvic organs through a comfortably full urinary bladder acoustic window—identifying fibroids, ovarian cysts, PCOS morphology, pelvic inflammation, and bladder pathology.',
    clinicalDetail:
      'A distended urinary bladder gently displaces air-filled bowel loops upward, providing a crystal-clear acoustic window into the true pelvis. Female patients benefit from uterine volume, endometrial thickness, and bilateral ovarian follicle evaluation; male patients receive bladder wall, prostate volume, and post-void residual (PVR) measurements.',
    structuresEvaluated: [
      'Urinary bladder & ureteric jets',
      'Uterus, cervix & endometrial lining',
      'Bilateral ovaries & adnexa',
      'Pouch of Douglas (free fluid)',
      'Prostate gland (in male patients)',
    ],
    keyIndications: [
      'Irregular, painful, or heavy menstrual cycles',
      'Lower pelvic ache, bloating, or pressure',
      'PCOS, fibroid, or ovarian cyst monitoring',
      'Urinary frequency or incomplete emptying',
    ],
    transducer: 'Curvilinear 2–5 MHz Transabdominal + Color Doppler',
    prepTag: 'Full Bladder',
    prepInstructions:
      'Drink 4–5 glasses (≈1 liter) of plain water 1 hour before your appointment. Do NOT pass urine until the radiologist completes the first scan.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,400 – ₹2,000',
    imageUrl: SONO_CDN_IMAGES.anomalyScanSuite,
  },
  {
    id: 'abdomen-pelvis-ultrasound',
    code: 'USG-06',
    name: 'Abdomen Pelvis Ultrasound',
    href: `${SILO_BASE}/whole-abdomen-ultrasound`,
    pillarSlug: 'whole-abdomen-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Combined upper abdominal & pelvic diagnostic sweep',
    summary:
      'Dual-protocol scan uniting upper hepatobiliary imaging with complete lower abdominal and pelvic assessment in one single visit—ideal for multi-quadrant pain, fever workup, and annual checkups.',
    clinicalDetail:
      'By combining fasting gallbladder assessment with full-bladder pelvic evaluation, this study avoids repeat hospital trips and maps the entire abdominopelvic cavity systematically—from the subdiaphragmatic recesses down to the Pouch of Douglas or prostate base.',
    structuresEvaluated: [
      'Liver, gallbladder & bile ducts',
      'Pancreas, spleen & aorta',
      'Kidneys, ureters & bladder',
      'Uterus/ovaries or prostate gland',
      'Retroperitoneal lymph nodes & fluid',
    ],
    keyIndications: [
      'Generalized or shifting abdominal pain',
      'Unexplained fever, weight loss, or anemia',
      'Comprehensive preventive health checkup',
      'Pre-surgical abdominopelvic baseline',
    ],
    transducer: 'Curvilinear 2–5 MHz + Linear Bowel/Appendix Sweep',
    prepTag: 'Fast + Full Bladder',
    prepInstructions:
      'Fast 6–8 hours for solid foods/beverages, then drink 4–5 glasses of plain water 1 hour before the scan so the bladder is comfortably full.',
    duration: '20–25 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,500',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.heroUltrasound,
  },
  {
    id: 'whole-abdomen-ultrasound',
    code: 'USG-07',
    name: 'Whole Abdomen Ultrasound',
    href: `${SILO_BASE}/whole-abdomen-ultrasound`,
    pillarSlug: 'whole-abdomen-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Complete multi-organ scan including PVR & appendix sweep',
    summary:
      'Our most comprehensive single-session ultrasound covering solid organs, gallbladder, kidneys, urinary bladder with post-void residual (PVR), bowel loops, pelvic organs, and free fluid.',
    clinicalDetail:
      'Whole Abdomen Ultrasound establishes quantitative baselines for liver echogenicity and craniocaudal length, spleen size, renal cortical thickness, stone burden, prostate or uterine dimensions, and iliac fossa integrity. Color Doppler verifies major abdominal vessels whenever clinically indicated.',
    structuresEvaluated: [
      'Hepatobiliary & pancreatic complex',
      'Spleen, aorta & para-aortic area',
      'Kidneys, pelvicalyceal system & ureters',
      'Pre- & post-void urinary bladder',
      'Reproductive organs & iliac fossae',
    ],
    keyIndications: [
      'Master health checkup & fatty liver screening',
      'Persistent indigestion, nausea, or acidity',
      'Suspected renal calculi or urinary retention',
      'Monitoring chronic liver or kidney disease',
    ],
    transducer: 'Curvilinear 2–5 MHz + Linear 7–12 MHz Supplemental',
    prepTag: 'Fast + Full Bladder',
    prepInstructions:
      '6–8 hour overnight or daytime fast plus 1 liter of plain water 1 hour prior. Avoid carbonated drinks to reduce bowel gas artifacts.',
    duration: '20–30 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,600',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'whole-abdomen-sonography',
    code: 'USG-08',
    name: 'Whole Abdomen Sonography',
    href: `${SILO_BASE}/whole-abdomen-ultrasound`,
    pillarSlug: 'whole-abdomen-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Full-cavity diagnostic sonography with quantitative grading',
    summary:
      'Physician-preferred whole abdomen sonography delivering standardized fatty liver grading, gallstone sizing, kidney stone mapping, ascites quantification, and complete pelvic organ measurements.',
    clinicalDetail:
      'Designed for both acute diagnostics and longitudinal chronic-care tracking, Whole Abdomen Sonography records precise millimeter-level organ metrics alongside annotated greyscale and Doppler image plates so referring physicians can immediately correlate results with LFT, KFT, amylase, and urine reports.',
    structuresEvaluated: [
      'Liver lobes & hepatic/portal veins',
      'Gallbladder wall & calculus burden',
      'Pancreatic head, body & duct',
      'Bilateral kidneys & bladder PVR',
      'Uterus/adnexa or prostate volume',
    ],
    keyIndications: [
      'Metabolic syndrome & diabetes liver review',
      'Colicky abdominal or flank pain triage',
      'Abdominal distension or suspected ascites',
      'Annual executive preventive screening',
    ],
    transducer: 'Broadband Curvilinear Harmonic Array (2–5 MHz)',
    prepTag: 'Fast + Full Bladder',
    prepInstructions:
      'Maintain a 6–8 hour fast from food, milk, and juice. Sip plain water freely and complete 4–5 glasses 1 hour before arrival.',
    duration: '20–30 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,600',
    imageUrl: SONO_CDN_IMAGES.labImagingWing,
  },
  {
    id: 'upper-abdomen-sonography',
    code: 'USG-09',
    name: 'Upper Abdomen Sonography',
    href: `${SILO_BASE}/whole-abdomen-ultrasound`,
    pillarSlug: 'whole-abdomen-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Focused liver, gallbladder, CBD, pancreas & spleen scan',
    summary:
      'Targeted high-resolution evaluation of upper quadrant organs without requiring a full urinary bladder—ideal for rapid gallstone, fatty liver, jaundice, pancreatitis, and splenomegaly assessments.',
    clinicalDetail:
      'Upper Abdomen Sonography concentrates probe focus and depth settings exclusively on the right and left hypochondrium plus epigastrium, yielding superior detail of the gallbladder mucosa, biliary sludge, intrahepatic biliary radicals, pancreatic duct caliber, and splenic hilum.',
    structuresEvaluated: [
      'Liver segments & surface nodularity',
      'Gallbladder lumen & wall thickness',
      'Common bile duct (CBD) & portal vein',
      'Pancreas & epigastric retroperitoneum',
      'Spleen & upper bilateral kidneys',
    ],
    keyIndications: [
      'Post-meal upper right abdominal pain',
      'Suspected cholelithiasis or cholecystitis',
      'Abnormal bilirubin, SGOT, SGPT, or GGT',
      'Epigastric pain or raised serum lipase',
    ],
    transducer: 'Curvilinear 2–5 MHz + Linear Gallbladder/Liver Surface',
    prepTag: '6–8h Fast',
    prepInstructions:
      'Fast strictly for 6–8 hours prior (small sips of plain water only). No bladder filling required for isolated upper abdomen scans.',
    duration: '12–18 min',
    tat: '20–45 min',
    priceRange: '₹1,400 – ₹2,000',
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'lower-abdomen-sonography',
    code: 'USG-10',
    name: 'Lower Abdomen Sonography',
    href: `${SILO_BASE}/whole-abdomen-ultrasound`,
    pillarSlug: 'whole-abdomen-ultrasound',
    categoryId: 'abdomen-pelvis',
    tagline: 'Focused bladder, iliac fossa, appendix & pelvic organ study',
    summary:
      'Targeted imaging of the lower abdomen and pelvis to investigate right/left lower quadrant pain, suspected appendicitis, urinary bladder pathology, ureteric calculi, ovarian cysts, and uterine fibroids.',
    clinicalDetail:
      'Combining full-bladder transabdominal pelvic scanning with graded-compression linear sweeps of both iliac fossae, Lower Abdomen Sonography differentiates gynecological, urological, and gastrointestinal causes of lower abdominal discomfort cleanly and safely.',
    structuresEvaluated: [
      'Urinary bladder wall & lower ureters',
      'Uterus, cervix & bilateral adnexa',
      'Prostate gland & seminal vesicles',
      'Right iliac fossa (appendix zone)',
      'Lower abdominal lymph nodes & fluid',
    ],
    keyIndications: [
      'Right or left lower abdominal pain',
      'Suspected acute appendicitis or colitis',
      'Urinary burning, urgency, or hematuria',
      'Pelvic mass, cyst, or fibroid check',
    ],
    transducer: 'Curvilinear 2–5 MHz + Linear 7–12 MHz Graded Compression',
    prepTag: 'Full Bladder',
    prepInstructions:
      'Drink 4–5 glasses of plain water 1 hour before scan and hold urine. No fasting is required for isolated lower abdomen sonography.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,400 – ₹2,000',
    imageUrl: SONO_CDN_IMAGES.ntScanSuite,
  },

  // ── CATEGORY 3: UROLOGICAL, KUB, MALE PELVIS & INGUINAL (7) ──────────────
  {
    id: 'kidney-ultrasound',
    code: 'USG-11',
    name: 'Kidney Ultrasound',
    href: `${SILO_BASE}/kub-kidney-prostate-ultrasound`,
    pillarSlug: 'kub-kidney-prostate-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'Bilateral renal cortex, calculi, cyst & hydronephrosis scan',
    summary:
      'Dedicated bilateral renal imaging evaluating kidney length, cortical thickness, corticomedullary differentiation, renal stones, simple vs complex cysts, hydronephrosis, and parenchymal disease.',
    clinicalDetail:
      'Kidney Ultrasound is safe in patients with elevated creatinine or iodinated contrast allergies where CT scans may be deferred. Optional renal Color Doppler evaluates intrarenal resistive index (RI) and renal vein patency for medical renal disease and renovascular hypertension.',
    structuresEvaluated: [
      'Right & left kidney dimensions',
      'Renal cortex & medullary pyramids',
      'Pelvicalyceal system (hydronephrosis)',
      'Calculi size, location & shadowing',
      'Perinephric space & renal hilum',
    ],
    keyIndications: [
      'Flank pain or suspected renal colic',
      'Raised serum creatinine, urea, or eGFR drop',
      'Proteinuria, hematuria, or recurrent UTI',
      'Follow-up of renal cysts or nephrolithiasis',
    ],
    transducer: 'Curvilinear 2–5 MHz + Color Doppler Option',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting required. Drink 2–3 glasses of plain water 45–60 minutes before your scan for optimal acoustic visualization.',
    duration: '12–15 min',
    tat: '20–45 min',
    priceRange: '₹1,200 – ₹1,800',
    imageUrl: SONO_CDN_IMAGES.labImagingWing,
  },
  {
    id: 'kub-ultrasound',
    code: 'USG-12',
    name: 'KUB Ultrasound',
    href: `${SILO_BASE}/kub-kidney-prostate-ultrasound`,
    pillarSlug: 'kub-kidney-prostate-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'Kidney, Ureter & Bladder (KUB) stone & post-void flow scan',
    summary:
      'Complete urinary tract evaluation tracking stones from the renal calyces through the vesicoureteric junction (VUJ) into the bladder, paired with accurate pre-void and post-void residual (PVR) volume.',
    clinicalDetail:
      'KUB Ultrasound is the gold-standard radiation-free triage test for acute renal colic, urinary tract infections, and benign prostatic hyperplasia (BPH). Color Doppler detects twinkling artifacts behind small stones and confirms symmetrical ureteric urine jets entering the bladder.',
    structuresEvaluated: [
      'Bilateral kidneys & pelvicalyceal system',
      'Proximal & distal ureters / VUJ',
      'Urinary bladder capacity & wall',
      'Post-void residual (PVR) volume',
      'Prostate size (in male patients)',
    ],
    keyIndications: [
      'Severe flank-to-groin colicky pain',
      'Suspected kidney or ureteric stones',
      'Difficulty urinating or weak urinary stream',
      'Recurrent UTIs or blood in urine',
    ],
    transducer: 'Curvilinear 2–5 MHz + Twinkling Artifact Color Doppler',
    prepTag: 'Full Bladder',
    prepInstructions:
      'No fasting needed. Drink 4–5 glasses (1 L) of plain water 1 hour before scan and avoid emptying your bladder until instructed.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,500 – ₹2,200',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'prostate-ultrasound',
    code: 'USG-13',
    name: 'Prostate Ultrasound',
    href: `${SILO_BASE}/kub-kidney-prostate-ultrasound`,
    pillarSlug: 'kub-kidney-prostate-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'Prostate volume, BPH intravesical protrusion & PVR study',
    summary:
      'Accurate non-invasive assessment of prostate gland dimensions, volume in cubic centimeters (cc), median lobe protrusion, calcifications, bladder wall thickening, and residual urine retention.',
    clinicalDetail:
      'Performed transabdominally as a comfortable first-line check (or via dedicated TRUS when zonal/biopsy detail is ordered), Prostate Ultrasound quantifies benign prostatic enlargement (BPH) and assists urologists in correlating PSA levels, obstructive urinary symptoms, and medication efficacy.',
    structuresEvaluated: [
      'Prostate gland L×W×H & volume (cc)',
      'Intravesical prostatic protrusion (IPP)',
      'Bladder wall trabeculation & diverticula',
      'Seminal vesicles (symmetry)',
      'Post-void residual (PVR) volume',
    ],
    keyIndications: [
      'Frequent nighttime urination (nocturia)',
      'Hesitancy, dribbling, or weak stream',
      'Elevated serum PSA screening correlation',
      'BPH treatment & post-surgery monitoring',
    ],
    transducer: 'Curvilinear 2–5 MHz (Transabdominal) + TRUS Available',
    prepTag: 'Full Bladder',
    prepInstructions:
      'Drink 4–5 glasses of plain water 1 hour prior so the full bladder creates a clear window behind the pubic bone. You will void mid-exam for PVR.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,400 – ₹2,200',
    imageUrl: SONO_CDN_IMAGES.medicalImagingHero,
  },
  {
    id: 'scrotal-ultrasound',
    code: 'USG-14',
    name: 'Scrotal Ultrasound',
    href: `${SILO_BASE}/scrotal-groin-hernia-ultrasound`,
    pillarSlug: 'scrotal-groin-hernia-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'High-res scrotal Doppler for varicocele, hydrocele & swelling',
    summary:
      'Painless, radiation-free linear high-frequency imaging with Color Doppler to evaluate scrotal pain, swelling, hydrocele, varicocele reflux grading, epididymal cysts, and inguinoscrotal hernias.',
    clinicalDetail:
      'Performed in both supine and standing positions with Valsalva maneuver when indicated, Scrotal Ultrasound accurately grades pampiniform plexus venous reflux in male fertility evaluations and rapidly differentiates urgent surgical torsion from medical epididymo-orchitis.',
    structuresEvaluated: [
      'Bilateral testes & mediastinum testis',
      'Epididymis (head, body & tail)',
      'Pampiniform venous plexus (varicocele)',
      'Tunica vaginalis fluid (hydrocele)',
      'Spermatic cord & scrotal wall',
    ],
    keyIndications: [
      'Scrotal heaviness, aching, or enlargement',
      'Male infertility / varicocele grading',
      'Suspected epididymo-orchitis or infection',
      'Follow-up of hydrocele or spermatocele',
    ],
    transducer: 'High-Frequency Linear 7.5–15 MHz + Spectral Color Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting or bladder preparation needed. Maintain routine personal hygiene and wear supportive underwear to the appointment.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,600',
    imageUrl: SONO_CDN_IMAGES.fetalDopplerSuite,
  },
  {
    id: 'testicular-ultrasound',
    code: 'USG-15',
    name: 'Testicular Ultrasound',
    href: `${SILO_BASE}/scrotal-groin-hernia-ultrasound`,
    pillarSlug: 'scrotal-groin-hernia-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'Urgent Color Doppler blood flow & testicular mass evaluation',
    summary:
      'Focused testicular parenchymal and arterial Doppler scan assessing symmetry, microlithiasis, focal nodules, trauma/rupture, undescended testis, and acute vascular compromise (torsion).',
    clinicalDetail:
      'Using ultra-sensitive Power and Spectral Doppler waveforms, Testicular Ultrasound measures intratesticular arterial flow side-by-side against the contralateral testis. Acute sudden pain is prioritized for immediate same-slot triage to rule out testicular torsion rapidly.',
    structuresEvaluated: [
      'Testicular volume & parenchymal echo',
      'Intratesticular arterial & venous flow',
      'Focal solid or cystic testicular lesions',
      'Microcalcifications (microlithiasis)',
      'Inguinal canal (undescended testis)',
    ],
    keyIndications: [
      'Sudden or acute testicular pain (urgent)',
      'Palpable painless firm nodule or lump',
      'Scrotal trauma or sports injury check',
      'Undescended / retractile testis localization',
    ],
    transducer: 'High-Frequency Linear 10–18 MHz + Ultra-Sensitive Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No special preparation required. For sudden severe pain, call 08879327184 directly for emergency priority slot allocation.',
    duration: '15–20 min',
    tat: '20–30 min',
    priceRange: '₹1,800 – ₹2,600',
    imageUrl: SONO_CDN_IMAGES.heroUltrasound,
  },
  {
    id: 'groin-ultrasound',
    code: 'USG-16',
    name: 'Groin Ultrasound',
    href: `${SILO_BASE}/scrotal-groin-hernia-ultrasound`,
    pillarSlug: 'scrotal-groin-hernia-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'Dynamic groin lump, lymph node, femoral & vascular mapping',
    summary:
      'Targeted high-resolution evaluation of groin swellings, reactive vs abnormal lymph nodes, femoral/inguinal hernias, hematomas, abscesses, and underlying femoral vessels.',
    clinicalDetail:
      'Groin masses require careful differentiation between herniated bowel/omentum, enlarged lymph nodes, lipomas, saphena varix, pseudoaneurysms, or soft-tissue collections. Real-time Color Doppler and dynamic coughing/straining views provide definitive diagnostic clarity.',
    structuresEvaluated: [
      'Inguinal & femoral canal planes',
      'Superficial & deep groin lymph nodes',
      'Subcutaneous soft tissue & fat pads',
      'Common femoral artery & vein',
      'Adjacent tendon origins (adductor)',
    ],
    keyIndications: [
      'Visible or palpable lump in the groin',
      'Groin pain aggravated by walking or coughing',
      'Swollen tender lymph nodes or abscess',
      'Post-catheterization hematoma screening',
    ],
    transducer: 'High-Frequency Linear 10–15 MHz + Color Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting or water intake required. Wear loose, comfortable pants or shorts for easy access to the groin crease.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,600 – ₹2,400',
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'inguinal-ultrasound',
    code: 'USG-17',
    name: 'Inguinal Ultrasound',
    href: `${SILO_BASE}/scrotal-groin-hernia-ultrasound`,
    pillarSlug: 'scrotal-groin-hernia-ultrasound',
    categoryId: 'kub-urology',
    tagline: 'Direct/indirect hernia neck sizing & Valsalva dynamic test',
    summary:
      'Precision dynamic sonography of the inguinal canal, deep/superficial rings, and inferior epigastric vessels to detect direct vs indirect inguinal hernias, assess neck width, and rule out strangulation.',
    clinicalDetail:
      'Performed both at rest and during active Valsalva straining (supine and standing), Inguinal Ultrasound spots occult hernias that may be subtle on physical examination—giving general surgeons exact hernia neck diameter, sac contents (bowel vs omentum), and reducibility metrics before repair.',
    structuresEvaluated: [
      'Deep & superficial inguinal rings',
      'Inferior epigastric artery landmark',
      'Hernia sac contents & reducibility',
      'Spermatic cord & canal wall integrity',
      'Contralateral inguinal canal screen',
    ],
    keyIndications: [
      'Bulge appearing when lifting or coughing',
      'Unexplained dull ache in lower groin',
      'Pre-operative surgical hernia mapping',
      'Post-hernioplasty mesh/recurrence check',
    ],
    transducer: 'High-Frequency Linear 7.5–15 MHz (Dynamic Standing/Supine)',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting required. Bring any prior surgical notes if evaluating recurrent pain after a previous hernia mesh repair.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,600 – ₹2,400',
    imageUrl: SONO_CDN_IMAGES.labImagingWing,
  },

  // ── CATEGORY 4: THYROID, BREAST, NECK, SALIVARY & AXILLA (7) ─────────────
  {
    id: 'thyroid-ultrasound',
    code: 'USG-18',
    name: 'Thyroid Ultrasound',
    href: `${SILO_BASE}/thyroid-neck-parotid-ultrasound`,
    pillarSlug: 'thyroid-neck-parotid-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: 'ACR TI-RADS nodule scoring, goiter & thyroiditis Doppler',
    summary:
      'Ultra-sharp superficial imaging of both thyroid lobes, isthmus, and adjacent parathyroid/nodal stations using ACR TI-RADS risk classification to distinguish benign cysts/colloid nodules from suspicious lesions.',
    clinicalDetail:
      "Our high-frequency linear probes resolve sub-millimeter microcalcifications, echogenic foci, margin irregularity, and internal vascularity patterns. Reports include complete ACR TI-RADS point scores (TR1–TR5), clear FNAC eligibility recommendations, and Color Doppler 'thyroid inferno' grading for Graves' disease or Hashimoto's thyroiditis.",
    structuresEvaluated: [
      'Right & left thyroid lobes + volume',
      'Thyroid isthmus thickness',
      'Focal nodules (ACR TI-RADS 1–5)',
      'Perinodal & parenchymal Doppler flow',
      'Parathyroid zone & central neck nodes',
    ],
    keyIndications: [
      'Abnormal TSH, Free T3, or Free T4 levels',
      'Visible neck swelling or difficulty swallowing',
      'Solitary thyroid nodule or multinodular goiter',
      'Surveillance of prior thyroid nodules / cancer',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz + Color Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting needed. Avoid wearing necklaces, chains, or high turtleneck collars on the day of your scan.',
    duration: '15 min',
    tat: '20–45 min',
    priceRange: '₹1,500 – ₹2,200',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.medicalImagingHero,
  },
  {
    id: 'breast-ultrasound',
    code: 'USG-19',
    name: 'Breast Ultrasound',
    href: `${SILO_BASE}/breast-axilla-ultrasound`,
    pillarSlug: 'breast-axilla-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: 'ACR BI-RADS dense breast screening & lump characterization',
    summary:
      'Radiation-free, pain-free bilateral or targeted breast sonography with standardized ACR BI-RADS reporting to differentiate simple fluid cysts, fibroadenomas, mastitis, and suspicious solid masses.',
    clinicalDetail:
      'Breast Ultrasound is the ideal first-line test for women under 40, pregnant or lactating mothers, and patients with dense breast tissue where mammography alone can miss subtle lesions. Performed with dignity and privacy by female radiologists available on request, including ipsilateral axilla node mapping.',
    structuresEvaluated: [
      'Four quadrants + retroareolar zone',
      'Ductal ectasia & intraductal lesions',
      'Cyst vs solid mass morphology',
      'Color Doppler internal vascularity',
      'Ipsilateral axillary lymph nodes',
    ],
    keyIndications: [
      'Palpable breast lump, thickening, or nodularity',
      'Localized breast pain, redness, or swelling',
      'Nipple discharge or skin retraction',
      'Supplemental screening for dense breasts',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz + Elastography',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting required. Avoid applying powder, deodorant, or lotion to the chest/underarms on the day of the scan.',
    duration: '20–25 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,800',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.anomalyScanSuite,
  },
  {
    id: 'neck-ultrasound',
    code: 'USG-20',
    name: 'Neck Ultrasound',
    href: `${SILO_BASE}/thyroid-neck-parotid-ultrasound`,
    pillarSlug: 'thyroid-neck-parotid-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: 'Complete cervical lymph node (Levels I–VI) & mass survey',
    summary:
      'Systematic evaluation of the anterior and lateral neck triangles mapping cervical lymph node levels, thyroid/salivary glands, branchial cleft or thyroglossal cysts, lipomas, and vascular structures.',
    clinicalDetail:
      'Cervical lymph node architecture—including fatty hilum preservation, short-axis diameter, cortical thickness, and Doppler hilar vs peripheral flow—helps distinguish benign reactive nodes from tuberculous lymphadenitis, lymphoma, or metastatic involvement.',
    structuresEvaluated: [
      'Cervical lymph nodes (Levels I–VI)',
      'Thyroid & major salivary glands',
      'Carotid sheath & jugular vein screen',
      'Midline cystic/solid neck lesions',
      'Subcutaneous soft tissues & fascia',
    ],
    keyIndications: [
      'Persistent neck lump or swollen glands',
      'Chronic fever or night sweats workup',
      'Pre-treatment staging for head & neck issues',
      'Post-infection lymph node follow-up',
    ],
    transducer: 'High-Frequency Linear 10–18 MHz + Spectral Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting needed. Wear an open-collar shirt/top and remove chains or heavy earrings prior to scanning.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,600 – ₹2,400',
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    id: 'neck-sonography',
    code: 'USG-21',
    name: 'Neck Sonography',
    href: `${SILO_BASE}/thyroid-neck-parotid-ultrasound`,
    pillarSlug: 'thyroid-neck-parotid-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: 'High-definition multi-compartment neck & nodal sonography',
    summary:
      'Detailed high-resolution sonography covering the entire soft-tissue anatomy of the neck, quantifying node morphology, vascularity indices, and cystic vs solid neck swellings for ENT & oncology planning.',
    clinicalDetail:
      'Neck Sonography pairs anatomical cross-sections with standardized Level I–VI nodal mapping, enabling ENT surgeons, physicians, and oncologists to pinpoint optimal targets if ultrasound-guided FNAC or core biopsy is needed later.',
    structuresEvaluated: [
      'Bilateral anterior & posterior triangles',
      'Submental & submandibular stations',
      'Thyroid gland & isthmus',
      'Parotid/submandibular gland borders',
      'Deep cervical fascial spaces',
    ],
    keyIndications: [
      'Unilateral neck swelling or stiffness',
      'Suspected TB lymphadenitis or lipoma',
      'Hoarseness or vocal cord region screening',
      'Follow-up of congenital neck cysts',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz + Power Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No special fasting needed. Bring previous ENT notes, antibiotic prescriptions, or prior neck scans for comparison.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,600 – ₹2,400',
    imageUrl: SONO_CDN_IMAGES.labImagingWing,
  },
  {
    id: 'parotid-ultrasound',
    code: 'USG-22',
    name: 'Parotid Ultrasound',
    href: `${SILO_BASE}/thyroid-neck-parotid-ultrasound`,
    pillarSlug: 'thyroid-neck-parotid-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: "Focused parotid gland, Stensen's duct & pre-auricular scan",
    summary:
      "Precision imaging of superficial and accessible deep lobes of the parotid gland to diagnose parotid stones (sialolithiasis), acute sialadenitis, pleomorphic adenoma, Warthin's tumor, and intraparotid lymph nodes.",
    clinicalDetail:
      'Using small-footprint high-frequency transducers contoured behind the jawline, Parotid Ultrasound visualizes fine intraparotid ducts, retromandibular vein landmarks (separating superficial vs deep lobes), and exact tumor border vascularity prior to ENT intervention.',
    structuresEvaluated: [
      'Superficial & deep parotid lobes',
      "Stensen's duct caliber & calculi",
      'Intraparotid lymph nodes',
      'Retromandibular vein landmark',
      'Pre-auricular soft tissues',
    ],
    keyIndications: [
      'Swelling in front of or below the ear',
      'Jaw pain worsening during meals',
      'Dry mouth or suspected salivary duct stone',
      'Firm painless pre-auricular nodule',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz (Small-Footprint Probe)',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting required. Avoid heavy beard oils or creams along the jawline prior to the examination.',
    duration: '15 min',
    tat: '20–45 min',
    priceRange: '₹1,600 – ₹2,300',
    imageUrl: SONO_CDN_IMAGES.medicalImagingHero,
  },
  {
    id: 'salivary-gland-ultrasound',
    code: 'USG-23',
    name: 'Salivary Gland Ultrasound',
    href: `${SILO_BASE}/thyroid-neck-parotid-ultrasound`,
    pillarSlug: 'thyroid-neck-parotid-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: 'Bilateral parotid, submandibular & sublingual duct study',
    summary:
      "Comprehensive evaluation of all major salivary glands (parotid, submandibular, sublingual) and Wharton's/Stensen's ducts for stones, chronic sialadenitis, Sjögren's syndrome changes, cysts, and masses.",
    clinicalDetail:
      'Ultrasound is the undisputed first-line imaging test for salivary gland pathology because it detects both radiopaque and radiolucent stones down to 2 mm while visualizing ductal dilation, glandular heterogeneity, and hyperemia in real time with zero radiation.',
    structuresEvaluated: [
      'Bilateral parotid glands',
      'Bilateral submandibular glands',
      'Sublingual floor-of-mouth region',
      "Wharton's & Stensen's ducts",
      'Adjacent level Ib & II lymph nodes',
    ],
    keyIndications: [
      'Recurrent cheek or under-jaw swelling',
      'Meal-time pain suggesting duct blockage',
      "Autoimmune dry mouth (Sjögren's screen)",
      'Suspected salivary cyst, mucocele, or tumor',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz + Color Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting needed. Drink normal fluids; staying hydrated helps highlight mildly dilated salivary ducts.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,500',
    imageUrl: SONO_CDN_IMAGES.ntScanSuite,
  },
  {
    id: 'axilla-ultrasound',
    code: 'USG-24',
    name: 'Axilla Ultrasound',
    href: `${SILO_BASE}/breast-axilla-ultrasound`,
    pillarSlug: 'breast-axilla-ultrasound',
    categoryId: 'small-parts-neck',
    tagline: 'Underarm lymph node, accessory breast & abscess mapping',
    summary:
      'Targeted high-frequency scan of the axillary vault assessing lymph node cortical thickness and fatty hilum, accessory breast tissue, hidradenitis abscesses, sebaceous cysts, and axillary vessels.',
    clinicalDetail:
      'Often paired with Breast Ultrasound for complete oncology staging or performed standalone for painful underarm lumps, Axilla Ultrasound accurately distinguishes benign reactive nodes (post-infection or post-vaccination) from suspicious nodes requiring guided FNAC.',
    structuresEvaluated: [
      'Level I–III axillary lymph nodes',
      'Cortical thickness & fatty hilum',
      'Accessory axillary breast tissue',
      'Subcutaneous cysts or abscesses',
      'Axillary artery & vein flow',
    ],
    keyIndications: [
      'Painful or firm lump in the armpit',
      'Cyclical underarm fullness or swelling',
      'Breast cancer screening / nodal staging',
      'Recurrent boil or abscess evaluation',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz + Power Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting required. Avoid applying deodorant, roll-on, talcum powder, or lotion under the arms on the day of your scan.',
    duration: '15 min',
    tat: '20–45 min',
    priceRange: '₹1,500 – ₹2,200',
    imageUrl: SONO_CDN_IMAGES.heroUltrasound,
  },

  // ── CATEGORY 5: SOFT TISSUE, MSK, VASCULAR, SMALL PARTS & ENDO (6) ───────
  {
    id: 'soft-tissue-ultrasound',
    code: 'USG-25',
    name: 'Soft Tissue Ultrasound',
    href: `${SILO_BASE}/msk-soft-tissue-vascular-ultrasound`,
    pillarSlug: 'msk-soft-tissue-vascular-ultrasound',
    categoryId: 'msk-vascular-endo',
    tagline: 'High-resolution bump, lipoma, cyst, foreign body & abscess scan',
    summary:
      'Rapid superficial characterization of skin and subcutaneous lumps across the trunk, limbs, scalp, or back—differentiating benign lipomas, ganglion/sebaceous cysts, hematomas, abscesses, and vascular malformations.',
    clinicalDetail:
      'Soft Tissue Ultrasound maps exact lesion depth, plane (dermal, subcutaneous, or intramuscular), internal vascularity, and proximity to nearby nerves or arteries—plus detects non-radiopaque retained foreign bodies such as wood splinters, thorns, or glass fragments invisible on X-ray.',
    structuresEvaluated: [
      'Epidermis, dermis & subcutis',
      'Fascial planes & superficial muscle',
      'Internal Doppler blood flow pattern',
      'Fluid pocket / abscess volume',
      'Adjacent nerves & vascular bundles',
    ],
    keyIndications: [
      'New or enlarging lump anywhere on body',
      'Red, warm, painful swelling (cellulitis vs abscess)',
      'Suspected lipoma, ganglion, or sebaceous cyst',
      'Splinter, thorn, or glass foreign body check',
    ],
    transducer: 'High-Frequency Linear 12–18 MHz + Gel Stand-Off Pad',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No preparation required. Wear clothing that allows easy exposure of the affected skin area.',
    duration: '15 min',
    tat: '20–45 min',
    priceRange: '₹1,500 – ₹2,300',
    imageUrl: SONO_CDN_IMAGES.modernLab,
  },
  {
    id: 'musculoskeletal-ultrasound',
    code: 'USG-26',
    name: 'Musculoskeletal Ultrasound',
    href: `${SILO_BASE}/msk-soft-tissue-vascular-ultrasound`,
    pillarSlug: 'msk-soft-tissue-vascular-ultrasound',
    categoryId: 'msk-vascular-endo',
    tagline: 'Dynamic tendon, ligament, muscle tear & joint effusion scan',
    summary:
      'Real-time dynamic MSK sonography of the shoulder, elbow, wrist, knee, ankle, and plantar fascia—visualizing rotator cuff tears, tendinitis, carpal tunnel compression, bursitis, muscle strains, and synovitis.',
    clinicalDetail:
      'Unlike static MRI, Musculoskeletal Ultrasound lets the radiologist examine tendons and ligaments while you actively move the joint—catching subtle impingement, subluxation, and partial tears in motion, with painless side-by-side comparison to the healthy opposite limb.',
    structuresEvaluated: [
      'Rotator cuff, Achilles & patellar tendons',
      'Peripheral ligaments & muscle bellies',
      'Joint recess fluid & synovial Doppler',
      'Bursae (subacromial, trochanteric)',
      'Median / ulnar peripheral nerves',
    ],
    keyIndications: [
      'Shoulder pain or suspected rotator cuff tear',
      'Heel pain (plantar fasciitis) or Achilles injury',
      'Wrist swelling, ganglion, or carpal tunnel',
      'Sports muscle tear, hematoma, or joint effusion',
    ],
    transducer: 'Ultra-High-Frequency Linear 12–18 MHz (Dynamic MSK)',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting needed. Wear flexible, loose clothing (e.g., sleeveless top for shoulder, shorts for knee/ankle). Bring prior X-ray/MRI reports.',
    duration: '20–30 min',
    tat: '20–45 min',
    priceRange: '₹2,000 – ₹3,200',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.diagnosticTeam,
  },
  {
    id: 'vascular-ultrasound',
    code: 'USG-27',
    name: 'Vascular Ultrasound',
    href: `${SILO_BASE}/msk-soft-tissue-vascular-ultrasound`,
    pillarSlug: 'msk-soft-tissue-vascular-ultrasound',
    categoryId: 'msk-vascular-endo',
    tagline: 'Color & Spectral Doppler for arteries, veins, DVT & carotids',
    summary:
      'Non-invasive hemodynamic assessment of arterial and venous blood flow across neck carotids, upper/lower limbs, and abdominal vessels—diagnosing DVT blood clots, varicose vein reflux, PAD stenosis, and aneurysms.',
    clinicalDetail:
      'By combining B-mode vessel wall plaque imaging with pulse-wave spectral Doppler velocity waveforms (PSV/EDV ratios), Vascular Ultrasound measures real-time blood direction, flow volume, valve competence, and arterial narrowing safely without contrast dye or catheters.',
    structuresEvaluated: [
      'Deep & superficial veins (DVT / reflux)',
      'Arterial wall plaque & lumen stenosis',
      'Carotid & vertebral neck arteries',
      'Spectral waveform velocity ratios',
      'Perforator veins & vascular grafts',
    ],
    keyIndications: [
      'Sudden leg swelling, calf pain, or redness (DVT)',
      'Varicose veins, ankle discoloration, or ulcers',
      'Dizziness, TIA, or stroke risk (carotid check)',
      'Cold feet, leg cramps while walking (PAD)',
    ],
    transducer: 'Linear 5–12 MHz & Curvilinear Spectral Color Doppler',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting required for limb/carotid Doppler. (Renal/mesenteric abdominal Doppler requires a 6–8 hour fast.) Avoid smoking/caffeine 2h prior.',
    duration: '25–35 min',
    tat: '30–60 min',
    priceRange: '₹2,200 – ₹3,800',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.fetalDopplerSuite,
  },
  {
    id: 'small-parts-ultrasound',
    code: 'USG-28',
    name: 'Small Parts Ultrasound',
    href: `${SILO_BASE}/msk-soft-tissue-vascular-ultrasound`,
    pillarSlug: 'msk-soft-tissue-vascular-ultrasound',
    categoryId: 'msk-vascular-endo',
    tagline: 'Ultra-sharp superficial imaging for glands, orbit & surface organs',
    summary:
      'Dedicated high-frequency superficial protocol for thyroid, parathyroid, breast, scrotum, salivary glands, lymph nodes, abdominal wall hernias, and localized focal swellings anywhere near the skin surface.',
    clinicalDetail:
      'Small Parts Ultrasound utilizes shorter acoustic wavelengths (12–18 MHz) that trade deep penetration for extraordinary spatial detail—revealing micro-cysts, septations, calcification patterns, and fine Doppler neo-vascularity down to a fraction of a millimeter.',
    structuresEvaluated: [
      'Thyroid & parathyroid beds',
      'Salivary glands & facial soft tissue',
      'Breast & axillary tail tissues',
      'Scrotal/inguinal superficial structures',
      'Localized cutaneous & focal masses',
    ],
    keyIndications: [
      'Superficial organ swelling or asymmetry',
      'Targeted lump characterization',
      'Endocrine, ENT, or breast specialist workup',
      'Monitoring benign superficial nodules',
    ],
    transducer: 'Broadband High-Frequency Linear Array 12–18 MHz',
    prepTag: 'No Prep Needed',
    prepInstructions:
      'No fasting or water filling needed. Remove jewelry, chains, or topical creams over the targeted examination zone.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,500 – ₹2,500',
    imageUrl: SONO_CDN_IMAGES.medicalImagingHero,
  },
  {
    id: 'transvaginal-ultrasound',
    code: 'USG-29',
    name: 'Transvaginal Ultrasound',
    href: `${SILO_BASE}/pelvic-ultrasound`,
    pillarSlug: 'pelvic-ultrasound',
    categoryId: 'msk-vascular-endo',
    tagline: 'High-res TVS gynecologic, fertility & endometrial imaging',
    summary:
      'Exceptionally detailed internal pelvic ultrasound performed with a slender, sanitized, sterile-sheathed probe—ideal for endometrial thickness, small fibroids, PCOS/antral follicle count, early pregnancy viability, and ectopic screening.',
    clinicalDetail:
      'Because the endocavitary transducer lies directly adjacent to the uterus and ovaries without passing through abdominal wall tissue or gas, Transvaginal Ultrasound (TVS) yields markedly superior clarity compared to abdominal scans. Always performed with strict privacy, single-use sterile probe covers, a chaperone present, and female radiologist preference.',
    structuresEvaluated: [
      'Endometrial thickness & trilaminar pattern',
      'Uterine cavity, polyps & small fibroids',
      'Ovarian antral follicle count (AFC)',
      'Tubal / adnexal masses & hydrosalpinx',
      'Early intrauterine gestation sac',
    ],
    keyIndications: [
      'Fertility evaluation & follicular monitoring',
      'Abnormal uterine bleeding or thick endometrium',
      'Early pregnancy dating or pain/bleeding check',
      'Suspicion of polyps, endometriosis, or cysts',
    ],
    transducer: 'Endocavitary 5–9 MHz Sterile-Sheathed Transvaginal Probe',
    prepTag: 'Empty Bladder',
    prepInstructions:
      'Empty your urinary bladder completely right before entering the scan room for maximum comfort and image clarity. No fasting needed.',
    duration: '15–20 min',
    tat: '20–45 min',
    priceRange: '₹1,800 – ₹2,600',
    imageUrl: SONO_CDN_IMAGES.anomalyScanSuite,
  },
  {
    id: 'transrectal-ultrasound',
    code: 'USG-30',
    name: 'Transrectal Ultrasound',
    href: `${SILO_BASE}/pelvic-ultrasound`,
    pillarSlug: 'pelvic-ultrasound',
    categoryId: 'msk-vascular-endo',
    tagline: 'High-resolution TRUS prostate zonal & seminal vesicle scan',
    summary:
      'Precision internal evaluation of the prostate peripheral/transitional zones, ejaculatory ducts, seminal vesicles, and lower rectum using a lubricated, sterile-covered high-frequency endocavitary transducer.',
    clinicalDetail:
      'Transrectal Ultrasound (TRUS) offers far higher spatial resolution than transabdominal prostate scans—essential for evaluating abnormal PSA density, persistent prostatitis, obstructive azoospermia/ejaculatory duct cysts in male fertility, and planning targeted prostate biopsies.',
    structuresEvaluated: [
      'Prostate peripheral & central zones',
      'Capsular margin & calcifications',
      'Seminal vesicles & vas deferens ampulla',
      'Ejaculatory ducts (cysts/dilation)',
      'Periprostatic Doppler vascularity',
    ],
    keyIndications: [
      'Elevated PSA or abnormal DRE follow-up',
      'Male infertility / low ejaculate volume workup',
      'Chronic pelvic pain or recurrent prostatitis',
      'Exact prostate volume & biopsy mapping',
    ],
    transducer: 'Endocavitary Bi-Plane 5–9 MHz Sterile TRUS Probe',
    prepTag: 'Empty Bladder',
    prepInstructions:
      'Empty your bladder and pass stools naturally prior to the exam; our desk may advise a mild cleansing enema for diagnostic clarity if ordered by your urologist.',
    duration: '15–25 min',
    tat: '30–45 min',
    priceRange: '₹2,400 – ₹3,500',
    imageUrl: SONO_CDN_IMAGES.requisitionDesk,
  },

  // ── CATEGORY 6: ULTRASOUND-GUIDED INTERVENTIONAL PROCEDURES (4) ──────────
  {
    id: 'guided-ultrasound',
    code: 'USG-31',
    name: 'Guided Ultrasound',
    href: `${SILO_BASE}/ultrasound-guided-fnac-biopsy`,
    pillarSlug: 'ultrasound-guided-fnac-biopsy',
    categoryId: 'guided-procedures',
    tagline: 'Real-time acoustic navigation for minimally invasive procedures',
    summary:
      'Continuous real-time ultrasound visualization guiding needles, drains, or therapeutic injections directly to target cysts, abscesses, fluid collections, joints, or nodules while avoiding critical nerves and blood vessels.',
    clinicalDetail:
      'Real-time Guided Ultrasound eliminates blind puncture risks by confirming millimeter-level needle tip placement on screen throughout the entire procedure. Performed under strict aseptic precautions with local anesthesia for outpatient comfort and minimal recovery time.',
    structuresEvaluated: [
      'Exact lesion depth & safe needle trajectory',
      'Overlying arteries, veins & nerves',
      'Real-time needle tip progression',
      'Post-procedure hematoma exclusion',
      'Fluid pocket decompression confirmation',
    ],
    keyIndications: [
      'Pleural or ascitic fluid aspiration/tap',
      'Abscess, seroma, or large cyst drainage',
      'Targeted joint or bursal therapeutic injection',
      'Pre-procedure localization marking',
    ],
    transducer: 'Sterile Real-Time Linear / Curvilinear Needle Guidance',
    prepTag: 'Coagulation Profile',
    prepInstructions:
      'Share current blood thinners (aspirin, clopidogrel, warfarin, DOACs) and recent CBC / PT-INR reports with our radiology desk before scheduling.',
    duration: '25–45 min',
    tat: 'Procedure note: 45 min',
    priceRange: '₹2,800 – ₹6,500',
    imageUrl: SONO_CDN_IMAGES.diagnosticTeam,
  },
  {
    id: 'guided-fnac',
    code: 'USG-32',
    name: 'Guided FNAC',
    href: `${SILO_BASE}/ultrasound-guided-fnac-biopsy`,
    pillarSlug: 'ultrasound-guided-fnac-biopsy',
    categoryId: 'guided-procedures',
    tagline: 'Ultrasound-guided Fine Needle Aspiration Cytology sampling',
    summary:
      'Ultra-fine needle cytology sampling performed under real-time ultrasound guidance for thyroid nodules, cervical/axillary lymph nodes, breast lumps, salivary masses, and deep soft-tissue lesions—minimizing non-diagnostic smears.',
    clinicalDetail:
      'Blind FNAC can miss small or partially cystic nodules. Our ultrasound-guided FNAC directly targets the solid, viable vascularized component of the lesion with sterile 23–25G needles, immediately reviewed alongside our MD Pathologist Dr. Amulya Patil for rapid, high-adequacy cytology slides.',
    structuresEvaluated: [
      'Thyroid TR3–TR5 target nodules',
      'Cervical, supraclavicular & axillary nodes',
      'Solid components of complex breast cysts',
      'Parotid / submandibular gland masses',
      'Abdominal wall / superficial lumps',
    ],
    keyIndications: [
      'ACR TI-RADS indicated thyroid nodule check',
      'Persistent suspicious lymph node enlargement',
      'Evaluation of indeterminate breast or neck mass',
      'Repeat sampling after prior inconclusive FNAC',
    ],
    transducer: 'Sterile High-Freq Linear 10–15 MHz + Color Doppler Mapping',
    prepTag: 'Coagulation Profile',
    prepInstructions:
      'No fasting needed for superficial FNAC. Inform us if taking blood thinners, bring prior ultrasound/PET-CT scans, and arrange a companion for comfort.',
    duration: '25–35 min',
    tat: 'Cytology: 24–48 hrs',
    priceRange: '₹3,500 – ₹5,500',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.modernLab,
  },
  {
    id: 'guided-biopsy',
    code: 'USG-33',
    name: 'Guided Biopsy',
    href: `${SILO_BASE}/ultrasound-guided-fnac-biopsy`,
    pillarSlug: 'ultrasound-guided-fnac-biopsy',
    categoryId: 'guided-procedures',
    tagline: 'Precision ultrasound-guided core needle biopsy (histopathology)',
    summary:
      'Minimally invasive core needle tissue biopsy performed under local anesthesia and live ultrasound guidance for definitive histopathology, IHC receptor markers (ER/PR/HER2), and molecular/NGS profiling.',
    clinicalDetail:
      'Unlike cytology, a core Guided Biopsy harvests intact tissue cylinders preserving architectural structure—critical for breast cancer grading, liver focal lesions, lymph node subtyping (lymphoma), and soft-tissue sarcoma assessment. Continuous Doppler guidance keeps major vessels completely protected throughout sampling.',
    structuresEvaluated: [
      'Breast BI-RADS 4/5 solid masses',
      'Focal liver & abdominal lesions',
      'Deep/superficial enlarged lymph nodes',
      'Soft-tissue & musculoskeletal masses',
      'Perilesional vascular safety corridor',
    ],
    keyIndications: [
      'Definitive diagnosis of suspicious solid mass',
      'Histopathology & IHC receptor (ER/PR/HER2) panel',
      'Tissue acquisition for somatic NGS profiling',
      'When FNAC is insufficient for full subtyping',
    ],
    transducer: 'Sterile Linear/Curvilinear + Automated Core Biopsy Gun',
    prepTag: 'Coagulation Profile',
    prepInstructions:
      'Mandatory pre-procedure checklist: recent CBC, PT-INR, aPTT, blood-thinner review (hold as directed by physician), prior scans, and 1 accompanying adult.',
    duration: '35–55 min',
    tat: 'Histopath: 3–5 days',
    priceRange: '₹6,500 – ₹14,500',
    popular: true,
    imageUrl: SONO_CDN_IMAGES.labImagingWing,
  },
  {
    id: 'ultrasound-guided-procedure',
    code: 'USG-34',
    name: 'Ultrasound Guided Procedure',
    href: `${SILO_BASE}/ultrasound-guided-fnac-biopsy`,
    pillarSlug: 'ultrasound-guided-fnac-biopsy',
    categoryId: 'guided-procedures',
    tagline: 'End-to-end interventional USG diagnostic & therapeutic suite',
    summary:
      'Comprehensive outpatient interventional radiology portfolio encompassing guided FNAC, core needle biopsy, diagnostic fluid aspiration, cyst/abscess drainage, and pre-surgical wire or skin-mark localization.',
    clinicalDetail:
      'Every Ultrasound Guided Procedure follows an ISO-aligned aseptic protocol: pre-procedure imaging review, written informed consent, vital monitoring, sterile draped field, buffered local anesthesia, continuous ultrasound needle tracking, short post-procedure observation, and coordinated sample dispatch to pathology/microbiology.',
    structuresEvaluated: [
      'Target lesion vascularity & access route',
      'Pleural / peritoneal fluid pockets',
      'Thyroid, breast, node & liver targets',
      'Soft tissue abscesses & ganglion cysts',
      'Immediate post-procedure hemostasis',
    ],
    keyIndications: [
      'Diagnostic tapping of pleural/ascitic fluid',
      'Image-guided biopsy & FNAC tissue sampling',
      'Targeted therapeutic cyst or abscess aspiration',
      'Minimally invasive outpatient intervention',
    ],
    transducer: 'Sterile Interventional Ultrasound & Biopsy-Guide System',
    prepTag: 'Coagulation Profile',
    prepInstructions:
      'Contact our radiology desk at 08879327184 prior to arrival to confirm fasting, coagulation lab (PT/INR, platelets), and blood-thinner guidance.',
    duration: '30–60 min',
    tat: 'Same-day note • Lab 1–5d',
    priceRange: '₹3,500 – ₹15,000',
    imageUrl: SONO_CDN_IMAGES.requisitionDesk,
  },
];

export const FEATURED_SONOGRAPHY_PACKAGES: UltrasoundFeaturedPackage[] = [
  {
    id: 'pkg-whole-abdomen-pelvis',
    code: 'USG-PKG-ABD',
    badgeNumber: 1,
    topPillLabel: 'Most Booked Scan',
    title: 'Whole Abdomen & Pelvis USG',
    subtitle:
      'Complete multi-organ ultrasound evaluating liver, gallbladder, pancreas, spleen, kidneys, ureters, bladder (with PVR), and pelvic organs.',
    price: '1,800',
    offerPrice: 1800,
    mrp: '2,600',
    mrpNumeric: 2600,
    savings: '800',
    discountBadge: '31% OFF',
    tat: 'Report in 20–45 min',
    prep: '6–8h Fast + Full Bladder',
    popular: true,
    tags: ['ABDOMEN', 'KUB', 'PELVIS', 'PVR'],
    imageUrl: SONO_CDN_IMAGES.ultrasoundSuite,
    imageAlt: 'Whole Abdomen and Pelvis Ultrasound Examination at Henotic Diagnostics',
    highlights: [
      'Fatty liver grading, gallstones & bile duct check',
      'Bilateral kidneys, stones & hydronephrosis screen',
      'Uterus/ovaries or prostate volume + PVR residual',
      'MD Radiologist signed print + digital WhatsApp PDF',
    ],
    linkedServiceIds: ['whole-abdomen-ultrasound', 'abdomen-pelvis-ultrasound', 'kub-ultrasound'],
  },
  {
    id: 'pkg-thyroid-neck-doppler',
    code: 'USG-PKG-NECK',
    badgeNumber: 2,
    topPillLabel: 'High-Freq 18 MHz',
    title: 'Thyroid, Neck & Small Parts',
    subtitle:
      'High-frequency linear superficial imaging with Color Doppler, ACR TI-RADS nodule risk scoring, and cervical lymph node Level I–VI mapping.',
    price: '1,650',
    offerPrice: 1650,
    mrp: '2,400',
    mrpNumeric: 2400,
    savings: '750',
    discountBadge: '31% OFF',
    tat: 'Report in 20–45 min',
    prep: 'No Fasting Required',
    tags: ['TI-RADS', 'DOPPLER', 'NODES'],
    imageUrl: SONO_CDN_IMAGES.medicalImagingHero,
    imageAlt: 'High-Frequency Thyroid and Neck Ultrasound Console at Henotic Diagnostics',
    highlights: [
      'ACR TI-RADS 1–5 standardized nodule scoring',
      'Color Doppler thyroiditis & parathyroid check',
      'Cervical lymph node Level I–VI assessment',
      'No fasting or special preparation needed',
    ],
    linkedServiceIds: ['thyroid-ultrasound', 'neck-ultrasound', 'salivary-gland-ultrasound'],
  },
  {
    id: 'pkg-womens-breast-pelvis',
    code: 'USG-PKG-WOMENS',
    badgeNumber: 3,
    topPillLabel: "Women's Imaging",
    title: 'Breast + Axilla & Pelvic / TVS',
    subtitle:
      'Radiation-free ACR BI-RADS bilateral breast & axilla sonography paired with comfortable pelvic or high-resolution transvaginal (TVS) options.',
    price: '2,900',
    offerPrice: 2900,
    mrp: '4,200',
    mrpNumeric: 4200,
    savings: '1,300',
    discountBadge: '31% OFF',
    tat: 'Report in 30–45 min',
    prep: 'Female Radiologist Available',
    tags: ['BI-RADS', 'AXILLA', 'TVS OPTION'],
    imageUrl: SONO_CDN_IMAGES.anomalyScanSuite,
    imageAlt: "Women's Imaging Ultrasound Suite at Henotic Diagnostics",
    highlights: [
      'ACR BI-RADS breast density & lump classification',
      'Ipsilateral & bilateral axillary lymph node screen',
      'Private scan room with chaperone & female MD',
      'No radiation — safe for under-40 & dense tissue',
    ],
    linkedServiceIds: ['breast-ultrasound', 'axilla-ultrasound', 'transvaginal-ultrasound'],
  },
  {
    id: 'pkg-guided-fnac-biopsy',
    code: 'USG-PKG-GUIDED',
    badgeNumber: 4,
    topPillLabel: 'Interventional USG',
    title: 'USG-Guided FNAC / Core Biopsy',
    subtitle:
      'Minimally invasive outpatient tissue sampling under continuous real-time Doppler ultrasound guidance with integrated MD Pathology review.',
    price: '3,500',
    offerPrice: 3500,
    mrp: '5,000',
    mrpNumeric: 5000,
    savings: '1,500',
    discountBadge: 'FROM ₹3,500',
    tat: 'Note: 45 min • Path: 1–5d',
    prep: 'Coagulation / Med Review',
    tags: ['FNAC', 'CORE BIOPSY', 'ASEPTIC'],
    imageUrl: SONO_CDN_IMAGES.diagnosticTeam,
    imageAlt: 'Interventional Radiologist Reviewing Guided Biopsy Protocol at Henotic Diagnostics',
    highlights: [
      'Continuous real-time needle-tip & vessel tracking',
      'Buffered local anesthesia for minimal discomfort',
      'Direct pathology correlation (Dr. Amulya Patil)',
      'Suitable for thyroid, breast, node & liver targets',
    ],
    linkedServiceIds: ['guided-fnac', 'guided-biopsy', 'ultrasound-guided-procedure'],
  },
];

export const SYMPTOM_MATCHER_SCENARIOS: SymptomMatcherScenario[] = [
  {
    id: 'abdomen-pain',
    code: 'S01',
    tag: 'Abdomen & GI',
    title: 'Abdominal Pain, Acidity, Bloating or Fatty Liver',
    desc: 'Upper/lower quadrant ache, gallstone suspicion, jaundice, or raised SGOT/SGPT liver enzymes.',
    matchHint: 'Maps to Whole Abdomen & Upper/Lower USG',
    recommendedIds: ['whole-abdomen-ultrasound', 'abdominal-ultrasound', 'upper-abdomen-sonography'],
    prepReminder: 'Fast 6–8 hours & drink 4–5 glasses of water 1 hour before scan.',
  },
  {
    id: 'kidney-urinary',
    code: 'S02',
    tag: 'Urology & KUB',
    title: 'Flank Pain, Kidney Stones, Urine Burn or Prostate',
    desc: 'Renal colic, blood in urine, raised creatinine, recurrent UTI, weak stream, or night urination.',
    matchHint: 'Maps to KUB, Kidney & Prostate USG',
    recommendedIds: ['kub-ultrasound', 'kidney-ultrasound', 'prostate-ultrasound'],
    prepReminder: 'Drink 1L plain water 1 hour prior; hold urine for bladder/PVR scan.',
  },
  {
    id: 'neck-thyroid-breast',
    code: 'S03',
    tag: 'Small Parts',
    title: 'Thyroid Nodule, Neck Lump, Breast Lump or Cheek Swelling',
    desc: 'TSH imbalance, palpable breast/underarm mass, swollen neck glands, or jaw/salivary swelling.',
    matchHint: 'Maps to Thyroid, Breast, Neck & Parotid USG',
    recommendedIds: ['thyroid-ultrasound', 'breast-ultrasound', 'neck-ultrasound', 'parotid-ultrasound'],
    prepReminder: 'No fasting needed. Skip necklaces, powders, and deodorants.',
  },
  {
    id: 'pelvis-male-groin',
    code: 'S04',
    tag: 'Pelvis & Groin',
    title: 'Groin Bulge, Hernia, Scrotal Pain or Pelvic Concern',
    desc: 'Lump when coughing, testicular swelling/varicocele, irregular periods, PCOS, or early pregnancy check.',
    matchHint: 'Maps to Inguinal, Scrotal, Pelvic & TVS',
    recommendedIds: ['inguinal-ultrasound', 'scrotal-ultrasound', 'pelvic-ultrasound', 'transvaginal-ultrasound'],
    prepReminder: 'Full bladder for Pelvic USG; Empty bladder for TVS; No prep for Groin/Scrotal.',
  },
  {
    id: 'joint-swelling-veins',
    code: 'S05',
    tag: 'MSK & Vascular',
    title: 'Joint / Tendon Pain, Leg Swelling or Surface Lump',
    desc: 'Rotator cuff tear, heel/knee pain, varicose veins, DVT clot check, lipoma, or ganglion cyst.',
    matchHint: 'Maps to MSK, Vascular Doppler & Soft Tissue',
    recommendedIds: ['musculoskeletal-ultrasound', 'vascular-ultrasound', 'soft-tissue-ultrasound'],
    prepReminder: 'No fasting needed for limb/MSK scans. Wear flexible, loose clothing.',
  },
  {
    id: 'lump-sampling',
    code: 'S06',
    tag: 'Guided Sampling',
    title: 'Doctor Ordered Biopsy, FNAC or Fluid Aspiration',
    desc: 'Suspicious thyroid, breast, lymph node, or liver lesion needing tissue cytology or core biopsy.',
    matchHint: 'Maps to Guided FNAC & Guided Biopsy',
    recommendedIds: ['guided-fnac', 'guided-biopsy', 'ultrasound-guided-procedure'],
    prepReminder: 'Bring prior scans, CBC/PT-INR labs, and blood-thinner medication list.',
  },
];

export const MODALITY_COMPARISON_ROWS: ModalityComparisonRow[] = [
  {
    parameter: 'Primary Transducer Frequency',
    abdomen: '2–5 MHz Curvilinear',
    kub: '2–5 MHz + Linear',
    smallParts: '12–18 MHz Linear',
    endo: '5–9 MHz Endocavitary',
    guided: 'Sterile Linear/Curvilinear',
  },
  {
    parameter: 'Ionizing Radiation Exposure',
    abdomen: 'Zero (100% Safe)',
    kub: 'Zero (100% Safe)',
    smallParts: 'Zero (100% Safe)',
    endo: 'Zero (100% Safe)',
    guided: 'Zero (Real-Time USG)',
  },
  {
    parameter: 'Color / Spectral Doppler',
    abdomen: 'included',
    kub: 'included',
    smallParts: 'included',
    endo: 'included',
    guided: 'included',
  },
  {
    parameter: 'Fasting Requirement',
    abdomen: '6–8 Hours',
    kub: 'Not Required',
    smallParts: 'Not Required',
    endo: 'Not Required',
    guided: 'Case-Dependent',
  },
  {
    parameter: 'Urinary Bladder Status',
    abdomen: 'Comfortably Full',
    kub: 'Full + Post-Void',
    smallParts: 'Not Applicable',
    endo: 'Completely Empty',
    guided: 'Not Applicable',
  },
  {
    parameter: 'Standardized Risk Scoring',
    abdomen: 'Fatty Liver Gr. I–III',
    kub: 'Stone / PVR / Reflux',
    smallParts: 'TI-RADS / BI-RADS',
    endo: 'Endometrial / Zonal',
    guided: 'Bethesda / Histopath',
  },
  {
    parameter: 'Dynamic / Functional Test',
    abdomen: 'Breath-Hold Views',
    kub: 'Valsalva / PVR Void',
    smallParts: 'Joint Motion / Flow',
    endo: 'Real-Time Sliding',
    guided: 'Live Needle Tracking',
  },
  {
    parameter: 'Typical Scan Duration',
    abdomen: '15–30 min',
    kub: '15–20 min',
    smallParts: '15–35 min',
    endo: '15–25 min',
    guided: '25–55 min',
  },
  {
    parameter: 'MD Report Turnaround',
    abdomen: '20–45 min',
    kub: '20–45 min',
    smallParts: '20–60 min',
    endo: '20–45 min',
    guided: 'Note 45m • Path 1–5d',
  },
  {
    parameter: 'Indicative Starting Tariff',
    abdomen: '₹1,400+',
    kub: '₹1,200+',
    smallParts: '₹1,500+',
    endo: '₹1,800+',
    guided: '₹2,800+',
  },
];

export const SONOGRAPHY_WORKFLOW_STEPS: SonographyWorkflowStep[] = [
  {
    code: '01',
    phase: 'Booking',
    title: 'Select Scan & Slot',
    desc: 'Book online, by phone (08879327184), or WhatsApp. Receive exact fasting or bladder prep guidelines immediately.',
    metric: 'Same-Day Slots',
    iconKey: 'calendar',
  },
  {
    code: '02',
    phase: 'Prep',
    title: 'Simple Pre-Scan Prep',
    desc: 'Follow 6–8h fast for abdomen, 1L water for KUB/pelvis, empty bladder for TVS, or zero prep for small parts.',
    metric: 'Region-Specific',
    iconKey: 'droplets',
  },
  {
    code: '03',
    phase: 'Intake',
    title: 'Check-In & PCPNDT ID',
    desc: 'Paperless registration, prescription review, photo ID verification (where regulated), and prior scan archival check.',
    metric: '5 Min Check-In',
    iconKey: 'clipboard',
  },
  {
    code: '04',
    phase: 'Suite',
    title: 'Private Imaging Room',
    desc: 'Escorted to a clean, temperature-controlled suite with warmed hypoallergenic gel and female attendant/MD options.',
    metric: 'Full Privacy',
    iconKey: 'shield',
  },
  {
    code: '05',
    phase: 'Scan',
    title: 'High-Res B-Mode & Doppler',
    desc: 'MD Radiologist sweeps targeted planes using multi-frequency harmonic probes plus Color/Spectral Doppler mapping.',
    metric: '2–18 MHz Array',
    iconKey: 'radio',
  },
  {
    code: '06',
    phase: 'Review',
    title: 'Quantitative Measurements',
    desc: 'Organ volumes, stone diameters, PVR residual, TI-RADS/BI-RADS scores, and Doppler velocities recorded in PACS.',
    metric: 'Calibrated Metrics',
    iconKey: 'target',
  },
  {
    code: '07',
    phase: 'Sign-Off',
    title: 'MD Radiologist Verification',
    desc: 'Structured diagnostic report reviewed and digitally signed by senior MD/DNB Radiologist (plus MD Pathologist for biopsies).',
    metric: 'Dual-Verified',
    iconKey: 'stethoscope',
  },
  {
    code: '08',
    phase: 'Delivery',
    title: 'Instant Digital + Print',
    desc: 'Receive crisp printed report plates at the desk and encrypted PDF report on WhatsApp & email within 20–45 minutes.',
    metric: '20–45 Min TAT',
    iconKey: 'file',
  },
];

export const PREPARATION_PROTOCOLS: PreparationProtocol[] = [
  {
    group: '6–8 Hours Fasting',
    scans: 'Abdominal USG, Upper Abdomen Sonography',
    rule: 'No solid food, milk, tea, coffee, or juice for 6–8 hours prior. Plain water sips are allowed to take essential blood-pressure or thyroid tablets.',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  {
    group: 'Full Urinary Bladder',
    scans: 'Pelvic, Lower Abdomen, KUB & Prostate USG',
    rule: 'Drink 4–5 glasses (≈1 liter) of plain water 60 minutes before arrival. Do NOT urinate until the radiologist confirms pre-void images are saved.',
    badgeClass: 'bg-sky-50 text-sky-900 border-sky-200',
  },
  {
    group: 'Fasting + Full Bladder',
    scans: 'Whole Abdomen & Abdomen Pelvis Ultrasound',
    rule: 'Combine an overnight or 6–8 hour fast from food with 1 liter of plain water 1 hour before scan. Avoid carbonated drinks to minimize bowel gas.',
    badgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  },
  {
    group: 'Completely Empty Bladder',
    scans: 'Transvaginal (TVS) & Transrectal (TRUS) USG',
    rule: 'Empty your bladder immediately before entering the scan suite for comfort and razor-sharp probe proximity. No fasting is needed.',
    badgeClass: 'bg-cyan-50 text-cyan-900 border-cyan-200',
  },
  {
    group: 'Zero Preparation Needed',
    scans: 'Thyroid, Breast, Neck, Parotid, Axilla, Scrotal, Groin, MSK, Soft Tissue, Vascular',
    rule: 'Eat normally and stay hydrated. Avoid deodorants/powders for Breast & Axilla scans, and remove neck jewelry for Thyroid/Neck scans.',
    badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  },
  {
    group: 'Coagulation & Consent',
    scans: 'Guided Ultrasound, Guided FNAC, Guided Biopsy',
    rule: 'Bring recent CBC/platelets/PT-INR, prior imaging plates, full blood-thinner list (aspirin/warfarin/DOACs), and an accompanying family member.',
    badgeClass: 'bg-rose-50 text-rose-900 border-rose-200',
  },
];

export const PRE_SCAN_CHECKLIST: PreScanChecklistItem[] = [
  {
    id: 'prep-rx',
    badge: 'Documents',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    title: "Doctor's Prescription & Referral Slip",
    desc: 'Helps the radiologist focus on the exact clinical question (e.g., pain site, suspected stone, or lump).',
  },
  {
    id: 'prep-id',
    badge: 'Compliance',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    title: 'Valid Government Photo ID',
    desc: 'Aadhaar, PAN, Passport, or Driving License — mandatory for PCPNDT-regulated abdominal/pelvic scans.',
  },
  {
    id: 'prep-fast-water',
    badge: 'Prep Check',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    title: 'Fasting or Bladder Window Followed',
    desc: '6–8h fast for abdomen, 1L water for KUB/pelvis, empty bladder for TVS/TRUS, or eat normally for small parts.',
  },
  {
    id: 'prep-prior',
    badge: 'Comparison',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    title: 'Prior Ultrasound / CT / MRI / Blood Reports',
    desc: 'Essential for interval size comparisons (thyroid nodules, fibroids, cysts, stones, LFT/KFT/PSA/TSH).',
  },
  {
    id: 'prep-attire',
    badge: 'Comfort',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    title: 'Loose Two-Piece Clothing & No Metal/Lotion',
    desc: 'Skip chains for neck/thyroid scans and avoid powder or deodorant for breast and axilla examinations.',
  },
  {
    id: 'prep-biopsy',
    badge: 'If Guided',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    title: 'Blood-Thinner & Coagulation Check (FNAC/Biopsy Only)',
    desc: 'Carry CBC/PT-INR labs and medication list if booked for Guided FNAC, Core Biopsy, or aspiration.',
  },
];

export const REPORTING_STANDARDS: ReportingStandard[] = [
  {
    code: '01',
    tag: 'Thyroid Grading',
    title: 'ACR TI-RADS (TR1–TR5)',
    desc: 'Point-based scoring for composition, echogenicity, shape, margin, and echogenic foci with clear FNAC vs follow-up thresholds.',
    footer: 'Endocrine Standard',
  },
  {
    code: '02',
    tag: 'Breast Grading',
    title: 'ACR BI-RADS (0–6)',
    desc: 'Globally unified breast mass lexicon covering orientation, margins, acoustic shadowing, elastography, and axillary nodal status.',
    footer: 'Oncology Ready',
  },
  {
    code: '03',
    tag: 'Abdomen & KUB',
    title: 'Quantitative Organ Metrics',
    desc: 'Exact liver/spleen spans, fatty liver Grades I–III, CBD diameter, calculus dimensions, hydronephrosis grade, and bladder PVR (mL).',
    footer: 'Millimeter Precision',
  },
  {
    code: '04',
    tag: 'Doppler & Interv.',
    title: 'Hemodynamic & Path Correlation',
    desc: 'Spectral PSV/EDV velocity indices, venous reflux times, hernia neck size, and MD Pathology correlation for guided biopsies.',
    footer: 'Dual-Verified Care',
  },
];

export const SAMPLE_SONOGRAPHY_REPORTS: SampleSonographyReport[] = [
  {
    id: 'rpt-abdomen',
    tabLabel: 'Whole Abdomen & KUB',
    code: 'SAMPLE • USG-07 / USG-12',
    modality: 'USG Whole Abdomen & Pelvis (With Color Doppler)',
    indication: 'Routine preventive screening & mild right flank discomfort',
    findings: [
      {
        organ: 'Liver',
        text: 'Normal in size (14.2 cm). Mild diffuse increase in parenchymal echogenicity consistent with Grade I fatty infiltration. No focal SOL. Portal vein patent (10 mm).',
      },
      {
        organ: 'Gallbladder & CBD',
        text: 'Well-distended, thin-walled (2.1 mm). No calculi, sludge, or pericholecystic fluid. CBD normal in caliber (3.8 mm).',
      },
      {
        organ: 'Pancreas & Spleen',
        text: 'Normal echotexture and dimensions. Spleen measures 9.8 cm. No pancreatic duct dilation or peripancreatic collection.',
      },
      {
        organ: 'Kidneys & Ureters',
        text: 'Right kidney 10.1 × 4.4 cm; Left kidney 10.3 × 4.6 cm. Corticomedullary differentiation preserved. A 4.2 mm non-obstructing lower-pole calculus noted in the left kidney. No hydronephrosis.',
      },
      {
        organ: 'Urinary Bladder & Pelvis',
        text: 'Pre-void volume 310 mL; wall normal. Post-void residual (PVR) minimal (12 mL). No free fluid in cul-de-sac / Pouch of Douglas.',
      },
    ],
    impression:
      '1. Grade I fatty liver — correlate with LFT & lipid profile. 2. Non-obstructing 4.2 mm left lower-pole renal calculus; no hydronephrosis.',
    signedBy: 'Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)',
  },
  {
    id: 'rpt-thyroid',
    tabLabel: 'Thyroid (TI-RADS)',
    code: 'SAMPLE • USG-18 / USG-20',
    modality: 'High-Resolution Thyroid & Neck Ultrasound (12–18 MHz)',
    indication: 'Evaluation of mild neck fullness & borderline TSH elevation',
    findings: [
      {
        organ: 'Right Thyroid Lobe',
        text: 'Measures 4.3 × 1.5 × 1.4 cm. Homogeneous background echotexture. Well-circumscribed wider-than-tall spongiform/mixed cystic nodule in mid-pole measuring 8 × 6 mm. No punctate echogenic foci.',
      },
      {
        organ: 'Left Thyroid Lobe & Isthmus',
        text: 'Left lobe 4.1 × 1.4 × 1.3 cm; Isthmus 2.8 mm. No focal solid lesion or abnormal hyperemia on Color Doppler.',
      },
      {
        organ: 'Cervical Lymph Nodes',
        text: 'Subcentimetric bilateral Level II lymph nodes with preserved fatty hila (max short-axis 5.4 mm) — benign reactive morphology.',
      },
      {
        organ: 'Parathyroid & Salivary Zones',
        text: 'No enlarged parathyroid lesion or focal salivary abnormality visualized in surveyed planes.',
      },
    ],
    impression:
      'Benign-appearing right mid-pole thyroid nodule (ACR TI-RADS TR2 — Not Suspicious; 0 points). No FNAC indicated; routine clinical correlation.',
    signedBy: 'Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)',
  },
  {
    id: 'rpt-fnac',
    tabLabel: 'Guided FNAC / Biopsy',
    code: 'SAMPLE • USG-32 / USG-33',
    modality: 'Ultrasound-Guided FNAC — Right Cervical / Thyroid Target',
    indication: 'Targeted sampling of 1.8 cm ACR TI-RADS TR4 solid nodule',
    findings: [
      {
        organ: 'Pre-Procedure Mapping',
        text: 'High-frequency Doppler confirmed safe anterior-lateral trajectory avoiding carotid artery, internal jugular vein, and anterior jugular branches.',
      },
      {
        organ: 'Anesthesia & Technique',
        text: 'Under strict aseptic draping and 2% buffered lidocaine infiltration, real-time in-plane guidance placed a sterile 24G needle directly inside the viable solid periphery.',
      },
      {
        organ: 'Specimen Adequacy',
        text: 'Two capillary-action passes yielded cellular material smeared on 4 labeled slides (air-dried + alcohol-fixed) without cystic dilution.',
      },
      {
        organ: 'Post-Procedure Check',
        text: 'Color Doppler check at 10 minutes confirmed complete hemostasis with no hematoma. Patient tolerated procedure comfortably with stable vitals.',
      },
    ],
    impression:
      'Uncomplicated ultrasound-guided FNAC completed. Slides dispatched for Bethesda cytology reporting with MD Pathology correlation.',
    signedBy: 'Dr. Prathibha Patil (Radiology) & Dr. Amulya Patil (Pathology Correlation)',
  },
];

export const IMAGING_SUITE_STAGES: ImagingSuiteStage[] = [
  {
    step: '01',
    tag: 'Flagship Hub',
    title: 'Henotic Diagnostics — Sector 15, Kharghar',
    subtitle:
      'Millennium Empire Business Park flagship center with elevator access, wheelchair-friendly corridors, and dedicated imaging wing.',
    image: SONO_CDN_IMAGES.flagshipBuilding,
  },
  {
    step: '02',
    tag: 'Check-In Desk',
    title: 'Digital Requisition & PCPNDT Compliance Desk',
    subtitle:
      'Paperless registration, rapid slot check-in, prior PACS record lookup, and transparent upfront tariff confirmation.',
    image: SONO_CDN_IMAGES.requisitionDesk,
  },
  {
    step: '03',
    tag: 'Digital Suite',
    title: 'Calibrated High-Resolution Ultrasound Consoles',
    subtitle:
      'Multi-frequency 2–18 MHz platforms equipped with tissue harmonics, speckle reduction, elastography, and spectral Color Doppler.',
    image: SONO_CDN_IMAGES.ultrasoundSuite,
  },
  {
    step: '04',
    tag: 'Live Exam',
    title: 'MD Radiologist-Led Real-Time Sonography',
    subtitle:
      'Private, temperature-controlled scan rooms with warmed hypoallergenic gel and female radiologist availability upon request.',
    image: SONO_CDN_IMAGES.heroUltrasound,
  },
  {
    step: '05',
    tag: '3D/4D & Print',
    title: 'High-Contrast Sonogram Plates & PACS Archive',
    subtitle:
      'Annotated thermal/laser diagnostic plates paired with permanent encrypted PACS comparison storage for future follow-ups.',
    image: SONO_CDN_IMAGES.anomalyScanSuite,
  },
  {
    step: '06',
    tag: 'Report Review',
    title: 'Structured Reporting & Guided-Procedure Consult',
    subtitle:
      'Digital MD-verified reports delivered in 20–45 minutes via WhatsApp, email, and printed dossier—ready for specialist review.',
    image: SONO_CDN_IMAGES.labImagingWing,
  },
];

export const RADIOLOGY_REFERENCES: UltrasoundReference[] = [
  {
    code: 'REF 01',
    org: 'ACR — American College of Radiology',
    title: 'ACR TI-RADS & ACR BI-RADS Ultrasound Lexicons',
    url: 'https://www.acr.org/Clinical-Resources/Reporting-and-Data-Systems',
  },
  {
    code: 'REF 02',
    org: 'AIUM — American Institute of Ultrasound in Medicine',
    title: 'Practice Parameters for Diagnostic & Interventional Ultrasound',
    url: 'https://www.aium.org/resources/practice-parameters',
  },
  {
    code: 'REF 03',
    org: 'RSNA — Radiological Society of North America',
    title: 'RadiologyInfo Patient Safety & Ultrasound Guide',
    url: 'https://www.radiologyinfo.org/en/info/genus',
  },
  {
    code: 'REF 04',
    org: 'MoHFW India — Statutory Compliance',
    title: 'PCPNDT Act & Diagnostic Imaging Regulation Standards',
    url: 'https://pcpndt.mohfw.gov.in/',
  },
];

/** Canonical 12 comprehensive FAQs exported for the primary pillar and tests. */
export const SONOGRAPHY_CORE_FAQS = [
  {
    question: 'What is the difference between Ultrasound, Sonography, and a USG Scan?',
    answer:
      'Ultrasound, Sonography, and USG Scan (Ultrasonography) all refer to the same radiation-free diagnostic imaging test that uses high-frequency sound waves (2–18 MHz) and Color Doppler to visualize internal organs, soft tissues, and blood flow in real time. They are completely painless, safe for children and repeated follow-ups, and require no ionizing radiation.',
  },
  {
    question: 'How do I prepare for Whole Abdomen, Upper Abdomen, Lower Abdomen, or Pelvic Ultrasound?',
    answer:
      'For Upper Abdomen Sonography, fast for 6–8 hours (plain water sips allowed) so the gallbladder remains distended. For Pelvic Ultrasound, Lower Abdomen Sonography, and KUB Ultrasound, drink 4–5 glasses (≈1 liter) of plain water 1 hour before arrival and hold urine. For Whole Abdomen or Abdomen Pelvis Ultrasound, combine both: 6–8 hours fasting plus a comfortably full bladder.',
  },
  {
    question: 'How fast will I receive my Ultrasound / Sonography report at Henotic Diagnostics?',
    answer:
      'Standard diagnostic ultrasound reports (Abdomen, Pelvis, KUB, Thyroid, Breast, Neck, Scrotal, Groin, MSK, Soft Tissue, TVS, and TRUS) are verified and signed by an MD Radiologist and delivered as printed plates plus instant WhatsApp/email PDF within 20–45 minutes. Vascular Doppler may take 30–60 minutes; cytology/histopathology after Guided FNAC takes 24–48 hours and Guided Core Biopsy takes 3–5 days.',
  },
  {
    question: 'What is the difference between Kidney Ultrasound, KUB Ultrasound, and Prostate Ultrasound?',
    answer:
      'A Kidney Ultrasound focuses specifically on renal size, cortex, stones, cysts, and hydronephrosis. A KUB Ultrasound expands the scan down both ureters and the urinary bladder with pre- and post-void residual (PVR) urine measurement. A Prostate Ultrasound evaluates gland volume (cc), median lobe hypertrophy (BPH), and bladder outlet effects—either transabdominally or via high-resolution TRUS.',
  },
  {
    question: 'When do doctors order Scrotal, Testicular, Groin, or Inguinal Ultrasound?',
    answer:
      'Scrotal and Testicular Ultrasounds with Color Doppler investigate pain, swelling, hydrocele, varicocele grading (fertility), or lumps—and urgently rule out testicular torsion. Groin and Inguinal Ultrasounds assess palpable bulges, swollen lymph nodes, femoral vessels, and use dynamic Valsalva straining (supine & standing) to confirm direct vs indirect inguinal hernias and neck width.',
  },
  {
    question: 'What do ACR TI-RADS and ACR BI-RADS mean on Thyroid and Breast Ultrasound reports?',
    answer:
      'ACR TI-RADS (TR1–TR5) scores thyroid nodules based on composition, echogenicity, shape, margin, and calcifications to guide safe monitoring vs Guided FNAC. ACR BI-RADS (Categories 0–6) standardizes breast ultrasound findings—clearly separating benign cysts/fibroadenomas from masses warranting biopsy. Both Thyroid, Breast, Neck, Parotid, Salivary Gland, and Axilla scans require no fasting.',
  },
  {
    question: 'Can Ultrasound evaluate muscles, joints, tendons, blood clots (DVT), or surface lumps?',
    answer:
      'Yes. Musculoskeletal Ultrasound evaluates rotator cuff tears, tendinitis, carpal tunnel, bursitis, and joint effusions dynamically while you move the limb. Vascular Ultrasound uses Color and Spectral Doppler to detect DVT clots, varicose vein reflux, and arterial stenosis. Soft Tissue and Small Parts Ultrasounds accurately characterize lipomas, cysts, abscesses, and non-X-ray-visible splinters.',
  },
  {
    question: 'What is the difference between Transvaginal (TVS) and Pelvic Ultrasound, and is TVS safe?',
    answer:
      'Pelvic Ultrasound scans over the lower abdomen through a full bladder for a broad overview. Transvaginal Ultrasound (TVS) uses a slender, single-use sterile-sheathed endocavitary probe with an empty bladder, bringing the transducer closer to the uterus and ovaries for superior endometrial, polyp, follicle, and early pregnancy clarity. It is safe, quick, radiation-free, and performed with a chaperone present.',
  },
  {
    question: 'What happens during Transrectal Ultrasound (TRUS)?',
    answer:
      "TRUS uses a lubricated, sterile-covered high-resolution endocavitary probe to inspect the prostate's peripheral and transitional zones, seminal vesicles, and ejaculatory ducts far more clearly than an abdominal scan. It is commonly ordered for elevated PSA, chronic prostatitis, or male fertility duct evaluation. You simply empty your bladder prior to the exam.",
  },
  {
    question: 'What is the difference between Ultrasound-Guided FNAC and Ultrasound-Guided Biopsy?',
    answer:
      'Both are minimally invasive outpatient procedures performed under real-time Doppler ultrasound guidance so the needle safely avoids major vessels. Guided FNAC uses a very thin needle (23–25G) to collect cells (cytology) — ideal for thyroid nodules and lymph nodes. Guided Biopsy uses a local-anesthetic core needle to collect tiny tissue strips (histopathology) needed for breast receptor markers (ER/PR/HER2), liver lesions, or lymphoma subtyping.',
  },
  {
    question: 'Is a female radiologist available for Breast, Axilla, Pelvic, and Transvaginal scans?',
    answer:
      'Yes. Please mention your preference for a female radiologist when booking via phone (08879327184) or WhatsApp. All intimate and small-parts scans are conducted in private suites with a trained female chaperone present in full accordance with medical dignity standards.',
  },
  {
    question: 'Are your ultrasound centers PCPNDT compliant and what is the cost range?',
    answer:
      'Yes, Henotic Diagnostics operates under strict PCPNDT compliance, NABL/ISO-aligned quality processes, and MD Radiologist supervision. Routine diagnostic ultrasound scans start from ₹1,200–₹1,800 (e.g., Whole Abdomen & Pelvis package at ₹1,800), specialized Doppler/MSK/endocavitary scans range ₹1,800–₹3,800, and Ultrasound-Guided FNAC starts from ₹3,500. Government photo ID is mandatory for regulated scans.',
  },
];
