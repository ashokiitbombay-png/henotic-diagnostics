import type {
  DexaComparisonRow,
  DexaFaqItem,
  DexaPanel,
  DexaPrepChecklistItem,
  DexaPrerequisite,
  DexaProcedureSpec,
  DexaProcessStep,
  DexaReportHighlight,
  DexaTScoreZone,
} from './types';

export const DEXA_PHONE_DISPLAY = '088793 27184';
export const DEXA_PHONE_SCHEMA = '08879327184';
export const DEXA_PHONE_HREF = 'tel:08879327184';
export const DEXA_WHATSAPP_NUMBER = '918879327184';

export const DEXA_COMPANY_WEBSITE_URL = 'https://www.henoticdiagnostics.com/';
export const DEXA_GBP_PROFILE_URL = 'https://share.google/yRA62stKchzN8uOVe';
export const DEXA_GBP_REVIEW_URL = 'https://share.google/IcBtvtVjwozCBFMPp';
export const DEXA_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=11779150789147957572';
export const DEXA_GOOGLE_MAPS_SHORT_URL = 'https://maps.app.goo.gl/jaFK3ein6Hjot64W9';

export const DEXA_GBP_MAIN_PHOTO =
  'https://cdn.henoticdiagnostics.com/Front%20Office/henotic-diagnostics-main-building.webp';
export const DEXA_HERO_SERP_IMAGE =
  'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dual-energy-xray-dxa-bone-scan-seo-optimized.webp';
export const DEXA_SAMPLE_REPORT_PDF_URL =
  'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-bmd-medical-reports.pdf';

