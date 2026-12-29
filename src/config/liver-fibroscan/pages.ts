import type { LiverPageContent, LiverSerpImage } from './types';
import { LIVER_IMAGES } from './data';

const LAST_REVIEWED = '2026-12-29';

function makeImg(
  url: string,
  alt: string,
  title: string,
  caption: string,
): LiverSerpImage {
  return { url, alt, title, caption, width: 1200, height: 675 };
}

/**
 * L2.5 Nested Sub-Hub content owning the canonical "Liver Fibrosis Assessment" keyword intent
 * at `/services/liver-health/liver-fibrosis-assessment`.
 */
export const LIVER_FIBROSIS_SUBHUB_CONTENT: LiverPageContent = {
  slug: 'liver-fibrosis-assessment',
  suiteId: 'core-vcte',
  keyword: 'Liver Fibrosis Assessment',
  secondaryKeywords: [
    'non-invasive liver fibrosis test',
    'F0-F4 liver scarring staging',
    'FibroScan fibrosis hub',
    'hepatic fibrosis assessment India',
  ],
  snomedCode: '443829004',
  loincCode: '79051-0',
  startingPriceLabel: 'From ₹5,500',
  defaultCatalogProcedureName: 'FibroScan for Liver Fibrosis',
  metaTitle: 'Liver Fibrosis Assessment & FibroScan® Hub | Henotic',
  metaDescription:
    'Non-invasive Liver Fibrosis Assessment hub uniting 107 FibroScan® VCTE, CAP™ & 100 Hz Spleen SSM protocols (₹5,500–₹9,500). Zero biopsy, ~2 hr MD PDF.',
  h1: 'Liver Fibrosis Assessment & FibroScan® Hub',
  heroSubtitle:
    '10 unique clinical pathways backed by 107 verified elastography protocols — from baseline F0–F4 fibrosis staging (kPa) and CAP™ fatty liver quantification to 100 Hz Spleen Stiffness (SSM) and viral hepatitis regression monitoring.',
  eyebrow: 'Hepatology & Elastography Sub-Silo · 107 Protocols · Zero Biopsy',
  intro:
    'Liver fibrosis develops silently across metabolic fatty liver (MASLD), diabetes, chronic Hepatitis B/C, alcohol exposure, and cholestatic disorders long before routine blood enzymes (SGOT/SGPT) rise dangerously. Henotic Diagnostics organizes every non-invasive fibrosis staging test into 10 dedicated clinical guides with transparent pricing (₹5,500–₹9,500), calibrated S/M/XL transducers, and same-day MD Radiologist reporting.',
  quickAnswer:
    'A Liver Fibrosis Assessment at Henotic Diagnostics uses painless, radiation-free FibroScan® transient elastography (VCTE + CAP™) to quantify liver scarring in kilopascals (kPa, F0–F4) and hepatic fat in dB/m (S0–S3) in 10–15 minutes. Tariffs span ₹5,500–₹9,500 across 107 verified protocols with ≥10 valid shots, IQR/median ≤30% WFUMB quality gating, and MD-signed WhatsApp PDF reports in ~2 hours.',
  primaryImage: makeImg(
    LIVER_IMAGES.facilitySuite,
    'Dedicated Liver Fibrosis Assessment and FibroScan suite at Henotic Diagnostics',
    'Liver Fibrosis Assessment Hub — Henotic Diagnostics',
    'Private, zero-radiation transient elastography suite staging liver scarring from F0 to F4.',
  ),
  serpGallery: [
    makeImg(
      LIVER_IMAGES.facilitySuite,
      'Private Liver Fibrosis Assessment FibroScan room at Henotic Diagnostics',
      'FibroScan® VCTE Suite — Liver Fibrosis Assessment',
      'Quantitative F0–F4 fibrosis staging using painless 50 Hz shear-wave elastography.',
    ),
    makeImg(
      LIVER_IMAGES.facilityEquipment,
      'Calibrated S, M, XL and 100 Hz Spleen SSM FibroScan probes at Henotic Diagnostics',
      'Multi-Probe FibroScan® System — Henotic Diagnostics',
      'Auto-matched S, M, XL & 100 Hz Spleen SSM probes ensuring IQR/median ≤30% reliability.',
    ),
    makeImg(
      LIVER_IMAGES.facilityConsult,
      'Private hepatology consultation desk reviewing liver fibrosis staging reports',
      'Hepatology Reporting Desk — Henotic Diagnostics',
      'Same-day MD-signed PDF chart comparing kPa stiffness, CAP™ fat & prior baseline trends.',
    ),
  ],
  whoShouldBook: [
    'Adults diagnosed with Grade 1, 2, or 3 fatty liver on abdominal ultrasound needing true fibrosis staging',
    'Patients with Type 2 Diabetes, obesity, PCOS, or metabolic syndrome flagged by elevated FIB-4 (≥1.3)',
    'Individuals living with chronic Hepatitis B, Hepatitis C, alcohol-related, or autoimmune liver disease',
    'Patients monitored on long-term methotrexate, amiodarone, tamoxifen, or hepatotoxic medications',
    'Clinically suspected cACLD or cirrhosis cases requiring Baveno VII dual-organ 100 Hz Spleen Stiffness (SSM)',
  ],
  sections: [
    {
      heading: 'Why Quantitative Fibrosis Staging Replaces Subjective Ultrasound Labels',
      body: 'Standard grey-scale abdominal ultrasound reliably detects liver size and coarse advanced cirrhosis, yet routinely misses silent F1–F3 fibrosis and cannot quantify whether lifestyle or antiviral therapy is reversing stiffness. Vibration-Controlled Transient Elastography (VCTE) reports an exact, reproducible median kilopascal (kPa) number tied to Metavir F0–F4 stages.',
    },
    {
      heading: '4 Specialized Clinical Suites Under One Roof (₹5,500–₹9,500)',
      body: 'Every protocol belongs to one of four structured suites: Core FibroScan® VCTE & Liver Stiffness (33 protocols, from ₹5,500), Fatty Liver, CAP™ Steatosis & MASLD/MASH (33 protocols, from ₹7,500), Cirrhosis, Portal Hypertension & 100 Hz Spleen Elastography (21 protocols, from ₹7,500), and Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis (20 protocols, from ₹7,500).',
    },
    {
      heading: 'WFUMB Reliability Rules & Matched-Probe Longitudinal Tracking',
      body: 'Every Henotic fibrosis exam enforces ≥10 valid shear-wave measurements, a success rate check, and IQR/median ≤30% gating per WFUMB 2024 consensus. We log the exact transducer (S, M, or XL) and measurement depth so 6- or 12-month follow-up scans show genuine biological change rather than probe artifact.',
    },
  ],
  faqs: [
    {
      topic: 'Purpose',
      keyTakeaway: 'Stages Liver Scarring F0–F4 Without Biopsy',
      question: 'What is included in a Liver Fibrosis Assessment at Henotic Diagnostics?',
      answer: 'Every assessment includes a painless 10–15 minute transient elastography scan yielding liver stiffness (kPa, F0–F4), optional simultaneous CAP™ hepatic fat quantification (dB/m, S0–S3), automated S/M/XL probe matching, WFUMB quality audit metrics (IQR/median ≤30%), and an MD-signed PDF report within ~2 hours.',
    },
    {
      topic: 'Pricing',
      keyTakeaway: 'Transparent ₹5,500 – ₹9,500 Tariff Band',
      question: 'How much does a Liver Fibrosis Assessment cost?',
      answer: 'Follow-up liver elastography starts at ₹5,500; baseline VCTE, FibroScan®, CAP™ fatty liver, and cirrhosis assessments are ₹7,500; diabetes, HBV/HCV, autoimmune, PSC, pediatric, and transplant panels are ₹8,000; alcohol fibrosis is ₹8,500; and MASLD/MASH, cACLD, PBC, and dual-organ 100 Hz Spleen SSM protocols are ₹9,500.',
    },
    {
      topic: 'Preparation',
      keyTakeaway: '3 Hr Light Fast · Water Allowed',
      question: 'Do I need to fast before a liver fibrosis scan?',
      answer: 'Yes, fast lightly for 3 hours (3–4 hours if adding 100 Hz Spleen Stiffness SSM). Plain water and routine BP, heart, thyroid, or antiviral tablets are permitted. Avoid alcohol and strenuous exercise for 24 hours before testing.',
    },
    {
      topic: 'Comparison',
      keyTakeaway: 'Complements LFT Blood Tests & Ultrasound',
      question: 'Is a Liver Fibrosis Assessment better than an LFT blood test?',
      answer: 'They answer different questions. LFT measures current enzyme leakage (inflammation), which can stay completely normal even in advanced F3 fibrosis or cirrhosis. FibroScan® directly measures physical tissue stiffness (scarring) and fat accumulation, making the two tests strongly complementary.',
    },
    {
      topic: 'Biopsy',
      keyTakeaway: 'Avoids Invasive Biopsy in Most Cases',
      question: 'Can non-invasive fibrosis staging replace a liver biopsy?',
      answer: 'In the vast majority of MASLD, viral hepatitis, and alcohol-related evaluations, transient elastography safely avoids liver biopsy while allowing repeatable monitoring every 6–12 months. Biopsy is reserved only for rare indeterminate or autoimmune overlap scenarios.',
    },
    {
      topic: 'Reports',
      keyTakeaway: 'Same-Day WhatsApp PDF + Printed Chart',
      question: 'When will I receive my Liver Fibrosis Assessment report?',
      answer: 'MD Radiologist-signed PDF reports with color-coded F0–F4 and S0–S3 staging charts are delivered on WhatsApp and in print within approximately 2 hours on the same day.',
    },
  ],
  relatedSlugs: [
    'liver-fibroscan',
    'liver-elastography',
    'liver-stiffness-test',
    'fatty-liver-assessment',
    'cirrhosis-screening',
    'chronic-liver-disease-screening',
  ],
  lastReviewed: LAST_REVIEWED,
};

/**
 * 10 unique, non-cannibalizing L3 Liver & FibroScan® service pillars under:
 *   /services/liver-health/liver-fibrosis-assessment/[service]
 *
 * Together with the L2.5 Sub-Hub (`liver-fibrosis-assessment`) and 3 synonym 301 aliases
 * (`fibroscan`, `fibroscan-test`, `hepatic-elastography`), these cover all 14 user-listed
 * Liver & FibroScan® services with zero duplicate metadata, copy, or cannibalization.
 */
