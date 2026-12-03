import type { AllergyPageContent } from './types';
import { ALLERGY_BASE_FAQS, ALLERGY_HERO_SERP_IMAGE } from './panels';

const REVIEW_DATE = '2026-12-03';

const PANEL_IMAGES = {
  hero: ALLERGY_HERO_SERP_IMAGE,
  veg: 'https://cdn.henoticdiagnostics.com/Allergy/vegetarian-food-allergy-panel-henotic-diagnostics.webp',
  nonVeg: 'https://cdn.henoticdiagnostics.com/Allergy/non-vegetarian-food-allergy-panel-henotic-diagnostics.webp',
  drug: 'https://cdn.henoticdiagnostics.com/Allergy/drug-allergy-testing-allergy-blood-test-laboratory-henotic-diagnostics.webp',
  comp: 'https://cdn.henoticdiagnostics.com/Allergy/comprehensive-food-allergy-test-henotic-diagnostics.webp',
  lab: 'https://cdn.henoticdiagnostics.com/Allergy/modern-henotic-diagnostics-laboratory-mobile-with-bg.webp',
  team: 'https://cdn.henoticdiagnostics.com/Allergy/modern-diagnostic-laboratory-team-1-mobile-with-bg.webp',
};

/**
 * 12 Deeply Differentiated Allergy Testing & Specific IgE Authority Pages.
 * Each page targets a distinct search intent (general testing, blood assay, pricing/cost,
 * near-me pickup, lab accreditation, profiles/panels, 200+ comprehensive, screening, diagnosis).
 */
