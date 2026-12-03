import type {
  AllergyComparisonRow,
  AllergyFaqItem,
  AllergyPanel,
  AllergyPanelArchTheme,
  AllergyPrepChecklistItem,
  AllergyPrerequisite,
  AllergyProcedureSpec,
  AllergyProcessStep,
  AllergyReportHighlight,
  AllergyResultClassZone,
  AllergySamplePreviewRow,
} from './types';

export const ALLERGY_SPECTRUM_CSS =
  'linear-gradient(90deg, #6c6cf6 0%, #9f68c8 35%, #e7569b 70%, #f59e0b 100%)';

export const ALLERGY_PHONE_DISPLAY = '08879327184';
export const ALLERGY_PHONE_HREF = 'tel:08879327184';
export const ALLERGY_WHATSAPP_NUMBER = '918879327184';
export const ALLERGY_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const ALLERGY_GBP_PROFILE_URL = 'https://share.google/IcBtvtVjwozCBFMPp';
export const ALLERGY_GBP_MAIN_PHOTO =
  'https://cdn.henoticdiagnostics.com/Allergy/henotic-diagnostics-center-exterior-mobile-with-bg.webp';

export const ALLERGY_HERO_SERP_IMAGE =
  'https://cdn.henoticdiagnostics.com/Allergy/allergy-testing-hero-image-henotic-diagnostics.webp';

export const ALLERGY_SAMPLE_REPORT_PDF_URL =
  'https://cdn.henoticdiagnostics.com/Allergy/Henotic%20Diagnostics%20-%20Allergy%20%26%20IgE%20Test%20Report.pdf';

export const ALLERGY_SAMPLE_REPORT_EMBED_URL = `https://docs.google.com/gview?url=${encodeURIComponent(
  ALLERGY_SAMPLE_REPORT_PDF_URL,
)}&embedded=true`;

export const ALLERGY_ARCH_THEMES: Record<'purple' | 'emerald' | 'pink', AllergyPanelArchTheme> = {
  purple: {
    archBg: 'bg-gradient-to-b from-[#ebe4ff] via-[#f3eeff] to-[#faf8ff]',
    accentBorder: 'border-purple-300/80',
    glow: 'bg-purple-400',
    lineColor: '#7c3aed',
    gradientBelowImage: 'from-purple-200/90 via-violet-100/70 to-white',
    cardHeaderTint: 'from-purple-50/70 via-white to-white',
    badgeBg: 'bg-purple-100 text-purple-900 border-purple-200',
    ctaGradient: 'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
  },
  emerald: {
    archBg: 'bg-gradient-to-b from-[#d8f3ea] via-[#e8f8f3] to-[#f7fcfa]',
    accentBorder: 'border-emerald-300/80',
    glow: 'bg-teal-400',
    lineColor: '#0d9488',
    gradientBelowImage: 'from-emerald-200/90 via-teal-100/70 to-white',
    cardHeaderTint: 'from-emerald-50/70 via-white to-white',
    badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    ctaGradient: 'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
  },
  pink: {
    archBg: 'bg-gradient-to-b from-[#fde2ee] via-[#fef0f6] to-[#fff9fc]',
    accentBorder: 'border-pink-300/80',
    glow: 'bg-pink-400',
    lineColor: '#db2777',
    gradientBelowImage: 'from-pink-200/90 via-rose-100/70 to-white',
    cardHeaderTint: 'from-pink-50/70 via-white to-white',
    badgeBg: 'bg-pink-100 text-pink-900 border-pink-200',
    ctaGradient: 'from-rose-700 via-pink-700 to-purple-800 hover:from-rose-800 hover:to-purple-900',
  },
};

export const ALLERGY_SERVICE_KEYWORDS: Array<{ priority: number; keyword: string; slug: string }> = [
  { priority: 1, keyword: 'Allergy Test', slug: 'allergy-test' },
  { priority: 2, keyword: 'Allergy Testing', slug: 'allergy-testing' },
  { priority: 3, keyword: 'Allergy Blood Test', slug: 'allergy-blood-test' },
  { priority: 4, keyword: 'Allergy Test Cost', slug: 'allergy-test-cost' },
  { priority: 5, keyword: 'Allergy Test Price', slug: 'allergy-test-price' },
  { priority: 6, keyword: 'Allergy Test Near Me', slug: 'allergy-test-near-me' },
  { priority: 7, keyword: 'Allergy Testing Lab', slug: 'allergy-testing-lab' },
  { priority: 8, keyword: 'Allergy Profile Test', slug: 'allergy-profile-test' },
  { priority: 9, keyword: 'Allergy Panel Test', slug: 'allergy-panel-test' },
  { priority: 10, keyword: 'Comprehensive Allergy Test', slug: 'comprehensive-allergy-test' },
  { priority: 11, keyword: 'Allergy Screening Test', slug: 'allergy-screening-test' },
  { priority: 12, keyword: 'Allergy Diagnosis Test', slug: 'allergy-diagnosis-test' },
];

