import type {
  CtAwardItem,
  CtCategorySuite,
  CtCertificateItem,
  CtClinicalLeader,
  CtCrossEcosystemHub,
  CtFacilityItem,
  CtFaq,
  CtJourneyStep,
  CtMatrixRow,
  CtReferenceItem,
  CtReferenceSource,
  CtSafetyDisclosureItem,
  CtWalkthroughStage,
} from './types';

export const CT_PHONE_DISPLAY = '08879327184';
export const CT_PHONE_HREF = 'tel:08879327184';
export const CT_WHATSAPP_NUMBER = '918879327184';
export const CT_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const CT_GBP_PROFILE_URL =
  'https://www.google.com/search?q=Henotic+Diagnostics+Kharghar';
export const CT_EXACT_SPECTRUM_CSS =
  'linear-gradient(90deg, #0F4C81 0%, #0E7490 45%, #B88A44 78%, #047857 100%)';

const CDN = 'https://cdn.henoticdiagnostics.com';

export const CT_IMAGES = {
  hero128Machine: `${CDN}/CT%20SCAN/hero/128-slice-ct-scan-machine-henotic-diagnostics-mobile-no-bg.webp`,
  heroWideBanner: `${CDN}/Hero%20Section/ct-scan-henotic-diagnostics_cta.webp`,
  heroBrainBanner: `${CDN}/Hero%20Section/ct-brain-henotic-diagnostics_cta.webp`,
  brainEntAnatomy: `${CDN}/CT%20SCAN/content/ct-brain-head-ent-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  chestHrctAnatomy: `${CDN}/CT%20SCAN/content/ct-chest-hrct-multiregion-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  abdomenKubAnatomy: `${CDN}/CT%20SCAN/content/ct-abdomen-pelvis-kub-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  spineAngioAnatomy: `${CDN}/CT%20SCAN/content/ct-spine-joints-3d-angiography-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  mainEntrance: `${CDN}/Trust%20Signal/henotic-diagnostics-main-entrance_hero.webp`,
  receptionLounge: `${CDN}/Trust%20Signal/henotic-diagnostics-reception-waiting-area_hero.webp`,
  ctWingInterior: `${CDN}/CT%20SCAN/content/modern-ct-imaging-centre-interior-henotic-diagnostics-with-bg.webp`,
  ctWaitingLounge: `${CDN}/CT%20SCAN/content/ct-scan-patient-waiting-lounge-henotic-diagnostics-with-bg.webp`,
  ctPrepRoom: `${CDN}/CT%20SCAN/content/ct-scan-patient-preparation-room-henotic-diagnostics-with-bg.webp`,
  ctPatientAssistance: `${CDN}/CT%20SCAN/content/ct-scan-professional-patient-assistance-henotic-diagnostics-with-bg.webp`,
  ctMachineRoom: `${CDN}/CT%20SCAN/content/advanced-ct-scan-machine-room-henotic-diagnostics-with-bg.webp`,
  ctOpenGantry: `${CDN}/CT%20SCAN/content/ct-scanner-gantry-patient-table-henotic-diagnostics-with-bg.webp`,
  ctControlConsole: `${CDN}/CT%20SCAN/content/ct-scan-control-room-console-henotic-diagnostics-with-bg.webp`,
  ctImageReview: `${CDN}/CT%20SCAN/content/ct-scan-diagnostic-image-review-henotic-diagnostics-with-bg.webp`,
  googleWordmark: `${CDN}/Google%20Trust%20Symbols/Google-name.webp`,
  googleGBadge: `${CDN}/Google%20Trust%20Symbols/google-g-logo.webp`,
  drPrathibha: `${CDN}/Leadership/dr-pratibha-patil-radiologist.webp`,
  drAmulya: `${CDN}/Leadership/dr.amulya-patil.webp`,
} as const;

export function toAbsoluteCtImageUrl(url: string): string {
  if (!url) return CT_IMAGES.heroWideBanner;
  if (url.startsWith('https://') || url.startsWith('http://')) return url;
  return `https://www.henoticdiagnostics.com${url.startsWith('/') ? '' : '/'}${url}`;
}