/** Exact 3 DEXA Scan Panels with verified CDN images & transparent pricing. */
export const STATIC_DEXA_PANELS: DexaPanel[] = [
  {
    id: 'dexa-single-site',
    code: 'DEXA-SINGLE',
    badgeNumber: '1',
    topPillLabel: 'ESSENTIAL',
    discountBadge: '22% OFF',
    tags: ['10–15 MINS', 'ULTRA-LOW DOSE', 'NO FASTING'],
    testsCountNumber: '1 Site',
    testsCountUnit: 'BMD Scan',
    shortTag: 'Targeted Bone Density Screen',
    title: 'Single-Site DEXA Bone Density Scan',
    subtitle:
      'Focused Dual-Energy X-Ray Absorptiometry (DXA) scan of either the Lumbar Spine, Hip, or Forearm for targeted bone mineral density screening.',
    imageUrl:
      'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-bone-mineral-density-scan-henotic-diagnostics-seo-optimized.webp',
    imageAlt:
      'Single-Site DEXA Bone Density Scan for Spine, Hip, or Forearm at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '1 Site',
    totalTestsCount: '1 Anatomical Site + T/Z Scores',
    tat: 'Same-Day Report',
    mrp: 5800,
    offerPrice: 4500,
    savings: 1300,
    scanType: 'Open-Table Dual-Energy X-Ray',
    recommendedFor: 'Targeted Follow-Up / Baseline',
    popular: false,
    ribbonText: 'Foundational Care',
    colHeaders: ['Parameter', 'Measurement'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#ebe4ff] via-[#f3eeff] to-[#faf8ff]',
      accentBorder: 'border-purple-300/80',
      glow: 'bg-purple-400',
      lineColor: '#7c3aed',
      gradientBelowImage: 'from-purple-200/90 via-violet-100/70 to-white',
      cardHeaderTint: 'from-purple-50/70 via-white to-white',
      badgeBg: 'bg-purple-100 text-purple-900 border-purple-200',
      ctaGradient:
        'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
    },
    parameters: [
      { param: 'Single Site BMD', detail: 'Lumbar Spine OR Hip OR Forearm' },
      { param: 'WHO T-Score', detail: 'Osteopenia & Osteoporosis grading' },
      { param: 'Age-Matched Z-Score', detail: 'Peer-adjusted bone density score' },
      { param: 'BMD Value (g/cm²)', detail: 'Precise bone mineral density readout' },
    ],
  },
  {
    id: 'dexa-dual-site',
    code: 'DEXA-3SITE',
    badgeNumber: '2',
    topPillLabel: 'POPULAR',
    discountBadge: '23% OFF',
    tags: ['GOLD STANDARD', '3 BODY PARTS', 'NO FASTING'],
    testsCountNumber: '3 Sites',
    testsCountUnit: 'Spine, Hip & Arm',
    shortTag: 'Gold-Standard Osteoporosis Screen',
    title: '3 Body Parts (Lumbar Spine, Hip & Forearm) DEXA Scan',
    subtitle:
      'Clinically recommended gold-standard bone densitometry evaluating Lumbar Spine (L1–L4), Total Hip / Femoral Neck, and Forearm with 10-year fracture risk assessment.',
    imageUrl:
      'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-scan-bone-density-test-henotic-diagnostics-seo-optimized.webp',
    imageAlt:
      '3 Body Parts Lumbar Spine, Hip and Forearm DEXA Bone Density Scan at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '3 Body Parts',
    totalTestsCount: 'Lumbar Spine + Dual Hip + Forearm + FRAX',
    tat: 'Same-Day Report',
    mrp: 6400,
    offerPrice: 4950,
    savings: 1450,
    scanType: 'Open-Table Dual-Energy X-Ray',
    recommendedFor: 'Women 50+ / Men 60+ / Post-Menopause',
    popular: true,
    ribbonText: 'Most Recommended',
    colHeaders: ['Parameter', 'Screening Category'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#d8f3ea] via-[#e8f8f3] to-[#f7fcfa]',
      accentBorder: 'border-emerald-300/80',
      glow: 'bg-teal-400',
      lineColor: '#0d9488',
      gradientBelowImage: 'from-emerald-200/90 via-teal-100/70 to-white',
      cardHeaderTint: 'from-emerald-50/70 via-white to-white',
      badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      ctaGradient:
        'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
    },
    parameters: [
      { param: 'Lumbar Spine (L1–L4)', detail: 'Vertebral bone mineral density' },
      { param: 'Total Hip & Femoral Neck', detail: 'High-risk hip fracture zones' },
      { param: 'Forearm (33% Radius)', detail: 'Cortical wrist & forearm BMD' },
      { param: 'WHO T-Score Analysis', detail: 'Normal, Osteopenia, or Osteoporosis' },
      { param: 'Age-Matched Z-Score', detail: 'Secondary bone loss evaluation' },
      { param: 'FRAX® Fracture Risk', detail: '10-year major osteoporotic risk' },
      { param: 'Radiologist Clinical Notes', detail: 'MD Radiology verified interpretation' },
    ],
  },
  {
    id: 'dexa-whole-body',
    code: 'DEXA-WHOLE',
    badgeNumber: '3',
    topPillLabel: 'ADVANCED',
    discountBadge: '23% OFF',
    tags: ['FULL BODY', 'BMD + FAT/LEAN', 'NO FASTING'],
    testsCountNumber: 'Full Body',
    testsCountUnit: 'BMD + Comp',
    shortTag: 'Complete Bone & Body Composition',
    title: 'Whole Body DEXA Scan & Bone Health Panel',
    subtitle:
      'Comprehensive full-skeleton bone mineral density evaluation combined with precision body composition, visceral fat, and lean muscle mass analysis.',
    imageUrl:
      'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-scan-osteoporosis-screening-henotic-diagnostics-seo-optimized.webp',
    imageAlt:
      'Whole Body DEXA Scan for Full Skeleton BMD and Body Composition at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: 'Full Body + Comp',
    totalTestsCount: 'Whole Skeleton BMD + Body Composition',
    tat: 'Same-Day Report',
    mrp: 7800,
    offerPrice: 6000,
    savings: 1800,
    scanType: 'Full-Body Dual-Energy X-Ray',
    recommendedFor: 'Seniors / Metabolic & Bone Health',
    popular: false,
    ribbonText: 'Complete Evaluation',
    colHeaders: ['Parameter', 'Assessment'],
    archTheme: {
      archBg: 'bg-gradient-to-b from-[#fde2ee] via-[#fef0f6] to-[#fff9fc]',
      accentBorder: 'border-pink-300/80',
      glow: 'bg-pink-400',
      lineColor: '#db2777',
      gradientBelowImage: 'from-pink-200/90 via-rose-100/70 to-white',
      cardHeaderTint: 'from-pink-50/70 via-white to-white',
      badgeBg: 'bg-pink-100 text-pink-900 border-pink-200',
      ctaGradient:
        'from-rose-700 via-pink-700 to-purple-800 hover:from-rose-800 hover:to-purple-900',
    },
    parameters: [
      { param: 'Lumbar Spine & Dual Hip', detail: 'Core osteoporotic fracture sites' },
      { param: 'Forearm (33% Radius)', detail: 'Cortical bone density check' },
      { param: 'Whole-Body BMC & BMD', detail: 'Total skeletal mineral content' },
      { param: 'Body Fat Percentage', detail: 'Regional & total adipose distribution' },
      { param: 'Visceral Adipose Tissue', detail: 'Metabolic VAT risk estimation' },
      { param: 'Lean Muscle Mass', detail: 'Sarcopenia & muscle symmetry check' },
      { param: 'FRAX® & Serial Trend', detail: 'Longitudinal bone loss tracking' },
    ],
  },
];

