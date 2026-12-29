import type {
  LiverComparisonRow,
  LiverFaqItem,
  LiverPreInstructionItem,
  LiverPrepProfile,
  LiverPrerequisiteItem,
  LiverProcessStep,
  LiverReferenceItem,
  LiverReportDeliverable,
  LiverResultGuideItem,
  LiverSafetyChecklistItem,
  LiverSerpImage,
  LiverSuiteCard,
  LiverTechSpecItem,
} from './types';

const SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
const CDN = 'https://cdn.henoticdiagnostics.com';

export const LIVER_PHONE_DISPLAY = '08879327184';
export const LIVER_PHONE_HREF = 'tel:08879327184';
export const LIVER_WHATSAPP_NUMBER = '918879327184';
export const LIVER_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const LIVER_EXACT_SPECTRUM_CSS =
  'linear-gradient(90deg, #6c6cf6 0%, #9f68c8 35%, #e7569b 70%, #f59e0b 100%)';

/**
 * 100% CDN-hosted verified Liver & FibroScan® assets (ZERO storage.googleapis.com URLs).
 * Full-bleed `with-bg` WebP images are used exclusively for SERP ImageGallery & XML sitemaps.
 */
export const LIVER_IMAGES = {
  googleWordmark: `${CDN}/Google%20Trust%20Symbols/Google-name.webp`,
  googleGBadge: `${CDN}/Google%20Trust%20Symbols/google-g-logo.webp`,
  heroCutout: `${CDN}/Liver%20Fibroscan/Hero/liver-fibroscan-diagnostics-hero-henotic-diagnostics-mobile-no-bg.webp`,
  suiteVcte: `${CDN}/Liver%20Fibroscan/Content/fibroscan-vcte-liver-stiffness-henotic-diagnostics-mobile-no-bg.webp`,
  suiteMasld: `${CDN}/Liver%20Fibroscan/Content/fatty-liver-cap-masld-mash-henotic-diagnostics-mobile-no-bg.webp`,
  suiteCirrhosis: `${CDN}/Liver%20Fibroscan/Content/liver-cirrhosis-portal-hypertension-spleen-ssm-henotic-diagnostics-mobile-no-bg.webp`,
  suiteViral: `${CDN}/Liver%20Fibroscan/Content/viral-alcohol-autoimmune-biliary-liver-diseases-henotic-diagnostics-mobile-no-bg.webp`,
  facilityEntrance: `${CDN}/Trust%20Signal/henotic-diagnostics-main-entrance_hero.webp`,
  facilityReception: `${CDN}/Trust%20Signal/reception-desk-henotic-diagnostics.webp`,
  facilityWaiting: `${CDN}/Trust%20Signal/henotic-diagnostics-reception-waiting-area_hero.webp`,
  // 5 Verified Full-Bleed `with-bg` Liver & FibroScan® images (safe for Google SERP 3-image strips & XML sitemaps)
  facilitySuite: `${CDN}/Liver%20Fibroscan/Content/dedicated-fibroscan-examination-suite-henotic-diagnostics-with-bg.webp`,
  facilityHygiene: `${CDN}/Liver%20Fibroscan/Content/fibroscan-equipment-hygiene-probe-preparation-henotic-diagnostics-with-bg.webp`,
  facilityComfort: `${CDN}/Liver%20Fibroscan/Content/fibroscan-patient-comfort-examination-space-henotic-diagnostics-with-bg.webp`,
  facilityEquipment: `${CDN}/Liver%20Fibroscan/Content/advanced-fibroscan-equipment-probe-henotic-diagnostics-with-bg.webp`,
  facilityConsult: `${CDN}/Liver%20Fibroscan/Content/private-hepatology-consultation-room-henotic-diagnostics-with-bg.webp`,
} as const;

export const LIVER_HERO_SERP_IMAGE = LIVER_IMAGES.facilitySuite;

