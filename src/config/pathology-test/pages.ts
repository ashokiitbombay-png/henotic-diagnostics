import type { PathologyPageContent } from './types';
import { PATHOLOGY_IMAGES } from './data';

/** Primary hero SERP / OG / Image-Sitemap asset for the Pathology & Lab Tests 4-level silo. */
export const PATHOLOGY_HERO_SERP_IMAGE = PATHOLOGY_IMAGES.heroBiochemistry;

/** 11 canonical non-cannibalizing pillar links for cross-navigation, guides & sitemaps. */
export const PATHOLOGY_CORE_PILLAR_LINKS: Array<{ slug: string; label: string; href: string }> = [
  { slug: 'blood-test', label: 'Blood Test', href: '/services/pathology-lab-tests/blood-test' },
  { slug: 'cbc-test', label: 'CBC Test', href: '/services/pathology-lab-tests/cbc-test' },
  { slug: 'lipid-profile', label: 'Lipid Profile', href: '/services/pathology-lab-tests/lipid-profile' },
  { slug: 'thyroid-test', label: 'Thyroid Test', href: '/services/pathology-lab-tests/thyroid-test' },
  { slug: 'liver-function-test', label: 'Liver Function Test', href: '/services/pathology-lab-tests/liver-function-test' },
  { slug: 'kidney-function-test', label: 'Kidney Function Test', href: '/services/pathology-lab-tests/kidney-function-test' },
  { slug: 'hba1c-test', label: 'HbA1c Test', href: '/services/pathology-lab-tests/hba1c-test' },
  { slug: 'vitamin-d-b12-iron-profile', label: 'Vitamin D, B12 & Iron', href: '/services/pathology-lab-tests/vitamin-d-b12-iron-profile' },
  { slug: 'urine-stool-microscopy-test', label: 'Urine & Stool Microscopy', href: '/services/pathology-lab-tests/urine-stool-microscopy-test' },
  { slug: 'hormone-tumor-marker-test', label: 'Hormone & Tumor Markers', href: '/services/pathology-lab-tests/hormone-tumor-marker-test' },
  { slug: 'fever-infection-blood-test', label: 'Fever & Infection Tests', href: '/services/pathology-lab-tests/fever-infection-blood-test' },
];

/**
 * 11 canonical non-cannibalizing Pathology & Lab Tests clinical pillars consolidating
 * all 24 requested flat Pathology slugs. Every pillar has unique metaTitle (<=65),
 * metaDescription (110–175), H1 containing keyword, quickAnswer (30–80 words containing
 * keyword), >=3 clinical sections, >=6 FAQs, and bespoke `/images/pathology/*.jpg` imagery.
 */