export const DEXA_COMPARISON_ROWS: DexaComparisonRow[] = [
  { parameter: 'Bone Mineral Density (BMD g/cm²)', single: 'included', dual: 'included', whole: 'included' },
  { parameter: 'WHO T-Score Interpretation', single: 'included', dual: 'included', whole: 'included' },
  { parameter: 'Age-Matched Z-Score Analysis', single: 'included', dual: 'included', whole: 'included' },
  { parameter: 'Lumbar Spine (L1–L4) Scan', single: '1 Chosen Site', dual: 'included', whole: 'included' },
  { parameter: 'Total Hip & Femoral Neck Scan', single: '1 Chosen Site', dual: 'included', whole: 'included' },
  { parameter: 'Forearm (Distal Radius) Scan', single: '1 Chosen Site', dual: 'included', whole: 'included' },
  { parameter: 'Osteopenia & Osteoporosis Grading', single: 'included', dual: 'included', whole: 'included' },
  { parameter: '10-Year Fracture Risk (FRAX®)', single: 'excluded', dual: 'included', whole: 'included' },
  { parameter: 'Whole-Body Bone Mineral Content', single: 'excluded', dual: 'excluded', whole: 'included' },
  { parameter: 'Body Fat % & Visceral Fat (VAT)', single: 'excluded', dual: 'excluded', whole: 'included' },
  { parameter: 'Lean Muscle Mass & Sarcopenia Index', single: 'excluded', dual: 'excluded', whole: 'included' },
  { parameter: 'Serial Bone Density Monitoring Graph', single: 'When prior scan provided', dual: 'included', whole: 'included' },
];

export const DEXA_PREREQUISITES: DexaPrerequisite[] = [
  { req: 'Recommended Candidates', detail: 'Women 65+, men 70+, postmenopausal women, or adults 50+ with fracture risk factors' },
  { req: 'Scan Modality', detail: 'Non-invasive Dual-Energy X-Ray Absorptiometry (DEXA / DXA)' },
  { req: 'Scan Duration', detail: '10 to 15 minutes on an open, comfortable scanning table' },
  { req: 'Fasting Requirement', detail: 'Fasting is NOT required; eat and drink normally before your scan' },
  { req: 'Calcium Supplements', detail: 'Avoid calcium tablets and calcium-containing multivitamins for 24 hours prior' },
  { req: 'Clothing Guidelines', detail: 'Wear loose, comfortable clothes without metal zippers, buttons, hooks, or belts' },
  { req: 'Recent Contrast Imaging', detail: 'Wait 7–10 days after barium studies, IV contrast CT, or nuclear medicine scans' },
  { req: 'Pregnancy Precaution', detail: 'Inform the radiographer if you are pregnant or suspect pregnancy' },
  { req: 'Metal Implants / Surgery', detail: 'Disclose hip replacements, spinal rods, screws, or pacemakers before scanning' },
  { req: 'Prior DEXA Reports', detail: 'Carry previous BMD reports for accurate longitudinal bone loss comparison' },
  { req: 'Medical History', detail: 'Share history of fractures, steroid therapy, thyroid disorders, or menopause status' },
];

