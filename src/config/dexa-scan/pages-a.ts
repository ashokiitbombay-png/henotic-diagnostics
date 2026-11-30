import type { DexaFaqItem, DexaPageContent, DexaPrimaryImage } from './types';
import { DEXA_CORE_FAQS, DEXA_HERO_SERP_IMAGE } from './panels';

const REVIEW_DATE = '2026-11-30';

export const dexaImg = (alt: string, caption: string): DexaPrimaryImage => ({
  url: DEXA_HERO_SERP_IMAGE,
  alt,
  caption,
  width: 1200,
  height: 630,
});

const withKeywordFaq = (faq: DexaFaqItem): DexaFaqItem[] => [faq, ...DEXA_CORE_FAQS];

export const DEXA_PAGES_A: DexaPageContent[] = [
  {
    slug: 'dexa-scan',
    keyword: 'DEXA Scan',
    secondaryKeywords: ['DXA scan', 'dual energy x-ray absorptiometry', 'bone mineral density scan', 'WHO T-score test'],
    metaTitle: 'DEXA Scan: Bone Density Test Cost & Reports From ₹{minPrice}',
    metaDescription:
      'Book an ultra-low-dose DEXA scan from ₹{minPrice} at Henotic Diagnostics. Lumbar spine, hip & forearm BMD, WHO T-Score, FRAX & body fat composition with same-day reports.',
    h1: 'DEXA Scan – Bone Density, Cost, Process & Same-Day Report',
    heroSubtitle:
      'Ultra-low-dose open-table Dual-Energy X-Ray Absorptiometry evaluating Lumbar Spine, Hip & Forearm BMD plus WHO T-Score, Z-Score, and FRAX® fracture risk.',
    eyebrow: 'Bone Health & Body Composition • Dual-Energy X-Ray',
    intro:
      'A DEXA scan (Dual-Energy X-Ray Absorptiometry) is the medical gold standard for measuring Bone Mineral Density (BMD), detecting silent osteopenia or osteoporosis early, and analyzing total body fat and lean muscle mass without pain or claustrophobia.',
    quickAnswer:
      'A DEXA scan uses two ultra-low-dose X-ray beams over 10–15 minutes to measure Bone Mineral Density (g/cm²), WHO T-Score, Z-Score, and optional body composition. At Henotic Diagnostics (open 24/7), DEXA scans start at ₹{minPrice} across {panelCount} panels, fasting is not required, and verified digital reports arrive same day.',
    primaryImage: dexaImg(
      'DEXA Scan Dual-Energy X-Ray Bone Mineral Density System at Henotic Diagnostics',
      'Open-table DEXA scan measuring lumbar spine, hip, and forearm BMD with same-day radiologist reporting.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Women aged 50+ (especially post-menopausal) and men aged 65+ due for baseline bone screening',
      'Patients recovering from a low-impact wrist, hip, spine, or rib fracture after minor falls',
      'Individuals on long-term steroids, thyroid medication, proton pump inhibitors, or anticonvulsants',
      'Fitness, metabolic, and preventive health seekers tracking visceral fat and lean muscle mass',
    ],
    sections: [
      {
        heading: 'How Dual-Energy X-Ray Absorptiometry (DEXA) Quantifies Bone Strength',
        body: 'Unlike routine X-rays that miss bone thinning until 30% of mineral mass is lost, a calibrated DEXA scanner emits two tightly collimated low-energy X-ray beams that separate soft tissue attenuation from cortical and trabecular bone calcium hydroxyapatite. Within 10–15 minutes on a wide open table, our system computes reproducible BMD (g/cm²) and WHO T-Scores.',
      },
      {
        heading: 'Choosing Single-Site, 3 Body Parts, or Whole Body DEXA Panels',
        body: 'Select Single-Site DEXA (₹4,500) for targeted serial monitoring of one region, our most popular 3 Body Parts DEXA (₹4,950) covering Lumbar Spine L1–L4, Total Hip/Femoral Neck, and Forearm plus 10-year FRAX® fracture risk, or Whole Body DEXA (₹6,000) when full-skeleton BMD plus visceral fat and lean muscle metrics are needed.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Which DEXA scan option is recommended for first-time osteoporosis evaluation?',
      answer:
        'For first-time bone health evaluation, clinicians recommend the 3 Body Parts (Lumbar Spine, Hip & Forearm) DEXA Scan at ₹4,950 because WHO diagnostic thresholds rely directly on spine and hip T-Scores alongside FRAX® 10-year fracture probability.',
    }),
    relatedSlugs: [
      'dexa-bone-scan',
      'bone-density-test',
      'dexa-scan-cost',
      'dexa-scan-body-fat',
      'dexa-scan-osteoporosis',
      'dexa-scan-near-me',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dexa-bone-scan',
    keyword: 'DEXA Bone Scan',
    secondaryKeywords: ['DEXA bone density scan', 'spine and hip DEXA', 'osteoporosis bone scan', 'BMD DEXA Kharghar'],
    metaTitle: 'DEXA Bone Scan: Lumbar Spine & Hip BMD From ₹{minPrice}',
    metaDescription:
      'Get an accurate DEXA Bone Scan from ₹{minPrice} at Henotic Diagnostics. Painless 15-min open-table spine, hip & forearm densitometry with WHO T-Score & MD Radiologist report.',
    h1: 'DEXA Bone Scan – Precision Spine, Hip & Forearm Densitometry',
    heroSubtitle:
      'AERB-compliant Dual-Energy X-Ray bone densitometry quantifying vertebral, hip, and wrist bone mineral density with same-day digital PDF and printed reports.',
    eyebrow: 'Flagship Bone Densitometry • 24×7 Radiology Wing',
    intro:
      'Our flagship DEXA Bone Scan evaluates skeletal fragility at the exact high-risk fracture sites—Lumbar Spine (L1–L4), Dual Hip/Femoral Neck, and 33% Forearm Radius—giving orthopaedists and spine surgeons actionable T-Scores within hours.',
    quickAnswer:
      'A DEXA Bone Scan measures bone mineral density across the lumbar spine, hip, and forearm to detect osteopenia and osteoporosis long before fractures occur. At Henotic Diagnostics, DEXA Bone Scans start at ₹{minPrice} (3 Body Parts ₹{threeSitePrice}), take 10–15 minutes with zero fasting, and deliver same-day radiologist-verified reports.',
    primaryImage: dexaImg(
      'DEXA Bone Scan Spine and Hip Densitometry at Henotic Diagnostics',
      'Patient undergoing painless 15-minute DEXA bone scan for spine and hip mineral density.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients referred by orthopaedists or neurosurgeons for unexplained back pain or height loss',
      'Post-menopausal women evaluating estrogen-related trabecular bone thinning in the spine',
      'Senior citizens planning hip or knee replacement where surgical bone stock is assessed',
      'Patients monitoring bisphosphonate, denosumab, calcium, or Vitamin D therapy every 1–2 years',
    ],
    sections: [
      {
        heading: 'Why Lumbar Spine, Hip & Forearm Are Scanned Together',
        body: 'Bone mineral density does not decline uniformly across every bone. Trabecular bone in the L1–L4 lumbar vertebrae shows early metabolic and post-menopausal changes first, whereas cortical bone in the femoral neck and distal forearm predicts major hip and wrist fragility fractures. Scanning all three sites prevents blind spots.',
      },
      {
        heading: 'DEXA Bone Scan vs Nuclear Tc-99m Bone Scintigraphy',
        body: 'Unlike an intravenous nuclear medicine bone scan used to detect metastases or active bone infection, a DEXA Bone Scan uses non-invasive external Dual-Energy X-Ray beams with no tracer injection and less radiation than a chest X-ray to quantify bone density.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Does a DEXA Bone Scan require any injection or enclosed MRI tunnel?',
      answer:
        'No. A DEXA Bone Scan is performed on a completely open, padded imaging table with zero injections, contrast dyes, or enclosed tunnels—making it ideal for elderly and claustrophobic patients.',
    }),
    relatedSlugs: [
      'dexa-scan',
      'bone-density-test',
      'bmd-test',
      'osteoporosis-screening',
      'dexa-scan-cost',
      'dexa-for-osteoporosis',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bone-density-test',
    keyword: 'Bone Density Test',
    secondaryKeywords: ['bone strength test', 'DEXA bone density test', 'BMD screening', 'osteopenia test'],
    metaTitle: 'Bone Density Test (DEXA BMD) | Reports From ₹{minPrice}',
    metaDescription:
      'Schedule a painless Bone Density Test (DEXA) from ₹{minPrice} at Henotic Diagnostics. Measures BMD (g/cm²), WHO T-Score & fracture risk in 15 mins without fasting.',
    h1: 'Bone Density Test – Painless DEXA Screening & Same-Day Scores',
    heroSubtitle:
      'Clinical bone strength assessment measuring calcium mineral content across spine, hip, and wrist with clear WHO Normal, Osteopenia & Osteoporosis grading.',
    eyebrow: 'Clinical Bone Strength Screening • NABL & ISO Certified',
    intro:
      'A Bone Density Test measures how tightly packed calcium and key minerals are within your bone matrix, revealing early bone thinning (osteopenia) years before a hairline or hip fracture occurs.',
    quickAnswer:
      'A Bone Density Test uses quick Dual-Energy X-Ray Absorptiometry (DEXA) to measure grams of calcium and bone minerals per square centimeter (g/cm²) at your hip, spine, or forearm. Priced from ₹{minPrice} at Henotic Diagnostics, the test takes 10–15 minutes, needs no fasting, and includes same-day WHO T-Score reporting.',
    primaryImage: dexaImg(
      'Bone Density Test DEXA Examination Table at Henotic Diagnostics',
      'Non-invasive Bone Density Test quantifying skeletal calcium mineral concentration.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Adults over 50 noticing chronic lower back ache, stooped posture, or minor-fall fractures',
      'Women experiencing early or surgical menopause before age 45',
      'Individuals with chronic Vitamin D deficiency, hyperparathyroidism, or celiac malabsorption',
      'Seniors starting annual fall-prevention and geriatric bone health wellness checks',
    ],
    sections: [
      {
        heading: 'What Your Bone Density Test Report Actually Measures',
        body: 'Blood calcium levels stay normal even when skeletons are actively losing mineral reserves. Only a central DEXA Bone Density Test measures true cortical and trabecular mineralization in g/cm², transforming raw attenuation into standardized WHO T-Scores and peer-adjusted Z-Scores.',
      },
      {
        heading: 'Preparing Correctly for an Unskewed Bone Density Reading',
        body: 'Preparation takes minimal effort: eat breakfast and drink water normally, skip calcium tablets or multivitamins for 24 hours beforehand so undissolved pills over the abdomen never inflate lumbar spine readings, and wear metal-free clothing.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Can a blood test replace a DEXA Bone Density Test?',
      answer:
        'No. Serum calcium and Vitamin D blood tests check circulating levels but cannot measure bone mineral density inside your spine or hip. Only a DEXA Bone Density Test diagnoses osteopenia or osteoporosis.',
    }),
    relatedSlugs: [
      'bone-mineral-density-test',
      'bone-density-scan',
      'bone-density-test-cost',
      'bone-density-test-price',
      'bmd-test',
      'dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bmd-test',
    keyword: 'BMD Test',
    secondaryKeywords: ['BMD DEXA scan', 'bone mineral density g/cm2', 'BMD score test', 'BMD test Navi Mumbai'],
    metaTitle: 'BMD Test (Bone Mineral Density) | Cost From ₹{minPrice} – Henotic',
    metaDescription:
      'Book an accurate BMD Test (DEXA) starting at ₹{minPrice} at Henotic Diagnostics. Lumbar spine, hip & forearm BMD (g/cm²), T-Score, Z-Score & FRAX report the same day.',
    h1: 'BMD Test – Bone Mineral Density Scan, T-Score & Same-Day Report',
    heroSubtitle:
      'Quantitative Bone Mineral Density (g/cm²) evaluation using calibrated open-table DEXA technology with serial longitudinal tracking and MD Radiology verification.',
    eyebrow: 'Quantitative BMD Testing • WHO T-Score & Z-Score',
    intro:
      'A BMD Test (Bone Mineral Density scan) quantifies exact skeletal mineralization in g/cm² at weight-bearing bones so physicians can grade fracture vulnerability and start preventive therapy early.',
    quickAnswer:
      'A BMD Test (Bone Mineral Density test) uses Dual-Energy X-Ray Absorptiometry to quantify bone calcium concentration (g/cm²) and generate WHO T-Scores and Z-Scores. At Henotic Diagnostics, BMD tests start at ₹{minPrice} (3 Body Parts ₹{threeSitePrice}), take 15 minutes with no fasting, and release same-day reports.',
    primaryImage: dexaImg(
      'BMD Test Bone Mineral Density DEXA Workstation at Henotic Diagnostics',
      'Calibrated BMD Test calculating lumbar spine and hip g/cm² mineral density.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients prescribed a baseline BMD workup by orthopedic, spine, or gynecology consultants',
      'Adults aged 45+ with family history of parental hip fracture or stooped thoracic spine',
      'Rheumatoid arthritis or autoimmune patients receiving intermittent glucocorticoid courses',
      'Athletes and endurance runners screened for stress-fracture risk or low energy availability',
    ],
    sections: [
      {
        heading: 'Central DEXA BMD vs Peripheral Heel Ultrasound Screening',
        body: 'Portable heel or finger screening camp machines often produce false-positive or non-reproducible estimates. Clinical guidelines strictly require Central DEXA BMD measurement at the Lumbar Spine (L1–L4) and Proximal Femur/Hip to diagnose osteoporosis and track treatment response reliably.',
      },
      {
        heading: 'Serial BMD Repeat Testing Frequency Explained',
        body: 'Patients on active osteoporosis medication or borderline osteopenia usually repeat their BMD Test every 12 to 24 months on the same calibrated system—allowing our reporting software to calculate statistically significant least-significant-change percentages.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'What is a normal BMD T-Score on a BMD Test report?',
      answer:
        'A T-Score of -1.0 or higher reflects normal bone mineral density, -1.0 to -2.5 indicates osteopenia (early bone thinning), and -2.5 or lower confirms osteoporosis under World Health Organization criteria.',
    }),
    relatedSlugs: [
      'bmd-test-price',
      'bmd-test-cost',
      'bmd-dexa-scan',
      'bmd-dexa',
      'bmd-dxa',
      'bone-mineral-density-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bone-mineral-density-test',
    keyword: 'Bone Mineral Density Test',
    secondaryKeywords: ['BMD DEXA evaluation', 'bone calcium density test', 'DEXA spine hip BMD'],
    metaTitle: 'Bone Mineral Density Test (DEXA) | Reports From ₹{minPrice}',
    metaDescription:
      'Get a clinical Bone Mineral Density Test from ₹{minPrice} at Henotic Diagnostics. Measures spinal, hip & wrist mineral grams/cm², WHO T-Scores & FRAX risk with same-day PDF.',
    h1: 'Bone Mineral Density Test – Precision DXA Evaluation & Reports',
    heroSubtitle:
      'High-reproducibility central bone mineral densitometry quantifying cortical and trabecular calcium density with same-day specialist sign-off.',
    eyebrow: 'Central DXA Densitometry • Spine, Hip & Forearm',
    intro:
      'Our Bone Mineral Density Test combines dual-energy X-ray attenuation precision with Indian normative reference curves, giving clinicians trustworthy g/cm² measurements across spine, femoral neck, and forearm.',
    quickAnswer:
      'A Bone Mineral Density Test quantifies mineral grams per square centimeter (g/cm²) at fracture-prone sites using painless Dual-Energy X-Ray Absorptiometry. Priced from ₹{minPrice} across {panelCount} DEXA panels at Henotic Diagnostics, it finishes in 10–15 minutes without fasting and provides same-day digital PDF and printed reports.',
    primaryImage: dexaImg(
      'Bone Mineral Density Test Clinical DEXA Suite at Henotic Diagnostics',
      'Dual-energy X-ray Bone Mineral Density Test delivering precise spine and hip T-Scores.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-WHOLE', 'DEXA-SINGLE'],
    whoShouldBook: [
      'Post-menopausal women and older men requiring baseline mineral density documentation',
      'Patients with chronic kidney disease, thyroid excess, or parathyroid disorders',
      'Individuals with low body weight (BMI below 18.5) or long-standing Vitamin D deficiency',
      'Surgical spine candidates needing bone quality assessment ahead of instrumentation',
    ],
    sections: [
      {
        heading: 'How Bone Mineral Content (BMC) & Area Determine Your BMD',
        body: 'Your Bone Mineral Density value equals Bone Mineral Content measured in grams divided by the projected bone area in square centimeters (g/cm²). Tracking both variables ensures height and frame size differences do not distort longitudinal comparisons.',
      },
      {
        heading: 'When Secondary Causes Prompt a Z-Score Review',
        body: 'In younger adults under 50 and pre-menopausal women, an age- and sex-matched Z-Score at or below -2.0 triggers evaluation for hidden secondary drivers like celiac disease, malabsorption, hyperthyroidism, or steroid exposure.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Does a Bone Mineral Density Test hurt or require anesthesia?',
      answer:
        'Not at all. You simply lie still on a padded open table for 10–15 minutes while an overhead scanning arm passes above you without touching your body.',
    }),
    relatedSlugs: [
      'bone-mineral-density-test-price',
      'bone-mineral-density-test-cost',
      'bmd-test',
      'bone-density-test',
      'dexa-bone-density',
      'dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bone-density-scan',
    keyword: 'Bone Density Scan',
    secondaryKeywords: ['DEXA bone density scan', 'spine hip bone scan', 'osteopenia scan near me'],
    metaTitle: 'Bone Density Scan (DEXA) | Fast Open-Table BMD From ₹{minPrice}',
    metaDescription:
      'Book an open-table Bone Density Scan from ₹{minPrice} at Henotic Diagnostics. Painless 15-min spine, hip & forearm scanning with WHO T-Scores & same-day PDF report.',
    h1: 'Bone Density Scan – Fast Open-Table DEXA Scanning & Reports',
    heroSubtitle:
      'Comfortable open-architecture bone density scanning for seniors, adults, and post-menopausal women with zero tunnel confinement and same-day reporting.',
    eyebrow: 'Open-Table Radiology • Zero Claustrophobia',
    intro:
      'Designed specifically for senior comfort and diagnostic precision, our Bone Density Scan eliminates closed MRI tunnels and contrast needles while measuring deep spinal and femoral bone architecture.',
    quickAnswer:
      'A Bone Density Scan is a fast, non-invasive DEXA imaging test that captures exact mineral density across the hip, spine, or full skeleton in 10–15 minutes. Starting at ₹{minPrice} at Henotic Diagnostics, it involves ultra-low radiation, no fasting, and same-day MD radiologist reports.',
    primaryImage: dexaImg(
      'Bone Density Scan Open Table System at Henotic Diagnostics',
      'Open-architecture Bone Density Scan unit ideal for senior and claustrophobic visitors.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Claustrophobic patients anxious about closed scanners who need reassuring open-table imaging',
      'Women 50+ and men 65+ seeking painless osteoporosis screening',
      'Adults with unexplained height loss exceeding 1.5 inches or kyphotic posture changes',
      'Patients tracking structural recovery alongside orthopaedic spine therapy',
    ],
    sections: [
      {
        heading: 'Comfort-First Positioning for Senior Citizens & Spine Patients',
        body: 'Because many visitors arriving for a Bone Density Scan experience lower-back stiffness or knee pain, our radiology technologists provide supportive leg elevation blocks that flatten the lumbar lordosis comfortably while aligning the femoral neck precisely.',
      },
      {
        heading: 'Ultra-Low Radiation Safety Under AERB Guidelines',
        body: 'A single Bone Density Scan imparts a tiny effective dose—typically less than a day of natural background sunlight—making routine baseline and repeat monitoring thoroughly safe for non-pregnant adults.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'How early before my Bone Density Scan should I arrive?',
      answer:
        'Arriving 10–15 minutes prior to your slot is plenty for weight/height logging, prescription review, and quick metal-free garment check before your scan begins.',
    }),
    relatedSlugs: [
      'bone-density-test',
      'dexa-bone-scan',
      'dexa-scan-test',
      'bone-density-exam',
      'dexa-scan',
      'bone-density-test-cost',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dexa-test',
    keyword: 'DEXA Test',
    secondaryKeywords: ['DXA test', 'DEXA screening test', 'DEXA test cost', 'osteoporosis DEXA test'],
    metaTitle: 'DEXA Test: Procedure, Prep & Scan Cost From ₹{minPrice}',
    metaDescription:
      'Learn what happens during a DEXA Test and book from ₹{minPrice} at Henotic Diagnostics. No fasting needed; lumbar spine, hip & body composition reports in 15 mins.',
    h1: 'DEXA Test – Preparation, Procedure, WHO Scores & Transparent Pricing',
    heroSubtitle:
      'Complete clinical guide and same-day booking for Single-Site, 3 Body Parts, and Whole Body DEXA Tests at Henotic Diagnostics.',
    eyebrow: 'Patient-Friendly Diagnostics • Same-Day Verification',
    intro:
      'Whether your doctor ordered a DEXA Test for post-menopausal bone evaluation, steroid monitoring, or whole-body fat and muscle mapping, our calibrated dual-energy system delivers clear answers in a single brief visit.',
    quickAnswer:
      'A DEXA Test (Dual-Energy X-Ray Absorptiometry) measures bone mineral density and body composition using negligible radiation in 10–15 minutes. Starting from ₹{minPrice} at Henotic Diagnostics, the DEXA Test requires no fasting—just skip calcium supplements for 24 hours—and delivers same-day T-Score reports.',
    primaryImage: dexaImg(
      'DEXA Test Patient Registration and Scanning Procedure at Henotic Diagnostics',
      'Step-by-step DEXA Test evaluation with calibrated T-Score and body composition output.',
    ),
    featuredPanelCodes: ['DEXA-SINGLE', 'DEXA-3SITE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'First-time visitors asking what preparation, clothing, or timing their DEXA Test requires',
      'Post-menopausal women or seniors prescribed spine and hip BMD measurements',
      'Individuals with recent CT contrast scans scheduling after a safe 7–10 day clearance',
      'Adults tracking body composition alongside skeletal density on a single scan',
    ],
    sections: [
      {
        heading: 'Exact Step-by-Step Walkthrough of a DEXA Test',
        body: 'First, our desk logs height, weight, and medical history. Next, after verifying no metal zippers or belts remain over the scan field, you rest flat for 10–15 minutes while the overhead fan-beam sweeps quietly without touching you. Finally, MD Radiologists verify positioning and release your PDF.',
      },
      {
        heading: 'Three Transparent DEXA Test Tiers for Different Needs',
        body: 'Choose Single-Site DEXA Test (₹4,500) when monitoring one bone zone, 3 Body Parts DEXA Test (₹4,950) for comprehensive spine, hip, and wrist osteoporosis evaluation, or Whole Body DEXA Test (₹6,000) to include adipose and lean-mass body composition.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Can I eat breakfast or drink tea before taking a DEXA Test?',
      answer:
        'Yes. Unlike abdominal ultrasounds or fasting lipid panels, no fasting is required for a DEXA Test—simply pause calcium pills 24 hours beforehand.',
    }),
    relatedSlugs: [
      'dexa-scan-test',
      'dexa-test-cost',
      'dexa-test-price',
      'dexa-test-for-osteoporosis',
      'dexa-test-for-body-fat',
      'dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dexa-scan-test',
    keyword: 'DEXA Scan Test',
    secondaryKeywords: ['DEXA scan test cost', 'BMD DEXA scan test', 'open table DEXA scan'],
    metaTitle: 'DEXA Scan Test: Single, 3-Site & Full Body From ₹{minPrice}',
    metaDescription:
      'Book a certified DEXA Scan Test starting at ₹{minPrice} at Henotic Diagnostics. Painless 15-min spine, hip, forearm & body fat scan with WHO T-Scores & same-day PDF.',
    h1: 'DEXA Scan Test – Certified Bone & Body Composition Assessment',
    heroSubtitle:
      'Calibrated dual-energy X-ray scanning combining central spine/hip osteoporosis grading with optional visceral fat and lean muscle mass analytics.',
    eyebrow: 'Certified Radiology Testing • NABL & AERB Standards',
    intro:
      'Combining rapid acquisition with MD Radiologist verification, a DEXA Scan Test gives patients and physicians unambiguous diagnostic numbers without procedural pain, contrast dye, or recovery time.',
    quickAnswer:
      'A DEXA Scan Test measures skeletal mineral density and soft-tissue composition with two low-dose X-ray wavelengths in under 15 minutes. Available 24/7 at Henotic Diagnostics from ₹{minPrice} (3-Site ₹{threeSitePrice}, Whole Body ₹{wholeBodyPrice}), it needs no fasting and provides same-day digital PDF and printed reports.',
    primaryImage: dexaImg(
      'DEXA Scan Test Radiology Suite at Henotic Diagnostics',
      'Certified DEXA Scan Test assessing lumbar spine, hip, forearm, and full-body BMD.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-WHOLE', 'DEXA-SINGLE'],
    whoShouldBook: [
      'Adults needing combined osteoporosis clearance and body composition benchmarks',
      'Endocrinology patients monitoring thyroid or parathyroid bone turnover',
      'Women 50+ seeking preventive skeletal screening every 1–2 years',
      'Orthopedic outpatients needing pre-operative bone quality evaluation',
    ],
    sections: [
      {
        heading: 'How Our Quality Controls Protect DEXA Scan Test Reproducibility',
        body: 'Phantom calibration runs daily on our DEXA suite before patient intake so millimeter region-of-interest placement across L1–L4 vertebrae and the femoral neck remains consistent whenever you return for follow-up scans.',
      },
      {
        heading: 'Instant Digital PDF Sharing With Your Treating Specialist',
        body: 'Every DEXA Scan Test includes high-resolution color-coded densitometry plots, WHO T-Score zone bars, FRAX® metrics (on 3-Site and Whole Body panels), and structured physician notes delivered directly to WhatsApp.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Does metal surgical hardware disqualify me from a DEXA Scan Test?',
      answer:
        'No. Just tell your technologist about any hip prostheses, spinal rods, or screws beforehand so they scan the unaffected contralateral hip, forearm (33% radius), or uninstrumented vertebrae.',
    }),
    relatedSlugs: [
      'dexa-scan',
      'dexa-test',
      'bmd-dexa-scan',
      'dexa-bone-scan',
      'dexa-scan-cost',
      'bone-density-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bone-densitometry-test',
    keyword: 'Bone Densitometry Test',
    secondaryKeywords: ['DEXA bone densitometry', 'skeletal densitometry test', 'bone densitometry cost'],
    metaTitle: 'Bone Densitometry Test (DEXA) | Same-Day Report From ₹{minPrice}',
    metaDescription:
      'Schedule a clinical Bone Densitometry Test from ₹{minPrice} at Henotic Diagnostics. Central spine, hip & wrist DXA measurement with FRAX® 10-year fracture scoring.',
    h1: 'Bone Densitometry Test – Central DXA Scan & Fracture Risk Scoring',
    heroSubtitle:
      'Evidence-based skeletal densitometry calibrated to international ISCD standards for osteopenia reversal, osteoporosis staging, and longitudinal therapy tracking.',
    eyebrow: 'ISCD-Aligned Densitometry • Spine, Hip & Radius',
    intro:
      'Bone densitometry translates sub-millimeter X-ray photon absorption across bone and soft tissue into reproducible clinical density profiles used worldwide by rheumatologists, endocrinologists, and spine surgeons.',
    quickAnswer:
      'A Bone Densitometry Test measures how densely calcium and minerals are packed within bones at high-fracture sites using Dual-Energy X-Ray Absorptiometry. Priced from ₹{minPrice} at Henotic Diagnostics (3 Body Parts ₹{threeSitePrice}), the 15-minute non-invasive exam needs zero fasting and issues same-day WHO T-Score and FRAX® reports.',
    primaryImage: dexaImg(
      'Bone Densitometry Test Clinical DXA Imaging at Henotic Diagnostics',
      'Central DXA Bone Densitometry Test computing T-Score, Z-Score, and FRAX risk.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients undergoing rheumatology or endocrine evaluation for secondary bone loss',
      'Individuals on aromatase inhibitors or androgen-deprivation therapy',
      'Post-menopausal women tracking lifestyle, dietary, or pharmacological bone gains',
      'Seniors above 65 wanting comprehensive 3-site osteoporosis prevention',
    ],
    sections: [
      {
        heading: 'ISCD Region-of-Interest Standards in Bone Densitometry',
        body: 'Following International Society for Clinical Densitometry (ISCD) rules, our radiologists analyze lumbar spine L1–L4 (excluding arthritic osteophytes when skewed) alongside bilateral femoral neck/total hip and non-dominant forearm regions.',
      },
      {
        heading: 'Combining BMD With 10-Year FRAX® Clinical Probability',
        body: 'Even patients with borderline Osteopenia (T-Score -1.5 to -2.4) can face higher fracture odds if steroid use, smoking, or prior fractures exist. Integrating femoral neck BMD into FRAX® clarifies exactly when active therapy helps most.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Why does Bone Densitometry measure the forearm alongside spine and hip?',
      answer:
        'The 33% distal forearm radius is especially valuable in hyperparathyroidism, severe obesity, or patients with metallic implants or severe spinal arthritis affecting lumbar or hip readings.',
    }),
    relatedSlugs: [
      'dexa-bone-densitometry',
      'bone-densitometry-test-cost',
      'bone-mineral-density-test',
      'dexa-bone-density',
      'osteoporosis-screening',
      'dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dexa-bone-density',
    keyword: 'DEXA Bone Density',
    secondaryKeywords: ['DXA bone density', 'DEXA bone density test', 'BMD DEXA score'],
    metaTitle: 'DEXA Bone Density Scan: Accurate BMD & T-Scores From ₹{minPrice}',
    metaDescription:
      'Check your DEXA Bone Density from ₹{minPrice} at Henotic Diagnostics. Painless 15-min Lumbar Spine, Hip & Forearm scan with WHO T-Score & MD Radiologist verification.',
    h1: 'DEXA Bone Density – Precision Lumbar Spine, Hip & Forearm BMD',
    heroSubtitle:
      'Reliable central bone density profiling distinguishing normal mineralization, early osteopenia, and actionable osteoporosis with same-day reporting.',
    eyebrow: 'Dual-Energy Precision • Calibrated Reference Curves',
    intro:
      'Measuring DEXA Bone Density accurately empowers physicians to protect vertebral and hip strength before painful fragility fractures compromise independence and mobility.',
    quickAnswer:
      'DEXA Bone Density testing evaluates bone strength by measuring mineral concentration (g/cm²) at the lumbar spine, hip, and forearm via ultra-low-dose dual-energy X-rays. At Henotic Diagnostics, packages start at ₹{minPrice} (3-Site Gold Standard ₹{threeSitePrice}), take 15 minutes with no fasting, and provide same-day verified reports.',
    primaryImage: dexaImg(
      'DEXA Bone Density Evaluation Suite at Henotic Diagnostics',
      'Measuring spine, hip, and wrist DEXA bone density cleanly in 15 minutes.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Adults seeking early warning detection of silent bone thinning before any fracture',
      'Post-menopausal women establishing a baseline adult peak bone reference comparison',
      'Patients with Vitamin D levels persistently below 20 ng/mL on blood panels',
      'Elderly patients experiencing balance instability or recurrent mild back discomfort',
    ],
    sections: [
      {
        heading: 'How Peak Adult Reference Curves Define DEXA Bone Density Scores',
        body: 'Your measured BMD is statistically expressed in standard deviations relative to healthy young adults (T-Score) and relative to individuals of your exact chronological age and sex (Z-Score), ensuring accurate diagnosis across every age bracket.',
      },
      {
        heading: 'Preventing Artifact Errors During Acquisition',
        body: 'Wait 7–10 days after barium X-rays, IV contrast CT, or nuclear medicine scans before scheduling a DEXA Bone Density check, as residual contrast agents artificially elevate measured skeletal attenuation.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Does DEXA Bone Density vary between left and right hip?',
      answer:
        'Minor side-to-side variations are common, which is why central densitometry evaluates the hip region systematically and uses the lowest validated T-Score at the femoral neck or total hip for clinical staging.',
    }),
    relatedSlugs: [
      'dxa-bone-density',
      'bone-density-test',
      'dexa-bone-scan',
      'bmd-dexa-scan',
      'osteoporosis-on-dexa-scan',
      'dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dxa-bone-density',
    keyword: 'DXA Bone Density',
    secondaryKeywords: ['DXA scan', 'DXA BMD scan', 'DXA vs DEXA terminology'],
    metaTitle: 'DXA Bone Density Scan | WHO T-Score & BMD From ₹{minPrice}',
    metaDescription:
      'Schedule a DXA Bone Density scan starting at ₹{minPrice} at Henotic Diagnostics. Open-table Lumbar Spine, Hip & Forearm DXA densitometry with same-day MD reports.',
    h1: 'DXA Bone Density – Dual-Energy X-Ray Absorptiometry & Clinical Guide',
    heroSubtitle:
      'Scientifically denoted DXA (identical to DEXA) scanning delivering reproducible bone mineral density, T-Scores, Z-Scores, and optional body composition.',
    eyebrow: 'DXA / DEXA Standard • WHO Diagnostic Benchmark',
    intro:
      'Whether your endocrinology or orthopedic prescription specifies DXA Bone Density or DEXA Scan, both refer to the exact same Dual-Energy X-Ray Absorptiometry gold-standard test available round the clock at Henotic Diagnostics.',
    quickAnswer:
      'DXA Bone Density (officially Dual-Energy X-Ray Absorptiometry, commonly written DEXA) measures bone mineral content across the hip, spine, and forearm in 10–15 minutes. Starting at ₹{minPrice} at Henotic Diagnostics, DXA requires no fasting, emits less radiation than a chest X-ray, and delivers same-day digital PDF reports.',
    primaryImage: dexaImg(
      'DXA Bone Density Absorptiometry Scanner at Henotic Diagnostics',
      'Calibrated DXA Bone Density workstation assessing osteoporosis and osteopenia risk.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients carrying prescriptions written specifically for DXA Bone Density or Central DXA',
      'Adults undergoing metabolic, parathyroid, or malabsorption bone workups',
      'Women 50+ and men 65+ due for guideline-driven skeletal density screening',
      'Patients seeking Whole Body DXA composition alongside mineral density metrics',
    ],
    sections: [
      {
        heading: 'DXA vs DEXA: Understanding Clinical Medical Abbreviations',
        body: 'International radiology societies adopted the formal acronym DXA (Dual-Energy X-Ray Absorptiometry), while clinicians and patients widely search DEXA. Both describe identical dual-photon X-ray bone mineral technology with zero difference in equipment or output.',
      },
      {
        heading: 'What Makes Central DXA Superior to Wrist/Heel Screeners',
        body: 'Peripheral heel ultrasound or finger scans cannot reliably verify treatment progress after starting calcium or bisphosphonates. Central DXA captures precision lumbar and hip measurements recommended for true diagnosis.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Is a DXA Bone Density scan identical to a DEXA scan?',
      answer:
        'Yes. DXA is the official medical acronym for Dual-Energy X-Ray Absorptiometry, and DEXA is the commonly used name for the exact same test.',
    }),
    relatedSlugs: [
      'dexa-bone-density',
      'dxa-near-me',
      'dxa-cost',
      'dxa-body-fat',
      'dxa-scan-osteoporosis',
      'bmd-dxa',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bmd-dexa-scan',
    keyword: 'BMD DEXA Scan',
    secondaryKeywords: ['BMD DEXA cost', 'bone mineral density DEXA', 'spine hip BMD DEXA'],
    metaTitle: 'BMD DEXA Scan: 3-Site Spine & Hip BMD From ₹{minPrice}',
    metaDescription:
      'Book a certified BMD DEXA Scan starting at ₹{minPrice} (3 Body Parts ₹{threeSitePrice}) at Henotic Diagnostics. Painless 15-min open-table imaging with same-day PDF report.',
    h1: 'BMD DEXA Scan – Integrated Bone Mineral Density & Osteoporosis Screen',
    heroSubtitle:
      'Combined BMD and FRAX® densitometry evaluating spine, dual hip, and forearm strength under strict NABL, ISO, and AERB quality governance.',
    eyebrow: 'Integrated BMD & FRAX® • Same-Day Digital PDF',
    intro:
      'A combined BMD DEXA Scan equips both patients and specialists with exact quantitative bone density readings plus automated WHO diagnostic zone classification on one clear same-day report.',
    quickAnswer:
      'A BMD DEXA Scan combines Dual-Energy X-Ray Absorptiometry with quantitative Bone Mineral Density calculation at key fracture zones. Available from ₹{minPrice} (3 Body Parts ₹{threeSitePrice}) at Henotic Diagnostics, the 15-minute painless procedure requires no fasting and releases same-day WHO T-Score and Z-Score reports.',
    primaryImage: dexaImg(
      'BMD DEXA Scan Lumbar Spine and Femoral Neck Assessment at Henotic Diagnostics',
      'High-precision BMD DEXA Scan displaying color-coded bone mineral density mapping.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients whose physician wrote BMD + DEXA Scan for complete fracture risk stratification',
      'Individuals comparing serial bone density progress against past DEXA baselines',
      'Women after menopause or hysterectomy seeking targeted hip & spine screening',
      'Seniors above 60 needing clear pre-consultation densitometry before orthopedic visits',
    ],
    sections: [
      {
        heading: 'How BMD DEXA Tracks Improvement During Bone Therapy',
        body: 'Because bone turnover responds gradually over 12–24 months, consistent region-of-interest alignment during every BMD DEXA Scan ensures your specialist sees genuine mineral density improvement rather than positioning noise.',
      },
      {
        heading: 'Fast Same-Day Reporting for Outstation & Working Visitors',
        body: 'With 24-hour center access in Sector 15 Kharghar and same-day WhatsApp PDF release, working professionals and accompanying family caregivers finish their BMD DEXA Scan inside a single short visit.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Should I bring old X-rays or only previous BMD DEXA Scan reports?',
      answer:
        'Always carry previous BMD DEXA Scan reports (with printed T-Scores and g/cm² values) so our software and radiologist can chart accurate serial changes.',
    }),
    relatedSlugs: [
      'bmd-dexa',
      'bmd-dxa',
      'bmd-test',
      'dexa-scan',
      'dexa-bone-scan',
      'bmd-test-price',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bmd-dexa',
    keyword: 'BMD DEXA',
    secondaryKeywords: ['BMD DEXA test', 'BMD DEXA cost', 'spine hip BMD DEXA scan'],
    metaTitle: 'BMD DEXA Test | Accurate Spine, Hip & Wrist Scan From ₹{minPrice}',
    metaDescription:
      'Get your BMD DEXA test from ₹{minPrice} at Henotic Diagnostics. Painless 15-minute scan for WHO T-Score, Z-Score & osteoporosis staging with same-day MD Radiologist report.',
    h1: 'BMD DEXA – Bone Mineral Density Evaluation & Same-Day Report',
    heroSubtitle:
      'Quantitative skeletal densitometry pairing calibrated dual-energy acquisition with MD Radiologist verification across all age groups.',
    eyebrow: 'BMD & DEXA Diagnostics • 15-Minute Open Scan',
    intro:
      'Physicians routinely abbreviate Bone Mineral Density Dual-Energy X-Ray Absorptiometry as BMD DEXA—the definitive clinical investigation to catch bone loss early and measure osteoporosis severity.',
    quickAnswer:
      'BMD DEXA stands for Bone Mineral Density testing via Dual-Energy X-Ray Absorptiometry, the clinical standard to diagnose osteopenia and osteoporosis. At Henotic Diagnostics, BMD DEXA scans begin at ₹{minPrice} across {panelCount} panels, take 10–15 minutes with zero fasting, and deliver verified same-day PDF reports.',
    primaryImage: dexaImg(
      'BMD DEXA Clinical Evaluation at Henotic Diagnostics',
      'Quantitative BMD DEXA evaluation revealing spine, hip, and forearm T-Scores.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients prescribed BMD DEXA on orthopedic, neurosurgery, or gynecology pads',
      'Adults aged 50+ with Vitamin D insufficiency or sedentary indoor routines',
      'Patients evaluating vertebral osteopenia alongside back discomfort',
      'Individuals seeking complete Whole Body BMD + body fat metrics',
    ],
    sections: [
      {
        heading: 'Three Actionable Numbers Inside Every BMD DEXA Summary',
        body: 'Your report displays absolute Bone Mineral Density in g/cm², your WHO T-Score indicating osteopenia or osteoporosis grade, and your peer-matched Z-Score highlighting unexpected secondary bone loss relative to your age.',
      },
      {
        heading: 'Walk-In Convenience Without Laboratory Fasting Hassles',
        body: 'Unlike morning fasting blood packages, BMD DEXA appointments run seamlessly throughout the day and evening after normal meals—just pause calcium supplements 24 hours ahead.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Does BMD DEXA require fasting or stopping blood pressure medicines?',
      answer:
        'No. Eat normally and continue non-calcium daily prescriptions such as blood pressure or diabetes medicines; only pause calcium supplements for 24 hours.',
    }),
    relatedSlugs: [
      'bmd-dexa-scan',
      'bmd-dxa',
      'bmd-test',
      'bmd-test-cost',
      'dexa-scan',
      'bone-density-test',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bmd-dxa',
    keyword: 'BMD DXA',
    secondaryKeywords: ['BMD DXA scan', 'DXA BMD test', 'bone mineral density DXA'],
    metaTitle: 'BMD DXA Scan: Bone Mineral Density From ₹{minPrice} – Henotic',
    metaDescription:
      'Book a calibrated BMD DXA scan starting at ₹{minPrice} at Henotic Diagnostics. Painless 15-min Spine, Hip & Forearm DXA with WHO T-Score, Z-Score & FRAX® report.',
    h1: 'BMD DXA – Standard Bone Mineral Density Absorptiometry',
    heroSubtitle:
      'International ISCD-compliant BMD DXA scanning quantifying cortical and trabecular mineralization with transparent tiered pricing and same-day PDF delivery.',
    eyebrow: 'Standard DXA Protocol • NABL & AERB Certified',
    intro:
      'Clinicians use the shorthand BMD DXA to specify quantitative Bone Mineral Density evaluation on a calibrated Dual-Energy X-Ray Absorptiometry platform—the benchmark test for osteoporosis risk.',
    quickAnswer:
      'A BMD DXA test measures Bone Mineral Density (g/cm²) using standard Dual-Energy X-Ray Absorptiometry at lumbar spine, hip, or forearm sites. Priced from ₹{minPrice} (3-Site ₹{threeSitePrice}) at Henotic Diagnostics, the painless 15-minute open-table exam requires no fasting and provides same-day radiologist reports.',
    primaryImage: dexaImg(
      'BMD DXA Spine and Hip Scan Suite at Henotic Diagnostics',
      'ISCD-aligned BMD DXA imaging delivering reproducible bone strength profiles.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Rheumatology, endocrinology, and geriatric patients prescribed BMD DXA evaluation',
      'Post-menopausal women establishing baseline bone reserve benchmarks',
      'Adults over 50 with prior minor-trauma fracture or prolonged steroid use',
      'Health-conscious patients combining full-body BMD with visceral fat screening',
    ],
    sections: [
      {
        heading: 'Standardized Reporting Compatible With Specialists Worldwide',
        body: 'Because BMD DXA reports strictly follow WHO diagnostic cutoffs (-1.0 and -2.5 T-Score) and ISCD formatting, your digital PDF and printed plates integrate directly into orthopedic, endocrine, and preventive care plans anywhere.',
      },
      {
        heading: 'Safe Positioning for Arthritis, Scoliosis & Joint Replacements',
        body: 'Our experienced technologists adjust region boxes cleanly around degenerative osteophytes or unilateral hip prostheses, using the unaffected hip or distal forearm radius to preserve diagnostic validity.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Which anatomical site decides diagnosis if spine and hip T-Scores differ on BMD DXA?',
      answer:
        'Following WHO guidelines, the lowest valid T-Score among the Lumbar Spine, Total Hip, Femoral Neck, or 33% Forearm determines overall osteopenia or osteoporosis classification.',
    }),
    relatedSlugs: [
      'bmd-dexa',
      'bmd-dexa-scan',
      'dxa-bone-density',
      'dxa-cost',
      'bmd-test',
      'osteoporosis-dxa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dexa-bone-densitometry',
    keyword: 'DEXA Bone Densitometry',
    secondaryKeywords: ['bone densitometry DEXA', 'clinical bone densitometry', 'lumbar hip densitometry'],
    metaTitle: 'DEXA Bone Densitometry | Spine, Hip & Body Scan From ₹{minPrice}',
    metaDescription:
      'Get calibrated DEXA Bone Densitometry from ₹{minPrice} at Henotic Diagnostics. Measures BMD, WHO T-Scores, Z-Scores & FRAX® fracture risk with same-day MD reports.',
    h1: 'DEXA Bone Densitometry – Quantitative Skeletal Mineral Assessment',
    heroSubtitle:
      'Clinical dual-energy bone densitometry tailored for spine surgeons, orthopaedists, endocrinologists, and preventive bone wellness.',
    eyebrow: 'Precision Densitometry • 10–15 Minute Exam',
    intro:
      'DEXA Bone Densitometry transforms non-invasive dual-wavelength X-ray scanning into crisp quantitative mineralization trends, diagnosing progressive bone thinning before vertebral compression or hip fractures happen.',
    quickAnswer:
      'DEXA Bone Densitometry quantifies exact calcium mineral density (g/cm²) across weight-bearing bones using two low-dose X-ray energies. Available 24 hours at Henotic Diagnostics from ₹{minPrice} (3-Site ₹{threeSitePrice}), it takes 15 minutes with no fasting and issues same-day radiologist-signed WHO T-Score reports.',
    primaryImage: dexaImg(
      'DEXA Bone Densitometry Precision Unit at Henotic Diagnostics',
      'DEXA Bone Densitometry quantifying spine, hip, and wrist skeletal mineralization.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients undergoing specialist management for spinal disc, posture, or osteoporotic fragility',
      'Women transitioning through menopause or post-oophorectomy estrogen loss',
      'Individuals receiving thyroid suppression, steroids, or bariatric nutritional follow-up',
      'Adults aged 50+ seeking long-term preventive bone health monitoring',
    ],
    sections: [
      {
        heading: 'Precision vs Accuracy in Clinical DEXA Bone Densitometry',
        body: 'Accuracy detects whether you have osteopenia or osteoporosis today; precision (low least-significant-change coefficient) detects whether your bone-building medication worked 12 months later. Daily phantom QC protects both at our facility.',
      },
      {
        heading: 'Same-Day Consultation-Ready PDF & Printed Charts',
        body: 'Walk out or download via WhatsApp the same day with full numeric BMD tables, color WHO T-Score bars, FRAX® calculations, and clear radiologist clinical impressions ready for your doctor.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'How often can DEXA Bone Densitometry safely be repeated?',
      answer:
        'Because radiation exposure is ultra-low (less than a chest X-ray), repeat DEXA Bone Densitometry every 1 to 2 years is safe and routinely advised to monitor bone therapy.',
    }),
    relatedSlugs: [
      'bone-densitometry-test',
      'bone-densitometry-test-cost',
      'dexa-bone-scan',
      'dexa-bone-density',
      'osteoporosis-screening',
      'dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bone-density-exam',
    keyword: 'Bone Density Exam',
    secondaryKeywords: ['DEXA bone density exam', 'annual bone exam', 'post-menopause bone exam'],
    metaTitle: 'Bone Density Exam (DEXA) | Fast Open Screening From ₹{minPrice}',
    metaDescription:
      'Book a quick, painless Bone Density Exam from ₹{minPrice} at Henotic Diagnostics. Open-table DEXA scan with WHO T-Scores, FRAX® risk & same-day digital PDF report.',
    h1: 'Bone Density Exam – Painless Preventive Screening & Same-Day Scores',
    heroSubtitle:
      'Gentle 15-minute preventive bone wellness exam evaluating hip, spine, and forearm mineral strength with zero needles or enclosed tunnels.',
    eyebrow: 'Preventive Bone Exam • Wheelchair-Friendly Center',
    intro:
      'Recommended by clinical guidelines for women 65+, men 70+, and at-risk adults over 50, a preventive Bone Density Exam establishes your skeletal reserve early when diet, exercise, and medical care are most effective.',
    quickAnswer:
      'A Bone Density Exam is a painless 10–15 minute DEXA scan checking bone mineral density at key fracture sites like the spine and hip. Priced from ₹{minPrice} at Henotic Diagnostics, the exam needs no fasting, avoids closed tunnels, and delivers same-day MD-verified WHO T-Score results.',
    primaryImage: dexaImg(
      'Bone Density Exam Patient Care Suite at Henotic Diagnostics',
      'Gentle preventive Bone Density Exam performed on an open padded DEXA table.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Women aged 50–65+ completing post-menopausal preventive wellness exams',
      'Men aged 65+ or earlier with family fracture history or low testosterone risk',
      'Adults noticing back fatigue, postural rounding, or height loss over 1.5 inches',
      'Corporate and senior preventive health visitors adding bone health to annual labs',
    ],
    sections: [
      {
        heading: 'What to Expect During Your 15-Minute Bone Density Exam',
        body: 'From arrival to exit, the visit stays relaxed and stress-free: brief height and weight measurement, simple removal of belt buckles or metal zips, 10–15 minutes lying comfortably on an open table, and same-day WhatsApp reporting.',
      },
      {
        heading: 'Pairing Bone Density With Vitamin D, Calcium & Metabolic Labs',
        body: 'For patients looking to investigate why bone density dropped, our integrated pathology lab can conveniently draw Vitamin D, serum calcium, phosphorus, PTH, and thyroid panels during the exact same center visit.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'Is a doctor referral mandatory for a preventive Bone Density Exam?',
      answer:
        'A prescription helps ensure the optimal sites (Single-Site, 3 Body Parts, or Whole Body) are scanned, and our on-site clinical desk can guide preventive candidates cleanly at booking.',
    }),
    relatedSlugs: [
      'bone-density-test',
      'bone-density-scan',
      'osteoporosis-screening',
      'dexa-scan',
      'dexa-scan-near-me',
      'bone-density-test-price',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'bone-scan-test',
    keyword: 'Bone Scan Test',
    secondaryKeywords: ['bone density scan test', 'DEXA bone scan test', 'osteoporosis bone scan test'],
    metaTitle: 'Bone Scan Test (DEXA BMD) | Open Scan & Report From ₹{minPrice}',
    metaDescription:
      'Book a non-invasive Bone Scan Test (DEXA BMD) from ₹{minPrice} at Henotic Diagnostics. Measures spine, hip & forearm density with WHO T-Score & same-day digital PDF.',
    h1: 'Bone Scan Test (DEXA BMD) – Painless Density & Osteoporosis Screen',
    heroSubtitle:
      'Ultra-low-dose Dual-Energy X-Ray bone density scan test (non-nuclear) for osteoporosis, osteopenia, and body composition with same-day reporting.',
    eyebrow: 'DEXA BMD Bone Scan • Non-Invasive & Needle-Free',
    intro:
      'Many patients searching for a Bone Scan Test actually need a DEXA Bone Density Scan rather than a nuclear medicine cancer bone scintigraphy. Our guide and booking team make choosing the right painless scan effortless.',
    quickAnswer:
      'For bone strength and osteoporosis checks, a DEXA Bone Scan Test uses painless dual-energy X-rays over 10–15 minutes to report Bone Mineral Density (g/cm²) and WHO T-Scores starting at ₹{minPrice}. No injections or fasting are required (note: nuclear Tc-99m scintigraphy is a separate oncology test).',
    primaryImage: dexaImg(
      'Bone Scan Test DEXA Mineral Density Suite at Henotic Diagnostics',
      'Non-invasive DEXA Bone Scan Test measuring osteoporosis and bone mineral density.',
    ),
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients prescribed a Bone Scan Test specifically for bone weakness, osteopenia, or menopause',
      'Seniors evaluating spine or hip fragility before orthopedic physical therapy',
      'Visitors clarifying whether their doctor ordered DEXA BMD vs nuclear bone scintigraphy',
      'Individuals wanting combined skeleton density and body fat percentage reporting',
    ],
    sections: [
      {
        heading: 'Clarifying DEXA Bone Density Scan vs Nuclear Bone Scintigraphy',
        body: 'If your prescription asks for "BMD", "T-Score", "osteoporosis", or "DEXA", you need our needle-free Dual-Energy X-Ray Bone Scan Test (₹4,500–₹6,000, 15 mins). If an oncologist ordered "Tc-99m MDP Whole Body Bone Scan", our team seamlessly routes you to our nuclear medicine wing.',
      },
      {
        heading: 'Fast Walk-In & Same-Day Report Workflow',
        body: 'Every DEXA Bone Scan Test takes only 10–15 minutes on a padded open table with zero tracer wait time and delivers verified digital WhatsApp PDF and printed reports the same day.',
      },
    ],
    faqs: withKeywordFaq({
      question: 'How do I know if my prescription wants a DEXA Bone Scan Test or a Nuclear Bone Scan?',
      answer:
        'Check your referral: words like BMD, DEXA, DXA, osteopenia, osteoporosis, or T-Score mean a painless 15-minute DEXA scan. Call 088793 27184 and share your prescription photo on WhatsApp for instant confirmation.',
    }),
    relatedSlugs: [
      'dexa-bone-scan',
      'dexa-scan-test',
      'bone-density-scan',
      'bone-density-test',
      'dexa-scan',
      'osteoporosis-screening',
    ],
    lastReviewed: REVIEW_DATE,
  },
];