export const CT_FACILITY_GALLERY: CtFacilityItem[] = [
  {
    title: 'Henotic Diagnostics Main Entrance',
    subtitle:
      'Welcoming, clearly marked diagnostic centre entrance designed for convenient patient arrival and check-in.',
    tag: 'Main Entrance',
    badge: 'Welcoming Clinic Arrival',
    barColor: 'bg-[#0F4C81]',
    badgeClass: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    image: CT_IMAGES.mainEntrance,
    alt: 'Henotic Diagnostics main entrance',
    objectPosition: 'object-center',
  },
  {
    title: 'Reception Desk & Check-In',
    subtitle:
      'Calm, hygienic reception desk for smooth registration, prescription verification and preliminary creatinine check.',
    tag: 'Reception Desk',
    badge: 'Guided Registration',
    barColor: 'bg-[#0F4C81]',
    badgeClass: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    image: CT_IMAGES.receptionLounge,
    alt: 'Henotic Diagnostics reception desk and patient waiting area',
    objectPosition: 'object-center',
  },
  {
    title: 'Modern CT Imaging Wing Interior',
    subtitle:
      'Bright, well-organised clinical corridors leading directly from reception into our dedicated low-dose CT scan wing.',
    tag: 'CT Wing Interior',
    badge: 'Clinical Wayfinding',
    barColor: 'bg-[#0F4C81]',
    badgeClass: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    image: CT_IMAGES.ctWingInterior,
    alt: 'Modern CT imaging centre interior at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Dedicated CT Waiting Lounge',
    subtitle:
      'Quiet, temperature-controlled seating lounge designed for comfortable waiting prior to plain or contrast CT appointments.',
    tag: 'CT Waiting Lounge',
    badge: 'Patient Comfort Lounge',
    barColor: 'bg-[#0E7490]',
    badgeClass: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    image: CT_IMAGES.ctWaitingLounge,
    alt: 'Dedicated CT scan patient waiting lounge at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Pre-Scan Preparation Room',
    subtitle:
      'Private preparation bay for changing, jewellery removal, hydration guidance, allergy review and IV cannula readiness when contrast is advised.',
    tag: 'Preparation Room',
    badge: 'Safety & Contrast Prep',
    barColor: 'bg-[#0E7490]',
    badgeClass: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    image: CT_IMAGES.ctPrepRoom,
    alt: 'CT scan patient preparation room at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Attentive Patient Assistance',
    subtitle:
      'Trained radiology staff personally brief each patient on breathing holds, table comfort and scan duration before entering the suite.',
    tag: 'Patient Assistance',
    badge: 'Dedicated Care Team',
    barColor: 'bg-[#0E7490]',
    badgeClass: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    image: CT_IMAGES.ctPatientAssistance,
    alt: 'Professional patient assistance during CT scan visit at Henotic Diagnostics',
    objectPosition: 'object-top',
  },
  {
    title: '128-Slice CT Imaging Suite',
    subtitle:
      'Spacious, climate-controlled scanning suite housing our high-speed low-dose multi-detector CT system built for rapid acquisitions.',
    tag: 'CT Imaging Suite',
    badge: 'Low-Dose MDCT Suite',
    barColor: 'bg-[#047857]',
    badgeClass: 'border-emerald-200/80 bg-[#ECFDF5] text-[#047857]',
    image: CT_IMAGES.ctMachineRoom,
    alt: 'Advanced 128-slice CT scan machine room at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Open Gantry & Motorised Patient Table',
    subtitle:
      'Wide, open-ring gantry geometry and cushioned table engineered for easy positioning, reduced anxiety and swift breath-hold scans.',
    tag: 'Open Gantry & Table',
    badge: 'Comfortable Positioning',
    barColor: 'bg-[#047857]',
    badgeClass: 'border-emerald-200/80 bg-[#ECFDF5] text-[#047857]',
    image: CT_IMAGES.ctOpenGantry,
    alt: 'CT scanner open gantry and motorised patient table at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Shielded Control Room Console',
    subtitle:
      'Lead-shielded operator console with direct visual monitoring and two-way intercom to calibrate ALARA low-dose protocols throughout every scan.',
    tag: 'Control Console',
    badge: 'Live ALARA Monitoring',
    barColor: 'bg-[#9A6E24]',
    badgeClass: 'border-amber-200/80 bg-[#FFF9ED] text-[#9A6E24]',
    image: CT_IMAGES.ctControlConsole,
    alt: 'CT scan control room console and technologist monitoring station at Henotic Diagnostics',
    objectPosition: 'object-top',
  },
  {
    title: 'Specialist 3D Diagnostic Image Review',
    subtitle:
      'High-resolution multiplanar and 3D volume workstations where consultant radiologists carefully review slices before finalising structured reports.',
    tag: '3D Clinical Review',
    badge: 'Radiologist Verified',
    barColor: 'bg-[#9A6E24]',
    badgeClass: 'border-amber-200/80 bg-[#FFF9ED] text-[#9A6E24]',
    image: CT_IMAGES.ctImageReview,
    alt: 'Radiologist reviewing CT scan diagnostic images on workstation at Henotic Diagnostics',
    objectPosition: 'object-top',
  },
];

