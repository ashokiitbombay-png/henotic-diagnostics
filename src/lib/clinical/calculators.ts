/**
 * Pure clinical biomarker & screening calculators (educational estimates).
 * Formulas:
 *   1. Asian-Indian BMI (WHO Asia-Pacific cutoffs + waist-to-height ratio)
 *   2. CKD-EPI 2021 race-free eGFR + Contrast MRI/CT safety band
 *   3. HbA1c ↔ Estimated Average Glucose (eAG) (ADA standard formula)
 *   4. FIB-4 Liver Fibrosis Index (Sterling formula with age-stratified cutoffs)
 */

export interface CalculatorTestSuggestion {
  slug: string;
  label: string;
  href: string;
}

export interface BmiCalculatorResult {
  bmi: number;
  category: string;
  severity: 'good' | 'warn' | 'high';
  waistToHeightRatio: number | null;
  centralAdiposityFlag: boolean;
  summary: string;
  gaugePercent: number;
  suggestedTests: CalculatorTestSuggestion[];
}

export function calculateAsianIndianBmi(input: {
  heightCm: number;
  weightKg: number;
  waistCm?: number;
}): BmiCalculatorResult {
  const heightM = input.heightCm / 100;
  if (!Number.isFinite(heightM) || heightM <= 0.4 || heightM > 2.6) {
    throw new Error('Height must be between 40 cm and 260 cm.');
  }
  if (!Number.isFinite(input.weightKg) || input.weightKg <= 10 || input.weightKg > 350) {
    throw new Error('Weight must be between 10 kg and 350 kg.');
  }

  const bmi = Math.round((input.weightKg / (heightM * heightM)) * 10) / 10;
  const waistToHeightRatio =
    typeof input.waistCm === 'number' && Number.isFinite(input.waistCm) && input.waistCm > 25
      ? Math.round((input.waistCm / input.heightCm) * 100) / 100
      : null;
  const centralAdiposityFlag = waistToHeightRatio !== null && waistToHeightRatio >= 0.5;

  let category = 'Normal (Asian-Indian cutoff 18.5–22.9)';
  let severity: 'good' | 'warn' | 'high' = 'good';
  let summary = 'Healthy body mass index under WHO Asia-Pacific standards for Indian adults.';
  let suggestedTests: CalculatorTestSuggestion[] = [
    { slug: 'full-body-checkup', label: 'Annual Preventive Full Body Checkup', href: '/services/health-checkups/full-body-checkup' },
  ];

  if (bmi < 18.5) {
    category = 'Underweight (<18.5)';
    severity = 'warn';
    summary = 'Lower than optimal BMI. Nutritional screening and bone density review may be helpful.';
    suggestedTests = [
      { slug: 'cbc-test', label: 'CBC & Iron Deficiency Panel', href: '/services/pathology-lab-tests/cbc-test' },
      { slug: 'thyroid-profile', label: 'Thyroid Profile (T3, T4, TSH)', href: '/services/pathology-lab-tests/thyroid-profile' },
      { slug: 'dexa-bone-scan', label: 'DEXA Bone Density Scan', href: '/services/bone-health/dexa-bone-scan' },
    ];
  } else if (bmi >= 23 && bmi < 25) {
    category = 'Overweight (Asian-Indian cutoff 23.0–24.9)';
    severity = 'warn';
    summary =
      'Under Asian-Indian metabolic thresholds, BMI ≥23.0 carries elevated insulin-resistance and fatty-liver risk.';
    suggestedTests = [
      { slug: 'hba1c-test', label: 'HbA1c Diabetes Screening', href: '/services/pathology-lab-tests/hba1c-test' },
      { slug: 'lipid-profile', label: 'Fasting Lipid Profile', href: '/services/pathology-lab-tests/lipid-profile' },
      { slug: 'liver-fibroscan', label: 'Liver FibroScan® Assessment', href: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan' },
    ];
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Obese Class I (Asian-Indian cutoff 25.0–29.9)';
    severity = 'high';
    summary =
      'Higher cardiometabolic risk under WHO Asia-Pacific guidelines. Preventive lipid, HbA1c, and liver checks are recommended.';
    suggestedTests = [
      { slug: 'full-body-checkup', label: 'Executive Full Body Checkup', href: '/services/health-checkups/full-body-checkup' },
      { slug: 'liver-fibroscan', label: 'Liver FibroScan® (Fatty Liver)', href: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan' },
      { slug: '2d-echo', label: '2D Echo & Cardiac Screening', href: '/services/cardiology/2d-echo' },
    ];
  } else if (bmi >= 30) {
    category = 'Obese Class II (Asian-Indian cutoff ≥30.0)';
    severity = 'high';
    summary =
      'Elevated cardiometabolic, hepatic, and joint stress risk. Consult your physician alongside comprehensive diagnostics.';
    suggestedTests = [
      { slug: 'full-body-checkup', label: 'Executive Full Body Checkup', href: '/services/health-checkups/full-body-checkup' },
      { slug: 'liver-fibroscan', label: 'Liver FibroScan® (VCTE)', href: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan' },
      { slug: 'hba1c-test', label: 'HbA1c & Kidney Function Test', href: '/services/pathology-lab-tests/hba1c-test' },
    ];
  }

  const gaugePercent = Math.max(5, Math.min(100, Math.round(((bmi - 14) / 22) * 100)));

  return {
    bmi,
    category,
    severity,
    waistToHeightRatio,
    centralAdiposityFlag,
    summary,
    gaugePercent,
    suggestedTests,
  };
}

export interface EgfrCalculatorResult {
  egfr: number;
  kdigoStage: 'G1' | 'G2' | 'G3a' | 'G3b' | 'G4' | 'G5';
  contrastSafetyBand: string;
  severity: 'good' | 'warn' | 'high';
  summary: string;
  gaugePercent: number;
  suggestedTests: CalculatorTestSuggestion[];
}

/**
 * Exact 2021 CKD-EPI race-free creatinine equation:
 *   eGFR = 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^−1.200 × 0.9938^Age × (1.012 if female)
 */
export function calculateEgfrCkdEpi2021(input: {
  creatinineMgDl: number;
  ageYears: number;
  sex: 'male' | 'female';
}): EgfrCalculatorResult {
  const { creatinineMgDl: scr, ageYears: age, sex } = input;
  if (!Number.isFinite(scr) || scr <= 0.1 || scr > 25) {
    throw new Error('Serum creatinine must be between 0.1 and 25 mg/dL.');
  }
  if (!Number.isFinite(age) || age < 18 || age > 120) {
    throw new Error('Age must be between 18 and 120 years for CKD-EPI 2021.');
  }

  const kappa = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.241 : -0.302;
  const sexFactor = sex === 'female' ? 1.012 : 1.0;

  const ratio = scr / kappa;
  const rawEgfr =
    142 *
    Math.pow(Math.min(ratio, 1), alpha) *
    Math.pow(Math.max(ratio, 1), -1.2) *
    Math.pow(0.9938, age) *
    sexFactor;
  const egfr = Math.round(rawEgfr * 10) / 10;

  let kdigoStage: EgfrCalculatorResult['kdigoStage'] = 'G1';
  if (egfr < 15) kdigoStage = 'G5';
  else if (egfr < 30) kdigoStage = 'G4';
  else if (egfr < 45) kdigoStage = 'G3b';
  else if (egfr < 60) kdigoStage = 'G3a';
  else if (egfr < 90) kdigoStage = 'G2';

  let contrastSafetyBand = 'Standard Contrast Eligible (eGFR ≥60)';
  let severity: 'good' | 'warn' | 'high' = 'good';
  let summary =
    'Normal or mildly decreased filtration. Standard iodinated CT / macrocyclic MRI contrast is typically permitted per radiologist screening.';

  if (egfr < 30) {
    contrastSafetyBand = 'High Risk — Avoid Contrast Without Nephrology Clearance (eGFR <30)';
    severity = 'high';
    summary =
      'Severely reduced kidney function. Prefer non-contrast MRI/Ultrasound or obtain written nephrology clearance before any contrast study.';
  } else if (egfr < 45) {
    contrastSafetyBand = 'Caution — Radiologist Review Required (eGFR 30–44)';
    severity = 'high';
    summary =
      'Moderate-to-severe reduction. Low-osmolar contrast, IV hydration, or non-contrast alternatives should be discussed with the MD Radiologist.';
  } else if (egfr < 60) {
    contrastSafetyBand = 'Mildly Reduced — Hydration & Monitoring Advised (eGFR 45–59)';
    severity = 'warn';
    summary =
      'Ensure adequate hydration and carry this report when scheduling contrast-enhanced CT or MRI scans.';
  }

  const gaugePercent = Math.max(5, Math.min(100, Math.round((egfr / 120) * 100)));

  return {
    egfr,
    kdigoStage,
    contrastSafetyBand,
    severity,
    summary,
    gaugePercent,
    suggestedTests: [
      { slug: 'kidney-function-test', label: 'Kidney Function Test (KFT / Creatinine)', href: '/services/pathology-lab-tests/kidney-function-test' },
      { slug: 'kub-ultrasound', label: 'KUB / Renal Ultrasound', href: '/services/ultrasound-sonography/kub-ultrasound' },
      { slug: 'mri-scan', label: '3.0T Non-Contrast MRI Options', href: '/services/mri-services/mri-scan' },
    ],
  };
}

export interface Hba1cCalculatorResult {
  hba1cPercent: number;
  eagMgDl: number;
  eagMmolL: number;
  category: string;
  severity: 'good' | 'warn' | 'high';
  summary: string;
  gaugePercent: number;
  suggestedTests: CalculatorTestSuggestion[];
}

export function calculateHba1cToEag(input: { hba1cPercent: number }): Hba1cCalculatorResult {
  const a1c = input.hba1cPercent;
  if (!Number.isFinite(a1c) || a1c < 3.5 || a1c > 20) {
    throw new Error('HbA1c must be between 3.5% and 20%.');
  }

  const eagMgDl = Math.round(28.7 * a1c - 46.7);
  const eagMmolL = Math.round((eagMgDl / 18.0182) * 10) / 10;

  let category = 'Normal (<5.7%)';
  let severity: 'good' | 'warn' | 'high' = 'good';
  let summary = '3-month average blood glucose is within the normal ADA reference range.';

  if (a1c >= 6.5) {
    category = 'Diabetes Range (≥6.5%)';
    severity = 'high';
    summary =
      'Consistent with ADA diabetes threshold. Share with your physician for confirmatory testing and organ-health screening.';
  } else if (a1c >= 5.7) {
    category = 'Prediabetes Range (5.7%–6.4%)';
    severity = 'warn';
    summary =
      'Early insulin-resistance range. Lifestyle adjustment and 3–6 month repeat HbA1c monitoring are commonly advised.';
  }

  const gaugePercent = Math.max(5, Math.min(100, Math.round(((a1c - 4) / 8) * 100)));

  return {
    hba1cPercent: Math.round(a1c * 10) / 10,
    eagMgDl,
    eagMmolL,
    category,
    severity,
    summary,
    gaugePercent,
    suggestedTests: [
      { slug: 'hba1c-test', label: 'HbA1c Blood Test', href: '/services/pathology-lab-tests/hba1c-test' },
      { slug: 'lipid-profile', label: 'Fasting Lipid Profile', href: '/services/pathology-lab-tests/lipid-profile' },
      { slug: 'kidney-function-test', label: 'Kidney Function Test (KFT)', href: '/services/pathology-lab-tests/kidney-function-test' },
    ],
  };
}

export interface Fib4CalculatorResult {
  score: number;
  riskTier: 'Low Risk' | 'Indeterminate Risk' | 'High Risk';
  severity: 'good' | 'warn' | 'high';
  summary: string;
  gaugePercent: number;
  suggestedTests: CalculatorTestSuggestion[];
}

/**
 * FIB-4 Liver Fibrosis Index: `(Age × AST) / (Platelets [10^9/L] × sqrt(ALT))`
 * Uses age-stratified low-risk cutoff (`<1.30` for age <65, `<2.00` for age ≥65).
 */
export function calculateFib4Score(input: {
  ageYears: number;
  astUL: number;
  altUL: number;
  platelets10e9L: number;
}): Fib4CalculatorResult {
  const { ageYears, astUL, altUL, platelets10e9L } = input;
  if (!Number.isFinite(ageYears) || ageYears < 18 || ageYears > 110) {
    throw new Error('Age must be between 18 and 110 years.');
  }
  if (!Number.isFinite(astUL) || astUL <= 0 || !Number.isFinite(altUL) || altUL <= 0) {
    throw new Error('AST and ALT values must be greater than 0 U/L.');
  }
  if (!Number.isFinite(platelets10e9L) || platelets10e9L <= 5 || platelets10e9L > 1500) {
    throw new Error('Platelets must be between 5 and 1500 (×10⁹/L or thousands/µL).');
  }

  const rawScore = (ageYears * astUL) / (platelets10e9L * Math.sqrt(altUL));
  const score = Math.round(rawScore * 100) / 100;
  const lowCutoff = ageYears >= 65 ? 2.0 : 1.3;

  let riskTier: Fib4CalculatorResult['riskTier'] = 'Low Risk';
  let severity: 'good' | 'warn' | 'high' = 'good';
  let summary = `FIB-4 below ${lowCutoff.toFixed(2)} suggests low probability of advanced liver fibrosis.`;

  if (score > 2.67) {
    riskTier = 'High Risk';
    severity = 'high';
    summary =
      'FIB-4 above 2.67 indicates elevated likelihood of advanced fibrosis. Non-invasive Liver FibroScan® (VCTE) and hepatology evaluation are strongly recommended.';
  } else if (score >= lowCutoff) {
    riskTier = 'Indeterminate Risk';
    severity = 'warn';
    summary = `FIB-4 between ${lowCutoff.toFixed(2)} and 2.67 falls in the indeterminate zone. Non-invasive Liver FibroScan® (CAP + kPa stiffness) is recommended to clarify fibrosis stage.`;
  }

  const gaugePercent = Math.max(5, Math.min(100, Math.round((score / 4.0) * 100)));

  return {
    score,
    riskTier,
    severity,
    summary,
    gaugePercent,
    suggestedTests: [
      { slug: 'liver-fibroscan', label: 'Liver FibroScan® (VCTE Stiffness & Fat)', href: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan' },
      { slug: 'liver-function-test', label: 'Liver Function Test (LFT)', href: '/services/pathology-lab-tests/liver-function-test' },
      { slug: 'abdominal-ultrasound', label: 'Whole Abdomen Ultrasound', href: '/services/ultrasound-sonography/abdominal-ultrasound' },
    ],
  };
}
