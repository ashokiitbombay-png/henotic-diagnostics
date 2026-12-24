import type {
  MriAwardItem,
  MriCategorySuite,
  MriCertificateItem,
  MriClinicalLeader,
  MriCrossEcosystemHub,
  MriFacilityItem,
  MriFaq,
  MriJourneyStep,
  MriMatrixRow,
  MriReferenceItem,
  MriReferenceSource,
  MriSafetyDisclosureItem,
} from './types';

export const MRI_PHONE_DISPLAY = '08879327184';
export const MRI_PHONE_HREF = 'tel:08879327184';
export const MRI_WHATSAPP_NUMBER = '918879327184';
export const MRI_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const MRI_GBP_PROFILE_URL =
  'https://www.google.com/search?q=Henotic+Diagnostics+Kharghar';
export const MRI_EXACT_SPECTRUM_CSS =
  'linear-gradient(90deg, #0F4C81 0%, #0E7490 45%, #B88A44 78%, #047857 100%)';

const CDN = 'https://cdn.henoticdiagnostics.com';

export const MRI_IMAGES = {
  hero3tMachine: `${CDN}/MRI%20SCAN/Hero/3-tesla-mri-scan-machine-henotic-diagnostics-mobile-no-bg.webp`,
  heroWideBanner: `${CDN}/MRI%20SCAN/Hero/henotic-diagnostics-mri-scan-panvel-navi-mumbai.webp`,
  brainAnatomy: `${CDN}/MRI%20SCAN/Content/mri-brain-and-head-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  spineAnatomy: `${CDN}/MRI%20SCAN/Content/mri-spine-vertebral-column-henotic-diagnostics-mobile-no-bg.webp`,
  jointsAnatomy: `${CDN}/MRI%20SCAN/Content/mri-joints-musculoskeletal-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  abdomenAnatomy: `${CDN}/MRI%20SCAN/Content/mri-abdomen-pelvis-anatomy-henotic-diagnostics-mobile-no-bg.webp`,
  mainEntrance: `${CDN}/Trust%20Signal/henotic-diagnostics-main-entrance_hero.webp`,
  receptionLounge: `${CDN}/Trust%20Signal/henotic-diagnostics-reception-waiting-area_hero.webp`,
  prepComfortRoom: `${CDN}/MRI%20SCAN/Content/mri-patient-preparation-comfort-room-henotic-diagnostics-mobile-with-bg.webp`,
  suiteInterior: `${CDN}/MRI%20SCAN/Content/modern-mri-imaging-suite-interior-henotic-diagnostics-mobile-with-bg.webp`,
  wideBoreScanner: `${CDN}/MRI%20SCAN/Content/modern-3t-wide-bore-mri-scanner-henotic-diagnostics-mobile-with-bg.webp`,
  comfortAccessories: `${CDN}/MRI%20SCAN/Content/mri-patient-positioning-comfort-accessories-henotic-diagnostics-mobile-with-bg.webp`,
  controlRoom: `${CDN}/MRI%20SCAN/Content/mri-control-room-technologist-henotic-diagnostics-mobile-with-bg.webp`,
  radiologistReview: `${CDN}/MRI%20SCAN/Content/indian-radiologist-reviewing-mri-images-henotic-diagnostics-mobile-with-bg.webp`,
  googleWordmark: `${CDN}/Google%20Trust%20Symbols/Google-name.webp`,
  googleGBadge: `${CDN}/Google%20Trust%20Symbols/google-g-logo.webp`,
  drPrathibha: `${CDN}/Leadership/dr-pratibha-patil-radiologist.webp`,
  drAmulya: `${CDN}/Leadership/dr.amulya-patil.webp`,
} as const;

export function toAbsoluteMriImageUrl(url: string): string {
  if (!url) return MRI_IMAGES.heroWideBanner;
  if (url.startsWith('https://') || url.startsWith('http://')) return url;
  return `https://www.henoticdiagnostics.com${url.startsWith('/') ? '' : '/'}${url}`;
}