export const CT_FACILITY_WALKTHROUGH_STAGES: CtWalkthroughStage[] = [
  {
    num: '01',
    crown: 'from-[#061428] via-[#0F4C81] to-[#B88A44]',
    idleBorder: 'border-blue-200/80 hover:border-[#0F4C81]/45',
    idleMedallion: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    title: 'Arrival & CT Wing',
    sub: 'Entrance, Desk & Interior',
    rangeLabel: 'Stops 1–3',
    stopIndices: [0, 1, 2],
  },
  {
    num: '02',
    crown: 'from-[#051F28] via-[#0E7490] to-[#B88A44]',
    idleBorder: 'border-cyan-200/80 hover:border-[#0E7490]/45',
    idleMedallion: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    title: 'Lounge & Prep',
    sub: 'Waiting, Prep & Care',
    rangeLabel: 'Stops 4–6',
    stopIndices: [3, 4, 5],
  },
  {
    num: '03',
    crown: 'from-[#06241E] via-[#047857] to-[#B88A44]',
    idleBorder: 'border-emerald-200/80 hover:border-[#047857]/45',
    idleMedallion: 'border-emerald-200/80 bg-[#ECFDF5] text-[#047857]',
    title: '128-Slice CT Suite',
    sub: 'Scan Room & Open Gantry',
    rangeLabel: 'Stops 7–8',
    stopIndices: [6, 7],
  },
  {
    num: '04',
    crown: 'from-[#061428] via-[#1E3A5F] to-[#B88A44]',
    idleBorder: 'border-amber-200/80 hover:border-[#B88A44]/55',
    idleMedallion: 'border-amber-200/80 bg-[#FFF9ED] text-[#9A6E24]',
    title: 'Control & 3D Review',
    sub: 'Console & Radiologist',
    rangeLabel: 'Stops 9–10',
    stopIndices: [8, 9],
  },
];

export const CT_CLINICAL_LEADERSHIP: CtClinicalLeader[] = [
  {
    name: 'Dr. Prathibha Patil',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB, FRCR (UK)',
    registration: '61719 Maharashtra Medical Council, 1989',
    shortReg: '61719 · 1989',
    shortScope: 'Neuro CT',
    bio: 'Senior Consultant Radiologist dedicated to high-precision 128-slice MDCT interpretation, cross-sectional imaging governance, and structured radiological reporting supporting clinicians in confident patient care.',
    image: CT_IMAGES.drPrathibha,
    focus: ['128-Slice MDCT & Neuro CT', 'Radiology Governance', 'Structured Reporting'],
  },
  {
    name: 'Dr. Amulya Patil',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB – Radiology',
    registration: '2010/01/0129 Maharashtra Medical Council, 2010',
    shortReg: '2010/01/0129',
    shortScope: 'HRCT · 3D',
    bio: 'Consultant Radiologist focused on low-dose HRCT chest and multi-phase body CT protocol optimisation, iodinated contrast safety screening, and accurate diagnostic reporting with a calm, patient-centred approach.',
    image: CT_IMAGES.drAmulya,
    focus: ['HRCT Chest & Body CT', 'ALARA Dose & Contrast Safety', '3D CT Precision'],
  },
];

export const CT_SERVICE_AREAS = [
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
  'Andheri',
  'Bandra',
  'Pune',
];

export const CT_NAVI_MUMBAI_PANVEL_AREAS = [
  'Kharghar',
  'Panvel',
  'Kamothe',
  'Kalamboli',
  'CBD Belapur',
  'Seawoods',
  'Nerul',
  'Vashi',
  'Airoli',
];

export const CT_THANE_MUMBAI_AREAS = [
  'Thane',
  'South Mumbai',
  'Andheri',
  'Bandra',
  'Pune',
];

export const CT_APPOINTMENT_TIME_OPTIONS = [
  { value: 'Early Morning (07:00 AM – 09:00 AM)', short: 'Early Morning', range: '07:00 – 09:00 AM' },
  { value: 'Morning (09:00 AM – 12:00 PM)', short: 'Morning', range: '09:00 – 12:00 PM' },
  { value: 'Afternoon (12:00 PM – 04:00 PM)', short: 'Afternoon', range: '12:00 – 04:00 PM' },
  { value: 'Evening (04:00 PM – 08:00 PM)', short: 'Evening', range: '04:00 – 08:00 PM' },
  { value: 'Late Evening (08:00 PM – 10:00 PM)', short: 'Late Evening', range: '08:00 – 10:00 PM' },
  { value: 'Flexible / Earliest Available', short: 'Flexible', range: 'Earliest Slot' },
] as const;

