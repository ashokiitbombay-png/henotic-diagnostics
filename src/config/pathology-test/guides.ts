import type { PathologyGuideContent } from './types';
import { PATHOLOGY_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/fasting-blood-tests-vs-non-fasting-tests-vs-fever-panels
 */
export const STATIC_PATHOLOGY_GUIDES: PathologyGuideContent[] = [
  {
    slug: 'fasting-blood-tests-vs-non-fasting-tests-vs-fever-panels',
    keyword: 'Fasting Blood Tests vs Non-Fasting Tests vs Fever Panels',
    metaTitle: 'Fasting vs Non-Fasting Blood Tests & Fever Panels | Henotic',
    metaDescription:
      'Compare Fasting Metabolic Panels vs Non-Fasting Routine Blood Tests vs STAT Fever Panels across 14 dimensions: prep, water, tubes, TAT, biotin & home pickup.',
    h1: 'Fasting Blood Tests vs Non-Fasting Tests vs Fever Panels',
    heroSubtitle:
      'A 14-dimension pre-analytical guide explaining exactly when to fast, when to eat normally, and how day-matched STAT fever panels work at Henotic Diagnostics.',
    eyebrow: 'Clinical Lab Guide · 14 Dimensions · ISO 15189 & Six Sigma',
    quickAnswer:
      'Book Fasting Blood Tests (10–12h fast, plain water allowed) for Lipid Profile, Fasting Glucose, Iron Profile, and full-body metabolic combos in the morning. Non-Fasting Routine Tests (CBC, HbA1c, Thyroid, Vitamin D/B12, LFT, KFT, Urine) can be drawn anytime. Acute Fever Panels (Dengue NS1/IgM, Malaria, Typhoid, CRP) require zero fasting and deliver STAT 2–4 hr triage reports.',
    heroImage: PATHOLOGY_IMAGES.heroBiochemistry,
    heroImageAlt:
      'Automated clinical biochemistry analyzer bench running fasting, non-fasting and fever blood tests',
    comparisonRows: [
      {
        dimension: 'Representative Tests',
        fastingMetabolic: 'Lipid Profile, FBS, Fasting Insulin, Iron Profile',
        nonFastingRoutine: 'CBC, HbA1c, TSH/T3/T4, Vit D, B12, LFT, KFT, Urine',
        feverInfection: 'Dengue NS1/IgM, Malaria, TyphiDot, CRP, Covid RT-PCR',
      },
      {
        dimension: 'Overnight Fasting Required?',
        fastingMetabolic: 'Yes — 10–12 hours (8–10h Iron Profile)',
        nonFastingRoutine: 'No — eat normally before your slot',
        feverInfection: 'No — never delay fever testing to fast',
      },
      {
        dimension: 'Plain Drinking Water Allowed?',
        fastingMetabolic: 'Yes — encourages easier venipuncture',
        nonFastingRoutine: 'Yes — stay well hydrated',
        feverInfection: 'Yes — essential during fever/dehydration',
      },
      {
        dimension: 'Tea, Coffee or Juice Allowed?',
        fastingMetabolic: 'No — spikes triglycerides & glucose',
        nonFastingRoutine: 'Yes (avoid heavy fatty meals before LFT)',
        feverInfection: 'Yes — normal light diet permitted',
      },
      {
        dimension: 'Ideal Collection Window',
        fastingMetabolic: '6:30 AM – 10:00 AM morning slot',
        nonFastingRoutine: 'Anytime 24×7 (walk-in or home pickup)',
        feverInfection: 'Immediately upon acute symptoms / Day 1–5',
      },
      {
        dimension: 'Primary Vacutainer Tubes',
        fastingMetabolic: 'Fluoride Grey + SST Gold Gel',
        nonFastingRoutine: 'EDTA Lavender + SST Gold Gel',
        feverInfection: 'EDTA + SST + VTM Swab (if RT-PCR)',
      },
      {
        dimension: 'Biotin / Supplement Caution',
        fastingMetabolic: 'Pause oral iron 24h before Iron Profile',
        nonFastingRoutine: 'Pause biotin 48h before Thyroid/Hormone CLIA',
        feverInfection: 'Note prior antibiotics or antipyretics',
      },
      {
        dimension: 'Clinical Purpose',
        fastingMetabolic: 'Cardiac, diabetes, lipid & anemia baselines',
        nonFastingRoutine: 'Organ monitoring, fatigue, thyroid & vitamins',
        feverInfection: 'Urgent pathogen triage & platelet tracking',
      },
      {
        dimension: '24/7 Home Blood Collection',
        fastingMetabolic: 'Yes — dedicated 6:00 AM fasting slots',
        nonFastingRoutine: 'Yes — doorstep pickup in 30–60 mins',
        feverInfection: 'Yes — priority cold-chain home dispatch',
      },
      {
        dimension: 'Analytical Platform',
        fastingMetabolic: 'Automated Photometric Chemistry & ISE',
        nonFastingRoutine: '5-Part Hematology, CLIA & NGSP HPLC',
        feverInfection: 'Lateral Flow, ELISA, Microscopy & RT-PCR',
      },
      {
        dimension: 'Typical Report Turnaround',
        fastingMetabolic: '4–8 Hours (Same Day)',
        nonFastingRoutine: '4–10 Hours (Same Day)',
        feverInfection: '2–4 Hours STAT (Culture 48–72 Hrs)',
      },
      {
        dimension: 'Critical-Value Escalation',
        fastingMetabolic: 'Glucose >400 / K+ spikes alerted immediately',
        nonFastingRoutine: 'Severe anemia / TSH extremes flagged',
        feverInfection: 'Low platelets (<50k) & positive malaria STAT call',
      },
      {
        dimension: 'Indicative Starting Price',
        fastingMetabolic: '₹350 Lipid · ₹650 Iron · ₹1,499 Full Body',
        nonFastingRoutine: '₹250 CBC · ₹350 HbA1c · ₹400 Thyroid',
        feverInfection: '₹1,299 Complete Acute Fever STAT Panel',
      },
      {
        dimension: 'Best Patient Fit',
        fastingMetabolic: 'Annual preventive & chronic metabolic care',
        nonFastingRoutine: 'Follow-ups, pregnancy, hair fall & fatigue',
        feverInfection: 'Sudden fever, chills, body ache & monsoon illness',
      },
    ],
    decisionCards: [
      {
        id: 'card-fasting-lipid',
        title: 'Lipid Profile & Fasting Metabolic',
        badge: '10–12h Fast · Morning Slot',
        recommended: 'Cholesterol, FBS & Iron Stores',
        href: '/services/pathology-lab-tests/lipid-profile',
        ctaLabel: 'Open Lipid Profile',
        reason:
          'Choose when assessing cardiovascular cholesterol, triglycerides, fasting blood sugar, or morning Iron + Ferritin stores.',
      },
      {
        id: 'card-nonfast-cbc',
        title: 'CBC, Thyroid & HbA1c Routine',
        badge: 'Zero Fasting Needed',
        recommended: 'Anytime 24/7 Lab or Home Draw',
        href: '/services/pathology-lab-tests/cbc-test',
        ctaLabel: 'Open CBC Test',
        reason:
          'Ideal for anemia screening, platelet checks, thyroid dosing, 3-month diabetes HbA1c, and Vitamin D/B12 deficiencies without waiting overnight.',
      },
      {
        id: 'card-vitamins-anemia',
        title: 'Vitamin D, B12 & Iron Profile',
        badge: 'Energy & Hair Fall Workup',
        recommended: '42-Parameter Vitality Panel',
        href: '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
        ctaLabel: 'Open Vitamin & Iron',
        reason:
          'Best for persistent fatigue, tingling feet, diffuse hair shedding, vegetarian diets, or bone-density follow-up.',
      },
      {
        id: 'card-fever-stat',
        title: 'STAT Fever & Infection Panels',
        badge: '2–4 Hr Urgent Triage',
        recommended: 'Dengue, Malaria, Typhoid & CRP',
        href: '/services/pathology-lab-tests/fever-infection-blood-test',
        ctaLabel: 'Open Fever Panels',
        reason:
          'Book immediately for sudden high fever, rigors, rash, or monsoon illness — dual-verified platelet counts and biosafety RT-PCR.',
      },
    ],
    faqs: [
      {
        question: 'Can I drink plain water while fasting for blood tests?',
        answer:
          'Yes — drinking 1–2 glasses of plain water is actively encouraged during a 10–12 hour overnight fast. It keeps veins well-hydrated for a gentle, single-stick draw without affecting glucose, cholesterol, or kidney readings.',
      },
      {
        question: 'Can I combine fasting Lipid/Sugar and non-fasting CBC/Thyroid in one blood draw?',
        answer:
          'Yes — our phlebotomists collect color-coded vacutainers (Lavender EDTA, Gold SST, Grey Fluoride) during a single early-morning visit so you complete every test at once.',
      },
      {
        question: 'Does Biotin (hair/skin supplement) affect thyroid and hormone blood tests?',
        answer:
          'Yes — high-dose Biotin (>5 mg/day) can interfere with chemiluminescence immunoassay (CLIA) platforms and produce falsely abnormal TSH, Free T4, or Vitamin D readings. Pause Biotin for 48 hours before drawing.',
      },
      {
        question: 'Which Dengue test should I choose on Day 1–3 vs Day 5+ of fever?',
        answer:
          'Days 1–5 respond best to Dengue NS1 Antigen (detects early viral protein). After Day 5, Dengue IgM and IgG antibodies rise reliably. Pairing CBC platelets with Dengue NS1/IgM avoids missed early cases.',
      },
      {
        question: 'Should I take my regular blood pressure or thyroid tablet before a fasting test?',
        answer:
          'Continue essential BP and heart medications with plain water unless your doctor says otherwise. For TSH monitoring, take your morning thyroxine tablet AFTER the blood draw for consistent longitudinal tracking.',
      },
      {
        question: 'Do acute fever tests require fasting?',
        answer:
          'Never fast for an acute fever test. Dengue NS1/IgM, Malaria antigen/smear, TyphiDot, CRP, and Covid RT-PCR require zero fasting and should be booked immediately on symptom onset.',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

export function getPathologyGuideBySlug(slug: string): PathologyGuideContent | undefined {
  return STATIC_PATHOLOGY_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
