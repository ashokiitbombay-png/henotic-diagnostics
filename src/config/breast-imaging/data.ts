import type {
  BreastAgeGuide,
  BreastBiradsCategory,
  BreastCarePackage,
  BreastComfortStep,
  BreastCrossEcosystemHub,
  BreastDensityGrade,
  BreastDoctor,
  BreastFaqItem,
  BreastModalityComparisonRow,
  BreastModalityType,
  BreastPillar,
  BreastReference,
  BreastSanctuaryStage,
  BreastServiceItem,
  BreastTestimonial,
} from './types';

export const BREAST_PHONE_DISPLAY = '088793 27184';
export const BREAST_PHONE_HREF = 'tel:+918879327184';
export const BREAST_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const BREAST_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const BREAST_GBP_PROFILE_URL = 'https://share.google/3vG7yE2b6Q2r9pX5a';

export const BREAST_BOOKING_TIME_SLOT_GROUPS = [
  {
    id: 'early-morning',
    label: 'Early Morning',
    shortLabel: 'Early AM',
    window: '7:30 AM – 9:30 AM',
    badge: 'Quiet Suite',
    slots: ['07:30 AM', '08:30 AM', '09:00 AM'],
  },
  {
    id: 'morning',
    label: 'Morning',
    shortLabel: 'Morning',
    window: '9:30 AM – 12:30 PM',
    badge: 'Most Popular',
    slots: ['09:30 AM', '10:30 AM', '11:30 AM'],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    shortLabel: 'Afternoon',
    window: '12:30 PM – 4:00 PM',
    badge: 'Low Wait',
    slots: ['12:30 PM', '02:00 PM', '03:30 PM'],
  },
  {
    id: 'evening',
    label: 'Evening',
    shortLabel: 'Evening',
    window: '4:00 PM – 7:30 PM',
    badge: 'Post-Work',
    slots: ['04:30 PM', '05:30 PM', '06:30 PM'],
  },
];

/**
 * Resolves any local `/images/breast/*.jpg` or CDN image URL to a fully-qualified
 * HTTPS URL for OpenGraph, Twitter Cards, Schema.org JSON-LD, and XML image sitemaps.
 */
