import type {
  InterventionalAwardItem,
  InterventionalCardiologyCategoryKey,
  InterventionalCertificateItem,
  InterventionalClinicalLeader,
  InterventionalComparisonRow,
  InterventionalCrossEcosystemHub,
  InterventionalFacilityItem,
  InterventionalFaq,
  InterventionalLabSpec,
  InterventionalPrepProfile,
  InterventionalPrerequisite,
  InterventionalProcessStep,
  InterventionalReferenceItem,
  InterventionalReportDeliverable,
  InterventionalResultGuideItem,
  InterventionalSafetyItem,
  InterventionalSerpImage,
  InterventionalSuiteCard,
  InterventionalTestimonialItem,
} from './types';

export const INTERVENTIONAL_EXACT_SPECTRUM_CSS =
  'linear-gradient(90deg, #6c6cf6 0%, #9f68c8 35%, #e7569b 70%, #f59e0b 100%)';

export const INTERVENTIONAL_PHONE_DISPLAY = '08879327184';
export const INTERVENTIONAL_PHONE_HREF = 'tel:08879327184';
export const INTERVENTIONAL_WHATSAPP_NUMBER = '918879327184';
export const INTERVENTIONAL_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const INTERVENTIONAL_GBP_PROFILE_URL = 'https://share.google/cfhShzzofe7LmgiPN';

const CDN_ROOT = 'https://cdn.henoticdiagnostics.com';

/**
 * 100% verified HTTP 200 CDN assets (zero storage.googleapis.com URLs).
 * Full-bleed `with-bg` photos are used strictly for Google Organic 3-image SERP
 * galleries, OG images, and XML image sitemaps.
 */
export const INTERVENTIONAL_IMAGES = {
  // Hero & 4 Suite Pop-Outs (no-bg transparent cutouts — UI only, NEVER SERP gallery)
  hero: `${CDN_ROOT}/Cardiac%20Catheterization/hero/cardiac-catheterization-procedure-angiography-hero-henotic-diagnostics-mobile-no-bg.webp`,
  suiteAngiography: `${CDN_ROOT}/Cardiac%20Catheterization/content/diagnostic-coronary-angiography-henotic-diagnostics-mobile-no-bg.webp`,
  suitePci: `${CDN_ROOT}/Cardiac%20Catheterization/content/ivus-oct-pci-coronary-stenting-henotic-diagnostics-mobile-no-bg.webp`,
  suiteRightHeart: `${CDN_ROOT}/Cardiac%20Catheterization/content/right-heart-hemodynamic-catheterization-henotic-diagnostics-mobile-no-bg.webp`,
  suiteStructural: `${CDN_ROOT}/Cardiac%20Catheterization/content/structural-heart-emergency-cardiac-catheterization-henotic-diagnostics-mobile-no-bg.webp`,

  // 8 Full-bleed `with-bg` Cardiac Cath Lab facility photos (SERP 3-image gallery + slider)
  facilitySterileRoom: `${CDN_ROOT}/Cardiac%20Catheterization/content/sterile-cardiac-catheterization-room-henotic-diagnostics-mobile-with-bg.webp`,
  facilityAdvancedLab: `${CDN_ROOT}/Cardiac%20Catheterization/content/advanced-cardiac-catheterization-lab-henotic-diagnostics-mobile-with-bg.webp`,
  facilityAngioSystem: `${CDN_ROOT}/Cardiac%20Catheterization/content/advanced-cardiac-angiography-imaging-system-henotic-diagnostics-mobile-with-bg.webp`,
  facilityCardiologyTeam: `${CDN_ROOT}/Cardiac%20Catheterization/content/interventional-cardiology-team-henotic-diagnostics-mobile-with-bg.webp`,
  facilityHemodynamic: `${CDN_ROOT}/Cardiac%20Catheterization/content/cardiac-hemodynamic-monitoring-system-henotic-diagnostics-mobile-with-bg.webp`,
  facilityTrBand: `${CDN_ROOT}/Cardiac%20Catheterization/content/radial-artery-compression-recovery-care-henotic-diagnostics-mobile-with-bg.webp`,
  facilityRadialLounge: `${CDN_ROOT}/Cardiac%20Catheterization/content/cardiac-radial-recovery-comfort-area-henotic-diagnostics-mobile-with-bg.webp`,
  facilityPostObs: `${CDN_ROOT}/Cardiac%20Catheterization/content/post-cardiac-catheterization-patient-observation-henotic-diagnostics-mobile-with-bg.webp`,

  // Trust Signals, Doctors, Accreditations, Certificates, Awards & Testimonials
  mainEntrance: `${CDN_ROOT}/Trust%20Signal/henotic-diagnostics-main-entrance_hero.webp`,
  receptionLounge: `${CDN_ROOT}/Trust%20Signal/henotic-diagnostics-reception-waiting-area_hero.webp`,
  drSiddharth: `${CDN_ROOT}/Doctors/Dr-siddharth-sonkamble-seo-optimized%20(1).webp`,
  drPrathibha: `${CDN_ROOT}/Leadership/dr-pratibha-patil-radiologist.webp`,
  googleWordmark: `${CDN_ROOT}/Google%20Trust%20Symbols/Google-name.webp`,
  googleGBadge: `${CDN_ROOT}/Google%20Trust%20Symbols/google-g-logo.webp`,
  nablLogo: `${CDN_ROOT}/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp`,
  nablCert: `${CDN_ROOT}/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp`,
  aerbLogo: `${CDN_ROOT}/Accreditation%20Logos/Atomic_Energy_Regulatory_Board_Henotic-Diagnostics-LOGO.svg%20(1).webp`,
  aerbCert: `${CDN_ROOT}/Certificates/henotic-diagnostics-aerb-certified.webp`,
  isoLogo: `${CDN_ROOT}/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp`,
  isoCert: `${CDN_ROOT}/Certificates/Certificates_henotic-diagnostics-iso-certified.webp`,
  awardIndiaExcellence: `${CDN_ROOT}/Awards/India%20Excellence-henotic-diagnostics-certified.webp`,
  awardAsiaToday: `${CDN_ROOT}/Awards/asiatoday-henotic-diagnostics-certified.webp`,
  awardCorona: `${CDN_ROOT}/Awards/corona-purshkar-henotic-diagnostics-certified.webp`,
  awardSbi: `${CDN_ROOT}/Awards/sbi-award-henotic-diagnostics-certified.webp`,
  awardSixSigma: `${CDN_ROOT}/Awards/six-sigma-henotic-diagnostics-certified.webp`,
  testimonialPriya: `${CDN_ROOT}/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp`,
  testimonialRahul: `${CDN_ROOT}/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp`,
  testimonialSneha: `${CDN_ROOT}/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp`,
  testimonialAmit: `${CDN_ROOT}/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp`,
  testimonialNeha: `${CDN_ROOT}/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp`,
  testimonialSuresh: `${CDN_ROOT}/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp`,
} as const;

export function toAbsoluteInterventionalImageUrl(url: string): string {
  if (!url) return INTERVENTIONAL_IMAGES.facilityAdvancedLab;
  if (url.startsWith('https://cdn.henoticdiagnostics.com/')) return url;
  if (url.startsWith('/')) return `https://www.henoticdiagnostics.com${url}`;
  return url;
}

/**
 * Default full-bleed 3-image Google Organic SERP thumbnail trio (`with-bg` photos only).
 */