export const CT_CATEGORIES: CtCategorySuite[] = [
  {
    id: 'brain-ent',
    index: '01',
    topPill: '01 · NEURO',
    filterKey: 'Brain, Head & ENT',
    title: 'CT Brain, Head & ENT',
    description:
      'Rapid NCCT/CECT head, paranasal sinus, temporal HRCT, orbit, dental/TMJ 3D and cerebral angio, venography & perfusion CT protocols.',
    examples: [
      'CT Brain Plain (NCCT)',
      'CT Brain Plain & Contrast (CECT)',
      'CT PNS Plain (Full Paranasal Sinuses)',
      'HRCT Temporal Bone Plain',
      'CT Brain Angiography',
    ],
    mrp: '3,500',
    offerPrice: '2,500',
    savings: '1,000',
    discountBadge: '29% OFF',
    imageUrl: CT_IMAGES.brainEntAnatomy,
    imageAlt: 'CT Brain, Head and Paranasal Sinuses translucent 3D diagnostic illustration',
    protocolNote:
      'Performed as rapid NCCT for acute stroke/trauma or sinuses, or with non-ionic IV contrast (CECT) / CT angiography when clinically indicated.',
    prepSummary:
      'Usually no fasting for plain NCCT. For CECT or angiography, fast 4–6 hours and carry a recent Serum Creatinine report plus prior head scans.',
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#e4efff] via-[#eef5ff] to-[#f8fbff]',
      accentBorder: 'border-blue-200/90',
      lineColor: '#0F4C81',
      tagText: 'text-[#0F4C81]',
      pillClass: 'bg-[#F1F6FC] text-[#0F4C81] border-[#0F4C81]/20',
      ctaGradient: 'from-[#061428] via-[#0F4C81] to-[#135D9E] hover:from-[#0B2648] hover:to-[#0F4C81]',
    },
  },
  {
    id: 'chest-cardiac',
    index: '02',
    topPill: '02 · CHEST',
    filterKey: 'Chest, HRCT & Torso',
    title: 'CT Chest, HRCT & Multi-Region',
    description:
      'High-resolution lung parenchyma, cardiac coronary CTA/calcium score, thoracic contrast, pulmonary angiography (CTPA) and multi-region torso staging CT.',
    examples: [
      'HRCT Chest / Thorax Plain',
      'CT Chest / Thorax with Contrast (CECT)',
      'CT Pulmonary Angiography (CTPA)',
      'CT Chest, Abdomen & Pelvis Plain & Contrast',
      'CT Coronary Angiography',
    ],
    mrp: '6,500',
    offerPrice: '4,500',
    savings: '2,000',
    discountBadge: '31% OFF',
    imageUrl: CT_IMAGES.chestHrctAnatomy,
    imageAlt: 'CT Chest, HRCT Lungs and Thoracic translucent 3D diagnostic illustration',
    protocolNote:
      'Low-dose helical lung HRCT requires no contrast. CECT Chest, CTPA and multi-region staging protocols use precisely timed non-ionic IV contrast.',
    prepSummary:
      'Plain HRCT needs no fasting. Contrast chest, CTPA or staging torso scans require 4–6 hours fasting and a recent Serum Creatinine report.',
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#ddf4f7] via-[#eef9fa] to-[#f7fcfd]',
      accentBorder: 'border-cyan-200/90',
      lineColor: '#0E7490',
      tagText: 'text-[#0E7490]',
      pillClass: 'bg-[#EFF8FA] text-[#0E7490] border-[#0E7490]/20',
      ctaGradient: 'from-[#06242C] via-[#0E7490] to-[#0D8A9E] hover:from-[#0A3548] hover:to-[#0E7490]',
    },
  },
  {
    id: 'abdomen-kub',
    index: '03',
    topPill: '03 · ABDOMEN',
    filterKey: 'Abdomen, Pelvis & KUB',
    title: 'CT Abdomen, Pelvis & KUB',
    description:
      'Low-dose kidney stone (KUB), whole abdomen plain & contrast, urography, CTE enterography, triple-phase liver/pancreas and virtual colonoscopy.',
    examples: [
      'CT Whole Abdomen Plain',
      'CT KUB Plain',
      'CT Whole Abdomen with Contrast',
      'CT Abdomen & Pelvis with Contrast',
      'CT Triple Phase Abdomen',
    ],
    mrp: '6,000',
    offerPrice: '4,250',
    savings: '1,750',
    discountBadge: '29% OFF',
    imageUrl: CT_IMAGES.abdomenKubAnatomy,
    imageAlt: 'CT Abdomen, Pelvis and KUB translucent 3D diagnostic illustration',
    protocolNote:
      'Tailored plain, oral/IV contrast, excretory urography and multi-phase dynamic liver/pancreas protocols guided by the clinical request.',
    prepSummary:
      'CT KUB may ask for drinking water prior to scan. CECT Abdomen requires 4–6 hours fasting, oral contrast timing and a recent Serum Creatinine report.',
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#e5ebff] via-[#f0f4ff] to-[#f9faff]',
      accentBorder: 'border-indigo-200/90',
      lineColor: '#1E3A5F',
      tagText: 'text-[#1E3A5F]',
      pillClass: 'bg-[#F2F5F9] text-[#1E3A5F] border-[#1E3A5F]/20',
      ctaGradient: 'from-[#0A1628] via-[#1E3A5F] to-[#274B7A] hover:from-[#132946] hover:to-[#1E3A5F]',
    },
  },
  {
    id: 'spine-angio',
    index: '04',
    topPill: '04 · SPINE',
    filterKey: 'Spine, Joints & Angio',
    title: 'CT Spine, Joints, 3D & Angio',
    description:
      'Cervical/dorsal/lumbar spine, CV junction, 3D joint trauma, aortogram/limb CTA and CT-guided interventional procedures.',
    examples: [
      'CT Spine CV Junction (Neutral Position)',
      'CT Cervical Spine Plain',
      'CT Lumbosacral (LS) Spine Plain',
      '3D CT Joint / One Part',
      'CT Angiography Lower Limb (Peripheral)',
    ],
    mrp: '6,000',
    offerPrice: '4,250',
    savings: '1,750',
    discountBadge: '29% OFF',
    imageUrl: CT_IMAGES.spineAngioAnatomy,
    imageAlt: 'CT Spine, 3D Joint Reconstruction and Angiography translucent 3D diagnostic illustration',
    protocolNote:
      'Sub-millimetre isotropic acquisition enabling multi-planar bone windows, pre-op 3D fracture models and arterial/venous vascular mapping.',
    prepSummary:
      'Plain bone/spine CT requires no fasting. Peripheral CT angiography or venography requires 4–6 hours fasting and recent Serum Creatinine verification.',
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#def5ee] via-[#eefaf6] to-[#f8fdfb]',
      accentBorder: 'border-teal-200/90',
      lineColor: '#115E59',
      tagText: 'text-[#115E59]',
      pillClass: 'bg-[#EFF7F6] text-[#115E59] border-[#115E59]/20',
      ctaGradient: 'from-[#061E1D] via-[#115E59] to-[#0F766E] hover:from-[#0B3937] hover:to-[#115E59]',
    },
  },
];

