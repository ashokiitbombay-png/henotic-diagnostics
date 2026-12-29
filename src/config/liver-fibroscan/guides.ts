import type { LiverGuideContent } from './types';
import { LIVER_IMAGES } from './data';

/**
 * Authoritative clinical comparison guide for Liver & FibroScan®
 * (migrated from generic-silos to eliminate duplicate guide slug).
 */
export const LIVER_COMPARISON_GUIDE: LiverGuideContent = {
  slug: 'fibroscan-vs-liver-ultrasound-vs-lft-fatty-liver-guide',
  keyword: 'FibroScan vs Liver Ultrasound vs LFT: Fatty Liver Guide',
  metaTitle: 'FibroScan vs Liver Ultrasound vs LFT Guide | Henotic',
  metaDescription:
    'Compare FibroScan® (kPa + CAP™), Abdominal Ultrasound & LFT/FIB-4 blood tests for fatty liver, early fibrosis & cirrhosis staging. Updated EASL 2024.',
  h1: 'FibroScan® vs Liver Ultrasound vs LFT: Which Fatty Liver Test Do You Need?',
  heroSubtitle:
    'A doctor-reviewed comparison of accuracy, fibrosis detection, radiation safety, preparation, and cost across transient elastography, ultrasound, and blood panels.',
  eyebrow: 'Clinical Decision Guide · EASL 2024 · Baveno VII · INASL',
  quickAnswer:
    'LFT blood tests measure enzyme inflammation (which can stay normal in silent scarring), abdominal ultrasound visualizes liver size, gallstones, and gross Grade 1–3 fat, while FibroScan® (VCTE + CAP™) uniquely quantifies exact tissue stiffness (kPa, F0–F4 fibrosis) and hepatic fat (dB/m, S0–S3) painlessly in 10 minutes.',
  heroImage: LIVER_IMAGES.facilitySuite,
  serpGallery: [
    {
      url: LIVER_IMAGES.facilitySuite,
      alt: 'FibroScan liver elastography room compared with ultrasound and LFT diagnostics',
      title: 'FibroScan® vs Ultrasound — Henotic Diagnostics',
      caption: 'Quantitative VCTE + CAP™ stages early fibrosis missed by routine ultrasound.',
      width: 1200,
      height: 675,
    },
    {
      url: LIVER_IMAGES.facilityEquipment,
      alt: 'VCTE, CAP and 100 Hz Spleen SSM probes for liver fibrosis evaluation',
      title: 'Calibrated FibroScan® Probes — Henotic Diagnostics',
      caption: 'Auto-matched S, M, XL & 100 Hz Spleen SSM transducers under WFUMB QA.',
      width: 1200,
      height: 675,
    },
    {
      url: LIVER_IMAGES.facilityConsult,
      alt: 'Hepatologist consultation desk comparing FibroScan, ultrasound and LFT reports',
      title: 'Integrated Liver Report Review — Henotic Diagnostics',
      caption: 'Combining LFT, Ultrasound & FibroScan® eliminates blind spots in fatty liver care.',
      width: 1200,
      height: 675,
    },
  ],
  comparisonHeaders: [
    'Clinical Dimension',
    'FibroScan® (VCTE + CAP™)',
    'Abdominal Ultrasound',
    'LFT & FIB-4 Blood Panel',
  ],
  comparisonRows: [
    {
      criterion: 'What It Actually Measures',
      fibroscan: 'Exact stiffness (kPa, F0–F4) & fat attenuation (CAP™ dB/m, S0–S3)',
      ultrasound: 'Liver size, gallstones, bile ducts, cysts, masses, spleen & ascites',
      lftFib4: 'Enzyme leakage (SGOT/SGPT/GGT/ALP), bilirubin, albumin & platelets',
    },
    {
      criterion: 'Detects Early Silent Fibrosis?',
      fibroscan: 'Yes — catches actionable F1–F2 stiffening years before cirrhosis',
      ultrasound: 'No — usually detects only late nodular/shrunken cirrhosis',
      lftFib4: 'Indirect only — normal LFTs do NOT rule out F2–F3 fibrosis',
    },
    {
      criterion: 'Quantifies Fatty Liver Sensitivity',
      fibroscan: 'Detects mild 5–10% steatosis numerically in exact dB/m',
      ultrasound: 'Subjective Grade 1–3; often misses fat below 20–30%',
      lftFib4: 'Cannot directly measure hepatic fat accumulation',
    },
    {
      criterion: '100 Hz Spleen Pressure (CSPH)',
      fibroscan: 'Yes — dedicated 100 Hz Spleen Stiffness (SSM) per Baveno VII',
      ultrasound: 'Shows spleen size / gross portal vein diameter only',
      lftFib4: 'Platelet count provides indirect screening clue only',
    },
    {
      criterion: 'Radiation / Needles / Pain',
      fibroscan: 'Zero radiation · zero needles · 100% painless (10–15 min)',
      ultrasound: 'Zero radiation · zero needles · painless gel scan (15 min)',
      lftFib4: 'Zero radiation · single venous blood draw (home pickup OK)',
    },
    {
      criterion: 'Preparation Window',
      fibroscan: '3 hr light fast (3–4 hr for SSM); plain water allowed',
      ultrasound: '6 hr fast often advised to inspect gallbladder clearly',
      lftFib4: 'Optional 8–12 hr fast if combined with lipids / glucose',
    },
    {
      criterion: 'Indicative Tariff (INR)',
      fibroscan: '₹5,500 (follow-up) – ₹9,500 (MASLD / 100 Hz SSM)',
      ultrasound: '₹1,200 – ₹2,500 (Whole Abdomen USG)',
      lftFib4: '₹450 – ₹1,200 (LFT / CBC / FIB-4 markers)',
    },
  ],
  decisionCards: [
    {
      title: 'Already Have Grade 1–3 Fatty Liver on USG',
      badge: 'Most Common',
      summary: 'Upgrade subjective ultrasound wording to exact dB/m fat and rule out hidden F2–F3 scarring.',
      recommendedTest: 'Fatty Liver Scan (CAP™ + VCTE · ₹7,500)',
      href: '/services/liver-health/liver-fibrosis-assessment/fatty-liver-scan',
    },
    {
      title: 'Type 2 Diabetes or High BMI (Normal LFT)',
      badge: 'ADA / EASL',
      summary: 'Catch silent diabetic fibrosis early using calibrated XL transducers and 7:30 AM fasting slots.',
      recommendedTest: 'Fatty Liver Screening (XL Probe · ₹8,000)',
      href: '/services/liver-health/liver-fibrosis-assessment/fatty-liver-screening',
    },
    {
      title: 'Cirrhosis, Low Platelets or High kPa',
      badge: 'Baveno VII',
      summary: 'Add 100 Hz Spleen Stiffness (SSM) to evaluate CSPH and variceal risk non-invasively.',
      recommendedTest: 'Cirrhosis Screening + 100 Hz SSM (₹9,500)',
      href: '/services/liver-health/liver-fibrosis-assessment/cirrhosis-screening',
    },
    {
      title: 'Hepatitis B/C, Alcohol or Autoimmune',
      badge: 'Etiology Track',
      summary: 'Confidential baseline staging and matched-probe regression monitoring every 6–12 months.',
      recommendedTest: 'Chronic Liver Disease Screening (₹7,500–₹9,500)',
      href: '/services/liver-health/liver-fibrosis-assessment/chronic-liver-disease-screening',
    },
  ],
  sections: [
    {
      heading: 'The 3-Step Modern Fatty Liver Diagnostic Pathway (EASL 2024)',
      body: 'International guidelines recommend starting with affordable blood tests (LFT + CBC to calculate FIB-4), pairing a structural Abdominal Ultrasound once to exclude gallstones or focal masses, and using FibroScan® VCTE + CAP™ whenever fatty liver, diabetes, raised enzymes, or FIB-4 ≥1.3 appear.',
    },
    {
      heading: 'Why Doctors Combine Tests Rather Than Picking Just One',
      body: 'No single modality sees everything: FibroScan® cannot spot gallstones or focal liver cysts (that is Ultrasound’s strength), and Ultrasound cannot measure elastic stiffness in kPa (that is FibroScan®’s strength). Together with LFT blood chemistry, they deliver biopsy-level clarity non-invasively.',
    },
  ],
  faqs: [
    {
      question: 'Can FibroScan® replace an abdominal ultrasound completely?',
      answer: 'No. Ultrasound remains essential to visualize gallstones, kidney stones, bile duct dilatation, cysts, masses, and ascites. FibroScan® complements ultrasound by measuring exact fat (CAP™ dB/m) and fibrosis scarring (kPa).',
    },
    {
      question: 'My LFT (SGOT/SGPT) is completely normal — could I still have liver fibrosis?',
      answer: 'Yes. Many patients with MASLD, Type 2 Diabetes, or chronic Hepatitis B carry significant F2–F3 fibrosis despite completely normal liver enzymes. FibroScan® directly measures physical tissue stiffness.',
    },
    {
      question: 'Should I do FibroScan® or Ultrasound first for suspected fatty liver?',
      answer: 'For first-time symptoms (right-side pain, nausea), start with an Abdominal Ultrasound + LFT. If fatty liver or abnormal enzymes are already known, proceed directly to a quantitative FibroScan® (CAP™ + VCTE).',
    },
    {
      question: 'Which test is best to track weight-loss or fatty liver reversal?',
      answer: 'FibroScan® with CAP™ is best for tracking progress because exact numeric drops (e.g. CAP™ 310 → 245 dB/m and kPa 8.2 → 5.8 kPa) are far more sensitive than qualitative Grade 2 → Grade 1 ultrasound impressions.',
    },
    {
      question: 'What is the role of the FIB-4 blood score?',
      answer: 'FIB-4 uses age, SGOT, SGPT, and platelets from routine blood tests to triage fibrosis risk. Scores ≥1.3 (or ≥2.0 above age 65) trigger a guideline-recommended reflex FibroScan® confirmation.',
    },
    {
      question: 'How fast are reports delivered when combining FibroScan® with Ultrasound or LFT?',
      answer: 'Ultrasound reports arrive in 20–45 minutes, FibroScan® MD-signed PDFs in ~2 hours, and NABL LFT blood panels on the same day.',
    },
  ],
  lastReviewed: '2026-12-29',
};

export const STATIC_LIVER_GUIDES: LiverGuideContent[] = [LIVER_COMPARISON_GUIDE];

export function getLiverGuideBySlug(slug: string): LiverGuideContent | undefined {
  const clean = slug.toLowerCase();
  return STATIC_LIVER_GUIDES.find((g) => g.slug === clean);
}