export const DEXA_PROCESS_STEPS: DexaProcessStep[] = [
  {
    step: 'Step 1',
    title: 'Doctor Consultation',
    desc: 'Consult your physician, orthopaedist, or gynaecologist to confirm whether Single-Site, 3 Body Parts, or Whole Body DEXA is right for you.',
    iconName: 'Stethoscope',
  },
  {
    step: 'Step 2',
    title: 'Pre-Scan Registration',
    desc: 'Record accurate height, weight, age, menopause status, and relevant bone health or fracture history.',
    iconName: 'ClipboardCheck',
  },
  {
    step: 'Step 3',
    title: 'Clothing & Metal Check',
    desc: 'Remove metal accessories, belts, coins, or jewellery; a comfortable cotton gown is provided if needed.',
    iconName: 'UserCheck',
  },
  {
    step: 'Step 4',
    title: 'Open-Table Positioning',
    desc: 'Lie comfortably on a padded, open DEXA scanner table—no enclosed tunnel, no claustrophobia, and no injections.',
    iconName: 'ShieldCheck',
  },
  {
    step: 'Step 5',
    title: 'Dual-Energy X-Ray Scan',
    desc: 'A quiet scanning arm glides slowly over your spine, hip, forearm, or body for 10–15 minutes using ultra-low-dose X-rays.',
    iconName: 'ScanLine',
  },
  {
    step: 'Step 6',
    title: 'BMD & Score Calculation',
    desc: 'Calibrated densitometry software computes exact Bone Mineral Density (g/cm²), WHO T-Score, Z-Score, and FRAX risk.',
    iconName: 'Gauge',
  },
  {
    step: 'Step 7',
    title: 'Radiologist Verification',
    desc: 'An MD Radiologist reviews the scan images, checks positioning accuracy, and signs off your same-day digital & printed report.',
    iconName: 'FileText',
  },
  {
    step: 'Step 8',
    title: 'Bone Health Action Plan',
    desc: 'Review your T-Score and fracture risk with your doctor to plan calcium, Vitamin D, exercise, or osteoporosis treatment.',
    iconName: 'HeartHandshake',
  },
];

export const DEXA_PROCEDURE_SPECS: DexaProcedureSpec[] = [
  { param: 'Imaging Technology', detail: 'Dual-Energy X-Ray Absorptiometry (DEXA / DXA)' },
  { param: 'Radiation Exposure', detail: 'Ultra-low dose (less than a standard chest X-ray)' },
  { param: 'Scan Duration', detail: '10–15 minutes total procedure time' },
  { param: 'Fasting Required', detail: 'No — eat and drink normally' },
  { param: 'Pain or Injections', detail: 'Completely painless, non-invasive, zero needles' },
  { param: 'Scanner Design', detail: 'Open table (suitable for claustrophobic patients)' },
  { param: 'Report Turnaround', detail: 'Same-day digital PDF & printed report' },
];

export const DEXA_PRE_TEST_INSTRUCTIONS: DexaPrepChecklistItem[] = [
  {
    id: 'calcium',
    title: 'Pause Calcium Supplements',
    timing: '24 Hours Prior',
    badgeStyle: 'bg-amber-100 text-amber-900 border-amber-200',
    detail:
      'Stop taking calcium tablets or calcium-containing multivitamins for at least 24 hours before your DEXA scan so undissolved tablets do not skew spine BMD readings.',
  },
  {
    id: 'clothing',
    title: 'Wear Metal-Free Clothing',
    timing: 'Day of Scan',
    badgeStyle: 'bg-purple-100 text-purple-900 border-purple-200',
    detail:
      'Choose loose, comfortable attire without metal zippers, buttons, underwires, hooks, or belt buckles (a clean cotton gown is also available at the center).',
  },
  {
    id: 'contrast',
    title: 'Disclose Recent Contrast Scans',
    timing: '7–10 Days Prior',
    badgeStyle: 'bg-sky-100 text-sky-900 border-sky-200',
    detail:
      'Inform our imaging desk if you underwent a barium exam, CT with IV contrast, or nuclear medicine scan within the past 7–10 days.',
  },
  {
    id: 'records',
    title: 'Bring Prescription & Prior BMD Reports',
    timing: 'Documents',
    badgeStyle: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    detail:
      "Carry your doctor's referral and any previous DEXA bone density reports so our radiologist can map longitudinal bone-density changes.",
  },
  {
    id: 'safety',
    title: 'Share Pregnancy or Implant History',
    timing: 'Safety Notice',
    badgeStyle: 'bg-rose-100 text-rose-900 border-rose-200',
    detail:
      'Notify the radiographer immediately if you are pregnant, suspect pregnancy, or have hip replacements, spinal rods, or metal implants.',
  },
  {
    id: 'eating',
    title: 'Eat & Take Regular Meds Normally',
    timing: 'No Fasting',
    badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    detail:
      'Fasting is NOT required. Enjoy your normal meals, stay hydrated, and continue regular non-calcium daily medications as prescribed.',
  },
];