export const FACILITY_GALLERY: MriFacilityItem[] = [
  {
    title: 'Henotic Diagnostics Main Entrance',
    subtitle:
      'Welcoming, clearly marked diagnostic centre entrance designed for convenient patient arrival and check-in.',
    tag: 'Main Entrance',
    badge: 'Welcoming Clinic Arrival',
    barColor: 'bg-[#0F4C81]',
    badgeClass: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    image: MRI_IMAGES.mainEntrance,
    alt: 'Henotic Diagnostics main entrance',
    objectPosition: 'object-center',
  },
  {
    title: 'Reception & Patient Waiting Lounge',
    subtitle:
      'Calm, hygienic reception desk and comfortable waiting area for registration and prescription review.',
    tag: 'Reception Lounge',
    badge: 'Calm Registration & Waiting',
    barColor: 'bg-[#0E7490]',
    badgeClass: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    image: MRI_IMAGES.receptionLounge,
    alt: 'Henotic Diagnostics reception and patient waiting area',
    objectPosition: 'object-center',
  },
  {
    title: 'Patient Preparation & Comfort Room',
    subtitle:
      'Calm, hygienic pre-scan changing and preparation area for safety screening before your MRI.',
    tag: 'Pre-Scan Room',
    badge: 'Calm Pre-Scan Intake',
    barColor: 'bg-[#0F4C81]',
    badgeClass: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    image: MRI_IMAGES.prepComfortRoom,
    alt: 'MRI patient preparation and comfort room at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Modern MRI Imaging Suite Interior',
    subtitle:
      'Clean, ambient-lit, shielded MRI examination room designed for a relaxed diagnostic experience.',
    tag: 'Imaging Suite',
    badge: 'Shielded Clinical Environment',
    barColor: 'bg-[#0E7490]',
    badgeClass: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    image: MRI_IMAGES.suiteInterior,
    alt: 'Modern MRI imaging suite interior at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Modern Wide-Bore MRI Scanner',
    subtitle:
      'Spacious wide-bore non-ionising magnetic resonance imaging system built for patient comfort.',
    tag: 'MRI System',
    badge: 'Non-Ionising Magnetic Field',
    barColor: 'bg-[#1E3A5F]',
    badgeClass: 'border-indigo-200/80 bg-[#F2F5F9] text-[#1E3A5F]',
    image: MRI_IMAGES.wideBoreScanner,
    alt: 'Modern 3T wide-bore MRI scanner at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Patient Positioning & Comfort Accessories',
    subtitle:
      'Ergonomic support cushions, dedicated coils and acoustic comfort accessories to help you lie still.',
    tag: 'Patient Comfort',
    badge: 'Ergonomic Scan Support',
    barColor: 'bg-[#115E59]',
    badgeClass: 'border-teal-200/80 bg-[#EDF8F6] text-[#115E59]',
    image: MRI_IMAGES.comfortAccessories,
    alt: 'MRI patient positioning and comfort accessories at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'MRI Control Room & Technologist Desk',
    subtitle:
      'Continuous technologist supervision, sequence monitoring and clear patient communication throughout the scan.',
    tag: 'Control Room',
    badge: 'Technologist Supervised',
    barColor: 'bg-[#0F4C81]',
    badgeClass: 'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
    image: MRI_IMAGES.controlRoom,
    alt: 'MRI control room and technologist monitoring console at Henotic Diagnostics',
    objectPosition: 'object-top',
  },
  {
    title: 'Radiologist Image Review & Reporting',
    subtitle:
      'Structured evaluation of multi-planar MRI sequences by a specialist radiologist for clinical reporting.',
    tag: 'Clinical Review',
    badge: 'Radiologist Evaluated',
    barColor: 'bg-[#0E7490]',
    badgeClass: 'border-cyan-200/80 bg-[#EEF9FB] text-[#0E7490]',
    image: MRI_IMAGES.radiologistReview,
    alt: 'Indian radiologist reviewing MRI images at Henotic Diagnostics',
    objectPosition: 'object-top',
  },
];

