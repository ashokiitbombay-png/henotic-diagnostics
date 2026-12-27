import type {
  PetCtAwardItem,
  PetCtCategoryKey,
  PetCtCertificateItem,
  PetCtClinicalLeader,
  PetCtComparisonRow,
  PetCtCrossEcosystemHub,
  PetCtFacilityItem,
  PetCtFaq,
  PetCtPrepProfile,
  PetCtPrerequisite,
  PetCtProcessStep,
  PetCtReferenceItem,
  PetCtReportDeliverable,
  PetCtResultGuideItem,
  PetCtSafetyItem,
  PetCtScanSpec,
  PetCtSerpImage,
  PetCtSuiteCard,
  PetCtTestimonialItem,
  PetCtTracerKind,
} from './types';

export const PET_CT_PHONE_DISPLAY = '08879327184';
export const PET_CT_PHONE_HREF = 'tel:08879327184';
export const PET_CT_WHATSAPP_NUMBER = '918879327184';
export const PET_CT_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const PET_CT_GBP_PROFILE_URL =
  'https://www.google.com/search?q=Henotic+Diagnostics+Kharghar';
export const PET_CT_EXACT_SPECTRUM_CSS =
  'linear-gradient(90deg, #6c6cf6 0%, #9f68c8 35%, #e7569b 70%, #f59e0b 100%)';

const CDN = 'https://cdn.henoticdiagnostics.com';

/**
 * 100% CDN-hosted verified HTTP 200 images on cdn.henoticdiagnostics.com.
 */
export const PET_CT_IMAGES = {
  heroPetSuite: `${CDN}/PET%20SCAN/HERO/pet-ct-scan-pet-ct-imaging-hero-henotic-diagnostics-mobile-with-bg.webp`,
  suiteFdg: `${CDN}/PET%20SCAN/CONTENT/whole-body-oncology-fdg-pet-ct-scan-henotic-diagnostics-mobile-no-bg.webp`,
  suitePsma: `${CDN}/PET%20SCAN/CONTENT/psma-prostate-molecular-pet-ct-scan-henotic-diagnostics-mobile-no-bg.webp`,
  suiteDota: `${CDN}/PET%20SCAN/CONTENT/dotanoc-fapi-targeted-tracers-pet-imaging-henotic-diagnostics-mobile-no-bg.webp`,
  suiteBrainCardiac: `${CDN}/PET%20SCAN/CONTENT/brain-cardiac-metabolic-pet-ct-scan-henotic-diagnostics-mobile-no-bg.webp`,
  mainEntrance: `${CDN}/Trust%20Signal/henotic-diagnostics-main-entrance_hero.webp`,
  receptionLounge: `${CDN}/Trust%20Signal/henotic-diagnostics-reception-waiting-area_hero.webp`,
  glucoseHotLab: `${CDN}/PET%20SCAN/CONTENT/pet-ct-glucose-screening-laboratory-henotic-diagnostics-mobile-with-bg.webp`,
  uptakeSuite: `${CDN}/PET%20SCAN/CONTENT/private-shielded-pet-uptake-suite-henotic-diagnostics-mobile-with-bg.webp`,
  tofSuite: `${CDN}/PET%20SCAN/CONTENT/digital-tof-pet-ct-imaging-suite-henotic-diagnostics-mobile-with-bg.webp`,
  fusionReview: `${CDN}/PET%20SCAN/CONTENT/nuclear-medicine-3d-fusion-review-henotic-diagnostics-mobile-with-bg.webp`,
  googleWordmark: `${CDN}/Google%20Trust%20Symbols/Google-name.webp`,
  googleGBadge: `${CDN}/Google%20Trust%20Symbols/google-g-logo.webp`,
  drPrathibha: `${CDN}/Leadership/dr-pratibha-patil-radiologist.webp`,
  drAmulya: `${CDN}/Leadership/dr.amulya-patil.webp`,
} as const;