export const CT_MATRIX_ROWS: CtMatrixRow[] = [
  {
    feature: 'Radiation Dose Control',
    brain: 'ALARA low-dose modulation',
    chest: 'ALARA low-dose modulation',
    abdomen: 'ALARA low-dose modulation',
    spine: 'ALARA low-dose modulation',
  },
  {
    feature: 'Plain CT (NCCT) Option',
    brain: 'Available (NCCT · PNS)',
    chest: 'Available (HRCT · LDCT · Ca²⁺)',
    abdomen: 'Available (KUB · Pelvis)',
    spine: 'Available (3D Bone · SI)',
  },
  {
    feature: 'IV / Oral Contrast (CECT)',
    brain: 'CECT, Angio, CTV & Perfusion',
    chest: 'Coronary CTA, CTPA & Pan-CT',
    abdomen: 'CECT, CTE, Triple Phase & CTU',
    spine: 'Spine CECT, Aortogram & CTA',
  },
  {
    feature: 'Fasting Requirement',
    brain: 'None for NCCT · 4–6 hr CECT',
    chest: 'None for HRCT · 4–6 hr CTA',
    abdomen: '4–6 hr for CECT / oral prep',
    spine: 'None for plain · 4–6 hr angio',
  },
  {
    feature: 'Serum Creatinine Check',
    brain: 'Required before IV contrast',
    chest: 'Required before IV contrast',
    abdomen: 'Required before IV contrast',
    spine: 'Required before IV contrast',
  },
  {
    feature: 'Typical Table Time',
    brain: 'Approx. 2–5 minutes',
    chest: 'Approx. 3–12 minutes',
    abdomen: 'Approx. 5–15 minutes',
    spine: 'Approx. 3–15 minutes',
  },
];

export const CT_SAFETY_DISCLOSURE_ITEMS: CtSafetyDisclosureItem[] = [
  {
    id: 'pregnancy',
    shortLabel: 'Possible or confirmed pregnancy',
    text: 'Possible or confirmed pregnancy — CT uses ionising X-rays, so inform the team before scheduling.',
  },
  {
    id: 'kidney-creatinine',
    shortLabel: 'Kidney disease / Serum Creatinine / eGFR',
    text: 'Kidney disease, single kidney, or elevated Serum Creatinine / low eGFR (critical before iodinated contrast).',
  },
  {
    id: 'contrast-allergy',
    shortLabel: 'Prior iodinated contrast allergy / severe asthma',
    text: 'Previous allergic reaction to iodinated CT contrast dye, iodine, severe drug allergy or uncontrolled asthma.',
  },
  {
    id: 'metformin',
    shortLabel: 'Diabetes medication (Metformin)',
    text: 'Taking Metformin or similar diabetes medication — the radiology desk will confirm contrast guidance.',
  },
  {
    id: 'thyroid-other',
    shortLabel: 'Thyroid / prior medical notes',
    text: 'History of hyperthyroidism, asthma, or previous surgical/imaging contrast considerations to discuss before scheduling.',
  },
];