export const STATIC_ALLERGY_PANELS: AllergyPanel[] = [
  {
    id: 'food-allergy-vegetarian-panel',
    code: 'ALLERGY-VEG',
    badgeNumber: '1',
    topPillLabel: 'VEGETARIAN',
    discountBadge: '21% OFF',
    tags: ['60+ VEG FOODS', 'NO FASTING', 'HOME COLLECTION'],
    testsCountNumber: '60+',
    testsCountUnit: 'Veg Foods',
    shortTag: 'Complete Vegetarian Food IgE Screen',
    title: 'Food Allergy Vegetarian Panel',
    subtitle:
      'Quantitative Specific IgE blood test screening 60+ Indian vegetarian triggers including dairy, grains, gluten, pulses, nuts, seeds, fruits & spices.',
    imageUrl: 'https://cdn.henoticdiagnostics.com/Allergy/vegetarian-food-allergy-panel-henotic-diagnostics.webp',
    imageAlt: 'Food Allergy Vegetarian Panel Blood Test at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '60+ Veg Food Allergens',
    totalTestsCount: '60+ Vegetarian Food Allergens + Total IgE & AEC',
    tat: '24–48 Hrs Report',
    mrp: 9500,
    offerPrice: 7500,
    savings: 2000,
    sampleType: 'Venous Blood (Serum IgE)',
    recommendedFor: 'Bloating / Hives / Dairy, Wheat, Nut & Spice Reactions',
    popular: false,
    ribbonText: 'Vegetarian Care',
    colHeaders: ['Parameter', 'Allergen Coverage'],
    archTheme: ALLERGY_ARCH_THEMES.purple,
    parameters: [
      { param: 'Total Serum IgE & AEC', detail: 'Baseline allergic sensitization & eosinophils' },
      { param: 'Cereals & Grains', detail: 'Wheat, rice, oats, corn, barley & gluten' },
      { param: 'Dairy & Milk Proteins', detail: "Cow's milk, casein, whey, curd & paneer" },
      { param: 'Pulses & Legumes', detail: 'Soybean, chickpea, lentils, kidney bean & pea' },
      { param: 'Nuts & Oilseeds', detail: 'Peanut, almond, cashew, walnut, sesame & mustard' },
      { param: 'Fruits, Veggies & Spices', detail: 'Tomato, potato, citrus, banana, garlic & spices' },
      { param: 'IgE Class 0–6 Grading', detail: 'Quantitative kUA/L & MD Pathologist summary' },
    ],
  },
  {
    id: 'non-vegetarian-food-panel',
    code: 'ALLERGY-NONVEG',
    badgeNumber: '2',
    topPillLabel: 'NON-VEG',
    discountBadge: '21% OFF',
    tags: ['65+ ALLERGENS', 'SEAFOOD + EGG', 'NO FASTING'],
    testsCountNumber: '65+',
    testsCountUnit: 'Allergens',
    shortTag: 'Egg, Poultry, Seafood & Meat IgE',
    title: 'Non-Vegetarian Food Panel',
    subtitle:
      'Targeted Specific IgE Allergy Panel covering egg proteins, poultry, shellfish, marine & river fish, red meats, and hidden cross-reactive marinades.',
    imageUrl: 'https://cdn.henoticdiagnostics.com/Allergy/non-vegetarian-food-allergy-panel-henotic-diagnostics.webp',
    imageAlt: 'Non-Vegetarian Food Allergy Panel Blood Test at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '65+ Non-Veg Allergens',
    totalTestsCount: '65+ Egg, Seafood, Poultry & Meat Allergens + Total IgE',
    tat: '24–48 Hrs Report',
    mrp: 9500,
    offerPrice: 7500,
    savings: 2000,
    sampleType: 'Venous Blood (Serum IgE)',
    recommendedFor: 'Seafood Urticaria / Egg Allergy / Meat Sensitivities',
    popular: false,
    ribbonText: 'Seafood & Meat Screen',
    colHeaders: ['Parameter', 'Allergen Coverage'],
    archTheme: ALLERGY_ARCH_THEMES.emerald,
    parameters: [
      { param: 'Total Serum IgE & AEC', detail: 'Systemic sensitization & eosinophil count' },
      { param: 'Egg & Poultry Panel', detail: 'Egg white, egg yolk, chicken & turkey meat' },
      { param: 'Crustaceans & Shellfish', detail: 'Prawn/shrimp, crab, lobster, clam, squid & oyster' },
      { param: 'Marine & River Fish', detail: 'Salmon, tuna, mackerel, pomfret, rohu & sardine' },
      { param: 'Red Meats & Gelatin', detail: 'Mutton/lamb, pork, beef & food gelatin' },
      { param: 'Spices & Cross-Reactants', detail: 'Garlic, onion, ginger, pepper & soy marinades' },
      { param: 'IgE Class 0–6 Grading', detail: 'Quantitative kUA/L & MD Pathologist summary' },
    ],
  },
  {
    id: 'drug-allergy-panel',
    code: 'ALLERGY-DRUG',
    badgeNumber: '3',
    topPillLabel: 'DRUG PANEL',
    discountBadge: '23% OFF',
    tags: ['40+ DRUG IgE', 'SAFE IN-VITRO', 'HOME COLLECTION'],
    testsCountNumber: '40+',
    testsCountUnit: 'Drug IgE',
    shortTag: 'Antibiotic, NSAID & Anesthetic Screen',
    title: 'Drug Allergy Panel',
    subtitle:
      'Safe, in-vitro Specific IgE blood screening for common antibiotics, painkillers (NSAIDs), local anesthetics, and clinical antiseptics without drug challenge risk.',
    imageUrl:
      'https://cdn.henoticdiagnostics.com/Allergy/drug-allergy-testing-allergy-blood-test-laboratory-henotic-diagnostics.webp',
    imageAlt: 'Drug Allergy Panel Specific IgE Blood Test at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '40+ Drug Allergens',
    totalTestsCount: '40+ Antibiotic, NSAID & Anesthetic Markers + Total IgE',
    tat: '48–72 Hrs Report',
    mrp: 9800,
    offerPrice: 7500,
    savings: 2300,
    sampleType: 'Venous Blood (Serum IgE)',
    recommendedFor: 'Medication Reactions / Pre-Surgical Safety Screening',
    popular: false,
    ribbonText: 'Clinical Safety Screen',
    colHeaders: ['Parameter', 'Drug Class Coverage'],
    archTheme: ALLERGY_ARCH_THEMES.pink,
    parameters: [
      { param: 'Total Serum IgE & AEC', detail: 'Baseline allergic reactivity & eosinophils' },
      { param: 'Beta-Lactam Antibiotics', detail: 'Penicillin G/V, amoxicillin & ampicillin' },
      { param: 'Cephalosporins & Sulfa', detail: 'Cefaclor, cefuroxime & sulfamethoxazole' },
      { param: 'NSAIDs & Analgesics', detail: 'Aspirin, ibuprofen, diclofenac & paracetamol' },
      { param: 'Anesthetics & Antiseptics', detail: 'Lidocaine, articaine & chlorhexidine' },
      { param: 'Latex & Clinical Contact', detail: 'Natural rubber latex & ethylene oxide' },
      { param: 'MD Pathologist Report', detail: 'Drug sensitization Class 0–6 safety profile' },
    ],
  },
  {
    id: 'advanced-comprehensive-allergy-panel',
    code: 'ALLERGY-COMP200',
    badgeNumber: '4',
    topPillLabel: 'MOST POPULAR',
    discountBadge: '29% OFF',
    tags: ['200+ ALLERGENS', 'FULL SPECTRUM', 'NO FASTING'],
    testsCountNumber: '200+',
    testsCountUnit: 'Allergens',
    shortTag: 'Complete Food, Inhalant, Drug & Venom',
    title: 'Advanced Comprehensive Allergy Panel',
    subtitle:
      'Exhaustive 200+ Allergens Specific IgE profile spanning vegetarian & non-veg foods, respiratory dust/pollens, molds, pet dander, drugs & insect venoms.',
    imageUrl: 'https://cdn.henoticdiagnostics.com/Allergy/comprehensive-food-allergy-test-henotic-diagnostics.webp',
    imageAlt: 'Advanced Comprehensive Allergy Panel 200+ Allergens at Henotic Diagnostics',
    imageWidth: 800,
    imageHeight: 600,
    totalTestsLabel: '200+ Allergens',
    totalTestsCount: '200+ Food, Respiratory, Drug & Venom Allergens + Total IgE',
    tat: '48–72 Hrs Report',
    mrp: 17500,
    offerPrice: 12500,
    savings: 5000,
    sampleType: 'Venous Blood (Serum IgE)',
    recommendedFor: 'Chronic Asthma / Urticaria / Eczema / Multi-Trigger',
    popular: true,
    ribbonText: 'Complete Gold Standard',
    colHeaders: ['Parameter', 'Comprehensive Coverage'],
    archTheme: ALLERGY_ARCH_THEMES.emerald,
    parameters: [
      { param: 'Total Serum IgE & AEC', detail: 'Overall systemic sensitization & eosinophils' },
      { param: 'Complete Vegetarian Foods', detail: 'Grains, dairy, pulses, nuts, fruits & spices' },
      { param: 'Non-Veg & Seafood Panel', detail: 'Egg, chicken, fish, prawn, crab & red meats' },
      { param: 'Respiratory Inhalants', detail: 'House dust mites, cockroach & tree/grass pollens' },
      { param: 'Molds, Fungi & Pet Dander', detail: 'Aspergillus, Alternaria, cat & dog epithelia' },
      { param: 'Drug Allergy Markers', detail: 'Antibiotic, NSAID & anesthetic IgE screens' },
      { param: 'Insect Venom & Contact', detail: 'Honeybee, wasp, mosquito & natural latex' },
      { param: 'MD Pathologist Summary', detail: 'Quantitative kUA/L & Class 0–6 clinical profile' },
    ],
  },
];