export const CLINICAL_LEADERSHIP: MriClinicalLeader[] = [
  {
    name: 'Dr. Prathibha Patil',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB, FRCR (UK)',
    registration: '61719 Maharashtra Medical Council, 1989',
    bio: 'Senior Consultant Radiologist dedicated to high-precision MRI interpretation, cross-sectional imaging governance, and structured radiological reporting supporting clinicians in confident patient care.',
    image: MRI_IMAGES.drPrathibha,
    focus: ['Neuroradiology & MRI', 'Radiology Governance', 'Structured Reporting'],
  },
  {
    name: 'Dr. Amulya Patil',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB – Radiology',
    registration: '2010/01/0129 Maharashtra Medical Council, 2010',
    bio: 'Consultant Radiologist focused on multi-planar MRI protocol optimisation, contrast safety screening, and accurate diagnostic reporting with a calm, patient-centred imaging approach.',
    image: MRI_IMAGES.drAmulya,
    focus: ['MRI Protocols & Safety', 'MSK & Body Imaging', 'Diagnostic Precision'],
  },
];

export const SERVICE_AREAS = [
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

export const NAVI_MUMBAI_PANVEL_AREAS = [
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

export const THANE_MUMBAI_AREAS = [
  'Thane',
  'South Mumbai',
  'Andheri',
  'Bandra',
  'Pune',
];

export const APPOINTMENT_TIME_OPTIONS = [
  { value: 'Early Morning (07:00 AM – 09:00 AM)', short: 'Early Morning', range: '07:00 – 09:00 AM' },
  { value: 'Morning (09:00 AM – 12:00 PM)', short: 'Morning', range: '09:00 – 12:00 PM' },
  { value: 'Afternoon (12:00 PM – 04:00 PM)', short: 'Afternoon', range: '12:00 – 04:00 PM' },
  { value: 'Evening (04:00 PM – 08:00 PM)', short: 'Evening', range: '04:00 – 08:00 PM' },
  { value: 'Late Evening (08:00 PM – 10:00 PM)', short: 'Late Evening', range: '08:00 – 10:00 PM' },
  { value: 'Flexible / Earliest Available', short: 'Flexible', range: 'Earliest Slot' },
] as const;

export const MRI_CATEGORIES: MriCategorySuite[] = [
  {
    id: 'brain',
    index: '01',
    topPill: '01 · NEURO',
    filterKey: 'Brain & Head',
    title: 'MRI Brain & Head',
    description:
      'Brain and head imaging selected according to the clinical question and referring doctor’s advice.',
    examples: [
      'MRI Brain Plain',
      'MRI Brain with Contrast',
      'MRI Brain with Angiography',
      'MRI Brain Stroke Protocol',
      'MRI Brain with Pituitary Protocol Plain',
    ],
    mrp: '10,000',
    offerPrice: '7,700',
    savings: '2,300',
    discountBadge: '23% OFF',
    imageUrl: MRI_IMAGES.brainAnatomy,
    imageAlt: 'MRI Brain & Head non-ionising diagnostic imaging visual',
    protocolNote:
      'Performed as plain MRI or with intravenous contrast when requested and considered clinically appropriate by the radiologist.',
    prepSummary:
      'Carry prescription and prior neuro-imaging reports. Inform the team of any implants, clips, or prior contrast history.',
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
    id: 'spine',
    index: '02',
    topPill: '02 · SPINAL',
    filterKey: 'Spine',
    title: 'MRI Spine',
    description:
      'Imaging of the cervical, dorsal/thoracic, lumbar and sacral regions of the spine.',
    examples: [
      'MRI Cervical Spine Plain',
      'MRI Dorsal Spine Plain',
      'MRI Lumbosacral Spine',
      'MRI Lumbosacral Spine with Whole Spine Screening',
      'MRI Whole Spine Dedicated',
    ],
    mrp: '10,000',
    offerPrice: '7,700',
    savings: '2,300',
    discountBadge: '23% OFF',
    imageUrl: MRI_IMAGES.spineAnatomy,
    imageAlt: 'MRI Spine cervical dorsal lumbar diagnostic imaging visual',
    protocolNote:
      'Region-focused or multi-level spinal protocols guided by the referring doctor’s prescription and symptoms.',
    prepSummary:
      'Wear metal-free clothing and bring earlier X-rays, spine MRI films, or surgical implant documentation if applicable.',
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
    id: 'joints',
    index: '03',
    topPill: '03 · MSK',
    filterKey: 'Joints',
    title: 'MRI Joints & Musculoskeletal',
    description:
      'Detailed imaging of joints, soft tissues, ligaments, tendons and surrounding structures.',
    examples: [
      'MRI Right Knee Plain',
      'MRI Right Shoulder Plain',
      'MRI Right Hip Plain',
      'MRI Both Hip Plain',
      'MRI Right Hand Plain',
    ],
    mrp: '10,000',
    offerPrice: '7,700',
    savings: '2,300',
    discountBadge: '23% OFF',
    imageUrl: MRI_IMAGES.jointsAnatomy,
    imageAlt: 'MRI Joints and musculoskeletal soft tissue imaging visual',
    protocolNote:
      'Dedicated joint imaging assessing ligaments, tendons, cartilage and surrounding musculoskeletal structures.',
    prepSummary:
      'Inform the MRI team about any orthopaedic implants, screws, plates or previous joint surgeries before scheduling.',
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
    id: 'body',
    index: '04',
    topPill: '04 · BODY',
    filterKey: 'Abdomen & Pelvis',
    title: 'MRI Abdomen, Pelvis & Other',
    description:
      'Organ-specific and selected body-region MRI examinations as advised by the treating clinician.',
    examples: [
      'MRI Abdomen Plain',
      'MRI Pelvis Plain',
      'MRI MRCP',
      'MRI Multiparametric Prostate with Contrast',
      'MRI Cardiac',
    ],
    mrp: '10,000',
    offerPrice: '7,700',
    savings: '2,300',
    discountBadge: '23% OFF',
    imageUrl: MRI_IMAGES.abdomenAnatomy,
    imageAlt: 'MRI Abdomen, Pelvis and MRCP organ-specific imaging visual',
    protocolNote:
      'Tailored abdominal, pelvic, biliary (MRCP) and prostate protocols aligned with the clinical indication.',
    prepSummary:
      'Certain abdominal, MRCP or contrast examinations may involve specific fasting or preparation instructions confirmed at booking.',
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

export const MATRIX_ROWS: MriMatrixRow[] = [
  {
    feature: 'Ionising Radiation',
    brain: 'None (magnetic field)',
    spine: 'None (magnetic field)',
    joints: 'None (magnetic field)',
    body: 'None (magnetic field)',
  },
  {
    feature: 'Plain MRI Option',
    brain: 'Available',
    spine: 'Available',
    joints: 'Available',
    body: 'Available',
  },
  {
    feature: 'Contrast Protocol',
    brain: 'When clinically indicated',
    spine: 'When clinically indicated',
    joints: 'When clinically indicated',
    body: 'When clinically indicated',
  },
  {
    feature: 'Fasting Requirement',
    brain: 'Usually not needed (confirm if contrast)',
    spine: 'Usually not needed (confirm if contrast)',
    joints: 'Usually not needed',
    body: 'Scan-dependent (e.g. MRCP / contrast)',
  },
  {
    feature: 'Implant Safety Screening',
    brain: 'Mandatory pre-scan',
    spine: 'Mandatory pre-scan',
    joints: 'Mandatory pre-scan',
    body: 'Mandatory pre-scan',
  },
  {
    feature: 'Prescription & Radiologist Review',
    brain: 'Required for protocol',
    spine: 'Required for protocol',
    joints: 'Required for protocol',
    body: 'Required for protocol',
  },
];

export const SAFETY_DISCLOSURE_ITEMS: MriSafetyDisclosureItem[] = [
  {
    id: 'electronic-implant',
    shortLabel: 'Pacemaker / electronic implant',
    text: 'Pacemaker, cochlear implant, neurostimulator or any implanted electronic device.',
  },
  {
    id: 'clips-metal',
    shortLabel: 'Aneurysm clips / metal / surgical devices',
    text: 'Aneurysm clips, metal fragments, previous surgeries or implanted medical devices.',
  },
  {
    id: 'pregnancy',
    shortLabel: 'Possible pregnancy / breastfeeding',
    text: 'Possible pregnancy or breastfeeding, where relevant to the examination.',
  },
  {
    id: 'kidney-contrast',
    shortLabel: 'Kidney disease / prior contrast reaction',
    text: 'Kidney disease or previous reaction to MRI contrast agent, if contrast is being considered.',
  },
  {
    id: 'claustrophobia',
    shortLabel: 'Claustrophobia / difficulty lying still',
    text: 'Claustrophobia or difficulty remaining still during the scan.',
  },
];

export const MRI_FAQS: MriFaq[] = [
  {
    question: 'What is an MRI scan?',
    answer:
      'MRI (Magnetic Resonance Imaging) uses a strong magnetic field and radiofrequency signals to create detailed images of internal body structures. It does not use ionising radiation.',
  },
  {
    question: 'What is the cost of an MRI scan?',
    answer:
      'Standard plain MRI examinations across Brain & Head, Spine, Joints & Musculoskeletal, and Abdomen & Pelvis start at ₹7,700 (indicative MRP ₹10,000, 23% OFF). Specialized protocols and multi-region studies range from ₹8,500 to ₹27,000 (for example: MRI Brain with Contrast ₹10,700, MRI Spine with Whole Spine Screening ₹10,200, MRI Both Hip Plain ₹13,500, MRI Multiparametric Prostate with Contrast ₹11,500, MRI Cardiac ₹25,000, MRI Whole Spine Dedicated ₹23,100, and Whole Body MRI Plain ₹27,000). Add-ons include Whole Spine Screening ₹2,500 and MRI Contrast ₹3,000. Share your prescription for a confirmed scan-specific quote.',
  },
  {
    question: 'Do I need to fast before an MRI?',
    answer:
      'Fasting is not required for every MRI examination. Some abdominal studies or examinations involving contrast may have specific instructions. Follow the instructions provided for your appointment.',
  },
  {
    question: 'How long does an MRI scan take?',
    answer:
      'The duration depends on the body part, protocol and whether additional sequences or contrast imaging are required. The centre can advise the expected appointment duration for the prescribed scan.',
  },
  {
    question: 'Can I undergo an MRI if I have an implant or pacemaker?',
    answer:
      'Some implants and devices may be MRI-safe or MRI-conditional, while others may make MRI unsuitable. Tell the imaging team about every implant or device before scheduling. The team must verify its MRI compatibility.',
  },
  {
    question: 'Is contrast required for every MRI?',
    answer:
      'No. Many MRI examinations are performed without contrast. Contrast is used only when clinically indicated and after the appropriate safety screening.',
  },
  {
    question: 'What should I bring for an MRI appointment?',
    answer:
      'Bring the doctor’s prescription, previous scan reports and images, relevant medical records, and implant/device information if applicable. Follow any centre-specific preparation instructions.',
  },
  {
    question: 'Can I get an MRI scan near me?',
    answer:
      'Share your location and the exact MRI examination with the booking team to check the nearest available imaging centre and appointment options.',
  },
];

export const FAQ_TOPIC_LABELS = [
  'MRI Basics',
  'Pricing & Discount',
  'Preparation',
  'Duration',
  'Implant Safety',
  'Contrast Protocol',
  'Visit Checklist',
  'Locations',
] as const;

export const FAQ_QUICK_TOPICS = [
  { label: 'Basics', idx: 0 },
  { label: 'Cost & Rates', idx: 1 },
  { label: 'Fasting', idx: 2 },
  { label: 'Duration', idx: 3 },
  { label: 'Implants', idx: 4 },
  { label: 'Contrast', idx: 5 },
  { label: 'Checklist', idx: 6 },
  { label: 'Locations', idx: 7 },
] as const;

export const CERTIFICATES_DATA: MriCertificateItem[] = [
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

export const AWARDS_DATA: MriAwardItem[] = [
  {
    id: 'india-excellence',
    title: 'India Excellence Awards',
    category: 'National Recognition',
    year: '2023',
    organization: 'ET Now & Industry Leaders Forum',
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
    description:
      'Recognized for strict diagnostic quality assurance and structured clinical reporting discipline.',
    image: `${CDN}/Awards/six-sigma-henotic-diagnostics-certified.webp`,
  },
];

export const MRI_REFERENCES: MriReferenceItem[] = [
  {
    citation:
      'Pedrosa I, Altman DA, Dillman JR, Hoff MN, McKinney AM, Reeder SB, Rogg JM, Stafford RJ, Webb JA, Hernandez DL, Watson RE. American College of Radiology Manual on MR Safety: 2024 Update and Revisions. Radiology. 2025 Apr;315(1):e241405. [Accessed 22 Dec. 2026].',
    label: 'ACR Manual on MR Safety 2024 Update and Revisions (PubMed)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40167436/',
  },
  {
    citation:
      'National Institute of Biomedical Imaging and Bioengineering (NIBIB), National Institutes of Health (NIH). Magnetic Resonance Imaging (MRI). Science Education — Science Topics. [Accessed 22 Dec. 2026].',
    label: 'NIBIB NIH Magnetic Resonance Imaging (MRI)',
    url: 'https://www.nibib.nih.gov/science-education/science-topics/magnetic-resonance-imaging-mri',
  },
  {
    citation:
      'Radiological Society of North America (RSNA) and American College of Radiology (ACR). MRI Safety. RadiologyInfo.org. [Accessed 22 Dec. 2026].',
    label: 'RadiologyInfo.org MRI Safety (RSNA & ACR)',
    url: 'https://www.radiologyinfo.org/en/info/safety-mr',
  },
  {
    citation:
      'Ghadimi M, Sapra A. Magnetic Resonance Imaging Contraindications. In: StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; NBK551669. [Accessed 22 Dec. 2026].',
    label: 'StatPearls Magnetic Resonance Imaging Contraindications (NCBI Bookshelf)',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK551669/',
  },
  {
    citation:
      'Ibrahim MA, Hazhirkarzar B, Dublin AB. Gadolinium-Based MRI Contrast Agents. In: StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; NBK482487. [Accessed 22 Dec. 2026].',
    label: 'StatPearls Gadolinium-Based MRI Contrast Agents (NCBI Bookshelf)',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK482487/',
  },
  {
    citation:
      'American College of Radiology (ACR). ACR Manual on MR Safety & MR Safety Resources. Clinical Tools and Reference. [Accessed 22 Dec. 2026].',
    label: 'American College of Radiology MR Safety Resources',
    url: 'https://www.acr.org/Clinical-Resources/Clinical-Tools-and-Reference/radiology-safety/mr-safety',
  },
];

export const REFERENCE_SOURCES: readonly MriReferenceSource[] = [
  {
    id: 'acr',
    index: '01',
    name: 'ACR MR Safety',
    scope: 'MR Safety Manual',
    citationIndices: [0, 5] as readonly number[],
    crown: 'from-[#061428] via-[#0F4C81] to-[#B88A44]',
  },
  {
    id: 'nih',
    index: '02',
    name: 'NIH / NIBIB',
    scope: 'Imaging Science',
    citationIndices: [1] as readonly number[],
    crown: 'from-[#051F28] via-[#0E7490] to-[#B88A44]',
  },
  {
    id: 'rsna',
    index: '03',
    name: 'RSNA RadiologyInfo',
    scope: 'Patient MRI Safety',
    citationIndices: [2] as readonly number[],
    crown: 'from-[#07152B] via-[#1E3A5F] to-[#B88A44]',
  },
  {
    id: 'ncbi',
    index: '04',
    name: 'NCBI StatPearls',
    scope: 'Safety & Contrast',
    citationIndices: [3, 4] as readonly number[],
    crown: 'from-[#051F1E] via-[#115E59] to-[#B88A44]',
  },
] as const;

export const DIRECTORY_FILTERS = ['All', 'Brain & Head', 'Spine', 'Joints', 'Abdomen & Pelvis'] as const;

export const JOURNEY_STEPS: MriJourneyStep[] = [
  {
    num: '01',
    stage: 'Stage 01 · Intake',
    title: 'Prescription review',
    desc: 'The scan name and clinical request are reviewed.',
    headerGradient: 'from-[#071B34] to-[#0F4C81]',
    accentText: 'text-[#0F4C81]',
    chipClass: 'border-[#0F4C81]/15 bg-[#F1F6FC] text-[#0B355C]',
    highlights: ['Doctor’s prescription verified', 'Body region & protocol matched'],
    footerNote: 'Bring prescription & prior reports',
  },
  {
    num: '02',
    stage: 'Stage 02 · Screening',
    title: 'Safety screening',
    desc: 'The team checks implants, devices, medical history and preparation.',
    headerGradient: 'from-[#06242C] to-[#0E7490]',
    accentText: 'text-[#0E7490]',
    chipClass: 'border-[#0E7490]/15 bg-[#EFF8FA] text-[#0D5366]',
    highlights: ['Implant & metallic object check', 'Contrast & fasting history review'],
    footerNote: 'Mandatory pre-scan verification',
  },
  {
    num: '03',
    stage: 'Stage 03 · Imaging',
    title: 'MRI examination',
    desc: 'You are positioned on the scanner table and asked to remain still.',
    headerGradient: 'from-[#0A1628] to-[#1E3A5F]',
    accentText: 'text-[#1E3A5F]',
    chipClass: 'border-[#1E3A5F]/15 bg-[#F2F5F9] text-[#1E3A5F]',
    highlights: ['Non-ionising magnetic field scan', 'Plain or contrast sequences per Rx'],
    footerNote: 'Guided by imaging team',
  },
  {
    num: '04',
    stage: 'Stage 04 · Reporting',
    title: 'Image review & report',
    desc: 'Images are processed and reviewed for reporting.',
    headerGradient: 'from-[#061E1D] to-[#115E59]',
    accentText: 'text-[#115E59]',
    chipClass: 'border-[#115E59]/15 bg-[#EFF7F6] text-[#115E59]',
    highlights: ['Diagnostic image processing', 'Clinical review & reporting'],
    footerNote: 'Share with your referring doctor',
  },
];

export const MRI_CROSS_ECOSYSTEM_HUBS: MriCrossEcosystemHub[] = [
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
    desc: 'Digital tomosynthesis, sonomammography & BIRADS reporting.',
  },
  {
    label: 'Bone Health & DEXA',
    href: '/services/bone-health',
    desc: 'Hologic dual-energy BMD & osteoporosis screening.',
  },
  {
    label: 'Pathology & Lab Tests',
    href: '/services/pathology-lab-tests',
    desc: 'NABL/ISO 15189 blood tests including renal creatinine.',
  },
];