export function toAbsoluteLiverImageUrl(url: string): string {
  if (!url) return LIVER_IMAGES.facilitySuite;
  if (url.startsWith('https://') || url.startsWith('http://')) return url;
  return `${SITE_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
}

/** Default 3-image full-bleed `with-bg` SERP gallery for hubs & fallback metadata. */
export const LIVER_DEFAULT_SERP_TRIO: [LiverSerpImage, LiverSerpImage, LiverSerpImage] = [
  {
    url: LIVER_IMAGES.facilitySuite,
    alt: 'Dedicated FibroScan liver elastography examination suite at Henotic Diagnostics',
    title: 'Dedicated FibroScan® Examination Suite — Henotic Diagnostics',
    caption: 'Private, zero-radiation liver stiffness (kPa) and CAP™ fatty liver quantification suite.',
    width: 1200,
    height: 675,
  },
  {
    url: LIVER_IMAGES.facilityEquipment,
    alt: 'Calibrated FibroScan VCTE, CAP and 100 Hz Spleen SSM probes at Henotic Diagnostics',
    title: 'VCTE, CAP™ & 100 Hz SSM Transducers — Henotic Diagnostics',
    caption: 'Auto-matched S (Pediatric), M (Standard), XL (High-BMI) & 100 Hz Spleen SSM probes.',
    width: 1200,
    height: 675,
  },
  {
    url: LIVER_IMAGES.facilityConsult,
    alt: 'Private hepatology consultation and MD reporting room at Henotic Diagnostics',
    title: 'MD Radiologist Hepatology Reporting — Henotic Diagnostics',
    caption: 'Same-day MD-signed F0–F4 fibrosis & S0–S3 steatosis reports delivered on WhatsApp in ~2 hours.',
    width: 1200,
    height: 675,
  },
];

export const LIVER_SUITES: LiverSuiteCard[] = [
  {
    id: 'core-vcte',
    badgeNumber: '1',
    topPillLabel: 'FLAGSHIP',
    discountBadge: '31% OFF',
    tags: ['VCTE kPa', 'PAINLESS', '3 HR FAST'],
    countNumber: '33',
    countUnit: 'Protocols',
    shortPillLabel: 'Core VCTE',
    filterKey: 'Core FibroScan® VCTE & Liver Stiffness',
    title: 'Core FibroScan® VCTE & Stiffness',
    subtitle:
      'Quantitative liver stiffness (kPa, F0–F4 fibrosis staging), progression tracking, treatment regression follow-ups, and pediatric elastography.',
    primaryProcedureName: 'FibroScan Test',
    primaryProcedureSlug: 'liver-fibroscan',
    imageUrl: LIVER_IMAGES.suiteVcte,
    imageAlt: 'FibroScan liver elastography system at Henotic Diagnostics Kharghar',
    scanWindow: '10–15 min scan · 2 hr PDF report',
    prepShort: '3 hr light fast · Painless',
    prepSummary:
      'Fast lightly for 3 hours from food, milk, tea, coffee, or soda before your slot (plain water is always allowed). Carry prior LFT or ultrasound reports.',
    protocolNote:
      'Captures ≥10 valid shear-wave measurements with IQR/median ≤30% quality gating, color-coded F0–F4 staging chart, and MD radiologist signature.',
    mrp: '8,000',
    offerPrice: '5,500',
    savings: '2,500',
    suiteRange: '₹5,500–₹9,500',
    popular: true,
    colHeaders: ['Core VCTE Protocol', 'Tariff (₹)'],
    telemetry: [
      { val: 'F0–F4', label: 'kPa Fibrosis' },
      { val: 'IQR ≤30%', label: '≥10 Shots' },
      { val: 'S / M / XL', label: 'Auto Probe' },
    ],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#ebe4ff] via-[#f3eeff] to-[#faf8ff]',
      accentBorder: 'border-purple-300/80',
      lineColor: '#7c3aed',
      ctaGradient: 'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
      tagClass: 'bg-purple-50 text-purple-900 border border-purple-200/80',
      checkClass: 'text-purple-600',
      rowHoverClass: 'hover:bg-purple-50/75 hover:border-purple-200/80',
      pricePillClass: 'bg-slate-100 text-slate-900 group-hover/row:bg-purple-700 group-hover/row:text-white',
      secondaryBtnClass: 'text-purple-800 hover:text-purple-950 border-purple-200/80 bg-purple-50/60 hover:bg-purple-100/80',
      rangeBoxClass: 'bg-purple-50/70 border-purple-200/80 text-purple-950',
      telemetryValClass: 'text-purple-900',
      cardBorderClass: 'border-emerald-300/90 ring-2 ring-emerald-100/70',
      primaryCtaLabel: 'Book Core VCTE',
    },
    parameters: [
      { param: 'FibroScan Test', procedureName: 'FibroScan Test', detail: 'Baseline kPa + CAP™ · M/XL', price: 7500 },
      { param: 'Liver Elastography', procedureName: 'Liver Elastography', detail: 'Quantitative F0–F4 staging', price: 7500 },
      { param: 'Transient Elastography (VCTE)', procedureName: 'Vibration-Controlled Transient Elastography (VCTE)', detail: '≥10 valid IQR ≤30% shots', price: 7500 },
      { param: 'Liver Elastography Follow-Up', procedureName: 'Liver Elastography Follow-Up', detail: 'Serial kPa monitoring scan', price: 5500 },
      { param: 'Pediatric Liver Elastography', procedureName: 'Pediatric Liver Elastography', detail: 'Child-safe S/M probe depth', price: 8000 },
    ],
  },
  {
    id: 'fatty-masld',
    badgeNumber: '2',
    topPillLabel: 'METABOLIC',
    discountBadge: '29% OFF',
    tags: ['CAP™ dB/m', 'MASLD / MASH', 'XL PROBE'],
    countNumber: '33',
    countUnit: 'Protocols',
    shortPillLabel: 'Fatty / MASLD',
    filterKey: 'Fatty Liver, CAP™ Steatosis & MASLD / MASH',
    title: 'Fatty Liver, CAP™ & MASLD / MASH',
    subtitle:
      'Simultaneous CAP™ fat quantification (S0–S3, dB/m), NAFLD/NASH staging, Type 2 diabetes screening, and calibrated XL-probe high-BMI protocols.',
    primaryProcedureName: 'Fatty Liver Assessment',
    primaryProcedureSlug: 'fatty-liver-assessment',
    imageUrl: LIVER_IMAGES.suiteMasld,
    imageAlt: 'Metabolic fatty liver CAP steatosis ultrasound assessment at Henotic Diagnostics',
    scanWindow: '10–20 min scan · 2 hr PDF report',
    prepShort: '3 hr fast · M & XL probes',
    prepSummary:
      'Avoid heavy meals, sugary drinks, and caffeine for 3 hours. Diabetic patients can book early 7:30 AM fasting slots to coordinate morning medications safely.',
    protocolNote:
      'Delivers paired liver fat (CAP™ dB/m) and stiffness (kPa) aligned with EASL/AASLD MASLD pathways, using XL transducers for deeper skin-to-capsule distance.',
    mrp: '10,500',
    offerPrice: '7,500',
    savings: '3,000',
    suiteRange: '₹7,500–₹9,500',
    popular: false,
    colHeaders: ['Fatty Liver / MASLD Protocol', 'Tariff (₹)'],
    telemetry: [
      { val: 'S0–S3', label: 'CAP™ dB/m' },
      { val: 'XL Probe', label: 'High-BMI XL' },
      { val: 'EASL', label: 'MASLD / MASH' },
    ],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#d8f3ea] via-[#e8f8f3] to-[#f7fcfa]',
      accentBorder: 'border-emerald-300/80',
      lineColor: '#0d9488',
      ctaGradient: 'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
      tagClass: 'bg-emerald-50 text-emerald-900 border border-emerald-200/80',
      checkClass: 'text-emerald-600',
      rowHoverClass: 'hover:bg-emerald-50/75 hover:border-emerald-200/80',
      pricePillClass: 'bg-slate-100 text-slate-900 group-hover/row:bg-emerald-700 group-hover/row:text-white',
      secondaryBtnClass: 'text-emerald-800 hover:text-emerald-950 border-emerald-200/80 bg-emerald-50/60 hover:bg-emerald-100/80',
      rangeBoxClass: 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950',
      telemetryValClass: 'text-emerald-900',
      cardBorderClass: 'border-purple-200/90',
      primaryCtaLabel: 'Book Fatty / CAP™',
    },
    parameters: [
      { param: 'Fatty Liver Assessment', procedureName: 'Fatty Liver Assessment', detail: 'S0–S3 CAP™ + F0–F4 kPa', price: 7500 },
      { param: 'CAP™ Steatosis Assessment', procedureName: 'Controlled Attenuation Parameter (CAP) Assessment', detail: 'dB/m hepatic fat grading', price: 7500 },
      { param: 'MASLD Assessment', procedureName: 'MASLD Assessment', detail: 'EASL/AASLD metabolic staging', price: 9500 },
      { param: 'Type 2 Diabetes Fibrosis (XL)', procedureName: 'Liver Fibrosis Assessment in Type 2 Diabetes', detail: 'XL/M calibrated risk screen', price: 8000 },
      { param: 'Obesity / High-BMI (XL)', procedureName: 'Liver Fibrosis Assessment in Obesity', detail: 'High-BMI XL-probe protocol', price: 7500 },
    ],
  },
  {
    id: 'cirrhosis-ssm',
    badgeNumber: '3',
    topPillLabel: 'BAVENO VII',
    discountBadge: '29% OFF',
    tags: ['100 Hz SSM', 'PORTAL HTN', 'TRANSPLANT'],
    countNumber: '21',
    countUnit: 'Protocols',
    shortPillLabel: 'Cirrhosis & SSM',
    filterKey: 'Cirrhosis, Portal Hypertension & Spleen Elastography',
    title: 'Cirrhosis, Portal Htn & Spleen SSM',
    subtitle:
      'Dual-organ 100 Hz spleen stiffness measurement (SSM), compensated cACLD staging, CSPH/variceal risk stratification, and post-liver transplant care.',
    primaryProcedureName: 'Spleen Stiffness Measurement',
    primaryProcedureSlug: 'cirrhosis-screening',
    imageUrl: LIVER_IMAGES.suiteCirrhosis,
    imageAlt: 'Portal hypertension and cirrhosis diagnostic monitoring at Henotic Diagnostics',
    scanWindow: '15–20 min scan · 2 hr PDF report',
    prepShort: '3–4 hr fast · Baveno VII',
    prepSummary:
      'Fast 3–4 hours prior to testing. Bring recent platelet count, prior ultrasound, liver cirrhosis, or endoscopy summaries for complete Baveno VII context.',
    protocolNote:
      'Dual-organ liver + spleen transient elastography (100 Hz SSM) aids non-invasive rule-out of clinically significant portal hypertension and high-risk varices.',
    mrp: '10,500',
    offerPrice: '7,500',
    savings: '3,000',
    suiteRange: '₹7,500–₹9,500',
    popular: false,
    colHeaders: ['Cirrhosis / SSM Protocol', 'Tariff (₹)'],
    telemetry: [
      { val: '100 Hz', label: 'Spleen SSM' },
      { val: 'Baveno VII', label: 'Rule-of-5' },
      { val: 'CSPH', label: 'Variceal Risk' },
    ],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#fde2ee] via-[#fef0f6] to-[#fff9fc]',
      accentBorder: 'border-pink-300/80',
      lineColor: '#db2777',
      ctaGradient: 'from-rose-700 via-pink-700 to-purple-800 hover:from-rose-800 hover:to-purple-900',
      tagClass: 'bg-rose-50 text-rose-900 border border-rose-200/80',
      checkClass: 'text-rose-600',
      rowHoverClass: 'hover:bg-rose-50/75 hover:border-rose-200/80',
      pricePillClass: 'bg-slate-100 text-slate-900 group-hover/row:bg-rose-700 group-hover/row:text-white',
      secondaryBtnClass: 'text-rose-800 hover:text-rose-950 border-rose-200/80 bg-rose-50/60 hover:bg-rose-100/80',
      rangeBoxClass: 'bg-rose-50/70 border-rose-200/80 text-rose-950',
      telemetryValClass: 'text-rose-900',
      cardBorderClass: 'border-rose-200/90',
      primaryCtaLabel: 'Book Spleen SSM',
    },
    parameters: [
      { param: 'Liver Cirrhosis Assessment', procedureName: 'Liver Cirrhosis Assessment', detail: 'F4 stiffness confirmation', price: 7500 },
      { param: 'cACLD Cirrhosis Assessment', procedureName: 'Compensated Advanced Chronic Liver Disease (cACLD) Assessment', detail: 'Baveno VII Rule-of-5', price: 9500 },
      { param: 'Portal Htn Assessment', procedureName: 'Portal Hypertension Assessment', detail: 'Dual liver + spleen risk', price: 7500 },
      { param: 'Spleen Stiffness Measurement', procedureName: 'Spleen Stiffness Measurement', detail: '100 Hz SSM elastography', price: 9500 },
      { param: 'CSPH Risk (100 Hz SSM)', procedureName: 'Clinically Significant Portal Hypertension (CSPH) Risk Assessment', detail: 'CSPH & variceal triage', price: 9500 },
    ],
  },
  {
    id: 'viral-biliary',
    badgeNumber: '4',
    topPillLabel: 'ETIOLOGY',
    discountBadge: '29% OFF',
    tags: ['HBV / HCV', 'ALCOHOL', 'AIH / PBC'],
    countNumber: '20',
    countUnit: 'Protocols',
    shortPillLabel: 'Viral & Biliary',
    filterKey: 'Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis',
    title: 'Viral, Alcohol, Autoimmune & Biliary',
    subtitle:
      'Etiology-specific fibrosis staging for Hepatitis B & C, alcohol-related liver disease, autoimmune hepatitis, PBC, PSC, and cholestatic disorders.',
    primaryProcedureName: 'Hepatitis B-Related Liver Fibrosis Assessment',
    primaryProcedureSlug: 'chronic-liver-disease-screening',
    imageUrl: LIVER_IMAGES.suiteViral,
    imageAlt: 'Hepatobiliary specialist imaging and elastography suite at Henotic Diagnostics',
    scanWindow: '12–15 min scan · 2 hr PDF report',
    prepShort: '3 hr fast · Zero biopsy',
    prepSummary:
      'Fast lightly for 3 hours (plain water allowed). Share latest SGPT/SGOT, bilirubin, viral load (HBV DNA / HCV RNA), or autoimmune serology reports if available.',
    protocolNote:
      'Uses matched probe depths across visits so hepatologists can monitor antiviral DAA response, alcohol abstinence recovery, or cholestatic disease progression.',
    mrp: '10,500',
    offerPrice: '7,500',
    savings: '3,000',
    suiteRange: '₹7,500–₹9,500',
    popular: false,
    colHeaders: ['Etiology Protocol', 'Tariff (₹)'],
    telemetry: [
      { val: 'HBV / HCV', label: 'DAA Tracking' },
      { val: 'Matched', label: 'Serial Depth' },
      { val: 'AIH / PBC', label: 'PBC / PSC QA' },
    ],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#e0ecff] via-[#eef4ff] to-[#f8fbff]',
      accentBorder: 'border-blue-300/80',
      lineColor: '#2563eb',
      ctaGradient: 'from-blue-700 via-indigo-700 to-slate-900 hover:from-blue-800 hover:to-slate-950',
      tagClass: 'bg-blue-50 text-blue-900 border border-blue-200/80',
      checkClass: 'text-blue-600',
      rowHoverClass: 'hover:bg-blue-50/75 hover:border-blue-200/80',
      pricePillClass: 'bg-slate-100 text-slate-900 group-hover/row:bg-blue-700 group-hover/row:text-white',
      secondaryBtnClass: 'text-blue-800 hover:text-blue-950 border-blue-200/80 bg-blue-50/60 hover:bg-blue-100/80',
      rangeBoxClass: 'bg-blue-50/70 border-blue-200/80 text-blue-950',
      telemetryValClass: 'text-blue-900',
      cardBorderClass: 'border-blue-200/90',
      primaryCtaLabel: 'Book Etiology Scan',
    },
    parameters: [
      { param: 'Alcohol-Related Liver Disease', procedureName: 'Alcohol-Related Liver Disease Assessment', detail: 'Confidential kPa + CAP™', price: 7500 },
      { param: 'Hepatitis B Fibrosis Staging', procedureName: 'Hepatitis B-Related Liver Fibrosis Assessment', detail: 'Antiviral staging & track', price: 8000 },
      { param: 'Hepatitis C Fibrosis Staging', procedureName: 'Hepatitis C-Related Liver Fibrosis Assessment', detail: 'Pre / post-DAA regression', price: 8000 },
      { param: 'Autoimmune Hepatitis Fibrosis', procedureName: 'Autoimmune Hepatitis Fibrosis Assessment', detail: 'Remission response monitoring', price: 8000 },
      { param: 'Primary Biliary (PBC)', procedureName: 'Primary Biliary Cholangitis Fibrosis Assessment', detail: 'Cholestatic kPa tracking', price: 9500 },
    ],
  },
];

export const LIVER_COMPARISON_ROWS: LiverComparisonRow[] = [
  { parameter: 'Primary Diagnostic Goal', core: 'kPa Fibrosis Staging', masld: 'CAP™ Fat + kPa', ssm: 'cACLD / CSPH / SSM', viral: 'Etiology Monitoring' },
  { parameter: '100% Painless · Zero Needles / Biopsy', core: 'included', masld: 'included', ssm: 'included', viral: 'included' },
  { parameter: 'Zero Radiation & Zero Contrast Dye', core: 'included', masld: 'included', ssm: 'included', viral: 'included' },
  { parameter: 'Liver Stiffness Quantification (kPa, F0–F4)', core: 'included', masld: 'included', ssm: 'included', viral: 'included' },
  { parameter: 'CAP™ Fatty Liver Steatosis (dB/m, S0–S3)', core: 'Optional / Paired', masld: 'included', ssm: 'Optional / Paired', viral: 'Optional / Paired' },
  { parameter: '100 Hz Spleen Stiffness Module (SSM)', core: 'excluded', masld: 'excluded', ssm: 'included', viral: 'Case-Guided' },
  { parameter: 'Dedicated XL Probe (High-BMI Ready)', core: 'M / XL Auto', masld: 'included', ssm: 'M / XL Auto', viral: 'M / XL Auto' },
  { parameter: 'Light Fasting Requirement', core: '3 Hours', masld: '3 Hours', ssm: '3–4 Hours', viral: '3 Hours' },
  { parameter: 'Typical Scan Room Duration', core: '10–15 min', masld: '10–20 min', ssm: '15–20 min', viral: '12–15 min' },
  { parameter: 'Same-Day WhatsApp PDF + Printed Report', core: 'included', masld: 'included', ssm: 'included', viral: 'included' },
];

export const LIVER_PREREQUISITES_LIST: LiverPrerequisiteItem[] = [
  { req: 'Light Fasting (3–4 Hrs)', detail: 'Avoid solid meals, milk, chai, coffee, and fizzy drinks for 3 hours before FibroScan® (3–4 hrs for Spleen SSM). Digestion briefly raises liver stiffness (kPa).' },
  { req: 'Plain Water Permitted', detail: 'Clear plain water is always allowed during the fasting window and helps you stay comfortable without affecting elastography wave speed.' },
  { req: 'Routine Morning Tablets', detail: 'Continue prescribed BP, heart, thyroid, and antiviral medicines with plain water. Diabetic patients can book early 7:30 AM slots to avoid prolonged fasting.' },
  { req: 'Loose Upper-Body Clothing', detail: 'Wear a loose shirt or top that allows easy, dignified access to the lower right rib cage (and left lower rib area for Spleen Stiffness SSM).' },
  { req: 'Prior Liver Reports', detail: 'Bring recent LFT (SGPT/SGOT/Bilirubin), Ultrasound, platelet count, HbA1c, HBV/HCV viral load, or prior FibroScan® baseline printouts for comparison.' },
  { req: 'BMI & Intercostal Check', detail: 'No preparation needed — our operator measures skin-to-capsule depth automatically to choose the calibrated S (pediatric), M (standard), or XL (high-BMI) probe.' },
  { req: 'Alcohol & Heavy Exercise', detail: 'Refrain from alcohol and strenuous upper-body exercise for 24 hours before the exam to prevent transient hepatic congestion from skewing stiffness readings.' },
  { req: 'Ascites / Acute Flare Check', detail: 'Inform us if you have severe abdominal fluid (ascites), marked jaundice, or acute hepatitis flare so our radiologist can guide test timing safely.' },
  { req: 'Accompanying Support', detail: 'Zero sedation is used — adults can drive straight to work afterwards. Pediatric or elderly patients may comfortably bring one family attendant.' },
];

export const FIBROSCAN_TECH_SPECS: LiverTechSpecItem[] = [
  { param: 'Technology', detail: 'Vibration-Controlled Transient Elastography (VCTE + CAP™)' },
  { param: 'Transducer Probes', detail: 'Calibrated S (Pediatric), M (Standard) & XL (High-BMI)' },
  { param: 'Spleen Module', detail: 'Dedicated 100 Hz Spleen Stiffness Measurement (SSM)' },
  { param: 'Quality Gating', detail: '≥10 Valid Shots · IQR / Median ≤ 30% Reliability Rule' },
  { param: 'Safety Profile', detail: 'Zero Needles · Zero Contrast Dye · Zero Ionizing Radiation' },
  { param: 'Scan Duration', detail: '10–15 min standard · 15–20 min dual-organ SSM' },
  { param: 'Report Delivery', detail: 'MD-Signed Color PDF on WhatsApp + Print in ~2 Hours' },
];

export const LIVER_PRE_INSTRUCTIONS: LiverPreInstructionItem[] = [
  { title: 'Light Fasting Window', badge: '3–4 Hrs', badgeClass: 'bg-purple-50 text-purple-900 border-purple-200', detail: 'Fast lightly for 3 hours (3–4 hours for Spleen Stiffness SSM); skip tea, coffee, milk, juices, and chewing gum before your scan.' },
  { title: 'Plain Water & Meds', badge: 'Permitted', badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200', detail: 'Sip plain water freely and take your regular blood-pressure, cardiac, thyroid, or antiviral medicines on schedule.' },
  { title: 'Alcohol & Exercise Hold', badge: '24 Hrs', badgeClass: 'bg-rose-50 text-rose-900 border-rose-200', detail: 'Avoid alcohol consumption and vigorous workouts for 24 hours before your appointment for the cleanest baseline kPa reading.' },
  { title: 'Prior Liver Records', badge: 'Trend QA', badgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-200', detail: 'Carry previous LFT, Ultrasound Abdomen, platelet count, FibroScan® baseline charts, or Hepatitis B/C PCR reports for trend comparison.' },
  { title: 'Relaxed Clothing', badge: 'No Gown', badgeClass: 'bg-teal-50 text-teal-900 border-teal-200', detail: 'Wear relaxed, loose-fitting clothing — there is no gown requirement, zero injection, and zero recovery wait afterwards.' },
  { title: 'Morning Diabetic Slots', badge: '7:30–9:30 AM', badgeClass: 'bg-amber-50 text-amber-900 border-amber-200', detail: 'Book a morning 7:30–9:30 AM slot if you have Type 2 Diabetes or insulin schedules, or if combining with fasting blood tests.' },
];

export const LIVER_PROCESS_STEPS: LiverProcessStep[] = [
  { step: 'Step 1', duration: 'Before Arrival', checkpoint: '3 hr fast verified', title: 'Slot & Light Fast Prep', desc: 'Reserve a 3-hour fasting FibroScan® slot (early morning ideal for diabetes or MASLD). Plain water is permitted throughout.', iconKey: 'calendar' },
  { step: 'Step 2', duration: '3–5 min · Desk', checkpoint: 'Prior LFT/USG logged', title: 'Check-In & History Intake', desc: 'Verify fasting window, clinical indication (fatty liver, HBV/HCV, cirrhosis, SSM), and attach any prior baseline LFT or scan PDFs.', iconKey: 'clipboard' },
  { step: 'Step 3', duration: '2 min · Room', checkpoint: 'S / M / XL matched', title: 'Probe Depth Calibration', desc: 'Our elastography team checks body habitus and skin-to-capsule depth to match the calibrated S, M, or high-BMI XL transducer.', iconKey: 'shield' },
  { step: 'Step 4', duration: '2 min · Couch', checkpoint: 'Relaxed breathing', title: 'Comfortable Positioning', desc: 'Lie comfortably on your back with your right arm raised behind your head to gently open the lower right intercostal rib space.', iconKey: 'droplets' },
  { step: 'Step 5', duration: '5 min · Capture', checkpoint: '≥10 valid kPa shots', title: 'Painless Shear-Wave Scan', desc: 'Warm gel is applied and the probe sends gentle, barely felt vibration pulses through the skin — zero pain, needles, or radiation.', iconKey: 'scan' },
  { step: 'Step 6', duration: '3 min · Optional', checkpoint: '100 Hz SSM / CAP™', title: 'CAP™ Fat & Spleen SSM', desc: 'Simultaneously records CAP™ fatty liver score (dB/m) and, when ordered, switches to the left rib space for 100 Hz spleen stiffness.', iconKey: 'activity' },
  { step: 'Step 7', duration: '2 min · QA', checkpoint: 'IQR/Median ≤ 30%', title: 'Automated Quality Check', desc: 'Validates ≥10 consistent readings with IQR/median ≤30% and compares directly against your previous visit using matched probe depth.', iconKey: 'check' },
  { step: 'Step 8', duration: 'Same Day (2 hrs)', checkpoint: 'WhatsApp PDF + Print', title: 'MD Report & Trend Chart', desc: 'Receive color-coded F0–F4 fibrosis & S0–S3 steatosis staging signed by Dr. Prathibha Patil, ready to share with your physician.', iconKey: 'stethoscope' },
];

export const LIVER_RESULTS_GUIDE: LiverResultGuideItem[] = [
  { status: 'F0–F1 Minimal / Normal (<7.0 kPa)', badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200', dotClass: 'bg-emerald-500', topBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500', scoreTag: 'Low Fibrosis Risk · CAP S0–S1', nextStep: 'Lifestyle optimization & routine periodic check', footerToneClass: 'text-emerald-800 bg-emerald-50/70 border-emerald-100', meaning: 'Liver tissue is soft and supple with absent or minimal scarring. Focus on balanced diet, regular exercise, metabolic health, and repeat screening only as advised by your doctor.' },
  { status: 'F2–F3 Moderate–Severe (7.0–12.5 kPa)', badgeClass: 'bg-amber-100 text-amber-900 border-amber-200', dotClass: 'bg-amber-500', topBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500', scoreTag: 'Actionable Fibrosis · Monitor Close', nextStep: 'Reversible window with hepatology follow-up', footerToneClass: 'text-amber-900 bg-amber-50/70 border-amber-100', meaning: 'Significant liver stiffness warrants targeted physician management (weight loss, diabetes control, antiviral HBV/HCV therapy, or alcohol cessation) and repeat tracking every 6–12 months.' },
  { status: 'F4 / cACLD Risk (>12.5 kPa)', badgeClass: 'bg-rose-100 text-rose-900 border-rose-200', dotClass: 'bg-rose-500', topBarClass: 'bg-gradient-to-r from-rose-500 to-pink-500', scoreTag: 'Baveno VII · Pair w/ Spleen SSM', nextStep: 'Specialist hepatology & portal pressure care', footerToneClass: 'text-rose-800 bg-rose-50/70 border-rose-100', meaning: 'Elevated stiffness suggests advanced scarring or compensated cirrhosis risk. Pairing with 100 Hz Spleen Stiffness (SSM) and platelet count helps assess CSPH and variceal surveillance needs.' },
];

export const LIVER_REPORT_DELIVERABLES: LiverReportDeliverable[] = [
  { title: '1. Stiffness (kPa) & F0–F4 Grade', desc: 'Median shear-wave velocity converted to kilopascals with etiology-contextual staging reference' },
  { title: '2. CAP™ Fat Score (dB/m · S0–S3)', desc: 'Objective non-invasive hepatic steatosis quantification tracking fatty liver reduction over time' },
  { title: '3. Reliability & Probe QA Log', desc: 'Documented ≥10 valid shots, IQR/median %, success rate & exact S/M/XL transducer used' },
  { title: '4. MD Radiologist Clinical Summary', desc: 'Signed interpretation with Baveno VII / EASL context ready for WhatsApp & physician review' },
];

export const LIVER_SAFETY_DISCLOSURE_ITEMS: LiverSafetyChecklistItem[] = [
  { id: 'light-fasting', tag: 'Core Prep', shortLabel: '3 hr light fast confirmed (water OK)', text: 'No food, milk, chai, coffee, or soda for 3 hours (3–4 hours for Spleen Stiffness SSM) so digestion does not inflate kPa values.' },
  { id: 'diabetes-metabolic', tag: 'Metabolic', shortLabel: 'Type 2 Diabetes / Insulin timing', text: 'Early morning fasting slots (7:30–9:30 AM) keep sugar control safe while combining with LFT or metabolic reviews.' },
  { id: 'xl-probe-check', tag: 'Probe Fit', shortLabel: 'Higher BMI / request XL probe', text: 'Alert our desk so the calibrated XL transducer (>25 mm capsule depth) is pre-staged for accurate, low-IQR readings.' },
  { id: 'prior-reports', tag: 'Baseline', shortLabel: 'Prior LFT, USG, HBV/HCV or FibroScan®', text: 'Previous reports allow side-by-side stiffness regression charts using matched M or XL probe depth.' },
  { id: 'ascites-flare', tag: 'Clinical Alert', shortLabel: 'Known ascites / severe jaundice / flare', text: 'Let our radiologist know ahead of time if you have abdominal fluid or acute inflammation that affects transient elastography.' },
  { id: 'alcohol-exercise', tag: 'Accuracy', shortLabel: 'No alcohol / heavy workout (24 hrs)', text: 'Pausing alcohol and intense upper-body exercise for 24 hours prevents transient congestion from artificially raising stiffness.' },
];

export const LIVER_PREP_PROFILES: LiverPrepProfile[] = [
  { id: 'standard', label: 'Standard FibroScan®', presetIds: ['light-fasting', 'prior-reports', 'alcohol-exercise'], rules: ['3 hr Light Fast', 'Plain Water OK', 'Loose Top', '10–15 Min Visit'], defaultProcedure: 'FibroScan Test', guidanceNote: 'Routine VCTE liver stiffness and CAP™ steatosis assessment requires only a brief 3-hour fast with zero recovery wait afterwards.' },
  { id: 'masld-xl', label: 'MASLD / XL Probe', presetIds: ['light-fasting', 'diabetes-metabolic', 'xl-probe-check', 'prior-reports'], rules: ['3 hr Fast', 'XL Transducer', 'Diabetic Slot OK', 'CAP™ Fat Grade'], defaultProcedure: 'Liver Fibrosis Assessment in Type 2 Diabetes', guidanceNote: 'Patients with MASLD, Type 2 Diabetes, or higher BMI benefit from our calibrated XL probe preventing invalid readings or false stiffness elevations.' },
  { id: 'spleen-ssm', label: 'Cirrhosis / Spleen SSM', presetIds: ['light-fasting', 'prior-reports', 'ascites-flare'], rules: ['3–4 hr Fast', '100 Hz Spleen Probe', 'Bring Platelets', 'Baveno VII Context'], defaultProcedure: 'Spleen Stiffness Measurement', guidanceNote: 'Dual-organ liver + spleen elastography (100 Hz SSM) pairs best with recent platelet count, prior ultrasound, and endoscopy notes.' },
];

export const LIVER_BASE_FAQS: LiverFaqItem[] = [
  { topic: 'Stiffness & Scores', keyTakeaway: 'Two Scores in 10 Min: kPa (Scarring) + CAP™ dB/m (Fat)', question: 'What do FibroScan® kPa (fibrosis) and CAP™ dB/m (fatty liver) scores mean?', answer: 'FibroScan® measures two numbers simultaneously: Liver Stiffness in kilopascals (kPa) indicating scarring/fibrosis (typically <7.0 kPa = F0–F1 minimal/none, 7.0–9.5 kPa = F2 moderate, 9.5–12.5 kPa = F3 severe, >12.5 kPa = F4 cirrhosis — exact cutoffs vary by cause), and CAP™ in dB/m measuring hepatic fat (S0 <248, S1 248–267, S2 268–279, S3 ≥280 dB/m). Your physician interprets both alongside LFT and clinical history.' },
  { topic: 'Cost & Rates', keyTakeaway: '₹5,500 – ₹9,500 · All 107 Verified Protocols', question: 'What is the price of FibroScan® and Liver Elastography tests at Henotic Diagnostics?', answer: 'All 107 verified Liver & FibroScan® elastography tariffs fall transparently between ₹5,500 and ₹9,500: ₹5,500 for follow-up liver elastography; ₹7,500 for standard VCTE, FibroScan®, CAP™ steatosis, fatty liver, cirrhosis, obesity, and baseline portal assessments; ₹8,000 for Type 2 diabetes, HBV/HCV, autoimmune, PSC, pediatric, variceal, and post-transplant monitoring protocols; ₹8,500 for alcohol-related liver fibrosis assessment; and ₹9,500 for MASLD/MASH, cACLD, PBC, cholestatic, and dual-organ 100 Hz Spleen Stiffness (SSM) / CSPH risk stratification. Zero hidden fees.' },
  { topic: 'Pain & Safety', keyTakeaway: 'Zero Needles · Zero Dye · Zero Radiation', question: 'Is FibroScan® painful or does it use radiation or contrast dye?', answer: 'Not at all. FibroScan® is 100% painless, non-invasive, needle-free, contrast-free, and uses zero ionizing radiation. You lie comfortably on your back with your right arm raised while our operator places a warm gel-coated probe between your lower right ribs and sends gentle, barely noticeable shear-wave vibrations.' },
  { topic: 'Preparation', keyTakeaway: '3 Hr Light Fast (3–4 Hr for Spleen SSM) · Water OK', question: 'How should I prepare for a FibroScan® or Spleen Stiffness (SSM) test?', answer: 'Fast lightly for 3 hours before a standard FibroScan® (3–4 hours if adding 100 Hz Spleen Stiffness SSM). Plain water is always allowed; avoid meals, milk, chai, coffee, or soda so digestion does not falsely raise kPa readings. Skip alcohol and intense workouts for 24 hours prior, and wear a loose top.' },
  { topic: 'M vs XL Probe', keyTakeaway: 'Auto-Matched S / M / XL Across All Body Types', question: 'Why does Henotic offer S (Pediatric), M, and XL FibroScan® probes?', answer: 'Skin-to-liver capsule depth varies widely with age and body build. Pediatric patients need smaller S-probe spacing, standard builds use the M probe (≤25 mm depth), and higher BMI or wide intercostal spaces require the XL probe to prevent invalid shots and falsely elevated kPa values. Our system automatically selects the right calibrated probe for IQR/median ≤30% reliability.' },
  { topic: 'Spleen SSM', keyTakeaway: '100 Hz Baveno VII Dual-Organ Assessment', question: 'What is 100 Hz Spleen Stiffness Measurement (SSM) and who needs it?', answer: 'Dedicated 100 Hz Spleen Stiffness Measurement evaluates portal pressure non-invasively alongside liver stiffness. Under Baveno VII consensus guidelines, SSM helps hepatologists stratify Clinically Significant Portal Hypertension (CSPH) and high-risk esophageal varices in patients with cACLD or cirrhosis — potentially sparing unnecessary screening endoscopies.' },
  { topic: 'Reports', keyTakeaway: 'MD-Signed PDF & Print Ready in ~2 Hours', question: 'How fast will I receive my FibroScan® or Liver Elastography report?', answer: 'Every FibroScan® VCTE, CAP™, and Spleen Stiffness report is reviewed by our Senior Consultant Radiologist and delivered via WhatsApp PDF and printed copy within approximately 2 hours on the same day, complete with reliability metrics (IQR/median %) and staging charts.' },
  { topic: 'Biopsy', keyTakeaway: 'Safely Avoids Biopsy in Most MASLD & HBV/HCV Cases', question: 'Can FibroScan® replace a liver biopsy?', answer: 'For the vast majority of patients with fatty liver (MASLD/MASH), alcohol-related liver disease, or Hepatitis B/C staging, FibroScan® safely avoids invasive liver biopsy and allows painless repeat tracking every 6–12 months to monitor fibrosis regression. Biopsy is reserved only for rare indeterminate or autoimmune overlap cases.' },
];

export const LIVER_REFERENCES: LiverReferenceItem[] = [
  { orgTag: 'EASL', year: '2024', domain: 'MASLD Guidelines', accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500', badgeToneClass: 'bg-purple-50 text-purple-900 border-purple-200', label: 'EASL–EASD–EASO Clinical Practice Guidelines on MASLD', citation: 'Sequential FIB-4 + transient elastography (VCTE) risk stratification.', url: 'https://easl.eu/publications/clinical-practice-guidelines/' },
  { orgTag: 'AASLD', year: '2023', domain: 'Fibrosis Staging', accentBarClass: 'bg-gradient-to-r from-blue-600 to-cyan-500', badgeToneClass: 'bg-blue-50 text-blue-900 border-blue-200', label: 'AASLD Practice Guidance on NAFLD / MASLD Management', citation: 'Defines kPa cutoffs, serial monitoring intervals & metabolic screening.', url: 'https://www.aasld.org/practice-guidelines' },
  { orgTag: 'Baveno VII', year: 'Consensus', domain: 'Portal Htn & SSM', accentBarClass: 'bg-gradient-to-r from-rose-500 to-pink-500', badgeToneClass: 'bg-pink-50 text-rose-900 border-pink-200', label: 'Baveno VII Faculty Consensus — Portal Hypertension & cACLD', citation: 'Establishes Rule-of-5 liver kPa and 100 Hz Spleen Stiffness (SSM) thresholds.', url: 'https://www.journal-of-hepatology.eu/' },
  { orgTag: 'WFUMB', year: '2024', domain: 'Quality Criteria', accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500', badgeToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200', label: 'WFUMB Guidelines on Liver Ultrasound Elastography', citation: 'Requires ≥10 valid shots, fasting state & IQR/median ≤30% quality rule.', url: 'https://wfumb.info/guidelines/' },
  { orgTag: 'INASL', year: '2024', domain: 'India Consensus', accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500', badgeToneClass: 'bg-amber-50 text-amber-900 border-amber-200', label: 'INASL Consensus on Fatty Liver & Chronic Liver Disease', citation: 'Indian population context covering lean MASLD & viral hepatitis staging.', url: 'https://www.inasl.org.in/' },
  { orgTag: 'ICMR', year: '2023', domain: 'Viral Hepatitis', accentBarClass: 'bg-gradient-to-r from-indigo-600 to-blue-500', badgeToneClass: 'bg-indigo-50 text-indigo-900 border-indigo-200', label: 'ICMR National Viral Hepatitis Control & Testing Protocol', citation: 'Standardized HBV/HCV staging and longitudinal response follow-up.', url: 'https://www.icmr.gov.in/' },
];

export const LIVER_CROSS_ECOSYSTEM_HUBS = [
  { label: 'Ultrasound & Whole Abdomen', href: '/services/ultrasound-sonography/whole-abdomen-ultrasound', desc: 'Structural liver, gallbladder & spleen imaging' },
  { label: 'Liver Function Test (LFT)', href: '/services/pathology-lab-tests/liver-function-test', desc: 'SGOT, SGPT, Bilirubin, GGT & Albumin blood panel' },
  { label: 'Full Body Health Checkups', href: '/services/health-checkups/full-body-checkup', desc: 'Preventive diabetes, lipid & metabolic screening' },
  { label: 'MRI MRCP & Abdomen', href: '/services/mri-services/mri-mrcp', desc: 'Non-invasive biliary duct & lesion characterization' },
  { label: 'Abdomen CT Scan', href: '/services/ct-scans/ct-abdomen-pelvis', desc: 'Triphasic liver & focal mass evaluation' },
  { label: 'Online Payment (UPI / ICICI)', href: '/pay-online', desc: 'Transparent digital booking & instant receipt' },
] as const;

export const LIVER_APPOINTMENT_TIME_OPTIONS = [
  { value: 'Early Fasting Slot (07:30 AM – 09:30 AM)', short: 'Early Fasting' },
  { value: 'Morning Slot (09:30 AM – 12:00 PM)', short: 'Morning' },
  { value: 'Midday Slot (12:00 PM – 03:00 PM)', short: 'Midday' },
  { value: 'Afternoon Slot (03:00 PM – 06:00 PM)', short: 'Afternoon' },
  { value: 'Evening Slot (06:00 PM – 08:30 PM)', short: 'Evening' },
] as const;

export const LIVER_POPULAR_QUOTE_CHIPS = [
  { label: 'FibroScan Test', name: 'FibroScan Test' },
  { label: 'Fatty Liver', name: 'Fatty Liver Assessment' },
  { label: 'MASLD Assessment', name: 'MASLD Assessment' },
  { label: 'Spleen Stiffness', name: 'Spleen Stiffness Measurement' },
  { label: 'Cirrhosis Scan', name: 'Liver Cirrhosis Assessment' },
  { label: 'Hepatitis B Fibrosis', name: 'Hepatitis B-Related Liver Fibrosis Assessment' },
] as const;

export const LIVER_BOOKING_NOTE_CHIPS = [
  '3-Hr Fast Confirmed',
  'Type 2 Diabetes / MASLD',
  'High BMI (XL Probe)',
  'Prior LFT / USG Ready',
  'Hepatitis B / C Follow-Up',
] as const;

export const LIVER_SERVICE_AREAS = [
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
  'Baner, Pune',
  'Wakad, Pune',
] as const;