export const ALLERGY_COMPARISON_ROWS: AllergyComparisonRow[] = [
  { parameter: 'Total Serum IgE & Quantitative Specific IgE (kUA/L)', veg: 'included', nonVeg: 'included', drug: 'included', advanced: 'included' },
  { parameter: 'Absolute Eosinophil Count (AEC)', veg: 'included', nonVeg: 'included', drug: 'included', advanced: 'included' },
  { parameter: 'Class 0 to Class 6 Sensitization Grading', veg: 'included', nonVeg: 'included', drug: 'included', advanced: 'included' },
  { parameter: 'Vegetarian Foods (Dairy, Grains, Pulses, Nuts, Spices)', veg: '60+ Items', nonVeg: 'Spices', drug: 'excluded', advanced: 'included' },
  { parameter: 'Egg, Poultry, Seafood & Red Meats', veg: 'excluded', nonVeg: '65+ Items', drug: 'excluded', advanced: 'included' },
  { parameter: 'Beta-Lactam, Cephalosporin & Sulfa Drugs', veg: 'excluded', nonVeg: 'excluded', drug: 'included', advanced: 'included' },
  { parameter: 'NSAIDs, Analgesics & Local Anesthetics', veg: 'excluded', nonVeg: 'excluded', drug: 'included', advanced: 'included' },
  { parameter: 'House Dust Mites, Cockroach & Pollens', veg: 'excluded', nonVeg: 'excluded', drug: 'excluded', advanced: 'included' },
  { parameter: 'Molds, Fungi & Pet Dander Epithelia', veg: 'excluded', nonVeg: 'excluded', drug: 'excluded', advanced: 'included' },
  { parameter: 'Insect Venom & Latex / Contact Allergens', veg: 'excluded', nonVeg: 'excluded', drug: 'Latex', advanced: 'included' },
  { parameter: 'MD Pathologist Verified Digital PDF Report', veg: 'included', nonVeg: 'included', drug: 'included', advanced: 'included' },
  { parameter: 'Free Home Blood Sample Collection', veg: 'included', nonVeg: 'included', drug: 'included', advanced: 'included' },
];