export const INTERVENTIONAL_DEFAULT_SERP_TRIO: [
  InterventionalSerpImage,
  InterventionalSerpImage,
  InterventionalSerpImage,
] = [
  {
    url: INTERVENTIONAL_IMAGES.facilityAdvancedLab,
    alt: 'Digital flat-panel interventional cardiology cath lab suite at Henotic Diagnostics',
    title: 'Digital Flat-Panel Interventional Cardiology Cath Lab — Henotic Diagnostics',
    caption: 'HEPA-sterile digital flat-panel cath lab integrated with FFR, iFR, IVUS & OCT consoles',
    width: 1200,
    height: 750,
  },
  {
    url: INTERVENTIONAL_IMAGES.facilityAngioSystem,
    alt: 'High-definition coronary angiography and complex PCI fluoroscopy system',
    title: 'Coronary Angiography & PCI Fluoroscopy Imaging System',
    caption: 'Sub-millimeter coronary lumen mapping with low-dose ALARA C-arm acquisition',
    width: 1200,
    height: 750,
  },
  {
    url: INTERVENTIONAL_IMAGES.facilityCardiologyTeam,
    alt: 'DM Interventional Cardiology team performing cardiac catheterization procedure',
    title: '24/7 DM Interventional Cardiology & Cath Team — Kharghar & Network',
    caption: 'Senior FSCAI interventional cardiologists, cardiac anaesthetists & cath technologists',
    width: 1200,
    height: 750,
  },
];

