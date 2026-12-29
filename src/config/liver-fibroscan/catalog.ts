import type {
  LiverFibroscanCatalogItem,
  LiverFibroscanCategory,
  LiverModalityKind,
} from './types';

function slugifyProtocol(name: string): string {
  return name
    .toLowerCase()
    .replace(/[®™()&/,+]/g, ' ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function makeItem(
  srNo: number,
  name: string,
  shortLabel: string,
  category: LiverFibroscanCategory,
  modality: LiverModalityKind,
  price: number,
  mrp: number,
  description: string,
  searchTerms?: string,
  featured = false,
): LiverFibroscanCatalogItem {
  const savings = Math.max(0, mrp - price);
  const discountPct = mrp > 0 ? Math.round((savings / mrp) * 100) : 0;
  const isSsm = modality === 'Spleen + Liver SSM (100 Hz)';
  const isPed = name.toLowerCase().includes('pediatric');
  return {
    srNo,
    slug: slugifyProtocol(name),
    name,
    shortLabel,
    category,
    modality,
    price,
    mrp,
    savings,
    discountPct,
    fastingWindow: isSsm ? '3–4 hr fast' : isPed ? '2–3 hr light fast' : '3 hr light fast',
    scanWindow: isSsm ? '15–20 min scan' : '10–15 min scan',
    reportTat: '~2 hr MD PDF',
    description,
    searchTerms,
    featured,
  };
}

const CAT_CORE: LiverFibroscanCategory = 'Core FibroScan® VCTE & Liver Stiffness';
const CAT_MASLD: LiverFibroscanCategory = 'Fatty Liver, CAP™ Steatosis & MASLD / MASH';
const CAT_CIRRHOSIS: LiverFibroscanCategory = 'Cirrhosis, Portal Hypertension & Spleen Elastography';
const CAT_VIRAL: LiverFibroscanCategory = 'Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis';

const MOD_VCTE: LiverModalityKind = 'FibroScan® VCTE (kPa)';
const MOD_CAP: LiverModalityKind = 'FibroScan® CAP™ + VCTE';
const MOD_SSM: LiverModalityKind = 'Spleen + Liver SSM (100 Hz)';
const MOD_XLP: LiverModalityKind = 'XL / Pediatric Probe VCTE';

/**
 * 107 verified Liver & FibroScan® clinical protocols across 4 diagnostic suites (₹5,500–₹9,500).
 *   - Suite 1: Core FibroScan® VCTE & Liver Stiffness (33 protocols)
 *   - Suite 2: Fatty Liver, CAP™ Steatosis & MASLD / MASH (33 protocols)
 *   - Suite 3: Cirrhosis, Portal Hypertension & Spleen Elastography (21 protocols)
 *   - Suite 4: Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis (20 protocols)
 */
export const LIVER_FIBROSCAN_CATALOG: LiverFibroscanCatalogItem[] = [
  // =========================================================================
  // SUITE 1 — Core FibroScan® VCTE & Liver Stiffness (33 protocols)
  // =========================================================================
  makeItem(1, 'FibroScan Test', 'FibroScan Test', CAT_CORE, MOD_CAP, 7500, 10500, 'Baseline non-invasive Vibration-Controlled Transient Elastography (kPa) with CAP™ hepatic fat quantification using auto-matched M or XL probe.', 'fibroscan liver scan vcte cap kpa', true),
  makeItem(2, 'Liver Elastography', 'Liver Elastography', CAT_CORE, MOD_VCTE, 7500, 10500, 'Quantitative shear-wave elastography staging liver fibrosis from F0 to F4 with ≥10 valid shots and IQR/median ≤30% WFUMB quality gating.', 'elastography hepatic stiffness f0 f4', true),
  makeItem(3, 'Vibration-Controlled Transient Elastography (VCTE)', 'VCTE Stiffness Scan', CAT_CORE, MOD_VCTE, 7500, 10500, 'Standardized 50 Hz shear-wave velocity measurement reporting liver stiffness in kilopascals (kPa) without biopsy, needles, or radiation.', 'vcte transient elastography kpa', true),
  makeItem(4, 'Liver Elastography Follow-Up', 'Serial Follow-Up Scan', CAT_CORE, MOD_VCTE, 5500, 8000, 'Matched-probe longitudinal follow-up scan comparing current liver stiffness (kPa) and CAP™ trend against prior Henotic baseline.', 'follow-up repeat regression monitoring', true),
  makeItem(5, 'Pediatric Liver Elastography', 'Pediatric Elastography', CAT_CORE, MOD_XLP, 8000, 11000, 'Gentle, radiation-free, sedation-free S/M-probe transient elastography calibrated for pediatric and adolescent chest wall spacing.', 'child pediatric s probe adolescent', true),
  makeItem(6, 'FibroScan for Liver Fibrosis', 'Fibrosis Staging Scan', CAT_CORE, MOD_VCTE, 7500, 10500, 'Targeted hepatic fibrosis staging distinguishing minimal (F0–F1), moderate (F2), advanced (F3), and cirrhotic (F4) stiffness thresholds.', 'fibrosis scarring staging f2 f3 f4'),
  makeItem(7, 'Liver Fibrosis Assessment in Pediatric Liver Disease', 'Pediatric Fibrosis Panel', CAT_CORE, MOD_XLP, 8000, 11000, 'Age-calibrated pediatric elastography tracking congenital cholestasis, metabolic liver disease, or juvenile fatty liver without anesthesia.', 'pediatric liver disease fibrosis child'),
  makeItem(8, 'Baseline Liver Stiffness Measurement (LSM)', 'Baseline LSM (kPa)', CAT_CORE, MOD_VCTE, 7500, 10500, 'Initial reference kPa stiffness measurement establishing a calibrated probe depth for future annual or post-therapy comparison.', 'lsm baseline stiffness kpa'),
  makeItem(9, 'Non-Invasive Liver Fibrosis Screening', 'Preventive Fibrosis Screen', CAT_CORE, MOD_VCTE, 7500, 10500, 'Silent liver scarring screening for adults aged 35+ with lifestyle risk factors, family history, or borderline preventive health markers.', 'screening preventive early fibrosis'),
  makeItem(10, 'Quantitative Liver Stiffness Test', 'Liver Stiffness Test', CAT_CORE, MOD_VCTE, 7500, 10500, 'Objective kilopascal (kPa) tissue elasticity profiling replacing subjective palpation and inconclusive routine ultrasound texture notes.', 'stiffness test elasticity kpa'),
  makeItem(11, 'Hepatic Fibrosis F0–F4 Staging Protocol', 'F0–F4 Staging Protocol', CAT_CORE, MOD_VCTE, 7500, 10500, 'Color-coded Metavir-correlated F0–F4 staging chart generated from ≥10 validated right-lobe intercostal shear-wave acquisitions.', 'metavir f0 f1 f2 f3 f4'),
  makeItem(12, 'Elevated SGPT / ALT Elastography', 'Raised SGPT / ALT Scan', CAT_CORE, MOD_CAP, 7500, 10500, 'Evaluates persistent unexplained SGPT (ALT) elevation to differentiate simple reversible steatosis from evolving hepatic fibrosis.', 'sgpt alt raised liver enzymes'),
  makeItem(13, 'Elevated SGOT / AST Fibrosis Evaluation', 'Raised SGOT / AST Scan', CAT_CORE, MOD_CAP, 7500, 10500, 'Pairs liver stiffness (kPa) with CAP™ fat scoring when SGOT/AST or AST:ALT ratio raises concern for silent chronic liver injury.', 'sgot ast ratio liver enzyme'),
  makeItem(14, 'Abnormal LFT Liver Stiffness Assessment', 'Abnormal LFT FibroScan', CAT_CORE, MOD_CAP, 7500, 10500, 'Comprehensive non-invasive follow-up for persistent abnormal LFT, raised GGT, or elevated alkaline phosphatase detected on blood tests.', 'abnormal lft ggt alp'),
  makeItem(15, 'High GGT Liver Elastography', 'High GGT Assessment', CAT_CORE, MOD_CAP, 7500, 10500, 'Assesses parenchymal stiffness and steatosis in patients with isolated elevated GGT linked to metabolic or alcohol-related stress.', 'ggt gamma gt liver'),
  makeItem(16, 'Normal LFT Silent Fibrosis Check', 'Silent Fibrosis Check', CAT_CORE, MOD_VCTE, 7500, 10500, 'Screens high-risk patients whose routine LFT appears normal yet harbor hidden F2–F3 fibrosis detectable only via transient elastography.', 'normal lft silent fibrosis'),
  makeItem(17, '6-Month Fibrosis Regression Monitoring', '6-Month Regression Scan', CAT_CORE, MOD_VCTE, 5500, 8000, 'Short-interval matched-probe follow-up verifying kPa stiffness reduction after weight loss, diabetes optimization, or antiviral therapy.', '6 month repeat regression'),
  makeItem(18, '12-Month Annual Liver Stiffness Check', 'Annual Stiffness Check', CAT_CORE, MOD_VCTE, 5500, 8000, 'Yearly preventive elastography tracking stability of F0–F1 or F2 liver stiffness using identical probe calibration and ROI depth.', 'annual yearly check'),
  makeItem(19, 'Pre-Operative Liver Stiffness Assessment', 'Pre-Op Liver Check', CAT_CORE, MOD_VCTE, 7500, 10500, 'Pre-surgical hepatic reserve assessment prior to major abdominal, orthopedic, or bariatric procedures to flag occult cirrhosis risk.', 'pre operative surgery clearance'),
  makeItem(20, 'Pre-Bariatric Surgery FibroScan®', 'Pre-Bariatric VCTE+CAP', CAT_CORE, MOD_XLP, 7500, 10500, 'Dedicated XL-probe baseline stiffness and steatosis quantification performed before sleeve gastrectomy or gastric bypass surgery.', 'bariatric surgery xl probe'),
  makeItem(21, 'Methotrexate Hepatotoxicity Surveillance', 'Methotrexate Liver Scan', CAT_CORE, MOD_VCTE, 7500, 10500, 'Routine guideline-recommended VCTE screening for psoriasis or rheumatoid arthritis patients on long-term methotrexate therapy.', 'methotrexate psoriasis arthritis drug'),
  makeItem(22, 'Amiodarone / Long-Term Drug Liver Screening', 'Drug-Induced Fibrosis VCTE', CAT_CORE, MOD_VCTE, 7500, 10500, 'Monitors cumulative hepatic stiffness changes during long-term amiodarone, tamoxifen, or hepatotoxic chronic medication use.', 'amiodarone tamoxifen hepatotoxicity dili'),
  makeItem(23, 'Anti-TB (ATT) Recovery Liver Elastography', 'Post-ATT Liver Check', CAT_CORE, MOD_CAP, 7500, 10500, 'Assesses residual liver stiffness and hepatic fat recovery following completion of anti-tuberculosis medication regimens.', 'att tuberculosis recovery'),
  makeItem(24, 'Chemotherapy-Associated Liver Injury VCTE', 'Post-Chemo Liver Scan', CAT_CORE, MOD_VCTE, 7500, 10500, 'Tracks sinusoidal or steatotic stiffness shifts in oncology patients receiving hepatotoxic systemic chemotherapy protocols.', 'chemotherapy oncology cash sos'),
  makeItem(25, 'Hepatomegaly Ultrasound Follow-Up VCTE', 'Hepatomegaly VCTE', CAT_CORE, MOD_CAP, 7500, 10500, 'Clarifies clinically or sonographically enlarged liver by quantifying underlying fat infiltration and parenchymal fibrosis.', 'hepatomegaly enlarged liver'),
  makeItem(26, 'Inconclusive Ultrasound Liver Elastography', 'USG Clarification Scan', CAT_CORE, MOD_CAP, 7500, 10500, 'Upgrades coarse or heterogeneous echotexture noted on routine abdominal ultrasound to exact kPa stiffness and dB/m fat grading.', 'coarse echotexture usg ultrasound'),
  makeItem(27, 'FIB-4 Elevated Score Follow-Up FibroScan®', 'Elevated FIB-4 VCTE', CAT_CORE, MOD_VCTE, 7500, 10500, 'EASL/AASLD second-tier reflex VCTE scan recommended for patients with indeterminate or elevated blood FIB-4 index (≥1.3 or ≥2.0).', 'fib-4 fib4 nfs blood score'),
  makeItem(28, 'APRI Score Confirmation Elastography', 'APRI Reflex Scan', CAT_CORE, MOD_VCTE, 7500, 10500, 'Direct physical liver stiffness verification for patients with raised APRI or ELF blood fibrosis biomarker scores.', 'apri elf score biomarker'),
  makeItem(29, 'High-BMI XL Probe Standard VCTE', 'XL Probe VCTE Scan', CAT_CORE, MOD_XLP, 7500, 10500, 'Calibrated XL transducer (>25 mm skin-to-capsule depth) eliminating failed shots and falsely inflated kPa readings.', 'xl probe high bmi obese'),
  makeItem(30, 'Dual M + XL Probe Verification Scan', 'M + XL Probe QA Scan', CAT_CORE, MOD_XLP, 8000, 11000, 'Borderline skin-to-capsule depth (22–28 mm) cross-checked using both M and XL transducers for optimal low-IQR reproducibility.', 'm xl probe verification'),
  makeItem(31, 'Executive Preventive Liver Health Panel', 'Executive Liver VCTE', CAT_CORE, MOD_CAP, 7500, 10500, 'Fast 10-minute executive wellness FibroScan® combining quantitative stiffness (kPa) and fat (CAP™) with same-day digital PDF.', 'executive corporate preventive'),
  makeItem(32, 'Senior Citizen Liver Elastography', 'Senior Liver VCTE', CAT_CORE, MOD_VCTE, 7500, 10500, 'Age-adjusted non-invasive liver stiffness screening suited for older adults on polypharmacy or long-term cardiometabolic care.', 'senior elderly polypharmacy'),
  makeItem(33, 'Comprehensive Baseline Liver Assessment', 'Complete Liver Baseline', CAT_CORE, MOD_CAP, 8000, 11000, 'Full baseline VCTE + CAP™ dossier paired with IQR quality audit log and structured MD radiologist interpretation.', 'comprehensive baseline hepatology'),

  // =========================================================================
  // SUITE 2 — Fatty Liver, CAP™ Steatosis & MASLD / MASH (33 protocols)
  // =========================================================================
  makeItem(34, 'Fatty Liver Assessment', 'Fatty Liver Assessment', CAT_MASLD, MOD_CAP, 7500, 10500, 'Simultaneous CAP™ steatosis quantification (S0–S3, dB/m) and liver stiffness (kPa) evaluating Grade 1–3 fatty liver severity.', 'fatty liver steatosis cap db/m', true),
  makeItem(35, 'Controlled Attenuation Parameter (CAP) Assessment', 'CAP™ Fat Score Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Precision ultrasonic attenuation measurement grading hepatic fat deposition from S0 (<248 dB/m) to S3 (≥280 dB/m).', 'cap controlled attenuation parameter fat', true),
  makeItem(36, 'FibroScan for Fatty Liver', 'Fatty Liver FibroScan®', CAT_MASLD, MOD_CAP, 7500, 10500, 'Painless 10-minute fatty liver scan replacing vague ultrasound grades with exact fat percentage index and fibrosis staging.', 'fatty liver fibroscan grade 1 2 3'),
  makeItem(37, 'Liver Steatosis Assessment', 'Steatosis Grading Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Quantifies intrahepatic triglyceride accumulation (S0–S3) alongside F0–F4 stiffness to track diet and exercise response.', 'steatosis hepatic fat s0 s1 s2 s3'),
  makeItem(38, 'Liver Fat Quantification', 'Fat Quantification Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Objective dB/m numeric liver fat measurement sensitive enough to detect mild 5–10% steatosis missed on routine ultrasound.', 'fat quantification db/m liver'),
  makeItem(39, 'MASLD Assessment', 'MASLD Assessment', CAT_MASLD, MOD_CAP, 9500, 13000, 'EASL 2024–aligned Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD) risk stratification with CAP™ + VCTE + metabolic context.', 'masld metabolic steatotic liver', true),
  makeItem(40, 'FibroScan for MASLD', 'MASLD FibroScan®', CAT_MASLD, MOD_CAP, 9500, 13000, 'Dedicated MASLD pathway scan pairing automated probe depth calibration with F0–F4 fibrosis triage and follow-up interval guidance.', 'masld fibroscan easl aasld'),
  makeItem(41, 'MASH Assessment', 'MASH Assessment', CAT_MASLD, MOD_CAP, 9500, 13000, 'Evaluates suspected Metabolic Dysfunction-Associated Steatohepatitis (MASH) for clinically significant F2–F3 fibrotic progression.', 'mash steatohepatitis inflammation', true),
  makeItem(42, 'FibroScan for MASH', 'MASH FibroScan®', CAT_MASLD, MOD_CAP, 9500, 13000, 'Targeted stiffness and attenuation scan distinguishing simple steatosis from fibrotic MASH warranting hepatology intervention.', 'mash fibroscan fibrosis'),
  makeItem(43, 'Liver Fibrosis Assessment in NAFLD', 'NAFLD Fibrosis Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Quantitative fibrosis assessment for patients diagnosed with Non-Alcoholic Fatty Liver Disease (now reclassified under MASLD).', 'nafld non alcoholic fatty liver'),
  makeItem(44, 'Liver Fibrosis Assessment in NASH', 'NASH Fibrosis Scan', CAT_MASLD, MOD_CAP, 9500, 13000, 'High-precision elastography quantifying progression risk and therapeutic regression in confirmed or suspected NASH patients.', 'nash steatohepatitis fibrosis'),
  makeItem(45, 'Liver Fibrosis Assessment in Type 2 Diabetes', 'Diabetes Liver Scan', CAT_MASLD, MOD_XLP, 8000, 11000, 'ADA/EASL-recommended screening for Type 2 Diabetes patients using calibrated M/XL probes and early 7:30 AM fasting slots.', 'type 2 diabetes hba1c insulin', true),
  makeItem(46, 'Liver Fibrosis Assessment in Obesity', 'Obesity / XL-Probe Scan', CAT_MASLD, MOD_XLP, 7500, 10500, 'Dedicated XL-probe fatty liver & fibrosis evaluation engineered for high BMI (>30 kg/m²) and increased abdominal wall depth.', 'obesity bmi xl probe overweight', true),
  makeItem(47, 'Grade 1 Fatty Liver Quantitative Scan', 'Grade 1 Fatty Liver', CAT_MASLD, MOD_CAP, 7500, 10500, 'Establishes exact CAP™ dB/m and baseline kPa for mild Grade 1 fatty liver detected incidentally on preventive ultrasound.', 'grade 1 mild fatty liver'),
  makeItem(48, 'Grade 2 Fatty Liver Fibrosis Check', 'Grade 2 Fatty Liver', CAT_MASLD, MOD_CAP, 7500, 10500, 'Screens moderate Grade 2 fatty liver patients to rule out occult F2–F3 stiffening requiring structured hepatology follow-up.', 'grade 2 moderate fatty liver'),
  makeItem(49, 'Grade 3 Severe Fatty Liver Assessment', 'Grade 3 Fatty Liver', CAT_MASLD, MOD_CAP, 8000, 11000, 'Comprehensive VCTE + CAP™ evaluation for severe Grade 3 steatosis assessing co-existing inflammation and advanced fibrosis.', 'grade 3 severe fatty liver'),
  makeItem(50, 'Lean MASLD / Normal-BMI Fatty Liver Scan', 'Lean MASLD Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'INASL-aligned Indian population screening for non-obese adults with visceral adiposity, elevated triglycerides, or raised SGPT.', 'lean masld thin fat indian'),
  makeItem(51, 'Prediabetes & Insulin Resistance Liver Scan', 'Prediabetes Liver Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Early metabolic screening for HbA1c 5.7–6.4% or high HOMA-IR patients identifying reversible fatty liver before diabetes onset.', 'prediabetes homa ir insulin resistance'),
  makeItem(52, 'Metabolic Syndrome Multi-Factor FibroScan®', 'Metabolic Syndrome Scan', CAT_MASLD, MOD_CAP, 8000, 11000, 'Evaluates hepatic steatosis and fibrosis in patients combining central obesity, hypertension, dyslipidemia, and elevated glucose.', 'metabolic syndrome hypertension lipids'),
  makeItem(53, 'PCOS Fatty Liver & Insulin Resistance Scan', 'PCOS Fatty Liver Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Radiation-free CAP™ + VCTE assessment evaluating elevated MASLD prevalence in women with Polycystic Ovary Syndrome (PCOS).', 'pcos women hormone fatty liver'),
  makeItem(54, 'Dyslipidemia & High Triglycerides Liver Scan', 'High Triglycerides Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Assesses hepatic fat load prior to or during statin/fibrate lipid-lowering therapy in patients with raised triglycerides or LDL.', 'cholesterol triglycerides dyslipidemia statin'),
  makeItem(55, 'Hypothyroidism-Associated Fatty Liver Scan', 'Thyroid Fatty Liver', CAT_MASLD, MOD_CAP, 7500, 10500, 'Quantifies liver steatosis and stiffness in subclinical or overt hypothyroidism linked to reduced hepatic lipid clearance.', 'thyroid hypothyroidism tsh'),
  makeItem(56, 'Obstructive Sleep Apnea (OSA) Liver Scan', 'OSA Fatty Liver Scan', CAT_MASLD, MOD_XLP, 7500, 10500, 'XL-probe–ready hepatic stiffness screening addressing intermittent hypoxia-driven steatohepatitis risk in sleep apnea patients.', 'sleep apnea osa snoring'),
  makeItem(57, 'Hypertension & Cardiometabolic Liver Screen', 'Cardiometabolic Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Integrated fatty liver stiffness evaluation supporting cardiovascular risk profiling in chronic hypertension patients.', 'hypertension cardiac metabolic'),
  makeItem(58, 'Post-Weight Loss / Lifestyle CAP™ Re-Scan', 'Weight Loss Re-Scan', CAT_MASLD, MOD_CAP, 5500, 8000, 'Follow-up CAP™ fat score tracking reduction after 5–10% weight loss, structured diet modification, or exercise intervention.', 'weight loss lifestyle diet follow up'),
  makeItem(59, 'Post-Bariatric Steatosis Regression Scan', 'Post-Bariatric Scan', CAT_MASLD, MOD_XLP, 7500, 10500, 'Serial post-operative VCTE + CAP™ quantification verifying reversal of fatty liver and stiffness improvement over 6–18 months.', 'post bariatric sleeve bypass'),
  makeItem(60, 'GLP-1 / Metabolic Therapy Liver Tracking', 'GLP-1 Therapy Tracking', CAT_MASLD, MOD_CAP, 7500, 10500, 'Longitudinal CAP™ and kPa stiffness tracking for patients undergoing medically supervised metabolic or GLP-1/GIP therapy.', 'glp1 semaglutide tirzepatide'),
  makeItem(61, 'Pediatric / Adolescent Fatty Liver CAP™ Scan', 'Teen Fatty Liver Scan', CAT_MASLD, MOD_XLP, 8000, 11000, 'Sedation-free S/M-probe steatosis and stiffness screening for adolescents with rising BMI, screen-detected fatty liver, or T2DM.', 'teen adolescent child fatty liver'),
  makeItem(62, 'Visceral Obesity XL-Probe CAP™ Assessment', 'Visceral Fat CAP™', CAT_MASLD, MOD_XLP, 7500, 10500, 'Calibrated deep-penetration CAP™ + VCTE scan targeting central visceral adiposity with rigorous IQR/median ≤30% verification.', 'visceral fat central obesity xl'),
  makeItem(63, 'Fatty Liver Screening in Gestational DM History', 'Post-GDM Liver Screen', CAT_MASLD, MOD_CAP, 7500, 10500, 'Preventive postpartum screening for women with prior gestational diabetes evaluating long-term MASLD and metabolic fibrosis risk.', 'gestational diabetes postpartum gdm'),
  makeItem(64, 'Family History of Fatty Liver / Cirrhosis Scan', 'Family Risk Liver Scan', CAT_MASLD, MOD_CAP, 7500, 10500, 'Proactive baseline CAP™ + kPa evaluation for adults with first-degree relatives affected by advanced MASLD or cryptogenic cirrhosis.', 'family history genetic metabolic'),
  makeItem(65, 'High-Fructose / Sedentary Lifestyle Liver Check', 'Lifestyle Fatty Liver', CAT_MASLD, MOD_CAP, 7500, 10500, 'Objective baseline steatosis quantification for desk-bound professionals evaluating silent Grade 1–2 metabolic fatty liver.', 'corporate sedentary lifestyle fatty liver'),
  makeItem(66, 'Comprehensive MASLD / MASH Risk Dossier', 'Full MASLD Dossier', CAT_MASLD, MOD_CAP, 9500, 13000, 'Full EASL/AASLD MASLD-MASH elastography dossier pairing CAP™ dB/m, kPa stiffness, probe QA log, and clinician risk summary.', 'full masld mash dossier'),

  // =========================================================================
  // SUITE 3 — Cirrhosis, Portal Hypertension & Spleen Elastography (21 protocols)
  // =========================================================================
  makeItem(67, 'Liver Cirrhosis Assessment', 'Cirrhosis Assessment', CAT_CIRRHOSIS, MOD_VCTE, 7500, 10500, 'Quantitative stiffness confirmation of F4 cirrhosis (>12.5–15 kPa depending on etiology) with Rule-of-5 Baveno VII risk band.', 'cirrhosis f4 advanced scarring', true),
  makeItem(68, 'FibroScan for Cirrhosis', 'Cirrhosis FibroScan®', CAT_CIRRHOSIS, MOD_VCTE, 7500, 10500, 'Non-invasive cirrhosis screening and decompensation risk stratification without contrast dye, radiation, or biopsy trauma.', 'fibroscan cirrhosis screening'),
  makeItem(69, 'Compensated Advanced Chronic Liver Disease (cACLD) Assessment', 'cACLD Assessment', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Baveno VII consensus protocol evaluating compensated ACLD (≥10 kPa suggestive, ≥15 kPa confirmed) with dual-organ triage.', 'cacld baveno vii rule of 5', true),
  makeItem(70, 'Portal Hypertension Assessment', 'Portal Htn Assessment', CAT_CIRRHOSIS, MOD_SSM, 7500, 10500, 'Non-invasive liver + portal risk evaluation supporting correlation with platelet count and abdominal ultrasound findings.', 'portal hypertension pressure', true),
  makeItem(71, 'Spleen Stiffness Measurement', 'Spleen Stiffness (100 Hz)', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Dedicated 100 Hz left-intercostal Spleen Stiffness Measurement (SSM) directly reflecting sinusoidal & portal venous pressure.', 'spleen stiffness ssm 100hz', true),
  makeItem(72, 'Spleen Stiffness Assessment for Portal Hypertension', 'SSM Portal Htn Scan', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Dual-organ liver kPa + 100 Hz spleen SSM study stratifying clinically significant portal hypertension under Baveno VII guidance.', 'spleen ssm portal hypertension'),
  makeItem(73, 'Clinically Significant Portal Hypertension (CSPH) Risk Assessment', 'CSPH Risk Assessment', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Combines liver stiffness, 100 Hz spleen SSM, and platelet criteria to rule out or confirm CSPH (≥25 kPa Rule-of-5).', 'csph varices portal hypertension', true),
  makeItem(74, 'Variceal Risk Assessment', 'Variceal Risk Scan', CAT_CIRRHOSIS, MOD_SSM, 8000, 11000, 'Helps hepatologists identify low-risk patients who may safely defer screening endoscopy for high-risk esophageal varices.', 'varices esophageal endoscopy baveno'),
  makeItem(75, 'Liver Transplant Fibrosis Assessment', 'Transplant Assessment', CAT_CIRRHOSIS, MOD_SSM, 8000, 11000, 'Specialized right-lobe graft stiffness evaluation performed for pre-transplant optimization or baseline post-transplant reference.', 'liver transplant graft pre post', true),
  makeItem(76, 'Post-Liver Transplant Fibrosis Monitoring', 'Post-Transplant Monitor', CAT_CIRRHOSIS, MOD_SSM, 8000, 11000, 'Serial matched-probe stiffness monitoring screening graft rejection, recurrent viral/MASLD fibrosis, or biliary stricture.', 'post transplant rejection graft'),
  makeItem(77, 'Baveno VII Dual-Organ Liver + Spleen Protocol', 'Baveno VII Dual Scan', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Integrated 50 Hz liver + 100 Hz spleen transient elastography panel mapped to Baveno VII CSPH cutoffs (≤21 kPa vs >50 kPa SSM).', 'baveno 7 vii dual liver spleen'),
  makeItem(78, 'Splenomegaly Elastography & SSM Assessment', 'Splenomegaly SSM Scan', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Differentiates portal-hypertensive splenic congestion from non-cirrhotic splenomegaly using calibrated 100 Hz SSM readings.', 'splenomegaly enlarged spleen'),
  makeItem(79, 'Thrombocytopenia Chronic Liver Workup', 'Low Platelets Liver Scan', CAT_CIRRHOSIS, MOD_SSM, 8000, 11000, 'Screens unexplained low platelet count (<150,000/µL) for occult cirrhosis and early portal hypertension via VCTE + SSM.', 'platelets thrombocytopenia'),
  makeItem(80, 'Cryptogenic Cirrhosis Stiffness Evaluation', 'Cryptogenic Cirrhosis', CAT_CIRRHOSIS, MOD_VCTE, 7500, 10500, 'Baseline quantitative fibrosis and spleen-pressure risk profiling for cirrhosis without an immediately identified viral or alcohol cause.', 'cryptogenic cirrhosis unknown'),
  makeItem(81, 'Non-Cirrhotic Portal Fibrosis (NCPF) SSM Scan', 'NCPF / EHPVO SSM Scan', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'High-value dual-organ assessment demonstrating discordant soft liver stiffness vs elevated 100 Hz spleen stiffness in NCPF/EHPVO.', 'ncpf ehpvo non cirrhotic portal'),
  makeItem(82, 'Pre-Resection HCC Liver Reserve Elastography', 'Pre-Resection HCC Scan', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Assists hepatobiliary surgeons in evaluating background parenchymal cirrhosis and CSPH risk prior to liver tumor resection.', 'hcc hepatocellular carcinoma surgery'),
  makeItem(83, 'HCC Surveillance Risk-Stratification VCTE', 'HCC Risk Stratification', CAT_CIRRHOSIS, MOD_VCTE, 8000, 11000, 'Establishes high-stiffness thresholds informing whether biannual ultrasound + AFP hepatocellular carcinoma surveillance is indicated.', 'hcc cancer surveillance afp'),
  makeItem(84, 'Cirrhosis Stability 6-Month Tracking Scan', 'Cirrhosis Follow-Up', CAT_CIRRHOSIS, MOD_VCTE, 7500, 10500, 'Serial matched-probe monitoring tracking stability or recompensation trends in established compensated cirrhosis.', 'cirrhosis follow up recompensation'),
  makeItem(85, 'Post-Variceal Banding / NSBB Response SSM', 'NSBB / EVL Response SSM', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Tracks dynamic 100 Hz spleen stiffness response following non-selective beta-blocker (carvedilol/propranolol) therapy initiation.', 'nsbb carvedilol banding varices'),
  makeItem(86, 'Child-Pugh A Compensated Cirrhosis Panel', 'Child-Pugh A VCTE+SSM', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Comprehensive stiffness + portal pressure risk panel tailored for well-compensated Child-Pugh Class A cirrhosis monitoring.', 'child pugh meld compensated'),
  makeItem(87, 'Decompensation Risk & Portal Flow Triage', 'Portal Flow Risk Triage', CAT_CIRRHOSIS, MOD_SSM, 9500, 13000, 'Integrates elevated liver kPa and 100 Hz spleen SSM scores to flag heightened risk of ascites or variceal hemorrhage early.', 'ascites decompensation risk'),

  // =========================================================================
  // SUITE 4 — Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis (20 protocols)
  // =========================================================================
  makeItem(88, 'Alcohol-Related Liver Disease Assessment', 'Alcohol Liver Assessment', CAT_VIRAL, MOD_CAP, 7500, 10500, 'Confidential, non-judgmental liver stiffness (kPa) and steatosis (CAP™) assessment screening early alcoholic fatty liver and fibrosis.', 'alcohol ald alcoholic liver', true),
  makeItem(89, 'Alcohol-Related Liver Fibrosis Assessment', 'ALD Fibrosis Staging', CAT_VIRAL, MOD_CAP, 8500, 12000, 'Targeted ALD fibrosis staging accounting for abstinence window and acute steatohepatitis confounding factors.', 'alcohol fibrosis staging ald', true),
  makeItem(90, 'Hepatitis B-Related Liver Fibrosis Assessment', 'Hepatitis B Fibrosis', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'ICMR/EASL-aligned fibrosis staging guiding antiviral initiation (tenofovir/entecavir) and ongoing HBV surveillance intervals.', 'hepatitis b hbv hbsag antiviral', true),
  makeItem(91, 'Hepatitis C-Related Liver Fibrosis Assessment', 'Hepatitis C Fibrosis', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Pre-treatment baseline and post-DAA sustained virologic response (SVR) fibrosis regression tracking for chronic HCV.', 'hepatitis c hcv daa svr', true),
  makeItem(92, 'Autoimmune Hepatitis Fibrosis Assessment', 'Autoimmune Hepatitis', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Serial stiffness tracking monitoring biochemical remission and scarring regression during immunosuppressive AIH therapy.', 'autoimmune hepatitis aih steroid', true),
  makeItem(93, 'Primary Biliary Cholangitis Fibrosis Assessment', 'PBC Fibrosis Scan', CAT_VIRAL, MOD_VCTE, 9500, 13000, 'Specialized cholestatic liver elastography supporting ursodeoxycholic acid (UDCA) response tracking and risk stratification in PBC.', 'primary biliary cholangitis pbc udca', true),
  makeItem(94, 'Primary Sclerosing Cholangitis Fibrosis Assessment', 'PSC Fibrosis Scan', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Non-invasive longitudinal stiffness profiling monitoring progressive periductal fibrosis in Primary Sclerosing Cholangitis (PSC).', 'primary sclerosing cholangitis psc ibd', true),
  makeItem(95, 'Post-SVR Hepatitis C Regression Scan', 'Post-SVR HCV Tracking', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Confirms kPa stiffness reduction 6–24 months after curing Hepatitis C with direct-acting antivirals (DAA) to refine HCC surveillance.', 'post svr hcv cure regression'),
  makeItem(96, 'Chronic HBV Inactive Carrier Surveillance', 'HBV Carrier Annual Scan', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Annual matched-probe elastography for HBeAg-negative low-viral-load HBV carriers ensuring silent progression is caught early.', 'hbv inactive carrier hbsag'),
  makeItem(97, 'Hepatitis B / C Co-Infection Fibrosis Scan', 'HBV/HCV Co-Infection', CAT_VIRAL, MOD_VCTE, 8500, 12000, 'Dual-virus advanced fibrosis evaluation prioritizing urgent antiviral coordination in patients with HBV/HCV or HIV co-infection.', 'co infection hiv hbv hcv'),
  makeItem(98, 'Hepatitis D (HDV) Delta Fibrosis Assessment', 'Hepatitis D Fibrosis', CAT_VIRAL, MOD_VCTE, 8500, 12000, 'Targeted rapid-progression fibrosis assessment for HBsAg-positive patients with suspected or confirmed Hepatitis D co-infection.', 'hepatitis d hdv delta'),
  makeItem(99, 'Alcohol Abstinence Recovery Tracking Scan', 'Abstinence Recovery Scan', CAT_VIRAL, MOD_CAP, 7500, 10500, 'Tracks both CAP™ fat clearance and true fibrosis regression following 3–6 months of alcohol cessation.', 'abstinence sobriety recovery'),
  makeItem(100, 'Wilson Disease Copper-Overload Fibrosis Scan', 'Wilson Disease VCTE', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Non-invasive baseline and chelation-response liver stiffness monitoring in children and adults with Wilson disease.', 'wilson disease copper ceruloplasmin'),
  makeItem(101, 'Hereditary Hemochromatosis Iron-Overload VCTE', 'Hemochromatosis Scan', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Quantitative fibrosis screening for patients with persistent hyperferritinemia, elevated transferrin saturation, or HFE mutations.', 'hemochromatosis ferritin iron overload'),
  makeItem(102, 'Alpha-1 Antitrypsin Deficiency Liver Scan', 'Alpha-1 Antitrypsin VCTE', CAT_VIRAL, MOD_VCTE, 8000, 11000, 'Evaluates hepatic fibrosis risk in inherited alpha-1 antitrypsin deficiency alongside pulmonary care coordination.', 'alpha 1 antitrypsin genetic'),
  makeItem(103, 'Budd-Chiari & Congestive Hepatopathy Scan', 'Congestive Liver Scan', CAT_VIRAL, MOD_SSM, 9500, 13000, 'Dual-organ liver + spleen elastography contextualizing venous outflow congestion in Budd-Chiari syndrome or chronic heart failure.', 'budd chiari heart failure congestive'),
  makeItem(104, 'Fontan-Associated Liver Disease (FALD) VCTE', 'FALD Liver Scan', CAT_VIRAL, MOD_VCTE, 8500, 12000, 'Serial stiffness surveillance designed for congenital heart disease patients living with long-term Fontan circulation.', 'fontan congenital heart fald'),
  makeItem(105, 'Chronic Cholestatic Liver Disease Panel', 'Cholestatic Liver VCTE', CAT_VIRAL, MOD_VCTE, 9500, 13000, 'Evaluates intrahepatic/extrahepatic cholestatic fibrosis including overlap syndromes (AIH-PBC, AIH-PSC) with probe QA logging.', 'cholestatic overlap syndrome'),
  makeItem(106, 'IgG4-Related Sclerosing Cholangitis VCTE', 'IgG4 Cholangitis Scan', CAT_VIRAL, MOD_VCTE, 8500, 12000, 'Monitors treatment response and residual parenchymal stiffness following corticosteroid therapy for IgG4 biliary disease.', 'igg4 sclerosing cholangitis'),
  makeItem(107, 'Drug-Induced Cholestatic Injury Follow-Up', 'DILI Recovery Scan', CAT_VIRAL, MOD_VCTE, 7500, 10500, 'Verifies resolution of transient stiffness elevation 3–6 months after recovery from acute drug- or herbal-supplement liver injury.', 'dili herbal supplement recovery'),
];

export const LIVER_CATALOG_MIN_PRICE = Math.min(...LIVER_FIBROSCAN_CATALOG.map((p) => p.price));
export const LIVER_CATALOG_MAX_PRICE = Math.max(...LIVER_FIBROSCAN_CATALOG.map((p) => p.price));

export const LIVER_CATALOG_BY_NAME = new Map<string, LiverFibroscanCatalogItem>(
  LIVER_FIBROSCAN_CATALOG.map((item) => [item.name, item]),
);

export const LIVER_CATALOG_BY_SLUG = new Map<string, LiverFibroscanCatalogItem>(
  LIVER_FIBROSCAN_CATALOG.map((item) => [item.slug, item]),
);

export const LIVER_SLUG_PRIMARY_ITEM = new Map<string, LiverFibroscanCatalogItem>([
  ['liver-fibroscan', LIVER_CATALOG_BY_NAME.get('FibroScan Test')!],
  ['liver-fibrosis-assessment', LIVER_CATALOG_BY_NAME.get('FibroScan for Liver Fibrosis')!],
  ['liver-elastography', LIVER_CATALOG_BY_NAME.get('Liver Elastography')!],
  ['fatty-liver-assessment', LIVER_CATALOG_BY_NAME.get('Fatty Liver Assessment')!],
  ['fatty-liver-screening', LIVER_CATALOG_BY_NAME.get('Liver Fibrosis Assessment in Type 2 Diabetes')!],
  ['fatty-liver-scan', LIVER_CATALOG_BY_NAME.get('FibroScan for Fatty Liver')!],
  ['liver-health-assessment', LIVER_CATALOG_BY_NAME.get('Comprehensive Baseline Liver Assessment')!],
  ['liver-screening', LIVER_CATALOG_BY_NAME.get('Non-Invasive Liver Fibrosis Screening')!],
  ['liver-stiffness-test', LIVER_CATALOG_BY_NAME.get('Quantitative Liver Stiffness Test')!],
  ['cirrhosis-screening', LIVER_CATALOG_BY_NAME.get('Compensated Advanced Chronic Liver Disease (cACLD) Assessment')!],
  ['chronic-liver-disease-screening', LIVER_CATALOG_BY_NAME.get('Hepatitis B-Related Liver Fibrosis Assessment')!],
]);

export const LIVER_VARIANT_PAIRS: Record<string, string> = {
  'FibroScan Test': 'Controlled Attenuation Parameter (CAP) Assessment',
  'Controlled Attenuation Parameter (CAP) Assessment': 'FibroScan Test',
  'Liver Elastography': 'Vibration-Controlled Transient Elastography (VCTE)',
  'Vibration-Controlled Transient Elastography (VCTE)': 'Liver Elastography',
  'Fatty Liver Assessment': 'MASLD Assessment',
  'MASLD Assessment': 'Fatty Liver Assessment',
  'MASH Assessment': 'Liver Fibrosis Assessment in NASH',
  'Liver Fibrosis Assessment in NASH': 'MASH Assessment',
  'Liver Fibrosis Assessment in Type 2 Diabetes': 'Liver Fibrosis Assessment in Obesity',
  'Liver Fibrosis Assessment in Obesity': 'Liver Fibrosis Assessment in Type 2 Diabetes',
  'Spleen Stiffness Measurement': 'Clinically Significant Portal Hypertension (CSPH) Risk Assessment',
  'Clinically Significant Portal Hypertension (CSPH) Risk Assessment': 'Spleen Stiffness Measurement',
  'Portal Hypertension Assessment': 'Spleen Stiffness Assessment for Portal Hypertension',
  'Spleen Stiffness Assessment for Portal Hypertension': 'Portal Hypertension Assessment',
  'Liver Cirrhosis Assessment': 'Compensated Advanced Chronic Liver Disease (cACLD) Assessment',
  'Compensated Advanced Chronic Liver Disease (cACLD) Assessment': 'Liver Cirrhosis Assessment',
  'Liver Transplant Fibrosis Assessment': 'Post-Liver Transplant Fibrosis Monitoring',
  'Post-Liver Transplant Fibrosis Monitoring': 'Liver Transplant Fibrosis Assessment',
  'Hepatitis B-Related Liver Fibrosis Assessment': 'Hepatitis C-Related Liver Fibrosis Assessment',
  'Hepatitis C-Related Liver Fibrosis Assessment': 'Hepatitis B-Related Liver Fibrosis Assessment',
  'Primary Biliary Cholangitis Fibrosis Assessment': 'Primary Sclerosing Cholangitis Fibrosis Assessment',
  'Primary Sclerosing Cholangitis Fibrosis Assessment': 'Primary Biliary Cholangitis Fibrosis Assessment',
  'Pediatric Liver Elastography': 'Liver Fibrosis Assessment in Pediatric Liver Disease',
  'Liver Fibrosis Assessment in Pediatric Liver Disease': 'Pediatric Liver Elastography',
};

export const LIVER_SHORTHAND_ALIASES: Record<string, string> = {
  fibroscan: 'FibroScan Test',
  elastography: 'Liver Elastography',
  vcte: 'Vibration-Controlled Transient Elastography (VCTE)',
  cap: 'Controlled Attenuation Parameter (CAP) Assessment',
  'fatty liver': 'FibroScan for Fatty Liver',
  steatosis: 'Liver Steatosis Assessment',
  fat: 'Liver Fat Quantification',
  masld: 'FibroScan for MASLD',
  mash: 'FibroScan for MASH',
  nafld: 'Liver Fibrosis Assessment in NAFLD',
  nash: 'Liver Fibrosis Assessment in NASH',
  cirrhosis: 'FibroScan for Cirrhosis',
  cacld: 'Compensated Advanced Chronic Liver Disease (cACLD) Assessment',
  csph: 'Clinically Significant Portal Hypertension (CSPH) Risk Assessment',
  'portal hypertension': 'Portal Hypertension Assessment',
  spleen: 'Spleen Stiffness Measurement',
  ssm: 'Spleen Stiffness Measurement',
  varices: 'Variceal Risk Assessment',
  variceal: 'Variceal Risk Assessment',
  transplant: 'Liver Transplant Fibrosis Assessment',
  diabetes: 'Liver Fibrosis Assessment in Type 2 Diabetes',
  obesity: 'Liver Fibrosis Assessment in Obesity',
  'xl probe': 'Liver Fibrosis Assessment in Obesity',
  pediatric: 'Pediatric Liver Elastography',
  'hepatitis b': 'Hepatitis B-Related Liver Fibrosis Assessment',
  hbv: 'Hepatitis B-Related Liver Fibrosis Assessment',
  'hepatitis c': 'Hepatitis C-Related Liver Fibrosis Assessment',
  hcv: 'Hepatitis C-Related Liver Fibrosis Assessment',
  alcohol: 'Alcohol-Related Liver Disease Assessment',
  autoimmune: 'Autoimmune Hepatitis Fibrosis Assessment',
  pbc: 'Primary Biliary Cholangitis Fibrosis Assessment',
  psc: 'Primary Sclerosing Cholangitis Fibrosis Assessment',
  fibrosis: 'FibroScan for Liver Fibrosis',
};
