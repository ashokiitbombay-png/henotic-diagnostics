import { HENOTIC_PHONE, PREP_PROTOCOLS, type PrepKey } from '@/config/certified-partners';
import type { SupportedLocale } from '@/lib/i18n/translations';

export interface PrepTestPreset {
  id: string;
  label: string;
  category: string;
  prepKey: PrepKey;
  fastingHours: number; // 0 if no fasting required
  waterInstruction?: string;
  waterOffsetMinutesBefore?: number;
  requiresCreatinine?: boolean;
  metalCheck?: boolean;
  avoidCaffeineHours?: number;
  extraNotes: string[];
}

export const PREP_TEST_PRESETS: PrepTestPreset[] = [
  {
    id: 'mri-brain-plain',
    label: '3.0T MRI Brain / Spine (Plain)',
    category: 'MRI',
    prepKey: 'mri_ct',
    fastingHours: 0,
    metalCheck: true,
    extraNotes: ['Remove jewellery, watches, hairpins, belts, and hearing aids before entering the MRI suite.'],
  },
  {
    id: 'mri-with-contrast',
    label: 'MRI with Contrast',
    category: 'MRI',
    prepKey: 'mri_ct',
    fastingHours: 4,
    requiresCreatinine: true,
    metalCheck: true,
    extraNotes: ['Carry a serum creatinine report dated within the last 30 days.'],
  },
  {
    id: 'ct-with-contrast',
    label: '128-Slice CT Scan (Contrast)',
    category: 'CT Scan',
    prepKey: 'mri_ct',
    fastingHours: 4,
    requiresCreatinine: true,
    extraNotes: ['Inform the radiologist if you have contrast allergy, asthma, or take Metformin.'],
  },
  {
    id: 'hrct-chest',
    label: 'HRCT Chest (Plain)',
    category: 'CT Scan',
    prepKey: 'mri_ct',
    fastingHours: 0,
    extraNotes: ['Wear loose, metal-free clothing over the chest area.'],
  },
  {
    id: 'pet-ct-whole-body',
    label: 'Whole-Body FDG PET-CT',
    category: 'PET-CT',
    prepKey: 'pet_ct',
    fastingHours: 6,
    avoidCaffeineHours: 24,
    extraNotes: [
      'Avoid strenuous exercise for 24 hours before the scan.',
      'Diabetic patients: coordinate insulin/oral tablets with our nuclear medicine team.',
      'Drink plain water only during the 6-hour fast.',
    ],
  },
  {
    id: 'ultrasound-abdomen',
    label: 'Ultrasound Whole Abdomen & Pelvis',
    category: 'Ultrasound',
    prepKey: 'sonography',
    fastingHours: 6,
    waterInstruction: 'Drink 4–5 glasses (≈1 litre) of plain water and hold urine for a full bladder.',
    waterOffsetMinutesBefore: 60,
    extraNotes: ['Avoid carbonated drinks and chewing gum to reduce bowel gas.'],
  },
  {
    id: 'pregnancy-nt-anomaly',
    label: 'Pregnancy NT / Anomaly Scan',
    category: 'Pregnancy',
    prepKey: 'sonography',
    fastingHours: 0,
    waterInstruction: 'Drink 2 glasses of plain water so the bladder is comfortably filled.',
    waterOffsetMinutesBefore: 45,
    extraNotes: ['Carry Aadhaar / Govt ID and doctor referral form for mandatory PC-PNDT compliance.'],
  },
  {
    id: 'liver-fibroscan',
    label: 'Liver FibroScan® (VCTE)',
    category: 'Liver',
    prepKey: 'sonography',
    fastingHours: 4,
    extraNotes: ['Avoid oily meals and alcohol for 24 hours prior to liver stiffness assessment.'],
  },
  {
    id: 'fasting-blood-lipid',
    label: 'Full Body Checkup / Lipid / FBS',
    category: 'Pathology',
    prepKey: 'blood',
    fastingHours: 12,
    extraNotes: ['Plain water is allowed and encouraged during fasting to make blood draw easier.'],
  },
  {
    id: 'hba1c-thyroid',
    label: 'HbA1c / Thyroid / Vitamin D & B12',
    category: 'Pathology',
    prepKey: 'blood',
    fastingHours: 0,
    extraNotes: ['Take regular thyroid medication after the morning sample draw unless advised otherwise.'],
  },
  {
    id: 'dexa-bone-scan',
    label: 'DEXA Bone Density (BMD) Scan',
    category: 'Bone Health',
    prepKey: 'specialist',
    fastingHours: 0,
    extraNotes: ['Skip calcium supplements for 24 hours prior to the scan and wear metal-free clothes.'],
  },
  {
    id: '2d-echo-tmt',
    label: '2D Echo / TMT Stress Test',
    category: 'Cardiology',
    prepKey: 'cardiac',
    fastingHours: 3,
    avoidCaffeineHours: 12,
    extraNotes: ['Wear comfortable walking shoes and loose two-piece clothing for TMT.'],
  },
  {
    id: 'nipt-test',
    label: 'NIPT Prenatal Blood Screening',
    category: 'Genetics',
    prepKey: 'blood',
    fastingHours: 0,
    extraNotes: ['No fasting required. Carry your latest dating ultrasound report (10+ weeks gestation).'],
  },
  {
    id: 'hsg-test',
    label: 'HSG (Hysterosalpingography)',
    category: 'Fertility',
    prepKey: 'sonography',
    fastingHours: 0,
    extraNotes: ['Typically scheduled between cycle Day 7 and Day 11. Bring a female attendant if preferred.'],
  },
];