export const ALLERGY_PREREQUISITES: AllergyPrerequisite[] = [
  { req: 'Recommended Candidates', detail: 'Adults & children with chronic sneezing, asthma, hives, eczema, sinusitis, or suspected food/drug reactions' },
  { req: 'Test Methodology', detail: 'Quantitative Specific IgE Blood Test (Non-invasive venous blood draw — no skin pricks)' },
  { req: 'Sample Collection Time', detail: '5 minutes at our lab or via certified phlebotomist home visit' },
  { req: 'Fasting Requirement', detail: 'Fasting is NOT required; eat and drink normally before your blood draw' },
  { req: 'Antihistamine Medications', detail: 'Do NOT stop antihistamines, nasal sprays, or inhalers—blood IgE tests are unaffected by them' },
  { req: 'Age & Pregnancy Safety', detail: '100% safe for infants, children, seniors, and pregnant women with zero allergic reaction risk' },
  { req: 'Skin Condition Compatibility', detail: 'Ideal even if you have active eczema, urticaria, hives, or dermatographism' },
  { req: 'Hydration Guideline', detail: 'Drink 1–2 glasses of plain water 30 minutes prior for an easy, comfortable blood draw' },
  { req: 'Symptom Diary', detail: 'Note foods, environments, or seasons that worsen your symptoms for clinical correlation' },
  { req: 'Prior Allergy Reports', detail: 'Share previous Total IgE, AEC, or allergy panel reports if available' },
];

