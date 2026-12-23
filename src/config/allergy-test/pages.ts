import type { AllergyPageContent } from './types';
import { ALLERGY_BASE_FAQS, ALLERGY_HERO_SERP_IMAGE } from './panels';

const REVIEW_DATE = '2026-12-22';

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
 * 5 Core Non-Cannibalizing Allergy Testing & Specific IgE Clinical Pillars
 * hosted inside the 4-level physical silo (`/services/allergy-testing/[allergyTestSlug]`):
 *
 *   1. allergy-blood-test                  (Primary Pillar — owns 9 Macro-Hubs + 349 Localities)
 *   2. comprehensive-allergy-panel         (200+ Comprehensive Profile & Multi-Trigger Panel)
 *   3. food-allergy-test                   (60+ Veg & 65+ Non-Veg/Seafood Food IgE Panels)
 *   4. drug-allergy-test                   (40+ Antibiotics, NSAIDs & Anesthetic Drug IgE)
 *   5. respiratory-inhalant-allergy-test   (Dust Mites, Pollens, Molds, Pets & Skin/Asthma IgE)
 *
 * All 11 legacy flat keyword URLs 301-redirect in 1 hop to their canonical silo destination
 * with zero keyword cannibalization and zero thin content.
 */
export const STATIC_ALLERGY_PAGES: AllergyPageContent[] = [
  {
    slug: 'allergy-blood-test',
    keyword: 'Allergy Blood Test',
    secondaryKeywords: [
      'allergy test',
      'allergy test cost',
      'allergy test price',
      'allergy screening test',
      'allergy diagnosis test',
      'allergy test near me',
      'specific IgE blood test',
      'total IgE and eosinophil test',
    ],
    metaTitle: 'Allergy Blood Test (IgE) | Cost ₹{minPrice} – Henotic',
    metaDescription:
      'Book quantitative Specific IgE Allergy Blood Test from ₹{minPrice} (200+ Panel ₹{compPrice}) at Henotic Diagnostics. No skin pricks, free home pickup & MD reports.',
    h1: 'Allergy Blood Test & Specific IgE Diagnostic Panels',
    heroSubtitle:
      'Quantitative Specific IgE allergy blood testing for 200+ food, respiratory, drug & environmental triggers. Zero skin pricks, no fasting, transparent ₹{minPrice}–₹{compPrice} tariffs, and free doorstep collection.',
    eyebrow: 'Primary Clinical Pillar · Specific IgE Immunology',
    intro:
      'Discover exact allergy triggers from a single 5-minute venous blood draw at Henotic Diagnostics. Consolidating allergy screening, diagnosis, transparent test pricing, and doorstep phlebotomy, our automated Specific IgE immunoassays screen vegetarian foods, seafood, antibiotics, house dust mites, pollens, and pet dander safely without stopping antihistamines.',
    quickAnswer:
      'An Allergy Blood Test at Henotic Diagnostics measures quantitative Specific IgE antibodies (kUA/L, Class 0–6) from one venous blood sample starting at ₹{minPrice} (200+ Comprehensive Panel ₹{compPrice}). No fasting or antihistamine pause is needed, skin prick reactions are avoided, free doorstep collection is included, and MD-verified PDF reports arrive in 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.hero,
      alt: 'Allergy Blood Test Specific IgE Diagnostic Panel at Henotic Diagnostics',
      caption: 'Quantitative Specific IgE Allergy Blood Test covering 200+ food, dust, pollen & drug allergens.',
      width: 1200,
      height: 630,
    },
    cutoutImage: PANEL_IMAGES.hero,
    startingPriceLabel: 'From ₹7,500',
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
        heading: 'How Quantitative Specific IgE Blood Testing Outperforms Skin Pricks',
        body: 'Traditional skin prick tests expose irritated skin to live allergens and force patients to stop antihistamines for 5–7 days. Our Specific IgE Allergy Blood Test runs safely outside the body using barcoded venous serum, making it ideal for young children, active eczema or dermatographism patients, and pregnant women—even while continuing cetirizine, montelukast, or steroid inhalers.',
      },
      {
        heading: 'Transparent Allergy Test Cost & Package Comparison (₹{minPrice} – ₹{compPrice})',
        body: 'Henotic Diagnostics structures four transparent packages with free doorstep phlebotomy and baseline Total IgE + AEC included: Food Allergy Vegetarian Panel (₹{vegPrice}, 60+ items), Non-Vegetarian Food Panel (₹{nonVegPrice}, 65+ egg, fish & shellfish allergens), Drug Allergy Panel (₹{drugPrice}, 40+ antibiotics & analgesics), and our flagship 200+ Advanced Comprehensive Panel (₹{compPrice}).',
      },
      {
        heading: 'Doorstep Home Collection & MD-Verified Class 0–6 Reporting',
        body: 'Every allergy screening order includes barcoded 3–5 mL SST gel serum collection by certified phlebotomists across Mumbai, Navi Mumbai, Thane, Pune, and Raigad. Quantitative kUA/L values are graded from Class 0 (Absent) to Class 6 (Very High) and verified by our MD Pathologist before instant WhatsApp and PDF delivery within 24–72 hours.',
      },
    ],
    faqs: [
      {
        question: 'Does an Allergy Blood Test require stopping cetirizine or asthma inhalers?',
        answer:
          'No. Because Henotic Diagnostics performs a quantitative serum Specific IgE blood assay rather than a skin prick challenge, circulating antihistamines, nasal sprays, and bronchodilators do not suppress antibody measurement.',
      },
      {
        question: 'How much does an Allergy Blood Test cost with home sample collection?',
        answer:
          'At Henotic Diagnostics, Vegetarian Food (60+ allergens), Non-Vegetarian Food (65+ allergens), and Drug Allergy (40+ medicines) panels are ₹{minPrice} each, while the 200+ Comprehensive Allergy Panel is ₹{compPrice}. Doorstep blood sample collection and Total IgE + AEC are included free.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'comprehensive-allergy-panel',
      'food-allergy-test',
      'drug-allergy-test',
      'respiratory-inhalant-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'comprehensive-allergy-panel',
    keyword: 'Comprehensive Allergy Panel',
    secondaryKeywords: [
      'comprehensive allergy test',
      'allergy panel test',
      'allergy profile test',
      '200 allergen blood test',
      'full body allergy test panel',
    ],
    metaTitle: 'Comprehensive Allergy Panel (200+ Triggers) | ₹{compPrice}',
    metaDescription:
      'Screen 200+ food, respiratory, dust, mold, pollen, pet & drug triggers in one draw for ₹{compPrice}. Complete Allergy Profile Test with free home pickup & MD PDF.',
    h1: 'Comprehensive Allergy Panel (200+ Allergens Profile)',
    heroSubtitle:
      'Our broadest all-in-one allergy profile combining 125+ Indian vegetarian & seafood foods, dust mites, pollens, molds, pet dander, insect venoms, and 40+ drug triggers in a single blood draw.',
    eyebrow: 'All-in-One 200+ Allergen Profile · Best Value',
    intro:
      'When overlapping food, indoor dust, seasonal pollen, and skin flare-ups make guesswork expensive, the Comprehensive Allergy Panel (₹{compPrice}) evaluates 200+ clinically significant allergens simultaneously from one barcoded serum sample—delivering unmatched breadth per rupee with Class 0–6 severity ranking.',
    quickAnswer:
      'The Comprehensive Allergy Panel at Henotic Diagnostics screens 200+ food, inhalant, mold, pet, venom, latex, and drug allergens from one blood sample for ₹{compPrice} (MRP ₹17,500). It unites our Vegetarian, Non-Vegetarian, Respiratory, and Drug allergy profiles with Total Serum IgE, AEC, free home collection, and MD Pathologist reports in 48–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.comp,
      alt: '200+ Comprehensive Allergy Panel Blood Profile at Henotic Diagnostics',
      caption: 'All-in-one Comprehensive Allergy Panel testing 200+ food, dust, pollen, mold & drug triggers.',
      width: 1200,
      height: 630,
    },
    cutoutImage: PANEL_IMAGES.comp,
    startingPriceLabel: '₹12,500',
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Patients with multi-system symptoms combining sneezing, hives, eczema, and stomach discomfort',
      'Chronic sinusitis or bronchial asthma patients seeking both food and inhalant trigger mapping',
      'Individuals wanting maximum value (~₹62 per allergen) instead of ordering separate panels',
      'Parents evaluating complex pediatric allergy histories with recurring rashes or wheezing',
    ],
    sections: [
      {
        heading: 'What Is Included Inside the 200+ Comprehensive Allergy Profile?',
        body: 'The panel combines 60+ Indian vegetarian grains, dairy, pulses, nuts, and spices; 65+ egg, poultry, fish, and shellfish items; house dust mites, cockroach, tree/grass/weed pollens, coastal molds, and pet dander; insect venoms and latex; plus 40+ key antibiotics, NSAIDs, and local anesthetics alongside baseline Total Serum IgE and AEC.',
      },
      {
        heading: 'Why Ordering One 200+ Panel Beats Separate Single-Trigger Tests',
        body: 'Booking Vegetarian (₹{vegPrice}), Non-Vegetarian (₹{nonVegPrice}), and Drug (₹{drugPrice}) panels individually costs ₹22,500—before even adding respiratory inhalants. The unified Comprehensive Allergy Panel bundles every category together for ₹{compPrice} from a single 5-minute venous draw, saving over ₹10,000 while revealing unexpected cross-reactivities.',
      },
      {
        heading: 'Actionable Class 0–6 Trigger Prioritization for Specialists',
        body: 'Rather than a confusing wall of yes/no flags, every allergen receives an exact kUA/L titer and color-coded Class 0–6 grade. Pulmonologists, dermatologists, and clinical nutritionists can immediately separate dominant Class 3–6 triggers from borderline Class 1–2 cross-reactions.',
      },
    ],
    faqs: [
      {
        question: 'Does the Comprehensive Allergy Panel cover both food and respiratory allergies?',
        answer:
          'Yes. It screens 200+ combined triggers covering vegetarian foods, meats & seafood, house dust mites, pollens, molds, pet dander, insect venoms, latex, and 40+ medication classes in one serum assay.',
      },
      {
        question: 'What is the turnaround time for the 200+ Comprehensive Allergy Profile?',
        answer:
          'Because all 200+ quantitative Specific IgE channels undergo dual quality control and MD Pathologist clinical review, digital PDF & WhatsApp reports are delivered within 48–72 hours.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-blood-test',
      'food-allergy-test',
      'drug-allergy-test',
      'respiratory-inhalant-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'food-allergy-test',
    keyword: 'Food Allergy Test',
    secondaryKeywords: [
      'food allergy blood test',
      'vegetarian food allergy panel',
      'seafood allergy test',
      'dairy gluten nut allergy test',
      'Indian food allergy IgE test',
    ],
    metaTitle: 'Food Allergy Test (Veg & Non-Veg IgE) | ₹{vegPrice}',
    metaDescription:
      'Pinpoint Indian food allergy triggers with 60+ Vegetarian & 65+ Non-Veg/Seafood Specific IgE blood panels at ₹{vegPrice}. No fasting, free home pickup & MD report.',
    h1: 'Food Allergy Test — Vegetarian & Non-Vegetarian IgE Panels',
    heroSubtitle:
      'Targeted quantitative Specific IgE food allergy blood testing tailored to Indian kitchens—covering dairy, wheat, gluten, lentils, nuts, spices, egg, poultry, fish & shellfish.',
    eyebrow: 'Indian Diet Specific IgE Food Panels',
    intro:
      'Unexplained bloating, lip tingling, stomach cramps, migraine flares, or hives after meals often stem from unrecognized IgE food sensitization. Henotic Diagnostics offers two dedicated dietary panels—60+ Vegetarian (₹{vegPrice}) and 65+ Non-Vegetarian/Seafood (₹{nonVegPrice})—engineered around everyday Indian ingredients rather than generic Western food lists.',
    quickAnswer:
      'A Food Allergy Test at Henotic Diagnostics screens 60+ Vegetarian foods (₹{vegPrice}) or 65+ Non-Vegetarian & seafood triggers (₹{nonVegPrice}) via a single Specific IgE blood draw—no fasting or oral food challenge needed. Both panels include baseline Total IgE & AEC, free home blood collection, and MD-verified Class 0–6 reports in 24–48 hours.',
    primaryImage: {
      url: PANEL_IMAGES.veg,
      alt: 'Indian Vegetarian and Non-Vegetarian Food Allergy Blood Test Panel at Henotic Diagnostics',
      caption: 'Dedicated 60+ Vegetarian and 65+ Non-Vegetarian Food Allergy Specific IgE Panels.',
      width: 1200,
      height: 630,
    },
    cutoutImage: PANEL_IMAGES.nonVeg,
    startingPriceLabel: '₹7,500',
    featuredPanelCodes: ['ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-COMP200', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Adults or children noticing hives, swelling, nausea, or itching after milk, wheat, nuts, or spices',
      'Coastal Maharashtra residents reacting to prawns, crabs, shellfish, pomfret, or sea fish',
      'Vegetarian families seeking safe plant-protein, pulse, dal, sesame, and mustard IgE screening',
      'Patients planning structured elimination diets who want objective IgE evidence before cutting staples',
    ],
    sections: [
      {
        heading: 'Vegetarian Food Allergy Panel (60+ Indian Staples · ₹{vegPrice})',
        body: 'Evaluates cow’s milk proteins (casein, whey, paneer), cereals (wheat, gluten, rice, oats, barley), legumes (soybean, chickpea, rajma, lentils), nuts & oilseeds (peanut, almond, cashew, walnut, sesame, mustard), plus common fruits, vegetables, and spices like tomato, garlic, ginger, and turmeric.',
      },
      {
        heading: 'Non-Vegetarian & Seafood Allergy Panel (65+ Items · ₹{nonVegPrice})',
        body: 'Purpose-built for egg white & egg yolk, chicken, turkey, mutton, beef, pork, and coastal seafood allergens including shrimp, prawn, crab, lobster, squid, mackerel, pomfret, salmon, and tuna—separating true shellfish allergy from cross-reactive dust mite sensitization.',
      },
      {
        heading: 'Food Allergy (IgE) vs Food Intolerance: Clinical Clarity',
        body: 'True IgE-mediated food allergies trigger rapid immune reactions (hives, swelling, wheezing, cramps) measurable in serum Specific IgE. Non-IgE intolerances such as lactose malabsorption affect digestion differently. Our Class 0–6 graded reports help physicians distinguish dangerous IgE allergies from mild dietary sensitivities without risky food-challenge trials.',
      },
    ],
    faqs: [
      {
        question: 'Should I eat suspected trigger foods right before a Food Allergy Blood Test?',
        answer:
          'No—never deliberately eat a food that previously caused hives, swelling, or breathing difficulty. Existing Specific IgE antibodies remain measurable in your bloodstream safely without provocation.',
      },
      {
        question: 'How fast are Vegetarian and Non-Vegetarian Food Allergy Test reports ready?',
        answer:
          'Both 60+ Vegetarian and 65+ Non-Vegetarian Food Allergy Panel reports are completed and delivered via WhatsApp and digital PDF within 24–48 hours.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-blood-test',
      'comprehensive-allergy-panel',
      'respiratory-inhalant-allergy-test',
      'drug-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'drug-allergy-test',
    keyword: 'Drug Allergy Test',
    secondaryKeywords: [
      'antibiotic allergy blood test',
      'penicillin allergy test',
      'NSAID painkiller allergy test',
      'pre-surgery anesthetic allergy test',
      'medication IgE blood panel',
    ],
    metaTitle: 'Drug Allergy Blood Test (40+ Medicines) | ₹{drugPrice}',
    metaDescription:
      'Screen 40+ antibiotics, penicillin, cephalosporins, NSAIDs & local anesthetics safely in-vitro for ₹{drugPrice}. Zero re-exposure risk & MD Pathologist review.',
    h1: 'Drug & Antibiotic Allergy Blood Test (40+ Medications)',
    heroSubtitle:
      'Safe in-vitro Specific IgE screening for penicillins, cephalosporins, sulfa antibiotics, NSAID painkillers, aspirin, and local anesthetics—zero live drug re-exposure risk.',
    eyebrow: 'Pre-Surgical & Prescription Medication Safety',
    intro:
      'Unexplained rashes, lip swelling, fever, or breathing tightness after antibiotics or painkillers can complicate future dental, surgical, or emergency care. Our Drug Allergy Panel (₹{drugPrice}) measures medication-specific IgE antibodies completely outside the body before a physician prescribes or administers high-risk medicines.',
    quickAnswer:
      'A Drug Allergy Test at Henotic Diagnostics screens 40+ high-priority antibiotics (penicillin, amoxicillin, cephalosporins, sulfa), NSAIDs/analgesics (aspirin, ibuprofen, diclofenac), local anesthetics, and latex via one safe venous blood sample for ₹{drugPrice} (MRP ₹9,800). Zero live drug exposure occurs, free home collection is included, and MD-verified reports arrive in 48–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.drug,
      alt: 'Drug and Antibiotic Allergy Specific IgE Blood Test at Henotic Diagnostics',
      caption: 'Safe in-vitro Drug Allergy Blood Test covering 40+ antibiotics, NSAIDs & anesthetics.',
      width: 1200,
      height: 630,
    },
    cutoutImage: PANEL_IMAGES.drug,
    startingPriceLabel: '₹7,500',
    featuredPanelCodes: ['ALLERGY-DRUG', 'ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG'],
    whoShouldBook: [
      'Patients with prior hives, swelling, or rash after penicillin, amoxicillin, or sulfa drugs',
      'Surgical, orthopedic, or dental patients needing pre-operative local anesthetic & latex screening',
      'Individuals experiencing eye puffiness or bronchospasm after aspirin, ibuprofen, or NSAIDs',
      'Clinicians documenting safer antibiotic alternatives in high-risk outpatient charts',
    ],
    sections: [
      {
        heading: 'Antibiotics, Painkillers & Pre-Op Anesthetics Screened (40+ Items)',
        body: 'Covers beta-lactam penicillins (Penicillin G/V, Amoxicillin, Ampicillin), cephalosporins, sulfonamides, macrolides, fluoroquinolones, NSAIDs & analgesics (aspirin, diclofenac, ibuprofen, paracetamol, naproxen), selected local anesthetics, and medical latex—paired with Total Serum IgE and AEC.',
      },
      {
        heading: 'Zero Live Re-Exposure Safety Advantage',
        body: 'Intradermal or oral graded drug challenges carry a documented risk of severe anaphylaxis and require ICU-ready hospital supervision. Specific IgE drug assays quantify circulating antibodies in a sealed serum tube outside your body, offering a safe initial screening step for sensitized adults and children.',
      },
      {
        heading: 'Important Clinical Interpretation Note',
        body: 'Some medication reactions involve delayed T-cell pathways or non-IgE pseudo-allergies that serum IgE alone cannot exclude. A negative Class 0 result must always be reviewed alongside your clinical reaction history by your treating physician, surgeon, or anesthetist before drug re-challenge.',
      },
    ],
    faqs: [
      {
        question: 'Can this Drug Allergy Test replace a doctor’s supervision before taking a previously reacted drug?',
        answer:
          'No. Serum Specific IgE identifies IgE-mediated drug sensitization safely, but does not detect delayed non-IgE rashes. Always share the MD Pathologist report with your physician or anesthetist before administering any medicine that previously caused a reaction.',
      },
      {
        question: 'How long does the 40+ Drug Allergy Panel take to report?',
        answer:
          'Drug Allergy Panel samples undergo specialized immunoassay verification and MD Pathologist review, with digital PDF & WhatsApp delivery within 48–72 hours.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-blood-test',
      'comprehensive-allergy-panel',
      'food-allergy-test',
      'respiratory-inhalant-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'respiratory-inhalant-allergy-test',
    keyword: 'Respiratory & Inhalant Allergy Test',
    secondaryKeywords: [
      'dust mite allergy blood test',
      'allergic rhinitis blood test',
      'asthma allergy trigger test',
      'pollen mold pet dander IgE test',
      'skin rash eczema urticaria allergy test',
    ],
    metaTitle: 'Respiratory & Inhalant Allergy Test | Dust, Pollen, Mold',
    metaDescription:
      'Identify dust mite, pollen, mold, cockroach & pet dander triggers behind sneezing, asthma, eczema & hives. Specific IgE blood test from ₹{minPrice} with home pickup.',
    h1: 'Respiratory, Inhalant & Environmental Allergy Blood Test',
    heroSubtitle:
      'Pinpoint indoor and outdoor airborne triggers—house dust mites, cockroach, coastal monsoon molds, tree/grass pollens, and cat/dog dander—driving rhinitis, asthma, eczema, and hives.',
    eyebrow: 'Asthma, Sinusitis, Dust & Skin Trigger Mapping',
    intro:
      'Waking up daily with nasal congestion, itchy eyes, chronic cough, monsoon mold wheezing, or unexplained skin hives is overwhelmingly linked to inhalant allergens. Our Specific IgE Respiratory & Environmental coverage (featured inside our Comprehensive Panel at ₹{compPrice}) gives pulmonologists and ENT specialists exact Class 0–6 trigger clarity without stopping inhalers.',
    quickAnswer:
      'A Respiratory & Inhalant Allergy Test at Henotic Diagnostics measures Specific IgE antibodies against house dust mites, cockroach, pollens, molds, fungi, and pet dander starting at ₹{minPrice} (full 200+ Environmental, Food & Drug Panel ₹{compPrice}). Keep using inhalers and antihistamines, skip skin pricks, enjoy free doorstep pickup, and get MD-signed reports in 24–72 hours.',
    primaryImage: {
      url: PANEL_IMAGES.lab,
      alt: 'Respiratory and Inhalant Specific IgE Allergy Testing Lab at Henotic Diagnostics',
      caption: 'Quantitative Specific IgE testing for dust mites, pollens, coastal molds, pet dander & eczema triggers.',
      width: 1200,
      height: 630,
    },
    cutoutImage: PANEL_IMAGES.team,
    startingPriceLabel: 'From ₹7,500',
    featuredPanelCodes: ['ALLERGY-COMP200', 'ALLERGY-VEG', 'ALLERGY-NONVEG', 'ALLERGY-DRUG'],
    whoShouldBook: [
      'Patients with perennial allergic rhinitis, morning sneezing fits, or blocked sinuses',
      'Adults and children with asthma triggered by dust, humidity, air-conditioner molds, or pets',
      'Chronic urticaria, itchy eye, or atopic eczema sufferers failing standard cream therapies',
      'Residents in coastal Mumbai, Navi Mumbai, Thane & Pune seeking targeted dust-mite & pollen maps',
    ],
    sections: [
      {
        heading: 'Coastal Maharashtra’s Top Airborne & Indoor Allergens',
        body: 'High humidity along Mumbai, Navi Mumbai, Thane, and Raigad drives year-round proliferation of Dermatophagoides pteronyssinus & farinae dust mites, indoor fungi (Aspergillus, Alternaria, Cladosporium), and cockroach allergens—while seasonal grass, tree, and weed pollens intensify flare-ups across Pune and inland suburbs.',
      },
      {
        heading: 'Test Safely While Continuing Asthma Inhalers & Nasal Sprays',
        body: 'Stopping bronchodilators, inhaled corticosteroids, or oral antihistamines to undergo skin prick testing can trigger dangerous wheezing attacks. Automated serum Specific IgE blood testing reads antibody titers accurately while patients stay fully protected on prescribed respiratory therapy.',
      },
      {
        heading: 'Turning Class 3–6 Results Into Practical Home-Control Steps',
        body: 'Once dominant dust mite, pet dander, or mold classes are confirmed, pulmonologists can direct targeted measures—allergen-impermeable mattress covers, HEPA filtration, moisture control below 50% RH, or allergen-specific immunotherapy (SCIT/SLIT)—instead of indefinite symptom masking.',
      },
    ],
    faqs: [
      {
        question: 'Which panel includes dust mites, pollens, molds, and pet dander?',
        answer:
          'Dust mites, cockroach, tree/grass/weed pollens, indoor & outdoor molds, fungi, cat/dog epithelia, insect venoms, and latex are all comprehensively covered inside our 200+ Advanced Comprehensive Allergy Panel (₹{compPrice}) alongside 125+ foods and 40+ drugs.',
      },
      {
        question: 'Can dust mite allergy cause skin eczema or hives as well as sneezing?',
        answer:
          'Yes. House dust mite sensitization frequently drives both respiratory symptoms (allergic rhinitis, asthma) and dermatological flares (atopic eczema, itchy eyelids, or chronic hives). Quantitative Specific IgE grading helps confirm the link.',
      },
      ...ALLERGY_BASE_FAQS,
    ],
    relatedSlugs: [
      'allergy-blood-test',
      'comprehensive-allergy-panel',
      'food-allergy-test',
      'drug-allergy-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
];
