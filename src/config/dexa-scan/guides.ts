import type { DexaGuideContent } from './types';

export const DEXA_COMPARISON_GUIDE_SLUG = 'dexa-scan-vs-bone-scan-vs-quantitative-ct';

export const STATIC_DEXA_GUIDES: DexaGuideContent[] = [
  {
    slug: DEXA_COMPARISON_GUIDE_SLUG,
    keyword: 'DEXA Scan vs Bone Scan vs Quantitative CT',
    metaTitle: 'DEXA Scan vs Nuclear Bone Scan vs QCT | Comparison Guide',
    metaDescription:
      'Compare DEXA Bone Densitometry (DXA) vs Nuclear Tc-99m Bone Scan vs Quantitative CT (QCT) & Heel QUS across radiation dose, WHO T-Score, FRAX, body fat & cost.',
    h1: 'DEXA Scan vs Nuclear Bone Scan vs Quantitative CT (QCT): Complete Guide',
    heroSubtitle:
      'Clinical comparison of open-table Dual-Energy X-Ray Absorptiometry (DEXA), intravenous nuclear Tc-99m Bone Scintigraphy, and Quantitative CT / Heel Ultrasound bone screening.',
    eyebrow: 'Musculoskeletal Radiology & Osteoporosis Guide · India 2026',
    quickAnswer:
      'A DEXA scan (Dual-Energy X-Ray Absorptiometry) is the WHO gold standard for diagnosing osteopenia and osteoporosis using ultra-low X-ray dose (~1–10 µSv), no injections, and reproducible T-Scores at the spine and hip. A Nuclear Tc-99m Bone Scan injects radioactive tracer to detect bone cancer metastases or occult infections, while Quantitative CT (QCT) delivers much higher radiation and is reserved for selected spinal cases.',
    heroImage:
      'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-reporting-bay-henotic-diagnostics-seo-optimized.webp',
    heroImageAlt:
      'DEXA Scan vs Nuclear Bone Scan vs Quantitative CT clinical reporting bay at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Primary Clinical Purpose',
        dexa: 'Diagnose osteopenia, osteoporosis, FRAX® risk & body composition',
        nuclearBoneScan: 'Detect bone metastases, occult fractures, infection & osteomyelitis',
        qctOrHeelQus: 'QCT: 3D volumetric spine BMD · Heel QUS: basic radiation-free screening',
      },
      {
        dimension: 'WHO T-Score Diagnostic Validity',
        dexa: 'Yes — official WHO diagnostic gold standard (Spine, Hip & Forearm)',
        nuclearBoneScan: 'No — cannot measure bone mineral density or T-Scores',
        qctOrHeelQus: 'QCT: limited WHO T-Score parity · Heel QUS: screening only (not diagnostic)',
      },
      {
        dimension: 'Imaging Technology',
        dexa: 'Dual-Energy X-Ray Absorptiometry (external low-energy X-ray beams)',
        nuclearBoneScan: 'Gamma camera scintigraphy after IV Tc-99m radiotracer injection',
        qctOrHeelQus: 'QCT: CT scanner + calibration phantom · QUS: calcaneal ultrasound',
      },
      {
        dimension: 'Effective Radiation Dose',
        dexa: 'Ultra-low (~1–10 µSv, far less than a chest X-ray)',
        nuclearBoneScan: 'Moderate (~4,000–6,000 µSv from IV radiopharmaceutical)',
        qctOrHeelQus: 'QCT: higher (~1,000–3,000 µSv) · Heel QUS: zero radiation',
      },
      {
        dimension: 'Injections / Contrast Dye',
        dexa: 'None — completely non-invasive, zero needles',
        nuclearBoneScan: 'Yes — intravenous Tc-99m MDP tracer injection required',
        qctOrHeelQus: 'None (non-contrast CT or gel-based heel transducer)',
      },
      {
        dimension: 'Scanner Design & Claustrophobia',
        dexa: 'Open padded flat table — ideal for seniors & claustrophobic patients',
        nuclearBoneScan: 'Open dual-head gamma camera (slow whole-body sweep)',
        qctOrHeelQus: 'QCT: CT ring gantry · Heel QUS: small seated footrest device',
      },
      {
        dimension: 'Total Appointment Duration',
        dexa: '10–15 minutes total (in-center open-table scan)',
        nuclearBoneScan: '3–4 hours total (injection + 2–3h uptake wait + imaging)',
        qctOrHeelQus: 'QCT: 15–20 minutes · Heel QUS: 5 minutes',
      },
      {
        dimension: '10-Year FRAX® Fracture Risk',
        dexa: 'Yes — directly calculated using Femoral Neck BMD',
        nuclearBoneScan: 'Not supported',
        qctOrHeelQus: 'Not validated for standard WHO FRAX® thresholds',
      },
      {
        dimension: 'Body Fat % & Visceral Fat (VAT)',
        dexa: 'Yes — available on Whole Body DEXA & Body Composition panel',
        nuclearBoneScan: 'No',
        qctOrHeelQus: 'QCT: limited slice fat only · Heel QUS: no',
      },
      {
        dimension: 'Lean Muscle Mass & Sarcopenia',
        dexa: 'Yes — regional arms, legs, trunk & appendicular lean mass index',
        nuclearBoneScan: 'No',
        qctOrHeelQus: 'Not routinely reported',
      },
      {
        dimension: 'Pre-Test Preparation',
        dexa: 'No fasting; pause calcium tablets 24h; metal-free clothing',
        nuclearBoneScan: 'Hydrate well; empty bladder prior to delayed imaging',
        qctOrHeelQus: 'No fasting; metal-free clothing (QCT)',
      },
      {
        dimension: 'Longitudinal Therapy Monitoring',
        dexa: 'Excellent (high precision every 1–2 years on same scanner)',
        nuclearBoneScan: 'Used for oncology response / lesion activity only',
        qctOrHeelQus: 'QCT: higher radiation for serial scans · QUS: poor precision',
      },
      {
        dimension: 'Report Turnaround Time',
        dexa: 'Same-day MD Radiologist signed PDF & printed report',
        nuclearBoneScan: '24 hours (Nuclear Medicine Physician interpretation)',
        qctOrHeelQus: 'QCT: same day to 24h · Heel QUS: immediate screening slip',
      },
      {
        dimension: 'Indicative India Pricing (Henotic)',
        dexa: '₹4,500 (Single) · ₹4,950 (3-Site) · ₹6,000 (Whole Body)',
        nuclearBoneScan: 'Separate Nuclear Medicine scan (confirm via booking desk)',
        qctOrHeelQus: 'QCT ordered selectively; QUS free camp screens need DEXA confirmation',
      },
    ],
    decisionCards: [
      {
        id: 'dexa-3site',
        badge: 'Gold Standard Osteoporosis Check',
        title: 'Lumbar Spine & Hip DEXA (3-Site)',
        priceTag: '₹4,950',
        bestFor: [
          'First-time baseline osteoporosis evaluation',
          'Lumbar Spine (L1–L4), Dual Hip & Forearm BMD',
          'Includes WHO T-Score, Z-Score & 10-year FRAX®',
        ],
        href: '/services/bone-health/lumbar-spine-hip-dexa-scan',
        ctaLabel: 'Explore 3-Site DEXA',
        accentClass: 'bg-emerald-50/70 border-emerald-200',
      },
      {
        id: 'osteoporosis-screen',
        badge: 'Preventive Senior Care',
        title: 'Osteoporosis Screening & FRAX®',
        priceTag: 'From ₹4,500',
        bestFor: [
          'Women 50+ (post-menopausal) & men 65+',
          'Steroid therapy, thyroid or Vitamin D deficiency',
          'Actionable MD Radiologist osteopenia grading',
        ],
        href: '/services/bone-health/osteoporosis-screening',
        ctaLabel: 'Explore Osteoporosis Screen',
        accentClass: 'bg-violet-50/70 border-violet-200',
      },
      {
        id: 'dexa-body-fat',
        badge: 'Fitness & Metabolic Health',
        title: 'DEXA Scan Body Fat & VAT',
        priceTag: '₹6,000',
        bestFor: [
          'Whole-skeleton BMD plus total/regional body fat %',
          'Visceral adipose tissue (VAT) metabolic risk score',
          'Lean muscle mass & sarcopenia symmetry tracking',
        ],
        href: '/services/bone-health/dexa-scan-body-fat',
        ctaLabel: 'Explore Body Fat DEXA',
        accentClass: 'bg-pink-50/70 border-pink-200',
      },
      {
        id: 'single-site-bmd',
        badge: 'Targeted Follow-Up',
        title: 'Single-Site BMD DEXA Scan',
        priceTag: '₹4,500',
        bestFor: [
          'Serial monitoring of spine, hip, or forearm',
          'Budget-friendly baseline single anatomical site',
          '10–15 min open table, zero fasting, same-day PDF',
        ],
        href: '/services/bone-health/single-site-bmd-dexa-scan',
        ctaLabel: 'Explore Single-Site DEXA',
        accentClass: 'bg-indigo-50/70 border-indigo-200',
      },
    ],
    sections: [
      {
        heading: 'Why Patients Confuse "Bone Scan" with "DEXA Bone Density Scan"',
        body: 'In everyday clinical conversations, doctors and patients frequently say "bone scan" when they mean a DEXA bone density test. Technically, a Nuclear Medicine Tc-99m Bone Scan (scintigraphy) injects a small radioactive tracer to illuminate hot spots caused by cancer spread, stress fractures, joint replacement loosening, or bone infections. A DEXA scan requires zero injections, exposes you to less radiation than a standard chest X-ray, and quantitatively measures calcium mineral density in g/cm² for osteoporosis screening.',
      },
      {
        heading: 'DEXA vs Heel Ultrasound (QUS) Screening Camps',
        body: 'Portable heel ultrasound machines commonly seen at health camps provide a quick radiation-free estimate of calcaneal bone quality, which can flag elevated risk. However, heel QUS scores cannot be plugged into WHO diagnostic criteria for osteoporosis, cannot evaluate lumbar spine or femoral neck fragility, and are unsuitable for monitoring response to bisphosphonate or denosumab treatment. Any abnormal heel screening result should always be confirmed with a calibrated central Dual-Energy X-Ray (DEXA) scan of the spine and hip.',
      },
      {
        heading: 'When Quantitative CT (QCT) Is Considered Over DEXA',
        body: 'Standard spine DEXA can occasionally overestimate bone density in older adults with severe spinal arthritis, scoliosis, osteophytes, or dense aortic calcification. In those rare scenarios, Quantitative CT (QCT) isolates pure trabecular bone inside the vertebral body in 3D. Because QCT carries substantially higher radiation exposure and cost than DEXA, radiologists typically pair Lumbar Spine DEXA with Dual Hip and Forearm (33% Radius) DEXA first—delivering comprehensive cortical and trabecular grading at ultra-low radiation dose.',
      },
    ],
    faqs: [
      {
        question: 'If my doctor wrote "Bone Scan" on the prescription, do I need DEXA or Nuclear Bone Scan?',
        answer:
          'If your doctor is checking for osteoporosis, osteopenia, menopause bone loss, Vitamin D deficiency, or body fat %, you need a DEXA Bone Density Scan. If you are being evaluated for cancer staging, unexplained bone metastases, or deep bone infection, you need a Nuclear Tc-99m Bone Scan. Share a photo of your prescription with our desk on 088793 27184 to confirm instantly.',
      },
      {
        question: 'Is a DEXA scan safer in radiation dose than a CT scan or Nuclear Bone Scan?',
        answer:
          'Yes. A DEXA scan uses an ultra-low effective dose (~1–10 µSv)—dramatically lower than Quantitative CT (~1,000–3,000 µSv) or a Nuclear Tc-99m Bone Scan (~4,000–6,000 µSv), and even less than a standard chest X-ray.',
      },
      {
        question: 'Can a regular X-ray diagnose early osteopenia or osteoporosis?',
        answer:
          'No. Standard radiographs cannot reliably visualize bone loss until roughly 30% or more of skeletal mineral mass has already been lost. A calibrated DEXA scan detects subtle 1–2% mineral shifts years before fragility fractures happen.',
      },
      {
        question: 'Why does Henotic Diagnostics scan Lumbar Spine, Hip & Forearm together?',
        answer:
          'Trabecular bone in the lumbar spine loses density earliest after menopause or steroid therapy, whereas cortical bone in the femoral neck and distal radius (forearm) predicts hip and wrist fracture risk and avoids artefacts from severe spinal arthritis.',
      },
      {
        question: 'Can I book a home visit for a DEXA scan or Quantitative CT?',
        answer:
          'No. Both DEXA and CT require stationary, calibrated, AERB-compliant in-center imaging scanners. Your appointment at our Sector 15 Kharghar flagship suite or verified partner center takes only 10–15 minutes with zero fasting and same-day digital PDF reporting.',
      },
      {
        question: 'How often should a follow-up DEXA scan be repeated?',
        answer:
          'Most clinicians repeat a central DEXA scan every 1 to 2 years—ideally on the same calibrated scanner—to track treatment response or detect statistically significant bone mineral density changes.',
      },
    ],
    lastReviewed: '2026-12-22',
  },
];

export function getDexaGuide(slug: string): DexaGuideContent | undefined {
  return STATIC_DEXA_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