export const INTERVENTIONAL_SERVICE_AREAS = [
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

export const INTERVENTIONAL_APPOINTMENT_TIME_OPTIONS = [
  { value: 'Early Morning Cath Slot (07:30 AM – 09:30 AM)', short: 'Early Slot' },
  { value: 'Morning Cath Slot (09:30 AM – 12:00 PM)', short: 'Morning' },
  { value: 'Midday Cath Slot (12:00 PM – 03:00 PM)', short: 'Midday' },
  { value: 'Afternoon Cath Slot (03:00 PM – 05:30 PM)', short: 'Afternoon' },
  { value: '24/7 Urgent / Cardiologist Guided', short: 'Urgent / STAT' },
] as const;

export const INTERVENTIONAL_POPULAR_QUOTE_CHIPS = [
  { label: 'Coronary Angioplasty', name: 'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)' },
  { label: 'Transradial CAG', name: 'Transradial Coronary Angiography (Wrist Access — Day Care)' },
  { label: 'FFR Pressure Wire', name: 'Coronary FFR (Fractional Flow Reserve Pressure-Wire Study)' },
  { label: 'IVUS Evaluation', name: 'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation' },
  { label: 'CTO PCI', name: 'Chronic Total Occlusion (CTO) PCI — Antegrade / Retrograde' },
  { label: 'TAVR Workup', name: 'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement' },
] as const;

export const INTERVENTIONAL_BOOKING_NOTE_CHIPS = [
  'Diabetes / Metformin',
  'Blood Thinners / Aspirin',
  'Creatinine Report Ready',
  'Prior ECG / Echo / TMT',
  'Contrast Allergy History',
] as const;

export const INTERVENTIONAL_DIRECTORY_CATEGORIES: Array<'All' | InterventionalCardiologyCategoryKey> = [
  'All',
  'Coronary Angioplasty & Complex PCI',
  'Coronary Angiography, FFR & IVUS/OCT',
  'Structural Heart & Device Closures',
  'Valvuloplasty & Mechanical Support',
];

export const INTERVENTIONAL_ACCESS_FILTER_OPTIONS: Array<{
  value: 'All' | 'Transradial (Wrist)' | 'Transfemoral (Groin)' | 'Physiology / IVUS-OCT' | 'PCI & Complex Atherectomy' | 'Structural & Valve' | 'Mechanical Support / STAT';
  label: string;
}> = [
  { value: 'All', label: 'All Pathways' },
  { value: 'PCI & Complex Atherectomy', label: 'PCI & Atherectomy' },
  { value: 'Physiology / IVUS-OCT', label: 'FFR / iFR / IVUS / OCT' },
  { value: 'Transradial (Wrist)', label: 'Transradial' },
  { value: 'Transfemoral (Groin)', label: 'Transfemoral' },
  { value: 'Structural & Valve', label: 'Structural & Valve' },
  { value: 'Mechanical Support / STAT', label: 'IABP / Impella' },
];

export const INTERVENTIONAL_QUICK_NAV_LINKS = [
  { href: '#ic-suites', label: '4 Suites' },
  { href: '#ic-procedure-list', label: '28 Rates' },
  { href: '#ic-comparison', label: 'Compare' },
  { href: '#preparation', label: 'Prep & Safety' },
  { href: '#journey', label: '8-Step Process' },
  { href: '#cost', label: 'Quote' },
  { href: '#facility', label: 'Cath Lab' },
  { href: '#medical-governance', label: 'Doctors' },
  { href: '#faq', label: 'FAQs' },
] as const;

export const INTERVENTIONAL_SUITES: InterventionalSuiteCard[] = [
  {
    id: 'coronary-pci',
    badgeNumber: '1',
    topPillLabel: 'FLAGSHIP PCI',
    discountBadge: '19% OFF',
    tags: ['TRANSRADIAL', 'NPPA DES', 'CTO / IVL'],
    countNumber: '8',
    countUnit: 'Procedures',
    filterKey: 'Coronary Angioplasty & Complex PCI',
    title: 'Coronary Angioplasty & Complex PCI',
    subtitle:
      'Wrist-first angioplasty, NPPA-aligned Drug-Eluting Stenting, bifurcation DK-Crush, CTO recanalization, Rotational Atherectomy, and Shockwave IVL.',
    primaryProcedureName: 'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)',
    primaryProcedureSlug: 'coronary-angioplasty',
    imageUrl: INTERVENTIONAL_IMAGES.suitePci,
    imageAlt: 'Digital flat-panel cardiac cath lab for coronary angioplasty and complex PCI stenting',
    cathWindow: '45–120 min lab · 24–48 hr CCU',
    prepShort: '6–8 hr fast · Dual antiplatelets',
    prepSummary:
      'Continue prescribed Aspirin/Clopidogrel/Ticagrelor unless directed otherwise. Bring Serum Creatinine/eGFR, CBC, PT/INR, and prior angiogram CDs.',
    protocolNote:
      'Performed by senior DM Cardiology FSCAI operators with transparent NPPA-aligned DES pricing and IVUS/OCT-verified stent apposition.',
    mrp: '2,40,000',
    offerPrice: '1,95,000',
    savings: '45,000',
    suiteRange: '₹1,90,000–₹2,85,000',
    popular: true,
    colHeaders: ['PCI / Atherectomy Protocol', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#ebe4ff] via-[#f3eeff] to-[#faf8ff]',
      accentBorder: 'border-purple-300/80',
      lineColor: '#7c3aed',
      ctaGradient: 'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
    },
    parameters: [
      { param: 'Drug-Eluting Stent (DES)', detail: 'Thin-strut NPPA-aligned', price: 190000 },
      { param: 'Coronary Angioplasty (PTCA)', detail: 'Transradial · 24 hr CCU', price: 195000 },
      { param: 'Bifurcation PCI (DK-Crush)', detail: 'Two-stent / Left Main', price: 250000 },
      { param: 'Rotational Atherectomy', detail: 'Calcified plaque burr', price: 260000 },
      { param: 'CTO PCI / Shockwave IVL', detail: '100% occlusion / sonic wave', price: 285000 },
    ],
  },
  {
    id: 'angiography-physiology',
    badgeNumber: '2',
    topPillLabel: 'PRECISION',
    discountBadge: '23% OFF',
    tags: ['WRIST ACCESS', 'FFR / iFR', 'IVUS / OCT'],
    countNumber: '7',
    countUnit: 'Protocols',
    filterKey: 'Coronary Angiography, FFR & IVUS/OCT',
    title: 'Angiography, FFR/iFR & IVUS/OCT',
    subtitle:
      'Day-care transradial coronary angiography, renal-safe low-contrast CAG, evidence-based FFR/iFR pressure wires, IVUS sizing, and 10-micron OCT imaging.',
    primaryProcedureName: 'Transradial Coronary Angiography (Wrist Access — Day Care)',
    primaryProcedureSlug: 'coronary-angiography',
    imageUrl: INTERVENTIONAL_IMAGES.suiteAngiography,
    imageAlt: 'Transradial diagnostic coronary angiography and FFR/IVUS/OCT physiology suite',
    cathWindow: '20–55 min lab · 4–6 hr discharge',
    prepShort: '6–8 hr fast · Creatinine',
    prepSummary:
      'Fast 6–8 hrs from solids (clear water sips OK for morning tablets). Carry recent Serum Creatinine/eGFR, ECG/Echo/TMT, and disclose Metformin.',
    protocolNote:
      'FFR (≤0.80) and iFR (≤0.89) confirm true ischemia before placing any stent. Includes cine DICOM DVD and signed DM cardiologist plan.',
    mrp: '52,000',
    offerPrice: '40,000',
    savings: '12,000',
    suiteRange: '₹40,000–₹1,85,000',
    popular: false,
    colHeaders: ['Angiography / Physiology', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#d8f3ea] via-[#e8f8f3] to-[#f7fcfa]',
      accentBorder: 'border-emerald-300/80',
      lineColor: '#0d9488',
      ctaGradient: 'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
    },
    parameters: [
      { param: 'Transradial Angiography', detail: 'Wrist access · 4–6 hr home', price: 40000 },
      { param: 'Renal-Safe Low-Contrast CAG', detail: 'Iso-osmolar CKD protocol', price: 48000 },
      { param: 'FFR Pressure-Wire Study', detail: 'Ischemia cutoff ≤0.80', price: 150000 },
      { param: 'iFR / RFR Adenosine-Free', detail: 'Resting ratio ≤0.89', price: 155000 },
      { param: 'IVUS / OCT Plaque Imaging', detail: '10-micron lumen & apposition', price: 185000 },
    ],
  },
  {
    id: 'structural-heart',
    badgeNumber: '3',
    topPillLabel: 'STRUCTURAL',
    discountBadge: '22% OFF',
    tags: ['TAVR / TMVR', 'LAAC', 'ASD / PFO / VSD'],
    countNumber: '7',
    countUnit: 'Procedures',
    filterKey: 'Structural Heart & Device Closures',
    title: 'Structural Heart & Device Closures',
    subtitle:
      'Non-surgical TAVR/TAVI aortic valve replacement workups, TMVR mitral repair, LAAC stroke prevention, and ASD, PFO, VSD & PDA septal occluder closures.',
    primaryProcedureName: 'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement',
    primaryProcedureSlug: 'transcatheter-aortic-valve-replacement',
    imageUrl: INTERVENTIONAL_IMAGES.suiteStructural,
    imageAlt: 'Structural heart TAVR, TMVR, LAAC and congenital septal device closure program',
    cathWindow: '40–150 min lab · 24–72 hr CCU',
    prepShort: 'Heart-Team Echo + CT review',
    prepSummary:
      'Bring recent 2D/3D Echo, TEE, CT Aortogram/Valve Sizing scan, Renal Function, CBC/PT-INR, and complete anticoagulant dosing list.',
    protocolNote:
      'Multispecialty Heart-Team decision pathways uniting interventional cardiology, cardiac imaging, anaesthesia, and backup cardiac surgery.',
    mrp: '1,15,000',
    offerPrice: '90,000',
    savings: '25,000',
    suiteRange: '₹90,000–₹5,00,000',
    popular: false,
    colHeaders: ['Structural / Closure', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#fde2ee] via-[#fef0f6] to-[#fff9fc]',
      accentBorder: 'border-pink-300/80',
      lineColor: '#db2777',
      ctaGradient: 'from-rose-700 via-pink-700 to-purple-800 hover:from-rose-800 hover:to-purple-900',
    },
    parameters: [
      { param: 'Pre-TAVR / TAVI Root Workup', detail: 'Valve & femoral sizing', price: 90000 },
      { param: 'TMVR / MitraClip Assessment', detail: 'High-risk MR repair', price: 155000 },
      { param: 'LAAC Stroke Closure', detail: 'AFib occluder pathway', price: 410000 },
      { param: 'PDA / PFO Device Closure', detail: 'Non-surgical septal seal', price: 450000 },
      { param: 'ASD / VSD Device Closure', detail: 'Echo + fluoro occluder', price: 500000 },
    ],
  },
  {
    id: 'valvuloplasty-mcs',
    badgeNumber: '4',
    topPillLabel: 'VALVE & STAT',
    discountBadge: '18% OFF',
    tags: ['BMV / BAV / BPV', 'IABP', 'IMPELLA pLVAD'],
    countNumber: '6',
    countUnit: 'Procedures',
    filterKey: 'Valvuloplasty & Mechanical Support',
    title: 'Valvuloplasty & Mechanical Support',
    subtitle:
      'Aortic coarctation stenting, balloon mitral/aortic/pulmonary valvuloplasty (BMV/BAV/BPV), and 24/7 IABP & Impella cardiogenic-shock support.',
    primaryProcedureName: 'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
    primaryProcedureSlug: 'balloon-mitral-valvotomy',
    imageUrl: INTERVENTIONAL_IMAGES.suiteRightHeart,
    imageAlt: 'Balloon valvuloplasty and mechanical circulatory support IABP and Impella suite',
    cathWindow: '20–90 min · 24/7 STAT ready',
    prepShort: 'Elective fast · STAT zero-wait',
    prepSummary:
      'Elective valvuloplasty & coarctation stenting require 6–8 hr fasting and Wilkins/Echo review. IABP/Impella shock pathways activate 24/7 with zero delay.',
    protocolNote:
      'Dedicated continuous invasive hemodynamic waveform monitoring and ICU telemetry staffed around the clock for critical cardiac stabilization.',
    mrp: '1,65,000',
    offerPrice: '1,35,000',
    savings: '30,000',
    suiteRange: '₹1,35,000–₹4,95,000',
    popular: false,
    colHeaders: ['Valvuloplasty / MCS', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#e0ecff] via-[#eef4ff] to-[#f8fbff]',
      accentBorder: 'border-blue-300/80',
      lineColor: '#2563eb',
      ctaGradient: 'from-blue-700 via-indigo-700 to-slate-900 hover:from-blue-800 hover:to-slate-950',
    },
    parameters: [
      { param: 'IABP Counterpulsation', detail: '24/7 shock support', price: 135000 },
      { param: 'Pulmonary Valvuloplasty', detail: 'First-line PS repair', price: 290000 },
      { param: 'BMV / Aortic Valvuloplasty', detail: 'Inoue / balloon dilation', price: 300000 },
      { param: 'Coarctation Stenting', detail: 'Descending aorta stent', price: 440000 },
      { param: 'Impella pLVAD Insertion', detail: 'Protected PCI support', price: 495000 },
    ],
  },
];

export const INTERVENTIONAL_COMPARISON_ROWS: InterventionalComparisonRow[] = [
  {
    parameter: 'Primary Vascular Access Route',
    pci: 'Radial First',
    angio: 'Radial / Femoral',
    structural: 'Femoral Art/Ven',
    mcs: 'Femoral Large-Bore',
  },
  {
    parameter: 'Local Anaesthesia + Mild Sedation (Awake)',
    pci: 'included',
    angio: 'included',
    structural: 'Case-Guided',
    mcs: 'STAT ICU / GA',
  },
  {
    parameter: '6–8 Hr Pre-Procedure Fasting (Elective)',
    pci: 'included',
    angio: 'included',
    structural: 'included',
    mcs: 'Elective Only',
  },
  {
    parameter: 'Iodinated Contrast Dye Required',
    pci: 'included',
    angio: 'included',
    structural: 'Echo + Fluoro',
    mcs: 'IABP Dye-Free',
  },
  {
    parameter: 'Real-Time FFR / iFR / IVUS / OCT Guidance',
    pci: 'included',
    angio: 'included',
    structural: '3D TEE / CT Fusion',
    mcs: 'PA / Art Pressure',
  },
  {
    parameter: 'Typical Cath Lab Duration',
    pci: '45–120 min',
    angio: '20–55 min',
    structural: '45–150 min',
    mcs: '20–90 min',
  },
  {
    parameter: 'Post-Procedure Recovery / Stay',
    pci: '24–48 hr CCU',
    angio: '4–6 hr Day-Care',
    structural: '24–72 hr CCU',
    mcs: 'ICU Telemetry',
  },
  {
    parameter: 'Avoids Open-Heart Sternotomy',
    pci: 'included',
    angio: 'included',
    structural: 'included',
    mcs: 'included',
  },
  {
    parameter: 'Key Quantitative Outcome Metrics',
    pci: 'TIMI 3 / MSA mm²',
    angio: 'FFR ≤0.80 / iFR ≤0.89',
    structural: 'Mean Gradient / Qp:Qs',
    mcs: 'CO / CPO / MAP',
  },
  {
    parameter: '24/7 Emergency STAT Activation',
    pci: 'included',
    angio: 'included',
    structural: 'Heart-Team On-Call',
    mcs: 'included',
  },
];

export const INTERVENTIONAL_PREREQUISITES_LIST: InterventionalPrerequisite[] = [
  {
    req: 'Cardiologist Prescription',
    detail:
      'Signed clinical requisition specifying angiography, FFR/IVUS/OCT, angioplasty/PCI, structural valve, or hemodynamic support.',
  },
  {
    req: 'Fasting Status (6–8 Hrs)',
    detail:
      'Fast 6–8 hrs from solid food and milk prior to elective cath. Tiny sips of plain water are allowed for morning heart tablets.',
  },
  {
    req: 'Serum Creatinine / eGFR',
    detail:
      'Recent renal function test (within 15–30 days) enables iso-osmolar low-contrast dosing and kidney-protective IV hydration.',
  },
  {
    req: 'Blood Thinners & Antiplatelets',
    detail:
      'NEVER stop Aspirin/Clopidogrel/Ticagrelor without cardiologist guidance. Report Warfarin, Apixaban, or Rivaroxaban 48 hrs ahead.',
  },
  {
    req: 'Diabetes & Metformin Rule',
    detail:
      'Share insulin and oral hypoglycaemic doses. Metformin is typically paused 24–48 hrs around contrast procedures per physician advice.',
  },
  {
    req: 'Prior Cardiac Records & CDs',
    detail:
      'Carry ECG, 2D Echo/TEE, TMT, CT Coronary/Aortogram, CBC/PT-INR, Troponin, and older cath DVDs or stent implant cards.',
  },
  {
    req: 'Contrast & Drug Allergies',
    detail:
      'Disclose prior iodinated dye reactions, asthma, latex/anaesthetic allergies, or hyperthyroidism for pre-medication prophylaxis.',
  },
  {
    req: 'Accompanying Adult',
    detail:
      'Because sedation is used, arrange a responsible adult attendant during observation and for safe return travel after discharge.',
  },
  {
    req: 'Clothing & Jewellery',
    detail:
      'Wear loose front-open attire; remove watches, rings, necklaces, dentures, and nail polish for reliable pulse-oximetry tracking.',
  },
];

export const INTERVENTIONAL_LAB_SPECS: InterventionalLabSpec[] = [
  { param: 'Imaging System', detail: 'Low-Dose Digital Flat-Panel Fluoroscopy Cath Lab' },
  { param: 'Primary Access', detail: 'Transradial (Right Wrist First) · Femoral Structural Access' },
  { param: 'Anaesthesia', detail: 'Local Numbing + Conscious Sedation (GA for Structural Cases)' },
  { param: 'Contrast Media', detail: 'Non-Ionic Low / Iso-Osmolar (Renal-Safe Volume)' },
  { param: 'Physiology & Imaging', detail: 'Integrated FFR, Resting iFR/RFR, IVUS & 10µm OCT' },
  { param: 'Calcium & Complex PCI', detail: 'Rotational Atherectomy Burr & Shockwave IVL Suite' },
  { param: 'Reporting & Archive', detail: 'Same-Day Cine DICOM DVD + Signed DM Cardiology Plan' },
];

export const INTERVENTIONAL_PRE_INSTRUCTIONS: string[] = [
  'Take prescribed morning blood-pressure, statin, and dual antiplatelet tablets with a tiny sip of water unless told otherwise.',
  'Follow your cardiologist’s Metformin and oral anticoagulant hold schedule precisely before arriving at the Cath Lab.',
  'Stay well hydrated with clear liquids up to the cut-off time (per ejection fraction) to safeguard kidney function during dye use.',
  'Alert nursing staff immediately about any prior contrast reaction, asthma, iodine allergy, or recent bleeding episode.',
  'Arrive 45–60 minutes early for IV cannula placement, baseline 12-lead ECG, BP monitoring, and sterile radial/femoral prep.',
  'Do not drive for 24 hours post-sedation and avoid lifting >2 kg with the punctured wrist for 48 hours after radial discharge.',
];

export const INTERVENTIONAL_PROCESS_STEPS: InterventionalProcessStep[] = [
  {
    step: 'Step 1',
    duration: '10 min · Intake',
    checkpoint: 'Labs, ECG & consent verified',
    title: 'Slot & Lab Clearance',
    desc: 'Verify fasting status, Serum Creatinine/eGFR, CBC, PT/INR, baseline ECG, medication holds, and signed informed consent.',
    iconKey: 'calendar',
  },
  {
    step: 'Step 2',
    duration: '15 min · Prep Bay',
    checkpoint: 'IV line & sterile prep',
    title: 'IV Hydration & Mild Sedation',
    desc: 'Place an IV line for gentle calming sedation and kidney-protective isotonic saline hydration with continuous BP and SpO2 tracking.',
    iconKey: 'droplets',
  },
  {
    step: 'Step 3',
    duration: '5–10 min · Cath Lab',
    checkpoint: 'Painless local numbing',
    title: 'Local Numbing & Vascular Access',
    desc: 'Numb the right wrist (or femoral site) with local anaesthetic and insert a slim soft introducer sheath comfortably.',
    iconKey: 'shield',
  },
  {
    step: 'Step 4',
    duration: '5 min · Fluoroscopy',
    checkpoint: 'Zero vessel pain',
    title: 'Micro-Catheter Navigation',
    desc: 'Advance a flexible catheter over a hydrophilic guidewire under low-dose X-ray fluoroscopy to the coronary ostia or valve.',
    iconKey: 'heart',
  },
  {
    step: 'Step 5',
    duration: '10–15 min',
    checkpoint: 'Multi-angle cine views',
    title: 'Cine Angiography & Imaging',
    desc: 'Capture high-definition multi-angle coronary/root videos using minimal warm iso-osmolar contrast dye.',
    iconKey: 'scan',
  },
  {
    step: 'Step 6',
    duration: '15–60 min · Targeted',
    checkpoint: 'FFR / IVUS / PCI / Structural',
    title: 'Physiology or Intervention',
    desc: 'Perform FFR/iFR, IVUS/OCT imaging, DES angioplasty, CTO/IVL calcium modification, valvuloplasty, or device closure as indicated.',
    iconKey: 'activity',
  },
  {
    step: 'Step 7',
    duration: '5 min · Closure',
    checkpoint: 'TR-Band / closure device',
    title: 'Hemostasis & Access Closure',
    desc: 'Apply an inflated radial TR-Band wristband (or femoral vascular closure device) enabling comfort, sitting, and minimal bruising.',
    iconKey: 'clipboard',
  },
  {
    step: 'Step 8',
    duration: '4–48 hr Care',
    checkpoint: 'DVD + DICOM + MD plan',
    title: 'Recovery & Structured Discharge',
    desc: 'Monitored lounge or CCU telemetry recovery with annotated DICOM DVD, stent/device card, and signed DM cardiology follow-up plan.',
    iconKey: 'stethoscope',
  },
];

export const INTERVENTIONAL_RESULTS_GUIDE: InterventionalResultGuideItem[] = [
  {
    status: 'Non-Obstructive (<50% Stenosis)',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    dotClass: 'bg-emerald-500',
    topBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    scoreTag: 'TIMI 3 Flow · Normal Lumen',
    nextStep: 'Optimal medical therapy & prevention',
    footerToneClass: 'text-emerald-800 bg-emerald-50/70 border-emerald-100',
    meaning:
      'Coronary arteries show smooth walls or mild non-flow-limiting plaque (<50% narrowing) with brisk TIMI-3 flow. Stenting is avoided; statin, BP, and lifestyle care are optimized.',
  },
  {
    status: 'Borderline Lesion (50–69% Stenosis)',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    dotClass: 'bg-amber-500',
    topBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    scoreTag: 'FFR ≤ 0.80 · iFR ≤ 0.89',
    nextStep: 'Pressure wire prevents over-stenting',
    footerToneClass: 'text-amber-900 bg-amber-50/70 border-amber-100',
    meaning:
      'Intermediate narrowings cannot be judged by eye alone. Pressure-wire FFR (≤0.80) or adenosine-free iFR (≤0.89) confirms true ischemia before recommending any stent.',
  },
  {
    status: 'Significant Blockage (≥70% Stenosis)',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
    dotClass: 'bg-rose-500',
    topBarClass: 'bg-gradient-to-r from-rose-500 to-pink-500',
    scoreTag: 'SYNTAX Score · PCI / CABG',
    nextStep: 'DES Angioplasty or Heart-Team CABG',
    footerToneClass: 'text-rose-800 bg-rose-50/70 border-rose-100',
    meaning:
      'Severe narrowing (≥70% major vessel or ≥50% Left Main) restricts myocardial oxygen supply — guiding precision Drug-Eluting Stenting (PCI) or Heart-Team CABG consultation.',
  },
];

export const INTERVENTIONAL_REPORT_DELIVERABLES: InterventionalReportDeliverable[] = [
  {
    title: '1. Cine Angiogram DVD & DICOM',
    desc: 'Full multi-angle fluoroscopy video frames ready for second-opinion or Heart-Team review',
  },
  {
    title: '2. Vessel Stenosis & SYNTAX Map',
    desc: 'Quantitative % narrowing across LM, LAD, LCx, RCA, TIMI flow grade & bypass grafts',
  },
  {
    title: '3. FFR / iFR / IVUS / OCT Data',
    desc: 'Verified pressure-wire ratios, pullback curves, stent MSA mm² & hemodynamic waveforms',
  },
  {
    title: '4. Stent Card & DM Care Plan',
    desc: 'Signed interventional summary, implant traceability card, DAPT schedule & follow-up dates',
  },
];

export const INTERVENTIONAL_SAFETY_ITEMS: InterventionalSafetyItem[] = [
  {
    id: 'cath-fasting',
    tag: 'Core Prep',
    shortLabel: '6–8 hr fasting (sips OK for tablets)',
    text: 'Confirm 6–8 hr fast from solid food and milk before elective cath (plain water sips OK for morning cardiac tablets).',
  },
  {
    id: 'renal-creatinine',
    tag: 'Kidney Safety',
    shortLabel: 'Recent Serum Creatinine / eGFR ready',
    text: 'Serum Creatinine & eGFR (within 15–30 days) guides renal-safe iso-osmolar contrast volume and saline hydration.',
  },
  {
    id: 'blood-thinners',
    tag: 'Medication',
    shortLabel: 'Blood thinners (Aspirin / Warfarin / DOAC)',
    text: 'List all antiplatelets and anticoagulants. Never pause stent blood thinners without explicit DM cardiologist direction.',
  },
  {
    id: 'diabetes-metformin',
    tag: 'Diabetes',
    shortLabel: 'Diabetes / Metformin / Insulin timing',
    text: 'Metformin is usually paused 24–48 hrs around contrast angiography and insulin adjusted while fasting.',
  },
  {
    id: 'contrast-allergy',
    tag: 'Safety Alert',
    shortLabel: 'Contrast dye / iodine / asthma allergy',
    text: 'Report prior contrast reactions, severe hives, or asthma early for steroid/antihistamine pre-medication prophylaxis.',
  },
  {
    id: 'prior-reports',
    tag: 'Records',
    shortLabel: 'Prior ECG, 2D Echo/TEE, CT or cath DVD',
    text: 'Bring latest ECG, Echo, stress test, CT coronary/aortogram, CBC/PT-INR, and previous stent cards.',
  },
];

export const INTERVENTIONAL_PREP_PROFILES: InterventionalPrepProfile[] = [
  {
    id: 'radial',
    label: 'Transradial Day-Care',
    presetIds: ['cath-fasting', 'renal-creatinine', 'prior-reports'],
    rules: ['6–8 hr Fast', 'Right Wrist Access', '4–6 hr Recovery', 'Escort Required'],
    defaultProcedure: 'Transradial Coronary Angiography (Wrist Access — Day Care)',
    guidanceNote:
      'Standard wrist-access angiography permits sitting up right after TR-Band closure, light meals within 1 hr, and same-day discharge.',
  },
  {
    id: 'diabetic',
    label: 'Diabetic / Renal-Safe',
    presetIds: ['cath-fasting', 'renal-creatinine', 'diabetes-metformin', 'contrast-allergy'],
    rules: ['Hold Metformin*', 'IV Saline Hydration', 'Iso-Osmolar Dye', 'Glucose Check'],
    defaultProcedure: 'Renal-Safe Ultra-Low Contrast Coronary Angiography (CKD / Diabetic)',
    guidanceNote:
      'CKD and diabetic patients receive ultra-low iso-osmolar dye volumes with pre/post isotonic saline hydration (*per MD guidance).',
  },
  {
    id: 'anticoag',
    label: 'Blood Thinners / PCI',
    presetIds: ['cath-fasting', 'blood-thinners', 'renal-creatinine', 'prior-reports'],
    rules: ['Keep DAPT*', 'Verify INR / DOAC', 'CBC / Coagulation', 'CCU Standby'],
    defaultProcedure: 'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)',
    guidanceNote:
      'Patients scheduled for stenting continue prescribed dual antiplatelets. Warfarin/DOAC timing is coordinated 48 hrs ahead.',
  },
  {
    id: 'structural',
    label: 'Structural / Valve Team',
    presetIds: ['cath-fasting', 'blood-thinners', 'renal-creatinine', 'prior-reports'],
    rules: ['Echo / TEE Review', 'CT Sizing Scan', 'Heart-Team Plan', '48 hr CCU Care'],
    defaultProcedure: 'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement',
    guidanceNote:
      'Structural interventions (TAVR, TMVR, LAAC, ASD/PFO/VSD closure) follow comprehensive Heart-Team CT/Echo sizing review.',
  },
];

export const INTERVENTIONAL_FACILITY_GALLERY: InterventionalFacilityItem[] = [
  {
    title: 'Henotic Diagnostics Main Entrance',
    subtitle: 'Step-free ambulance & cardiac arrival access at Sector 15, Kharghar',
    tag: '01 · Main Entrance',
    zone: 'Main Entrance',
    highlight: 'Step-free cardiac access',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    durationTag: 'Arrival',
    image: INTERVENTIONAL_IMAGES.mainEntrance,
    alt: 'Henotic Diagnostics flagship main entrance in Sector 15 Kharghar Navi Mumbai',
    objectPosition: 'object-center',
  },
  {
    title: 'Reception & Cardiac Intake Lounge',
    subtitle: 'Priority cardiology check-in, Creatinine/ECG check & Heart-Team scheduling',
    tag: '02 · Intake Lounge',
    zone: 'Intake Lounge',
    highlight: 'Priority cardiac check-in',
    accentBarClass: 'bg-gradient-to-r from-indigo-500 to-blue-500',
    durationTag: '10–15 min',
    image: INTERVENTIONAL_IMAGES.receptionLounge,
    alt: 'Henotic Diagnostics reception desk and patient waiting lounge',
    objectPosition: 'object-center',
  },
  {
    title: 'Sterile Cardiac Catheterization Room',
    subtitle: 'Positive-pressure HEPA sterile suite prepared for wrist-first & complex PCI',
    tag: '03 · Sterile Cath Room',
    zone: 'Sterile Cath Room',
    highlight: 'HEPA sterile interventional suite',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-violet-500',
    durationTag: 'Prep',
    image: INTERVENTIONAL_IMAGES.facilitySterileRoom,
    alt: 'Sterile cardiac catheterization room at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'Advanced Digital Flat-Panel Cath Lab',
    subtitle: 'Low-dose ALARA C-arm gantry integrated with FFR, iFR, IVUS & OCT consoles',
    tag: '04 · Advanced Cath Lab',
    zone: 'Advanced Cath Lab',
    highlight: 'Flat-panel ALARA C-arm',
    accentBarClass: 'bg-gradient-to-r from-indigo-600 to-purple-600',
    durationTag: '20–90 min',
    image: INTERVENTIONAL_IMAGES.facilityAdvancedLab,
    alt: 'Advanced digital flat-panel cardiac catheterization lab at Henotic Diagnostics',
    objectPosition: 'object-center',
  },
  {
    title: 'High-Definition Coronary Angiography System',
    subtitle: 'Sub-millimeter coronary lumen mapping with synchronized multi-angle cine views',
    tag: '05 · Angiography System',
    zone: 'Angiography System',
    highlight: 'HD coronary lumen mapping',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    durationTag: 'Imaging',
    image: INTERVENTIONAL_IMAGES.facilityAngioSystem,
    alt: 'High-definition coronary angiography imaging system',
    objectPosition: 'object-center',
  },
  {
    title: 'Interventional Cardiology & Cath Team',
    subtitle: 'Senior DM cardiologists, cardiac anaesthetists & certified cath technologists',
    tag: '06 · Cardiology Team',
    zone: 'Cardiology Team',
    highlight: '24/7 DM-led cath team',
    accentBarClass: 'bg-gradient-to-r from-emerald-600 to-teal-500',
    durationTag: 'DM-Led',
    image: INTERVENTIONAL_IMAGES.facilityCardiologyTeam,
    alt: 'Interventional cardiology team inside the cardiac cath lab',
    objectPosition: 'object-center',
  },
  {
    title: 'Multi-Channel Hemodynamic Monitoring',
    subtitle: 'Live 12-lead ECG, invasive arterial waveforms, FFR/iFR & SpO2 telemetry',
    tag: '07 · Hemodynamic Monitor',
    zone: 'Hemodynamic Monitor',
    highlight: 'Live pressure waveforms',
    accentBarClass: 'bg-gradient-to-r from-cyan-600 to-sky-500',
    durationTag: 'Telemetry',
    image: INTERVENTIONAL_IMAGES.facilityHemodynamic,
    alt: 'Cardiac hemodynamic waveform monitoring console',
    objectPosition: 'object-center',
  },
  {
    title: 'Transradial Wrist TR-Band Compression Care',
    subtitle: 'Patent wrist-artery hemostasis supporting immediate sitting & minimal bruising',
    tag: '08 · TR-Band Care',
    zone: 'TR-Band Care',
    highlight: 'Patent wrist hemostasis',
    accentBarClass: 'bg-gradient-to-r from-teal-600 to-emerald-500',
    durationTag: 'Closure',
    image: INTERVENTIONAL_IMAGES.facilityTrBand,
    alt: 'Radial artery TR-Band compression recovery care',
    objectPosition: 'object-center',
  },
  {
    title: 'Radial Recovery & Comfort Lounge',
    subtitle: 'Calm ergonomic recliner lounge for transradial day-care observation',
    tag: '09 · Radial Lounge',
    zone: 'Radial Lounge',
    highlight: 'Day-care comfort lounge',
    accentBarClass: 'bg-gradient-to-r from-fuchsia-600 to-pink-500',
    durationTag: '2–4 hrs',
    image: INTERVENTIONAL_IMAGES.facilityRadialLounge,
    alt: 'Cardiac radial recovery comfort area for day-care patients',
    objectPosition: 'object-center',
  },
  {
    title: 'Post-Catheterization Patient Observation',
    subtitle: 'Dedicated nursing vitals, hydration & discharge clearance before returning home',
    tag: '10 · Post-Cath Watch',
    zone: 'Post-Cath Observation',
    highlight: 'Nurse-monitored clearance',
    accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    durationTag: 'Discharge',
    image: INTERVENTIONAL_IMAGES.facilityPostObs,
    alt: 'Post cardiac catheterization patient observation bay',
    objectPosition: 'object-center',
  },
];

export const INTERVENTIONAL_CLINICAL_LEADERSHIP: InterventionalClinicalLeader[] = [
  {
    name: 'Dr. Siddharth Sonkamble',
    role: 'Consultant Interventional Cardiologist',
    tenureBadge: 'MMC Reg · Est. 2008',
    governancePillar: 'Transradial PCI, FFR/IVUS/OCT & Structural Heart',
    accentBarClass: 'bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500',
    degrees: 'MBBS, MD (Internal Medicine - Gold Medalist), DM (Cardiology), FSCAI',
    registration: '2008/04/1294 Maharashtra Medical Council, 2008',
    bio: 'Board-certified Interventional Cardiologist and CSI Life Member leading transradial coronary angiography, complex CTO/bifurcation PCI, Rotational Atherectomy, Shockwave IVL, FFR/iFR/IVUS/OCT guidance, structural heart pathways, and 24/7 Primary STEMI care.',
    image: INTERVENTIONAL_IMAGES.drSiddharth,
    focus: ['Transradial PCI & CTO', 'FFR / IVUS / OCT', 'Structural Heart & STEMI'],
  },
  {
    name: 'Dr. Prathibha Patil',
    role: 'Senior Consultant Radiologist & Governance Lead',
    tenureBadge: 'MMC Reg · Est. 1989',
    governancePillar: 'ALARA Fluoroscopy, Contrast Safety & NABL/ISO QA',
    accentBarClass: 'bg-gradient-to-r from-indigo-600 via-purple-500 to-emerald-500',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB, FRCR (UK)',
    registration: '61719 Maharashtra Medical Council, 1989',
    bio: 'Senior Consultant Radiologist directing institutional imaging governance, AERB/ALARA fluoroscopy safety oversight, renal-safe iso-osmolar contrast protocols, and structured diagnostic quality aligned with NABL and ISO standards.',
    image: INTERVENTIONAL_IMAGES.drPrathibha,
    focus: ['Cardiac Imaging Governance', 'ALARA & Contrast Safety', 'NABL / ISO QA'],
  },
];

export const INTERVENTIONAL_CERTIFICATES: InterventionalCertificateItem[] = [
  {
    id: 'nabl',
    name: 'NABL Certified',
    authority: 'National Accreditation Board for Testing and Calibration Laboratories',
    code: 'ISO 15189',
    scopeTag: 'Pre-Cath Lab Traceability',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    badgeToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    logo: INTERVENTIONAL_IMAGES.nablLogo,
    certImage: INTERVENTIONAL_IMAGES.nablCert,
    desc: 'Institutional quality governance ensuring calibrated accuracy for Serum Creatinine, Troponin, PT/INR, and cardiac biomarker panels.',
  },
  {
    id: 'aerb',
    name: 'AERB Radiation Safety',
    authority: 'Atomic Energy Regulatory Board — ALARA Fluoroscopy Oversight',
    code: 'AERB / ALARA',
    scopeTag: 'Low-Dose Cath Lab Safety',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    badgeToneClass: 'bg-purple-50 text-purple-900 border-purple-200',
    logo: INTERVENTIONAL_IMAGES.aerbLogo,
    certImage: INTERVENTIONAL_IMAGES.aerbCert,
    desc: 'Verified radiation protection governing digital flat-panel fluoroscopy calibration, shielding, and minimal-dose ALARA cardiac exposure.',
  },
  {
    id: 'iso',
    name: 'ISO Certified Quality',
    authority: 'International Organization for Standardization',
    code: 'ISO QMS',
    scopeTag: 'Cath Workflow & Reporting',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-indigo-500',
    badgeToneClass: 'bg-blue-50 text-blue-900 border-blue-200',
    logo: INTERVENTIONAL_IMAGES.isoLogo,
    certImage: INTERVENTIONAL_IMAGES.isoCert,
    desc: 'Standardized cardiac intake, sterile radial prep, DICOM archiving, stent traceability, and structured interventional reporting.',
  },
];

export const INTERVENTIONAL_AWARDS: InterventionalAwardItem[] = [
  {
    id: 'india-excellence',
    title: 'India Excellence Awards',
    category: 'National Recognition',
    year: '2023',
    organization: 'ET Now & Industry Leaders Forum',
    description:
      'Honored with the Outstanding Achievement Award in Healthcare Diagnostics for clinical precision and rapid turnaround standards.',
    image: INTERVENTIONAL_IMAGES.awardIndiaExcellence,
    badgeLabel: 'Excellence',
    accentGlow: '#e7569b',
  },
  {
    id: 'asia-today',
    title: 'Asia Today Award',
    category: 'International Honor',
    year: '2022',
    organization: 'Asia Today Research & Media',
    description:
      'Awarded Best Diagnostic Center in Central Region, marking exceptional regional clinical quality and patient care.',
    image: INTERVENTIONAL_IMAGES.awardAsiaToday,
    badgeLabel: 'Continental',
    accentGlow: '#6c6cf6',
  },
  {
    id: 'corona-puraskar',
    title: 'Corona Purashkar',
    category: 'Frontline Healthcare Citation',
    year: '2021',
    organization: 'National Medical Council & Red Cross',
    description:
      'Commended for frontline diagnostic coordination, 24/7 emergency readiness, and dedicated healthcare service delivery.',
    image: INTERVENTIONAL_IMAGES.awardCorona,
    badgeLabel: 'Frontline Hero',
    accentGlow: '#bb60b9',
  },
  {
    id: 'sbi-award',
    title: 'SBI Appreciation Award',
    category: 'Corporate Excellence',
    year: '2022',
    organization: 'State Bank of India Corporate Wellness',
    description:
      'Certificate of Appreciation for maintaining premier cardiac screening drives and corporate welfare partnerships.',
    image: INTERVENTIONAL_IMAGES.awardSbi,
    badgeLabel: 'Corporate Trust',
    accentGlow: '#9f68c8',
  },
  {
    id: 'six-sigma',
    title: 'Six Sigma Quality Award',
    category: 'Clinical Standard of Care',
    year: '2023',
    organization: 'Healthcare Quality & Six Sigma Council',
    description:
      'Recognized for strict diagnostic quality assurance, ISO 15189 compliance, and structured clinical reporting discipline.',
    image: INTERVENTIONAL_IMAGES.awardSixSigma,
    badgeLabel: 'Quality Assurance',
    accentGlow: '#8f64cf',
  },
];

export const INTERVENTIONAL_TESTIMONIALS: InterventionalTestimonialItem[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    service: 'Transradial Coronary Angiography (Wrist Access)',
    domainLabel: 'Radial Day-Care',
    outcomeTag: '4.0h Outpatient Discharge',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    domainToneClass: 'bg-purple-50 text-purple-900 border-purple-200',
    quote:
      'My father underwent wrist-access coronary angiography with Dr. Siddharth Sonkamble. He felt almost no pain, ate breakfast an hour later, and walked home in 4 hours with zero bruising and the full cine DVD.',
    image: INTERVENTIONAL_IMAGES.testimonialPriya,
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    service: 'Coronary Angioplasty & Drug-Eluting Stent (DES)',
    domainLabel: 'PCI & Stenting',
    outcomeTag: 'Single-Session Recovery',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    domainToneClass: 'bg-blue-50 text-blue-900 border-blue-200',
    quote:
      'When my stress test turned positive, Dr. Sonkamble explained the exact LAD blockage on screen before placing a Drug-Eluting Stent. Transparent NPPA pricing, calm nursing care, and chest pain vanished.',
    image: INTERVENTIONAL_IMAGES.testimonialRahul,
  },
  {
    id: 3,
    name: 'Sneha Patil',
    service: 'ASD Device Closure Coordination',
    domainLabel: 'Structural Heart',
    outcomeTag: 'Non-Surgical Recovery',
    accentBarClass: 'bg-gradient-to-r from-violet-600 to-purple-500',
    domainToneClass: 'bg-violet-50 text-violet-900 border-violet-200',
    quote:
      'We feared open-heart surgery for my sister’s ASD. The Heart Team coordinated a smooth non-surgical catheter device closure with crystal-clear echo imaging and discharge in 48 hours.',
    image: INTERVENTIONAL_IMAGES.testimonialSneha,
  },
  {
    id: 4,
    name: 'Amit Deshmukh',
    service: 'Coronary Angiography + FFR Pressure Wire',
    domainLabel: 'FFR Physiology',
    outcomeTag: 'Avoided Unnecessary Stent',
    accentBarClass: 'bg-gradient-to-r from-pink-600 to-rose-500',
    domainToneClass: 'bg-pink-50 text-pink-900 border-pink-200',
    quote:
      'A borderline 60% narrowing could have meant a stent, but the team ran FFR pressure-wire testing right away. With a reading of 0.87, Dr. Sonkamble ethically advised medicines only — huge relief.',
    image: INTERVENTIONAL_IMAGES.testimonialAmit,
  },
  {
    id: 5,
    name: 'Neha Kulkarni',
    service: 'Renal-Safe Ultra-Low Contrast Angiography',
    domainLabel: 'CKD Renal-Safe',
    outcomeTag: 'Stable Creatinine Post-Cath',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    domainToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    quote:
      'Because my grandmother is diabetic with borderline creatinine, we worried about dye. They followed a strict low-contrast hydration protocol and her kidney values stayed completely stable.',
    image: INTERVENTIONAL_IMAGES.testimonialNeha,
  },
  {
    id: 6,
    name: 'Suresh Iyer',
    service: 'Pre-TAVR Root Aortography & Workup',
    domainLabel: 'TAVR Workup',
    outcomeTag: 'Same-Day Digital DVD',
    accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    domainToneClass: 'bg-amber-50 text-amber-900 border-amber-200',
    quote:
      'Scheduling from Seawoods to Kharghar for my father’s aortic valve TAVR workup was seamless. The Heart Team received annotated DICOM films and sizing data the very same evening.',
    image: INTERVENTIONAL_IMAGES.testimonialSuresh,
  },
];