export function toAbsolutePetCtImageUrl(url: string): string {
  if (!url) return PET_CT_IMAGES.tofSuite;
  if (url.startsWith('https://') || url.startsWith('http://')) return url;
  return `https://www.henoticdiagnostics.com${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * Default 3-image Google Organic SERP thumbnail trio (Kokilaben reference layout).
 */
export const PET_CT_DEFAULT_SERP_TRIO: [PetCtSerpImage, PetCtSerpImage, PetCtSerpImage] = [
  {
    url: PET_CT_IMAGES.tofSuite,
    alt: 'Wide-bore Digital Time-of-Flight (ToF) PET-CT imaging suite at Henotic Diagnostics',
    title: 'Digital ToF PET-CT Imaging Suite — Henotic Diagnostics',
    caption: 'Digital ToF PET-CT wide-bore suite for oncology, PSMA, DOTANOC & FAPI imaging.',
    width: 1200,
    height: 675,
  },
  {
    url: PET_CT_IMAGES.uptakeSuite,
    alt: 'Private lead-shielded PET-CT radiotracer uptake recliner suite at Henotic Diagnostics',
    title: 'Private Shielded PET Uptake Suite — Henotic Diagnostics',
    caption: 'Warm dimmed private uptake suites ensuring calm resting tracer biodistribution.',
    width: 1200,
    height: 675,
  },
  {
    url: PET_CT_IMAGES.fusionReview,
    alt: 'Nuclear medicine specialist reviewing fused 3D PET-CT MIP and SUVmax workstation images',
    title: '3D MIP Fusion & SUVmax Workstation — Henotic Diagnostics',
    caption: 'Dual-specialist MD review with SUVmax, Deauville, miTNM & Krenning quantification.',
    width: 1200,
    height: 675,
  },
];

export const PET_CT_DIRECTORY_CATEGORIES: Array<'All' | PetCtCategoryKey> = [
  'All',
  'Whole-Body & Oncology FDG',
  'PSMA & Prostate PET-CT',
  'DOTANOC & Targeted Tracers',
  'Brain & Cardiac PET-CT',
  'Nuclear Medicine & SPECT Gamma',
];

export const PET_CT_TRACER_FILTER_OPTIONS: Array<{ value: 'All' | PetCtTracerKind; label: string }> = [
  { value: 'All', label: 'All Tracers' },
  { value: '18F-FDG (Metabolic)', label: '18F-FDG' },
  { value: '68Ga / 18F-PSMA', label: 'PSMA' },
  { value: '68Ga-DOTA / NET', label: 'DOTA / NET' },
  { value: '68Ga-FAPI / Novel', label: 'FAPI / Novel' },
  { value: 'FDOPA / FET / Amyloid', label: 'FDOPA / FET' },
  { value: 'Contrast PET-CT', label: 'Contrast' },
  { value: 'Gamma / SPECT (Tc-99m / I-131)', label: 'SPECT / Gamma' },
];

export const PET_CT_SERVICE_AREAS = [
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

export const PET_CT_APPOINTMENT_TIME_OPTIONS = [
  { value: 'Early Morning Batch (07:30 AM – 09:30 AM)', short: 'Early Batch' },
  { value: 'Morning Batch (09:30 AM – 12:00 PM)', short: 'Morning' },
  { value: 'Midday Batch (12:00 PM – 03:00 PM)', short: 'Midday' },
  { value: 'Afternoon Batch (03:00 PM – 05:30 PM)', short: 'Afternoon' },
  { value: 'Flexible / Next Tracer Batch', short: 'Flexible' },
] as const;

export const PET_CT_POPULAR_QUOTE_CHIPS = [
  { label: 'Whole-Body FDG', name: 'Whole-Body 18F-FDG PET-CT (Skull Base to Mid-Thigh)' },
  { label: 'FDG + Contrast', name: 'Whole-Body 18F-FDG PET-CT with Diagnostic IV Contrast (CECT)' },
  { label: '68Ga-PSMA', name: '68Ga-PSMA Whole-Body PET-CT (Prostate Cancer)' },
  { label: '68Ga-DOTANOC', name: '68Ga-DOTANOC Whole-Body PET-CT (Neuroendocrine Tumours)' },
  { label: '68Ga-FAPI', name: '68Ga-FAPI Whole-Body PET-CT (Pan-Tumour Fibroblast Imaging)' },
  { label: 'DTPA Renal', name: 'Tc-99m DTPA Renal Scan (Dynamic Renogram & Split Function)' },
] as const;

export const PET_CT_BOOKING_NOTE_CHIPS = [
  'Diabetes / Insulin',
  'Serum Creatinine Ready',
  'Prior PET-CT Films',
  'Need Fasting Guide',
  'Wheelchair Needed',
] as const;

export const PET_CT_QUICK_NAV_LINKS = [
  { href: '#pet-suites', label: '4 Suites' },
  { href: '#pet-scan-list', label: '63 Rates' },
  { href: '#pet-comparison', label: 'Compare' },
  { href: '#preparation', label: 'Prep & Safety' },
  { href: '#journey', label: '8-Step Process' },
  { href: '#cost', label: 'Quote' },
  { href: '#facility', label: 'Facility' },
  { href: '#medical-governance', label: 'Doctors' },
  { href: '#faq', label: 'FAQs' },
] as const;

export const PET_CT_SUITES: PetCtSuiteCard[] = [
  {
    id: 'fdg-oncology',
    badgeNumber: '1',
    topPillLabel: 'FLAGSHIP',
    discountBadge: '25% OFF',
    tags: ['18F-FDG', 'WHOLE-BODY', '4–6 HR FAST'],
    scansCountNumber: '20',
    scansCountUnit: 'Scans',
    filterKey: 'Whole-Body & Oncology FDG',
    title: 'Whole-Body & Oncology FDG PET-CT',
    subtitle:
      'Gold-standard 18F-FDG metabolic imaging for cancer staging, restaging, lymphoma Deauville response, multiple myeloma, RT planning, and fever of unknown origin.',
    primaryScanName: 'Whole-Body 18F-FDG PET-CT (Skull Base to Mid-Thigh)',
    imageUrl: PET_CT_IMAGES.suiteFdg,
    imageAlt: 'Whole-body 18F-FDG metabolic oncology PET-CT 3D visual at Henotic Diagnostics',
    uptakeWindow: '45–60 min uptake · ~2 hrs visit',
    prepShort: '4–6 hr fast · Sugar <180',
    prepSummary:
      'Strict 4–6 hour fast (plain water only), avoid heavy exercise for 24 hrs, and target fasting blood glucose < 150–180 mg/dL before tracer injection.',
    protocolNote:
      'Includes low-dose attenuation-correction CT or upgrade to full diagnostic IV contrast CT (CECT) when prescribed.',
    indication: 'Staging, Deauville, Myeloma & FUO',
    mrp: '24,000',
    offerPrice: '18,000',
    savings: '6,000',
    suiteRange: '₹18,000–₹30,000',
    popular: true,
    colHeaders: ['Oncology Protocol', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#ebe4ff] via-[#f3eeff] to-[#faf8ff]',
      accentBorder: 'border-purple-300/80',
      lineColor: '#7c3aed',
      ctaGradient:
        'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
    },
    parameters: [
      { param: 'Whole-Body 18F-FDG (Skull–Thigh)', detail: 'Low-dose CT included', price: 18000 },
      { param: 'Whole-Body FDG + IV Contrast', detail: 'Full diagnostic CECT fusion', price: 18500 },
      { param: 'Total-Body FDG (Vertex to Toe)', detail: 'Melanoma, sarcoma & myeloma', price: 18500 },
      { param: 'Lymphoma Deauville Response', detail: 'Interim / end-of-therapy 5-point', price: 20000 },
      { param: 'FUO / Vasculitis FDG PET-CT', detail: 'Persistent fever & occult infection', price: 20000 },
    ],
  },
  {
    id: 'psma-prostate',
    badgeNumber: '2',
    topPillLabel: 'THERANOSTICS',
    discountBadge: '21% OFF',
    tags: ['68Ga / 18F-PSMA', 'NO FAST', 'Lu-177'],
    scansCountNumber: '8',
    scansCountUnit: 'Scans',
    filterKey: 'PSMA & Prostate PET-CT',
    title: 'PSMA & Prostate Molecular PET-CT',
    subtitle:
      'Ultra-sensitive 68Ga-PSMA and low-urinary-excretion 18F-PSMA-1007 receptor imaging for high-risk prostate staging, rising PSA relapse, and Lu-177 eligibility.',
    primaryScanName: '68Ga-PSMA Whole-Body PET-CT (Prostate Cancer)',
    imageUrl: PET_CT_IMAGES.suitePsma,
    imageAlt: '68Ga-PSMA and 18F-PSMA-1007 prostate molecular PET-CT visual at Henotic Diagnostics',
    uptakeWindow: '45–120 min uptake · ~2.5 hrs visit',
    prepShort: 'No strict fast · Hydrate well',
    prepSummary:
      'Generally no strict fasting needed unless IV contrast CT is prescribed. Stay well hydrated and bring recent PSA trend & MRI/biopsy reports.',
    protocolNote:
      'Receptor-targeted imaging independent of blood glucose; delayed pelvic post-void views or IV contrast CECT available.',
    indication: 'Prostate Cancer, Rising PSA & Lu-177',
    mrp: '38,000',
    offerPrice: '30,000',
    savings: '8,000',
    suiteRange: '₹30,000–₹35,000',
    popular: false,
    colHeaders: ['PSMA Protocol', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#d8f3ea] via-[#e8f8f3] to-[#f7fcfa]',
      accentBorder: 'border-emerald-300/80',
      lineColor: '#0d9488',
      ctaGradient:
        'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
    },
    parameters: [
      { param: '68Ga-PSMA Whole-Body PET-CT', detail: 'Primary staging & metastasis', price: 30000 },
      { param: '18F-PSMA-1007 Whole-Body', detail: 'Low urinary bladder activity', price: 30000 },
      { param: 'Biochemical Recurrence (PSA)', detail: 'Local relapse & occult nodes', price: 30000 },
      { param: 'Lu-177 PSMA Eligibility', detail: 'Pre-radioligand receptor density', price: 30000 },
      { param: '68Ga-PSMA + Diagnostic CECT', detail: 'Fused IV contrast pelvic/body CT', price: 30000 },
    ],
  },
  {
    id: 'dota-targeted',
    badgeNumber: '3',
    topPillLabel: 'RECEPTOR',
    discountBadge: '19% OFF',
    tags: ['DOTANOC', 'FAPI', 'FDOPA / FES'],
    scansCountNumber: '12',
    scansCountUnit: 'Scans',
    filterKey: 'DOTANOC & Targeted Tracers',
    title: 'DOTANOC, FAPI & Targeted Tracers',
    subtitle:
      'Specialized somatostatin receptor (NET/PRRT), fibroblast-activated FAPI, oestrogen-receptor FES, bone NaF, parathyroid choline, CXCR4, and Exendin-4 scans.',
    primaryScanName: '68Ga-DOTANOC Whole-Body PET-CT (Neuroendocrine Tumours)',
    imageUrl: PET_CT_IMAGES.suiteDota,
    imageAlt: 'DOTANOC, DOTATATE and FAPI targeted molecular PET-CT visual at Henotic Diagnostics',
    uptakeWindow: '30–60 min uptake · Dedicated batch',
    prepShort: 'Confirm Octreotide gap',
    prepSummary:
      'Most receptor tracers need no strict fast unless paired with IV contrast CT. Confirm long-acting somatostatin injections with our desk beforehand.',
    protocolNote:
      'Scheduled on dedicated radiotracer synthesis batches. Octreotide/Sandostatin LAR washout timing verified prior to booking.',
    indication: 'NET / PRRT, GI, Bone & ER+ Breast',
    mrp: '43,000',
    offerPrice: '35,000',
    savings: '8,000',
    suiteRange: '₹25,000–₹45,000',
    popular: false,
    colHeaders: ['Targeted Tracer', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#fde2ee] via-[#fef0f6] to-[#fff9fc]',
      accentBorder: 'border-pink-300/80',
      lineColor: '#db2777',
      ctaGradient:
        'from-rose-700 via-pink-700 to-purple-800 hover:from-rose-800 hover:to-purple-900',
    },
    parameters: [
      { param: '68Ga-DOTANOC Whole-Body', detail: 'SSTR neuroendocrine staging', price: 35000 },
      { param: '68Ga-DOTATATE (PRRT Lu-177)', detail: 'SSTR2 therapy eligibility', price: 35000 },
      { param: '68Ga-FAPI Pan-Tumour', detail: 'GI, liver & peritoneal contrast', price: 35000 },
      { param: '18F-FDOPA Whole-Body', detail: 'Pheochromocytoma / MTC', price: 30000 },
      { param: '18F-NaF Whole-Body Bone', detail: 'Skeletal metastasis mapping', price: 25000 },
    ],
  },
  {
    id: 'brain-cardiac',
    badgeNumber: '4',
    topPillLabel: 'PHYSIOLOGY',
    discountBadge: '23% OFF',
    tags: ['BRAIN FDG', 'VIABILITY', 'SARCOID'],
    scansCountNumber: '10',
    scansCountUnit: 'Scans',
    filterKey: 'Brain & Cardiac PET-CT',
    title: 'Brain & Cardiac Metabolic PET-CT',
    subtitle:
      'Dedicated cerebral metabolism (dementia/epilepsy), amino-acid glioma (FET/FDOPA), amyloid plaque, myocardial viability, infective endocarditis, and sarcoidosis.',
    primaryScanName: '18F-FDG Brain Metabolism PET-CT (Dementia / Epilepsy)',
    imageUrl: PET_CT_IMAGES.suiteBrainCardiac,
    imageAlt: 'Brain and cardiac metabolic PET-CT imaging visual at Henotic Diagnostics',
    uptakeWindow: '20–60 min dark-room · ~2 hrs visit',
    prepShort: 'FDG fast / 24h Keto prep',
    prepSummary:
      '4–6 hr fast for brain FDG/FDOPA, glucose-insulin loading for viability, or 24-hr zero-carb high-fat diet for cardiac sarcoidosis and valve endocarditis.',
    protocolNote:
      'Includes quiet dimmed uptake suite for cerebral resting scans and dedicated ESC/polar-map myocardial reporting.',
    indication: 'Dementia, Epilepsy, Glioma & Heart',
    mrp: '26,000',
    offerPrice: '20,000',
    savings: '6,000',
    suiteRange: '₹20,000–₹35,000',
    popular: false,
    colHeaders: ['Neuro / Cardiac Study', 'Tariff (₹)'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#e0ecff] via-[#eef4ff] to-[#f8fbff]',
      accentBorder: 'border-blue-300/80',
      lineColor: '#2563eb',
      ctaGradient:
        'from-blue-700 via-indigo-700 to-slate-900 hover:from-blue-800 hover:to-slate-950',
    },
    parameters: [
      { param: '18F-FDG Brain Metabolism', detail: 'Dementia & refractory epilepsy', price: 20000 },
      { param: '18F-FDG Cardiac Viability', detail: 'Pre-CABG hibernating myocardium', price: 20000 },
      { param: 'Cardiac Sarcoidosis / Myocarditis', detail: '24-hr high-fat suppression prep', price: 20000 },
      { param: '18F-FDOPA Brain PET-CT', detail: 'Parkinsonism & glioma recurrence', price: 30000 },
      { param: '18F-FET Brain Tumour PET-CT', detail: 'Glioma progression vs radionecrosis', price: 35000 },
    ],
  },
];

export const PET_CT_COMPARISON_ROWS: PetCtComparisonRow[] = [
  { parameter: 'Primary Radiotracer Class', fdg: '18F-FDG', psma: '68Ga / 18F-PSMA', dota: 'DOTANOC / FAPI', neuro: 'FDG / FET / FDOPA' },
  { parameter: 'Blood-Glucose Dependent Uptake (<180 mg/dL)', fdg: 'included', psma: 'excluded', dota: 'excluded', neuro: 'FDG Only' },
  { parameter: 'Strict 4–6 Hr Fasting Required (Plain Scan)', fdg: 'included', psma: 'excluded', dota: 'FDOPA / Choline', neuro: 'FDG / Keto' },
  { parameter: 'Low-Dose Attenuation-Correction CT Included', fdg: 'included', psma: 'included', dota: 'included', neuro: 'included' },
  { parameter: 'Diagnostic IV Contrast CT (CECT) Upgrade Option', fdg: 'included', psma: 'included', dota: 'included', neuro: 'Protocol-guided' },
  { parameter: 'Quiet Resting Uptake Window', fdg: '45–60 min', psma: '45–120 min', dota: '30–60 min', neuro: '20–60 min' },
  { parameter: 'Typical Total Clinic Visit Duration', fdg: '2–2.5 hrs', psma: '2–3 hrs', dota: '2–2.5 hrs', neuro: '1.5–2 hrs' },
  { parameter: 'Theranostic / PRRT Lu-177 Eligibility Mapping', fdg: 'excluded', psma: 'included', dota: 'DOTATATE / DOTA', neuro: 'excluded' },
  { parameter: 'Quantitative SUVmax / Deauville / Z-Score Read', fdg: 'included', psma: 'miTNM / SUVmax', dota: 'Krenning / SUVmax', neuro: 'Z-score / Polar-map' },
  { parameter: 'Dedicated Synthesis Batch Coordination', fdg: 'Daily Batches', psma: 'Daily / Scheduled', dota: 'Batch Confirmed', neuro: 'Daily / Scheduled' },
];

export const PET_CT_PREREQUISITES: PetCtPrerequisite[] = [
  { req: "Doctor's Prescription", detail: 'Signed clinical requisition from your oncologist, urologist, neurologist, nephrologist, or cardiologist specifying the tracer and region.' },
  { req: 'Fasting Status', detail: '4–6 hrs strict fast (plain water only) for 18F-FDG, FDOPA, FET, HIDA, and Gastric Emptying; no strict fast for plain 68Ga-PSMA, DOTANOC, FAPI, DTPA, or Bone Scan.' },
  { req: 'Blood Glucose Control', detail: 'Fasting capillary glucose checked on arrival; target < 150–180 mg/dL for 18F-FDG scans (diabetic medication timing guided in advance).' },
  { req: 'Serum Creatinine (CECT Only)', detail: 'Recent Serum Creatinine / eGFR report mandatory only when diagnostic IV contrast-enhanced CT (CECT) is requested.' },
  { req: 'Prior Imaging & Biopsy', detail: 'Bring histopathology/IHC reports, PSA trend (for PSMA), and prior PET-CT/CT/MRI films or CDs for quantitative SUVmax comparison.' },
  { req: '24-Hr Activity & Diet Rule', detail: 'Avoid strenuous exercise and cold exposure for 24 hrs prior to FDG. Cardiac sarcoidosis/endocarditis needs a 24-hr high-fat zero-carb diet.' },
  { req: 'Recent Therapy Gap', detail: 'Share dates of latest chemotherapy, radiation, surgery, biopsy, G-CSF injections, or long-acting Octreotide/Sandostatin LAR.' },
  { req: 'Pregnancy & Breastfeeding', detail: 'Inform our nuclear medicine desk immediately if pregnant or breastfeeding for tailored ALARA safety counselling.' },
  { req: 'Attire & Jewellery', detail: 'Wear loose, warm, metal-free clothing and remove jewellery, belts, watches, and metallic accessories before scanning.' },
];

export const PET_CT_SCAN_SPECS: PetCtScanSpec[] = [
  { param: 'Scanner Technology', detail: 'Wide-Bore Digital Time-of-Flight (ToF) PET-CT & Dual-Head SPECT-CT' },
  { param: 'Tracer Isotopes', detail: '18F (~110m) · 68Ga (~68m) · Tc-99m (~6h) · I-131' },
  { param: 'Standard Uptake', detail: '45–60 min quiet rest (90–120 min for 18F-PSMA-1007)' },
  { param: 'Table Scan Time', detail: '15–25 minutes (non-invasive, calm breathing)' },
  { param: 'CT Fusion Included', detail: 'Low-dose attenuation CT (or diagnostic CECT upgrade)' },
  { param: 'Total Visit Time', detail: 'Typically 2 to 2.5 hours arrival to discharge' },
  { param: 'Report Delivery', detail: '24–48 hrs dual-specialist MD digital + film copy' },
];

export const PET_CT_PRE_SCAN_INSTRUCTIONS: string[] = [
  'Drink generous plain unflavoured water (no sugar, tea, coffee, milk, or juice) during your fasting window to aid tracer clearance.',
  'Diabetic patients should call our desk the day before to safely coordinate insulin or oral hypoglycaemic (Metformin) timing.',
  'Keep warm on arrival — cold exposure activates brown fat and can interfere with 18F-FDG neck and shoulder interpretation.',
  'Arrive 15 minutes before your confirmed tracer batch slot; short-lived isotopes decay rapidly and cannot be delayed indefinitely.',
  'Arrange an accompanying adult (avoid pregnant women or infants) if you feel weak, claustrophobic, or require mild sedation.',
  'After the scan, hydrate well and avoid prolonged close contact with pregnant women and infants for 6–12 hours as an ALARA precaution.',
];

export const PET_CT_PROCESS_STEPS: PetCtProcessStep[] = [
  { step: 'Step 1', duration: '5 min · Advance', checkpoint: 'Batch & fasting confirmed', title: 'Tracer Batch Booking', desc: 'Share your prescription so our desk assigns the exact radiotracer synthesis batch (FDG, PSMA, DOTANOC, FAPI, or Tc-99m gamma).', iconKey: 'calendar' },
  { step: 'Step 2', duration: '10 min · Arrival', checkpoint: 'Rx, films & Creatinine verified', title: 'Rx & Prior Scan Intake', desc: 'Verify fasting status, Serum Creatinine (if IV contrast), therapy history, and collect prior PET-CT/CT films for comparison.', iconKey: 'clipboard' },
  { step: 'Step 3', duration: '5–10 min', checkpoint: 'Target sugar < 180 mg/dL', title: 'Glucose & Weight Check', desc: 'Quick capillary blood-glucose clearance (<150–180 mg/dL for FDG) and accurate weight-calibrated ALARA dose calculation.', iconKey: 'droplets' },
  { step: 'Step 4', duration: '5 min · Hot-Lab', checkpoint: 'Painless IV trace dose', title: 'Radiotracer Injection', desc: 'Painless intravenous placement of a trace diagnostic radiotracer dose inside our AERB-aligned hot-lab preparation bay.', iconKey: 'shield' },
  { step: 'Step 5', duration: '45–60 min', checkpoint: 'Private warm recliner suite', title: 'Quiet Shielded Uptake', desc: 'Rest silently for 45–60 min in a private, dimly lit warm recliner suite so the tracer concentrates cleanly in target tissues.', iconKey: 'clock' },
  { step: 'Step 6', duration: '15–25 min', checkpoint: 'Calm wide-bore gantry', title: 'Digital ToF PET-CT Scan', desc: 'Calm 15–25 min wide-bore scan capturing whole-body PET metabolism fused with low-dose CT (or diagnostic CECT when ordered).', iconKey: 'scan' },
  { step: 'Step 7', duration: 'Post-Scan QC', checkpoint: 'Deauville / miTNM / Krenning', title: '3D MIP Fusion & SUVmax', desc: 'Reconstruct fused whole-body MIP, axial PET-CT, renogram curves, and quantitative SUVmax / Deauville / Krenning / miTNM measurements.', iconKey: 'activity' },
  { step: 'Step 8', duration: '24–48 hrs', checkpoint: 'Signed PDF + DICOM + film', title: 'MD Report & Film Handover', desc: 'Dual-specialist signed report, comparison delta, and digital DICOM/PDF delivered within 24–48 hours for oncology review.', iconKey: 'stethoscope' },
];

export const PET_CT_RESULTS_GUIDE: PetCtResultGuideItem[] = [
  {
    status: 'Complete Metabolic Response',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    dotClass: 'bg-emerald-500',
    topBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    scoreTag: 'Deauville 1–2 · Stable Baseline',
    nextStep: 'Routine oncology surveillance as advised',
    footerToneClass: 'text-emerald-800 bg-emerald-50/70 border-emerald-100',
    meaning:
      'No abnormal hypermetabolic or receptor-avid foci detected above physiological background (e.g., Deauville score 1–2 in lymphoma or stable post-therapy baseline). Indicates favourable treatment response.',
  },
  {
    status: 'Active Hypermetabolic / Avid Focus',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
    dotClass: 'bg-rose-500',
    topBarClass: 'bg-gradient-to-r from-rose-500 to-pink-500',
    scoreTag: 'SUVmax Delta · Staging / PRRT',
    nextStep: 'Guides biopsy, RT, surgery or Lu-177 PRRT',
    footerToneClass: 'text-rose-800 bg-rose-50/70 border-rose-100',
    meaning:
      'Increased FDG glucose uptake or PSMA/SSTR/FAPI receptor expression quantified via SUVmax delta relative to prior scans. Guides staging, biopsy targeting, surgery, radiotherapy, or Lu-177 PRRT.',
  },
  {
    status: 'Indeterminate / Inflammatory Uptake',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    dotClass: 'bg-amber-500',
    topBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    scoreTag: 'Dual-Time-Point · Correlation',
    nextStep: 'Clarified via clinical history or delayed view',
    footerToneClass: 'text-amber-900 bg-amber-50/70 border-amber-100',
    meaning:
      'Mild or equivocal uptake potentially linked to infection, granuloma, tuberculosis, post-surgical healing, or recent chemotherapy/radiation. Dual-time-point views or clinical correlation clarify findings.',
  },
];

export const PET_CT_REPORT_DELIVERABLES: PetCtReportDeliverable[] = [
  { title: '1. Fused 3D MIP & Axial Plates', desc: 'High-resolution whole-body maximum intensity projection & fused CT slices' },
  { title: '2. Quantitative Scoring', desc: 'SUVmax, Deauville 5-point, miTNM / PSMA-RADS, Krenning, or split GFR %' },
  { title: '3. Prior-Scan Delta Review', desc: 'Side-by-side metabolic progression or response compared to older scans' },
  { title: '4. Dual-Specialist Sign-Off', desc: 'Verified cross-sectional radiology & nuclear medicine reporting' },
];

export const PET_CT_SAFETY_DISCLOSURE_ITEMS: PetCtSafetyItem[] = [
  { id: 'fdg-fasting', tag: 'FDG Core', shortLabel: '4–6 hr fasting & plain water (FDG)', text: 'Confirming 4–6 hour strict fast from food, juice, tea/coffee, milk and sugar candies (plain water allowed) for FDG PET-CT.' },
  { id: 'diabetes-glucose', tag: 'Glucose', shortLabel: 'Diabetes / Insulin / Metformin (<180 mg/dL)', text: 'Diabetes history, insulin timing or Metformin use — blood glucose must be controlled (< 150–180 mg/dL) for optimal FDG uptake.' },
  { id: 'exercise-cold', tag: '24 hr Rule', shortLabel: 'Avoid exercise & cold 24 hrs prior', text: 'Avoiding strenuous workouts, running and cold exposure for 24 hrs prior to prevent brown-fat and muscle tracer uptake.' },
  { id: 'kidney-creatinine', tag: 'IV Contrast', shortLabel: 'Serum Creatinine / eGFR (if contrast CT)', text: 'Recent Serum Creatinine report required when diagnostic IV contrast-enhanced PET-CT (CECT) is prescribed.' },
  { id: 'pregnancy-breastfeeding', tag: 'Safety Alert', shortLabel: 'Pregnancy or breastfeeding disclosure', text: 'Possible pregnancy or breastfeeding — nuclear medicine tracers require advance safety counselling and temporary spacing.' },
  { id: 'recent-therapy', tag: 'Therapy Gap', shortLabel: 'Recent chemo / radiation / surgery / G-CSF', text: 'Timing of recent chemotherapy, radiation, biopsy, surgery, G-CSF injections or octreotide/somatostatin therapy to avoid false positives.' },
];

export const PET_CT_PREP_PROFILES: PetCtPrepProfile[] = [
  {
    id: 'fdg',
    label: '18F-FDG Oncology',
    presetIds: ['fdg-fasting', 'diabetes-glucose', 'exercise-cold'],
    rules: ['4–6 hr Fast', 'Sugar < 180 mg/dL', '24 hr No Exercise', 'Plain Water OK'],
    defaultScan: 'Whole-Body 18F-FDG PET-CT (Skull Base to Mid-Thigh)',
    guidanceNote: 'Standard 18F-FDG metabolic studies require 4–6 hrs strict fasting from calories/caffeine with generous plain unflavoured water.',
  },
  {
    id: 'targeted',
    label: 'PSMA / DOTANOC',
    presetIds: ['kidney-creatinine', 'recent-therapy'],
    rules: ['No Strict Fast', 'Hydrate Well', 'Creatinine (if CECT)', 'Note Octreotide Gap'],
    defaultScan: '68Ga-PSMA Whole-Body PET-CT (Prostate Cancer)',
    guidanceNote: '68Ga-PSMA, 18F-PSMA-1007, 68Ga-DOTANOC & 68Ga-FAPI generally do not need fasting unless fused with diagnostic IV contrast CT.',
  },
  {
    id: 'keto',
    label: 'Cardiac Keto Prep',
    presetIds: ['fdg-fasting', 'diabetes-glucose', 'exercise-cold', 'recent-therapy'],
    rules: ['24 hr High-Fat Zero-Carb', '12 hr Overnight Fast', 'Zero Sugar / Caffeine', 'Plain Water Only'],
    defaultScan: '18F-FDG Cardiac Sarcoidosis / Myocarditis PET-CT (High-Fat Prep)',
    guidanceNote: 'Cardiac Sarcoidosis & Infective Endocarditis require 24-hr strict high-fat, zero-carb myocardial suppression diet followed by a 12-hr overnight fast.',
  },
  {
    id: 'nuclear',
    label: 'SPECT / Renal / Thyroid',
    presetIds: ['pregnancy-breastfeeding'],
    rules: ['Hydrate Well (DTPA/Bone)', 'Stop Caffeine (MPI)', 'Check Thyroid Meds', 'No Contrast Dye Needed'],
    defaultScan: 'Tc-99m DTPA Renal Scan (Dynamic Renogram & Split Function)',
    guidanceNote: 'Most Tc-99m gamma scans (DTPA, EC, MAG3, Bone, Parathyroid) need zero fasting and generous oral hydration; HIDA and Gastric Emptying require 4–8 hr fasting.',
  },
];

export const PET_CT_FACILITY_GALLERY: PetCtFacilityItem[] = [
  {
    title: 'Henotic Diagnostics Main Entrance',
    subtitle: 'Step-free arrival and priority oncology check-in at Sector 15, Kharghar',
    tag: '01 · Main Entrance',
    zone: 'Main Entrance',
    highlight: 'Step-free ground access',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    durationTag: 'Arrival',
    image: PET_CT_IMAGES.mainEntrance,
    alt: 'Henotic Diagnostics main entrance in Kharghar, Navi Mumbai',
    objectPosition: 'object-center',
  },
  {
    title: 'Reception Desk & Check-In Lounge',
    subtitle: 'Prescription verification, fasting intake, prior scan & Serum Creatinine review',
    tag: '02 · Reception Desk',
    zone: 'Reception Desk',
    highlight: 'Priority oncology check-in',
    accentBarClass: 'bg-gradient-to-r from-indigo-500 to-blue-500',
    durationTag: '10–15 min',
    image: PET_CT_IMAGES.receptionLounge,
    alt: 'Henotic Diagnostics reception desk and patient waiting lounge',
    objectPosition: 'object-center',
  },
  {
    title: 'Glucose Screening & Hot-Lab Prep Bay',
    subtitle: 'AERB-aligned capillary glucose clearance and weight-calibrated IV dosing',
    tag: '03 · Hot-Lab Prep',
    zone: 'Hot-Lab Prep',
    highlight: 'Calibrated dose & sugar check',
    accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    durationTag: '10 min',
    image: PET_CT_IMAGES.glucoseHotLab,
    alt: 'Nuclear medicine blood-glucose screening and radiotracer preparation bay',
    objectPosition: 'object-center',
  },
  {
    title: 'Private Shielded Uptake Suite',
    subtitle: 'Serene, dimly lit lead-shielded recliner room for quiet tracer uptake',
    tag: '04 · Uptake Suite',
    zone: 'Uptake Suite',
    highlight: 'Warm dimmed lead-lined room',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    durationTag: '45–60 min',
    image: PET_CT_IMAGES.uptakeSuite,
    alt: 'Private shielded PET-CT radiotracer uptake suite with ergonomic recliner',
    objectPosition: 'object-center',
  },
  {
    title: 'Digital ToF PET-CT Imaging Suite',
    subtitle: 'Wide-bore Digital Time-of-Flight gantry for high sensitivity & low tracer dose',
    tag: '05 · PET-CT Suite',
    zone: 'PET-CT Suite',
    highlight: 'Wide-bore low-dose ToF gantry',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-pink-500',
    durationTag: '15–25 min',
    image: PET_CT_IMAGES.tofSuite,
    alt: 'Digital Time-of-Flight wide-bore PET-CT imaging suite',
    objectPosition: 'object-center',
  },
  {
    title: 'Nuclear Medicine 3D Fusion Review',
    subtitle: 'Dual-monitor workstations for fused whole-body MIP, axial PET-CT & SUVmax',
    tag: '06 · 3D Fusion Review',
    zone: '3D Fusion Review',
    highlight: 'Dual-MD SUVmax & MIP review',
    accentBarClass: 'bg-gradient-to-r from-indigo-600 to-emerald-500',
    durationTag: '24–48 hrs',
    image: PET_CT_IMAGES.fusionReview,
    alt: 'Specialist reviewing fused 3D PET-CT MIP and axial scans on diagnostic monitors',
    objectPosition: 'object-[50%_58%]',
  },
];

export const PET_CT_CLINICAL_LEADERSHIP: PetCtClinicalLeader[] = [
  {
    name: 'Dr. Prathibha Patil',
    role: 'Senior Consultant Radiologist',
    tenureBadge: 'MMC Reg · Est. 1989',
    governancePillar: 'Oncology Governance & Structured Reporting',
    accentBarClass: 'bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB, FRCR (UK)',
    registration: '61719 Maharashtra Medical Council, 1989',
    bio: 'Senior Consultant Radiologist leading cross-sectional PET-CT correlation, institutional imaging governance, and structured oncological reporting discipline aligned with NABL, CAP and ISO standards.',
    image: PET_CT_IMAGES.drPrathibha,
    focus: ['Cross-Sectional PET-CT', 'Oncology Governance', 'Structured Reporting'],
  },
  {
    name: 'Dr. Amulya Patil',
    role: 'Consultant Radiologist',
    tenureBadge: 'MMC Reg · Est. 2010',
    governancePillar: 'Fusion CT, Contrast & ALARA Oversight',
    accentBarClass: 'bg-gradient-to-r from-indigo-600 via-purple-500 to-emerald-500',
    degrees: 'MBBS, MD (Radiodiagnosis), DNB – Radiology',
    registration: '2010/01/0129 Maharashtra Medical Council, 2010',
    bio: 'Consultant Radiologist overseeing diagnostic CT attenuation-fusion protocols, iodinated contrast renal safety screening, ALARA radiation optimisation, and compassionate patient preparation workflows.',
    image: PET_CT_IMAGES.drAmulya,
    focus: ['Diagnostic Fusion CT', 'ALARA & Contrast Safety', 'Protocol Optimisation'],
  },
];

export const PET_CT_CERTIFICATES_DATA: PetCtCertificateItem[] = [
  {
    id: 'nabl',
    name: 'NABL Certified',
    authority: 'National Accreditation Board for Testing and Calibration Laboratories',
    code: 'ISO 15189',
    scopeTag: 'Calibrated Traceability',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    badgeToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    logo: `${CDN}/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp`,
    certImage: `${CDN}/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp`,
    desc: 'Institutional quality governance reflecting adherence to structured ISO 15189 medical diagnostic standards and calibrated traceability.',
  },
  {
    id: 'cap',
    name: 'CAP Accredited Standards',
    authority: 'College of American Pathologists Guidelines',
    code: 'CAP QA',
    scopeTag: 'Oncology Safety Framework',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    badgeToneClass: 'bg-purple-50 text-purple-900 border-purple-200',
    logo: `${CDN}/Accreditation%20Logos/cap-accredidation-logo.webp`,
    certImage: `${CDN}/Certificates/Certificates_henotic-diagnostics-cap-certified.webp`,
    desc: 'International clinical quality framework supporting oncology safety, structured documentation, and diagnostic reliability.',
  },
  {
    id: 'iso',
    name: 'ISO Certified Quality',
    authority: 'International Organization for Standardization',
    code: 'ISO QMS',
    scopeTag: 'Tracer & Digital Workflow',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-indigo-500',
    badgeToneClass: 'bg-blue-50 text-blue-900 border-blue-200',
    logo: `${CDN}/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp`,
    certImage: `${CDN}/Certificates/Certificates_henotic-diagnostics-iso-certified.webp`,
    desc: 'Standardized patient intake, tracer-batch scheduling, and digital PET-CT reporting quality management.',
  },
];

export const PET_CT_AWARDS_DATA: PetCtAwardItem[] = [
  {
    id: 'india-excellence',
    title: 'India Excellence Awards',
    category: 'National Recognition',
    year: '2023',
    organization: 'ET Now & Industry Leaders Forum',
    description: 'Honored with the Outstanding Achievement Award in Healthcare Diagnostics for clinical precision and rapid diagnostic turnarounds.',
    image: `${CDN}/Awards/India%20Excellence-henotic-diagnostics-certified.webp`,
    badgeLabel: 'Excellence',
    accentGlow: '#e7569b',
  },
  {
    id: 'asia-today',
    title: 'Asia Today Award',
    category: 'International Honor',
    year: '2022',
    organization: 'Asia Today Research & Media',
    description: 'Proudly presented the Grand Trophy for Best Diagnostic Center in Central Region, marking exceptional regional service standards.',
    image: `${CDN}/Awards/asiatoday-henotic-diagnostics-certified.webp`,
    badgeLabel: 'Continental',
    accentGlow: '#6c6cf6',
  },
  {
    id: 'corona-puraskar',
    title: 'Corona Purashkar',
    category: 'Frontline Healthcare Citation',
    year: '2021',
    organization: 'National Medical Council & Red Cross',
    description: 'Commended for frontline diagnostic support, 24/7 emergency coordination, and dedicated healthcare service delivery.',
    image: `${CDN}/Awards/corona-purshkar-henotic-diagnostics-certified.webp`,
    badgeLabel: 'Frontline Hero',
    accentGlow: '#bb60b9',
  },
  {
    id: 'sbi-award',
    title: 'SBI Appreciation Award',
    category: 'Corporate Excellence',
    year: '2022',
    organization: 'State Bank of India Corporate Wellness',
    description: 'Certificate of Appreciation for maintaining premier healthcare screening drives and corporate welfare partnerships.',
    image: `${CDN}/Awards/sbi-award-henotic-diagnostics-certified.webp`,
    badgeLabel: 'Corporate Trust',
    accentGlow: '#9f68c8',
  },
  {
    id: 'six-sigma',
    title: 'Six Sigma Quality Award',
    category: 'Clinical Standard of Care',
    year: '2023',
    organization: 'Healthcare Quality & Six Sigma Council',
    description: 'Recognized for strict diagnostic quality assurance, ISO 15189 compliance, and structured clinical reporting discipline.',
    image: `${CDN}/Awards/six-sigma-henotic-diagnostics-certified.webp`,
    badgeLabel: 'Quality Assurance',
    accentGlow: '#8f64cf',
  },
];

export const PET_CT_TESTIMONIALS: PetCtTestimonialItem[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    service: 'Whole-Body 18F-FDG PET-CT (Oncology)',
    domainLabel: 'Oncology FDG',
    outcomeTag: 'Next-Day SUVmax Report',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    domainToneClass: 'bg-purple-50 text-purple-900 border-purple-200',
    quote: 'My father needed an urgent oncology staging PET-CT with IV contrast. Henotic Diagnostics clearly explained the 6-hour fasting and blood-sugar checks, gave us a peaceful private uptake suite, and sent the signed SUVmax report the next day.',
    image: `${CDN}/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp`,
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    service: '68Ga-PSMA Whole-Body PET-CT',
    domainLabel: '68Ga-PSMA',
    outcomeTag: 'Clear Fused MIP Images',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    domainToneClass: 'bg-blue-50 text-blue-900 border-blue-200',
    quote: 'For rising PSA follow-up, our uro-oncologist requested 68Ga-PSMA PET-CT. The team confirmed our tracer batch upfront, verified Serum Creatinine calmly, and delivered clear fused MIP images that helped finalize treatment promptly.',
    image: `${CDN}/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp`,
  },
  {
    id: 3,
    name: 'Sneha Patil',
    service: 'Lymphoma Deauville Interim FDG PET-CT',
    domainLabel: 'Lymphoma Deauville',
    outcomeTag: '5-Point Score Pre-OPD',
    accentBarClass: 'bg-gradient-to-r from-violet-600 to-purple-500',
    domainToneClass: 'bg-violet-50 text-violet-900 border-violet-200',
    quote: 'The staff in Kharghar were exceptionally gentle during chemotherapy follow-up. Because the uptake suite was warm and quiet, my mother stayed relaxed throughout the 60-minute rest and the 5-point Deauville score arrived ahead of our OPD.',
    image: `${CDN}/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp`,
  },
  {
    id: 4,
    name: 'Amit Deshmukh',
    service: '68Ga-DOTANOC Whole-Body PET-CT',
    domainLabel: '68Ga-DOTANOC',
    outcomeTag: 'Exact ₹35,000 Batch Quote',
    accentBarClass: 'bg-gradient-to-r from-pink-600 to-rose-500',
    domainToneClass: 'bg-pink-50 text-pink-900 border-pink-200',
    quote: 'Scheduling a DOTANOC batch can be stressful, but the concierge team checked our Octreotide washout gap in advance and locked in an exact ₹35,000 quote with zero hidden charges. Truly dependable nuclear medicine coordination.',
    image: `${CDN}/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp`,
  },
  {
    id: 5,
    name: 'Neha Kulkarni',
    service: '18F-FDG Brain Metabolism PET-CT',
    domainLabel: 'Brain Dementia',
    outcomeTag: 'Clean Z-Score Fusion',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    domainToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    quote: 'We brought my grandmother for a dementia evaluation brain PET-CT. The darkened resting room and patient technologists made the entire 90-minute visit reassuring, and our neurologist praised the clean Z-score fusion report.',
    image: `${CDN}/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp`,
  },
  {
    id: 6,
    name: 'Suresh Iyer',
    service: '18F-FDG Cardiac Viability PET-CT',
    domainLabel: 'Cardiac Viability',
    outcomeTag: '24-Hr Viability Polar Map',
    accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    domainToneClass: 'bg-amber-50 text-amber-900 border-amber-200',
    quote: 'Before CABG bypass planning, my cardiologist advised a cardiac viability PET-CT. Glucose loading and capillary monitoring were handled seamlessly on site, and the viability polar-map report arrived well within 24 hours.',
    image: `${CDN}/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp`,
  },
];

export const PET_CT_FAQS: PetCtFaq[] = [
  {
    topic: 'Basics',
    keyTakeaway: 'Metabolic + Anatomical Fusion',
    question: 'What is a PET-CT scan and how is it different from a regular CT?',
    answer: 'A PET-CT combines Positron Emission Tomography (which tracks cellular metabolic or receptor activity using a tiny radiotracer dose) with low-dose Computed Tomography (which maps exact anatomical structure). While a standard CT shows organ shape and size, PET-CT highlights active biological changes — often detecting disease or treatment response earlier.',
  },
  {
    topic: 'Cost & Rates',
    keyTakeaway: '₹5,500 – ₹45,000 · 63 Protocols',
    question: 'What is the cost of a PET-CT or Nuclear Medicine scan in Mumbai & Navi Mumbai?',
    answer: 'Nuclear Medicine & Gamma SPECT scans start at ₹5,500 (Thyroid Scan, Thyroid Uptake, Gastric Emptying, HIDA), ₹7,500 (SPECT, DTPA Renal, EC Renal, GFR), and ₹10,500 (MAG3, Bone Scintigraphy, Parathyroid Sestamibi, Myocardial Perfusion MPI, Lung V/Q). Digital ToF PET-CT protocols start at ₹18,000 (Whole-Body 18F-FDG), ₹18,500 (FDG + Contrast CECT / Vertex-to-Toe), ₹20,000 (Lymphoma Deauville, Brain, Cardiac Viability, Sarcoidosis, RT Planning), ₹25,000 (18F-NaF Bone PET), ₹30,000 (68Ga-PSMA, 18F-PSMA-1007, 18F-FDOPA, PET-Guided Biopsy), ₹35,000 (DOTANOC, DOTATATE, FAPI, Exendin-4, Pentixafor, FET, Amyloid), and ₹45,000 (18F-FES ER+ Breast).',
  },
  {
    topic: 'Fasting',
    keyTakeaway: '4–6 hr Fast for FDG · No Fast PSMA',
    question: 'Do I need to fast before every PET-CT scan?',
    answer: 'For 18F-FDG PET-CT (oncology, brain, and cardiac viability), a strict 4–6 hour fast from all food and sugary drinks is required — plain unflavoured water is strongly encouraged. For cardiac sarcoidosis, a special 24-hour zero-carb, high-fat diet is given. By contrast, targeted tracers such as 68Ga-PSMA, 18F-PSMA-1007, 68Ga-DOTANOC, 68Ga-FAPI, 18F-NaF, and renal DTPA/EC/MAG3 scans generally do not require strict fasting unless paired with diagnostic IV contrast CT.',
  },
  {
    topic: 'Blood Sugar',
    keyTakeaway: 'Target Fasting Glucose < 150–180 mg/dL',
    question: 'Why is blood sugar checked before an FDG PET-CT scan?',
    answer: '18F-FDG is a glucose analogue. Elevated blood glucose competes directly with the tracer, pulling it into normal muscle instead of target tissue and reducing image clarity. Most centres target a fasting glucose under 150–180 mg/dL. Diabetic patients should inform our scheduling desk before arrival so insulin and oral medication timing are coordinated safely.',
  },
  {
    topic: 'Duration',
    keyTakeaway: '~2 to 2.5 hrs Total Visit',
    question: 'How long does the entire PET-CT appointment take?',
    answer: 'Plan for approximately 2 to 2.5 hours from arrival to discharge. That covers prescription/glucose screening (10–15 min), quiet resting tracer uptake in a private shielded suite (45–60 min for FDG/DOTANOC/68Ga-PSMA; 90–120 min for 18F-PSMA-1007), the Digital ToF scan itself (15–25 min), and brief post-scan hydration clearance.',
  },
  {
    topic: 'Radiation',
    keyTakeaway: '18F ~110m · 68Ga ~68m · Tc-99m ~6h',
    question: 'Is the radiotracer radiation safe around family members?',
    answer: 'PET and Nuclear Medicine tracers use short-lived isotopes (18F half-life ~110 min; 68Ga ~68 min; Tc-99m ~6 hrs) in trace diagnostic quantities following AERB/IAEA ALARA principles. Most activity clears naturally within hours through urine. Drink plenty of water after your scan and avoid prolonged close contact with pregnant women and infants for 6–12 hours as a simple precaution.',
  },
  {
    topic: 'Contrast CT',
    keyTakeaway: 'Serum Creatinine Required for CECT Only',
    question: 'What is the difference between low-dose CT and diagnostic contrast PET-CT?',
    answer: 'Every PET-CT includes a low-dose CT purely for anatomical localisation and attenuation correction — this does not require IV dye or Serum Creatinine. When your oncologist requests sharper vascular, liver, head-and-neck, or bowel delineation, diagnostic IV contrast-enhanced CT (CECT) is fused into the same session and requires a recent Serum Creatinine report.',
  },
  {
    topic: 'Checklist',
    keyTakeaway: 'Rx + Prior Films + Creatinine',
    question: 'What reports and records should I carry on scan day?',
    answer: "Bring your doctor's signed prescription, biopsy/histopathology and IHC reports, prior PET-CT/CT/MRI films or CDs for SUVmax comparison, recent Serum Creatinine (if IV contrast is advised), and dates of your latest chemotherapy, surgery, radiation, G-CSF, or octreotide injections.",
  },
];

export const PET_CT_FAQ_QUICK_TOPICS = [
  { label: 'Basics', idx: 0 },
  { label: 'Cost & Rates', idx: 1 },
  { label: 'Fasting', idx: 2 },
  { label: 'Blood Sugar', idx: 3 },
  { label: 'Duration', idx: 4 },
  { label: 'Radiation', idx: 5 },
  { label: 'Contrast CT', idx: 6 },
  { label: 'Checklist', idx: 7 },
] as const;

export const PET_CT_REFERENCES: PetCtReferenceItem[] = [
  {
    orgTag: 'EANM',
    year: '2015',
    domain: 'Oncology FDG',
    accentBarClass: 'bg-gradient-to-r from-purple-600 to-indigo-500',
    badgeToneClass: 'bg-purple-50 text-purple-900 border-purple-200',
    label: 'EANM FDG PET/CT Tumour Imaging Guidelines v2.0',
    citation: 'Boellaard R et al. Eur J Nucl Med Mol Imaging. 2015;42(2):328-354.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25452219/',
  },
  {
    orgTag: 'SNMMI',
    year: '2022',
    domain: 'Prostate PSMA',
    accentBarClass: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    badgeToneClass: 'bg-blue-50 text-blue-900 border-blue-200',
    label: 'SNMMI Appropriate Use Criteria for PSMA PET Imaging',
    citation: 'Jadvar H et al. J Nucl Med. 2022;63(1):59-68.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34531297/',
  },
  {
    orgTag: 'IAEA',
    year: 'Safety #58',
    domain: 'Radiation Safety',
    accentBarClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    badgeToneClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    label: 'IAEA Safety Report No. 58 — Radiation Protection in PET/CT',
    citation: 'International Atomic Energy Agency, Vienna.',
    url: 'https://www.iaea.org/publications/7924/radiation-protection-in-newer-medical-imaging-techniques-pet/ct',
  },
  {
    orgTag: 'RSNA / ACR',
    year: 'RadiologyInfo',
    domain: 'Patient Guide',
    accentBarClass: 'bg-gradient-to-r from-violet-600 to-purple-500',
    badgeToneClass: 'bg-violet-50 text-violet-900 border-violet-200',
    label: 'RadiologyInfo.org PET/CT Clinical Patient Guide',
    citation: 'Radiological Society of North America & ACR.',
    url: 'https://www.radiologyinfo.org/en/info/pet',
  },
  {
    orgTag: 'NIH / NIBIB',
    year: 'NIH Topic',
    domain: 'Nuclear Medicine',
    accentBarClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    badgeToneClass: 'bg-amber-50 text-amber-900 border-amber-200',
    label: 'NIBIB NIH Nuclear Medicine & PET Science Topic',
    citation: 'National Institutes of Health (NIBIB).',
    url: 'https://www.nibib.nih.gov/science-education/science-topics/nuclear-medicine',
  },
  {
    orgTag: 'NCBI',
    year: 'StatPearls',
    domain: 'Clinical Review',
    accentBarClass: 'bg-gradient-to-r from-indigo-600 to-blue-500',
    badgeToneClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    label: 'StatPearls PET Scanning Clinical Reference',
    citation: 'Kapoor M, Kasi A. NCBI Bookshelf NBK559089.',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK559089/',
  },
];

export const PET_CT_CROSS_ECOSYSTEM_HUBS: PetCtCrossEcosystemHub[] = [
  { label: '128-Slice CT Scan Services', href: '/services/ct-scans', desc: 'NCCT, CECT, HRCT Chest, Coronary CTA, KUB & Biopsy.' },
  { label: 'MRI Services (3.0T Wide-Bore)', href: '/services/mri-services', desc: 'Radiation-free Brain, Spine, Knee, Prostate, MRCP & Whole Body MRI.' },
  { label: 'Liquid Biopsy NGS (ctDNA)', href: '/services/liquid-biopsy', desc: 'Non-invasive molecular profiling & MRD monitoring for oncology.' },
  { label: 'Genetic Testing & WES', href: '/services/genetic-testing', desc: 'Whole Exome Sequencing, hereditary cancer & clinical genomics.' },
  { label: 'Diagnostic Services Hub', href: '/services/diagnostic-services', desc: 'Multi-modality radiology & pathology flagship network.' },
  { label: 'Pathology & Lab Tests', href: '/services/pathology-lab-tests', desc: 'Serum Creatinine, tumour markers, thyroid & pre-scan blood work.' },
];