export const STATIC_ALLERGY_PAGES: AllergyPageContent[] = [
  {
    slug: 'allergy-test',
    keyword: 'Allergy Test',
    secondaryKeywords: [
      'specific IgE blood test',
      'food and respiratory allergy panel',
      'allergy test in Navi Mumbai',
      'total IgE and eosinophil test',
    ],
    metaTitle: 'Allergy Test | Specific IgE Panels ₹{minPrice} – Henotic',
    metaDescription:
      'Book NABL-aligned Allergy Test blood panels from ₹{minPrice} to ₹{compPrice} at Henotic Diagnostics. Screens 200+ food, dust, pollen & drug triggers with free home collection.',
    h1: 'Allergy Test & Specific IgE Blood Panels',
    heroSubtitle:
      'Quantitative Specific IgE blood testing for 200+ food, respiratory, drug & environmental triggers. Zero skin pricks, no fasting needed, and free doorstep collection.',
    eyebrow: 'NABL-Aligned Specific IgE Immunology',
    intro:
      'Discover exact allergy triggers from a single 5-minute venous blood draw at Henotic Diagnostics. Our automated Specific IgE immunoassays screen vegetarian foods, seafood, antibiotics, house dust mites, pollens, and pet dander safely without stopping antihistamines.',
    quickAnswer:
      'An Allergy Test at Henotic Diagnostics measures quantitative Specific IgE antibodies (kUA/L, Class 0–6) from one venous blood sample starting at ₹{minPrice} (200+ Comprehensive Panel ₹{compPrice}). No fasting or antihistamine pause is needed, skin prick reactions are completely avoided, free home collection is included, and MD-verified PDF reports arrive within 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.hero,
      alt: 'Allergy Test Specific IgE Blood Panel at Henotic Diagnostics',
      caption: 'Quantitative Specific IgE Allergy Test covering 200+ food, dust, pollen & drug allergens.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Patients with persistent morning sneezing, blocked nose, watery eyes, or seasonal sinus headaches',
      'Adults and children experiencing recurring urticaria hives, eczema flares, or unexplained skin rashes',
      'Individuals noticing bloating, cramps, or throat itching after dairy, wheat, nuts, egg, or seafood',
      'Asthma patients needing trigger clarity across dust mites, molds, cockroach, or pet dander',
      'Surgical or dental candidates seeking safe in-vitro antibiotic, NSAID, and anesthetic IgE checks',
    ],
    sections: [
      {
        heading: 'How Quantitative Specific IgE Allergy Testing Outperforms Skin Pricks',
        body: 'Traditional skin prick tests expose irritated skin to live allergens and force patients to stop antihistamines for 5–7 days. Our Specific IgE Allergy Test runs safely outside the body using barcoded venous serum, making it safe for young children, active eczema or dermatographism patients, and pregnant women—even while continuing cetirizine, montelukast, or steroid inhalers.',
      },
      {
        heading: 'Choosing Between Food, Drug & 200+ Comprehensive Allergy Panels',
        body: 'Henotic Diagnostics structures four targeted panels: Food Allergy Vegetarian Panel (₹{vegPrice}, 60+ items), Non-Vegetarian Food Panel (₹{nonVegPrice}, 65+ egg, fish & shellfish allergens), Drug Allergy Panel (₹{drugPrice}, 40+ antibiotics & analgesics), and our flagship 200+ Advanced Comprehensive Panel (₹{compPrice}) uniting foods, respiratory inhalants, molds, pets, drugs & venoms.',
      },
    ],
    faqs: [
      {
        question: 'Does an Allergy Test require stopping cetirizine or stopping asthma inhalers?',
        answer:
          'No. Because Henotic Diagnostics performs a quantitative serum Specific IgE blood Allergy Test rather than a skin prick challenge, circulating antihistamines, nasal sprays, and bronchodilators do not suppress antibody measurement.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-testing',
      'allergy-blood-test',
      'allergy-test-cost',
      'comprehensive-allergy-test',
      'allergy-test-near-me',
      'allergy-panel-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-testing',
    keyword: 'Allergy Testing',
    secondaryKeywords: [
      'clinical allergy testing',
      'pediatric allergy testing',
      'food & respiratory allergy testing',
      'IgE immunoassay testing',
    ],
    metaTitle: 'Allergy Testing | Painless Blood IgE From ₹{minPrice}',
    metaDescription:
      'Safe in-vitro Allergy Testing starting at ₹{minPrice} across Veg Foods, Seafood, Drugs & 200+ Allergens. No skin pricks, free doorstep blood draw & MD Pathologist review.',
    h1: 'Clinical Allergy Testing Without Skin Pricks',
    heroSubtitle:
      'In-vitro quantitative Allergy Testing engineered for children, adults, and eczema patients—pinpointing respiratory, dietary, and drug sensitivities in a single blood draw.',
    eyebrow: 'Zero-Risk In-Vitro Allergy Diagnostics',
    intro:
      'Modern Allergy Testing eliminates uncomfortable forearm scratches and severe anaphylaxis risks. Through automated serum immunoassay calibration, Henotic Diagnostics detects low-to-very-high Class 0–6 sensitization across Indian diets, coastal humidity molds, dust mites, and clinical drugs.',
    quickAnswer:
      'Allergy Testing at Henotic Diagnostics uses in-vitro Specific IgE blood analysis from ₹{minPrice} instead of skin scratches, guaranteeing zero risk of allergic reaction during testing. Children, pregnant women, and chronic urticaria patients can test without fasting or stopping antihistamines, receiving MD-signed Class 0–6 severity reports within 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.comp,
      alt: 'Comprehensive Clinical Allergy Testing Laboratory at Henotic Diagnostics',
      caption: 'Safe in-vitro Allergy Testing with automated Specific IgE Class 0–6 grading.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Children over 1 year with recurring cough, wheezing, eczema, or suspected milk/egg intolerance',
      'Patients with dermatographism or widespread rashes who are ineligible for skin prick tests',
      'Adults unable to tolerate a week-long antihistamine washout before visiting a clinic',
      'Residents experiencing monsoon mold, coastal humidity, or urban pollen flare-ups',
    ],
    sections: [
      {
        heading: 'Why Pediatricians & Dermatologists Prefer Blood-Based Allergy Testing',
        body: 'In young children and patients with active atopic dermatitis, skin reactivity testing often produces false positives or intense localized itching. Blood-based Specific IgE Allergy Testing requires only one gentle vacuum-assisted phlebotomy draw—either at home or at our clinic—and delivers exact kUA/L values independent of skin inflammation.',
      },
      {
        heading: 'End-to-End Cold-Chain Accuracy & Dual Quality Controls',
        body: 'Every allergy vial collected during a home visit or walk-in appointment is barcoded immediately, maintained inside calibrated insulated carriers, and processed on ISO 15189 quality-controlled immunoassay analyzers under Dr. Rajesh Kulkarni and Dr. Ananya Deshmukh’s clinical protocols.',
      },
    ],
    faqs: [
      {
        question: 'Is blood-based Allergy Testing more comfortable for toddlers and elderly patients?',
        answer:
          'Yes. Instead of 40 to 60 separate skin pricks on the arm or back, blood Allergy Testing takes a single 5-minute draw from one small tube and analyzes up to 200+ allergens simultaneously.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test',
      'allergy-blood-test',
      'allergy-testing-lab',
      'allergy-screening-test',
      'allergy-diagnosis-test',
      'comprehensive-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-blood-test',
    keyword: 'Allergy Blood Test',
    secondaryKeywords: [
      'specific IgE allergy blood test',
      'serum IgE test',
      'food allergy blood test',
      'blood test for skin & dust allergy',
    ],
    metaTitle: 'Allergy Blood Test | Specific IgE kUA/L From ₹{minPrice}',
    metaDescription:
      'Get a quantitative Allergy Blood Test (Specific IgE + Total IgE & AEC) from ₹{minPrice}. Screens 60+ Veg, 65+ Non-Veg, 40+ Drug or 200+ allergens with home collection.',
    h1: 'Allergy Blood Test (Specific IgE & Total IgE)',
    heroSubtitle:
      'One 3–5 mL venous blood draw quantifies Specific IgE (kUA/L), Total Serum IgE, and Absolute Eosinophil Count across up to 200+ clinical allergens.',
    eyebrow: 'Quantitative Serum Specific IgE Assay',
    intro:
      'An Allergy Blood Test directly measures allergen-specific Immunoglobulin E antibodies circulating in your serum without exposing your skin or airways to triggers. You receive objective kUA/L scores, Class 0–6 grades, Total IgE, and AEC metrics in one physician-ready PDF.',
    quickAnswer:
      'An Allergy Blood Test at Henotic Diagnostics checks Total Serum IgE, Absolute Eosinophil Count (AEC), and quantitative Specific IgE (kUA/L) across 40+ to 200+ allergens starting at ₹{minPrice}. Fasting is unnecessary, regular allergy medicines can continue, and free doorstep sample pickup delivers MD-verified results in 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.veg,
      alt: 'Quantitative Specific IgE Allergy Blood Test Panel at Henotic Diagnostics',
      caption: 'Serum Specific IgE Allergy Blood Test requiring only 3–5 mL venous blood.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-COMP200', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Patients already taking daily cetirizine, fexofenadine, levocetirizine, or steroid nasal sprays',
      'People wanting exact numerical kUA/L antibody tracking alongside Total Serum IgE & AEC',
      'Individuals with severe prior food or drug reactions where live re-exposure is unsafe',
      'Busy professionals and seniors preferring free doorstep phlebotomy over clinic travel',
    ],
    sections: [
      {
        heading: 'What Biomarkers Are Measured Inside Every Allergy Blood Test',
        body: 'Rather than giving a vague yes/no result, every panel combines three diagnostic layers: Total Serum IgE (global allergic burden), Absolute Eosinophil Count (allergic white-cell elevation), and quantitative Specific IgE in kUA/L per allergen—mapped clearly to Class 0 (Absent) through Class 6 (Very High).',
      },
      {
        heading: 'Vegetarian, Non-Vegetarian, Drug & 200+ Blood Panels Available',
        body: 'Pick targeted blood coverage tailored to your symptoms: Vegetarian Foods (₹{vegPrice}), Egg/Poultry/Seafood & Meat (₹{nonVegPrice}), Antibiotics & NSAIDs (₹{drugPrice}), or our complete 200+ Allergen Profile (₹{compPrice}) covering respiratory pollens, dust mites, pets, molds, and foods.',
      },
    ],
    faqs: [
      {
        question: 'How much blood is drawn for an Allergy Blood Test covering 200+ allergens?',
        answer:
          'Only a single standard 3–5 mL venous blood tube (about one teaspoon) is collected via a gentle vacuum butterfly needle, even for the full 200+ Advanced Comprehensive Allergy Panel.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test',
      'allergy-profile-test',
      'allergy-panel-test',
      'allergy-test-cost',
      'comprehensive-allergy-test',
      'allergy-diagnosis-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-test-cost',
    keyword: 'Allergy Test Cost',
    secondaryKeywords: [
      'food allergy test cost',
      '200 allergen test cost',
      'comprehensive allergy panel price',
      'drug allergy test cost',
    ],
    metaTitle: 'Allergy Test Cost | ₹{minPrice}–₹{compPrice} Transparent',
    metaDescription:
      'Compare exact Allergy Test Cost at Henotic Diagnostics: Veg/Non-Veg/Drug Panels ₹{minPrice} (Save ₹2,000+) & 200+ Comprehensive ₹{compPrice} with free home blood collection.',
    h1: 'Allergy Test Cost & Package Rates',
    heroSubtitle:
      'Upfront, all-inclusive Specific IgE tariffs with up to {maxDiscount} off MRP—zero hidden home collection fees, phlebotomy surcharges, or MD reporting costs.',
    eyebrow: 'Transparent Tariff Guide • Up to {maxDiscount} Off',
    intro:
      'Checking Allergy Test Cost before booking protects you from surprise lab add-ons for Total IgE, phlebotomy visits, or digital PDFs. At Henotic Diagnostics, every rupee is itemized across Veg Food (₹{vegPrice}), Non-Veg Food (₹{nonVegPrice}), Drug (₹{drugPrice}), and 200+ Comprehensive (₹{compPrice}) profiles.',
    quickAnswer:
      'Allergy Test Cost at Henotic Diagnostics starts at ₹{minPrice} (MRP ₹9,500) for the 60+ Vegetarian Food Panel, 65+ Non-Vegetarian Food Panel (₹{nonVegPrice}), or 40+ Drug Panel (₹{drugPrice}, MRP ₹9,800), and ₹{compPrice} (MRP ₹17,500) for the 200+ Comprehensive Panel. Free home blood collection and MD Pathologist reporting are included.',
    primaryImage: {
      url: PANEL_IMAGES.comp,
      alt: 'Transparent Allergy Test Cost Comparison at Henotic Diagnostics',
      caption: 'All-inclusive Allergy Test Cost from ₹7,500 to ₹12,500 with free home pickup.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG', 'ALLERGY-COMP200'],
    whoShouldBook: [
      'Patients comparing cost per allergen across standalone Total IgE vs 60+ and 200+ panels',
      'Families looking for transparent rates without separate home-visit or digital report charges',
      'Clinicians prescribing cost-effective multi-trigger screening for chronic asthma or eczema',
    ],
    sections: [
      {
        heading: 'Itemized Allergy Test Cost Breakdown: ₹7,500 vs ₹12,500 Panels',
        body: 'Single-allergen IgE assays often cost ₹900–₹1,400 per trigger. By bundling into structured panels, our ₹7,500 Vegetarian (60+ allergens ≈ ₹125/trigger), Non-Vegetarian (65+ allergens), and Drug (40+ markers) tiers cut diagnostic spend drastically, while the ₹12,500 Advanced Comprehensive Panel brings cost down to roughly ₹62 per allergen across 200+ triggers.',
      },
      {
        heading: 'What Is Included Free Inside Every Allergy Package Tariff',
        body: 'All four Allergy Test tiers include Total Serum IgE, Absolute Eosinophil Count (AEC), Class 0–6 quantitative grading, barcoded cold-chain transport, NABL/ISO quality verification by MD Pathologists, WhatsApp PDF delivery, and free doorstep sample collection across covered cities.',
      },
    ],
    faqs: [
      {
        question: 'Are there any extra home collection or MD reporting fees beyond the quoted Allergy Test Cost?',
        answer:
          'No. The offer prices of ₹7,500 (Veg, Non-Veg, or Drug Panel) and ₹12,500 (200+ Comprehensive Panel) are completely all-inclusive, covering doorstep blood draw, Total IgE + AEC, Specific IgE assays, and MD-verified digital PDFs.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test-price',
      'allergy-test',
      'allergy-panel-test',
      'comprehensive-allergy-test',
      'allergy-blood-test',
      'allergy-test-near-me',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-test-price',
    keyword: 'Allergy Test Price',
    secondaryKeywords: [
      'allergy panel test price',
      'specific IgE test price',
      'food allergy blood test price',
      'allergy profile price list',
    ],
    metaTitle: 'Allergy Test Price | ₹{minPrice}–₹{compPrice} Package List',
    metaDescription:
      'View verified Allergy Test Price list: Veg & Non-Veg Food Panels ₹{minPrice}, Drug Allergy ₹{drugPrice} & 200+ Comprehensive ₹{compPrice} (save up to ₹5,000) + home draw.',
    h1: 'Allergy Test Price List & Value Guide',
    heroSubtitle:
      'Live discounted package tariffs across Vegetarian, Non-Vegetarian, Drug, and 200+ Allergen Profiles—saving ₹2,000 to ₹5,000 off standard laboratory MRPs.',
    eyebrow: 'Verified Allergy Package Price List',
    intro:
      'Compare every Allergy Test Price tier side by side before choosing your diagnostic workup. Each Henotic Diagnostics panel bundles quantitative kUA/L immunoassay testing, Total IgE, and eosinophil counts under discounted direct-patient pricing.',
    quickAnswer:
      'Allergy Test Price at Henotic Diagnostics is ₹{vegPrice} (MRP ₹9,500, Save ₹2,000) for Vegetarian 60+ Food Panel, ₹{nonVegPrice} (MRP ₹9,500) for Non-Veg 65+ Food Panel, ₹{drugPrice} (MRP ₹9,800, Save ₹2,300) for 40+ Drug Panel, and ₹{compPrice} (MRP ₹17,500, Save ₹5,000) for the 200+ Comprehensive Allergy Profile.',
    primaryImage: {
      url: PANEL_IMAGES.drug,
      alt: 'Allergy Test Price List for Food, Drug and Comprehensive IgE Panels',
      caption: 'Save 21% to 29% on verified Allergy Test Price packages at Henotic Diagnostics.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-VEG', 'ALLERGY-DRUG', 'ALLERGY-NONVEG', 'ALLERGY-COMP200'],
    whoShouldBook: [
      'Patients searching for upfront Veg vs Non-Veg vs 200+ Allergy Test Price comparisons',
      'Pre-operative patients pricing antibiotic and anesthetic drug hypersensitivity screening',
      'Individuals upgrading from basic single-allergen tests to broad preventive coverage',
    ],
    sections: [
      {
        heading: 'How to Maximize Value Across Vegetarian, Non-Veg, Drug & 200+ Prices',
        body: 'If your reactions follow strictly vegetarian meals—such as paneer, wheat, peanut, or spices—our ₹{vegPrice} Veg Panel offers targeted precision. If symptoms span asthma, dust mites, seafood, and medications together, upgrading to the ₹{compPrice} Comprehensive 200+ Panel gives four times the clinical coverage for less than twice the price.',
      },
      {
        heading: 'Zero Surge Pricing for Morning or Weekend Home Blood Draws',
        body: 'Unlike aggregator apps that tack on convenience or peak-hour slot surcharges, Henotic Diagnostics locks the exact quoted Allergy Test Price 7 days a week across both clinic walk-ins and home visits.',
      },
    ],
    faqs: [
      {
        question: 'Why does the Advanced Comprehensive 200+ Panel give the lowest per-allergen Allergy Test Price?',
        answer:
          'At ₹12,500 (₹5,000 off MRP ₹17,500), the 200+ Comprehensive Allergy Panel includes vegetarian foods, seafood/meats, dust mites, pollens, molds, pet dander, drugs, and insect venoms—reducing effective cost to ~₹62 per trigger.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test-cost',
      'allergy-test',
      'allergy-panel-test',
      'comprehensive-allergy-test',
      'allergy-testing-lab',
      'allergy-test-near-me',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-test-near-me',
    keyword: 'Allergy Test Near Me',
    secondaryKeywords: [
      'allergy testing center near me',
      'home collection allergy test',
      'food allergy test near me',
      'allergy blood test near me',
    ],
    metaTitle: 'Allergy Test Near Me | Free Home Pickup & Walk-In Lab',
    metaDescription:
      'Find an NABL-aligned Allergy Test Near Me with free doorstep blood sample collection across Navi Mumbai, Mumbai, Thane & Pune or walk-in at Sector 15 Kharghar. From ₹{minPrice}.',
    h1: 'Allergy Test Near Me — Home Visit & Lab',
    heroSubtitle:
      'Doorstep certified phlebotomy in 45–90 mins across Navi Mumbai, Mumbai, Thane & Pune plus express walk-in blood draws at Sector 15, Kharghar.',
    eyebrow: 'Hyper-Local Home Pickup & Sector 15 Flagship',
    intro:
      'Searching for an Allergy Test Near Me no longer means sitting in hospital queues. Henotic Diagnostics dispatches barcoded home collection phlebotomists to your residence or office—and welcomes walk-in patients 7 days a week at Millennium Empire Business Park, Sector 15, Kharghar.',
    quickAnswer:
      'Get an Allergy Test Near Me at Henotic Diagnostics (Sector 15, Kharghar) or schedule free doorstep blood collection across Navi Mumbai, Mumbai, Thane, and Pune. Panels start at ₹{minPrice}, require zero fasting or antihistamine breaks, and deliver Class 0–6 Specific IgE PDF reports in 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.team,
      alt: 'Allergy Test Near Me Doorstep Phlebotomy Team at Henotic Diagnostics',
      caption: 'Certified phlebotomists offering free home blood sample pickup & walk-in care.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Residents wanting a gentle pediatric or senior blood draw in the comfort of home',
      'Working commuters seeking 7 AM early-morning slots before office hours',
      'Patients across Kharghar, Panvel, Vashi, Thane, South Mumbai & Pune hubs seeking local access',
    ],
    sections: [
      {
        heading: 'Rapid Barcoded Home Collection vs Kharghar Flagship Walk-In',
        body: 'Whether you prefer an early-morning home visit before breakfast or a quick 5-minute walk-in off D Mart Road in Sector 15 Kharghar, every sample receives tamper-evident barcoding and temperature-stabilized transit straight to our automated Specific IgE analyzers.',
      },
      {
        heading: 'Same-City Regional Coordination Across MMR & Pune Corridors',
        body: 'Our coordinated collection network spans Navi Mumbai, Panvel, Thane, Central & Western Mumbai suburbs, South Mumbai, Raigad, and Pune—ensuring identical NABL/ISO laboratory calibration regardless of which neighborhood you book from.',
      },
    ],
    faqs: [
      {
        question: 'How fast can a technician arrive for an Allergy Test Near Me home visit?',
        answer:
          'Morning and evening doorstep phlebotomy slots are available daily, with rapid arrival windows (often within 45–90 minutes in core Kharghar/Navi Mumbai corridors) and scheduled next-day early morning visits across Mumbai, Thane & Pune.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-testing-lab',
      'allergy-test',
      'allergy-blood-test',
      'allergy-test-cost',
      'comprehensive-allergy-test',
      'allergy-screening-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-testing-lab',
    keyword: 'Allergy Testing Lab',
    secondaryKeywords: [
      'NABL accredited allergy lab',
      'immunology allergy testing lab',
      'food & drug allergy laboratory',
      'ISO 15189 allergy lab',
    ],
    metaTitle: 'Allergy Testing Lab | NABL & ISO 15189 Immunology',
    metaDescription:
      'Visit Henotic Diagnostics — an NABL, CAP-aligned & ISO 15189 Allergy Testing Lab with automated Specific IgE kUA/L analyzers, MD Pathologist sign-off & 200+ allergen coverage.',
    h1: 'NABL-Aligned Allergy Testing Lab',
    heroSubtitle:
      'Automated quantitative immunoassay processing, dual-level daily quality control, and MD Pathologist sign-off under strict ISO 15189 laboratory governance.',
    eyebrow: 'ISO 15189 & CAP-Standard Immunology Wing',
    intro:
      'Accuracy in allergy care depends directly on the Allergy Testing Lab processing your serum. Henotic Diagnostics enforces strict pre-analytical cold-chain control, automated kUA/L chemiluminescent/enzyme immunoassays, and multi-tier QC validation under Chief Pathologist Dr. Rajesh Kulkarni.',
    quickAnswer:
      'Henotic Diagnostics is an NABL-aligned, ISO 15189 quality-governed Allergy Testing Lab using automated Specific IgE immunoassay analyzers for reproducible kUA/L Class 0–6 scoring. Every Vegetarian (₹{vegPrice}), Non-Veg (₹{nonVegPrice}), Drug (₹{drugPrice}), and 200+ Comprehensive (₹{compPrice}) sample receives dual QC checks and MD Pathologist sign-off.',
    primaryImage: {
      url: PANEL_IMAGES.lab,
      alt: 'NABL Accredited Allergy Testing Lab at Henotic Diagnostics',
      caption: 'Automated ISO 15189 Specific IgE Allergy Testing Lab at Sector 15 Kharghar.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-DRUG', 'ALLERGY-VEG', 'ALLERGY-NONVEG'],
    whoShouldBook: [
      'Patients seeking verifiable NABL & ISO 15189 accredited immunoassay precision',
      'Pulmonologists, pediatricians, and dermatologists referring cases for quantitative Class 0–6 scores',
      'Patients re-testing borderline IgE sensitivities who need reproducible kUA/L calibration',
    ],
    sections: [
      {
        heading: 'Zero Cross-Contamination Automated Serum Handling & Barcoding',
        body: 'Automated primary-tube barcoding pairs patient demographics directly with analyzer pipetting robotics—eliminating manual transcription errors and ensuring traceable quality control from phlebotomy draw through digital PDF generation.',
      },
      {
        heading: 'Senior Pulmonology & MD Pathology Dual Clinical Review',
        body: 'Every allergy profile processed in our immunology lab aligns to standards co-developed by MD Pathologist Dr. Rajesh Kulkarni and Allergy Specialist Dr. Ananya Deshmukh, giving your treating physician actionable Class 0–6 thresholds.',
      },
    ],
    faqs: [
      {
        question: 'What quality certifications govern your Allergy Testing Lab?',
        answer:
          'Our immunology and clinical pathology workflows follow NABL (ISO 15189) calibration protocols, CAP quality benchmarks, daily internal quality controls, and verified MD Pathologist signatory review before releasing every PDF report.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test',
      'allergy-testing',
      'allergy-test-near-me',
      'allergy-diagnosis-test',
      'allergy-profile-test',
      'comprehensive-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-profile-test',
    keyword: 'Allergy Profile Test',
    secondaryKeywords: [
      'total IgE and specific IgE profile',
      'comprehensive allergy profile',
      'food allergy profile test',
      'respiratory allergy profile',
    ],
    metaTitle: 'Allergy Profile Test | Total IgE, AEC & 200+ Triggers',
    metaDescription:
      'Complete Allergy Profile Test combining Total Serum IgE, AEC & Specific IgE Class 0–6 scoring across Veg, Non-Veg, Drug & 200+ Comprehensive profiles from ₹{minPrice}.',
    h1: 'Allergy Profile Test (Total IgE, AEC & 200+)',
    heroSubtitle:
      'Structured multi-category profiles measuring systemic Total IgE, eosinophil counts, and allergen-by-allergen Class 0–6 antibody scores.',
    eyebrow: 'Complete Multi-Biomarker Allergy Profiling',
    intro:
      'Because most patients react to more than a single isolated trigger—such as house dust mites plus milk or shellfish cross-reactivity—a full Allergy Profile Test evaluates systemic biomarkers (Total IgE + AEC) alongside curated allergen groups in one unified report.',
    quickAnswer:
      'An Allergy Profile Test at Henotic Diagnostics pairs Total Serum IgE and Absolute Eosinophil Count (AEC) with quantitative Specific IgE across 40+ to 200+ triggers starting at ₹{minPrice}. Available in Vegetarian, Non-Vegetarian, Drug, and 200+ Comprehensive profiles (₹{compPrice}) with free home collection and 24–72 hour MD-signed reports.',
    primaryImage: {
      url: PANEL_IMAGES.nonVeg,
      alt: 'Allergy Profile Test Multi-Allergen Serum Assessment at Henotic Diagnostics',
      caption: 'Structured Allergy Profile Test combining Total IgE, AEC & Specific IgE Class 0–6.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Patients with elevated Total IgE (>100–500 IU/mL) needing to identify exact culprit allergens',
      'Individuals with overlapping food bloating, eczema, and seasonal respiratory sneezing',
      'Doctors evaluating cross-reactivity (e.g., dust mite–shellfish tropomyosin or birch–nut)',
    ],
    sections: [
      {
        heading: 'Why Total IgE Alone Is Incomplete Without a Specific Allergy Profile Test',
        body: 'A standalone Total Serum IgE test only tells you that your immune system is hyper-reactive—never telling you whether to avoid dust mites, cow’s milk, peanuts, or cephalosporins. Adding an itemized Allergy Profile Test pinpoints the exact offending proteins so you avoid unnecessary food restrictions.',
      },
      {
        heading: 'Mapping Food, Inhalant, Drug & Venom Cross-Reactivity Safely',
        body: 'Shared protein families such as tropomyosin (in house dust mites and shrimp/crab) or profilins (in pollens, fruits, and nuts) frequently cause confusing symptoms. Our comprehensive profiles test related clusters side by side with clear Class 0–6 severity.',
      },
    ],
    faqs: [
      {
        question: 'Can my Allergy Profile Test explain why Total IgE is high even when I feel fine indoors?',
        answer:
          'Yes. Total Serum IgE reflects overall allergic activity, while the Specific IgE breakdown inside our Allergy Profile Test reveals hidden sub-clinical or dietary triggers such as wheat, nuts, pets, or workplace dust.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-panel-test',
      'comprehensive-allergy-test',
      'allergy-blood-test',
      'allergy-test',
      'allergy-diagnosis-test',
      'allergy-test-price',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-panel-test',
    keyword: 'Allergy Panel Test',
    secondaryKeywords: [
      'vegetarian food allergy panel',
      'non-veg seafood allergy panel',
      'drug allergy panel test',
      '200+ allergy panel',
    ],
    metaTitle: 'Allergy Panel Test | Compare Veg, Non-Veg, Drug & 200+',
    metaDescription:
      'Compare 4 specialized Allergy Panel Test tiers at Henotic Diagnostics: Vegetarian 60+ (₹{vegPrice}), Non-Veg 65+ (₹{nonVegPrice}), Drug 40+ (₹{drugPrice}) & 200+ Panel (₹{compPrice}).',
    h1: 'Allergy Panel Test — Compare All 4 Tiers',
    heroSubtitle:
      'Dietary, medication, and full-spectrum Allergy Panel Test options designed for pinpoint accuracy across vegetarian Indian kitchens, seafood, drugs, and respiratory triggers.',
    eyebrow: '4 Specialized Clinical Allergy Panels',
    intro:
      'Choosing the right Allergy Panel Test avoids paying for irrelevant allergens while guaranteeing every plausible trigger is covered. Inspect all four specialized panels side by side—from Vegetarian and Non-Vegetarian food panels to Drug safety and 200+ Comprehensive screening.',
    quickAnswer:
      'Henotic Diagnostics offers four specialized Allergy Panel Test options: Vegetarian Food Panel (60+ allergens, ₹{vegPrice}), Non-Vegetarian Food Panel (65+ egg, poultry & seafood allergens, ₹{nonVegPrice}), Drug Allergy Panel (40+ antibiotics & NSAIDs, ₹{drugPrice}), and Advanced Comprehensive Panel (200+ allergens, ₹{compPrice}) with home blood draw.',
    primaryImage: {
      url: PANEL_IMAGES.veg,
      alt: 'Compare 4 Specialized Allergy Panel Test Packages at Henotic Diagnostics',
      caption: 'Four targeted Allergy Panel Test tiers: Veg Food, Non-Veg Food, Drug & 200+.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG', 'ALLERGY-COMP200'],
    whoShouldBook: [
      'Vegetarian households screening milk, casein, wheat, gluten, lentils, nuts & spices',
      'Non-vegetarian & seafood lovers checking prawn, crab, egg, chicken & fish triggers',
      'Surgical, dental, or chronic-pain patients checking penicillin, sulfa & NSAID safety',
      'Allergy sufferers wanting combined food, inhalant, mold, pet & drug coverage',
    ],
    sections: [
      {
        heading: 'Diet-First Panel Selection: Vegetarian vs Non-Vegetarian Panels',
        body: 'Rather than forcing every patient into an identical Western panel, our Vegetarian Food Panel emphasizes Indian staples—chickpea, urad/moong lentils, paneer, curd, mustard, sesame, almond, and tomato—while our Non-Vegetarian Panel deeply covers crustacean shellfish, regional marine/river fish, egg white/yolk, poultry, and gelatin.',
      },
      {
        heading: 'Dedicated Drug Hypersensitivity Panel vs Broad 200+ Panel',
        body: 'If your primary concern is medication swelling or antibiotic rashes prior to dental or surgical treatment, the 40+ Drug Allergy Panel gives focused beta-lactam, cephalosporin, NSAID, lidocaine, and latex safety coverage safely in-vitro.',
      },
    ],
    faqs: [
      {
        question: 'Can your medical desk help me decide which Allergy Panel Test fits my symptoms?',
        answer:
          'Yes. Call 08879327184 or send a quick message via our booking modal with your main symptoms and dietary habits—our phlebotomy and clinical coordination desk will guide you to the most cost-effective panel.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-profile-test',
      'comprehensive-allergy-test',
      'allergy-test-cost',
      'allergy-test-price',
      'allergy-test',
      'allergy-blood-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'comprehensive-allergy-test',
    keyword: 'Comprehensive Allergy Test',
    secondaryKeywords: [
      '200+ allergy test panel',
      'full body allergy test',
      'food and inhalant allergy test',
      'complete allergy panel 200 allergens',
    ],
    metaTitle: 'Comprehensive Allergy Test (200+ Allergens) | ₹{compPrice}',
    metaDescription:
      'Book our 200+ Comprehensive Allergy Test at ₹{compPrice} (Save ₹5,000 off MRP ₹17,500). Covers Veg/Non-Veg foods, dust mites, pollens, molds, pets, drugs & venoms.',
    h1: 'Comprehensive Allergy Test (200+ Allergens)',
    heroSubtitle:
      'Our gold-standard 200+ Allergens Specific IgE workup uniting Vegetarian & Non-Veg Foods, Dust Mites, Pollens, Molds, Pet Dander, Drugs & Insect Venoms.',
    eyebrow: 'Gold Standard • 200+ Allergens • 29% Off',
    intro:
      'When chronic sneezing, hives, eczema, or digestive flare-ups defy simple elimination diets, a Comprehensive Allergy Test eliminates guesswork in one pass. Evaluate 200+ dietary, respiratory, contact, medication, and venom allergens together from a single gentle blood draw.',
    quickAnswer:
      'The Comprehensive Allergy Test (Advanced Comprehensive Panel) at Henotic Diagnostics screens 200+ allergens—covering Veg & Non-Veg foods, dust mites, tree/grass pollens, molds, cat/dog dander, antibiotics, NSAIDs, and insect venoms—for ₹{compPrice} (MRP ₹17,500, Save ₹5,000). Includes Total IgE, AEC, free home collection & 48–72 hr MD PDF.',
    primaryImage: {
      url: PANEL_IMAGES.comp,
      alt: '200+ Comprehensive Allergy Test Panel at Henotic Diagnostics',
      caption: 'Full-spectrum 200+ Comprehensive Allergy Test spanning food, respiratory & drug IgE.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Patients with chronic allergic asthma, perennial rhinitis, or refractory sinusitis',
      'Individuals experiencing unexplained whole-body urticaria, angioedema, or severe eczema',
      'Patients whose symptoms shift across food, indoor dust, seasonal air & outdoor bites',
      'Anyone seeking single-draw exhaustive clarity rather than staggered repeat blood tests',
    ],
    sections: [
      {
        heading: 'All 6 Major Allergen Families Inside One 200+ Comprehensive Profile',
        body: 'In a single serum run, our Advanced Comprehensive Panel analyzes: (1) Vegetarian Cereals, Dairy, Nuts, Legumes & Spices; (2) Egg, Poultry, Crustaceans, Fish & Meats; (3) House Dust Mites (D. pteronyssinus & D. farinae), Cockroach & Regional Pollens; (4) Aspergillus & Alternaria Molds + Cat/Dog Epithelia; (5) Key Antibiotics & NSAIDs; and (6) Honeybee, Wasp, Mosquito & Latex allergens.',
      },
      {
        heading: 'Actionable Structured Class 0–6 Report for Allergists & Dietitians',
        body: 'Instead of overwhelming raw lists, positive and negative triggers are grouped cleanly by category and ranked from Class 0 to Class 6 (kUA/L) alongside Total Serum IgE and Absolute Eosinophil Count for immediate dietary and environmental planning.',
      },
    ],
    faqs: [
      {
        question: 'Who benefits most from the 200+ Comprehensive Allergy Test vs smaller food panels?',
        answer:
          'Patients with mixed symptoms—such as sneezing plus hives, or eczema paired with seasonal wheezing—benefit most from the 200+ Comprehensive Allergy Test because it checks environmental dust, pollens, pets, molds, foods, and drugs together for ₹12,500.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test',
      'allergy-profile-test',
      'allergy-panel-test',
      'allergy-test-cost',
      'allergy-diagnosis-test',
      'allergy-blood-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-screening-test',
    keyword: 'Allergy Screening Test',
    secondaryKeywords: [
      'preventive allergy screening',
      'child allergy screening test',
      'pre-surgical allergy screen',
      'early allergy blood screening',
    ],
    metaTitle: 'Allergy Screening Test | Safe Pediatric & Adult ₹{minPrice}',
    metaDescription:
      'Early Allergy Screening Test from ₹{minPrice} for recurring sneezing, hives, eczema, food reactions & pre-surgical medication safety. Zero skin pricks + free home collection.',
    h1: 'Preventive & Pediatric Allergy Screening Test',
    heroSubtitle:
      'Safe early-detection Specific IgE screening for children, expecting mothers, asthma-prone adults, and pre-surgical medication clearance.',
    eyebrow: 'Preventive & Pediatric-Safe IgE Screening',
    intro:
      'Don’t wait for mild seasonal coughs or intermittent rashes to escalate into severe asthma or anaphylactic food flares. An Allergy Screening Test identifies rising sensitization early—safely from a quick 5-minute blood draw suitable for children and sensitive skin.',
    quickAnswer:
      'An Allergy Screening Test at Henotic Diagnostics detects early IgE sensitization before severe flare-ups occur, starting at ₹{minPrice} across Food, Drug, and 200+ Comprehensive panels (₹{compPrice}). Completely free of live allergen skin exposure, it is safe for kids, seniors, and pregnancy, with free doorstep pickup and 24–72 hr MD reporting.',
    primaryImage: {
      url: PANEL_IMAGES.hero,
      alt: 'Pediatric and Adult Allergy Screening Test at Henotic Diagnostics',
      caption: 'Gentle 5-minute Allergy Screening Test with zero painful skin pricks.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-VEG', 'ALLERGY-COMP200', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Parents noticing frequent ear/sinus congestion, cough, or red cheek rashes in children',
      'Adults with family history of asthma, hay fever, or eczema seeking baseline screening',
      'Patients preparing for orthopedic, dental, or surgical procedures requiring drug safety screen',
      'Fit individuals adding targeted allergy screening alongside annual preventive blood checkups',
    ],
    sections: [
      {
        heading: 'Early Screening Stops the Allergic March in Children & Young Adults',
        body: 'Allergists frequently observe the "allergic march"—where untreated early food eczema or milk/egg sensitivity progresses toward allergic rhinitis and childhood asthma. Early Specific IgE screening pinpoints dietary and indoor dust culprits early so families can adjust diets and bedding promptly.',
      },
      {
        heading: 'Pre-Surgical & Pre-Dental Drug Hypersensitivity Screening',
        body: 'Screening common beta-lactam antibiotics, NSAIDs, chlorhexidine, and latex via our in-vitro Drug Allergy Panel (₹{drugPrice}) offers clinicians an extra safety layer before elective dental or surgical interventions without risking a provocation reaction.',
      },
    ],
    faqs: [
      {
        question: 'At what age can a child undergo an Allergy Screening Test by blood?',
        answer:
          'Quantitative Specific IgE blood screening can be safely performed in infants over 6–12 months and school-aged children without painful skin pricks or fasting, using gentle pediatric butterfly phlebotomy.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test',
      'allergy-diagnosis-test',
      'allergy-testing',
      'allergy-blood-test',
      'allergy-test-near-me',
      'comprehensive-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'allergy-diagnosis-test',
    keyword: 'Allergy Diagnosis Test',
    secondaryKeywords: [
      'specific IgE diagnosis Class 0-6',
      'clinical allergy diagnosis',
      'asthma & urticaria diagnosis test',
      'allergy diagnostic report',
    ],
    metaTitle: 'Allergy Diagnosis Test | Specific IgE Class 0–6 Report',
    metaDescription:
      'Definitive Allergy Diagnosis Test reporting quantitative kUA/L & Class 0–6 grades from ₹{minPrice}. Reviewed by MD Pathologists & Pulmonology specialists with free home draw.',
    h1: 'Clinical Allergy Diagnosis Test (Class 0–6)',
    heroSubtitle:
      'Move beyond trial-and-error avoidance with quantitative kUA/L diagnostic thresholds (<0.35 to ≥3.50+) verified by MD Pathologists for definitive physician treatment.',
    eyebrow: 'Clinical Grade Class 0–6 Diagnosis',
    intro:
      'Accurate symptom control requires confirming true IgE-mediated allergy versus non-allergic food intolerance or viral sinusitis. An Allergy Diagnosis Test delivers standardized Class 0 to Class 6 antibody quantification so your pulmonologist, dermatologist, or pediatrician can prescribe targeted care.',
    quickAnswer:
      'An Allergy Diagnosis Test at Henotic Diagnostics confirms or rules out IgE-mediated triggers using quantitative kUA/L immunoassay thresholds graded from Class 0 (<0.35 kUA/L) to Class 6, starting at ₹{minPrice} (200+ Panel ₹{compPrice}). Verified by MD Pathologists with free home collection and physician-ready reports in 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.lab,
      alt: 'Clinical Allergy Diagnosis Test Class 0-6 Immunoassay at Henotic Diagnostics',
      caption: 'Standardized kUA/L Class 0–6 Allergy Diagnosis Test verified by MD Pathologists.',
      width: 1200,
      height: 630,
    },
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-DRUG', 'ALLERGY-VEG', 'ALLERGY-NONVEG'],
    whoShouldBook: [
      'Chronic sinusitis, asthma, or urticaria patients tired of empirical antihistamine-only care',
      'Patients distinguishing lactose/gluten non-IgE sensitivity from true IgE food allergy',
      'Individuals referred by ENTs, pulmonologists, or dermatologists for Class 0–6 scoring',
      'Candidates being evaluated for allergen-specific immunotherapy (SLIT / SCIT)',
    ],
    sections: [
      {
        heading: 'How Doctors Interpret Quantitative Class 0–6 Thresholds',
        body: 'Class 0 (<0.35 kUA/L) confidently rules out IgE-mediated reactivity so you can avoid unnecessary diet bans. Class 1–2 (0.35–3.49 kUA/L) marks mild-to-moderate sensitization needing symptom correlation, while Class 3–6 (≥3.50 kUA/L) identifies potent triggers driving chronic airways or skin inflammation.',
      },
      {
        heading: 'Dual Specialist Clinical Oversight: Pulmonology & MD Pathology',
        body: 'By integrating laboratory calibration led by Dr. Rajesh Kulkarni (MD Pathology) with respiratory/immunology interpretation guidelines aligned with Dr. Ananya Deshmukh (MD Respiratory Medicine), every Allergy Diagnosis Test bridges lab numbers and practical treatment.',
      },
    ],
    faqs: [
      {
        question: 'How does an Allergy Diagnosis Test help separate true food allergy from intolerance?',
        answer:
          'A Specific IgE Allergy Diagnosis Test directly measures immune-system IgE antibodies (Class 0–6). If an offending food scores Class 0 (<0.35 kUA/L), symptoms are usually non-IgE intolerance (such as lactose malabsorption or spice irritation) rather than a true immune allergy.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-test',
      'allergy-profile-test',
      'comprehensive-allergy-test',
      'allergy-testing-lab',
      'allergy-blood-test',
      'allergy-screening-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
];