export interface PrepTimelineStep {
  id: string;
  timeLabel: string;
  title: string;
  detail: string;
  category: 'fasting' | 'hydration' | 'medication' | 'documents' | 'arrival';
}

export interface PersonalizedPrepPlan {
  selectedTests: PrepTestPreset[];
  maxFastingHours: number;
  requiresCreatinine: boolean;
  metalCheck: boolean;
  timeline: PrepTimelineStep[];
  protocolItems: string[];
  optimizationTips: string[];
  whatsappText: string;
}

function parseAppointmentMinutes(time24h: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec((time24h || '').trim());
  if (!match) return 9 * 60; // default 09:00 AM
  const hh = Math.min(23, Math.max(0, Number(match[1])));
  const mm = Math.min(59, Math.max(0, Number(match[2])));
  return hh * 60 + mm;
}

function formatMinutesRelative(totalMinutesFromAppointmentDay: number): string {
  let dayPrefix = '';
  let mins = totalMinutesFromAppointmentDay;
  if (mins < 0) {
    dayPrefix = 'Prev Day ';
    mins = ((mins % 1440) + 1440) % 1440;
  } else if (mins >= 1440) {
    dayPrefix = 'Next Day ';
    mins %= 1440;
  }

  const hh24 = Math.floor(mins / 60);
  const mm = mins % 60;
  const suffix = hh24 >= 12 ? 'PM' : 'AM';
  const hh12 = hh24 % 12 === 0 ? 12 : hh24 % 12;
  return `${dayPrefix}${hh12}:${String(mm).padStart(2, '0')} ${suffix}`;
}

/**
 * Generates a personalized, time-stamped fasting & preparation timeline
 * from selected diagnostic tests and the patient's appointment time.
 */