export const STATIC_PATHOLOGY_PAGES: PathologyPageContent[] = [
  // ── 1. PRIMARY PILLAR (L4 Macro-Hubs + 349 Localities) ───────────────────
  {
    slug: 'blood-test',
    keyword: 'Blood Test',
    secondaryKeywords: [
      'lab test',
      'pathology test',
      'home blood collection',
      'blood test near me',
      'nabl blood test lab',
      'blood test navi mumbai',
    ],
    metaTitle: 'Blood Test & Home Collection Lab | NABL Same-Day | Henotic',
    metaDescription:
      'Book NABL Blood Test, Lab Test & Pathology Test from ₹180 with 24/7 free Home Blood Collection across Mumbai, Navi Mumbai, Thane, Pune & Raigad. Same-day MD reports.',
    h1: 'Blood Test, Lab Test & 24/7 Home Blood Collection',
    heroSubtitle:
      'Consolidating Blood Test, Lab Test, Pathology Test & 24/7 doorstep Home Blood Collection inside one ISO 15189 automated laboratory network across 126 verified centers.',
    eyebrow: 'Flagship Lab Pillar · Consolidates 4 Core Lab Keywords · 24/7 Care',
    intro:
      'From a single routine CBC or thyroid check to a 85+ parameter senior preventive profile, Henotic Diagnostics pairs gentle closed-vacutainer phlebotomy with barcode LIMS chain of custody, 2–8°C cold-chain transport, and dual-verified MD Pathologist reports delivered same day.',
    quickAnswer:
      'Book a NABL/ISO 15189 Blood Test at Henotic Diagnostics starting from ₹180 with free 24/7 Home Blood Collection across Mumbai, Navi Mumbai, Thane, Pune, and Raigad. Single-use sterile vacutainers, barcode LIMS tracking, robotic analyzers, and MD Pathologist-signed digital reports arrive on WhatsApp in 4–8 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.homePhlebotomy,
      alt: 'Certified phlebotomist preparing sterile vacutainer kit for Blood Test home collection',
      caption: '24/7 sterile Home Blood Collection with barcode LIMS tracking across MMR & Pune.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹180',
    defaultCategoryId: 'core-collection',
    featuredPackageCodes: ['LAB-PKG-01', 'LAB-PKG-02', 'LAB-PKG-04', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['blood-test', 'lab-test', 'pathology-test', 'home-blood-collection'],
    collectionMode: 'both',
    whoShouldBook: [
      'Adults scheduling annual preventive blood panels or executive wellness baselines',
      'Patients carrying doctor prescriptions for routine or specialized pathology tests',
      'Seniors, children, and busy professionals needing gentle 24/7 doorstep home collection',
      'Families tracking chronic diabetes, thyroid, cholesterol, kidney, or liver markers',
    ],
    sections: [
      {
        heading: 'One Blood Draw, Complete Multi-Organ Lab Testing',
        body: 'Our Blood Test, Lab Test, and Pathology Test division eliminates repeat needle sticks by collecting color-coded vacutainers (Lavender EDTA, Gold SST Gel, Grey Fluoride) during a single gentle draw — processing CBC, Lipid, Thyroid, LFT, KFT, HbA1c, Vitamins, and Infection panels in parallel.',
      },
      {
        heading: 'Zero Mix-Ups: Barcode LIMS & 2–8°C Cold-Chain Home Pickup',
        body: 'Every sealed vacutainer is labeled with a unique 2D LIMS barcode right in front of you at home or at our walk-in desk. Insulated temperature-logged carriers deliver specimens swiftly to automated biochemistry, hematology, and CLIA immunoassay lines monitored daily by internal Westgard IQC and external EQAS programs.',
      },
      {
        heading: 'MD Pathologist Oversight & Smart QR-Verified PDFs',
        body: 'Led by Dr. Amulya Patil (MBBS, MD, DNB Pathology), every abnormal smear, critical glucose/potassium level, or low platelet flag undergoes direct manual verification and immediate physician escalation before smart color-coded PDFs arrive via WhatsApp and email.',
      },
    ],
    preparation: [
      'Fast 10–12 hours (plain water allowed) for Lipid Profile, Fasting Sugar, and Iron Profile.',
      'No fasting required for CBC, HbA1c, Thyroid, Vitamin D/B12, CRP, or Urine Routine.',
      'Stay well hydrated with 1–2 glasses of plain water before your morning blood draw.',
      'Keep your doctor prescription or prior lab PDFs ready for longitudinal trend comparison.',
    ],
    faqs: [
      {
        question: 'Is Home Blood Collection free for Blood Tests and preventive packages?',
        answer:
          'Yes — 24/7 doorstep Home Blood Collection is free on all featured preventive panels and eligible blood test orders across Kharghar, Navi Mumbai, Mumbai, Thane, Pune, and Raigad.',
      },
      {
        question: 'How fast are Blood Test and Pathology Test reports delivered?',
        answer:
          'Routine tests (CBC, Sugar, Lipid, Thyroid, LFT, KFT, Urine) are released within 4–8 hours the same day. Acute fever panels return in 2–4 hours STAT; cultures take 48–72 hours.',
      },
      {
        question: 'What is the difference between a Blood Test, Lab Test, and Pathology Test?',
        answer:
          'All three fall under clinical laboratory medicine: Blood Tests analyze venous blood, while Lab Tests and Pathology Tests encompass blood, urine, stool, cytology, histopathology, and molecular PCR/NGS studies.',
      },
      {
        question: 'How do you prevent sample mix-ups during Home Blood Collection?',
        answer:
          'Single-use sterile vacutainers are barcoded in front of the patient at collection time and scanned automatically at every analyzer station right through MD Pathologist sign-off.',
      },
      {
        question: 'Do you use gentle needles for children and senior citizens?',
        answer:
          'Yes — experienced phlebotomists carry fine-gauge butterfly needles for painless draws in pediatric patients, seniors, and anyone with delicate veins.',
      },
      {
        question: 'Are Henotic Diagnostics lab reports accepted by hospitals and insurers?',
        answer:
          'Yes — reports adhere to NABL/ISO 15189:2022 standards with MMC-registered MD Pathologist signatures, QR verification, and itemized GST invoices eligible under Section 80D.',
      },
    ],
    relatedSlugs: ['cbc-test', 'lipid-profile', 'thyroid-test', 'hba1c-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 2. CBC TEST ──────────────────────────────────────────────────────────
  {
    slug: 'cbc-test',
    keyword: 'CBC Test',
    secondaryKeywords: [
      'complete blood count',
      'hemogram test',
      'platelet count test',
      'hemoglobin test',
      'cbc with esr',
      'cbc test price',
    ],
    metaTitle: 'CBC Test (Complete Blood Count) ₹250 | 5-Part | Henotic',
    metaDescription:
      'Book 5-Part Automated CBC Test with dual-verified platelets & peripheral smear check from ₹250. Zero fasting, 24/7 home pickup & same-day MD reports in 3–6 hours.',
    h1: 'CBC Test — 5-Part Automated Complete Blood Count & Platelets',
    heroSubtitle:
      'Laser-optical 5-part differential hematology measuring 24+ red cell, white cell, and platelet parameters with manual microscopy verification for borderline counts.',
    eyebrow: 'Hematology Pillar · Zero Fasting · 3–6 Hour Report',
    intro:
      'A CBC Test is the cornerstone diagnostic snapshot for anemia, bacterial or viral infection, allergy eosinophilia, and acute dengue/malaria platelet monitoring — combining automated impedance precision with MD Pathologist peripheral smear cross-checks.',
    quickAnswer:
      'A CBC Test (Complete Blood Count) at Henotic Diagnostics costs ₹250 and measures Hemoglobin, RBC indices (MCV, MCH, MCHC), WBC 5-part differential, and Platelet Count from a 2 mL EDTA lavender-top blood draw. Zero fasting is required, 24/7 home pickup is available, and MD-verified reports deliver in 3–6 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.hematologyMicroscopy,
      alt: 'MD Pathologist reviewing blood smear slides next to automated 5-part CBC Test analyzer',
      caption: 'Automated 5-part CBC analyzer paired with manual peripheral smear review.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹250',
    defaultCategoryId: 'organ-profiles',
    featuredPackageCodes: ['LAB-PKG-03', 'LAB-PKG-01', 'LAB-PKG-02', 'LAB-PKG-04'],
    highlightedServiceSlugs: ['cbc-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients experiencing fatigue, dizziness, pale skin, or suspected anemia',
      'Fever patients requiring serial platelet and WBC monitoring (dengue/viral triage)',
      'Pre-operative surgical clearances and antenatal pregnancy baseline visits',
      'Routine annual health screening and chemotherapy safety checks',
    ],
    sections: [
      {
        heading: '24+ Parameters Beyond Just Hemoglobin',
        body: 'Our 5-part automated hematology analyzer quantifies Hemoglobin, PCV/Hematocrit, MCV, MCH, MCHC, RDW-CV, total WBC, Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils, Absolute Eosinophil Count (AEC), Platelets, MPV, and PDW — guiding exact anemia typing (microcytic iron vs macrocytic B12).',
      },
      {
        heading: 'Dual-Verified Platelets for Dengue & Fever Safety',
        body: 'During acute monsoon fevers, EDTA-induced platelet clumping can cause falsely low automated readings. Whenever platelets dip below 100,000/µL or scatter flags trigger, our technologists and MD Pathologist perform manual Leishman-stained peripheral smear confirmation before releasing the report.',
      },
      {
        heading: 'Zero Fasting, Minimal Volume & STAT Priority',
        body: 'A single 2 mL Lavender-top K2-EDTA tube completes the entire hemogram without fasting at any hour. Critical hemoglobin (<7 g/dL), severe leukocytosis, or plummeting platelets trigger immediate direct phone alerts to the patient or referring doctor.',
      },
    ],
    preparation: [
      'No fasting required — eat normally and drink plain water before your CBC Test.',
      'Inform the lab if you take steroids, antibiotics, chemotherapy, or blood thinners.',
      'For dengue platelet tracking, try testing at a consistent time daily for accurate trends.',
    ],
    faqs: [
      {
        question: 'How much does a CBC Test cost at Henotic Diagnostics?',
        answer: 'A 5-part automated CBC Test costs ₹250 (vs ₹500 market average, saving 50%) with free home collection on eligible packages and same-day MD reports.',
      },
      {
        question: 'Do I need to fast before a CBC Test?',
        answer: 'No — a CBC Test never requires fasting. You can eat normally and schedule it anytime 24×7 at home or at our walk-in laboratory.',
      },
      {
        question: 'How long does it take to get CBC Test results?',
        answer: 'Routine CBC reports are delivered within 3–6 hours via WhatsApp and email; urgent dengue/fever platelet checks are prioritized for 2–4 hour STAT release.',
      },
      {
        question: 'Why do labs perform a peripheral smear if platelets look low?',
        answer: 'Occasionally platelets clump inside EDTA tubes, producing a falsely low machine count (pseudothrombocytopenia). A manual microscope smear confirms the true clinical platelet count.',
      },
      {
        question: 'Can a CBC Test tell the difference between viral and bacterial infection?',
        answer: 'It offers strong clues — elevated neutrophils often suggest bacterial infection, while atypical lymphocytes or dropping platelets/WBCs point toward viral illnesses like dengue.',
      },
      {
        question: 'What is included in CBC + ESR?',
        answer: 'Adding Erythrocyte Sedimentation Rate (ESR) measures chronic inflammation alongside your 24-parameter complete blood count, useful in persistent fever, joint pain, and autoimmune workups.',
      },
    ],
    relatedSlugs: ['fever-infection-blood-test', 'vitamin-d-b12-iron-profile', 'blood-test', 'liver-function-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 3. LIPID PROFILE ─────────────────────────────────────────────────────
  {
    slug: 'lipid-profile',
    keyword: 'Lipid Profile',
    secondaryKeywords: [
      'cholesterol test',
      'triglycerides test',
      'hdl ldl test',
      'heart risk blood test',
      'lipid profile fasting',
      'lipid profile price',
    ],
    metaTitle: 'Lipid Profile (Cholesterol Test) ₹350 | Fasting | Henotic',
    metaDescription:
      'Book complete Lipid Profile blood test (Total Cholesterol, LDL, HDL, VLDL, Triglycerides & Cardiac Ratios) at ₹350. 10–12h fast, morning home pickup & same-day PDF.',
    h1: 'Lipid Profile — Complete Cholesterol, Triglycerides & Cardiac Risk',
    heroSubtitle:
      'Photometric clinical chemistry measuring Total Cholesterol, LDL, HDL, VLDL, Triglycerides, non-HDL Cholesterol, and atherogenic ratios for cardiovascular risk stratification.',
    eyebrow: 'Cardiac Risk Pillar · 10–12h Fasting · ₹350',
    intro:
      'Elevated LDL cholesterol and triglycerides cause silent arterial plaque buildup years before chest pain occurs. A fasting Lipid Profile gives your physician exact targets to guide diet, exercise, or statin therapy safely.',
    quickAnswer:
      'A Lipid Profile at Henotic Diagnostics costs ₹350 and measures Total Cholesterol, Direct LDL, HDL, VLDL, Triglycerides, non-HDL Cholesterol, and TC/HDL Cardiac Risk Ratios. An overnight 10–12 hour fast (plain water allowed) is recommended with morning home blood collection and same-day MD-verified digital reports in 4–8 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.heroBiochemistry,
      alt: 'Automated clinical biochemistry analyzer bench processing Lipid Profile serum tubes',
      caption: 'Robotic clinical chemistry line running fasting Lipid Profile & cardiac ratios.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹350',
    defaultCategoryId: 'organ-profiles',
    featuredPackageCodes: ['LAB-PKG-01', 'LAB-PKG-04', 'LAB-PKG-02', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['lipid-profile'],
    collectionMode: 'both',
    whoShouldBook: [
      'All adults aged 20+ establishing a baseline cardiovascular cholesterol check',
      'Patients with diabetes, high blood pressure, smoking history, or belly fat',
      'Families with early heart attack, stroke, or hereditary high cholesterol',
      'Patients tracking LDL response 6–12 weeks after starting statins or lifestyle changes',
    ],
    sections: [
      {
        heading: 'More Than Total Cholesterol: Non-HDL & TC/HDL Ratios',
        body: 'Two patients with identical Total Cholesterol (200 mg/dL) can carry vastly different heart risk depending on protective HDL versus atherogenic LDL/VLDL. Our structured Lipid Profile highlights Non-HDL Cholesterol, LDL/HDL ratio, and TC/HDL ratio alongside standard Indian cardiac risk thresholds.',
      },
      {
        heading: 'Why 10–12 Hour Fasting Protects Triglyceride Accuracy',
        body: 'Recent fatty meals, sweets, or alcohol elevate triglycerides dramatically for hours, distorting calculated VLDL and LDL values. Schedule an early 6:30–9:30 AM slot after 10–12 hours of fasting — drinking 1–2 glasses of plain water keeps veins plump and comfortable.',
      },
      {
        heading: 'Direct Pairing With hs-CRP, HbA1c & Cardiac Screening',
        body: 'For comprehensive vascular prevention, doctors frequently pair Lipid Profile with HbA1c, hs-CRP, ApoB, or our contrast-free Carotid IMT Color Doppler and ECG/2D Echo pathways at Henotic Diagnostics.',
      },
    ],
    preparation: [
      'Fast strictly for 10–12 hours overnight (avoid tea, coffee, milk, juice, and snacks).',
      'Drink 1–2 glasses of plain water before your morning blood draw.',
      'Avoid alcohol for 24 hours and heavy fried dinners the evening before.',
      'Continue regular BP/heart medications unless advised otherwise by your physician.',
    ],
    faqs: [
      {
        question: 'How much does a Lipid Profile cost at Henotic Diagnostics?',
        answer: 'Our complete Lipid Profile costs ₹350 (vs ₹650 market rate, saving 46%) with morning doorstep home collection across Mumbai, Navi Mumbai, Thane, Pune, and Raigad.',
      },
      {
        question: 'How many hours should I fast before a Lipid Profile?',
        answer: 'Fast 10–12 hours overnight (plain water allowed, no tea/coffee/milk) for the most accurate Triglycerides and LDL calculation.',
      },
      {
        question: 'Why should I avoid alcohol before a Lipid Profile?',
        answer: 'Alcohol sharply raises blood triglycerides for up to 24 hours, which can trigger falsely alarming cholesterol ratios.',
      },
      {
        question: 'When should my Lipid Profile be repeated after starting statins?',
        answer: 'Physicians typically repeat a fasting Lipid Profile 6–12 weeks after starting or adjusting cholesterol medication, then every 6–12 months once stable.',
      },
      {
        question: 'Can Lipid Profile be combined with HbA1c and Thyroid in one draw?',
        answer: 'Yes — combining fasting Lipid, FBS, HbA1c, Thyroid, LFT, and KFT in our ₹1,499 Essential Full-Body Panel saves over 50% in a single morning visit.',
      },
      {
        question: 'What is a healthy HDL vs LDL cholesterol range?',
        answer: 'Generally, optimal LDL is <100 mg/dL (lower in diabetics/heart patients), Triglycerides <150 mg/dL, and protective HDL ≥40 mg/dL (men) or ≥50 mg/dL (women). Always interpret with your doctor.',
      },
    ],
    relatedSlugs: ['hba1c-test', 'liver-function-test', 'kidney-function-test', 'blood-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 4. THYROID TEST ──────────────────────────────────────────────────────
  {
    slug: 'thyroid-test',
    keyword: 'Thyroid Test',
    secondaryKeywords: [
      'thyroid profile',
      'tsh test',
      't3 t4 tsh test',
      'free t3 free t4',
      'hypothyroid blood test',
      'thyroid test price',
    ],
    metaTitle: 'Thyroid Test & Profile (T3, T4, TSH) ₹400 | CLIA | Henotic',
    metaDescription:
      'Book ultra-sensitive CLIA Thyroid Test & Thyroid Profile (Total/Free T3, T4, TSH) from ₹400. Biotin-aware protocol, morning home pickup & same-day MD reports.',
    h1: 'Thyroid Test & Thyroid Profile — Ultra-Sensitive T3, T4 & TSH',
    heroSubtitle:
      'Consolidating Thyroid Test and Thyroid Profile on 3rd-generation chemiluminescence immunoassay (CLIA) analyzers with biotin-interference safety checks and same-day reporting.',
    eyebrow: 'Endocrine Pillar · Consolidates Thyroid Profile · ₹400',
    intro:
      'Subtle thyroid imbalances drive persistent fatigue, weight swings, hair thinning, irregular periods, infertility, and mood shifts. Our CLIA Thyroid Test detects both overt and subclinical hypo/hyperthyroidism accurately in one small serum tube.',
    quickAnswer:
      'A Thyroid Test (Thyroid Profile covering T3, T4, and TSH) at Henotic Diagnostics costs ₹400 on 3rd-generation CLIA analyzers. Fasting is not strictly required, pause high-dose Biotin supplements 48 hours prior, take morning thyroxine after the draw for consistent tracking, and receive same-day MD-verified reports via WhatsApp in 4–8 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.immunoassayAnalyzer,
      alt: 'Chemiluminescence immunoassay analyzer running Thyroid Test T3, T4 and TSH assays',
      caption: 'High-throughput 3rd-generation CLIA endocrine analyzer for T3, T4 & TSH.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹400',
    defaultCategoryId: 'endocrine-metabolic',
    featuredPackageCodes: ['LAB-PKG-02', 'LAB-PKG-01', 'LAB-PKG-04', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['thyroid-test', 'thyroid-profile'],
    collectionMode: 'both',
    whoShouldBook: [
      'Adults experiencing unexplained weight gain/loss, fatigue, dry skin, or hair fall',
      'Women with irregular cycles, PCOS, fertility planning, or pregnancy screening',
      'Patients already on levothyroxine monitoring TSH every 6–12 weeks',
      'Individuals with neck swelling or thyroid nodules (pair with TI-RADS USG)',
    ],
    sections: [
      {
        heading: 'Total vs Free Thyroid Profile (FT3, FT4, TSH)',
        body: 'Standard Thyroid Profile (T3, T4, TSH) works reliably for routine screening. However, during pregnancy, oral contraceptive use, or severe illness, binding proteins shift — making Free T3 & Free T4 (FT3/FT4) the preferred accurate measure of active hormone levels.',
      },
      {
        heading: 'Biotin-Interference & Thyroxine Timing Safeguards',
        body: 'Biotin (>5 mg/day) in hair, skin, and nail gummies interferes with many immunoassay platforms, mimicking hyperthyroidism falsely. Pause Biotin for 48 hours before your Thyroid Test, and take your morning thyroxine tablet immediately AFTER the blood draw for reliable trends.',
      },
      {
        heading: 'Seamless Autoimmune & Imaging Reflex Care',
        body: 'When TSH reads persistently abnormal or palpable neck fullness appears, our integrated network offers Anti-TPO / Anti-TG antibody tests alongside high-resolution ACR TI-RADS Thyroid Ultrasound and guided FNAC under one roof.',
      },
    ],
    preparation: [
      'No strict fasting needed — morning draws (7:00–10:00 AM) give optimal TSH consistency.',
      'Pause high-dose Biotin (hair/skin/nail) supplements for 48 hours before testing.',
      'Take your morning levothyroxine tablet AFTER the blood sample is collected.',
    ],
    faqs: [
      {
        question: 'How much does a Thyroid Test / Thyroid Profile cost?',
        answer: 'A complete Thyroid Profile (T3, T4, TSH) costs ₹400 (vs ₹750 market average, saving 47%) with 24/7 home collection and same-day MD reports.',
      },
      {
        question: 'Is fasting required for a Thyroid Test?',
        answer: 'No — fasting is not mandatory for TSH, T3, or T4. However, a consistent morning window (before taking your thyroid tablet) improves year-to-year comparability.',
      },
      {
        question: 'Can Biotin gummies cause a wrong Thyroid Test result?',
        answer: 'Yes — high-dose Biotin interferes with streptavidin-biotin CLIA assays and can falsely lower TSH or raise T4. Stop Biotin 48 hours prior to sampling.',
      },
      {
        question: 'What is the difference between Thyroid Test and Thyroid Profile?',
        answer: 'They are consolidated here into one canonical pillar — TSH alone checks screening, while a Thyroid Profile measures T3, T4, and TSH together (or Free T3/Free T4 in pregnancy).',
      },
      {
        question: 'How often should thyroid medication users recheck TSH?',
        answer: 'Typically 6–8 weeks after a dose change, and every 6–12 months once TSH stabilizes within your physician’s target range (trimester-specific targets apply during pregnancy).',
      },
      {
        question: 'Can I add Vitamin D, B12, and Iron with my Thyroid Test?',
        answer: 'Yes — our ₹1,899 Thyroid, Vitamin & Fatigue Vitality Panel bundles 42 parameters including TSH/T3/T4, Vitamin D, B12, Iron + Ferritin, CBC, and HbA1c.',
      },
    ],
    relatedSlugs: ['vitamin-d-b12-iron-profile', 'hormone-tumor-marker-test', 'hba1c-test', 'blood-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 5. LIVER FUNCTION TEST ───────────────────────────────────────────────
  {
    slug: 'liver-function-test',
    keyword: 'Liver Function Test',
    secondaryKeywords: [
      'lft blood test',
      'sgot sgpt test',
      'bilirubin test',
      'fatty liver blood test',
      'liver panel test',
      'lft test price',
    ],
    metaTitle: 'Liver Function Test (LFT) ₹350 | SGOT/SGPT | Henotic',
    metaDescription:
      'Book complete Liver Function Test (LFT) measuring SGOT, SGPT, Bilirubin, ALP, GGT, Albumin & Protein at ₹350. Zero strict fasting, home pickup & same-day PDF.',
    h1: 'Liver Function Test (LFT) — SGOT, SGPT, Bilirubin & GGT Panel',
    heroSubtitle:
      'Automated photometric liver chemistry evaluating hepatocellular injury, bile duct obstruction, jaundice, fatty liver, alcohol impact, and medication safety.',
    eyebrow: 'Organ Panel Pillar · 11+ Parameters · ₹350',
    intro:
      'Non-alcoholic fatty liver disease (NAFLD), viral hepatitis, and silent medication strain often elevate SGOT/SGPT long before yellowing eyes or abdominal discomfort appear. Our LFT delivers rapid quantitative clarity for physicians and families.',
    quickAnswer:
      'A Liver Function Test (LFT) at Henotic Diagnostics costs ₹350 and measures Bilirubin (Total, Direct, Indirect), SGOT (AST), SGPT (ALT), Alkaline Phosphatase (ALP), GGT, Total Protein, Albumin, Globulin, and A/G Ratio from a single SST serum tube. Reports deliver same day within 4–8 hours with 24/7 home pickup.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.heroBiochemistry,
      alt: 'Robotic clinical chemistry line analyzing Liver Function Test SGOT SGPT and bilirubin',
      caption: 'Automated photometric chemistry bench for LFT enzymes, bilirubin & proteins.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹350',
    defaultCategoryId: 'organ-profiles',
    featuredPackageCodes: ['LAB-PKG-01', 'LAB-PKG-04', 'LAB-PKG-03', 'LAB-PKG-02'],
    highlightedServiceSlugs: ['liver-function-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients with fatty liver detected on Whole Abdomen Ultrasound or FibroScan',
      'Individuals experiencing jaundice, dark urine, upper-right abdominal ache, or nausea',
      'Patients on long-term statins, TB drugs, methotrexate, or pain medications',
      'Annual preventive screening for adults managing obesity, diabetes, or alcohol intake',
    ],
    sections: [
      {
        heading: 'Differentiating Liver Cell vs Bile Duct Patterns',
        body: 'Elevated SGOT/SGPT indicates liver cell stress (fatty liver, viral hepatitis, toxins, alcohol). Disproportionately raised ALP, GGT, and Direct Bilirubin signal bile flow blockage (gallstones, cholestasis) — helping your physician select targeted ultrasound or MRCP imaging immediately.',
      },
      {
        heading: 'Pre-Analytical Safeguards: Avoid Alcohol & Heavy Workouts',
        body: 'Heavy gym sessions release AST (SGOT) from skeletal muscle, mimicking liver injury. Avoid strenuous workouts and alcohol for 24–48 hours before your Liver Function Test so enzyme elevations reflect genuine hepatic status.',
      },
      {
        heading: 'Seamless Correlation With Ultrasound & FibroScan',
        body: 'Blood LFT tells how stressed liver cells are right now — pairing LFT with Whole Abdomen Ultrasound or transient elastography FibroScan reveals actual fatty infiltration grade and fibrosis stiffness non-invasively.',
      },
    ],
    preparation: [
      'Fasting is not mandatory unless bundled with Lipid/Glucose (avoid heavy greasy meals).',
      'Avoid alcohol for 24–48 hours and intense weightlifting 24 hours prior.',
      'Share recent antibiotics, painkillers, herbal supplements, or AYUSH formulations.',
    ],
    faqs: [
      {
        question: 'How much does a Liver Function Test (LFT) cost?',
        answer: 'Our complete 11+ parameter LFT costs ₹350 (vs ₹650 market average, saving 46%) with doorstep home collection and same-day MD Pathologist reports.',
      },
      {
        question: 'Do I need to fast before an LFT blood test?',
        answer: 'Standalone LFT does not strictly require fasting, though a light non-greasy meal or 8–10h fast is preferred when checking triglycerides or fatty liver baselines together.',
      },
      {
        question: 'Can heavy gym workouts raise SGOT/SGPT falsely?',
        answer: 'Yes — intense muscle strain raises AST (SGOT) and occasionally ALT. Rest 24–48 hours before testing for clean baseline readings.',
      },
      {
        question: 'What is the difference between Total, Direct, and Indirect Bilirubin?',
        answer: 'Direct bilirubin rises with liver inflammation or bile duct obstruction (gallstones), while Indirect bilirubin predominates in hemolysis or harmless Gilbert syndrome.',
      },
      {
        question: 'Can LFT detect Grade 1 or Grade 2 fatty liver alone?',
        answer: 'Not always — many patients with fatty liver still have normal SGOT/SGPT. Combine LFT with Whole Abdomen Ultrasound or FibroScan for complete evaluation.',
      },
      {
        question: 'How quickly will I get my Liver Function Test report?',
        answer: 'Routine LFT PDFs are released within 4–8 hours the same day on WhatsApp and email; urgent jaundice panels are fast-tracked.',
      },
    ],
    relatedSlugs: ['kidney-function-test', 'lipid-profile', 'blood-test', 'urine-stool-microscopy-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 6. KIDNEY FUNCTION TEST ──────────────────────────────────────────────
  {
    slug: 'kidney-function-test',
    keyword: 'Kidney Function Test',
    secondaryKeywords: [
      'kft blood test',
      'rft test',
      'serum creatinine test',
      'egfr test',
      'urea uric acid test',
      'kft test price',
    ],
    metaTitle: 'Kidney Function Test (KFT/RFT) ₹400 | Creatinine | Henotic',
    metaDescription:
      'Book complete Kidney Function Test (KFT/RFT: Creatinine, eGFR, Urea, BUN, Uric Acid, Sodium, Potassium, Calcium) at ₹400. Fast contrast clearance & home pickup.',
    h1: 'Kidney Function Test (KFT/RFT) — Creatinine, eGFR & Electrolytes',
    heroSubtitle:
      'Automated enzymatic creatinine, CKD-EPI eGFR staging, blood urea, uric acid, and ISE electrolyte profiling for chronic renal safety and CT/MRI contrast clearance.',
    eyebrow: 'Renal Safety Pillar · Pre-Contrast Ready · ₹400',
    intro:
      'Kidneys silently lose over half their filtration capacity before symptoms appear. Our Kidney Function Test monitors eGFR, creatinine, electrolytes, and uric acid accurately for diabetes, hypertension, gout, and pre-scan contrast safety.',
    quickAnswer:
      'A Kidney Function Test (KFT/RFT) at Henotic Diagnostics costs ₹400 and measures Serum Creatinine, calculated eGFR, Blood Urea, BUN, Uric Acid, Sodium, Potassium, Chloride, and Calcium via automated chemistry & ISE analyzers. Zero fasting is required, 24/7 home pickup is available, and contrast-clearance reports deliver within 4–8 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.coldChainLogistics,
      alt: 'Color-coded SST gold-top blood tubes prepared for Kidney Function Test creatinine and electrolytes',
      caption: 'Temperature-controlled serum transport preserving potassium & creatinine stability.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹400',
    defaultCategoryId: 'organ-profiles',
    featuredPackageCodes: ['LAB-PKG-01', 'LAB-PKG-04', 'LAB-PKG-02', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['kidney-function-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients preparing for Contrast CT, MRI, Angiography, or IVP radiology studies',
      'Adults managing diabetes, high blood pressure, heart disease, or kidney stones',
      'Individuals with ankle swelling, foamy urine, frequent nighttime urination, or gout',
      'Seniors and patients using long-term NSAID painkillers or ACE/ARB medications',
    ],
    sections: [
      {
        heading: 'Automatic CKD-EPI eGFR & Ion-Selective Electrolytes',
        body: 'Raw creatinine varies sharply with age, sex, and muscle mass. Our reports compute standardized eGFR alongside Sodium, Potassium, and Chloride on Ion-Selective Electrode (ISE) analyzers — flagging early Stage 2–3 CKD or critical hyperkalemia instantly.',
      },
      {
        heading: 'Rapid Pre-Contrast Creatinine Clearance for CT & MRI',
        body: 'Before iodinated contrast CT or gadolinium MRI, radiologists require a recent Serum Creatinine/eGFR to protect kidney health. Henotic Diagnostics fast-tracks KFT draws with same-day digital sign-off so your scan schedule stays on track.',
      },
      {
        heading: 'Complete Renal Care: Pair With Urine Routine & KUB USG',
        body: 'Because protein leakage (urine microalbumin/albumin) often appears earlier than rising creatinine, doctors frequently pair KFT with Urine Routine/ACR and radiation-free KUB Ultrasound for thorough renal protection.',
      },
    ],
    preparation: [
      'No fasting required — stay well hydrated with plain water before your blood draw.',
      'Avoid excessive red meat or heavy protein supplements the evening before testing.',
      'Continue essential medications; inform the lab if on diuretics or recent contrast dye.',
    ],
    faqs: [
      {
        question: 'How much does a Kidney Function Test (KFT/RFT) cost?',
        answer: 'Our complete KFT/RFT panel costs ₹400 (vs ₹700 market rate, saving 43%) including Creatinine, eGFR, Urea, Uric Acid, and Electrolytes.',
      },
      {
        question: 'Why do I need a Serum Creatinine test before a Contrast CT or MRI?',
        answer: 'Contrast dye is cleared through the kidneys. Checking Creatinine and eGFR confirms safe filtration before administering contrast.',
      },
      {
        question: 'Do I need to fast before a KFT blood test?',
        answer: 'No — fasting is not required for a standalone Kidney Function Test. Drinking plain water before arrival helps ensure an easy, painless draw.',
      },
      {
        question: 'What is eGFR and why is it better than Creatinine alone?',
        answer: 'eGFR estimates actual kidney filtration rate adjusted for your age and sex, catching early kidney decline even when creatinine still looks near the upper limit.',
      },
      {
        question: 'Can dehydration raise Urea and Creatinine temporarily?',
        answer: 'Yes — mild dehydration concentrates blood urea and slightly elevates creatinine. Stay hydrated with water before repeat confirmation testing.',
      },
      {
        question: 'Are urgent potassium or high creatinine results alerted immediately?',
        answer: 'Yes — critical potassium spikes (>6.0 mEq/L) or acute creatinine surges trigger immediate MD Pathologist escalation calls.',
      },
    ],
    relatedSlugs: ['urine-stool-microscopy-test', 'liver-function-test', 'hba1c-test', 'blood-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 7. HbA1c TEST ────────────────────────────────────────────────────────
  {
    slug: 'hba1c-test',
    keyword: 'HbA1c Test',
    secondaryKeywords: [
      'diabetes test',
      'fasting blood sugar',
      'ppbs sugar test',
      '3 month sugar test',
      'glycated hemoglobin',
      'hba1c test price',
    ],
    metaTitle: 'HbA1c Test & Diabetes Sugar Panel ₹350 | HPLC | Henotic',
    metaDescription:
      'Book NGSP-certified HPLC HbA1c Test & Diabetes Test (FBS, PPBS, eAG) from ₹350. Zero fasting for HbA1c, morning home pickup & same-day MD reports in 4–8 hours.',
    h1: 'HbA1c Test & Diabetes Test — NGSP-Certified HPLC 3-Month Sugar',
    heroSubtitle:
      'Consolidating HbA1c Test and Diabetes Test on gold-standard Ion-Exchange HPLC analyzers measuring average 90-day glucose without fasting bias.',
    eyebrow: 'Glycemic Pillar · Consolidates Diabetes Test · ₹350',
    intro:
      'Single finger-prick glucose numbers swing hourly with meals, stress, and sleep. Our NGSP-certified HPLC HbA1c Test reveals your true 3-month average blood sugar cleanly — catching silent prediabetes early and guiding diabetes control safely.',
    quickAnswer:
      'An HbA1c Test at Henotic Diagnostics costs ₹350 on gold-standard NGSP-certified HPLC analyzers (zero fasting required), while bundled Diabetes Tests add Fasting Blood Sugar (FBS), Post-Prandial (PPBS), and Estimated Average Glucose (eAG). Morning home blood collection is available 24×7 with same-day digital PDFs in 4–8 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.heroBiochemistry,
      alt: 'NGSP-certified automated HPLC analyzer running HbA1c Test and Diabetes blood sugar assays',
      caption: 'Gold-standard HPLC HbA1c testing resistant to hemoglobin-variant interference.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹350',
    defaultCategoryId: 'endocrine-metabolic',
    featuredPackageCodes: ['LAB-PKG-01', 'LAB-PKG-02', 'LAB-PKG-04', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['hba1c-test', 'diabetes-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Adults aged 30+ screening annually for silent prediabetes or insulin resistance',
      'Patients with diagnosed diabetes monitoring HbA1c every 3 months',
      'Individuals with family history of diabetes, PCOS, belly weight, or high BP',
      'Patients experiencing excessive thirst, frequent urination, slow healing, or tingling feet',
    ],
    sections: [
      {
        heading: 'Why Gold-Standard HPLC Beats Point-of-Care Strips',
        body: 'In India, common hemoglobin variants (HbE, HbS, beta-thalassemia trait) can skew rapid cartridge HbA1c readers. Our NGSP-certified Ion-Exchange HPLC platform visually resolves chromatogram peaks — alerting your doctor transparently whenever a variant affects interpretation.',
      },
      {
        heading: 'HbA1c + FBS + PPBS: When to Add Fasting & Post-Meal Sugar',
        body: 'Standalone HbA1c needs zero fasting anytime. For comprehensive Diabetes Test staging, pairing HbA1c with Fasting Glucose (Grey Fluoride tube, 8–10h fast) and 2-hour Post-Prandial Glucose (PPBS) exposes hidden after-meal spikes missed by fasting sugar alone.',
      },
      {
        heading: 'Long-Term Organ Protection Screening',
        body: 'Unchecked sugar quietly strains kidneys, heart, eyes, and nerves. Bundling HbA1c with KFT + Urine Microalbumin/ACR and Lipid Profile detects diabetic nephropathy and cardiac risk years early.',
      },
    ],
    preparation: [
      'Standalone HbA1c Test requires ZERO fasting — draw anytime 24×7.',
      'For Diabetes Test with FBS, fast 8–10 hours overnight (plain water allowed).',
      'For PPBS, draw exactly 2 hours after starting your usual breakfast/meal.',
    ],
    faqs: [
      {
        question: 'How much does an HbA1c Test cost at Henotic Diagnostics?',
        answer: 'Our NGSP-certified HPLC HbA1c Test costs ₹350 (vs ₹600 market average, saving 42%) with doorstep home collection and same-day MD reports.',
      },
      {
        question: 'Do I need to fast for an HbA1c Test?',
        answer: 'No — HbA1c reflects red blood cell glucose exposure over the past 2–3 months, so meals on the test day do not affect it.',
      },
      {
        question: 'What HbA1c values indicate normal, prediabetes, and diabetes?',
        answer: 'By ADA guidelines: <5.7% is normal, 5.7%–6.4% indicates prediabetes, and ≥6.5% indicates diabetes (confirm clinically with a physician).',
      },
      {
        question: 'Can severe anemia or recent blood transfusion affect HbA1c?',
        answer: 'Yes — altered red cell lifespan (severe iron-deficiency anemia, recent blood loss, or transfusion) can shift HbA1c. Inform your doctor so fructosamine or FBS/PPBS can be correlated.',
      },
      {
        question: 'How often should someone with diabetes check HbA1c?',
        answer: 'Every 3 months if sugar targets are still being adjusted, and every 6 months once stably controlled below your physician’s target.',
      },
      {
        question: 'Do you offer home collection for both Fasting and PPBS?',
        answer: 'Yes — our phlebotomist returns 2 hours after your meal for seamless doorstep PPBS collection without commuting back to the lab.',
      },
    ],
    relatedSlugs: ['lipid-profile', 'kidney-function-test', 'thyroid-test', 'blood-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 8. VITAMIN D, B12 & IRON PROFILE ─────────────────────────────────────
  {
    slug: 'vitamin-d-b12-iron-profile',
    keyword: 'Vitamin D, B12 & Iron Profile',
    secondaryKeywords: [
      'vitamin d test',
      'vitamin b12 test',
      'iron profile',
      'serum ferritin test',
      'anemia blood test',
      'hair fall blood test',
    ],
    metaTitle: 'Vitamin D, B12 & Iron Profile Tests | From ₹550 | Henotic',
    metaDescription:
      'Book Vitamin D (₹600), Vitamin B12 (₹550) & complete Iron Profile with Ferritin (₹650+) — or full Vitality Combo. Home pickup & same-day CLIA MD reports.',
    h1: 'Vitamin D, B12 & Iron Profile — Fatigue, Bone & Anemia Panel',
    heroSubtitle:
      'Consolidating Vitamin D Test (25-OH), Vitamin B12 (Cobalamin) & complete Iron Profile (Serum Iron, TIBC, UIBC, TSAT %, Ferritin) on EQAS-benchmarked CLIA analyzers.',
    eyebrow: 'Micronutrient Pillar · Consolidates 3 Deficiency Tests · From ₹550',
    intro:
      'Over 70% of urban Indian adults silently carry low Vitamin D, B12, or depleted Ferritin stores — triggering chronic tiredness, diffuse hair fall, muscle aches, tingling hands/feet, and weak bone density long before hemoglobin drops.',
    quickAnswer:
      'Henotic Diagnostics offers 25-OH Vitamin D (₹600), Vitamin B12 (₹550), and complete Iron Profile + Ferritin (₹650+) — consolidated in our Vitamin D, B12 & Iron Profile pillar with 24/7 doorstep collection. Draw in the morning fasting 8–10 hours (Iron), pause oral iron 24h prior, and receive CLIA-verified reports in 6–10 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.immunoassayAnalyzer,
      alt: 'Automated immunoassay bench analyzing Vitamin D, Vitamin B12 and Iron Ferritin serum tubes',
      caption: 'EQAS-benchmarked CLIA testing for 25-OH Vitamin D, B12 & Serum Ferritin.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹550',
    defaultCategoryId: 'vitamins-anemia',
    featuredPackageCodes: ['LAB-PKG-02', 'LAB-PKG-04', 'LAB-PKG-01', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['vitamin-d-test', 'vitamin-b12-test', 'iron-profile'],
    collectionMode: 'both',
    whoShouldBook: [
      'Adults experiencing unexplained exhaustion, brain fog, low mood, or body ache',
      'Patients with diffuse hair shedding, brittle nails, or heavy menstrual periods',
      'Vegetarians, vegans, and adults on long-term metformin or acidity PPI tablets',
      'Seniors and osteoporosis patients tracking Vitamin D alongside DEXA bone scans',
    ],
    sections: [
      {
        heading: 'Why Checking Ferritin Matters Even When Hemoglobin Is Normal',
        body: 'Hemoglobin drops only in late-stage iron deficiency. Measuring Serum Iron, TIBC, UIBC, Transferrin Saturation (TSAT %), and stored Serum Ferritin exposes depleted iron reserves early — often explaining stubborn hair fall and stair breathlessness in women.',
      },
      {
        heading: 'Vitamin B12 & 25-OH Vitamin D: India’s Silent Deficiencies',
        body: 'Indoor desk routines, sunscreen use, and predominantly vegetarian diets leave Vitamin D and B12 critically low across MMR & Pune. Accurate 25-OH Vitamin D (total D2+D3) and Cobalamin testing guides safe physician-dosed correction without toxic overdosing.',
      },
      {
        heading: 'Morning Draw & Supplement Pause Rules',
        body: 'Serum Iron swings sharply through the day and spikes after meals or supplements. Book a 7:00–10:00 AM fasting draw (8–10h fast, plain water allowed), pause oral iron tablets 24 hours prior, and pause Biotin 48 hours prior to B12/Vitamin D CLIA assays.',
      },
    ],
    preparation: [
      'Fast 8–10 hours overnight (plain water allowed) for Iron Profile accuracy.',
      'Pause oral iron tablets/tonics 24 hours before the draw (unless advised otherwise).',
      'Pause high-dose Biotin (>5 mg/day) 48 hours prior to Vitamin D/B12 testing.',
      'Note any recent fever/infection, as inflammation raises Serum Ferritin temporarily.',
    ],
    faqs: [
      {
        question: 'How much do Vitamin D, Vitamin B12, and Iron Profile tests cost?',
        answer: 'Vitamin D (25-OH) is ₹600, Vitamin B12 is ₹550, and Iron Profile + Ferritin starts from ₹650 — or bundle all three with Thyroid, CBC & HbA1c in our ₹1,899 Vitality Panel.',
      },
      {
        question: 'Can hair fall happen even if my Hemoglobin is normal?',
        answer: 'Yes — depleted iron reserves (low Ferritin <30 ng/mL), low Vitamin D, or low B12 routinely trigger diffuse hair fall long before hemoglobin drops.',
      },
      {
        question: 'Why must the Iron Profile be collected in the morning while fasting?',
        answer: 'Circulating serum iron peaks in the morning and jumps after meals or supplements; an overnight fast yields clean, reproducible baseline readings.',
      },
      {
        question: 'Should I pause Vitamin D or B12 injections before rechecking?',
        answer: 'Wait 8–12 weeks after completing high-dose Vitamin D cholecalciferol courses before rechecking levels to measure true steady-state absorption.',
      },
      {
        question: 'Can Vitamin B12 deficiency mimic nerve pain or memory fog?',
        answer: 'Yes — low B12 affects myelin nerve sheathing, causing tingling/numbness in feet or hands, imbalance, and poor concentration.',
      },
      {
        question: 'Is high-dose Vitamin D safe without testing?',
        answer: 'No — excessive blind supplementation risks hypercalcemia and kidney strain. Always test 25-OH Vitamin D before and after therapeutic dosing.',
      },
    ],
    relatedSlugs: ['cbc-test', 'thyroid-test', 'blood-test', 'hormone-tumor-marker-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 9. URINE & STOOL MICROSCOPY ──────────────────────────────────────────
  {
    slug: 'urine-stool-microscopy-test',
    keyword: 'Urine & Stool Microscopy Test',
    secondaryKeywords: [
      'urine test',
      'stool test',
      'urine routine microscopy',
      'urine culture test',
      'stool occult blood',
      'uti test lab',
    ],
    metaTitle: 'Urine & Stool Microscopy Tests | From ₹150 | Henotic',
    metaDescription:
      'Book Urine Routine & Microscopy (₹150+), Urine Culture, Stool Test (₹200+) & Occult Blood (FIT) with sterile tamper-evident kits & doorstep pickup. Fast MD reports.',
    h1: 'Urine & Stool Microscopy Test — UTI, Stone & GI Screening',
    heroSubtitle:
      'Consolidating Urine Test and Stool Test with automated reagent dipsticks, MD-verified microscopic sediment exams, occult blood (FIT), and Culture & Sensitivity reflex.',
    eyebrow: 'Clinical Microscopy Pillar · Consolidates Urine & Stool · From ₹150',
    intro:
      'Fast, non-invasive microscopy catches urinary tract infections, kidney stone crystals, silent protein leakage, intestinal parasites, and invisible digestive bleeding accurately — backed by sterile leakproof containers and discreet home pickup.',
    quickAnswer:
      'Henotic Diagnostics provides Urine & Stool Microscopy Tests starting from ₹150 (Urine Routine & Microscopy) and ₹200 (Stool Routine & Microscopy), with optional Urine Culture & Sensitivity and FIT Occult Blood. Sterile leakproof kits support doorstep pickup; routine reports arrive same day in 3–8 hours, while cultures finalize in 48–72 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.coldChainLogistics,
      alt: 'Sterile tamper-evident clinical containers prepared for Urine and Stool Microscopy Tests',
      caption: 'Tamper-evident sterile cups transported inside cold-chain carriers.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹150',
    defaultCategoryId: 'microscopy-oncology',
    featuredPackageCodes: ['LAB-PKG-01', 'LAB-PKG-04', 'LAB-PKG-03', 'LAB-PKG-02'],
    highlightedServiceSlugs: ['urine-test', 'stool-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients with burning urination, urgency, cloudy urine, flank pain, or suspected UTI',
      'Expectant mothers completing routine antenatal UTI and proteinuria screening',
      'Adults or children with persistent diarrhea, cramps, bloating, or suspected parasites',
      'Seniors 45+ screening annual colorectal Fecal Occult Blood (FIT)',
    ],
    sections: [
      {
        heading: 'Urine Routine, Microscopy & Culture Reflex',
        body: 'Our urinalysis pairs automated dipstick chemistry (protein, glucose, ketones, blood, bilirubin, nitrite, leukocyte esterase) with direct microscopic sediment counts of pus cells, RBCs, epithelial cells, casts, and oxalate/urate crystals — seamlessly adding Urine Culture & Sensitivity when bacterial infection is suspected.',
      },
      {
        heading: 'Discreet Stool Microscopy & Occult Blood (FIT)',
        body: 'Wet-mount and stained stool examinations identify active trophozoites, protozoal cysts, worm ova, pus cells, mucus, and reducing substances. Human hemoglobin-specific FIT Occult Blood screening detects invisible gastrointestinal tract bleeding accurately without strict meat-free diets.',
      },
      {
        heading: 'Clean-Catch Collection Protects Accuracy',
        body: 'For Urine Tests, always collect a first-morning midstream sample into the sterile Henotic container to flush away normal skin flora. For Stool Tests, scoop a pea-to-walnut portion without mixing urine or toilet water and hand off promptly within 1–2 hours.',
      },
    ],
    preparation: [
      'No fasting required for routine Urine or Stool Microscopy Tests.',
      'Use only the sterile, tamper-evident container supplied by Henotic Diagnostics.',
      'For Urine: collect midstream clean-catch; deliver within 1–2 hours (avoid heavy menses).',
      'For Stool: keep strictly free of urine/water; share iron or blood-thinner medicines for occult blood.',
    ],
    faqs: [
      {
        question: 'How much do Urine and Stool Tests cost at Henotic Diagnostics?',
        answer: 'Urine Routine & Microscopy starts at ₹150–₹350 and Stool Routine & Microscopy at ₹200–₹450; Culture & Sensitivity and FIT Occult Blood are priced transparently.',
      },
      {
        question: 'Why must a Urine Test be a “midstream” clean-catch sample?',
        answer: 'Voiding the first few drops flushes normal external skin bacteria, drastically reducing false-positive contamination in microscopy and urine cultures.',
      },
      {
        question: 'Can your phlebotomist deliver a sterile cup and pick up the sample?',
        answer: 'Yes — sterile containers can be collected at our center or dropped off and picked up discreetly via our cold-chain home collection team.',
      },
      {
        question: 'How fast are Urine Routine vs Urine Culture reports delivered?',
        answer: 'Urine Routine & Microscopy returns in 3–5 hours same day (Stool in 4–8 hours). Bacterial Culture & Antibiotic Sensitivity requires 48–72 hours of incubation.',
      },
      {
        question: 'Do I need to avoid meat before a FIT Occult Blood stool test?',
        answer: 'No — modern immunochemical FIT tests detect human hemoglobin specifically, eliminating false positives from dietary meat or vegetables.',
      },
      {
        question: 'Should persistent RBCs or crystals in urine trigger a scan?',
        answer: 'Yes — doctors commonly correlate microscopic hematuria or crystals with a radiation-free KUB Ultrasound to check for silent kidney stones.',
      },
    ],
    relatedSlugs: ['kidney-function-test', 'blood-test', 'fever-infection-blood-test', 'cbc-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 10. HORMONE & TUMOR MARKER TEST ──────────────────────────────────────
  {
    slug: 'hormone-tumor-marker-test',
    keyword: 'Hormone & Tumor Marker Test',
    secondaryKeywords: [
      'hormone test',
      'tumor marker test',
      'pcos hormone panel',
      'amh fertility test',
      'psa ca125 cea afp',
      'cancer marker blood test',
    ],
    metaTitle: 'Hormone & Tumor Marker Tests | CLIA Oncology | Henotic',
    metaDescription:
      'Book CLIA Hormone Tests (AMH, LH, FSH, Prolactin, Testosterone, Cortisol) & Tumor Markers (PSA, CA-125, CEA, AFP, CA 19-9) from ₹999. Discreet home pickup.',
    h1: 'Hormone & Tumor Marker Test — Fertility, Endocrine & Oncology',
    heroSubtitle:
      'Consolidating Hormone Test and Tumor Marker Test on precision chemiluminescence immunoassay (CLIA) analyzers with MD Pathologist clinical correlation and serial trending.',
    eyebrow: 'Specialty CLIA Pillar · Consolidates Hormones & Tumor Markers',
    intro:
      'Reproductive hormone balance and oncology biomarker monitoring both demand strict timing, assay-consistent platforms, and careful specialist interpretation. We support PCOS, fertility, adrenal health, and longitudinal cancer marker surveillance under one ISO 15189 roof.',
    quickAnswer:
      'Henotic Diagnostics provides CLIA Hormone & Tumor Marker Tests starting from ₹999 — spanning Fertility/PCOS Hormones (AMH, FSH, LH, Prolactin, Estradiol, Testosterone, Cortisol) and Oncology Biomarkers (PSA, CA-125, CEA, AFP, CA 19-9, Beta-hCG). Enjoy discreet 24/7 home pickup, biotin-interference safeguards, and MD-verified reports within 6–24 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.immunoassayAnalyzer,
      alt: 'High-precision CLIA immunoassay analyzer performing Hormone and Tumor Marker blood testing',
      caption: 'Assay-consistent CLIA platform for longitudinal Hormone & Tumor Marker tracking.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹999',
    defaultCategoryId: 'endocrine-metabolic',
    featuredPackageCodes: ['LAB-PKG-02', 'LAB-PKG-04', 'LAB-PKG-01', 'LAB-PKG-03'],
    highlightedServiceSlugs: ['hormone-test', 'tumor-marker-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Women evaluating irregular cycles, PCOS, hirsutism, fertility (AMH), or menopause',
      'Men screening prostate health (Total/Free PSA) or low testosterone/fatigue',
      'Patients tracking post-treatment oncology marker trends (CA-125, CEA, AFP, CA 19-9)',
      'Individuals with morning stress/fatigue needing Cortisol or DHEA-S assessment',
    ],
    sections: [
      {
        heading: 'Cycle-Timed Reproductive & Adrenal Hormone Testing',
        body: 'Timing defines hormone accuracy: FSH, LH, and Estradiol are typically drawn on Day 2–3 of menstruation; Progesterone on Day 21; Cortisol and Testosterone early morning (7:00–9:00 AM) at peak circadian rhythm; AMH anytime. Always pause high-dose Biotin 48 hours prior.',
      },
      {
        heading: 'Tumor Markers: Serial Trending Over Single Snapshots',
        body: 'Tumor markers (PSA, CA-125, CEA, AFP, CA 19-9) are powerful for physician-guided treatment response and recurrence monitoring — NOT standalone cancer diagnosis, since benign cysts, fibroids, infections, or prostatitis can mildly elevate them. Running serial checks on the same CLIA platform keeps trends reliable.',
      },
      {
        heading: 'Direct Escalation to Ultrasound, PET-CT & Liquid Biopsy NGS',
        body: 'When any hormone or oncology marker flags persistently outside range, Henotic Diagnostics connects patients directly to Pelvic/TVS Ultrasound, Digital Mammography, Whole-Body PET-CT, Guided Biopsy, or ctDNA Liquid Biopsy NGS.',
      },
    ],
    preparation: [
      'Confirm menstrual cycle day (Day 2–3 FSH/LH/E2; Day 21 Progesterone) with your OB/GYN.',
      'Draw Cortisol & Total Testosterone early morning (7:00–9:00 AM); rest 15 min before Prolactin.',
      'Pause high-dose Biotin (>5 mg/day) 48 hours prior to CLIA immunoassays.',
      'Avoid ejaculation/cycling 48 hours prior to Total/Free PSA testing.',
    ],
    faqs: [
      {
        question: 'Can a single high Tumor Marker test confirm cancer?',
        answer: 'No — benign conditions (ovarian cysts, endometriosis, benign prostate enlargement, infections, smoking) can raise markers like CA-125, PSA, or CEA. Always interpret alongside imaging and your physician.',
      },
      {
        question: 'Which cycle day is best for PCOS and fertility Hormone Tests?',
        answer: 'FSH, LH, Estradiol, and Prolactin are usually tested on Day 2–3 of your menstrual period. AMH can be drawn on any day of the cycle.',
      },
      {
        question: 'Why should I test serial Tumor Markers at the same lab?',
        answer: 'Different analyzer brands use slightly different antibody kits. Staying on the same CLIA platform ensures rising or falling trends reflect true clinical change.',
      },
      {
        question: 'How long do Hormone & Tumor Marker reports take?',
        answer: 'Most CLIA hormones and oncology markers (PSA, CA-125, CEA, AFP, Prolactin, LH/FSH) are delivered within 6–24 hours via WhatsApp and email.',
      },
      {
        question: 'Does ejaculation or cycling affect a PSA prostate blood test?',
        answer: 'Yes — recent ejaculation, vigorous cycling, or urinary infection can temporarily raise PSA for 48 hours. Wait 2 days for a clean baseline draw.',
      },
      {
        question: 'Is discreet home collection available for hormone panels?',
        answer: 'Yes — certified phlebotomists provide private, comfortable 24/7 doorstep draws including timed 7:00–9:00 AM Cortisol and Testosterone windows.',
      },
    ],
    relatedSlugs: ['thyroid-test', 'vitamin-d-b12-iron-profile', 'blood-test', 'cbc-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 11. FEVER & INFECTION BLOOD TEST ─────────────────────────────────────
  {
    slug: 'fever-infection-blood-test',
    keyword: 'Fever & Infection Blood Test',
    secondaryKeywords: [
      'infection test',
      'covid test',
      'dengue test',
      'malaria test',
      'typhoid test',
      'monsoon fever panel',
    ],
    metaTitle: 'Fever & Infection Test (Dengue, Malaria, Typhoid) | Henotic',
    metaDescription:
      'STAT 2–4 hr Fever & Infection Blood Test: Dengue NS1/IgM, Malaria Smear/Antigen, TyphiDot, CRP & Covid RT-PCR. Zero fasting, urgent home pickup & MD reports.',
    h1: 'Fever & Infection Blood Test — Dengue, Malaria, Typhoid & Covid',
    heroSubtitle:
      'Consolidating Infection Test, Covid Test, Dengue Test, Malaria Test & Typhoid Test with biosafety RT-PCR, dual smear microscopy, and STAT 2–4 hour urgent reporting.',
    eyebrow: 'STAT Urgent Pillar · Consolidates 5 Infection Tests · 2–4 Hrs',
    intro:
      'Monsoon fevers, rigors, body aches, and respiratory outbreaks demand rapid day-matched testing — never guesswork. Our acute fever lab pairs Dengue NS1/IgM, Malaria Antigen + Thick/Thin Smear, TyphiDot IgM/IgG, CRP, CBC dual-verified platelets, and Covid RT-PCR under strict biosafety.',
    quickAnswer:
      'Henotic Diagnostics provides STAT Fever & Infection Blood Tests (complete acute panel ₹1,299) consolidating Dengue NS1/IgM/IgG, Malaria Antigen + Microscopy Smear, TyphiDot/Widal Typhoid, quantitative CRP, and Covid-19 RT-PCR. Zero fasting is ever required, priority 24/7 home pickup is available, and MD-verified triage reports arrive in 2–4 hours.',
    primaryImage: {
      url: PATHOLOGY_IMAGES.molecularPcr,
      alt: 'Laboratory technologist inside biosafety cabinet performing Fever and Infection PCR and dengue testing',
      caption: 'Biosafety molecular PCR & acute febrile illness triage suite (STAT 2–4 hrs).',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹1,299 Panel',
    defaultCategoryId: 'fever-infection',
    featuredPackageCodes: ['LAB-PKG-03', 'LAB-PKG-01', 'LAB-PKG-04', 'LAB-PKG-02'],
    highlightedServiceSlugs: ['infection-test', 'covid-test', 'dengue-test', 'malaria-test', 'typhoid-test'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients with sudden high fever, chills, shivering, severe headache, or retro-orbital pain',
      'Monsoon illness requiring simultaneous Dengue, Malaria, Typhoid & platelet triage',
      'Cough, sore throat, or travel clearance needing ICMR-compliant Covid RT-PCR',
      'Persistent fever beyond 3 days needing CRP, Procalcitonin, or Blood Culture',
    ],
    sections: [
      {
        heading: 'Day-Matched Dengue & Typhoid Testing Avoids False Negatives',
        body: 'Testing the right marker on the right fever day prevents missed diagnoses. Days 1–5 of fever call for Dengue NS1 Antigen (early viral protein); after Day 5, Dengue IgM/IgG antibodies rise reliably. For typhoid, TyphiDot IgM detects acute infection days earlier than traditional Widal titers alone.',
      },
      {
        heading: 'Gold-Standard Dual Malaria Screening (Antigen + Smear)',
        body: 'Combining rapid Plasmodium falciparum / vivax antigen testing with manual thick and thin Giemsa blood smear microscopy detects low parasite loads and guides exact antimalarial dosing.',
      },
      {
        heading: 'STAT 2–4 Hour Reporting & Immediate Low-Platelet Alerts',
        body: 'Every acute fever draw is tagged STAT on arrival so doctors get actionable CBC platelet counts, CRP inflammation markers, and pathogen confirmation within 2–4 hours. Platelets under 50,000/µL or positive malaria smears trigger immediate direct escalation calls.',
      },
    ],
    preparation: [
      'Zero fasting required — NEVER delay acute fever testing to fast.',
      'Stay well hydrated with plain water or ORS while awaiting home pickup.',
      'For Covid RT-PCR swabs, avoid eating, drinking, or mouthwash 30 minutes prior.',
      'Note exact fever start date and any prior antibiotics or paracetamol taken.',
    ],
    faqs: [
      {
        question: 'Which Dengue test should I book on Day 1–4 vs Day 5+ of fever?',
        answer: 'Days 1–5 detect Dengue NS1 Antigen best; Day 5+ responds reliably to IgM/IgG antibodies. Bundling CBC platelets with Dengue NS1/IgM avoids early false negatives.',
      },
      {
        question: 'How fast are STAT Fever & Infection Blood Test reports delivered?',
        answer: 'Our Complete Acute Fever Panel (CBC, Dengue NS1/IgM, Malaria Antigen + Smear, TyphiDot, CRP, Urine) prioritizes 2–4 hour STAT digital delivery via WhatsApp.',
      },
      {
        question: 'Is Malaria blood smear still needed alongside a rapid antigen card?',
        answer: 'Yes — manual thick/thin microscopy confirms parasite species, measures parasite load, and catches low-density infections that rapid cards can occasionally miss.',
      },
      {
        question: 'Why is TyphiDot IgM more reliable than standalone Widal?',
        answer: 'Widal can stay positive from past exposure or turn positive only late in Week 2. TyphiDot IgM detects acute Salmonella typhi infection much earlier.',
      },
      {
        question: 'Do I need to fast before Dengue, Malaria, Typhoid, or Covid tests?',
        answer: 'No — acute fever tests never require fasting. For Covid RT-PCR throat/nasal swabs, simply avoid food, water, or gargling for 30 minutes prior.',
      },
      {
        question: 'Can you collect samples urgently at home during high fever?',
        answer: 'Yes — priority cold-chain phlebotomists dispatch rapidly across Navi Mumbai, Mumbai, Thane, Pune, and Raigad with full PPE and sealed sterile kits.',
      },
    ],
    relatedSlugs: ['cbc-test', 'urine-stool-microscopy-test', 'blood-test', 'liver-function-test'],
    lastReviewed: '2026-12-24',
  },
];