export function toAbsoluteBreastImageUrl(url: string): string {
  if (!url) return `${BREAST_LIVE_SITE_ORIGIN}/images/breast/hero-3d-mammography-suite.jpg`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${BREAST_LIVE_SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

// 6 bespoke generated 16:9 clinical images stored in /public/images/breast/
export const BREAST_IMAGES = {
  heroMammography: '/images/breast/hero-3d-mammography-suite.jpg',
  femaleRadiologist: '/images/breast/female-radiologist-dbt-workstation.jpg',
  sonomammographyRoom: '/images/breast/sonomammography-private-room.jpg',
  screeningConsult: '/images/breast/compassionate-screening-consultation.jpg',
  sanctuaryLounge: '/images/breast/womens-sanctuary-lounge.jpg',
  breastCareBoard: '/images/breast/multidisciplinary-breast-care-board.jpg',
};

export const MODALITY_BADGE: Record<
  BreastModalityType,
  { label: string; style: string }
> = {
  'dbt-xray': {
    label: 'Low-Dose Digital / 3D X-Ray',
    style: 'bg-[#fdf2f8] text-[#be185d] border-[#fbcfe8]',
  },
  ultrasound: {
    label: '100% Radiation-Free Ultrasound',
    style: 'bg-teal-50 text-[#0f766e] border-teal-200',
  },
  combined: {
    label: 'Combined DBT + Ultrasound',
    style: 'bg-amber-50 text-amber-900 border-amber-200',
  },
};

export const BREAST_PILLARS: BreastPillar[] = [
  {
    id: 'dbt-mammography',
    code: 'PILLAR 01',
    shortLabel: 'Digital & 3D Mammography (4)',
    title: 'Digital & 3D Tomosynthesis Mammography',
    tagline: 'AERB low-dose high-resolution X-ray & 1mm sliced 3D DBT',
    overview:
      'Ergonomic curved-paddle digital mammography and 3D Digital Breast Tomosynthesis (DBT) engineered for lower compression discomfort, razor-sharp microcalcification detection, and superior clarity in dense breast tissue.',
    count: 4,
    qualityBadge: 'AERB Low-Dose • 1mm 3D Slices',
    bannerImage: BREAST_IMAGES.heroMammography,
    bannerAlt: 'Sunlit private 3D digital mammography suite at Henotic Diagnostics',
    accentPill: 'bg-[#fdf2f8] text-[#be185d] border-[#fbcfe8]',
  },
  {
    id: 'sono-3d-imaging',
    code: 'PILLAR 02',
    shortLabel: 'Sonomammography & 3D Imaging (3)',
    title: 'Radiation-Free Sonomammography & 3D Breast Imaging',
    tagline: 'Gentle high-frequency ultrasound & volumetric tissue mapping',
    overview:
      'Completely radiation-free high-frequency ultrasound and multi-planar 3D imaging differentiating simple fluid cysts from solid nodules with Doppler vascularity — ideal for younger women, pregnancy, lactation, and dense breasts.',
    count: 3,
    qualityBadge: 'Zero Radiation • Female MD Led',
    bannerImage: BREAST_IMAGES.sonomammographyRoom,
    bannerAlt: 'Serene private radiation-free breast ultrasound suite',
    accentPill: 'bg-teal-50 text-[#0f766e] border-teal-200',
  },
  {
    id: 'screening-diagnostics',
    code: 'PILLAR 03',
    shortLabel: 'Screening & Diagnostics (3)',
    title: 'Preventive Breast Screening & Diagnostic Workup',
    tagline: 'Structured annual screening, early detection & triple assessment',
    overview:
      'End-to-end clinical pathways from calm annual preventive screenings for asymptomatic women to focused diagnostic workups for lumps, pain, or nipple discharge — governed by ACR BI-RADS structured reporting.',
    count: 3,
    qualityBadge: 'ACR BI-RADS • Triple Assessment',
    bannerImage: BREAST_IMAGES.screeningConsult,
    bannerAlt: 'Compassionate female physician counseling patient on breast screening',
    accentPill: 'bg-amber-50 text-amber-900 border-amber-200',
  },
];

export const ALL_BREAST_SERVICES: BreastServiceItem[] = [
  // ── PILLAR 01: Digital & 3D Tomosynthesis Mammography (4) ─────────────────
  {
    id: 'mammography',
    slug: 'mammography',
    code: 'BRS-01',
    name: 'Mammography',
    href: '/services/breast-imaging/mammography',
    pillarSlug: 'mammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/mammography`,
    pillarId: 'dbt-mammography',
    modalityType: 'dbt-xray',
    tagline: 'Gentle, low-dose breast X-ray imaging in a private female-led suite',
    shortDesc:
      'Standardized bilateral breast mammography performed exclusively by female technologists using soft curved paddles and AERB-regulated ultra-low radiation.',
    clinicalOverview:
      'Mammography remains the cornerstone global imaging tool for detecting early breast changes up to 2–3 years before a lump can be felt by hand. Inside our tranquil Kharghar women’s sanctuary, every exam is conducted privately by trained female technologists using smart automated exposure control and interpreted by Dr. Prathibha Patil (MD, DNB — 30+ yrs experience) using official ACR BI-RADS reporting.',
    radiationProfile: 'Ultra-low AERB-regulated X-ray (~0.4 mSv per exam)',
    radiationFree: false,
    idealAgeGroup: 'Age 40+ annual screening (or 35+ with risk)',
    examDuration: '10–15 Minutes',
    reportTurnaround: 'Same Day (2–6 Hours)',
    priceHint: '₹1,800 – ₹2,800',
    comfortBadge: 'Ergonomic Curved Paddle',
    whatItDetects: [
      'Clustered microcalcifications (earliest marker of DCIS)',
      'Hidden non-palpable masses & architectural distortions',
      'Asymmetric parenchymal densities across left vs right breast',
      'Skin thickening, nipple retraction & axillary lymph nodes',
      'Baseline ACR Breast Density category (A, B, C or D)',
    ],
    whoShouldChoose: [
      'Women aged 40 and above completing routine annual preventive checks',
      'Women aged 35+ with first-degree family history of breast cancer',
      'Patients referred for evaluation of localized pain, lump, or thickening',
      'Baseline comparison imaging prior to hormone therapy or surgery',
    ],
    prepSteps: [
      'Skip deodorant, antiperspirant, talcum powder, perfume, and body lotion under arms or chest.',
      'Wear a comfortable two-piece outfit so you only remove the upper garment into a soft wrap gown.',
      'Schedule between Days 7–10 after period start when breasts feel least tender.',
      'Carry prior mammogram or ultrasound films so our radiologist can compare subtle changes.',
    ],
    biradsPathway: [
      'Every report includes official ACR BI-RADS category (0–6) and Breast Density Grade (A–D).',
      'Dense tissue (Type C or D) automatically includes recommendation note for complementary Sonomammography.',
      'Structured WhatsApp PDF + high-resolution print film pack ready the same day.',
    ],
    image: BREAST_IMAGES.heroMammography,
    imageAlt: 'Modern sunlit private mammography suite designed for patient comfort',
    serviceFaqs: [
      {
        q: 'Does a Mammography hurt or squeeze too tightly?',
        a: 'Modern curved-paddle compression takes only a few seconds per view to spread tissue evenly and lower radiation dose — most women describe it as brief firm pressure rather than sharp pain.',
      },
      {
        q: 'Is a female technician guaranteed during my Mammography?',
        a: 'Yes — 100% of mammography positioning, imaging, and private suite care at Henotic Diagnostics is conducted strictly by female staff and overseen by a female MD Radiologist.',
      },
    ],
  },
  {
    id: 'digital-mammography',
    slug: 'digital-mammography',
    code: 'BRS-02',
    name: 'Digital Mammography',
    href: '/services/breast-imaging/mammography',
    pillarSlug: 'mammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/mammography`,
    pillarId: 'dbt-mammography',
    modalityType: 'dbt-xray',
    tagline: 'Full-Field Digital Mammography (FFDM) with crisp high-contrast zoom',
    shortDesc:
      'Full-field digital detector mammography delivering up to 35% lower dose than old film systems, instant image checks, and pinpoint microcalcification magnification.',
    clinicalOverview:
      'Unlike outdated analog film mammograms that could require repeat exposures, Full-Field Digital Mammography (FFDM) captures crystal-clear images directly onto solid-state digital detectors. Our female MD Radiologists dynamically adjust brightness, contrast, and optical magnification on diagnostic-grade monitors to spot subtle calcifications and fine tissue strands cleanly.',
    radiationProfile: 'Up to 35% lower dose than analog film systems',
    radiationFree: false,
    idealAgeGroup: 'Age 40+ screening & follow-up comparison',
    examDuration: '10–15 Minutes',
    reportTurnaround: 'Same Day (2–6 Hours)',
    priceHint: '₹2,200 – ₹3,200',
    comfortBadge: 'Smart Auto-Release Pressure',
    whatItDetects: [
      'Fine ductal microcalcifications zoomed at diagnostic resolution',
      'Small early-stage masses obscured on older analog X-ray film',
      'Digital left–right symmetry comparison & temporal stability tracking',
      'Post-surgical scar tissue vs new lesion differentiation',
      'Axillary tail & chest-wall margin coverage',
    ],
    whoShouldChoose: [
      'Women preferring low-dose, fast digital breast screening over film mammography',
      'Follow-up annual checks tracking previously noted benign calcifications',
      'Patients needing shareable PACS digital files for second opinions or surgeons',
      'Women over 40 with fatty or scattered fibroglandular tissue (ACR Type A/B)',
    ],
    prepSteps: [
      'Avoid deodorants, powders, creams, or shimmering oils on exam day (zinc/aluminum mimics microcalcifications).',
      'Dress in a comfortable top + bottom outfit for effortless privacy and changing.',
      'Pause caffeine 24 hrs prior only if breasts are unusually sensitive.',
      'Inform our female technologist about prior breast surgery, scars, or implants.',
    ],
    biradsPathway: [
      'Lossless DICOM archival stored securely for effortless year-over-year comparison.',
      'Clear ACR BI-RADS summary written in calm clinician-ready and patient-friendly language.',
      'Immediate callback option for same-day spot ultrasound if any area needs closer review.',
    ],
    image: BREAST_IMAGES.femaleRadiologist,
    imageAlt: 'Senior female radiologist reviewing digital mammography scans on medical monitors',
    serviceFaqs: [
      {
        q: 'How is Digital Mammography better than regular film mammography?',
        a: 'FFDM uses less radiation, eliminates chemical film errors, displays instantaneously on high-contrast monitors for zooming/contrast tuning, and stores permanent digital files for annual comparisons.',
      },
      {
        q: 'Can I get both digital images and printed films?',
        a: 'Yes — we provide encrypted digital PDF reports on WhatsApp/email plus PACS DICOM links and high-resolution print sheets for your gynecologist or oncologist.',
      },
    ],
  },
  {
    id: '3d-mammography',
    slug: '3d-mammography',
    code: 'BRS-03',
    name: '3D Mammography',
    href: '/services/breast-imaging/3d-mammography',
    pillarSlug: '3d-mammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/3d-mammography`,
    pillarId: 'dbt-mammography',
    modalityType: 'dbt-xray',
    tagline: 'Multi-slice volumetric clarity built especially for dense Indian breasts',
    shortDesc:
      'Advanced 3D Mammography capturing layered 1 mm breast cross-sections in a single gentle sweep — finding more early cancers while cutting anxious false-alarm callbacks.',
    clinicalOverview:
      'Over half of Indian women over 40 have heterogeneously or extremely dense breast tissue, where overlapping glands can hide tiny lesions on flat 2D X-rays. 3D Mammography reconstructs thin 1-millimeter digital slices so our radiologist scrolls layer by layer through the tissue — improving early invasive detection up to 40% while significantly lowering unnecessary repeat callbacks.',
    radiationProfile: 'Low-dose synthesized 2D + 3D single-sweep protocol',
    radiationFree: false,
    idealAgeGroup: 'Age 40+ & dense breast tissue (ACR C/D)',
    examDuration: '15–20 Minutes',
    reportTurnaround: 'Same Day (3–6 Hours)',
    priceHint: '₹3,500 – ₹4,800',
    comfortBadge: 'Single-Sweep Reduced Squeeze',
    whatItDetects: [
      'Small invasive cancers concealed behind overlapping dense tissue',
      'Subtle architectural distortions invisible on flat 2D views',
      'Precise 3D depth localization of suspicious microcalcifications',
      'Multi-focal or bilateral lesions for surgical planning accuracy',
      'Dramatically fewer false-positive overlapping-tissue shadows',
    ],
    whoShouldChoose: [
      'Women told previously they have dense breasts (ACR Type C or D)',
      'Women aged 40–65 seeking the highest-sensitivity annual breast screening',
      'First-degree family history of breast or ovarian cancer',
      'Follow-up of inconclusive 2D mammograms without jumping straight to biopsy',
    ],
    prepSteps: [
      'Do NOT wear deodorant, talcum powder, perfume, or lotion on underarms or chest.',
      'Choose Days 7–10 post-period for optimal comfort and tissue clarity.',
      'Bring all previous mammograms and ultrasound reports for accurate longitudinal comparison.',
    ],
    biradsPathway: [
      'Synthesized 2D + thin-slice 3D stack read sequentially by senior female MD Radiologist.',
      'Official ACR BI-RADS score paired with density grading and tailored follow-up schedule.',
      'Seamless same-day add-on Sonomammography available inside the same private wing.',
    ],
    image: BREAST_IMAGES.heroMammography,
    imageAlt: '3D mammography unit inside sunlit women’s diagnostic sanctuary',
    serviceFaqs: [
      {
        q: 'Does 3D Mammography take much longer than 2D?',
        a: 'Only about 4–5 seconds longer per arc sweep — total suite time stays around 15–20 minutes including private changing and positioning.',
      },
      {
        q: 'Why is 3D Mammography strongly recommended for dense breasts?',
        a: 'On flat 2D X-rays, dense glands appear white just like lumps. Slicing the breast into 1 mm layers lets the radiologist look right above and below overlapping tissue.',
      },
    ],
  },
  {
    id: 'digital-breast-tomosynthesis',
    slug: 'digital-breast-tomosynthesis',
    code: 'BRS-04',
    name: 'Digital Breast Tomosynthesis',
    href: '/services/breast-imaging/3d-mammography',
    pillarSlug: '3d-mammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/3d-mammography`,
    pillarId: 'dbt-mammography',
    modalityType: 'dbt-xray',
    tagline: 'Precision DBT 1 mm slice reconstruction & synthesized mammography',
    shortDesc:
      'Clinical-grade Digital Breast Tomosynthesis (DBT) imaging across wide angular arcs to eliminate tissue superimposition and optimize early cancer staging.',
    clinicalOverview:
      'Digital Breast Tomosynthesis (DBT) is the formal clinical technology behind 3D mammography. Moving smoothly across a calibrated arc, the X-ray tube acquires multiple ultra-low-dose projections reconstructed via iterative algorithms into high-resolution 1 mm axial planes. Especially powerful for evaluating subtle asymmetries, architectural distortions, and pre-surgical margin mapping.',
    radiationProfile: 'AERB-compliant low-dose arc acquisition',
    radiationFree: false,
    idealAgeGroup: 'Age 40+, dense tissue & diagnostic recalls',
    examDuration: '15–20 Minutes',
    reportTurnaround: 'Same Day (3–6 Hours)',
    priceHint: '₹3,500 – ₹4,800',
    comfortBadge: 'Gentle Arc Sweep • Private Suite',
    whatItDetects: [
      'Spiculated margins & subtle architectural distortion in dense stroma',
      'True 3D coordinates differentiating real lesions from summation artifacts',
      'Multifocal / multicentric involvement prior to breast-conserving surgery',
      'Exact microcalcification distribution along ductal segments',
      'High-precision baseline documentation for high-risk surveillance',
    ],
    whoShouldChoose: [
      'High-risk women (family history / BRCA / prior atypia) entering structured screening',
      'Patients recalled from an external 2D screening camp for an uncertain shadow',
      'Breast surgeons requiring crisp volumetric lesion localization pre-operatively',
      'Women desiring maximum diagnostic confidence with fewer callbacks',
    ],
    prepSteps: [
      'Skip deodorant, antiperspirant, body powder, and creams on exam morning.',
      'Wear a soft two-piece outfit; a private wrap gown is provided inside the suite.',
      'Share prior mammogram CDs/DICOMs or biopsy records at reception.',
    ],
    biradsPathway: [
      'Full DBT stack archived securely in PACS with multi-planar slice indexing.',
      'Direct ACR BI-RADS 0–6 diagnostic grading with actionable clinician recommendations.',
      'Same-day interdisciplinary correlation with Dr. Amulya Patil if biopsy/FNAC is indicated.',
    ],
    image: BREAST_IMAGES.femaleRadiologist,
    imageAlt: 'Female radiologist evaluating 1mm DBT tomosynthesis slices on dual monitors',
    serviceFaqs: [
      {
        q: 'Is Digital Breast Tomosynthesis (DBT) the same as 3D Mammography?',
        a: 'Yes — DBT is the precise medical term for 3D Mammography technology that captures thin cross-sectional layers instead of a single flat 2D projection.',
      },
      {
        q: 'Does DBT mean double the radiation dose?',
        a: 'No — modern synthesized 2D reconstruction generates the standard 2D overview directly from the 3D sweep, keeping total dose well within strict AERB safety limits.',
      },
    ],
  },

  // ── PILLAR 02: Sonomammography & 3D Volumetric Imaging (3) ─────────────────
  {
    id: 'sonomammography',
    slug: 'sonomammography',
    code: 'BRS-05',
    name: 'Sonomammography',
    href: '/services/breast-imaging/sonomammography',
    pillarSlug: 'sonomammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/sonomammography`,
    pillarId: 'sono-3d-imaging',
    modalityType: 'ultrasound',
    tagline: '100% radiation-free high-frequency breast ultrasound & Color Doppler',
    shortDesc:
      'Painless, zero-compression ultrasound imaging evaluating lumps, pain, dense tissue, cysts vs solid masses, and axillary lymph nodes safely at any age.',
    clinicalOverview:
      'Sonomammography uses high-frequency sound waves (12–18 MHz) with zero X-ray radiation and zero compression paddles. It excels at distinguishing harmless fluid-filled cysts from solid fibroadenomas or suspicious masses, evaluating young dense breasts under age 40, imaging safely during pregnancy or breastfeeding, and mapping blood flow via Color Doppler.',
    radiationProfile: '100% Radiation-Free • Zero Compression',
    radiationFree: true,
    idealAgeGroup: 'All ages (first-line under 40, pregnancy & lactation)',
    examDuration: '15–25 Minutes',
    reportTurnaround: '30–60 Minutes (Same Day)',
    priceHint: '₹1,400 – ₹2,400',
    comfortBadge: 'Warm Gel • Zero Squeeze',
    whatItDetects: [
      'Simple fluid cysts vs solid benign fibroadenomas vs complex masses',
      'Lesion vascularity & stiffness patterns via Color Doppler & Elastography',
      'Focal cause of breast pain, redness, abscess, or lactational mastitis',
      'Intactness & folds of silicone breast implants',
      'Axillary & supraclavicular lymph node architecture',
    ],
    whoShouldChoose: [
      'Women under age 40 noticing a lump, heaviness, or focal breast pain',
      'Pregnant or breastfeeding mothers needing safe radiation-free evaluation',
      'Women over 40 with dense breasts (ACR C/D) pairing ultrasound with mammography',
      'Patients monitoring known benign fibroadenomas or simple cysts every 6–12 months',
    ],
    prepSteps: [
      'No fasting and zero radiation preparation required.',
      'Avoid sticky body oils or thick creams over the breast area so ultrasound gel glides smoothly.',
      'Wear a comfortable two-piece outfit and bring prior breast reports or prescriptions.',
    ],
    biradsPathway: [
      'Performed directly by a female MD Radiologist inside our serene private room.',
      'Official ACR BI-RADS Ultrasound score (0–6) with exact clock-face & distance-from-nipple map.',
      'Real-time verbal reassurance right at the bedside plus crisp digital PDF within an hour.',
    ],
    image: BREAST_IMAGES.sonomammographyRoom,
    imageAlt: 'Private radiation-free sonomammography ultrasound suite with ivory linen',
    serviceFaqs: [
      {
        q: 'Is Sonomammography completely safe during pregnancy and breastfeeding?',
        a: 'Yes — it uses gentle sound waves only with zero X-ray radiation and zero compression, making it the first-line choice for expectant and nursing mothers.',
      },
      {
        q: 'Can Sonomammography completely replace a Mammography after age 40?',
        a: 'No — ultrasound excels at cysts and dense lumps, while mammography spots tiny microcalcifications ultrasound can miss. After 40, pairing both gives the most thorough protection.',
      },
    ],
  },
  {
    id: 'breast-imaging',
    slug: 'breast-imaging',
    code: 'BRS-06',
    name: 'Breast Imaging',
    href: '/services/breast-imaging',
    pillarSlug: 'mammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging`,
    pillarId: 'sono-3d-imaging',
    modalityType: 'combined',
    tagline: 'Complete multi-modality women’s breast imaging hub under one roof',
    shortDesc:
      'Tailored diagnostic access combining Digital/3D Mammography, high-frequency Sonomammography, Color Doppler, Elastography, and guided FNAC/biopsy seamlessly.',
    clinicalOverview:
      'Not every woman needs the exact same scan — age, breast density, symptoms, pregnancy status, and family history determine the right imaging pathway. Our Breast Imaging hub matches you personally to the safest, clearest modality (or dual combination) inside a private, compassionate, 100% female-led wing in Kharghar.',
    radiationProfile: 'Modality-tailored (Zero dose for under-40 ultrasound)',
    radiationFree: false,
    idealAgeGroup: 'Tailored across ages 18 to 80+',
    examDuration: '15–35 Minutes',
    reportTurnaround: 'Same Day (1–6 Hours)',
    priceHint: 'From ₹1,400',
    comfortBadge: '100% Female-Led Private Wing',
    whatItDetects: [
      'Age-appropriate screening for early non-palpable lesions',
      'Targeted workup for lumps, nipple discharge, skin dimpling & pain',
      'Comprehensive dense-breast dual-modality assessment',
      'Bilateral axillary node mapping & vascular Doppler evaluation',
      'Post-treatment surveillance & implant integrity checks',
    ],
    whoShouldChoose: [
      'Women unsure whether to book Mammography, 3D DBT, or Sonomammography',
      'Patients carrying specialist prescriptions needing seamless dual scans in one visit',
      'Women seeking discreet, zero-rush private care led by senior female MD doctors',
      'Corporate and preventive health checkup participants needing complete documentation',
    ],
    prepSteps: [
      'Share your age and brief reason (screening vs symptom) so our desk recommends the right scan.',
      'Skip deodorant/powder if Mammography or 3D DBT is part of your appointment.',
      'Wear comfortable two-piece clothing and carry any prior imaging reports.',
    ],
    biradsPathway: [
      'Unified single PDF report correlating mammography + ultrasound side by side.',
      'Standardized ACR BI-RADS grading eliminates ambiguity for your referring doctor.',
      'On-site coordination with MD Pathology if targeted FNAC/core biopsy is ever needed.',
    ],
    image: BREAST_IMAGES.sanctuaryLounge,
    imageAlt: 'Serene private women’s lounge inside Henotic Diagnostics breast imaging wing',
    serviceFaqs: [
      {
        q: 'How do I know which breast imaging scan is right for my age?',
        a: 'Generally under 40 starts with radiation-free Sonomammography; age 40+ benefits from Digital or 3D Mammography, paired with Sonomammography whenever breasts are dense.',
      },
      {
        q: 'Can I complete both Mammography and Sonomammography in the same visit?',
        a: 'Yes — we sequence both smoothly back-to-back inside our private women’s suite so you leave the same morning with a unified BI-RADS report.',
      },
    ],
  },
  {
    id: '3d-breast-imaging',
    slug: '3d-breast-imaging',
    code: 'BRS-07',
    name: '3D Breast Imaging',
    href: '/services/breast-imaging/3d-mammography',
    pillarSlug: '3d-mammography',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/3d-mammography`,
    pillarId: 'sono-3d-imaging',
    modalityType: 'combined',
    tagline: 'Volumetric 3D breast reconstruction combining DBT & high-res ultrasound',
    shortDesc:
      'Multi-planar 3D volumetric breast evaluation pairing layered 1 mm DBT slices with high-frequency 3D/Doppler ultrasound for unmatched architectural depth.',
    clinicalOverview:
      '3D Breast Imaging eliminates the blind spots of single-plane imaging by reconstructing breast parenchyma across thin spatial slices — clarifying lesion borders, margins, depth from skin/chest wall, and vascular supply. Ideal for women with dense tissue, prior inconclusive scans, implants, or preoperative surgical planning.',
    radiationProfile: 'Low-dose 3D DBT + Radiation-Free Ultrasound option',
    radiationFree: false,
    idealAgeGroup: 'Age 40+, dense breasts & surgical planning',
    examDuration: '20–35 Minutes',
    reportTurnaround: 'Same Day (3–6 Hours)',
    priceHint: '₹3,800 – ₹5,600',
    comfortBadge: 'Dense-Breast Clarity Leader',
    whatItDetects: [
      'Three-dimensional depth & margin mapping of subtle masses',
      'Lesions masked inside ACR Type C / Type D dense tissue',
      'Coronal-plane retraction & ductal branching abnormalities',
      'Exact spatial coordinates prior to biopsy or breast conservation',
      'Dual structural + vascular characterization via Color Doppler',
    ],
    whoShouldChoose: [
      'Women with heterogeneously or extremely dense breasts seeking maximum clarity',
      'Patients needing second-opinion resolution of indeterminate 2D findings',
      'Women with family history desiring high-precision volumetric baselines',
      'Oncologists and breast surgeons mapping multi-focal disease',
    ],
    prepSteps: [
      'Avoid deodorants, powders, perfumes, or chest lotions on exam day.',
      'Schedule Days 7–10 post-period when tissue tension is lowest.',
      'Bring prior DICOM CDs, mammogram films, or biopsy records for 3D correlation.',
    ],
    biradsPathway: [
      'Multi-planar annotated report referencing exact clock-face and slice depth.',
      'Official ACR BI-RADS final assessment combining both volumetric perspectives.',
      'Direct senior female MD Radiologist review before you depart if desired.',
    ],
    image: BREAST_IMAGES.breastCareBoard,
    imageAlt: 'Two female specialists collaborating over 3D breast imaging scans',
    serviceFaqs: [
      {
        q: 'What is the advantage of 3D Breast Imaging over standard 2D imaging?',
        a: 'It removes overlapping tissue shadows, uncovers smaller subtle findings inside dense breasts earlier, and substantially reduces false-alarm repeat callbacks.',
      },
      {
        q: 'Is 3D Breast Imaging suitable for women with breast implants?',
        a: 'Yes — tailored implant-displacement protocols paired with high-resolution ultrasound evaluate both surrounding tissue and implant shell integrity safely.',
      },
    ],
  },

  // ── PILLAR 03: Preventive Screening & Diagnostic Workup (3) ────────────────
  {
    id: 'breast-screening',
    slug: 'breast-screening',
    code: 'BRS-08',
    name: 'Breast Screening',
    href: '/services/breast-imaging/breast-cancer-screening',
    pillarSlug: 'breast-cancer-screening',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/breast-cancer-screening`,
    pillarId: 'screening-diagnostics',
    modalityType: 'combined',
    tagline: 'Calm, proactive annual preventive breast checkups for every decade',
    shortDesc:
      'Age-personalized preventive breast wellness screenings designed for women with zero symptoms — replacing anxiety with reassuring clarity and baseline records.',
    clinicalOverview:
      'Regular Breast Screening catches treatable changes at their very earliest, most curable stage when 5-year survival exceeds 95–99%. Whether you are in your 20s–30s booking a radiation-free Sonomammography baseline or 40+ completing annual Digital/3D Mammography, our private sanctuary turns a postponed chore into a calm 20-minute annual self-care ritual.',
    radiationProfile: 'Zero radiation under 40 • Ultra-low AERB dose 40+',
    radiationFree: false,
    idealAgeGroup: 'Annual wellness from age 25/40+',
    examDuration: '15–30 Minutes',
    reportTurnaround: 'Same Day (1–6 Hours)',
    priceHint: 'From ₹1,400',
    comfortBadge: 'Zero-Rush Calm Self-Care',
    whatItDetects: [
      'Reassuring normal baseline confirming healthy bilateral breast tissue',
      'Early silent cysts, fibroadenomas, or subtle microcalcifications',
      'Breast density category (A–D) guiding future annual scan choices',
      'Year-over-year subtle trend shifts spotted before lumps feel palpable',
    ],
    whoShouldChoose: [
      'Healthy women with no lumps or pain prioritizing proactive annual wellness',
      'Women turning 40 scheduling their very first baseline screening mammogram',
      'Mothers and daughters booking dignified preventive screenings together',
      'Corporate wellness & annual women’s health checkup participants',
    ],
    prepSteps: [
      'Pick Days 7–10 after your period starts for minimal natural breast sensitivity.',
      'Avoid deodorants, powders, or chest creams if mammography is included.',
      'Dress in comfortable two-piece clothing; expect warm reassuring care from start to finish.',
    ],
    biradsPathway: [
      'Calm plain-English summary highlighting BI-RADS 1 (Normal) or 2 (Benign) reassurance.',
      'Personalized reminder interval (annual vs 6-month follow-up) tailored to your density.',
      'Permanent digital archival so next year’s baseline comparison is seamless.',
    ],
    image: BREAST_IMAGES.screeningConsult,
    imageAlt: 'Warm reassuring consultation between female doctor and patient about breast screening',
    serviceFaqs: [
      {
        q: 'At what age should Indian women begin routine Breast Screening?',
        a: 'Many clinicians recommend monthly self-awareness from age 20, periodic clinical/ultrasound baselines in the 30s (earlier if family history exists), and annual Mammography / 3D DBT starting at age 40.',
      },
      {
        q: 'I feel completely fine with zero lumps — why still screen?',
        a: 'Early breast changes cause zero pain or palpable lumps. Preventive screening detects microscopic shifts years earlier when treatment is far gentler and outcomes are highest.',
      },
    ],
  },
  {
    id: 'breast-cancer-screening',
    slug: 'breast-cancer-screening',
    code: 'BRS-09',
    name: 'Breast Cancer Screening',
    href: '/services/breast-imaging/breast-cancer-screening',
    pillarSlug: 'breast-cancer-screening',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/breast-cancer-screening`,
    pillarId: 'screening-diagnostics',
    modalityType: 'combined',
    tagline: 'Early-detection oncology screening for average & high-risk women',
    shortDesc:
      'Evidence-aligned early breast cancer detection protocols combining 3D DBT, dense-breast Sonomammography, hereditary risk guidance, and optional BRCA / NGS access.',
    clinicalOverview:
      'Breast cancer is the most common cancer among Indian women — yet early Stage 0/I detection transforms care completely. Our Breast Cancer Screening program follows ACR/NCCN risk-stratified pathways: pairing Digital/3D Mammography with Sonomammography for dense breasts, structured BI-RADS reporting, and seamless links to genetic counseling (BRCA1/2) for high-risk families.',
    radiationProfile: 'Risk-stratified AERB low-dose + Radiation-Free Ultrasound',
    radiationFree: false,
    idealAgeGroup: 'Age 40+ standard • Age 25–30+ high-risk/family history',
    examDuration: '20–35 Minutes',
    reportTurnaround: 'Same Day (3–6 Hours)',
    priceHint: '₹2,400 – ₹5,400',
    comfortBadge: 'High-Sensitivity Dual Pathway',
    whatItDetects: [
      'Stage 0 (DCIS) clustered microcalcifications before mass formation',
      'Tiny (<1 cm) invasive lesions concealed in dense glandular tissue',
      'Interval changes & subtle bilateral asymmetry vs prior years',
      'Axillary lymph node cortical thickening evaluated via high-res ultrasound',
      'Optional hereditary risk referrals (BRCA1/2 & PALB2 NGS panels)',
    ],
    whoShouldChoose: [
      'Women aged 40–74 completing structured annual cancer screening',
      'Women with mother, sister, or aunt history of breast/ovarian cancer',
      'Carriers of BRCA1/2 or women with prior chest radiation / atypical biopsy',
      'Patients wanting definitive dual-modality peace of mind in one visit',
    ],
    prepSteps: [
      'Skip deodorant, antiperspirants, talcum powder, and body lotion on exam morning.',
      'Share close family cancer history (age at diagnosis) to help risk-stratify accurately.',
      'Bring all prior mammograms, MRIs, ultrasounds, or biopsy reports.',
    ],
    biradsPathway: [
      'Dual-modality ACR BI-RADS 0–6 consensus report with explicit next-step timeline.',
      'Zero anxious waiting: suspicious findings trigger fast-track same-week FNAC/core biopsy options.',
      'Direct linkage to Henotic’s CAP/CLIA Oncology Liquid Biopsy & BRCA Genomics desk.',
    ],
    image: BREAST_IMAGES.breastCareBoard,
    imageAlt: 'Female radiologist and pathologist reviewing early breast cancer screening studies',
    serviceFaqs: [
      {
        q: 'Does a family history of breast cancer mean I should start screening before 40?',
        a: 'Yes — clinicians typically start screening 10 years earlier than the youngest affected first-degree relative’s diagnosis age (often combining radiation-free ultrasound/MRI and discussions on BRCA testing).',
      },
      {
        q: 'What happens if my Breast Cancer Screening finds something suspicious (BI-RADS 4)?',
        a: 'Finding something early is why screening works — our team calmly explains the finding, coordinates same-week ultrasound-guided FNAC or core needle biopsy with Dr. Amulya Patil, and supports every step.',
      },
    ],
  },
  {
    id: 'breast-diagnostics',
    slug: 'breast-diagnostics',
    code: 'BRS-10',
    name: 'Breast Diagnostics',
    href: '/services/breast-imaging/breast-diagnostics',
    pillarSlug: 'breast-diagnostics',
    canonicalUrl: `${BREAST_LIVE_SITE_ORIGIN}/services/breast-imaging/breast-diagnostics`,
    pillarId: 'screening-diagnostics',
    modalityType: 'combined',
    tagline: 'Triple-assessment diagnostic workup for lumps, pain & discharge',
    shortDesc:
      'Fast-track symptomatic breast diagnostics uniting targeted 3D DBT, high-res Sonomammography/Doppler, and on-site guided FNAC/core biopsy pathology.',
    clinicalOverview:
      'When you discover a new lump, persistent focal pain, skin dimpling, or nipple discharge, waiting weeks for fragmented appointments causes unnecessary fear. Our Breast Diagnostics triple-assessment hub unites targeted diagnostic imaging, Color Doppler evaluation, and direct collaboration with our MD Pathologist (Dr. Amulya Patil) under one roof for rapid, definitive answers.',
    radiationProfile: 'Targeted diagnostic DBT + Radiation-Free Ultrasound',
    radiationFree: false,
    idealAgeGroup: 'Symptomatic evaluation (all adult ages)',
    examDuration: '25–45 Minutes',
    reportTurnaround: 'Imaging: Same Day • Biopsy: 3–5 Days',
    priceHint: '₹2,500 – ₹5,800 (Imaging)',
    comfortBadge: 'Priority Same-Day Slot',
    whatItDetects: [
      'Exact cause of palpable lumps, skin dimpling, or focal tenderness',
      'Solid vs cystic mass differentiation with margin & elastography grading',
      'Bloody or spontaneous single-duct nipple discharge workup',
      'Enlarged axillary lymph nodes requiring cytological correlation',
      'Fast-track guided FNAC / core needle biopsy coordination when needed',
    ],
    whoShouldChoose: [
      'Anyone noticing a new or changing breast lump, thickening, or firm spot',
      'Nipple inversion, spontaneous discharge, eczema-like rash, or skin puckering',
      'Recalls from an external screening scan needing definitive diagnostic workup',
      'Patients requiring coordinated radiology + pathology before surgical review',
    ],
    prepSteps: [
      'Do NOT wait for your next period cycle if you feel a definite new lump — book promptly.',
      'Skip deodorant/powder/lotion if targeted Mammography/DBT views are planned.',
      'Bring your gynecologist/surgeon’s note and any prior breast scan films or reports.',
      'Inform our team if you take blood thinners (only needed if biopsy is discussed).',
    ],
    biradsPathway: [
      'Immediate female MD Radiologist bedside explanation removing anxious uncertainty.',
      'Official ACR BI-RADS diagnostic report mapped to exact clock-face & surgical landmarks.',
      'Seamless same-hub transfer to ultrasound-guided FNAC / histopathology by Dr. Amulya Patil.',
    ],
    image: BREAST_IMAGES.breastCareBoard,
    imageAlt: 'Multidisciplinary female radiologist and pathologist breast diagnostics review',
    serviceFaqs: [
      {
        q: 'Most breast lumps feel scary — are they usually cancerous?',
        a: 'No — roughly 8 out of 10 evaluated breast lumps turn out to be completely benign (fluid cysts, fibroadenomas, or hormonal changes). Prompt diagnostic imaging gives you peace of mind quickly.',
      },
      {
        q: 'Do you perform Ultrasound-Guided FNAC or Biopsy on-site if needed?',
        a: 'Yes — whenever indicated by imaging, our radiologist and MD Pathologist coordinate precise, minimally invasive ultrasound-guided FNAC or core biopsy right inside Henotic Diagnostics.',
      },
    ],
  },
];

// ── HERO AGE & CONCERN QUICK-GUIDES (4) ──────────────────────────────────────
export const HERO_AGE_GUIDES: BreastAgeGuide[] = [
  {
    id: 'under-40',
    label: 'Under 40 / Dense',
    title: 'Radiation-Free First-Line Sonomammography',
    summary:
      'Younger breasts tend to be dense — high-frequency ultrasound checks lumps, cysts, and pain cleanly with zero X-ray dose and zero compression.',
    recommendedSlugs: ['sonomammography', 'breast-imaging'],
    badge: 'Zero Radiation',
  },
  {
    id: 'age-40-plus',
    label: 'Age 40+ Annual',
    title: 'Annual Digital or 3D Mammography Screening',
    summary:
      'Detects microcalcifications and tiny silent changes 2–3 years earlier than self-exam alone — inside a private 100% female-led suite.',
    recommendedSlugs: ['3d-mammography', 'digital-mammography', 'breast-screening'],
    badge: 'Gold Standard',
  },
  {
    id: 'symptom',
    label: 'New Lump / Pain',
    title: 'Priority Same-Day Triple-Assessment Workup',
    summary:
      'Don’t wait in worry — 80% of lumps are benign. Targeted imaging + female MD bedside review delivers clear answers the very same day.',
    recommendedSlugs: ['breast-diagnostics', 'sonomammography', 'digital-breast-tomosynthesis'],
    badge: 'Priority Slot',
  },
  {
    id: 'high-risk',
    label: 'Family History',
    title: 'High-Sensitivity 3D DBT + Cancer Screening',
    summary:
      'Layered 1 mm 3D slices paired with dense-breast ultrasound and hereditary BRCA/oncology guidance for proactive protection.',
    recommendedSlugs: ['breast-cancer-screening', '3d-breast-imaging', 'digital-breast-tomosynthesis'],
    badge: 'High-Risk Care',
  },
];

// ── 2D DIGITAL VS 3D DBT VS SONOMAMMOGRAPHY MATRIX (7) ───────────────────────
export const MODALITY_COMPARISON_ROWS: BreastModalityComparisonRow[] = [
  {
    feature: 'Radiation Exposure',
    ffdm: 'Ultra-low X-ray (~0.4 mSv)',
    dbt: 'Ultra-low X-ray (synthesized arc)',
    sono: '100% Radiation-Free (sound waves)',
  },
  {
    feature: 'Dense Breast Clarity (ACR C/D)',
    ffdm: 'Moderate (overlapping tissue)',
    dbt: 'Excellent (1 mm layered slices)',
    sono: 'Excellent (sees through dense stroma)',
  },
  {
    feature: 'Microcalcification Detection',
    ffdm: 'Excellent',
    dbt: 'Best-in-class 3D localization',
    sono: 'Limited (missed without X-ray)',
  },
  {
    feature: 'Cyst vs Solid Lump Check',
    ffdm: 'Limited (cannot distinguish fluid)',
    dbt: 'Good margins; still needs US',
    sono: 'Gold Standard (+ Doppler flow)',
  },
  {
    feature: 'Ideal Age & Life Stage',
    ffdm: 'Age 40+ screening baseline',
    dbt: 'Age 40+ & dense/high-risk',
    sono: 'Under 40, pregnancy & lactation',
  },
  {
    feature: 'Comfort & Compression',
    ffdm: 'Brief curved-paddle pressure',
    dbt: 'Reduced single-sweep pressure',
    sono: 'Zero squeeze (warm gel only)',
  },
  {
    feature: 'Typical Suite Duration',
    ffdm: '10–15 minutes',
    ffdmHighlight: false,
    dbt: '15–20 minutes',
    sono: '15–25 minutes',
  },
];

// ── ACR BI-RADS 0–6 INTERACTIVE EXPLORER (7) ─────────────────────────────────
export const BIRADS_CATEGORIES: BreastBiradsCategory[] = [
  {
    code: 'BI-RADS 0',
    label: 'Incomplete',
    tone: 'slate',
    meaning: 'Additional imaging needed',
    detail:
      'Very common after a screening visit — simply means the radiologist wants a focused ultrasound view or prior films for comparison before issuing a final reassuring score.',
    nextStep: 'Same-day targeted Sonomammography or prior film review.',
  },
  {
    code: 'BI-RADS 1',
    label: 'Negative',
    tone: 'teal',
    meaning: 'Completely normal exam',
    detail:
      'Symmetric, healthy breast tissue with zero suspicious lumps, distortions, or calcifications detected.',
    nextStep: 'Continue routine annual screening.',
  },
  {
    code: 'BI-RADS 2',
    label: 'Benign',
    tone: 'teal',
    meaning: '100% harmless finding',
    detail:
      'Clearly benign structures seen — such as simple fluid cysts, stable fibroadenomas, intramammary lymph nodes, or harmless calcifications. Zero cancer concern.',
    nextStep: 'Continue routine annual screening.',
  },
  {
    code: 'BI-RADS 3',
    label: 'Probably Benign',
    tone: 'amber',
    meaning: '>98% likely harmless',
    detail:
      'A smooth, reassuring finding that almost certainly poses zero threat but warrants one short-term check simply to prove complete stability over time.',
    nextStep: 'Repeat focused follow-up scan in 6 months.',
  },
  {
    code: 'BI-RADS 4',
    label: 'Suspicious',
    tone: 'rose',
    meaning: 'Tissue sample advised',
    detail:
      'Features are atypical enough to recommend a quick, minimally invasive biopsy for definitive certainty — many BI-RADS 4 findings still return completely benign on pathology.',
    nextStep: 'Ultrasound-guided FNAC / core needle biopsy with MD Pathologist.',
  },
  {
    code: 'BI-RADS 5',
    label: 'Highly Suggestive',
    tone: 'rose',
    meaning: 'Prompt specialist action',
    detail:
      'Strong imaging characteristics warrant urgent tissue biopsy confirmation and direct breast-oncology consultation for timely care.',
    nextStep: 'Priority guided biopsy + multidisciplinary oncology review.',
  },
  {
    code: 'BI-RADS 6',
    label: 'Known Biopsy-Proven',
    tone: 'plum',
    meaning: 'Treatment monitoring',
    detail:
      'Used exclusively for patients with an already confirmed diagnosis undergoing baseline staging, chemotherapy response checks, or surgical planning.',
    nextStep: 'Coordinated oncology/surgical treatment pathway.',
  },
];

// ── ACR BREAST DENSITY GRADES A–D (4) ────────────────────────────────────────
export const BREAST_DENSITY_GRADES: BreastDensityGrade[] = [
  {
    grade: 'Type A',
    title: 'Almost Entirely Fatty',
    share: '~10% of women',
    fillPct: 18,
    note: 'Dark background on mammography; tiny lesions show clearly even on standard 2D FFDM.',
  },
  {
    grade: 'Type B',
    title: 'Scattered Fibroglandular',
    share: '~40% of women',
    fillPct: 40,
    note: 'Mostly easy to read; Digital or 3D Mammography provides crisp screening accuracy.',
  },
  {
    grade: 'Type C',
    title: 'Heterogeneously Dense',
    share: '~40% of women',
    fillPct: 68,
    note: 'Common in Indian women. 3D DBT + Sonomammography significantly boosts early sensitivity.',
  },
  {
    grade: 'Type D',
    title: 'Extremely Dense',
    share: '~10% of women',
    fillPct: 92,
    note: 'Dense white tissue can mask 2D masses — strongly pair 3D DBT with radiation-free Ultrasound.',
  },
];

// ── 4 CURATED WOMEN'S BREAST SCREENING PACKAGES ──────────────────────────────
export const BREAST_CARE_PACKAGES: BreastCarePackage[] = [
  {
    id: 'under-40-sono',
    code: 'BRS-PKG-01',
    badge: 'Radiation-Free',
    title: 'Under-40 Sonomammography & Wellness',
    modality: 'High-Res Ultrasound + Doppler',
    duration: '20 Mins',
    price: '₹1,699',
    offerPrice: 1699,
    mrp: '₹2,600',
    mrpPrice: 2600,
    savings: '₹901',
    savingsPercent: 35,
    discountBadge: '35% OFF',
    idealFor: 'Women aged 20–39, dense tissue, pregnancy or breastfeeding safety',
    includes: [
      'Bilateral High-Frequency Sonomammography',
      'Color Doppler Vascular Evaluation',
      'Axillary Lymph Node Check',
      'Female MD Radiologist Consultation',
      'ACR BI-RADS Structured PDF Report',
    ],
    imageUrl: BREAST_IMAGES.sonomammographyRoom,
    imageAlt: 'Private radiation-free sonomammography ultrasound suite',
    bookingName: 'Under-40 Sonomammography & Wellness',
    mode: 'screening',
  },
  {
    id: 'annual-digital-40',
    code: 'BRS-PKG-02',
    badge: 'Essential 40+',
    title: 'Annual Digital Mammography Screening',
    modality: 'Full-Field Digital (FFDM)',
    duration: '15 Mins',
    price: '₹2,499',
    offerPrice: 2499,
    mrp: '₹4,000',
    mrpPrice: 4000,
    savings: '₹1,501',
    savingsPercent: 38,
    discountBadge: '38% OFF',
    idealFor: 'Routine yearly baseline screening for women aged 40+ (average risk)',
    includes: [
      'Bilateral 2-View Digital Mammography',
      'Soft Curved-Paddle Low-Dose Positioning',
      'Female Technologist Guaranteed',
      'Breast Density Grade (A–D) Report',
      'Same-Day WhatsApp PDF + Film Pack',
    ],
    imageUrl: BREAST_IMAGES.heroMammography,
    imageAlt: 'Ergonomic low-dose Digital Mammography screening suite',
    bookingName: 'Annual Digital Mammography Screening',
    mode: 'screening',
  },
  {
    id: 'dual-dense-3d',
    code: 'BRS-PKG-03',
    badge: 'Gold Standard',
    title: '3D DBT + Sonomammography Dual Dense-Breast',
    modality: '3D Tomosynthesis + Ultrasound',
    duration: '35 Mins',
    price: '₹4,999',
    offerPrice: 4999,
    mrp: '₹7,500',
    mrpPrice: 7500,
    savings: '₹2,501',
    savingsPercent: 33,
    discountBadge: '33% OFF',
    idealFor: 'Highest early-detection accuracy for dense Indian breasts & family history',
    includes: [
      'Bilateral 3D Breast Tomosynthesis (DBT)',
      'Synthesized 2D Low-Dose Overview',
      'Full Bilateral Sonomammography + Doppler',
      'Senior Female MD Radiologist Review',
      'Unified ACR BI-RADS Report + PACS Link',
    ],
    imageUrl: BREAST_IMAGES.femaleRadiologist,
    imageAlt: 'Female radiologist reviewing 3D DBT tomosynthesis and ultrasound studies',
    bookingName: '3D DBT + Sonomammography Dual Dense-Breast',
    mode: 'screening',
  },
  {
    id: 'triple-assessment',
    code: 'BRS-PKG-04',
    badge: 'Priority Workup',
    title: 'Diagnostic Triple-Assessment Breast Workup',
    modality: 'Targeted DBT + US + Path Consult',
    duration: '45 Mins',
    price: '₹5,499',
    offerPrice: 5499,
    mrp: '₹8,500',
    mrpPrice: 8500,
    savings: '₹3,001',
    savingsPercent: 35,
    discountBadge: '35% OFF',
    idealFor: 'New lump, focal pain, nipple discharge, or external screening recall',
    includes: [
      'Targeted 3D DBT Problem-Solving Views',
      'High-Res Diagnostic Ultrasound + Elastography',
      'Same-Day Bedside MD Explanation',
      'Direct MD Pathology Readiness (if FNAC needed)',
      'Fast-Track Biopsy / Surgical Planning Pack',
    ],
    imageUrl: BREAST_IMAGES.breastCareBoard,
    imageAlt: 'Multidisciplinary female radiology and pathology triple-assessment board',
    bookingName: 'Diagnostic Triple-Assessment Breast Workup',
    mode: 'diagnostic',
  },
];

// ── 6 COMFORT-FIRST VISIT STANDARDS ──────────────────────────────────────────
export const COMFORT_FIRST_STEPS: BreastComfortStep[] = [
  {
    code: 'CARE 01',
    title: '100% Female-Led Private Suite',
    desc: 'From soft gown changing to mammography positioning and MD ultrasound review, you are cared for exclusively by compassionate female professionals.',
  },
  {
    code: 'CARE 02',
    title: 'Time Screening Days 7–10',
    desc: 'For routine screenings, booking roughly a week after your period starts keeps natural hormone tenderness at its absolute lowest.',
  },
  {
    code: 'CARE 03',
    title: 'Skip Deodorant & Talcum Powder',
    desc: 'Metallic traces in deodorants, lotions, or powders can look like tiny calcifications on X-rays — apply freely right after your scan instead.',
  },
  {
    code: 'CARE 04',
    title: 'Wear a Soft Two-Piece Outfit',
    desc: 'A comfortable top and trousers/kurta means keeping your lower outfit on and slipping smoothly into a warm, crisp cotton sanctuary gown.',
  },
  {
    code: 'CARE 05',
    title: 'Curved Ergonomic Paddle Comfort',
    desc: 'Our contoured low-pressure paddles adapt gently to your chest wall and release automatically within seconds of each exposure.',
  },
  {
    code: 'CARE 06',
    title: 'Bring Prior Films for Comparison',
    desc: 'Past mammograms or ultrasounds let Dr. Prathibha Patil verify stability accurately — cutting unnecessary anxiety and repeat recalls.',
  },
];

// ── 6-STAGE SANCTUARY WALKTHROUGH ────────────────────────────────────────────
export const BREAST_SANCTUARY_STAGES: BreastSanctuaryStage[] = [
  {
    step: '01',
    tag: '3D DBT Suite',
    title: 'Sunlit Ergonomic 3D Digital Mammography Room',
    subtitle:
      'Ultra-low AERB-regulated radiation paired with contoured soft-touch paddles inside a calm, private suite.',
    image: BREAST_IMAGES.heroMammography,
  },
  {
    step: '02',
    tag: 'Private Lounge',
    title: 'Serene Women’s Waiting Sanctuary',
    subtitle:
      'Dedicated calm waiting space insulated from busy general clinic queues for dignity, privacy, and peace of mind.',
    image: BREAST_IMAGES.sanctuaryLounge,
  },
  {
    step: '03',
    tag: 'Zero Radiation',
    title: 'Private Sonomammography Ultrasound Suite',
    subtitle:
      'Warm gel, zero squeeze, high-frequency Doppler imaging safe for women under 40, pregnancy, and lactation.',
    image: BREAST_IMAGES.sonomammographyRoom,
  },
  {
    step: '04',
    tag: 'MD Review',
    title: 'Dedicated High-Resolution BI-RADS Reporting Suite',
    subtitle:
      'Diagnostic-grade monitors where 1 mm DBT cross-sections are reviewed carefully for microcalcifications & density.',
    image: BREAST_IMAGES.femaleRadiologist,
  },
  {
    step: '05',
    tag: 'Counseling',
    title: 'Compassionate Private Doctor Consultation',
    subtitle:
      'Unrushed plain-language explanation of your BI-RADS score, density grade, and personalized annual care plan.',
    image: BREAST_IMAGES.screeningConsult,
  },
  {
    step: '06',
    tag: 'Triple Care',
    title: 'Radiology + Pathology Multidisciplinary Board',
    subtitle:
      'Direct collaboration between Dr. Prathibha Patil (MD Radiology) and Dr. Amulya Patil (MD Pathology) under one roof.',
    image: BREAST_IMAGES.breastCareBoard,
  },
];

// ── SENIOR FEMALE MEDICAL LEADERSHIP (2) ─────────────────────────────────────
export const BREAST_DOCTORS: BreastDoctor[] = [
  {
    id: 'dr-prathibha-patil',
    name: 'Dr. Prathibha Patil',
    role: 'Senior Consulting Radiologist & Women’s Breast Imaging Lead',
    degrees: 'MBBS, MD, DNB – Radiodiagnosis & Clinical Governance',
    registration: '61719 Maharashtra Medical Council, 1989',
    experience: '30+ Years Clinical Experience',
    locationBadge: 'Female Lead • Kharghar',
    quote:
      'Every woman deserves a calm, respectful space to take charge of her health. Combining gentle 3D tomosynthesis with unhurried listening turns fear into early, life-saving clarity.',
    bio: 'With over three decades of leadership spanning MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil personally oversees ACR BI-RADS reporting, AERB low-dose mammography governance, dense-breast dual screening, and female-led private imaging standards.',
    image: 'https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp',
    focus: [
      '3D DBT & Digital Mammography',
      'Sonomammography & Doppler',
      'ACR BI-RADS Governance',
      'High-Risk Screening',
    ],
  },
  {
    id: 'dr-amulya-patil',
    name: 'Dr. Amulya Patil',
    role: 'Consultant Pathologist & Triple-Assessment Oncology Lead',
    degrees: 'MBBS, MD, DNB – Pathology',
    registration: '2010/01/0129 Maharashtra Medical Council, 2010',
    experience: '15+ Years Clinical Experience',
    locationBadge: 'Female Lead • Kharghar',
    quote:
      'When an imaging finding needs tissue confirmation, seamless radiology–pathology teamwork delivers fast, accurate, compassionate answers without forcing women to chase multiple clinics.',
    bio: 'With academic associations at MGM and Dr. D. Y. Patil institutions, Dr. Amulya Patil leads breast cytology (guided FNAC), core needle biopsy histopathology, ER/PR/HER2 biomarker coordination, and ISO 15189 quality governance.',
    image: 'https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp',
    focus: [
      'Guided Breast FNAC Cytology',
      'Core Biopsy Histopathology',
      'ISO 15189 Oncology QA',
      'Triple-Assessment Care',
    ],
  },
];

// ── VERIFIED PATIENT TESTIMONIALS (6) ────────────────────────────────────────
export const BREAST_TESTIMONIALS: BreastTestimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    service: '3D DBT + Sonomammography Dual Screening',
    quote:
      'I postponed my first mammogram for two years out of fear. The female staff here made me feel so safe and respected — private sunlit lounge, gentle curved paddle, and a reassuring BI-RADS 1 report the same evening.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sneha Patil',
    service: 'Sonomammography (Radiation-Free)',
    quote:
      'Noticed a painful tender spot while breastfeeding and was terrified. Zero radiation, warm gel, gentle female doctor who immediately reassured me it was a simple benign galactocele within 20 minutes.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp',
    rating: 5,
  },
  {
    id: 3,
    name: 'Neha Kulkarni',
    service: 'Annual Digital Mammography (Age 40+)',
    quote:
      'Spotless private women’s wing, zero awkward waiting room, and crystal-clear explanation of my breast density grade. Easily the most dignified breast imaging experience in Navi Mumbai.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp',
    rating: 5,
  },
  {
    id: 4,
    name: 'Rahul Mehta',
    service: 'Mother’s Preventive Breast Screening',
    quote:
      'Brought my 62-year-old mother for her annual checkup. Dr. Prathibha Patil’s team treated her with extraordinary patience and warmth — her gynecologist praised the thorough BI-RADS comparison report.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp',
    rating: 5,
  },
  {
    id: 5,
    name: 'Amit Deshmukh',
    service: 'Wife’s Diagnostic Breast Workup',
    quote:
      'Getting both targeted 3D mammography and high-resolution ultrasound done back-to-back in one morning removed days of anxiety. Clear communication, fair pricing, and instant digital films.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp',
    rating: 5,
  },
  {
    id: 6,
    name: 'Suresh Iyer',
    service: 'Family High-Risk Breast Screening',
    quote:
      'With a family history of breast cancer, choosing a center with 3D tomosynthesis and an experienced MD radiologist mattered hugely. Transparent AERB-safe workflow and truly compassionate care.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp',
    rating: 5,
  },
];

// ── 12 COMPREHENSIVE BREAST IMAGING FAQS ─────────────────────────────────────
export const BREAST_FAQS: BreastFaqItem[] = [
  {
    question: 'Is a female technician and female MD radiologist guaranteed?',
    answer:
      'Yes — 100% of our breast imaging wing (reception guidance, private gown changing, mammography positioning, Sonomammography ultrasound, and BI-RADS reporting) is staffed by female professionals led by Dr. Prathibha Patil (MD, DNB Radiology).',
  },
  {
    question: 'Does Mammography or 3D DBT hurt?',
    answer:
      'Modern curved ergonomic paddles apply brief firm pressure for only a few seconds per view so tissue spreads smoothly at lower radiation. Most women experience mild temporary pressure rather than pain. Booking 7–10 days after your period starts makes it even more comfortable.',
  },
  {
    question: 'How safe is the radiation from Digital or 3D Mammography?',
    answer:
      'Radiation exposure is extremely low (~0.4 mSv per bilateral exam) — roughly comparable to a few weeks of natural background radiation and far lower than standard CT scans. All equipment operates under strict AERB radiation governance and ALARA principles.',
  },
  {
    question: 'What is the difference between 2D Digital Mammography and 3D DBT?',
    answer:
      '2D captures one flat picture per angle where dense overlapping tissue can hide small spots. 3D Digital Breast Tomosynthesis (DBT) slices the breast into crisp 1 mm digital layers, uncovering up to 40% more subtle early lesions while cutting false-alarm callbacks.',
  },
  {
    question: 'Why should women with dense breasts pair 3D DBT with Sonomammography?',
    answer:
      'Roughly half of Indian women have dense breasts (ACR Type C/D), where glandular tissue looks white on X-rays just like lumps. Ultrasound sees effortlessly through dense tissue to distinguish harmless fluid cysts from solid masses with zero radiation.',
  },
  {
    question: 'Why can’t I wear deodorant, talcum powder, or lotion before a Mammogram?',
    answer:
      'Many deodorants, powders, and creams contain microscopic aluminum or zinc particles that show up as tiny white dots on X-rays — mimicking early microcalcifications. Simply skip them on exam morning and reapply right after your scan.',
  },
  {
    question: 'When is the best time in my menstrual cycle to book Breast Screening?',
    answer:
      'For routine preventive screening, Days 7–10 after the first day of your period are ideal because breasts feel least swollen or tender. However, if you notice a new definite lump, nipple discharge, or dimpling, book promptly without waiting for your cycle.',
  },
  {
    question: 'Which scan is safe if I am under 40, pregnant, or breastfeeding?',
    answer:
      'Sonomammography (high-frequency breast ultrasound) is completely radiation-free with zero compression — making it the gold-standard first-line scan for women under 40, expectant mothers, and nursing mothers.',
  },
  {
    question: 'Can women with breast implants safely get Mammography?',
    answer:
      'Yes — let our female technologist know when booking. Tailored implant-displacement (Eklund) views combined with high-resolution ultrasound gently evaluate both natural breast tissue and implant integrity safely.',
  },
  {
    question: 'What does my ACR BI-RADS score mean?',
    answer:
      'BI-RADS is the global 0–6 reporting language used by radiologists and surgeons: 1 = Normal, 2 = Harmless Benign, 3 = Probably Benign (>98% safe, 6-mo recheck), 4–5 = Biopsy advised for certainty, 0 = Extra view/ultrasound needed, 6 = Known diagnosis monitoring.',
  },
  {
    question: 'How fast will I get my Breast Imaging reports?',
    answer:
      'Sonomammography reports are shared within 30–60 minutes. Digital and 3D DBT Mammography reports arrive same day within 2–6 hours as encrypted WhatsApp/email PDFs plus high-resolution film packs and PACS digital links.',
  },
  {
    question: 'What if a lump needs a guided FNAC or biopsy?',
    answer:
      'Whenever recommended, our team coordinates minimally invasive ultrasound-guided FNAC or core needle biopsy seamlessly inside Henotic Diagnostics alongside Dr. Amulya Patil (MD, DNB Pathology) — no running across fragmented centers.',
  },
];

// ── CROSS-ECOSYSTEM HUB LINKS (5 — canonical 4-level silo hubs) ──────────────
export const CROSS_ECOSYSTEM_HUBS: BreastCrossEcosystemHub[] = [
  {
    label: 'Pathology & Lab Tests (11 Pillars)',
    href: '/services/pathology-lab-tests',
    desc: 'Tumor markers (CA 15-3, CEA), CBC, Thyroid & 24/7 home collection',
  },
  {
    label: 'Diagnostic Services Hub (5 Pillars)',
    href: '/services/diagnostic-services',
    desc: 'Unified radiology, pathology, CT/MRI & preventive center',
  },
  {
    label: 'Ultrasound & Sonography (9 Pillars)',
    href: '/services/ultrasound-sonography',
    desc: 'Breast, Axilla, Thyroid, Whole Abdomen & Guided FNAC',
  },
  {
    label: 'Pregnancy & Fetal Medicine (10 Pillars)',
    href: '/services/pregnancy-fetal-medicine',
    desc: 'NT Scan, Anomaly Level 2, Fetal Echo & Growth Scans',
  },
  {
    label: 'Doppler Studies (9 Pillars)',
    href: '/services/doppler-studies',
    desc: 'Carotid, Renal, DVT, Arterial/Venous & Obstetric Doppler',
  },
];

// ── CLINICAL REFERENCE STANDARDS (4) ─────────────────────────────────────────
export const BREAST_CLINICAL_REFERENCES: BreastReference[] = [
  {
    org: 'ACR BI-RADS (5th Ed.)',
    title: 'Breast Imaging Reporting & Data System',
    note: 'Global standard for consistent 0–6 risk categorization and ACR A–D breast density grading.',
  },
  {
    org: 'AERB Radiation Safety',
    title: 'Atomic Energy Regulatory Board Mammography Compliance',
    note: 'Strict low-dose equipment calibration, ALARA governance & shielded women’s suite design.',
  },
  {
    org: 'ICMR & NCCN Consensus',
    title: 'Risk-Stratified Early Breast Cancer Screening Pathways',
    note: 'Evidence-backed annual DBT, dense-breast ultrasound & high-risk hereditary surveillance.',
  },
  {
    org: 'Triple-Assessment Protocol',
    title: 'Clinical Exam + Dual Imaging + Cytology/Biopsy',
    note: 'Integrated radiology–pathology workflow minimizing diagnostic delay & patient anxiety.',
  },
];

export const BREAST_SERVICE_AREAS = [
  'Kharghar',
  'CBD Belapur',
  'Seawoods',
  'Nerul',
  'Vashi',
  'Kamothe',
  'Kalamboli',
  'Panvel',
  'Ulwe',
  'Ghansoli',
  'Airoli',
  'South Mumbai',
  'Western Suburbs',
  'Central Suburbs',
  'Eastern Suburbs',
  'Thane',
  'Pune & PCMC',
  'Raigad',
];