export const STATIC_LIVER_FIBROSCAN_PAGES: LiverPageContent[] = [
  // 1. Primary Pillar — Liver FibroScan® (absorbs `fibroscan` & `fibroscan-test` via 301)
  {
    slug: 'liver-fibroscan',
    suiteId: 'core-vcte',
    keyword: 'Liver FibroScan® Test',
    secondaryKeywords: [
      'fibroscan test',
      'fibroscan',
      'fibroscan cost Navi Mumbai',
      'VCTE CAP liver scan',
      'painless liver scan',
    ],
    snomedCode: '443829004',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹5,500',
    defaultCatalogProcedureName: 'FibroScan Test',
    metaTitle: 'Liver FibroScan® Test Cost, Prep & Report | Henotic',
    metaDescription:
      'Book painless Liver FibroScan® (VCTE kPa + CAP™ dB/m) from ₹5,500. Calibrated S/M/XL & 100 Hz Spleen SSM probes, ~2 hr MD PDF, zero biopsy.',
    h1: 'Liver FibroScan® Test — VCTE, CAP™ & Rates',
    heroSubtitle:
      'Gold-standard, needle-free FibroScan® measuring liver stiffness (kPa, F0–F4) and hepatic fat (CAP™ dB/m, S0–S3) in 10 minutes — auto-matched S, M, XL & 100 Hz Spleen SSM probes with same-day ~2 hr MD PDF.',
    eyebrow: 'Flagship Elastography · 107 Protocols · Zero Radiation',
    intro:
      'The Liver FibroScan® Test is a rapid, painless bedside alternative to liver biopsy that evaluates both scarring (fibrosis) and fat buildup (steatosis) during a single 10-minute appointment. Whether ordered after an incidental fatty liver ultrasound, raised SGPT/SGOT, Type 2 Diabetes review, or Hepatitis B/C follow-up, every Henotic scan adheres strictly to WFUMB quality gating (≥10 valid readings, IQR/median ≤30%).',
    quickAnswer:
      'Book a Liver FibroScan® Test at Henotic Diagnostics from ₹5,500 (follow-up) or ₹7,500 (baseline VCTE + CAP™). Zero needles, zero contrast dye, and zero radiation — requires only a 3-hour light fast (water allowed) and delivers MD-signed kPa fibrosis (F0–F4) and CAP™ fat (S0–S3) reports via WhatsApp in ~2 hours.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilitySuite,
      'Dedicated Liver FibroScan test examination room at Henotic Diagnostics',
      'Liver FibroScan® Test Suite — Henotic Diagnostics',
      'Painless 10-minute FibroScan® examination measuring kPa stiffness and CAP™ fat scores.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Private FibroScan liver test examination suite at Henotic Diagnostics',
        'FibroScan® Examination Suite — Henotic Diagnostics',
        'Quiet, private suite dedicated to painless VCTE + CAP™ Liver FibroScan® testing.',
      ),
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'FibroScan VCTE shear-wave transducer and CAP fat quantification console',
        'FibroScan® VCTE + CAP™ Transducer — Henotic Diagnostics',
        'Auto-calibrated S, M, XL & 100 Hz SSM probes for accurate readings across all body types.',
      ),
      makeImg(
        LIVER_IMAGES.facilityHygiene,
        'Sterile FibroScan probe sanitization and acoustic gel prep station',
        'Probe Hygiene & Setup — Henotic Diagnostics',
        'Hospital-grade per-patient probe disinfection and calibrated warm gel preparation.',
      ),
    ],
    whoShouldBook: [
      'Patients seeking a painless alternative to liver biopsy for unexplained abnormal LFT (SGPT/SGOT/GGT)',
      'Individuals with fatty liver reported on routine abdominal ultrasound needing exact kPa + CAP™ scores',
      'Adults with Type 2 Diabetes, high BMI, dyslipidemia, or metabolic syndrome undergoing baseline staging',
      'Chronic Hepatitis B, Hepatitis C, alcohol-related, or autoimmune liver patients tracking progression',
      'Previously scanned patients comparing 6- or 12-month regression trends using matched probe depth',
    ],
    sections: [
      {
        heading: 'Two Objective Numbers in One 10-Minute Visit: kPa + CAP™',
        body: 'FibroScan® emits a gentle, barely felt 50 Hz mechanical pulse between your lower right ribs and measures shear-wave velocity through liver parenchyma. Faster waves signify stiffer, scarred tissue (kPa, F0–F4), while simultaneous ultrasound attenuation (CAP™ dB/m) grades liver fat deposition (S0–S3).',
      },
      {
        heading: 'Why S, M & XL Calibrated Probes Matter for Indian Body Types',
        body: 'Skin-to-liver capsule depth varies widely across pediatric, lean, and higher-BMI adults. Using the wrong probe causes failed acquisitions or falsely elevated stiffness. Henotic auto-matches S (pediatric), M (≤25 mm depth), and XL (>25 mm depth) transducers for consistent, low-IQR accuracy.',
      },
      {
        heading: 'Transparent FibroScan® Pricing (₹5,500–₹9,500)',
        body: 'Follow-up liver elastography is ₹5,500, standard baseline FibroScan® VCTE + CAP™ is ₹7,500, diabetes/HBV/HCV/autoimmune/pediatric protocols are ₹8,000, alcohol fibrosis staging is ₹8,500, and dual-organ MASLD/MASH, cACLD, PBC, and 100 Hz Spleen SSM protocols are ₹9,500 with zero hidden fees.',
      },
    ],
    faqs: [
      {
        topic: 'Cost',
        keyTakeaway: '₹5,500 Follow-Up · ₹7,500 Baseline VCTE + CAP™',
        question: 'What is the cost of a Liver FibroScan® test?',
        answer: 'A follow-up Liver FibroScan® costs ₹5,500, a standard baseline FibroScan® Test (VCTE + CAP™) costs ₹7,500, targeted diabetes/HBV/HCV/pediatric scans are ₹8,000, alcohol fibrosis is ₹8,500, and MASLD/MASH or dual-organ 100 Hz Spleen SSM assessments are ₹9,500.',
      },
      {
        topic: 'Fasting',
        keyTakeaway: '3 Hr Light Fast · Plain Water Permitted',
        question: 'How many hours of fasting are needed for a FibroScan® test?',
        answer: 'Fast lightly for 3 hours from food, milk, tea, coffee, or soft drinks before your FibroScan®. Plain water and essential daily medications are allowed. If adding 100 Hz Spleen Stiffness (SSM), fast for 3–4 hours.',
      },
      {
        topic: 'Safety',
        keyTakeaway: 'Zero Pain · Zero Radiation · Drive Home Immediately',
        question: 'Is the Liver FibroScan® test painful or risky?',
        answer: 'No. FibroScan® is 100% painless, needle-free, contrast-free, and uses zero ionizing radiation or sedation. You can return straight to work or drive home right after the 10-minute exam.',
      },
      {
        topic: 'Scores',
        keyTakeaway: 'kPa = Fibrosis (F0–F4) · dB/m = Fat (S0–S3)',
        question: 'What is the normal range for a FibroScan® report?',
        answer: 'Generally, liver stiffness below 7.0 kPa indicates minimal or no fibrosis (F0–F1), while CAP™ below 248 dB/m represents normal fat content (S0). Cutoffs vary slightly by underlying cause (MASLD vs HBV/HCV vs cholestasis), so your physician interprets results in clinical context.',
      },
      {
        topic: 'Report Time',
        keyTakeaway: 'Same-Day WhatsApp PDF in ~2 Hours',
        question: 'How quickly do I get my FibroScan® report?',
        answer: 'Reports signed by Dr. Prathibha Patil (MD Radiodiagnosis, FRCR UK) with color-coded staging charts and IQR reliability metrics are delivered on WhatsApp and in print within ~2 hours.',
      },
      {
        topic: 'Probes',
        keyTakeaway: 'Dedicated XL Probe for High BMI',
        question: 'Can overweight or diabetic patients get accurate FibroScan® results?',
        answer: 'Yes. We maintain calibrated XL transducers engineered for skin-to-capsule depths exceeding 25 mm, preventing failed shots and artificially inflated readings. Early 7:30 AM fasting slots are ideal for diabetic patients.',
      },
    ],
    relatedSlugs: [
      'liver-elastography',
      'fatty-liver-assessment',
      'liver-stiffness-test',
      'cirrhosis-screening',
      'chronic-liver-disease-screening',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 2. Liver Elastography (absorbs `hepatic-elastography` via 301)
  {
    slug: 'liver-elastography',
    suiteId: 'core-vcte',
    keyword: 'Liver Elastography',
    secondaryKeywords: [
      'hepatic elastography',
      'transient elastography VCTE',
      'shear wave liver elastography',
      'ultrasound elastography liver',
    ],
    snomedCode: '443829004',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹5,500',
    defaultCatalogProcedureName: 'Liver Elastography',
    metaTitle: 'Liver Elastography (VCTE) Cost & Guide | Henotic',
    metaDescription:
      'Quantitative Liver & Hepatic Elastography (VCTE) from ₹5,500. Compare VCTE vs 2D-SWE vs MRE, S/M/XL probes, IQR ≤30% QA & ~2 hr MD PDF.',
    h1: 'Liver Elastography — VCTE Shear-Wave Staging',
    heroSubtitle:
      'High-reproducibility hepatic elastography translating shear-wave velocity (m/s) into kilopascals (kPa) — calibrated S, M & XL transducers for adult, high-BMI, follow-up, and pediatric liver evaluation.',
    eyebrow: 'Shear-Wave Physics · VCTE vs 2D-SWE vs MRE · WFUMB QA',
    intro:
      'Liver Elastography (also termed hepatic elastography) measures how quickly acoustic shear waves travel across right-lobe liver parenchyma. Because fibrous collagen increases tissue rigidity, shear-wave speed provides an objective physical biomarker of liver scarring validated across EASL, AASLD, Baveno VII, and INASL international guidelines.',
    quickAnswer:
      'Liver Elastography at Henotic Diagnostics starts at ₹5,500 (serial follow-up) and ₹7,500 (baseline VCTE study). Performed via painless, radiation-free Vibration-Controlled Transient Elastography (VCTE) with ≥10 valid shots, IQR/median ≤30% gating, and same-day MD-signed kPa staging PDFs in ~2 hours.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityEquipment,
      'Hepatic liver elastography VCTE shear-wave probe system at Henotic Diagnostics',
      'Liver Elastography System — Henotic Diagnostics',
      'Precision 50 Hz shear-wave hepatic elastography probe with automated depth selection.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'Advanced hepatic elastography transducer probe at Henotic Diagnostics',
        'VCTE Shear-Wave Transducer — Liver Elastography',
        'Controlled 50 Hz vibration pulse accurately tracks shear-wave propagation speed (kPa).',
      ),
      makeImg(
        LIVER_IMAGES.facilityComfort,
        'Ergonomic supine couch for painless liver elastography imaging',
        'Patient Comfort Space — Liver Elastography',
        'Relaxed intercostal positioning maximizes acoustic window clarity and low IQR variance.',
      ),
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'MD Radiologist reviewing hepatic elastography F0-F4 curves',
        'Elastography Reporting — Henotic Diagnostics',
        'Structured comparison of VCTE reliability metrics, probe type & prior baseline trend.',
      ),
    ],
    whoShouldBook: [
      'Patients prescribed “Hepatic Elastography” or “Liver VCTE” by a gastroenterologist or hepatologist',
      'Repeat follow-up patients requiring identical-probe serial comparison to verify fibrosis regression',
      'Pediatric and adolescent patients needing radiation-free, sedation-free S/M-probe stiffness testing',
      'Patients evaluated for drug-induced hepatotoxicity (methotrexate, amiodarone, tamoxifen, post-ATT)',
      'Individuals with borderline FIB-4 (≥1.3) or elevated APRI blood fibrosis scores needing direct confirmation',
    ],
    sections: [
      {
        heading: 'VCTE vs 2D-SWE vs MR Elastography (MRE): Which One Do You Need?',
        body: 'Vibration-Controlled Transient Elastography (VCTE / FibroScan®) is the fastest, most extensively validated office-based method with standardized Baveno VII and EASL cutoffs and built-in CAP™ fat scoring. MR Elastography (MRE) is reserved for complex severe obesity, ascites, or focal tumor mapping where cross-sectional MRI is already ordered.',
      },
      {
        heading: 'Understanding Shear-Wave Reliability Metrics (IQR/Median ≤30%)',
        body: 'Not all elastography printouts are clinically valid. WFUMB 2024 standards require at least 10 valid measurements obtained after a 3-hour fast with an interquartile range divided by median (IQR/M) of 30% or lower. Every Henotic report prints the exact shot count, IQR/M %, and probe size.',
      },
      {
        heading: 'Pediatric & Serial Matched-Probe Elastography',
        body: 'Children require smaller S-probe intercostal spacing without sedation or ionizing radiation (₹8,000), while adults returning for 6- or 12-month regression checks benefit from matched-probe follow-up scans starting at ₹5,500.',
      },
    ],
    faqs: [
      {
        topic: 'Terminology',
        keyTakeaway: 'FibroScan® Is the Standardized VCTE Brand',
        question: 'Is Liver Elastography the same as Hepatic Elastography or FibroScan®?',
        answer: 'Yes. “Hepatic elastography” and “liver elastography” are clinical terms for measuring liver tissue stiffness with shear waves. FibroScan® is the gold-standard brand of Vibration-Controlled Transient Elastography (VCTE) featuring dedicated S, M, XL, and 100 Hz spleen probes.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹5,500 Follow-Up · ₹7,500 Baseline · ₹8,000 Pediatric',
        question: 'What is the price of Liver Elastography?',
        answer: 'Baseline Liver Elastography (VCTE) is ₹7,500, serial follow-up elastography is ₹5,500, pediatric S/M-probe elastography is ₹8,000, and dual-organ 100 Hz spleen + liver elastography is ₹9,500.',
      },
      {
        topic: 'Quality',
        keyTakeaway: '≥10 Valid Shots & IQR/Median ≤30%',
        question: 'How do you ensure a liver elastography reading is accurate?',
        answer: 'We verify a 3-hour fast, pause alcohol/heavy workouts for 24 hours, select the proper S/M/XL probe depth, capture ≥10 valid shear-wave shots, and confirm IQR/median ≤30% before Dr. Prathibha Patil signs off on the report.',
      },
      {
        topic: 'Medication',
        keyTakeaway: 'Ideal for Methotrexate & Long-Term Drug Checks',
        question: 'Why do dermatologists and rheumatologists order liver elastography?',
        answer: 'Patients taking long-term methotrexate for psoriasis or rheumatoid arthritis face silent drug-induced fibrosis risk. Annual VCTE elastography monitors stiffness safely without repeated liver biopsies.',
      },
      {
        topic: 'Vs MRI',
        keyTakeaway: 'Faster, Lower Cost & Zero Contrast/Claustrophobia',
        question: 'When is VCTE preferred over MR Elastography (MRE)?',
        answer: 'VCTE is preferred for nearly all routine MASLD, HBV/HCV, drug monitoring, and cirrhosis screening visits because it takes 10 minutes on an open couch with no MRI tunnel, contrast, or high cost. MRE is reserved for marked ascites or concurrent liver mass MRI.',
      },
      {
        topic: 'Timing',
        keyTakeaway: '10–15 Min Visit · ~2 Hr PDF Delivery',
        question: 'How long does hepatic elastography take?',
        answer: 'Standard liver elastography takes 10–15 minutes inside our private suite, with same-day digital PDF and printed reports ready within ~2 hours.',
      },
    ],
    relatedSlugs: [
      'liver-fibroscan',
      'liver-stiffness-test',
      'fatty-liver-assessment',
      'cirrhosis-screening',
      'liver-health-assessment',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 3. Fatty Liver Assessment (CAP™ & MASLD)
  {
    slug: 'fatty-liver-assessment',
    suiteId: 'fatty-masld',
    keyword: 'Fatty Liver Assessment',
    secondaryKeywords: [
      'CAP steatosis assessment',
      'MASLD assessment',
      'MASH liver test',
      'NAFLD NASH staging',
    ],
    snomedCode: '197321007',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹7,500',
    defaultCatalogProcedureName: 'Fatty Liver Assessment',
    metaTitle: 'Fatty Liver Assessment: CAP™ & MASLD Staging | Henotic',
    metaDescription:
      'Quantitative Fatty Liver Assessment using CAP™ (S0–S3 dB/m) & VCTE (kPa) from ₹7,500. EASL 2024 MASLD/MASH risk staging with XL probe.',
    h1: 'Fatty Liver Assessment — CAP™ & MASLD Staging',
    heroSubtitle:
      'Move beyond vague fatty liver labels with simultaneous Controlled Attenuation Parameter (CAP™ dB/m, S0–S3) fat quantification and F0–F4 fibrosis staging (kPa) aligned with EASL 2024 MASLD/MASH guidelines.',
    eyebrow: 'CAP™ Steatosis (dB/m) · EASL 2024 MASLD / MASH · XL Ready',
    intro:
      'Modern hepatology has transitioned from NAFLD/NASH terminology to Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD) and MASH. Our Fatty Liver Assessment measures exact intrahepatic fat attenuation (CAP™ dB/m) alongside tissue scarring (kPa) so your physician knows whether you have benign simple steatosis or fibrotic MASH requiring closer care.',
    quickAnswer:
      'Henotic Diagnostics offers a comprehensive Fatty Liver Assessment using FibroScan® CAP™ + VCTE at ₹7,500 (or ₹9,500 for full MASLD/MASH risk dossiers). It grades fat from S0 (<248 dB/m) to S3 (≥280 dB/m) and fibrosis from F0 to F4 (kPa) in one painless 10–15 minute visit with ~2 hr MD PDF reporting.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityComfort,
      'Comfortable Fatty Liver Assessment CAP steatosis examination suite at Henotic Diagnostics',
      'Fatty Liver Assessment Suite — Henotic Diagnostics',
      'Quantitative S0–S3 CAP™ steatosis and F0–F4 fibrosis staging in a calm private suite.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityComfort,
        'Fatty liver CAP assessment scanning space at Henotic Diagnostics',
        'CAP™ Steatosis Examination Room — Henotic Diagnostics',
        'Painless right-intercostal positioning for accurate hepatic fat attenuation grading.',
      ),
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'Calibrated M and XL FibroScan probes for fatty liver MASLD assessment',
        'M / XL Steatosis Probes — Henotic Diagnostics',
        'Dedicated XL probe guarantees accurate CAP™ dB/m readings in higher-BMI patients.',
      ),
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'Private hepatology room for MASLD and MASH fatty liver report counseling',
        'MASLD / MASH Review Room — Henotic Diagnostics',
        'Actionable EASL 2024 staging charts tracking lifestyle and metabolic therapy response.',
      ),
    ],
    whoShouldBook: [
      'Patients seeking quantitative MASLD (formerly NAFLD) or MASH (formerly NASH) staging',
      'Individuals tracking hepatic fat reduction after 5–10% weight loss, diet change, or GLP-1 therapy',
      'Normal-BMI (“lean MASLD”) Indian adults with high triglycerides, visceral fat, or raised SGPT',
      'Women with PCOS or prior gestational diabetes flagged for metabolic fatty liver risk',
      'Patients needing simultaneous S0–S3 fat (dB/m) and F0–F4 stiffness (kPa) before initiating treatment',
    ],
    sections: [
      {
        heading: 'CAP™ Steatosis Cutoffs: S0 through S3 Explained',
        body: 'Controlled Attenuation Parameter (CAP™) measures how strongly liver tissue attenuates ultrasound energy in decibels per meter (dB/m): S0 (<248 dB/m, normal <10% fat), S1 (248–267 dB/m, mild), S2 (268–279 dB/m, moderate), and S3 (≥280 dB/m, severe ≥66% fatty infiltration).',
      },
      {
        heading: 'Simple Steatosis (MASLD) vs Fibrotic MASH — Why Stiffness Matters',
        body: 'Fat alone (high CAP™ with low <7.0 kPa stiffness) is largely reversible with lifestyle optimization. When inflammation triggers fibrosis (≥7.0–8.0 kPa), long-term cardiovascular and cirrhosis risks rise steeply — making paired CAP™ + kPa far more actionable than fat grading alone.',
      },
      {
        heading: 'Lean MASLD & Indian Population Context (INASL 2024)',
        body: 'Indian adults frequently develop clinically significant fatty liver at lower BMI thresholds (23–25 kg/m²) due to higher visceral adiposity. Our assessment incorporates INASL 2024 guidance alongside exact CAP™ and kPa documentation for nuanced physician decision-making.',
      },
    ],
    faqs: [
      {
        topic: 'CAP™ Grades',
        keyTakeaway: 'S0 <248 · S1 248–267 · S2 268–279 · S3 ≥280 dB/m',
        question: 'What are normal and severe CAP™ fatty liver scores?',
        answer: 'A CAP™ score below 248 dB/m is generally normal (S0). Mild steatosis (S1) falls between 248–267 dB/m, moderate (S2) is 268–279 dB/m, and severe fatty liver (S3) is 280 dB/m or higher.',
      },
      {
        topic: 'MASLD vs NAFLD',
        keyTakeaway: 'Updated Medical Term for Metabolic Fatty Liver',
        question: 'What is the difference between NAFLD/NASH and MASLD/MASH?',
        answer: 'In 2023–2024, global liver societies renamed NAFLD to MASLD (Metabolic Dysfunction-Associated Steatotic Liver Disease) and NASH to MASH to reflect the direct role of cardiometabolic risk factors like insulin resistance, dyslipidemia, and central obesity.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Fatty Liver · ₹9,500 Full MASLD/MASH Dossier',
        question: 'How much does a Fatty Liver or MASLD Assessment cost?',
        answer: 'Standard Fatty Liver Assessment (CAP™ + VCTE) and NAFLD staging cost ₹7,500. Full EASL/AASLD MASLD, MASH, and NASH risk stratification dossiers cost ₹9,500, and weight-loss CAP™ re-scans cost ₹5,500.',
      },
      {
        topic: 'Reversibility',
        keyTakeaway: '7–10% Weight Loss Can Significantly Lower CAP™',
        question: 'Can fatty liver CAP™ scores actually improve over time?',
        answer: 'Yes. Studies show sustained 5–10% weight reduction, reduced refined sugar intake, and regular aerobic/resistance exercise can measurably lower both CAP™ (dB/m) and early kPa stiffness within 6–12 months.',
      },
      {
        topic: 'Lean Fatty Liver',
        keyTakeaway: 'Affects Normal-BMI Indian Adults Too',
        question: 'Can thin or normal-weight people have fatty liver?',
        answer: 'Yes — “lean MASLD” is common in South Asian populations due to central visceral fat, elevated triglycerides, and insulin resistance. CAP™ + VCTE quantifies liver fat objectively regardless of body weight.',
      },
      {
        topic: 'Prep',
        keyTakeaway: '3 Hr Light Fast · 24 Hr No Alcohol',
        question: 'How do I prepare for a CAP™ fatty liver assessment?',
        answer: 'Fast lightly for 3 hours (water allowed), skip alcohol and strenuous workouts for 24 hours prior, and bring recent LFT, HbA1c, lipid profile, or ultrasound reports.',
      },
    ],
    relatedSlugs: [
      'fatty-liver-scan',
      'fatty-liver-screening',
      'liver-fibroscan',
      'liver-health-assessment',
      'liver-stiffness-test',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 4. Fatty Liver Screening (Type 2 Diabetes, Obesity & Metabolic Risk)
  {
    slug: 'fatty-liver-screening',
    suiteId: 'fatty-masld',
    keyword: 'Fatty Liver Screening',
    secondaryKeywords: [
      'diabetes fatty liver test',
      'XL probe FibroScan obesity',
      'metabolic syndrome liver screening',
      'prediabetes liver test',
    ],
    snomedCode: '197321007',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹7,500',
    defaultCatalogProcedureName: 'Liver Fibrosis Assessment in Type 2 Diabetes',
    metaTitle: 'Fatty Liver Screening for Diabetes & High BMI | Henotic',
    metaDescription:
      'Dedicated Fatty Liver Screening for Type 2 Diabetes, high BMI & metabolic syndrome with calibrated XL probe & 7:30 AM fasting slots. From ₹7,500.',
    h1: 'Fatty Liver Screening — Diabetes, High BMI & XL Probe',
    heroSubtitle:
      'Early metabolic liver screening aligned with ADA & EASL guidelines — featuring calibrated XL transducers (>25 mm depth), gentle 7:30 AM diabetic fasting slots, and quantitative CAP™ + kPa risk stratification.',
    eyebrow: 'ADA / EASL Metabolic Screening · Early 7:30 AM Slots · XL Probe',
    intro:
      'Over 60–70% of adults with Type 2 Diabetes and central obesity harbor silent fatty liver — yet many show completely normal SGOT/SGPT blood enzymes. Fatty Liver Screening uses calibrated M and XL FibroScan® probes to identify hidden F2–F3 fibrosis years before symptoms arise, while prioritizing safe early-morning fasting slots.',
    quickAnswer:
      'Fatty Liver Screening for metabolic risk (Type 2 Diabetes, obesity, prediabetes, dyslipidemia, OSA) costs ₹7,500–₹8,000 at Henotic Diagnostics. Dedicated XL probes ensure accurate CAP™ fat (dB/m) and stiffness (kPa) readings in higher-BMI adults, with early 7:30–9:30 AM diabetic fasting slots and ~2 hr MD PDFs.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityHygiene,
      'Calibrated XL probe preparation for diabetes and high-BMI fatty liver screening',
      'XL-Probe Fatty Liver Screening — Henotic Diagnostics',
      'Pre-staged XL transducer guarantees low-IQR accuracy for Type 2 Diabetes & higher BMI.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityHygiene,
        'FibroScan XL probe hygiene and calibration for metabolic screening',
        'High-BMI XL Probe Prep — Henotic Diagnostics',
        'Sterile M & XL transducer selection prevents failed shots in deeper abdominal walls.',
      ),
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Private morning fasting fatty liver screening suite at Henotic Diagnostics',
        'Morning Diabetic Slot Suite — Henotic Diagnostics',
        'Priority 7:30–9:30 AM fasting appointments coordinated around insulin & diabetes meds.',
      ),
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'Metabolic liver screening report consultation at Henotic Diagnostics',
        'Cardiometabolic Risk Report — Henotic Diagnostics',
        'Clear risk-tiered PDF integrating CAP™ fat, kPa fibrosis & prior HbA1c/lipid records.',
      ),
    ],
    whoShouldBook: [
      'Adults living with Type 2 Diabetes or prediabetes (HbA1c ≥5.7%) recommended for ADA liver screening',
      'Higher-BMI or centrally obese patients needing dedicated XL-probe depth accuracy (>25 mm)',
      'Individuals with high triglycerides, low HDL, or hypertension being evaluated for metabolic syndrome',
      'Women with PCOS, hypothyroidism, or prior gestational diabetes seeking preventive screening',
      'Patients with obstructive sleep apnea (OSA) or sedentary desk lifestyles checking silent liver risk',
    ],
    sections: [
      {
        heading: 'Why Diabetic Patients Shouldn’t Wait for Abnormal LFTs',
        body: 'Insulin resistance drives fat accumulation and silent fibrogenesis simultaneously. Current international guidelines advise proactive liver stiffness screening in all adults with Type 2 Diabetes or metabolic syndrome plus elevated FIB-4 — even when routine SGOT/SGPT stay inside lab reference ranges.',
      },
      {
        heading: 'Eliminating Failed Scans With Dedicated XL Transducers',
        body: 'Standard M-probe machines frequently return invalid shots or artificially high kPa values in patients with elevated BMI or wider skin-to-capsule depth (>25 mm). Henotic pre-stages calibrated XL probes automatically to deliver reliable IQR/median ≤30% measurements on the first visit.',
      },
      {
        heading: 'Diabetic-Friendly Early 7:30 AM Fasting Scheduling',
        body: 'Because FibroScan® requires only a 3-hour light fast (plain water allowed), reserving a 7:30–9:30 AM slot keeps morning sugar control safe, avoids prolonged hunger, and allows convenient pairing with fasting HbA1c, lipid, or LFT blood tests.',
      },
    ],
    faqs: [
      {
        topic: 'Diabetes',
        keyTakeaway: 'Recommended Even With Normal SGPT / SGOT',
        question: 'Should every Type 2 Diabetes patient get a Fatty Liver Screening?',
        answer: 'ADA and EASL guidelines strongly recommend non-invasive fibrosis screening (starting with FIB-4 and reflex FibroScan® VCTE) for adults with Type 2 Diabetes, as up to 1 in 6 may have silent F2–F3 fibrosis despite normal liver enzymes.',
      },
      {
        topic: 'XL Probe',
        keyTakeaway: 'Accurate for High BMI (>30 kg/m²)',
        question: 'How does the XL probe improve accuracy for higher-BMI patients?',
        answer: 'The XL transducer uses a lower ultrasonic frequency and deeper measurement window (35–75 mm) tailored to deeper skin-to-liver capsule distances (>25 mm), sharply cutting failed exams and false-positive high stiffness readings.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Obesity XL · ₹8,000 Diabetes Screen',
        question: 'What is the tariff for Diabetes or XL-Probe Fatty Liver Screening?',
        answer: 'High-BMI / Obesity XL-probe fatty liver screening costs ₹7,500, and the dedicated Type 2 Diabetes Liver Fibrosis Assessment costs ₹8,000 — inclusive of CAP™ fat and kPa stiffness scoring.',
      },
      {
        topic: 'Meds & Sugar',
        keyTakeaway: 'Book 7:30 AM Slot · Sip Plain Water',
        question: 'How should diabetic patients manage morning tablets or insulin before the scan?',
        answer: 'Book an early 7:30–9:30 AM slot so you finish right after a 3-hour light fast. Sip plain water freely and follow your physician’s advice regarding morning hypoglycemic tablets or insulin timing.',
      },
      {
        topic: 'Pre-Bariatric',
        keyTakeaway: 'Tracks Baseline & Post-Surgery Improvement',
        question: 'Is this screening used before and after bariatric surgery or GLP-1 therapy?',
        answer: 'Yes. Pre-bariatric XL-probe scans document baseline occult cirrhosis risk, and 6–18 month follow-up scans (₹5,500–₹7,500) objectively measure fatty liver and fibrosis regression.',
      },
      {
        topic: 'Report Delivery',
        keyTakeaway: 'WhatsApp PDF + Print in ~2 Hours',
        question: 'When will my diabetologist or physician receive the screening report?',
        answer: 'Your MD-signed PDF report with CAP™ dB/m, kPa stage, and probe QA metrics arrives on WhatsApp within ~2 hours so you can forward it straight to your specialist.',
      },
    ],
    relatedSlugs: [
      'fatty-liver-assessment',
      'fatty-liver-scan',
      'liver-fibroscan',
      'liver-screening',
      'liver-health-assessment',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 5. Fatty Liver Scan (Grade 1, 2 & 3 Quantification)
  {
    slug: 'fatty-liver-scan',
    suiteId: 'fatty-masld',
    keyword: 'Fatty Liver Scan',
    secondaryKeywords: [
      'grade 1 fatty liver scan',
      'grade 2 fatty liver test',
      'grade 3 fatty liver FibroScan',
      'quantitative fatty liver test',
    ],
    snomedCode: '197321007',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹7,500',
    defaultCatalogProcedureName: 'FibroScan for Fatty Liver',
    metaTitle: 'Fatty Liver Scan: Grade 1, 2 & 3 Fat Score | Henotic',
    metaDescription:
      'Upgrade Grade 1, 2 or 3 ultrasound fatty liver results into exact CAP™ (dB/m) & kPa scarring scores with a painless 10-min Fatty Liver Scan. ₹7,500.',
    h1: 'Fatty Liver Scan — Grade 1, 2 & 3 Quantification',
    heroSubtitle:
      'Just told you have “Grade 1” or “Grade 2 fatty liver” on ultrasound? Our painless 10-minute Fatty Liver Scan measures exact CAP™ fat (dB/m) and checks whether silent scarring (kPa) has begun.',
    eyebrow: 'Grade 1 / 2 / 3 Clarification · Radiation-Free · 10 Min',
    intro:
      'Most patients discover fatty liver incidentally during an annual abdominal ultrasound labeled “Grade 1,” “Grade 2,” or “Grade 3.” Because ultrasound grading is subjective and cannot detect early liver scarring, a quantitative Fatty Liver Scan (CAP™ + VCTE) provides the exact numeric baseline needed to guide diet, exercise, or specialist care.',
    quickAnswer:
      'A quantitative Fatty Liver Scan (FibroScan® CAP™ + VCTE) at Henotic Diagnostics costs ₹7,500 and takes 10–15 minutes. It converts subjective Grade 1/2/3 ultrasound notes into objective CAP™ dB/m steatosis grades (S0–S3) and F0–F4 fibrosis stiffness (kPa) with same-day ~2 hr MD PDF reporting.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilitySuite,
      'Quantitative Grade 1 2 3 Fatty Liver Scan suite at Henotic Diagnostics',
      'Quantitative Fatty Liver Scan — Henotic Diagnostics',
      'Converts subjective ultrasound fatty liver grades into exact dB/m fat & kPa stiffness scores.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Private fatty liver scan room for Grade 1 2 3 quantification',
        'Fatty Liver Scan Suite — Henotic Diagnostics',
        'Zero-radiation 10-minute scan clarifying incidental ultrasound fatty liver findings.',
      ),
      makeImg(
        LIVER_IMAGES.facilityComfort,
        'Patient comfort couch during quantitative fatty liver scan',
        'Comfortable Supine Scanning — Henotic Diagnostics',
        'No needles, no contrast dye, no gown — return straight to your daily routine.',
      ),
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'FibroScan probe quantifying liver fat attenuation dB/m',
        'CAP™ Attenuation Console — Henotic Diagnostics',
        'Detects mild 5–10% steatosis changes that routine ultrasound easily misses.',
      ),
    ],
    whoShouldBook: [
      'Adults told they have “Grade 1 Fatty Liver” seeking to rule out hidden fibrosis before relaxing',
      'Patients with “Grade 2 Fatty Liver” tracking measurable dB/m fat reversal after lifestyle changes',
      'Patients with “Grade 3 Severe Fatty Liver” screening for co-existing F2–F4 inflammatory scarring',
      'Individuals whose ultrasound noted “coarse echotexture” or “mild hepatomegaly” needing clarity',
      'Repeat patients comparing exact numeric drop in fat (dB/m) rather than vague ultrasound text',
    ],
    sections: [
      {
        heading: 'Grade 1 vs Grade 2 vs Grade 3 — Ultrasound vs CAP™ Scan',
        body: 'Routine ultrasound brightness depends heavily on operator settings and machine gain, and usually only spots fat once >20–30% of liver cells are affected. A FibroScan® Fatty Liver Scan detects steatosis as low as 5–10% and tracks subtle improvements in exact dB/m numbers.',
      },
      {
        heading: 'Checking the Hidden Question: Is There Any Scarring (kPa)?',
        body: 'Two people can both have “Grade 2 fatty liver” — one with soft, healthy 4.8 kPa tissue and another with 9.2 kPa F2/F3 scarring. Only a paired kPa + CAP™ Fatty Liver Scan separates reversible fat from actionable fibrosis.',
      },
      {
        heading: 'Easy Follow-Up Benchmarking Every 6–12 Months',
        body: 'Once your baseline dB/m and kPa are logged with the exact S, M, or XL probe, follow-up scans (₹5,500) give immediate visual proof showing whether nutrition, exercise, or prescribed medication is working.',
      },
    ],
    faqs: [
      {
        topic: 'Grade 1',
        keyTakeaway: 'Confirms Whether Grade 1 Is Simple Fat or Early Scarring',
        question: 'Do I need a Fatty Liver Scan if my ultrasound says Grade 1 fatty liver?',
        answer: 'If Grade 1 fatty liver is accompanied by raised SGPT/SGOT, diabetes, central obesity, high triglycerides, or age 40+, a baseline CAP™ + kPa scan gives peace of mind by confirming no silent fibrosis is present and sets a numeric fat score to track.',
      },
      {
        topic: 'Grade 2 & 3',
        keyTakeaway: 'Strongly Advised to Check F2–F4 Fibrosis Risk',
        question: 'How urgent is a scan for Grade 2 or Grade 3 fatty liver?',
        answer: 'Grade 2 and Grade 3 carry a higher likelihood of co-existing inflammation (MASH) and progressive fibrosis. A quantitative scan helps your physician prioritize targeted lifestyle therapy or hepatology follow-up promptly.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Scan · ₹5,500 Follow-Up Re-Scan',
        question: 'What is the price of a Fatty Liver Scan?',
        answer: 'A complete Fatty Liver Scan (FibroScan® for Fatty Liver with CAP™ dB/m + VCTE kPa) costs ₹7,500. Severe Grade 3 comprehensive assessment is ₹8,000, and serial follow-up re-scans cost ₹5,500.',
      },
      {
        topic: 'Vs Ultrasound',
        keyTakeaway: 'Measures Both Fat Numbers & Tissue Stiffness',
        question: 'Why did my doctor ask for a Fatty Liver Scan after I already had an ultrasound?',
        answer: 'Ultrasound visualizes gross anatomy (gallstones, cysts, liver size) well, but cannot quantify tissue stiffness (fibrosis) or track small percentage drops in fat. CAP™ + VCTE fills that exact gap.',
      },
      {
        topic: 'Prep',
        keyTakeaway: '3 Hr Light Fast · Bring Prior Ultrasound',
        question: 'Should I bring my old abdominal ultrasound report?',
        answer: 'Yes. Carry your previous ultrasound PDF and recent LFT report so our radiologist can correlate your Grade 1/2/3 findings directly with quantitative CAP™ and kPa values.',
      },
      {
        topic: 'Safety',
        keyTakeaway: '100% Painless & Zero Radiation',
        question: 'Is a Fatty Liver Scan safe to repeat every year?',
        answer: 'Absolutely. Because it uses gentle shear waves with zero X-rays, needles, or contrast dye, it can be safely repeated every 6–12 months to confirm steady improvement.',
      },
    ],
    relatedSlugs: [
      'fatty-liver-assessment',
      'fatty-liver-screening',
      'liver-fibroscan',
      'liver-stiffness-test',
      'liver-screening',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 6. Liver Health Assessment (Comprehensive Baseline)
  {
    slug: 'liver-health-assessment',
    suiteId: 'core-vcte',
    keyword: 'Liver Health Assessment',
    secondaryKeywords: [
      'complete liver checkup',
      'comprehensive liver baseline',
      'liver wellness assessment',
      'FibroScan with LFT correlation',
    ],
    snomedCode: '27171005',
    loincCode: '24325-3',
    startingPriceLabel: 'From ₹7,500',
    defaultCatalogProcedureName: 'Comprehensive Baseline Liver Assessment',
    metaTitle: 'Liver Health Assessment: Baseline VCTE + CAP™ | Henotic',
    metaDescription:
      'Complete Liver Health Assessment pairing painless FibroScan® VCTE + CAP™ with probe QA audit & LFT/FIB-4 correlation. From ₹7,500, ~2 hr MD PDF.',
    h1: 'Comprehensive Liver Health Assessment',
    heroSubtitle:
      'Full-spectrum non-invasive liver wellness baseline uniting quantitative stiffness (kPa), hepatic fat (CAP™ dB/m), WFUMB quality logs, and clinical correlation with LFT, platelets, and metabolic blood markers.',
    eyebrow: 'Complete Hepatic Baseline · VCTE + CAP™ + LFT Context',
    intro:
      'Blood tests alone capture only today’s enzyme spill; ultrasound alone captures only gross shape. A Comprehensive Liver Health Assessment merges physical liver stiffness (kPa), quantitative fat loading (dB/m), and your clinical blood history (SGOT, SGPT, GGT, bilirubin, HbA1c, platelets) into one structured physician-ready dossier.',
    quickAnswer:
      'Henotic’s Comprehensive Liver Health Assessment starts at ₹7,500–₹8,000, delivering quantitative FibroScan® stiffness (kPa), CAP™ steatosis (dB/m), full WFUMB reliability log, and MD Radiologist synthesis correlated against your LFT/FIB-4 reports within ~2 hours.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityConsult,
      'Private Liver Health Assessment consultation and MD reporting room at Henotic Diagnostics',
      'Liver Health Assessment — Henotic Diagnostics',
      'Complete baseline dossier uniting elastography kPa, CAP™ fat & LFT blood context.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'Private hepatology consultation space for comprehensive liver health assessment',
        'Hepatology Consultation Room — Henotic Diagnostics',
        'Confidential review of integrated elastography, LFT & metabolic liver risk markers.',
      ),
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Private FibroScan room for baseline liver health assessment',
        'Baseline VCTE Suite — Henotic Diagnostics',
        'Establishes calibrated S/M/XL probe depth for lifelong annual liver wellness tracking.',
      ),
      makeImg(
        LIVER_IMAGES.facilityHygiene,
        'Probe hygiene and calibration station before liver wellness scan',
        'Quality-Assured Setup — Henotic Diagnostics',
        'Strict ISO 9001:2015 SOPs covering probe calibration, hygiene & digital traceability.',
      ),
    ],
    whoShouldBook: [
      'Adults aged 35–65 establishing a complete quantitative baseline alongside annual health checkups',
      'Patients with mildly raised SGOT/SGPT, GGT, or bilirubin seeking structured non-invasive clarity',
      'Professionals balancing travel, desk work, alcohol exposure, or irregular meals evaluating liver reserve',
      'Pre-operative patients verifying hepatic reserve prior to major elective surgery',
      'Seniors on multiple long-term prescriptions checking silent cumulative liver stress',
    ],
    sections: [
      {
        heading: 'Combining Structural, Functional & Mechanical Liver Insights',
        body: 'Optimal hepatology evaluation looks at three pillars: Blood Function (LFT, albumin, bilirubin, platelets/FIB-4), Structural Ultrasound (gallbladder, ducts, lesions), and Mechanical Elastography (FibroScan® kPa + CAP™). Correlating all three eliminates blind spots.',
      },
      {
        heading: 'What Your MD-Signed Liver Health Dossier Delivers',
        body: 'Every report includes (1) median kPa stiffness mapped to F0–F4, (2) CAP™ dB/m mapped to S0–S3, (3) full reliability audit (≥10 valid shots, IQR/median %, exact S/M/XL probe), and (4) MD Radiologist clinical notes tailored for your physician.',
      },
      {
        heading: 'Same-Day Integration With NABL Pathology Blood Panels',
        body: 'Need fresh LFT, HbA1c, lipid profile, or viral serology (HBsAg/anti-HCV)? Pair your morning fasting FibroScan® with our ISO 15189 NABL-accredited pathology draw in the same visit or via 24/7 home pickup.',
      },
    ],
    faqs: [
      {
        topic: 'Included',
        keyTakeaway: 'kPa + CAP™ + QA Audit + MD Radiologist Summary',
        question: 'What tests make up a complete Liver Health Assessment?',
        answer: 'At our elastography suite you receive quantitative VCTE liver stiffness (kPa), CAP™ hepatic fat quantification (dB/m), probe depth QA documentation, and an MD Radiologist clinical summary correlated with any prior LFT, FIB-4, or ultrasound reports you bring.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Executive · ₹8,000 Complete Baseline Dossier',
        question: 'How much does a Comprehensive Liver Health Assessment cost?',
        answer: 'The Executive Preventive Liver Health Panel costs ₹7,500, and the Comprehensive Baseline Liver Assessment dossier costs ₹8,000. Optional NABL LFT or viral blood tests can be added transparently.',
      },
      {
        topic: 'LFT Pairing',
        keyTakeaway: 'Normal LFTs Never Guarantee Zero Fibrosis',
        question: 'Do I still need a Liver Health Assessment if my LFT is normal?',
        answer: 'Yes, if you have risk factors like diabetes, central weight gain, alcohol intake, family liver history, or long-term medications. Silent F1–F2 fibrosis commonly progresses while LFT enzymes remain within normal limits.',
      },
      {
        topic: 'Pre-Op',
        keyTakeaway: 'Fast Hepatic Reserve Check Before Surgery',
        question: 'Is this assessment helpful before major surgery?',
        answer: 'Yes. Surgeons frequently request pre-operative liver stiffness screening to rule out occult compensated cirrhosis before major abdominal, bariatric, or orthopedic procedures.',
      },
      {
        topic: 'Prep',
        keyTakeaway: '3 Hr Light Fast · Bring Blood Reports',
        question: 'How should I prepare for my baseline assessment?',
        answer: 'Fast lightly for 3 hours (plain water allowed), skip alcohol and vigorous exercise for 24 hours, wear a loose top, and bring prior LFT, lipid, HbA1c, or ultrasound PDFs.',
      },
      {
        topic: 'Follow-Up',
        keyTakeaway: 'Annual Re-Checks From ₹5,500',
        question: 'How often should I repeat a Liver Health Assessment?',
        answer: 'If baseline results are normal (F0–F1, S0), physicians typically advise lifestyle upkeep and re-checking every 2–3 years; F2+ or high-risk patients benefit from 6–12 month follow-ups (₹5,500).',
      },
    ],
    relatedSlugs: [
      'liver-screening',
      'liver-fibroscan',
      'fatty-liver-assessment',
      'liver-stiffness-test',
      'chronic-liver-disease-screening',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 7. Liver Screening (Preventive & Asymptomatic Adults)
  {
    slug: 'liver-screening',
    suiteId: 'core-vcte',
    keyword: 'Liver Screening',
    secondaryKeywords: [
      'preventive liver scan',
      'silent liver disease screening',
      'medication liver toxicity scan',
      'annual liver screening test',
    ],
    snomedCode: '443829004',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹5,500',
    defaultCatalogProcedureName: 'Non-Invasive Liver Fibrosis Screening',
    metaTitle: 'Preventive Liver Screening: Silent Fibrosis Check | Henotic',
    metaDescription:
      'Early preventive Liver Screening detecting silent fibrosis before symptoms appear. Painless 10-min FibroScan® from ₹5,500, zero radiation, ~2 hr PDF.',
    h1: 'Preventive Liver Screening — Silent Early Detection',
    heroSubtitle:
      'The liver has no pain nerves — silent scarring progresses quietly for years. Our fast, radiation-free preventive Liver Screening catches early F1–F2 stiffening and steatosis while fully reversible.',
    eyebrow: 'Preventive Hepatology · Medication Safety · Early Reversal Window',
    intro:
      'Chronic liver disease rarely causes pain, jaundice, or fatigue until late stages. Proactive Liver Screening is designed for asymptomatic adults, corporate wellness cohorts, individuals with family liver history, and patients taking long-term prescription medications (statins, methotrexate, ATT, chemotherapy) seeking rapid non-invasive reassurance.',
    quickAnswer:
      'Preventive Liver Screening at Henotic Diagnostics costs ₹7,500 (baseline VCTE + CAP™) or ₹5,500 (annual matched follow-up). This painless 10-minute exam uses zero radiation, needles, or downtime to catch silent early fibrosis (F1–F2) and steatosis (S1–S3) before symptoms develop.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityComfort,
      'Quick 10-minute preventive Liver Screening examination space at Henotic Diagnostics',
      'Preventive Liver Screening — Henotic Diagnostics',
      'Zero-radiation silent fibrosis screening designed for asymptomatic adults & executives.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityComfort,
        'Comfortable examination room for preventive liver screening',
        'Preventive Screening Space — Henotic Diagnostics',
        'Walk-in friendly 10-minute scan with zero gown, zero injection & zero recovery wait.',
      ),
      makeImg(
        LIVER_IMAGES.facilityHygiene,
        'Clean FibroScan probe setup for annual executive liver screening',
        'Sterile Screening Setup — Henotic Diagnostics',
        'Calibrated per-patient probe sanitization under audited ISO 9001:2015 protocols.',
      ),
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Dedicated silent liver disease screening suite at Henotic Diagnostics',
        'Early Detection Suite — Henotic Diagnostics',
        'Identifies reversible early steatosis & stiffness years before late cirrhosis symptoms.',
      ),
    ],
    whoShouldBook: [
      'Asymptomatic adults aged 35+ seeking early preventive detection of silent fatty liver or stiffness',
      'Corporate executives and desk-bound professionals with irregular hours or social alcohol use',
      'Patients with a first-degree family history of fatty liver, cirrhosis, or hepatocellular carcinoma',
      'Long-term medication users on methotrexate, amiodarone, tamoxifen, statins, or post-ATT regimens',
      'Individuals following up elevated FIB-4 or borderline preventive health checkup markers',
    ],
    sections: [
      {
        heading: 'Why Waiting for Symptoms Misses the Reversible Window',
        body: 'Liver tissue regenerates remarkably well during F0–F2 stages when addressed through nutrition, metabolic care, or alcohol moderation. Once advanced F4 cirrhosis sets in, damage becomes far harder to reverse — making early asymptomatic screening uniquely high-value.',
      },
      {
        heading: 'Safe Long-Term Surveillance for Medication Users',
        body: 'Dermatology, rheumatology, cardiology, and oncology therapies (including methotrexate, amiodarone, tamoxifen, and systemic chemo) can stress hepatic tissue cumulatively. Periodic non-invasive screening flags stiffening early without subjecting patients to biopsy risks.',
      },
      {
        heading: 'Zero Radiation, Zero Recovery Wait & Same-Day Reporting',
        body: 'Fit a full preventive Liver Screening comfortably before office hours: arrive after a 3-hour light fast, complete the 10-minute scan, drive straight to work, and receive your MD-signed WhatsApp PDF report by mid-morning.',
      },
    ],
    faqs: [
      {
        topic: 'Age & Risk',
        keyTakeaway: 'Recommended From Age 35+ With Any Metabolic/Lifestyle Risk',
        question: 'At what age should adults consider preventive Liver Screening?',
        answer: 'Preventive screening is widely recommended for adults aged 35+ who carry metabolic risk factors (waist gain, diabetes, dyslipidemia), social alcohol exposure, long-term medications, elevated FIB-4, or family history of liver disease.',
      },
      {
        topic: 'Symptoms',
        keyTakeaway: 'Early Liver Disease Has Zero Pain or Symptoms',
        question: 'I feel completely healthy — why screen my liver?',
        answer: 'The liver lacks pain-sensing nerve endings inside its parenchyma. Most fatty liver and F1–F3 fibrosis cases cause zero noticeable symptoms until late complications arise.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Baseline · ₹5,500 Annual Follow-Up',
        question: 'What does preventive Liver Screening cost?',
        answer: 'Baseline Non-Invasive Liver Fibrosis Screening is ₹7,500 (includes CAP™ fat + kPa stiffness). Annual repeat checkups using matched probe depth are ₹5,500.',
      },
      {
        topic: 'Medications',
        keyTakeaway: 'Tracks Methotrexate, Amiodarone & Post-ATT',
        question: 'Can Liver Screening check for drug-induced liver stress?',
        answer: 'Yes. We offer dedicated protocols for methotrexate surveillance, amiodarone/tamoxifen monitoring, post-ATT tuberculosis recovery, chemotherapy injury, and herbal/supplement DILI follow-up.',
      },
      {
        topic: 'Radiation',
        keyTakeaway: 'Safe for Repeated Annual Wellness Checks',
        question: 'Does preventive Liver Screening involve any X-rays or dye?',
        answer: 'None whatsoever. It uses gentle acoustic shear waves with zero ionizing radiation, zero IV contrast, and zero needles.',
      },
      {
        topic: 'Duration',
        keyTakeaway: '10 Min Scan · Office-Friendly Morning Slots',
        question: 'Can I go straight to work after my screening?',
        answer: 'Yes. There is no sedation or recovery period — book a 7:30 AM or morning slot and head straight to work after the 10-minute exam.',
      },
    ],
    relatedSlugs: [
      'liver-health-assessment',
      'fatty-liver-screening',
      'liver-fibroscan',
      'liver-stiffness-test',
      'chronic-liver-disease-screening',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 8. Liver Stiffness Test (kPa & F0–F4 Staging)
  {
    slug: 'liver-stiffness-test',
    suiteId: 'core-vcte',
    keyword: 'Liver Stiffness Test',
    secondaryKeywords: [
      'kPa liver test',
      'LSM liver stiffness measurement',
      'F0 F1 F2 F3 F4 liver staging',
      'liver elasticity test',
    ],
    snomedCode: '443829004',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹5,500',
    defaultCatalogProcedureName: 'Quantitative Liver Stiffness Test',
    metaTitle: 'Liver Stiffness Test (kPa): F0–F4 Chart & Cost | Henotic',
    metaDescription:
      'Quantitative Liver Stiffness Test (kPa) staging F0–F4 scarring per WFUMB IQR ≤30% rules. ₹5,500 follow-up, ₹7,500 baseline, ~2 hr MD PDF.',
    h1: 'Liver Stiffness Test — kPa Scores & F0–F4 Staging',
    heroSubtitle:
      'Exact Liver Stiffness Measurement (LSM in kilopascals) calibrated across S, M & XL probes — verifying ≥10 valid shear-wave shots and IQR/median ≤30% for reliable F0–F4 fibrosis grading.',
    eyebrow: 'Quantitative LSM (kPa) · F0–F4 Staging · IQR/Med ≤30%',
    intro:
      'A healthy liver is soft and elastic (typically 3.0–6.0 kPa); inflammation, congestion, and scarring make it progressively stiffer. Our Liver Stiffness Test quantifies your median kilopascal (kPa) elasticity strictly under fasting, resting conditions to prevent false elevations and provide clean, repeatable F0–F4 benchmarks.',
    quickAnswer:
      'A Liver Stiffness Test (LSM) at Henotic Diagnostics costs ₹7,500 (baseline) or ₹5,500 (matched follow-up). Normal stiffness is generally <7.0 kPa (F0–F1), moderate fibrosis 7.0–9.5 kPa (F2), severe fibrosis 9.5–12.5 kPa (F3), and cirrhosis >12.5 kPa (F4) — exact thresholds depend on underlying etiology.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityEquipment,
      'Precision Liver Stiffness Test kilopascal measurement probe at Henotic Diagnostics',
      'Liver Stiffness Test (kPa) — Henotic Diagnostics',
      'Exact LSM shear-wave kilopascal capture with ≥10 shots and IQR/median ≤30% quality gating.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'FibroScan kPa liver stiffness transducer probe at Henotic Diagnostics',
        'kPa Shear-Wave Probe — Liver Stiffness Test',
        'Measures physical liver elasticity (1.5–75 kPa dynamic range) without biopsy.',
      ),
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Dedicated right-intercostal liver stiffness testing suite',
        'LSM Testing Suite — Henotic Diagnostics',
        'Calm resting protocol prevents transient post-meal or exertion stiffness spikes.',
      ),
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'Color-coded F0-F4 liver stiffness report review room',
        'F0–F4 Staging Review — Henotic Diagnostics',
        'MD-signed kilopascal trend chart documenting regression or stability across visits.',
      ),
    ],
    whoShouldBook: [
      'Patients prescribed “LSM”, “kPa test”, or “Liver Stiffness Measurement” by a liver specialist',
      'Patients comparing post-therapy kPa regression after weight loss, HBV/HCV antivirals, or alcohol cessation',
      'Individuals needing verification of an unreliable high-IQR report performed elsewhere',
      'Adults whose ultrasound noted “coarse” or “nodular” liver echotexture requiring kPa confirmation',
      'Patients with borderline skin-to-capsule depth (22–28 mm) benefiting from M + XL cross-verification',
    ],
    sections: [
      {
        heading: 'F0–F4 Liver Stiffness Reference Chart (kPa)',
        body: 'F0–F1 (<7.0 kPa): Soft, supple tissue with minimal or no scarring. F2 (7.0–9.5 kPa): Moderate actionable fibrosis — prime window for targeted reversal. F3 (9.5–12.5 kPa): Advanced bridging fibrosis requiring hepatology care. F4 (>12.5–15 kPa): Suggests compensated cirrhosis / cACLD; consider pairing with 100 Hz Spleen SSM.',
      },
      {
        heading: 'Factors That Temporarily Inflate kPa (Why Prep Matters)',
        body: 'Eating a heavy meal, drinking alcohol, vigorous upper-body exercise, acute hepatitis flares (very high ALT >5× ULN), biliary obstruction, or heart failure congestion temporarily elevate liver stiffness independently of true scarring. Our 3-hour fast and 24-hour rest checklist prevents false alarms.',
      },
      {
        heading: 'Interpreting Dual-Visit Regression Trends Accurately',
        body: 'A drop of ≥20–30% in kPa on matched-probe follow-up typically signifies genuine clinical improvement following antiviral SVR, sustained weight loss, or alcohol abstinence. Always bring your previous Henotic or external FibroScan® chart.',
      },
    ],
    faqs: [
      {
        topic: 'Normal Range',
        keyTakeaway: '<7.0 kPa Typically Indicates F0–F1 Normal/Minimal',
        question: 'What is a normal liver stiffness reading in kPa?',
        answer: 'Most healthy adults record between 3.0 and 6.0 kPa, and values below 7.0 kPa generally correspond to F0–F1 (absent or minimal fibrosis). Specific rule-in/rule-out cutoffs vary slightly for MASLD, HBV, HCV, alcohol, and cholestatic conditions.',
      },
      {
        topic: 'High kPa',
        keyTakeaway: 'Above 12.5 kPa Warrants Hepatology & SSM Check',
        question: 'What does a liver stiffness reading above 12.5 kPa mean?',
        answer: 'Stiffness above 12.5 kPa (or ≥15 kPa under Baveno VII) suggests advanced fibrosis or compensated cirrhosis (cACLD). Your doctor may pair it with platelet count and 100 Hz Spleen Stiffness (SSM) to evaluate portal pressure.',
      },
      {
        topic: 'False Highs',
        keyTakeaway: 'Meals, Alcohol & Acute ALT Flares Raise kPa',
        question: 'Can liver stiffness be temporarily high without permanent scarring?',
        answer: 'Yes. Recent meals, alcohol intake within 24 hours, acute viral/drug hepatitis flares, extrahepatic bile duct blockage, or congestive heart failure can temporarily raise kPa. Fasting 3 hours and noting recent ALT/bilirubin avoids misinterpretation.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Baseline · ₹5,500 Repeat Trend · ₹8,000 M+XL QA',
        question: 'How much does a Liver Stiffness Test cost?',
        answer: 'Baseline Quantitative Liver Stiffness Test costs ₹7,500, matched-probe follow-up is ₹5,500, and dual M + XL depth cross-verification scan is ₹8,000.',
      },
      {
        topic: 'IQR Rule',
        keyTakeaway: 'IQR/Median ≤30% Guarantees Reliable kPa',
        question: 'What is IQR/Median % printed on my stiffness report?',
        answer: 'IQR/Median measures the spread across your 10+ shear-wave shots. Under WFUMB 2024 quality rules, IQR/median ≤30% confirms tightly consistent, clinically trustworthy kPa results.',
      },
      {
        topic: 'Delivery',
        keyTakeaway: 'MD-Signed kPa Chart in ~2 Hours',
        question: 'How quickly will my stiffness score be shared?',
        answer: 'Your complete kPa reading, F0–F4 grade, IQR/median %, and probe calibration log are signed by Dr. Prathibha Patil and sent on WhatsApp PDF within ~2 hours.',
      },
    ],
    relatedSlugs: [
      'liver-fibroscan',
      'liver-elastography',
      'cirrhosis-screening',
      'fatty-liver-assessment',
      'chronic-liver-disease-screening',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 9. Cirrhosis Screening (cACLD & 100 Hz Spleen SSM)
  {
    slug: 'cirrhosis-screening',
    suiteId: 'cirrhosis-ssm',
    keyword: 'Cirrhosis Screening',
    secondaryKeywords: [
      'cACLD screening',
      '100 Hz spleen stiffness SSM',
      'portal hypertension scan',
      'CSPH variceal risk test',
    ],
    snomedCode: '19943007',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹7,500',
    defaultCatalogProcedureName:
      'Compensated Advanced Chronic Liver Disease (cACLD) Assessment',
    metaTitle: 'Cirrhosis Screening: cACLD & 100 Hz Spleen SSM | Henotic',
    metaDescription:
      'Baveno VII Cirrhosis Screening combining liver kPa + 100 Hz Spleen Stiffness (SSM) for cACLD, CSPH & variceal risk triage. ₹7,500–₹9,500.',
    h1: 'Cirrhosis Screening — cACLD & 100 Hz Spleen SSM',
    heroSubtitle:
      'Advanced dual-organ Baveno VII assessment pairing 50 Hz liver stiffness with dedicated 100 Hz Spleen Stiffness Measurement (SSM) to stratify cACLD, CSPH, variceal risk, and transplant readiness non-invasively.',
    eyebrow: 'Baveno VII Consensus · Rule-of-5 · 100 Hz Spleen SSM',
    intro:
      'Early “compensated” cirrhosis (cACLD) frequently has zero ascites or jaundice — making proactive screening essential to prevent variceal bleeding and decompensation. Combining liver stiffness (kPa) with our dedicated 100 Hz Spleen Stiffness Module (SSM) helps hepatologists gauge portal pressure non-invasively under Baveno VII guidelines.',
    quickAnswer:
      'Cirrhosis Screening at Henotic Diagnostics starts at ₹7,500 (liver F4 confirmation) and ₹9,500 for dual-organ cACLD + 100 Hz Spleen Stiffness Measurement (SSM). Aligned with Baveno VII Rule-of-5 thresholds (5–10–15–20–25 kPa) to assess CSPH and variceal risk non-invasively.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityEquipment,
      'Dual-organ liver and 100 Hz Spleen SSM probe for Cirrhosis Screening at Henotic Diagnostics',
      'Cirrhosis & 100 Hz Spleen SSM — Henotic Diagnostics',
      'Dedicated Baveno VII dual-organ liver kPa + 100 Hz spleen stiffness assessment.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'Dedicated 100 Hz Spleen Stiffness Measurement SSM probe for cirrhosis screening',
        '100 Hz Spleen SSM Module — Henotic Diagnostics',
        'Non-invasive left-intercostal spleen stiffness directly reflects portal venous pressure.',
      ),
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'Specialist hepatology consultation room for Baveno VII cirrhosis reports',
        'Baveno VII Triage Review — Henotic Diagnostics',
        'Correlates Rule-of-5 kPa, 100 Hz SSM & platelet counts for CSPH/variceal risk.',
      ),
      makeImg(
        LIVER_IMAGES.facilitySuite,
        'Private clinical suite for dual-organ liver and spleen cirrhosis screening',
        'cACLD Screening Suite — Henotic Diagnostics',
        'Zero-radiation 15–20 min dual-organ study with same-day ~2 hr MD PDF report.',
      ),
    ],
    whoShouldBook: [
      'Patients with suspected or confirmed compensated cirrhosis (cACLD) tracking stability or recompensation',
      'Individuals with liver stiffness ≥10–15 kPa requiring 100 Hz Spleen Stiffness (SSM) for CSPH stratification',
      'Unexplained low platelet count (<150,000/µL) or splenomegaly workups excluding occult portal hypertension',
      'Patients prescribed variceal screening risk triage to assess whether endoscopy can be safely deferred',
      'Pre-resection HCC surgical candidates and post-liver transplant graft surveillance patients',
    ],
    sections: [
      {
        heading: 'Baveno VII “Rule-of-5” Liver Stiffness Thresholds',
        body: 'Baveno VII defines five pragmatic milestones: ≤5 kPa (normal), 5–10 kPa (rules out cACLD), 10–15 kPa (suggestive of cACLD), ≥15 kPa (highly suggestive of cACLD), and ≥25 kPa (rules in Clinically Significant Portal Hypertension — CSPH — in most etiologies).',
      },
      {
        heading: 'Why 100 Hz Spleen Stiffness (SSM) Transforms Variceal Triage',
        body: 'Unlike liver stiffness alone, splenic congestion responds directly to rising portal venous pressure. Dedicated 100 Hz SSM (SSM ≤21 kPa rules out CSPH; >50 kPa rules in CSPH) sharply improves non-invasive stratification and can help low-risk patients avoid unnecessary endoscopies.',
      },
      {
        heading: 'Post-Transplant Graft & NCPF / EHPVO Evaluation',
        body: 'Our Suite 3 protocols also support right-lobe post-liver transplant graft fibrosis monitoring (₹8,000) and dual-organ differentiation of non-cirrhotic portal fibrosis (NCPF / EHPVO), where liver stays soft while spleen stiffness rises markedly.',
      },
    ],
    faqs: [
      {
        topic: 'Baveno VII',
        keyTakeaway: '100 Hz SSM Directly Reflects Portal Pressure',
        question: 'What is 100 Hz Spleen Stiffness Measurement (SSM) and why pair it with cirrhosis screening?',
        answer: 'Dedicated 100 Hz Spleen Stiffness Measurement evaluates portal-hypertensive congestion through the left lower ribs. Under Baveno VII consensus, pairing SSM with liver stiffness and platelet count sharply improves accuracy for detecting CSPH and high-risk esophageal varices.',
      },
      {
        topic: 'Endoscopy',
        keyTakeaway: 'Can Help Low-Risk cACLD Patients Defer Screening Endoscopy',
        question: 'Can Cirrhosis Screening replace upper GI endoscopy for varices?',
        answer: 'In selected compensated patients meeting favorable Baveno VII criteria (low liver kPa + normal platelets ≥150,000/µL + low 100 Hz SSM), hepatologists may safely defer routine screening endoscopy. Always confirm with your treating gastroenterologist.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 Cirrhosis Scan · ₹9,500 Dual-Organ cACLD + SSM',
        question: 'What is the cost of Cirrhosis Screening and Spleen Stiffness (SSM)?',
        answer: 'Liver Cirrhosis Assessment and baseline Portal Hypertension Assessment cost ₹7,500. Variceal Risk and Liver Transplant graft monitoring cost ₹8,000. Full cACLD, 100 Hz Spleen Stiffness (SSM), and CSPH Risk Assessment protocols cost ₹9,500.',
      },
      {
        topic: 'Prep',
        keyTakeaway: '3–4 Hr Fast · Bring Platelet Count & Prior Scans',
        question: 'How should I prepare for a dual-organ liver + spleen SSM scan?',
        answer: 'Fast lightly for 3–4 hours (plain water allowed), wear a loose shirt allowing access to both right and left lower ribs, and bring your latest platelet count, ultrasound, and endoscopy notes.',
      },
      {
        topic: 'Ascites',
        keyTakeaway: 'Inform Our Team Before Booking If You Have Fluid',
        question: 'Can FibroScan® be done if I already have abdominal fluid (ascites)?',
        answer: 'Large amounts of perihepatic fluid (ascites) interfere with transient elastography shear waves. Please let our desk know ahead of booking so our MD radiologist can guide timing or alternate imaging.',
      },
      {
        topic: 'Reports',
        keyTakeaway: 'Same-Day ~2 Hr Dual-Organ PDF Report',
        question: 'How fast are cACLD and 100 Hz SSM reports delivered?',
        answer: 'Complete dual-organ liver kPa + 100 Hz spleen SSM reports signed by Dr. Prathibha Patil are delivered via WhatsApp PDF and printed copy within ~2 hours.',
      },
    ],
    relatedSlugs: [
      'liver-stiffness-test',
      'chronic-liver-disease-screening',
      'liver-fibroscan',
      'liver-elastography',
      'liver-health-assessment',
    ],
    lastReviewed: LAST_REVIEWED,
  },

  // 10. Chronic Liver Disease Screening (HBV, HCV, Alcohol, Autoimmune & Biliary)
  {
    slug: 'chronic-liver-disease-screening',
    suiteId: 'viral-biliary',
    keyword: 'Chronic Liver Disease Screening',
    secondaryKeywords: [
      'hepatitis B fibrosis scan',
      'hepatitis C FibroScan post SVR',
      'alcohol liver fibrosis test',
      'autoimmune PBC PSC elastography',
    ],
    snomedCode: '328383001',
    loincCode: '79051-0',
    startingPriceLabel: 'From ₹7,500',
    defaultCatalogProcedureName: 'Hepatitis B-Related Liver Fibrosis Assessment',
    metaTitle: 'Chronic Liver Disease Screening: HBV, HCV, ALD | Henotic',
    metaDescription:
      'Etiology-specific Chronic Liver Disease Screening for Hepatitis B/C, alcohol (ALD), AIH, PBC & PSC using matched-probe FibroScan®. From ₹7,500.',
    h1: 'Chronic Liver Disease Screening — HBV, HCV, ALD & Biliary',
    heroSubtitle:
      'Non-invasive, confidential fibrosis staging tailored to your exact liver etiology — Hepatitis B antiviral tracking, post-DAA Hepatitis C regression, alcohol-related recovery, autoimmune hepatitis, PBC & PSC.',
    eyebrow: 'Etiology-Specific Staging · ICMR / EASL Aligned · Confidential',
    intro:
      'Different chronic liver diseases cause distinct scarring patterns and kPa cutoffs. Our Chronic Liver Disease Screening tailors preparation, ALT-flare screening, and matched-probe follow-ups specifically for viral hepatitis (HBV/HCV/HDV), alcohol-related liver disease (ALD), autoimmune hepatitis (AIH), and cholestatic biliary disorders (PBC/PSC).',
    quickAnswer:
      'Chronic Liver Disease Screening at Henotic Diagnostics costs ₹7,500–₹9,500 across 20 etiology-specific protocols: ALD baseline (₹7,500), HBV/HCV/AIH/PSC (₹8,000), ALD fibrosis staging (₹8,500), and PBC/cholestatic panels (₹9,500). Zero biopsy, zero radiation, strictly confidential ~2 hr MD PDFs.',
    primaryImage: makeImg(
      LIVER_IMAGES.facilityConsult,
      'Confidential Chronic Liver Disease Screening consultation room at Henotic Diagnostics',
      'Chronic Liver Disease Screening — Henotic Diagnostics',
      'Confidential etiology-specific staging for HBV, HCV, alcohol, autoimmune & biliary liver care.',
    ),
    serpGallery: [
      makeImg(
        LIVER_IMAGES.facilityConsult,
        'Private consultation room for confidential viral and alcohol liver screening',
        'Confidential Hepatology Room — Henotic Diagnostics',
        'Discreet, non-judgmental care for HBV, HCV, alcohol-related & autoimmune liver tracking.',
      ),
      makeImg(
        LIVER_IMAGES.facilityHygiene,
        'Hospital-grade probe sanitization for viral hepatitis FibroScan suite',
        'Viral-Safe Probe Hygiene — Henotic Diagnostics',
        'Strict per-patient disinfection SOPs across every HBV/HCV and cholestatic scan.',
      ),
      makeImg(
        LIVER_IMAGES.facilityEquipment,
        'Calibrated matched-probe FibroScan system for chronic liver disease follow-up',
        'Serial Regression System — Henotic Diagnostics',
        'Logs matched probe depth to track DAA cure regression or alcohol abstinence recovery.',
      ),
    ],
    whoShouldBook: [
      'Chronic Hepatitis B carriers (HBsAg+) assessing antiviral therapy threshold (tenofovir/entecavir)',
      'Hepatitis C patients establishing pre-DAA baselines or confirming post-SVR fibrosis regression',
      'Individuals seeking confidential, non-judgmental alcohol-related liver disease (ALD) screening',
      'Patients managing autoimmune hepatitis (AIH), PBC, PSC, or overlap cholestatic syndromes',
      'Inherited/metabolic conditions including Wilson disease, hemochromatosis, and alpha-1 antitrypsin deficiency',
    ],
    sections: [
      {
        heading: 'Viral Hepatitis B & C (ICMR 2023 & EASL Aligned)',
        body: 'In chronic HBV, stiffness ≥8.0–9.0 kPa helps guide antiviral initiation without liver biopsy, while annual matched-probe scans reassure inactive carriers. In Hepatitis C, post-SVR follow-up scans confirm genuine fibrosis regression 6–24 months after completing curative direct-acting antivirals (DAA).',
      },
      {
        heading: 'Confidential Alcohol-Related Liver Disease (ALD) Recovery Tracking',
        body: 'Every ALD scan is completely private and non-judgmental. Pausing alcohol for 24 hours before testing (or re-testing after 3–6 months of abstinence) separates reversible alcoholic fat/congestion from true structural fibrosis — often providing motivating visual evidence of recovery.',
      },
      {
        heading: 'Autoimmune, PBC, PSC & Genetic Liver Conditions',
        body: 'We support structured longitudinal monitoring for AIH remission, PBC response to ursodeoxycholic acid (UDCA), periductal stiffness in PSC, copper/iron overload (Wilson/hemochromatosis), and Budd-Chiari/Fontan congestive hepatopathy.',
      },
    ],
    faqs: [
      {
        topic: 'Hepatitis B',
        keyTakeaway: 'Helps Decide When to Start HBV Antivirals Without Biopsy',
        question: 'How does FibroScan® help manage chronic Hepatitis B (HBV)?',
        answer: 'ICMR and EASL guidelines use liver stiffness (kPa) alongside HBV DNA viral load and ALT levels to identify significant fibrosis requiring tenofovir/entecavir therapy and track inactive carriers safely each year.',
      },
      {
        topic: 'Hepatitis C',
        keyTakeaway: 'Tracks Post-Cure (SVR) Fibrosis Regression',
        question: 'Why do cured Hepatitis C patients still repeat screening?',
        answer: 'Even after DAA cure (SVR), patients who had advanced baseline F3–F4 scarring remain under liver surveillance. Repeat kPa scanning documents stiffness regression and refines ongoing HCC screening plans.',
      },
      {
        topic: 'Alcohol (ALD)',
        keyTakeaway: '100% Confidential · Pause Alcohol 24 Hrs Prior',
        question: 'Is Alcohol-Related Liver Disease screening confidential?',
        answer: 'Yes. Every consultation, scan, and WhatsApp PDF delivery is strictly confidential and non-judgmental. Pause alcohol for at least 24 hours before testing for the cleanest baseline reading.',
      },
      {
        topic: 'Cost',
        keyTakeaway: '₹7,500 ALD · ₹8,000 HBV/HCV/AIH/PSC · ₹9,500 PBC',
        question: 'What is the cost of Chronic Liver Disease Screening?',
        answer: 'Alcohol-Related Liver Disease Assessment costs ₹7,500; HBV, HCV, post-SVR, AIH, PSC, Wilson, and hemochromatosis assessments cost ₹8,000; ALD fibrosis staging and HDV/co-infection panels cost ₹8,500; and PBC/cholestatic panels cost ₹9,500.',
      },
      {
        topic: 'PBC / PSC',
        keyTakeaway: 'Tracks Response to UDCA & Remission Therapy',
        question: 'Can cholestatic diseases like PBC and PSC be tracked non-invasively?',
        answer: 'Yes. Serial matched-probe VCTE elastography is validated for risk-stratifying Primary Biliary Cholangitis (PBC) and Primary Sclerosing Cholangitis (PSC) alongside alkaline phosphatase and bilirubin trends.',
      },
      {
        topic: 'Viral Records',
        keyTakeaway: 'Bring Viral Load, ALT & Prior Scans',
        question: 'Which prior reports should I bring to my chronic liver screening?',
        answer: 'Carry recent LFT (especially ALT/SGPT, bilirubin, ALP), platelet count, HBV DNA / HCV RNA viral load, autoimmune antibodies (ANA/ASMA/AMA), or previous FibroScan® printouts.',
      },
    ],
    relatedSlugs: [
      'cirrhosis-screening',
      'liver-fibroscan',
      'liver-stiffness-test',
      'liver-elastography',
      'liver-health-assessment',
    ],
    lastReviewed: LAST_REVIEWED,
  },
];

export const LIVER_CORE_PILLAR_LINKS = STATIC_LIVER_FIBROSCAN_PAGES.map((p) => ({
  slug: p.slug,
  suiteId: p.suiteId,
  keyword: p.keyword,
  startingPriceLabel: p.startingPriceLabel,
  metaDescription: p.metaDescription,
}));