export const INTERVENTIONAL_BASE_FAQS: InterventionalFaq[] = [
  {
    topic: 'Basics',
    keyTakeaway: '26 Interventional Cardiology Procedures',
    question: 'What procedures are covered under Henotic Diagnostics Interventional Cardiology?',
    answer:
      'Our nested Interventional Cardiology hub covers 26 dedicated procedures across 4 suites: Coronary Angioplasty & Complex PCI (angioplasty, stenting, multi-vessel PCI, DES, CTO PCI, bifurcation PCI, rotational atherectomy, IVL), Coronary Angiography & Physiology/Imaging (CAG, FFR, iFR, IVUS, OCT), Structural Heart & Device Closures (TAVR, TMVR, LAAC, ASD, PFO, VSD, PDA), and Valvuloplasty & Mechanical Support (coarctation stenting, BMV, BAV, BPV, IABP, Impella).',
  },
  {
    topic: 'Cost & Rates',
    keyTakeaway: '₹40,000 – ₹5,00,000 Transparent Guide',
    question: 'What is the cost of angiography, angioplasty, and interventional cardiology procedures?',
    answer:
      'Indicative tariffs start at ₹40,000 for Transradial Coronary Angiography, ₹48,000 for Renal-Safe Low-Contrast CAG, ₹90,000 for Pre-TAVR/TAVI Workup, ₹1,35,000 for IABP support, ₹1,50,000 for FFR pressure-wire testing, ₹1,75,000 for IVUS, ₹1,85,000 for OCT, ₹1,90,000–₹1,95,000 for NPPA-aligned Drug-Eluting Stent / Angioplasty, ₹2,60,000–₹2,85,000 for CTO/Rotablation/IVL, ₹2,90,000–₹3,00,000 for BMV/BAV/BPV valvuloplasty, and ₹4,10,000–₹5,00,000 for LAAC/ASD/PFO/VSD/PDA closures. Share your prescription for a confirmed quote.',
  },
  {
    topic: 'Pain & Sedation',
    keyTakeaway: 'Local Numbing + Mild Sedation',
    question: 'Are coronary angiography and angioplasty painful?',
    answer:
      'Routine adult diagnostic angiography and coronary angioplasty are performed under local wrist/groin numbing and gentle conscious sedation, without general anaesthesia. Patients stay relaxed and awake, feeling only brief pressure during sheath placement and mild temporary warmth during contrast imaging.',
  },
  {
    topic: 'Stent Need',
    keyTakeaway: 'Only When ≥70% or FFR ≤ 0.80',
    question: 'Is a stent always placed during coronary angiography?',
    answer:
      'No. Many diagnostic studies reveal non-obstructive plaque managed solely with medication. Stenting is recommended only for severe flow-limiting narrowing (≥70% major vessel, ≥50% Left Main, or borderline lesions confirmed ischemic by FFR ≤ 0.80 / iFR ≤ 0.89).',
  },
  {
    topic: 'Fasting & Meds',
    keyTakeaway: '6–8 Hr Fast · Verify Metformin',
    question: 'How should I prepare before an elective interventional cardiology procedure?',
    answer:
      'Fast 6–8 hours from solid food and milk before elective slots. Continue prescribed morning cardiac and antiplatelet tablets with a tiny sip of water unless directed otherwise. Disclose Metformin, insulin, Warfarin, or DOAC blood thinners 24–48 hours ahead and bring recent Serum Creatinine/eGFR, ECG, and 2D Echo reports.',
  },
  {
    topic: 'Kidney Safety',
    keyTakeaway: 'Iso-Osmolar Dye + IV Hydration',
    question: 'Is cardiac catheterization safe for diabetic or CKD patients?',
    answer:
      'Yes, with protocolized kidney protection. Recent Serum Creatinine/eGFR is verified beforehand, pre/post isotonic IV saline hydration is given, and ultra-low volumes of iso-osmolar contrast media are used. Echo-guided structural studies and plain right-heart/IABP placements minimize or eliminate dye entirely.',
  },
  {
    topic: 'Recovery',
    keyTakeaway: '4–6 hr Radial Day-Care · 24–48 hr PCI',
    question: 'How fast is discharge after transradial procedures?',
    answer:
      'Diagnostic wrist-access angiography uses a gentle TR-Band compression wristband, allowing patients to sit up immediately and return home the same day within 4–6 hours. Routine angioplasty/stenting typically involves 24–48 hours of monitored CCU observation.',
  },
  {
    topic: 'Emergency',
    keyTakeaway: '24/7 STAT STEMI Readiness',
    question: 'When should I seek emergency interventional cardiology care?',
    answer:
      'Crushing or radiating chest pain at rest, cold sweats, sudden breathlessness, fainting, or acute ECG changes (STEMI) require immediate 24/7 Primary PCI or emergency hospital care — never delay for outpatient fasting or appointments.',
  },
];