export const DEXA_RESULTS_GUIDE: DexaTScoreZone[] = [
  {
    zone: 'WHO Zone 01',
    title: 'Normal Bone Density',
    scoreRange: '-1.0 or higher',
    riskLabel: 'Low Baseline Fracture Risk',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    dotClass: 'bg-emerald-500',
    ringClass: 'border-emerald-300 ring-2 ring-emerald-200/80',
    barClass: 'from-emerald-500 to-teal-500',
    meaning:
      'Bone mineral density is within the healthy young-adult reference range, indicating strong skeletal mineral structure.',
    nextStep:
      'Maintain weight-bearing exercise, adequate dietary calcium & Vitamin D, and routine preventive checkups as advised by your doctor.',
  },
  {
    zone: 'WHO Zone 02',
    title: 'Osteopenia (Low Bone Mass)',
    scoreRange: '-1.0 to -2.5',
    riskLabel: 'Moderate / Early Bone Thinning',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    dotClass: 'bg-amber-500',
    ringClass: 'border-amber-300 ring-2 ring-amber-200/80',
    barClass: 'from-amber-400 to-orange-500',
    meaning:
      'Bone density is lower than peak normal density but has not yet reached the clinical threshold for osteoporosis.',
    nextStep:
      'Early intervention works best here: review FRAX® fracture risk, optimize Vitamin D/calcium, and schedule follow-up BMD monitoring.',
  },
  {
    zone: 'WHO Zone 03',
    title: 'Osteoporosis',
    scoreRange: '-2.5 or lower',
    riskLabel: 'Elevated Hip & Spine Fracture Risk',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
    dotClass: 'bg-rose-500',
    ringClass: 'border-rose-300 ring-2 ring-rose-200/80',
    barClass: 'from-rose-500 to-red-600',
    meaning:
      'Significant bone thinning with increased bone fragility and elevated risk of vertebral, hip, or wrist fractures.',
    nextStep:
      'Consult an orthopaedist, spine specialist, or endocrinologist promptly for targeted bone-strengthening therapy and fall prevention.',
  },
];

export const DEXA_REPORT_HIGHLIGHTS: DexaReportHighlight[] = [
  {
    title: '1. BMD Value (g/cm²)',
    desc: 'Exact bone mineral density measured at hip, spine, or forearm',
  },
  {
    title: '2. WHO T-Score',
    desc: 'Compares your bone strength against healthy young-adult peak mass',
  },
  {
    title: '3. Age-Matched Z-Score',
    desc: 'Benchmarks your bone density against peers of your age & sex',
  },
  {
    title: '4. MD Radiologist Sign-Off',
    desc: 'Verified clinical impression with osteopenia/osteoporosis grading',
  },
];