export const ALLERGY_PROCESS_STEPS: AllergyProcessStep[] = [
  { step: 'Step 1', title: 'Select Allergy Panel', desc: 'Choose Food Allergy Vegetarian, Non-Vegetarian Food, Drug Allergy, or Advanced Comprehensive (200+ Allergens) Panel.', iconName: 'Stethoscope' },
  { step: 'Step 2', title: 'Home Visit or Lab Walk-In', desc: 'Book a doorstep blood sample collection across Navi Mumbai, Mumbai, Thane & Pune or walk into our Sector 15 lab.', iconName: 'Home' },
  { step: 'Step 3', title: 'Quick Venous Blood Draw', desc: 'A trained phlebotomist collects a small, sterile blood sample in under 5 minutes—zero painful skin pricks.', iconName: 'Droplets' },
  { step: 'Step 4', title: 'Barcoded Cold-Chain Transit', desc: 'Samples are sealed, barcoded, and transported in temperature-controlled carriers to our NABL-aligned lab.', iconName: 'ShieldCheck' },
  { step: 'Step 5', title: 'Specific IgE Immunoassay', desc: 'Automated quantitative analyzers measure allergen-specific IgE antibodies in kUA/L against every targeted trigger.', iconName: 'FlaskConical' },
  { step: 'Step 6', title: 'Class 0–6 Grading', desc: 'Each allergen is graded from Class 0 (Negative) to Class 6 (Very High) to clearly rank trigger severity.', iconName: 'Gauge' },
  { step: 'Step 7', title: 'MD Pathologist Verification', desc: 'Our MD Pathologist reviews Total IgE, AEC, and individual allergen scores before signing off your digital report.', iconName: 'FileText' },
  { step: 'Step 8', title: 'Personalized Avoidance Plan', desc: 'Share your structured Allergy Profile report with your physician or allergist to build a diet & symptom control plan.', iconName: 'HeartHandshake' },
];

export const ALLERGY_PROCEDURE_SPECS: AllergyProcedureSpec[] = [
  { param: 'Assay Technology', detail: 'Quantitative Specific IgE Immunoassay (Serum)' },
  { param: 'Sample Required', detail: 'Single Venous Blood Sample (3–5 mL)' },
  { param: 'Collection Time', detail: 'Under 5 minutes (Home or Lab)' },
  { param: 'Fasting Required', detail: 'No — eat and drink normally' },
  { param: 'Stop Antihistamines?', detail: 'No — continue regular allergy medicines' },
  { param: 'Allergic Reaction Risk', detail: 'Zero risk (tested in-vitro outside the body)' },
  { param: 'Report Turnaround', detail: '24–48 Hrs (48–72 Hrs for Drug & 200+ Panel)' },
];