export const INTERVENTIONAL_FAQ_QUICK_TOPICS = [
  { label: 'Basics', idx: 0 },
  { label: 'Cost & Rates', idx: 1 },
  { label: 'Pain & Sedation', idx: 2 },
  { label: 'Stent Need', idx: 3 },
  { label: 'Fasting & Meds', idx: 4 },
  { label: 'Kidney Safety', idx: 5 },
  { label: 'Recovery', idx: 6 },
  { label: 'Emergency', idx: 7 },
] as const;

export const INTERVENTIONAL_REFERENCES: InterventionalReferenceItem[] = [
  {
    orgTag: 'NHLBI / NIH',
    year: 'Clinical Guide',
    domain: 'Patient Safety',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    badgeToneClass: 'bg-purple-50 text-purple-900 border-purple-200',
    label: 'NHLBI Cardiac Catheterization Health Topic',
    citation: 'National Heart, Lung, and Blood Institute (NIH).',
    url: 'https://www.nhlbi.nih.gov/health/cardiac-catheterization',
  },
  {
    orgTag: 'AHA',
    year: 'Standard',
    domain: 'Coronary Care',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    badgeToneClass: 'bg-blue-50 text-blue-900 border-blue-200',
    label: 'American Heart Association — Cardiac Catheterization',
    citation: 'AHA Diagnosing a Heart Attack & Invasive Angiography Guide.',
    url: 'https://www.heart.org/en/health-topics/heart-attack/diagnosing-a-heart-attack/cardiac-catheterization',
  },
  {
    orgTag: 'MedlinePlus',
    year: 'NLM / NIH',
    domain: 'Clinical Review',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    badgeToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    label: 'MedlinePlus Encyclopedia — Cardiac Catheterization',
    citation: 'U.S. National Library of Medicine, Article #003419.',
    url: 'https://medlineplus.gov/ency/article/003419.htm',
  },
  {
    orgTag: 'Mayo Clinic',
    year: 'Procedure',
    domain: 'Prep & Recovery',
    accentBarClass: 'bg-gradient-to-r from-violet-600 to-purple-500',
    badgeToneClass: 'bg-violet-50 text-violet-900 border-violet-200',
    label: 'Mayo Clinic — Coronary Angioplasty & Stents',
    citation: 'Tests & Procedures clinical preparation and recovery overview.',
    url: 'https://www.mayoclinic.org/tests-procedures/coronary-angioplasty/about/pac-20384761',
  },
  {
    orgTag: 'ACC',
    year: 'CardioSmart',
    domain: 'Decision Aid',
    accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    badgeToneClass: 'bg-amber-50 text-amber-900 border-amber-200',
    label: 'ACC CardioSmart — Interventional Cardiology Guide',
    citation: 'American College of Cardiology patient decision resources.',
    url: 'https://www.cardiosmart.org/topics/cardiac-catheterization',
  },
  {
    orgTag: 'Cleveland Clinic',
    year: 'Reference',
    domain: 'Structural Heart',
    accentBarClass: 'bg-gradient-to-r from-indigo-600 to-blue-500',
    badgeToneClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    label: 'Cleveland Clinic — Cardiac Catheterization & TAVR',
    citation: 'Heart, Vascular & Thoracic Institute clinical guide.',
    url: 'https://my.clevelandclinic.org/health/diagnostics/16832-cardiac-catheterization',
  },
];

