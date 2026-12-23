import type { AllergyGuideContent } from './types';

export const STATIC_ALLERGY_GUIDES: AllergyGuideContent[] = [
  {
    slug: 'allergy-blood-test-vs-skin-prick-test-vs-total-ige',
    keyword: 'Allergy Blood Test vs Skin Prick Test vs Total IgE',
    metaTitle: 'Allergy Blood Test vs Skin Prick vs Total IgE Guide',
    metaDescription:
      'Compare quantitative Specific IgE Allergy Blood Test vs Skin Prick Test (SPT) vs Total Serum IgE by safety, antihistamine rules, allergen coverage & India pricing.',
    eyebrow: 'Clinical Allergy Diagnostics Guide · NABL Aligned',
    h1: 'Specific IgE Allergy Blood Test vs Skin Prick Test (SPT) vs Total Serum IgE',
    heroSubtitle:
      'An evidence-based diagnostic guide helping patients, parents, dermatologists, and pulmonologists choose between quantitative Specific IgE blood panels, forearm skin prick challenges, and baseline Total IgE screening.',
    quickAnswer:
      'A Specific IgE Allergy Blood Test (₹7,500–₹12,500) quantitatively ranks 40+ to 200+ exact food, drug, dust, and pollen triggers (Class 0–6 in kUA/L) with zero reaction risk and no antihistamine break. A Skin Prick Test exposes live skin and requires stopping cetirizine for 5–7 days. Total Serum IgE shows overall allergy tendency only—never identifying which specific trigger causes symptoms.',
    heroImage:
      'https://cdn.henoticdiagnostics.com/Allergy/modern-diagnostic-laboratory-team-1-mobile-with-bg.webp',
    heroImageAlt:
      'Comparison of Specific IgE Allergy Blood Test, Skin Prick Test, and Total Serum IgE at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Primary Clinical Purpose',
        specificIge: 'Identifies exact food, respiratory, drug & venom triggers quantitatively',
        skinPrick: 'Identifies immediate skin wheal reactivity to selected allergen extracts',
        totalIge: 'Measures overall circulating IgE antibody level (non-specific baseline)',
      },
      {
        dimension: 'Identifies Specific Allergen?',
        specificIge: 'Yes — exact item-by-item score (40+ to 200+ allergens)',
        skinPrick: 'Yes — limited to 20–50 clinic extracts per session',
        totalIge: 'No — cannot distinguish milk vs dust mite vs pollen',
      },
      {
        dimension: 'Stop Antihistamines / Cetirizine?',
        specificIge: 'No — continue all tablets, nasal sprays & inhalers',
        skinPrick: 'Yes — mandatory 5–7 day washout before appointment',
        totalIge: 'No — unaffected by antihistamines',
      },
      {
        dimension: 'Anaphylaxis / Reaction Risk',
        specificIge: 'Zero (performed 100% in-vitro outside the body)',
        skinPrick: 'Low-to-moderate risk (requires emergency standby)',
        totalIge: 'Zero (simple venous blood draw)',
      },
      {
        dimension: 'Safe During Active Eczema / Hives?',
        specificIge: 'Yes — unaffected by rashes or dermatographism',
        skinPrick: 'No — clear forearm skin required',
        totalIge: 'Yes — simple venous blood draw',
      },
      {
        dimension: 'Safe for Infants & Pregnancy?',
        specificIge: 'Yes — single gentle blood draw (1+ years & pregnancy safe)',
        skinPrick: 'Often deferred in pregnancy or very young children',
        totalIge: 'Yes',
      },
      {
        dimension: 'Output Measurement Scale',
        specificIge: 'Quantitative kUA/L graded Class 0 to Class 6',
        skinPrick: 'Wheal & flare diameter (mm) — operator-dependent',
        totalIge: 'Single IU/mL total number',
      },
      {
        dimension: 'Fasting Required?',
        specificIge: 'No — eat and drink normally',
        skinPrick: 'No',
        totalIge: 'No',
      },
      {
        dimension: 'Doorstep Home Sample Collection',
        specificIge: 'Yes — free across Mumbai, Navi Mumbai, Thane, Pune & Raigad',
        skinPrick: 'No — in-clinic physician supervision required',
        totalIge: 'Yes',
      },
      {
        dimension: 'Indian Veg / Non-Veg Food Coverage',
        specificIge: '60+ Veg & 65+ Non-Veg/Seafood dedicated panels',
        skinPrick: 'Limited standardized Indian spice/food extracts',
        totalIge: 'None',
      },
      {
        dimension: 'Drug & Antibiotic Screening',
        specificIge: 'Yes — 40+ antibiotics, NSAIDs & anesthetics safely in-vitro',
        skinPrick: 'Higher reaction risk; restricted to specialist centers',
        totalIge: 'None',
      },
      {
        dimension: 'Reproducibility & Lab QC',
        specificIge: 'High — automated ISO 15189 calibrated immunoassay',
        skinPrick: 'Moderate — varies by lancet pressure & extract potency',
        totalIge: 'High',
      },
      {
        dimension: 'Report Turnaround Time (TAT)',
        specificIge: '24–48 Hrs (48–72 Hrs for Drug & 200+ Comprehensive)',
        skinPrick: '20–30 minutes in clinic',
        totalIge: 'Same day / 24 Hrs',
      },
      {
        dimension: 'Henotic Transparent Tariff (INR)',
        specificIge: '₹7,500 (Veg / Non-Veg / Drug) · ₹12,500 (200+ Panel)',
        skinPrick: 'Not offered (safety-first in-vitro lab focus)',
        totalIge: 'Included free inside every Henotic Allergy Panel',
      },
    ],
    decisionCards: [
      {
        id: 'choose-blood-ige',
        badge: 'Most Requested · Gold Standard',
        title: 'Choose Specific IgE Blood Test When…',
        priceTag: 'From ₹7,500',
        bestFor: [
          'You cannot pause antihistamines, inhalers, or asthma control medicines',
          'Testing children, pregnant women, or patients with active hives/eczema',
          'You want free doorstep blood pickup and Class 0–6 quantitative reports',
        ],
        ctaLabel: 'Explore Allergy Blood Test',
        href: '/services/allergy-testing/allergy-blood-test',
        accentClass: 'border-purple-200 bg-purple-50/70',
      },
      {
        id: 'choose-comp-200',
        badge: 'Broadest Coverage',
        title: 'Choose 200+ Comprehensive Panel When…',
        priceTag: '₹12,500',
        bestFor: [
          'Triggers remain unclear across food, dust, mold, pollen & medicines',
          'You want Veg + Non-Veg + Respiratory + Drug screening in one draw',
          'Maximum clinical value per allergen tested (~₹62/allergen)',
        ],
        ctaLabel: 'Explore 200+ Allergy Panel',
        href: '/services/allergy-testing/comprehensive-allergy-panel',
        accentClass: 'border-pink-200 bg-pink-50/70',
      },
      {
        id: 'choose-food',
        badge: 'Dietary Triggers',
        title: 'Choose Food Allergy Panels When…',
        priceTag: '₹7,500',
        bestFor: [
          'Bloating, itching, or hives appear after dairy, gluten, nuts, egg, or seafood',
          'Tailored 60+ Vegetarian or 65+ Non-Vegetarian/Seafood Indian diet focus',
          'Includes baseline Total IgE & AEC at zero extra charge',
        ],
        ctaLabel: 'Explore Food Allergy Test',
        href: '/services/allergy-testing/food-allergy-test',
        accentClass: 'border-emerald-200 bg-emerald-50/70',
      },
      {
        id: 'choose-drug',
        badge: 'Surgical & Rx Safety',
        title: 'Choose Drug Allergy Test When…',
        priceTag: '₹7,500',
        bestFor: [
          'Prior rash, wheeze, or swelling after penicillin, NSAIDs, or sulfa drugs',
          'Pre-surgical or dental screening before local anesthetics & antibiotics',
          '100% in-vitro safety with zero live drug re-exposure',
        ],
        ctaLabel: 'Explore Drug Allergy Test',
        href: '/services/allergy-testing/drug-allergy-test',
        accentClass: 'border-indigo-200 bg-indigo-50/70',
      },
    ],
    sections: [
      {
        heading: 'Why Total Serum IgE Alone Cannot Diagnose Your Trigger',
        body: 'Many routine health packages include only a single Total Serum IgE number. While elevated Total IgE (>100–150 IU/mL) supports an atopic tendency, it can also rise in parasitic infections and eczema—and it never tells you whether dairy, prawns, house dust mites, or amoxicillin triggered your flare-up. Pairing Total IgE with quantitative Specific IgE panels delivers actionable, trigger-specific clinical clarity.',
      },
      {
        heading: 'Why Specific IgE Blood Immunoassays Replace Skin Pricks for Most Families',
        body: 'Skin prick testing requires stopping antihistamines for up to a week, clear non-inflamed forearms, and in-clinic monitoring against systemic reactions. Automated Specific IgE immunoassays run completely outside the body on a 3–5 mL venous sample, giving reproducible kUA/L values and Class 0–6 severity grades safely for toddlers, seniors, pregnant women, and patients with chronic urticaria or severe asthma.',
      },
      {
        heading: 'Interpreting Class 0–6 Specific IgE Scores with Your Doctor',
        body: 'Class 0 (<0.35 kUA/L) indicates undetectable IgE sensitization. Class 1–2 (0.35–3.49 kUA/L) reflects low-to-moderate sensitization that should be correlated against a food or symptom diary. Class 3–6 (≥3.50 kUA/L) signifies high-to-very-high sensitization strongly associated with clinical flare-ups—guiding targeted avoidance plans, rescue medications, or specialist immunotherapy.',
      },
    ],
    faqs: [
      {
        question: 'Is a Specific IgE Allergy Blood Test more accurate than a Skin Prick Test?',
        answer:
          'Both detect IgE-mediated sensitization, but Specific IgE blood tests deliver standardized, quantitative kUA/L results unaffected by operator pressure, antihistamine use, eczema, or dermatographism—making them the preferred first-line test for most patients.',
      },
      {
        question: 'Is Total IgE included in Henotic Diagnostics Allergy Panels?',
        answer:
          'Yes. Every Henotic Diagnostics panel—Food Allergy Vegetarian (₹7,500), Non-Vegetarian Food (₹7,500), Drug Allergy (₹7,500), and 200+ Comprehensive Allergy Panel (₹12,500)—includes baseline Total Serum IgE and AEC at no extra fee.',
      },
      {
        question: 'Can a patient take cetirizine or montelukast before the blood test?',
        answer:
          'Yes. Unlike skin prick testing, circulating antihistamines, steroid nasal sprays, and asthma inhalers do not suppress serum Specific IgE antibody levels.',
      },
      {
        question: 'How fast are Allergy Blood Test reports delivered?',
        answer:
          'Vegetarian and Non-Vegetarian Food Allergy reports are delivered digitally within 24–48 hours. Drug Allergy and 200+ Comprehensive Allergy Panel reports undergo MD Pathologist verification within 48–72 hours.',
      },
      {
        question: 'Does a high Class 3–6 result automatically mean severe anaphylaxis?',
        answer:
          'Higher Specific IgE classes correlate with a greater likelihood of clinical reactivity upon exposure, though symptom severity depends on individual clinical history. Always review Class 3–6 findings with a pulmonologist, dermatologist, or allergist.',
      },
      {
        question: 'Are Specific IgE panels safe for children?',
        answer:
          'Yes. Because testing uses a quick single venous blood draw with zero allergen skin exposure, it is safe for children aged 1 year and older, seniors, and pregnant women.',
      },
    ],
    lastReviewed: '2026-12-22',
  },
];

export function getStaticAllergyGuide(slug: string): AllergyGuideContent | undefined {
  return STATIC_ALLERGY_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