export const ALLERGY_PRE_TEST_INSTRUCTIONS: AllergyPrepChecklistItem[] = [
  { id: 'nofasting', title: 'No Fasting Required', timing: 'Eat Normally', badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-200', detail: 'You do not need to fast for an Allergy Blood Test. Enjoy your regular meals and water before sample collection.' },
  { id: 'antihistamines', title: 'Continue Regular Allergy Medicines', timing: 'Key Advantage', badgeStyle: 'bg-purple-100 text-purple-900 border-purple-200', detail: 'Unlike skin prick tests, Specific IgE blood tests are not affected by antihistamines, cetirizine, montelukast, or nasal sprays.' },
  { id: 'hydrate', title: 'Stay Well Hydrated', timing: '30 Mins Prior', badgeStyle: 'bg-sky-100 text-sky-900 border-sky-200', detail: 'Drink 1–2 glasses of water before your appointment to ensure an effortless, comfortable venous blood draw.' },
  { id: 'symptoms', title: 'List Suspected Allergy Triggers', timing: 'Clinical Context', badgeStyle: 'bg-amber-100 text-amber-900 border-amber-200', detail: 'Jot down foods, seasons, dust exposure, or skin rashes you have noticed so our team helps you pick the ideal panel.' },
  { id: 'records', title: 'Keep Past IgE Reports Handy', timing: 'Optional', badgeStyle: 'bg-indigo-100 text-indigo-900 border-indigo-200', detail: 'Share any previous Total IgE, AEC, or prescription notes for longitudinal comparison with your new Allergy Profile.' },
  { id: 'collection', title: 'Choose Home Collection or Lab Visit', timing: 'Convenient', badgeStyle: 'bg-rose-100 text-rose-900 border-rose-200', detail: 'Select free doorstep blood collection across your city or walk into our Sector 15 laboratory.' },
];

export const ALLERGY_RESULTS_GUIDE: AllergyResultClassZone[] = [
  {
    zone: 'IgE Class 0',
    title: 'Negative / Absent Sensitization',
    scoreRange: '< 0.35 kUA/L',
    riskLabel: 'No Detectable IgE Allergy',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    dotClass: 'bg-emerald-500',
    ringClass: 'border-emerald-300 ring-2 ring-emerald-200/80',
    barClass: 'from-emerald-400 to-teal-500',
    meaning: 'Specific IgE antibodies to the tested allergen are undetectable or below clinical threshold, making an IgE-mediated allergy unlikely.',
    nextStep: 'No strict elimination needed for this item. If symptoms persist, consult your doctor to evaluate non-IgE intolerances or other triggers.',
  },
  {
    zone: 'IgE Class 1 – 2',
    title: 'Low to Moderate Sensitization',
    scoreRange: '0.35 – 3.49 kUA/L',
    riskLabel: 'Mild / Moderate Trigger Potential',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    dotClass: 'bg-amber-500',
    ringClass: 'border-amber-300 ring-2 ring-amber-200/80',
    barClass: 'from-amber-400 to-orange-500',
    meaning: 'Measurable Specific IgE antibodies detected. Patients may experience mild-to-moderate rhinitis, itching, hives, or digestive discomfort upon exposure.',
    nextStep: 'Correlate with your symptom history with a physician; practice targeted exposure reduction and monitor seasonal or dietary flare-ups.',
  },
  {
    zone: 'IgE Class 3 – 6',
    title: 'High to Very High Sensitization',
    scoreRange: '≥ 3.50 kUA/L',
    riskLabel: 'Strong Clinical Allergy Trigger',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
    dotClass: 'bg-rose-500',
    ringClass: 'border-rose-300 ring-2 ring-rose-200/80',
    barClass: 'from-rose-500 to-pink-600',
    meaning: 'Elevated Specific IgE antibody levels strongly associated with active allergic symptoms such as asthma flare-ups, urticaria, or food reactions.',
    nextStep: 'Consult an allergist, pulmonologist, or dermatologist promptly for a structured avoidance plan, rescue action plan, or immunotherapy guidance.',
  },
];

export const ALLERGY_REPORT_HIGHLIGHTS: AllergyReportHighlight[] = [
  { title: '1. Specific IgE (kUA/L)', desc: 'Exact quantitative antibody value measured for every tested allergen' },
  { title: '2. Class 0–6 Grading', desc: 'Color-coded severity scale from Absent (0) to Very High (6)' },
  { title: '3. Total IgE & AEC', desc: 'Overall systemic allergic reactivity & eosinophil baseline' },
  { title: '4. MD Pathologist Sign-Off', desc: 'Verified clinical summary ready for physician or allergist review' },
];

export const ALLERGY_SAMPLE_PREVIEW_ROWS: AllergySamplePreviewRow[] = [
  { allergen: 'D. pteronyssinus (Dust Mite)', category: 'Inhalant', result: '18.40', resultCls: 'text-rose-700', igeClass: 'Class 4', status: 'High Positive', badgeCls: 'bg-rose-100 text-rose-900', rowCls: 'bg-white' },
  { allergen: 'Peanut / Groundnut', category: 'Veg Food', result: '1.85', resultCls: 'text-amber-700', igeClass: 'Class 2', status: 'Moderate', badgeCls: 'bg-amber-100 text-amber-900', rowCls: 'bg-slate-50/70' },
  { allergen: "Cow's Milk & Wheat", category: 'Veg Food', result: '0.12', resultCls: 'text-emerald-700', igeClass: 'Class 0', status: 'Negative', badgeCls: 'bg-emerald-100 text-emerald-900', rowCls: 'bg-white' },
  { allergen: 'Shrimp / Prawn', category: 'Non-Veg / Seafood', result: '6.20', resultCls: 'text-rose-700', igeClass: 'Class 3', status: 'High Positive', badgeCls: 'bg-rose-100 text-rose-900', rowCls: 'bg-slate-50/70' },
];

export const ALLERGY_BASE_FAQS: AllergyFaqItem[] = [
  {
    question: 'What is an Allergy Blood Test (Specific IgE) and how does it work?',
    answer:
      'An Allergy Blood Test measures Immunoglobulin E (IgE) antibodies in a single venous blood sample against specific food, respiratory, pet, mold, drug, or contact allergens. Unlike skin prick tests, it is performed safely in a laboratory with zero risk of triggering an allergic reaction during testing.',
  },
  {
    question: 'Do I need to stop antihistamines or fast before an Allergy Test?',
    answer:
      'No. Neither fasting nor stopping antihistamines is required for a Specific IgE Allergy Blood Test. You can eat normally and continue your regular allergy tablets, nasal sprays, or asthma inhalers without interruption.',
  },
  {
    question: 'What is the cost of an Allergy Test at Henotic Diagnostics?',
    answer:
      'At Henotic Diagnostics, the Food Allergy Vegetarian Panel is ₹7,500 (MRP ₹9,500), the Non-Vegetarian Food Panel is ₹7,500 (MRP ₹9,500), the Drug Allergy Panel is ₹7,500 (MRP ₹9,800), and the Advanced Comprehensive Allergy Panel (200+ Allergens) is ₹12,500 (MRP ₹17,500), with free home blood sample collection available.',
  },
  {
    question: 'Which Allergy Panel Test should I choose—Vegetarian, Non-Veg, Drug, or 200+ Advanced?',
    answer:
      'Choose the Food Allergy Vegetarian Panel for dairy, grain, pulse, nut, and spice triggers; the Non-Vegetarian Food Panel for egg, poultry, fish, prawn, and meat reactions; the Drug Allergy Panel for antibiotic, NSAID, and anesthetic safety screening; or the Advanced Comprehensive Allergy Panel (200+ Allergens) for complete multi-trigger evaluation.',
  },
  {
    question: 'How do I read Allergy Test Results (kUA/L and Class 0–6)?',
    answer:
      'Quantitative Specific IgE results are reported in kUA/L and graded from Class 0 to Class 6: Class 0 (< 0.35 kUA/L) indicates absent sensitization, Class 1–2 (0.35–3.49 kUA/L) indicates low-to-moderate sensitization, and Class 3–6 (≥ 3.50 kUA/L) indicates high-to-very-high sensitization that should be reviewed with your doctor.',
  },
  {
    question: 'Is an Allergy Blood Test safe for children and patients with eczema?',
    answer:
      'Yes. Because it only requires a quick blood draw and does not expose the skin to allergens, a Specific IgE blood test is completely safe for infants, young children, pregnant women, and patients with active eczema, urticaria, or sensitive skin.',
  },
  {
    question: 'How long does it take to get Allergy Testing Lab reports?',
    answer:
      'Vegetarian and Non-Vegetarian Allergy Food Panel reports are delivered digitally (WhatsApp & PDF) and in print within 24 to 48 hours. Drug Allergy Panels and Advanced 200+ Comprehensive Allergy Panels are verified by our MD Pathologist within 48 to 72 hours.',
  },
];