export const INTERVENTIONAL_CROSS_ECOSYSTEM_HUBS: InterventionalCrossEcosystemHub[] = [
  {
    label: 'Non-Invasive Cardiology Hub',
    href: '/services/cardiology',
    desc: 'ECG, 2D Echo, Stress Echo, TMT, Holter & Ambulatory BP monitoring',
  },
  {
    label: 'CT Scan & Coronary CTA Hub',
    href: '/services/ct-scans/coronary-ct-angiography',
    desc: '128-slice non-invasive Coronary CT Angiography & calcium scoring',
  },
  {
    label: 'Cardiac MRI Hub',
    href: '/services/mri-services/cardiac-mri',
    desc: '3.0T wide-bore Cardiac MRI viability, LGE & cardiomyopathy imaging',
  },
  {
    label: 'Cardiac PET-CT Hub',
    href: '/services/pet-ct-scans/cardiac-pet-ct',
    desc: '18F-FDG myocardial viability & sarcoidosis metabolic PET-CT',
  },
  {
    label: 'Color Doppler & Vascular Hub',
    href: '/services/doppler-studies/color-doppler',
    desc: 'Carotid, renal & peripheral arterial duplex ultrasound studies',
  },
  {
    label: 'Heart Health Checkups',
    href: '/services/health-checkups/heart-health-checkup',
    desc: 'Lipid, hs-CRP, Troponin, HbA1c & preventive cardiac blood panels',
  },
];