export const CT_FAQS: CtFaq[] = [
  {
    question: 'What is a CT scan?',
    answer:
      'A CT (Computed Tomography) scan uses rotating low-dose X-ray beams and digital detectors to produce detailed cross-sectional and 3D images of internal organs, bones, lungs, and blood vessels within seconds.',
  },
  {
    question: 'What is the cost of a CT scan?',
    answer:
      'Verified plain CT rates start at ₹2,500 for CT Brain Plain (NCCT) (or CT Orbit Limited), ₹3,000 for CT PNS Limited, ₹4,000 for CT Lung Cancer Screening (Low-Dose Chest CT), ₹4,250 for CT Whole Abdomen Plain, CT Pelvis Plain, CT Face Plain, or CT Spine CV Junction (Neutral), and ₹4,500 for HRCT Chest / Thorax Plain or CT PNS Plain. Cardiac CT includes Coronary Calcium Score (₹7,000) and CT Coronary Angiography (₹18,000). Contrast CT (CECT) and multi-region staging studies range from ₹4,250 (CT Brain P+C) and ₹6,700–₹9,700 up to ₹18,150 (Brain + Neck + Chest + Whole Abdomen P+C), ₹24,000 (pan-vascular CTA), and ₹26,000 for CT Whole Body Trauma (Pan-CT) or CT-Guided Biopsy / FNAC. CT Scannogram is ₹1,500 and Non-Ionic Contrast Add-On is ₹2,500.',
  },
  {
    question: 'Do I need to fast before a CT scan?',
    answer:
      'No fasting is generally needed for plain non-contrast CT scans (such as NCCT Brain, HRCT Thorax, CT PNS, CT KUB, or plain Spine/3D bone CT). For contrast-enhanced CT (CECT), multi-phase liver/pancreas CT, or CT angiography, a 4–6 hour fast from solid food is usually advised while continuing clear water unless instructed otherwise.',
  },
  {
    question: 'Why is a Serum Creatinine blood test needed for contrast CT?',
    answer:
      'Iodinated IV contrast is cleared through the kidneys. A recent Serum Creatinine (and eGFR) blood report helps the radiologist confirm safe kidney function before administering contrast dye. Plain CT scans (NCCT / HRCT / KUB Plain) do not require a creatinine report.',
  },
  {
    question: 'How long does a CT scan take and is it comfortable?',
    answer:
      'On a 128-slice MDCT scanner, the actual X-ray acquisition often takes only 10–30 seconds, with total room time typically around 2–15 minutes depending on the protocol and brief breath-hold cues. The open ring gantry is spacious and well-lit, making it comfortable for most patients.',
  },
  {
    question: 'Is CT scan radiation safe? What if I am pregnant?',
    answer:
      'Modern 128-slice CT scanners apply ALARA (As Low As Reasonably Achievable) dose modulation to keep X-ray exposure as low as needed for diagnostic clarity. Because CT uses ionising X-rays, you must inform the imaging team if there is any possibility of pregnancy so your doctor can consider safer alternatives.',
  },
  {
    question: 'What is the difference between a CT scan and an MRI?',
    answer:
      'CT uses fast rotational X-rays and excels at bone fractures, lung HRCT, acute bleeding, kidney stones, 3D joint mapping, and rapid vascular angiography. MRI uses magnetic fields without ionising radiation and offers higher soft-tissue contrast for ligaments, brain parenchyma, spinal discs, and selected pelvic/biliary studies.',
  },
  {
    question: 'What should I bring for my CT scan appointment?',
    answer:
      'Bring your doctor’s prescription, previous CT/X-ray/ultrasound reports, a recent Serum Creatinine report (mandatory for CECT/angiography), and a list of current medications (especially Metformin) or prior contrast allergy notes.',
  },
];

export const CT_FAQ_TOPIC_LABELS = [
  'CT Basics',
  'Official CT Rates',
  'Fasting & Prep',
  'Creatinine & CECT',
  'Duration & Comfort',
  'Radiation & Pregnancy',
  'CT vs MRI',
  'Visit Checklist',
] as const;

export const CT_FAQ_QUICK_TOPICS = [
  { label: 'Basics', idx: 0 },
  { label: 'Cost & Rates', idx: 1 },
  { label: 'Fasting', idx: 2 },
  { label: 'Creatinine', idx: 3 },
  { label: 'Duration', idx: 4 },
  { label: 'Radiation', idx: 5 },
  { label: 'CT vs MRI', idx: 6 },
  { label: 'Checklist', idx: 7 },
] as const;

export const CT_CERTIFICATES_DATA: CtCertificateItem[] = [
  {
    id: 'nabl',
    name: 'NABL Certified',
    authority: 'National Accreditation Board for Testing and Calibration Laboratories',
    logo: `${CDN}/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp`,
    certImage: `${CDN}/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp`,
    desc: 'Institutional quality governance reflecting Henotic Diagnostics’ adherence to structured ISO 15189 medical diagnostic standards.',
  },
  {
    id: 'cap',
    name: 'CAP Accredited Standards',
    authority: 'College of American Pathologists Guidelines',
    logo: `${CDN}/Accreditation%20Logos/cap-accredidation-logo.webp`,
    certImage: `${CDN}/Certificates/Certificates_henotic-diagnostics-cap-certified.webp`,
    desc: 'International clinical quality framework supporting Henotic Diagnostics’ institutional safety, documentation and diagnostic reliability.',
  },
  {
    id: 'iso',
    name: 'ISO Certified Quality',
    authority: 'International Organization for Standardization',
    logo: `${CDN}/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp`,
    certImage: `${CDN}/Certificates/Certificates_henotic-diagnostics-iso-certified.webp`,
    desc: 'Standardized patient intake, appointment coordination and clinical quality management processes across Henotic Diagnostics.',
  },
];