export const DEXA_CORE_FAQS: DexaFaqItem[] = [
  {
    question: 'What is a DEXA scan and how safe is the radiation dose?',
    answer:
      'A DEXA (Dual-Energy X-Ray Absorptiometry) scan—also called a BMD test, bone density exam, or bone densitometry test—is a quick, painless imaging scan that measures Bone Mineral Density (BMD) at key fracture sites like the hip, lumbar spine, and forearm. It uses an ultra-low radiation dose, lower than a standard chest X-ray.',
  },
  {
    question: 'What is the DEXA scan cost and BMD test price near me in Kharghar, Navi Mumbai?',
    answer:
      'At Henotic Diagnostics in Sector 15, Kharghar, Navi Mumbai, transparent DEXA scan prices start at ₹4,500 for a Single-Site BMD test, ₹4,950 for the gold-standard 3 Body Parts (Lumbar Spine, Hip & Forearm) osteoporosis DEXA scan, and ₹6,000 for a Whole Body DEXA scan with body fat and visceral fat (VAT) analysis.',
  },
  {
    question: 'Can a DEXA scan measure body fat percentage and visceral fat?',
    answer:
      'Yes. Our Whole Body DEXA scan measures both full-skeleton bone mineral density and precision body composition, including total body fat percentage, regional fat distribution, visceral adipose tissue (visceral fat), and lean muscle mass for metabolic and fitness tracking.',
  },
  {
    question: 'Who should get a DEXA test for osteoporosis?',
    answer:
      'An osteoporosis DEXA scan is recommended for women aged 65 and older, men aged 70 and older, postmenopausal women with fracture risk factors, adults over 50 who have experienced a low-impact fracture, and anyone on long-term corticosteroid therapy or with thyroid disorders, rheumatoid arthritis, or chronic Vitamin D deficiency.',
  },
  {
    question: 'What is the difference between Single-Site, 3 Body Parts, and Whole Body DEXA scans?',
    answer:
      'A Single-Site DEXA measures BMD at one chosen location (spine, hip, or forearm) for targeted follow-up. Our 3 Body Parts (Lumbar Spine, Hip & Forearm) DEXA Scan is the clinical gold standard for diagnosing osteopenia and osteoporosis on a DEXA scan and calculating 10-year FRAX fracture risk. A Whole Body DEXA evaluates full-skeleton bone mineral content alongside body fat percentage, visceral fat (VAT), and lean muscle mass.',
  },
  {
    question: 'How should I prepare for a DEXA scan? Is fasting required?',
    answer:
      'No fasting is required—you can eat and drink normally on the day of your scan. However, you should avoid taking calcium supplements or calcium-containing multivitamins for 24 hours before the bone density test, wear loose metal-free clothing, and wait 7–10 days if you recently underwent a barium or IV contrast CT scan.',
  },
  {
    question: 'What do DEXA T-Score and Z-Score mean?',
    answer:
      'According to World Health Organization (WHO) criteria, a T-Score compares your bone density to a healthy young adult: -1.0 or higher is Normal, between -1.0 and -2.5 indicates Osteopenia (low bone mass), and -2.5 or lower indicates Osteoporosis. A Z-Score compares your bone density to peers of the same age and sex, which is especially useful for premenopausal women and men under 50.',
  },
  {
    question: 'How long does a DEXA scan take and when will I receive my report?',
    answer:
      'The actual DEXA scan takes only 10 to 15 minutes on an open, comfortable scanner table with no injections or enclosed tunnel. Henotic Diagnostics (Kharghar, Navi Mumbai) is open 24 hours with MD Radiologist-verified digital PDF and printed reports delivered on the same day.',
  },
];

/** Canonical 5 Bone Health & DEXA clinical pillar directory links inside `/services/bone-health`. */
export const DEXA_CORE_PILLAR_LINKS = [
  {
    slug: 'dexa-bone-scan',
    title: 'DEXA Bone Scan (Primary Hub)',
    priceLabel: 'From ₹4,500',
    badge: 'Primary Pillar',
    summary:
      'Complete open-table Dual-Energy X-Ray Absorptiometry (BMD) across Single-Site, 3 Body Parts, and Whole Body packages with same-day MD Radiologist reports.',
    href: '/services/bone-health/dexa-bone-scan',
  },
  {
    slug: 'lumbar-spine-hip-dexa-scan',
    title: 'Lumbar Spine & Hip DEXA Scan',
    priceLabel: '₹4,950',
    badge: 'Gold Standard',
    summary:
      '3 Body Parts (Lumbar Spine L1–L4, Total Hip / Femoral Neck & Forearm) bone densitometry with 10-year FRAX® fracture risk calculation.',
    href: '/services/bone-health/lumbar-spine-hip-dexa-scan',
  },
  {
    slug: 'osteoporosis-screening',
    title: 'Osteoporosis Screening',
    priceLabel: 'From ₹4,500',
    badge: 'WHO T-Score',
    summary:
      'Early detection of silent osteopenia and osteoporosis with WHO T-Score, age-matched Z-Score, and longitudinal fracture prevention assessment.',
    href: '/services/bone-health/osteoporosis-screening',
  },
  {
    slug: 'dexa-scan-body-fat',
    title: 'DEXA Scan Body Fat & Visceral Fat',
    priceLabel: '₹6,000',
    badge: 'Full Body + VAT',
    summary:
      'Precision Whole Body DEXA measuring total & regional body fat %, visceral adipose tissue (VAT), lean muscle mass, sarcopenia index, and skeletal BMD.',
    href: '/services/bone-health/dexa-scan-body-fat',
  },
  {
    slug: 'single-site-bmd-dexa-scan',
    title: 'Single-Site BMD DEXA Scan',
    priceLabel: '₹4,500',
    badge: 'Targeted Follow-Up',
    summary:
      'Focused single-site Dual-Energy X-Ray scan of your chosen Lumbar Spine, Hip, or Forearm site for therapy monitoring and baseline BMD checks.',
    href: '/services/bone-health/single-site-bmd-dexa-scan',
  },
] as const;
