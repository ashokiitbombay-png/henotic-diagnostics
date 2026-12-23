import type { DexaFaqItem, DexaPageContent } from './types';
import { DEXA_CORE_FAQS } from './panels';

const REVIEW_DATE = '2026-12-22';

const withPillarFaqs = (pillarFaqs: DexaFaqItem[]): DexaFaqItem[] => [
  ...pillarFaqs,
  ...DEXA_CORE_FAQS,
];

/**
 * Exact 5 canonical, high-intent, non-cannibalizing Bone Health & DEXA clinical pillars
 * inside the 4-level physical silo (`/services/bone-health/[dexaScanSlug]`).
 *
 * Every pillar uses a distinct verified CDN hero image under https://cdn.henoticdiagnostics.com/,
 * unique metaTitle (<= 65 chars), unique metaDescription (115–170 chars), unique H1,
 * 35–75 word AEO quickAnswer, >= 3 clinical sections, and >= 10 FAQs.
 */
export const STATIC_DEXA_PAGES: DexaPageContent[] = [
  {
    slug: 'dexa-bone-scan',
    keyword: 'DEXA Bone Scan',
    secondaryKeywords: [
      'DEXA scan',
      'bone density test',
      'BMD test',
      'bone mineral density test',
      'DEXA scan cost',
      'DEXA scan near me',
      'bmd dexa scan',
      'DXA bone density',
    ],
    metaTitle: 'DEXA Bone Scan: BMD Test Cost & Report | From ₹{minPrice}',
    metaDescription:
      'Book an in-center open-table DEXA Bone Scan from ₹{minPrice} (3-Site ₹{threeSitePrice}, Whole Body ₹{wholeBodyPrice}). Painless 15-min BMD test with same-day MD report.',
    h1: 'DEXA Bone Scan – Bone Mineral Density Test, Cost & Same-Day Report',
    heroSubtitle:
      'AERB-aligned open-table Dual-Energy X-Ray Absorptiometry (DXA) evaluating Lumbar Spine, Hip, Forearm & Whole Body BMD with WHO T-Score, Z-Score, and FRAX® fracture risk.',
    eyebrow: 'Primary Bone Health Pillar • 24×7 Open-Table DXA Suite',
    intro:
      'A DEXA Bone Scan (Dual-Energy X-Ray Absorptiometry / BMD test) is the World Health Organization gold standard for measuring skeletal bone mineral density, detecting silent osteopenia or osteoporosis early, and analyzing whole-body fat and lean muscle mass without pain, injections, or claustrophobic tunnels.',
    quickAnswer:
      'A DEXA Bone Scan measures bone mineral density (g/cm²) across the lumbar spine, hip, forearm, or whole body in 10–15 minutes using ultra-low-dose X-rays (less than a chest X-ray). At Henotic Diagnostics, in-center DEXA packages start at ₹{minPrice} (Single-Site), ₹{threeSitePrice} (3 Body Parts), and ₹{wholeBodyPrice} (Whole Body) with zero fasting and same-day MD Radiologist reports.',
    primaryImage: {
      url: 'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dual-energy-xray-dxa-bone-scan-seo-optimized.webp',
      alt: 'Open-table DEXA Bone Scan Dual-Energy X-Ray Absorptiometry system at Henotic Diagnostics',
      caption: 'Open-table DEXA Bone Scan delivering reproducible Spine, Hip & Forearm BMD with same-day MD Radiologist reports.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹4,500',
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-SINGLE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Women aged 50+ (post-menopausal) and men aged 65+ due for baseline bone mineral density screening',
      'Patients with low-impact wrist, hip, vertebral, or rib fractures after minor slips or falls',
      'Adults on long-term corticosteroids, thyroid hormone replacement, PPIs, or anticonvulsants',
      'Preventive health, senior mobility, and fitness patients tracking BMD, visceral fat & lean muscle',
    ],
    sections: [
      {
        heading: 'How Dual-Energy X-Ray Absorptiometry (DEXA / DXA) Works',
        body: 'Unlike routine X-rays that miss bone thinning until roughly 30% of mineral mass is lost, our calibrated open-table DEXA scanner emits two tightly collimated ultra-low-energy X-ray beams. Software subtracts soft-tissue attenuation to isolate exact cortical and trabecular calcium hydroxyapatite density (g/cm²), translating results into standardized WHO T-Scores and age-matched Z-Scores within 10–15 minutes.',
      },
      {
        heading: 'Transparent DEXA Scan Cost & Package Comparison (₹4,500 – ₹6,000)',
        body: 'Henotic Diagnostics offers three transparent all-inclusive in-center packages across Maharashtra: Single-Site BMD DEXA Scan at ₹4,500 (MRP ₹5,800) for targeted spine, hip, or forearm follow-up; our gold-standard 3 Body Parts DEXA Scan (Lumbar Spine, Hip & Forearm + FRAX®) at ₹4,950 (MRP ₹6,400); and Whole Body DEXA & Body Composition (including body fat %, visceral fat VAT & lean muscle mass) at ₹6,000 (MRP ₹7,800).',
      },
      {
        heading: 'DEXA Bone Density Scan vs Nuclear Tc-99m Bone Scintigraphy',
        body: 'Many patients ask whether a "bone scan test" involves radioactive injections. A DEXA Bone Scan uses strictly external low-energy X-rays—zero needles, zero tracers, and zero claustrophobia—exclusively to quantify bone density and body composition. By contrast, a Nuclear Medicine Tc-99m Bone Scan injects a radiotracer to evaluate metastatic oncology lesions, bone infection, or occult fractures.',
      },
    ],
    faqs: withPillarFaqs([
      {
        question: 'Is a DEXA Bone Scan performed at home or inside a diagnostic center?',
        answer:
          'DEXA Bone Densitometry requires a stationary, calibrated, AERB-compliant Dual-Energy X-Ray scanner and is performed strictly in-center. Your visit takes only 10–15 minutes on a wide open table with zero fasting and same-day digital PDF report delivery.',
      },
      {
        question: 'What is the complete BMD DEXA scan price list at Henotic Diagnostics?',
        answer:
          'All-inclusive tariffs are ₹4,500 for Single-Site BMD DEXA (Spine OR Hip OR Forearm), ₹4,950 for 3 Body Parts (Lumbar Spine, Dual Hip & Forearm + 10-year FRAX®), and ₹6,000 for Whole Body DEXA including body fat %, visceral adipose tissue (VAT), and lean muscle mass.',
      },
    ]),
    relatedSlugs: [
      'lumbar-spine-hip-dexa-scan',
      'osteoporosis-screening',
      'dexa-scan-body-fat',
      'single-site-bmd-dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'lumbar-spine-hip-dexa-scan',
    keyword: 'Lumbar Spine & Hip DEXA Scan',
    secondaryKeywords: [
      '3 body parts DEXA scan',
      'spine and hip bone density test',
      'femoral neck BMD test',
      'forearm DEXA scan',
      'FRAX fracture risk DEXA',
    ],
    metaTitle: 'Lumbar Spine & Hip DEXA Scan (3-Site BMD) | ₹{threeSitePrice}',
    metaDescription:
      'Gold-standard 3 Body Parts Lumbar Spine (L1–L4), Dual Hip & Forearm DEXA Scan at ₹{threeSitePrice}. WHO T-Score, Z-Score & 10-year FRAX® risk with same-day MD report.',
    h1: 'Lumbar Spine & Hip DEXA Scan – Gold-Standard 3-Site BMD & FRAX®',
    heroSubtitle:
      'Clinician-recommended 3 Body Parts bone densitometry evaluating L1–L4 Lumbar Spine, Total Hip / Femoral Neck, and 33% Forearm Radius for complete osteoporosis grading.',
    eyebrow: 'Gold-Standard Diagnostic Protocol • 3 Body Parts BMD',
    intro:
      'A Lumbar Spine & Hip DEXA Scan—paired with Distal Forearm (33% Radius) assessment—is the definitive clinical protocol endorsed by international osteoporosis guidelines. Scanning both trabecular and cortical bone detects early vertebral thinning and accurately predicts 10-year hip and wrist fracture risk.',
    quickAnswer:
      'A Lumbar Spine & Hip DEXA Scan measures bone mineral density across the L1–L4 vertebrae, dual femoral neck / total hip, and 33% forearm radius to generate WHO T-Scores, Z-Scores, and 10-year FRAX® fracture probabilities. At Henotic Diagnostics, this gold-standard 3 Body Parts in-center scan costs ₹{threeSitePrice} (MRP ₹6,400), needs no fasting, and delivers same-day MD Radiologist reports.',
    primaryImage: {
      url: 'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-scan-bone-density-test-henotic-diagnostics-seo-optimized.webp',
      alt: 'Lumbar Spine, Dual Hip and Forearm 3 Body Parts DEXA Scan at Henotic Diagnostics',
      caption: 'Gold-standard 3 Body Parts Lumbar Spine, Hip & Forearm DEXA scan including 10-year FRAX® fracture risk.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹4,950',
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-WHOLE', 'DEXA-SINGLE'],
    whoShouldBook: [
      'First-time osteoporosis screening candidates requiring full WHO central-site diagnosis',
      'Orthopedic, spine surgery, and joint replacement patients evaluating pre-op bone stock',
      'Older adults with spinal arthritis where Forearm (33% Radius) adds an artefact-free backup site',
      'Post-menopausal women tracking lumbar vertebral trabecular bone loss over 1–2 years',
    ],
    sections: [
      {
        heading: 'Why Spine (L1–L4), Hip & Forearm Must Be Evaluated Together',
        body: 'Skeletal bone density does not decline uniformly. Trabecular-rich lumbar vertebrae respond quickly to menopause, Vitamin D deficiency, and steroid therapy, while cortical bone in the femoral neck carries the highest morbidity from fragility hip fractures. Including the 33% distal radius (forearm) ensures accurate diagnostic grading even when spinal arthritis, osteophytes, or aortic calcifications affect lumbar readings.',
      },
      {
        heading: 'How Femoral Neck BMD Powers 10-Year FRAX® Fracture Risk',
        body: 'Rather than relying on a single T-Score alone, our MD Radiologists combine your calibrated Femoral Neck BMD with clinical risk factors—age, sex, prior low-trauma fractures, parental hip fracture history, smoking, rheumatoid arthritis, and glucocorticoid exposure—to compute your 10-year probability of major osteoporotic and hip fractures via FRAX®.',
      },
      {
        heading: 'Preparing for Your 3-Site Open-Table Spine & Hip Scan',
        body: 'Eat and hydrate normally because fasting is never required. Simply pause calcium tablets or calcium-containing multivitamins for 24 hours prior to avoid unabsorbed capsule artefacts over the lumbar spine, wear loose metal-free clothing, and inform our radiographer if you have hip prostheses, spinal rods, or underwent IV contrast CT / barium imaging within the past 7–10 days.',
      },
    ],
    faqs: withPillarFaqs([
      {
        question: 'Why does the Lumbar Spine & Hip DEXA package include the forearm too?',
        answer:
          'Scanning the 33% distal radius (forearm) adds an artefact-free cortical bone measurement that is vital for patients with hyperparathyroidism, severe lumbar spine arthritis, or bilateral hip replacements.',
      },
      {
        question: 'Is 10-year FRAX® fracture risk calculation included in the ₹4,950 price?',
        answer:
          'Yes. Our 3 Body Parts (Lumbar Spine, Hip & Forearm) DEXA Scan at ₹4,950 includes exact g/cm² BMD values, WHO T-Scores, age-matched Z-Scores, FRAX® 10-year fracture probability, and MD Radiologist interpretation.',
      },
    ]),
    relatedSlugs: [
      'dexa-bone-scan',
      'osteoporosis-screening',
      'single-site-bmd-dexa-scan',
      'dexa-scan-body-fat',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'osteoporosis-screening',
    keyword: 'Osteoporosis Screening',
    secondaryKeywords: [
      'dexa scan osteoporosis',
      'dexa for osteoporosis',
      'dexa test for osteoporosis',
      'osteoporosis on dexa scan',
      'osteoporosis dxa scan',
      'WHO T-score osteopenia',
    ],
    metaTitle: 'Osteoporosis Screening: DEXA T-Score & FRAX | ₹{threeSitePrice}',
    metaDescription:
      'Early Osteoporosis Screening via open-table DEXA scan (WHO T-Score, Z-Score & FRAX®). Detect silent osteopenia early from ₹{minPrice} (3-Site ₹{threeSitePrice}). Same-day report.',
    h1: 'Osteoporosis Screening – Early Detection via WHO T-Score & DEXA Scan',
    heroSubtitle:
      'Prevent silent vertebral, hip, and wrist fragility fractures with calibrated Dual-Energy X-Ray osteoporosis screening, WHO grading, and longitudinal bone-loss monitoring.',
    eyebrow: 'Preventive Fracture Care • WHO T-Score & Osteopenia Grading',
    intro:
      'Osteoporosis develops silently without pain until a fragility fracture occurs after a minor bump or fall. Dedicated Osteoporosis Screening using central Dual-Energy X-Ray Absorptiometry (DEXA) identifies osteopenia (-1.0 to -2.5) and osteoporosis (≤ -2.5) years before structural failure—empowering physicians to rebuild skeletal strength safely.',
    quickAnswer:
      'Osteoporosis Screening uses an ultra-low-dose DEXA scan of the lumbar spine, hip, and forearm to classify bone strength under WHO criteria: Normal (T-Score ≥ -1.0), Osteopenia (-1.0 to -2.5), or Osteoporosis (≤ -2.5). At Henotic Diagnostics, in-center osteoporosis DEXA packages start at ₹{minPrice} (recommended 3 Body Parts ₹{threeSitePrice}) with zero fasting and same-day MD Radiologist PDFs.',
    primaryImage: {
      url: 'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-scan-osteoporosis-screening-henotic-diagnostics-seo-optimized.webp',
      alt: 'Osteoporosis Screening DEXA scan classifying WHO T-Score and osteopenia at Henotic Diagnostics',
      caption: 'Precision Osteoporosis Screening identifying osteopenia and fracture risk before silent fragility fractures.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹4,500',
    featuredPanelCodes: ['DEXA-3SITE', 'DEXA-WHOLE', 'DEXA-SINGLE'],
    whoShouldBook: [
      'Post-menopausal women, early menopause (<45 yrs), and all women aged 65+ (routine screening)',
      'Men aged 70+ or men 50–69 with low testosterone, smoking, alcohol, or fracture risk factors',
      'Patients with rheumatoid arthritis, chronic kidney disease, hyperthyroidism, or diabetes',
      'Anyone experiencing progressive height loss (>1.5 inches), stooped posture, or chronic back ache',
    ],
    sections: [
      {
        heading: 'Decoding WHO T-Score vs Age-Matched Z-Score on Your Report',
        body: 'World Health Organization (WHO) diagnostic thresholds use your T-Score to compare bone density against a healthy 30-year-old young adult peak reference: -1.0 or higher is Normal; -1.0 to -2.5 indicates Osteopenia (early bone thinning requiring lifestyle and Vitamin D optimization); and -2.5 or lower confirms Osteoporosis. For pre-menopausal women and men under 50, radiologists prioritize the age- and sex-matched Z-Score to flag secondary medical bone loss.',
      },
      {
        heading: 'Osteopenia Action Plan: Stopping Progression Before Osteoporosis',
        body: 'Detecting low bone mass in the osteopenia window offers the highest preventive payoff. Sharing your Spine, Hip & Forearm T-Score plus FRAX® risk with your orthopaedist, gynaecologist, or endocrinologist enables targeted resistance exercise, dietary calcium/Vitamin D3 correction, fall-proofing for seniors, and—when high fracture risk is present—evidence-based antiresorptive therapy.',
      },
      {
        heading: 'Longitudinal Monitoring of Bisphosphonates & Bone Therapy',
        body: 'Patients taking alendronate, zoledronic acid, denosumab, or teriparatide should repeat Osteoporosis Screening every 1–2 years on the same calibrated scanner. Our radiology bay links your prior DEXA BMD report to plot percentage change across L1–L4 and Total Hip so physicians confirm measurable bone-density stability or gains.',
      },
    ],
    faqs: withPillarFaqs([
      {
        question: 'Can osteoporosis be completely painless until a fracture occurs?',
        answer:
          'Yes. Osteoporosis is called a "silent disease" because progressive bone mineral loss causes zero day-to-day symptoms until a vertebral compression, hip, or wrist fracture happens after a minor fall. A 15-minute DEXA scan is the only reliable early warning test.',
      },
      {
        question: 'Which DEXA package is best for first-time osteoporosis screening?',
        answer:
          'Clinicians recommend the 3 Body Parts (Lumbar Spine, Hip & Forearm) DEXA Scan at ₹4,950 because WHO osteoporosis definitions and 10-year FRAX® fracture risk calculations require calibrated spine and femoral neck measurements.',
      },
    ]),
    relatedSlugs: [
      'lumbar-spine-hip-dexa-scan',
      'dexa-bone-scan',
      'single-site-bmd-dexa-scan',
      'dexa-scan-body-fat',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'dexa-scan-body-fat',
    keyword: 'DEXA Scan Body Fat',
    secondaryKeywords: [
      'DEXA body fat',
      'DEXA scan for visceral fat',
      'DEXA test for body fat',
      'DEXA scan and body fat',
      'DXA body fat',
      'whole body DEXA composition scan',
    ],
    metaTitle: 'DEXA Scan Body Fat & Visceral Fat (VAT) | ₹{wholeBodyPrice}',
    metaDescription:
      'Precision Whole Body DEXA Scan Body Fat %, Visceral Adipose Tissue (VAT), lean muscle mass & sarcopenia index at ₹{wholeBodyPrice}. Full-skeleton BMD + same-day MD report.',
    h1: 'DEXA Scan Body Fat – Precision Visceral Fat (VAT), Muscle & Whole-Body BMD',
    heroSubtitle:
      'Clinical gold-standard body composition analysis measuring regional fat %, visceral adipose tissue (VAT), lean muscle symmetry, sarcopenia index, and total skeletal bone density.',
    eyebrow: 'Metabolic & Fitness Imaging • Full-Skeleton BMD + Comp',
    intro:
      'Unlike bioelectrical impedance (BIA) bathroom scales that fluctuate wildly with hydration, a Whole Body DEXA Scan Body Fat analysis maps fat mass, visceral adipose tissue (VAT), lean muscle mass, and bone mineral content segmentally across your arms, legs, trunk, android (belly), and gynoid (hip) regions in one 15-minute scan.',
    quickAnswer:
      'A DEXA Scan Body Fat test quantifies total and regional body fat percentage, metabolically harmful visceral adipose tissue (VAT), lean skeletal muscle mass, left-right limb symmetry, and whole-skeleton bone mineral density in one 10–15 minute open-table scan. At Henotic Diagnostics, the all-inclusive Whole Body DEXA & Body Composition package costs ₹{wholeBodyPrice} (MRP ₹7,800) with zero fasting and same-day PDF reporting.',
    primaryImage: {
      url: 'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-laboratory-suite-henotic-diagnostics-seo-optimized.webp',
      alt: 'Whole Body DEXA Scan Body Fat and Visceral Fat analysis suite at Henotic Diagnostics',
      caption: 'Whole Body DEXA measuring body fat %, visceral adipose tissue (VAT), lean muscle mass & skeletal BMD.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹6,000',
    featuredPanelCodes: ['DEXA-WHOLE', 'DEXA-3SITE', 'DEXA-SINGLE'],
    whoShouldBook: [
      'Fitness, body-recomposition, marathon, and strength-training athletes tracking fat vs lean muscle',
      'Weight-management and GLP-1 / bariatric patients ensuring weight loss preserves muscle mass',
      'Metabolic health, fatty liver, PCOS, or diabetes patients quantifying deep visceral fat (VAT)',
      'Seniors screened for sarcopenia (age-related muscle loss) alongside osteoporotic bone density',
    ],
    sections: [
      {
        heading: 'Subcutaneous vs Visceral Adipose Tissue (VAT) Risk Profiling',
        body: 'Two people with identical BMI or body weight can carry vastly different cardiometabolic risk. Whole Body DEXA separates pinchable subcutaneous fat from deep abdominal Visceral Adipose Tissue (VAT) wrapped around the liver and pancreas—providing validated android/gynoid (A/G) ratios linked to insulin resistance, fatty liver, and cardiovascular risk.',
      },
      {
        heading: 'Tracking Muscle Symmetry & Preventing Sarcopenia During Weight Loss',
        body: 'Crash dieting or rapid weight-loss therapies can shed vital lean tissue alongside fat. Our Whole Body DEXA report breaks down lean muscle mass (kg) separately for left arm, right arm, trunk, left leg, and right leg—empowering athletes, rehabilitation physiotherapists, and geriatric specialists to calculate Appendicular Lean Mass Index (ALMI) and protect functional strength.',
      },
      {
        heading: 'Why DEXA Outperforms InBody / Smart Scales & Skinfold Calipers',
        body: 'Bioelectrical impedance scales estimate fat indirectly via water resistance, shifting by 2–4% after a workout, salty meal, or caffeine. DEXA directly measures differential X-ray attenuation across bone, lean tissue, and adipose tissue—delivering repeatable precision plus complete lumbar spine, hip, forearm, and total-body BMD inside the exact same ₹6,000 scan.',
      },
    ],
    faqs: withPillarFaqs([
      {
        question: 'Does the ₹6,000 Whole Body DEXA package include both Body Fat % and Spine/Hip BMD?',
        answer:
          'Yes. Our Whole Body DEXA Scan & Bone Health Panel at ₹6,000 includes total and regional body fat %, Visceral Adipose Tissue (VAT), lean muscle mass, sarcopenia metrics, plus Lumbar Spine, Dual Hip, Forearm, and whole-skeleton BMD with FRAX® risk.',
      },
      {
        question: 'Should I fast or avoid water before a DEXA body fat scan?',
        answer:
          'No strict fasting is needed, though for longitudinal fitness comparisons we recommend keeping timing, clothing, and hydration habits consistent between scans and pausing calcium tablets for 24 hours prior.',
      },
    ]),
    relatedSlugs: [
      'dexa-bone-scan',
      'lumbar-spine-hip-dexa-scan',
      'osteoporosis-screening',
      'single-site-bmd-dexa-scan',
    ],
    lastReviewed: REVIEW_DATE,
  },
  {
    slug: 'single-site-bmd-dexa-scan',
    keyword: 'Single-Site BMD DEXA Scan',
    secondaryKeywords: [
      'single site bone density test',
      'targeted BMD test',
      'wrist forearm DEXA scan',
      'spine only DEXA scan',
      'affordable BMD test',
    ],
    metaTitle: 'Single-Site BMD DEXA Scan: Spine/Hip/Wrist | ₹{minPrice}',
    metaDescription:
      'Affordable Single-Site BMD DEXA Scan (Lumbar Spine, Hip, or Forearm) at ₹{minPrice} (MRP ₹5,800). Painless 10-min open-table targeted bone density check with same-day report.',
    h1: 'Single-Site BMD DEXA Scan – Targeted Spine, Hip or Forearm Follow-Up',
    heroSubtitle:
      'Focused, affordable Dual-Energy X-Ray bone mineral density measurement of one physician-selected anatomical site—Lumbar Spine, Hip, or Forearm—with same-day WHO T-Score.',
    eyebrow: 'Targeted BMD Follow-Up • Essential Bone Screen',
    intro:
      'When your physician requires a targeted bone density check or annual follow-up on one specific fracture site—such as Lumbar Spine (L1–L4), Total Hip / Femoral Neck, or Distal Forearm—our Single-Site BMD DEXA Scan delivers diagnostic-grade WHO T-Scores and Z-Scores at our lowest all-inclusive tariff.',
    quickAnswer:
      'A Single-Site BMD DEXA Scan evaluates bone mineral density (g/cm²) at one chosen region—either Lumbar Spine, Hip, or Forearm—in just 10 minutes on an open padded scanner table. At Henotic Diagnostics, this essential in-center scan costs ₹{minPrice} (MRP ₹5,800) with zero fasting, ultra-low X-ray exposure, WHO T-Score and Z-Score grading, and same-day MD Radiologist PDF delivery.',
    primaryImage: {
      url: 'https://cdn.henoticdiagnostics.com/DEXA-BONE-SCAN/dexa-bone-mineral-density-scan-henotic-diagnostics-seo-optimized.webp',
      alt: 'Single-Site BMD DEXA Scan targeting spine, hip, or forearm at Henotic Diagnostics',
      caption: 'Focused Single-Site BMD DEXA Scan (₹4,500) for targeted baseline checks and serial therapy follow-ups.',
      width: 1200,
      height: 630,
    },
    startingPriceLabel: '₹4,500',
    featuredPanelCodes: ['DEXA-SINGLE', 'DEXA-3SITE', 'DEXA-WHOLE'],
    whoShouldBook: [
      'Patients prescribed a focused follow-up scan of one previously osteopenic anatomical site',
      'Hyperparathyroidism or wrist-fracture patients needing isolated 33% Forearm (Distal Radius) BMD',
      'Young adults requesting an economical baseline bone mineral density reading before therapy',
      'Patients with bilateral metal implants limiting scanning to one unaffected site (e.g., Forearm)',
    ],
    sections: [
      {
        heading: 'When Single-Site BMD Is Enough vs Upgrading to 3 Body Parts',
        body: 'Single-Site BMD (₹4,500) is ideal when a specialist explicitly names one region to monitor (for example, Distal Radius in primary hyperparathyroidism or repeating Lumbar Spine L1–L4 after a prior baseline). For first-time osteoporosis evaluation, upgrading by just ₹450 to our 3 Body Parts DEXA Scan (₹4,950) adds both remaining fracture zones plus 10-year FRAX® risk calculation.',
      },
      {
        heading: 'Choosing Between Lumbar Spine, Total Hip & 33% Forearm Sites',
        body: 'Lumbar Spine captures metabolically active trabecular bone most sensitive to steroids and menopause. Total Hip / Femoral Neck assesses weight-bearing cortical and trabecular integrity strongly linked to hip fracture risk. Forearm (33% Distal Radius) provides an artefact-free cortical benchmark for patients with spinal rods, severe degenerative spondylosis, or bilateral hip replacements.',
      },
      {
        heading: 'Serial Trend Comparison & Same-Day Digital Reporting',
        body: 'Bring your previous printed or PDF BMD report during registration so our imaging bay can align positioning and region-of-interest (ROI) boxes. Your MD Radiologist-verified report provides g/cm² density, WHO T-Score, age-matched Z-Score, and side-by-side longitudinal trend commentary—sent via WhatsApp and available in print the very same day.',
      },
    ],
    faqs: withPillarFaqs([
      {
        question: 'Can I upgrade from Single-Site (₹4,500) to 3 Body Parts (₹4,950) at the center?',
        answer:
          'Yes. During registration or pre-scan verification with our radiographer, you can upgrade to 3 Body Parts (Lumbar Spine, Dual Hip & Forearm + FRAX®) for only ₹450 extra or Whole Body DEXA & Body Composition for ₹6,000 total.',
      },
      {
        question: 'Does Single-Site BMD include a WHO T-Score and MD Radiologist signature?',
        answer:
          'Yes. Every Single-Site BMD DEXA Scan report includes exact bone mineral density (g/cm²), WHO T-Score, age-matched Z-Score, and verified MD Radiologist interpretation delivered the same day.',
      },
    ]),
    relatedSlugs: [
      'dexa-bone-scan',
      'lumbar-spine-hip-dexa-scan',
      'osteoporosis-screening',
      'dexa-scan-body-fat',
    ],
    lastReviewed: REVIEW_DATE,
  },
];