export const CT_AWARDS_DATA: CtAwardItem[] = [
  {
    id: 'india-excellence',
    title: 'India Excellence Awards',
    category: 'National Recognition',
    year: '2023',
    organization: 'ET Now & Industry Leaders Forum',
    shortOrg: 'ET Now Leaders',
    pillar: 'honors',
    description:
      'Honored with the Outstanding Achievement Award in Healthcare Diagnostics for clinical precision and patient-first diagnostic services.',
    image: `${CDN}/Awards/India%20Excellence-henotic-diagnostics-certified.webp`,
  },
  {
    id: 'asia-today',
    title: 'Asia Today Award',
    category: 'International Honor',
    year: '2022',
    organization: 'Asia Today Research & Media',
    shortOrg: 'Asia Today Media',
    pillar: 'honors',
    description:
      'Presented the Grand Trophy for Best Diagnostic Center in Central Region, marking regional service standards.',
    image: `${CDN}/Awards/asiatoday-henotic-diagnostics-certified.webp`,
  },
  {
    id: 'corona-puraskar',
    title: 'Corona Purashkar',
    category: 'Frontline Healthcare Citation',
    year: '2021',
    organization: 'National Medical Council & Red Cross',
    shortOrg: 'NMC & Red Cross',
    pillar: 'quality',
    description:
      'Commended for frontline diagnostic support and dedicated healthcare service delivery.',
    image: `${CDN}/Awards/corona-purshkar-henotic-diagnostics-certified.webp`,
  },
  {
    id: 'sbi-award',
    title: 'SBI Appreciation Award',
    category: 'Corporate Excellence',
    year: '2022',
    organization: 'State Bank of India Corporate Wellness',
    shortOrg: 'SBI Wellness',
    pillar: 'quality',
    description:
      'Certificate of Appreciation for healthcare screening drives and corporate wellness partnerships.',
    image: `${CDN}/Awards/sbi-award-henotic-diagnostics-certified.webp`,
  },
  {
    id: 'six-sigma',
    title: 'Six Sigma Quality Award',
    category: 'Clinical Standard of Care',
    year: '2023',
    organization: 'Healthcare Quality & Six Sigma Council',
    shortOrg: 'Six Sigma Council',
    pillar: 'quality',
    description:
      'Recognized for strict diagnostic quality assurance and structured clinical reporting discipline.',
    image: `${CDN}/Awards/six-sigma-henotic-diagnostics-certified.webp`,
  },
];

export const CT_REFERENCES: CtReferenceItem[] = [
  {
    citation:
      'American College of Radiology (ACR) Committee on Drugs and Contrast Media. ACR Manual on Contrast Media (Version 2024). Clinical Guidance on Iodinated Contrast Safety and Premedication. [Accessed 22 Dec. 2026].',
    label: 'ACR Manual on Contrast Media (American College of Radiology)',
    url: 'https://www.acr.org/Clinical-Resources/Contrast-Manual',
  },
  {
    citation:
      'National Institute of Biomedical Imaging and Bioengineering (NIBIB), National Institutes of Health (NIH). Computed Tomography (CT). Science Education — Science Topics. [Accessed 22 Dec. 2026].',
    label: 'NIBIB NIH Computed Tomography (CT)',
    url: 'https://www.nibib.nih.gov/science-education/science-topics/computed-tomography-ct',
  },
  {
    citation:
      'Radiological Society of North America (RSNA) and American College of Radiology (ACR). Radiation Dose in X-Ray and CT Exams. RadiologyInfo.org. [Accessed 22 Dec. 2026].',
    label: 'RadiologyInfo.org Radiation Dose in X-Ray and CT Exams (RSNA & ACR)',
    url: 'https://www.radiologyinfo.org/en/info/safety-xray',
  },
  {
    citation:
      'Patel PR, De Jesus O. CT Scan. In: StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; NBK567796. [Accessed 22 Dec. 2026].',
    label: 'StatPearls CT Scan Clinical Overview (NCBI Bookshelf)',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK567796/',
  },
  {
    citation:
      'Faucon AL, Bobrie G, Clément O. Nephrotoxicity of iodinated contrast media: From pathophysiology to prevention strategies. Eur J Radiol. 2019 Jul;116:231-241. PMID: 31109551. [Accessed 22 Dec. 2026].',
    label: 'Nephrotoxicity of Iodinated Contrast Media (PubMed 31109551)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31109551/',
  },
  {
    citation:
      'U.S. Food and Drug Administration (FDA). Computed Tomography (CT) — What are the Radiation Risks from CT? Medical Imaging & ALARA Dose Optimization. [Accessed 22 Dec. 2026].',
    label: 'U.S. FDA Computed Tomography (CT) & ALARA Safety',
    url: 'https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/computed-tomography-ct',
  },
];