export function buildPersonalizedPrepPlan(params: {
  testIds: string[];
  appointmentTime24h: string;
  locale?: SupportedLocale;
}): PersonalizedPrepPlan {
  const selectedIds = new Set(params.testIds.filter(Boolean));
  const selectedTests = PREP_TEST_PRESETS.filter((p) => selectedIds.has(p.id));
  const effectiveTests = selectedTests.length > 0 ? selectedTests : [PREP_TEST_PRESETS[8]];
  const apptMins = parseAppointmentMinutes(params.appointmentTime24h);

  const maxFastingHours = Math.max(0, ...effectiveTests.map((t) => t.fastingHours));
  const maxCaffeineHours = Math.max(0, ...effectiveTests.map((t) => t.avoidCaffeineHours ?? 0));
  const requiresCreatinine = effectiveTests.some((t) => Boolean(t.requiresCreatinine));
  const metalCheck = effectiveTests.some((t) => Boolean(t.metalCheck));

  const steps: Array<{ offsetMins: number; step: PrepTimelineStep }> = [];

  if (maxCaffeineHours > 0) {
    steps.push({
      offsetMins: apptMins - maxCaffeineHours * 60,
      step: {
        id: 'avoid-caffeine',
        timeLabel: formatMinutesRelative(apptMins - maxCaffeineHours * 60),
        title: `Stop caffeine / tobacco (${maxCaffeineHours}h prior)`,
        detail: 'Avoid coffee, tea, energy drinks, cola, and smoking to prevent interference with scan accuracy.',
        category: 'medication',
      },
    });
  }

  if (maxFastingHours > 0) {
    steps.push({
      offsetMins: apptMins - maxFastingHours * 60,
      step: {
        id: 'start-fasting',
        timeLabel: formatMinutesRelative(apptMins - maxFastingHours * 60),
        title: `Begin ${maxFastingHours}-hour fast (stop solid food)`,
        detail: 'No food, milk, tea, coffee, or juice after this time. Small sips of plain water are allowed.',
        category: 'fasting',
      },
    });
  }

  const hydrationTest = effectiveTests.find((t) => Boolean(t.waterInstruction));
  if (hydrationTest && hydrationTest.waterInstruction) {
    const offset = hydrationTest.waterOffsetMinutesBefore ?? 60;
    steps.push({
      offsetMins: apptMins - offset,
      step: {
        id: 'hydration-bladder',
        timeLabel: formatMinutesRelative(apptMins - offset),
        title: 'Hydration / Full-Bladder Step',
        detail: hydrationTest.waterInstruction,
        category: 'hydration',
      },
    });
  }

  const docItems = ['Doctor prescription / referral note', 'Government photo ID (mandatory for PC-PNDT/scans)', 'Previous scan reports / films'];
  if (requiresCreatinine) {
    docItems.unshift('Recent Serum Creatinine blood report (within 30 days) for contrast safety');
  }

  steps.push({
    offsetMins: apptMins - 15,
    step: {
      id: 'arrive-center',
      timeLabel: formatMinutesRelative(apptMins - 15),
      title: 'Arrive 15 minutes early & carry checklist items',
      detail: docItems.join(' • '),
      category: 'documents',
    },
  });

  steps.push({
    offsetMins: apptMins,
    step: {
      id: 'appointment-time',
      timeLabel: formatMinutesRelative(apptMins),
      title: 'Scheduled Appointment Time',
      detail: effectiveTests.map((t) => t.label).join(' + '),
      category: 'arrival',
    },
  });

  steps.sort((a, b) => a.offsetMins - b.offsetMins);

  const protocolSet = new Set<string>();
  for (const test of effectiveTests) {
    const base = PREP_PROTOCOLS[test.prepKey];
    if (base) {
      for (const item of base.items) protocolSet.add(item);
    }
    for (const extra of test.extraNotes) protocolSet.add(extra);
  }

  const optimizationTips: string[] = [];
  const hasBlood = effectiveTests.some((t) => t.prepKey === 'blood');
  const hasUsg = effectiveTests.some((t) => t.id === 'ultrasound-abdomen');
  if (hasBlood && hasUsg) {
    optimizationTips.push(
      'Great combo: complete your fasting blood draw first in the morning, then finish your water intake for the Abdomen/Pelvis Ultrasound in the same visit.',
    );
  }
  if (requiresCreatinine) {
    optimizationTips.push(
      'Need a quick serum creatinine check? Use the CKD-EPI 2021 eGFR calculator in our Biomarker Calculators tab or book a same-day kidney function test.',
    );
  }
  if (metalCheck) {
    optimizationTips.push(
      'Inform our technologist ahead of time if you have a pacemaker, aneurysm clip, cochlear implant, or metallic stent.',
    );
  }
  if (optimizationTips.length === 0) {
    optimizationTips.push(
      'Stay well hydrated with plain water and keep digital copies of old reports ready for faster radiologist comparison.',
    );
  }

  const locale = params.locale || 'en';
  const heading =
    locale === 'hi'
      ? '*हेनोटिक डायग्नोस्टिक्स — टेस्ट तैयारी चेकलिस्ट*'
      : locale === 'mr'
        ? '*हेनोटिक डायग्नोस्टिक्स — तपासणी तयारी चेकलिस्ट*'
        : '*Henotic Diagnostics — Test Prep Checklist*';

  const whatsappLines = [
    heading,
    `Tests: ${effectiveTests.map((t) => t.label).join(', ')}`,
    `Appointment: ${formatMinutesRelative(apptMins)}`,
    maxFastingHours > 0 ? `Fasting Required: ${maxFastingHours} hours` : 'Fasting Required: None',
    '────────────────────',
    ...steps.map((s) => `• ${s.step.timeLabel} — ${s.step.title}`),
    '────────────────────',
    `24×7 Support: ${HENOTIC_PHONE}`,
  ];

  return {
    selectedTests: effectiveTests,
    maxFastingHours,
    requiresCreatinine,
    metalCheck,
    timeline: steps.map((s) => s.step),
    protocolItems: Array.from(protocolSet),
    optimizationTips,
    whatsappText: whatsappLines.join('\n'),
  };
}