export const CT_REFERENCE_SOURCES: readonly CtReferenceSource[] = [
  {
    id: 'acr',
    index: '01',
    name: 'ACR Contrast',
    scope: 'Contrast Safety Manual',
    citationIndices: [0] as readonly number[],
    crown: 'from-[#061428] via-[#0F4C81] to-[#B88A44]',
  },
  {
    id: 'nih',
    index: '02',
    name: 'NIH / NIBIB',
    scope: 'CT Imaging Science',
    citationIndices: [1] as readonly number[],
    crown: 'from-[#051F28] via-[#0E7490] to-[#B88A44]',
  },
  {
    id: 'rsna-fda',
    index: '03',
    name: 'RSNA & FDA',
    scope: 'ALARA & Dose Safety',
    citationIndices: [2, 5] as readonly number[],
    crown: 'from-[#07152B] via-[#1E3A5F] to-[#B88A44]',
  },
  {
    id: 'ncbi',
    index: '04',
    name: 'NCBI & PubMed',
    scope: 'Clinical & Renal Safety',
    citationIndices: [3, 4] as readonly number[],
    crown: 'from-[#051F1E] via-[#115E59] to-[#B88A44]',
  },
] as const;

export const CT_JOURNEY_STEPS: CtJourneyStep[] = [
  {
    num: '01',
    stage: 'Stage 01 · Intake',
    duration: '5–10 min',
    title: 'Prescription review',
    desc: 'Exact CT scan name and clinical request (NCCT, CECT, HRCT, or angio) are verified.',
    headerGradient: 'from-[#071B34] to-[#0F4C81]',
    accentText: 'text-[#0F4C81]',
    chipClass: 'border-[#0F4C81]/15 bg-[#F1F6FC] text-[#0B355C]',
    highlights: ['Doctor’s prescription verified', 'NCCT / CECT / HRCT protocol matched'],
    footerNote: 'Bring prescription & prior scans',
  },
  {
    num: '02',
    stage: 'Stage 02 · Screening',
    duration: '5–10 min',
    title: 'Contrast & safety check',
    desc: 'Pregnancy, allergy, fasting status and Serum Creatinine (for CECT) are reviewed.',
    headerGradient: 'from-[#06242C] to-[#0E7490]',
    accentText: 'text-[#0E7490]',
    chipClass: 'border-[#0E7490]/15 bg-[#EFF8FA] text-[#0D5366]',
    highlights: ['Pregnancy & allergy clearance', 'Creatinine / fasting verified if CECT'],
    footerNote: 'IV / oral prep only if indicated',
  },
  {
    num: '03',
    stage: 'Stage 03 · Scanning',
    duration: '10–30 sec scan',
    title: 'Low-dose CT scan',
    desc: 'Rapid open-gantry helical scan with automated dose modulation and brief breath-hold.',
    headerGradient: 'from-[#0A1628] to-[#1E3A5F]',
    accentText: 'text-[#1E3A5F]',
    chipClass: 'border-[#1E3A5F]/15 bg-[#F2F5F9] text-[#1E3A5F]',
    highlights: ['ALARA low-dose 128-slice MDCT', 'Brief 10–30 second acquisition'],
    footerNote: 'Guided breath-hold cues',
  },
  {
    num: '04',
    stage: 'Stage 04 · Reporting',
    duration: '3D MDCT Review',
    title: '3D review & report',
    desc: 'Multi-planar and 3D CT reconstructions are evaluated by a specialist radiologist.',
    headerGradient: 'from-[#061E1D] to-[#115E59]',
    accentText: 'text-[#115E59]',
    chipClass: 'border-[#115E59]/15 bg-[#EFF7F6] text-[#115E59]',
    highlights: ['Axial, coronal, sagittal & 3D review', 'Structured diagnostic report'],
    footerNote: 'Share with your referring doctor',
  },
];

export const CT_CROSS_ECOSYSTEM_HUBS: CtCrossEcosystemHub[] = [
  {
    label: 'MRI Services (3.0T Wide-Bore)',
    href: '/services/mri-services',
    desc: 'Non-ionising 3T Brain, Spine, Knee, MRCP & Whole Body MRI.',
  },
  {
    label: 'Diagnostic Services Hub',
    href: '/services/diagnostic-services',
    desc: 'Multi-modality radiology & pathology flagship network.',
  },
  {
    label: 'Ultrasound & Sonography',
    href: '/services/ultrasound-sonography',
    desc: 'Radiation-free abdomen, pelvis, thyroid & MSK scans.',
  },
  {
    label: 'Color Doppler Studies',
    href: '/services/doppler-studies',
    desc: 'Vascular, carotid, renal & arterial-venous hemodynamics.',
  },
  {
    label: 'Breast Imaging & 3D Mammo',
    href: '/services/breast-imaging',
    desc: 'Digital tomosynthesis, sonomammography & BI-RADS reporting.',
  },
  {
    label: 'Pathology & Lab Tests',
    href: '/services/pathology-lab-tests',
    desc: 'NABL/ISO 15189 blood tests including Serum Creatinine & eGFR.',
  },
];
