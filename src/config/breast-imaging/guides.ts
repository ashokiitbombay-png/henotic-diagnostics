import type { BreastGuideContent } from './types';
import { BREAST_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/2d-digital-mammography-vs-3d-dbt-vs-sonomammography
 */
export const STATIC_BREAST_GUIDES: BreastGuideContent[] = [
  {
    slug: '2d-digital-mammography-vs-3d-dbt-vs-sonomammography',
    keyword: '2D Digital Mammography vs 3D DBT vs Sonomammography',
    metaTitle: '2D Digital Mammography vs 3D DBT vs Sonomammography | Henotic',
    metaDescription:
      'Compare 2D Digital Mammography (FFDM) vs 3D Breast Tomosynthesis (DBT) vs Sonomammography across 14 dimensions: dose, dense breasts, cysts, comfort & BI-RADS.',
    h1: '2D Digital Mammography vs 3D DBT vs Sonomammography',
    heroSubtitle:
      'A 14-dimension clinical comparison helping women choose the right breast imaging modality by age, breast density, pregnancy status, and symptom urgency.',
    eyebrow: 'Women’s Imaging Guide · 14 Dimensions · ACR BI-RADS & AERB',
    quickAnswer:
      '2D Digital Mammography (FFDM) is the cost-effective age 40+ screening baseline for fatty or scattered breasts (ACR A/B). 3D Digital Breast Tomosynthesis (DBT) slices dense tissue into 1 mm layers, detecting up to 40% more early cancers with fewer callbacks. Sonomammography is 100% radiation-free high-frequency ultrasound ideal under age 40, during pregnancy or breastfeeding, and for differentiating cysts from solid lumps.',
    heroImage: BREAST_IMAGES.heroMammography,
    heroImageAlt:
      'Sunlit private 3D digital mammography and breast imaging suite at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Imaging Technology',
        ffdm2d: 'Flat 2D Full-Field Digital X-ray detector',
        dbt3d: 'Arc-sweep 1 mm layered 3D X-ray reconstruction',
        sonomammography: 'High-frequency 12–18 MHz sound waves + Color Doppler',
      },
      {
        dimension: 'Radiation Exposure',
        ffdm2d: 'Ultra-low AERB X-ray (~0.4 mSv per bilateral exam)',
        dbt3d: 'Ultra-low synthesized 2D + 3D single sweep',
        sonomammography: '100% Radiation-Free (zero ionizing exposure)',
      },
      {
        dimension: 'Dense Breast Clarity (ACR C/D)',
        ffdm2d: 'Moderate — overlapping glands may hide small spots',
        dbt3d: 'Excellent — scrolls layer by layer through dense tissue',
        sonomammography: 'Excellent — sees effortlessly through dense stroma',
      },
      {
        dimension: 'Microcalcification Detection',
        ffdm2d: 'Excellent (gold standard for DCIS clusters)',
        dbt3d: 'Best-in-class 3D spatial localization',
        sonomammography: 'Limited (often misses microcalcifications alone)',
      },
      {
        dimension: 'Cyst vs Solid Lump Check',
        ffdm2d: 'Limited — cannot tell fluid from solid tissue',
        dbt3d: 'Crisp margins; ultrasound still confirms fluid',
        sonomammography: 'Gold Standard (+ Doppler vascularity & Elastography)',
      },
      {
        dimension: 'Ideal Age & Life Stage',
        ffdm2d: 'Age 40+ annual baseline (ACR Type A/B breasts)',
        dbt3d: 'Age 40+, dense breasts & family-history surveillance',
        sonomammography: 'Under age 40, pregnancy, lactation & adjunct 40+',
      },
      {
        dimension: 'Pregnancy & Breastfeeding Safe?',
        ffdm2d: 'Deferred unless urgent shielded diagnostic need',
        dbt3d: 'Deferred unless urgent shielded diagnostic need',
        sonomammography: 'Yes — 100% safe first-line scan in pregnancy & nursing',
      },
      {
        dimension: 'Compression & Comfort',
        ffdm2d: 'Brief curved-paddle pressure (seconds per view)',
        dbt3d: 'Reduced single-sweep auto-release pressure',
        sonomammography: 'Zero squeeze — warm gel probe only',
      },
      {
        dimension: 'False-Alarm Callback Rate',
        ffdm2d: 'Baseline (overlapping shadows can trigger recalls)',
        dbt3d: 'Up to 30–40% fewer unnecessary repeat callbacks',
        sonomammography: 'High specificity for simple cysts & fibroadenomas',
      },
      {
        dimension: 'Axillary Lymph Node Check',
        ffdm2d: 'Partial axillary tail view only',
        dbt3d: 'Partial axillary tail view only',
        sonomammography: 'Complete real-time axillary & supraclavicular mapping',
      },
      {
        dimension: 'Preparation Rule',
        ffdm2d: 'Skip deodorant, talcum powder & chest lotion',
        dbt3d: 'Skip deodorant, talcum powder & chest lotion',
        sonomammography: 'No fasting; avoid thick body oils before scan',
      },
      {
        dimension: 'Typical Suite Duration',
        ffdm2d: '10–15 minutes',
        dbt3d: '15–20 minutes',
        sonomammography: '15–25 minutes',
      },
      {
        dimension: 'Report Turnaround (BI-RADS)',
        ffdm2d: 'Same Day (2–6 hours) PDF + film + PACS',
        dbt3d: 'Same Day (3–6 hours) PDF + 3D stack + film',
        sonomammography: '30–60 minutes + bedside MD explanation',
      },
      {
        dimension: 'Indicative Starting Price',
        ffdm2d: '₹2,500 (Annual Digital Mammography Only)',
        dbt3d: '₹3,500 – ₹4,999 (Dual DBT + Sono option)',
        sonomammography: '₹3,500 (Bilateral Sonomammography + Doppler)',
      },
    ],
    decisionCards: [
      {
        id: 'card-ffdm-2d',
        title: 'Annual 2D Digital Mammography',
        badge: 'Age 40+ Baseline',
        recommended: 'Full-Field Digital (FFDM)',
        href: '/services/breast-imaging/mammography',
        ctaLabel: 'Explore Mammography',
        reason:
          'Ideal routine annual preventive screening for women aged 40+ with average risk and fatty or scattered fibroglandular tissue (ACR Type A/B).',
      },
      {
        id: 'card-dbt-3d',
        title: '3D Mammography (DBT)',
        badge: 'Dense Breasts · 1 mm Slices',
        recommended: '3D Digital Breast Tomosynthesis',
        href: '/services/breast-imaging/3d-mammography',
        ctaLabel: 'Explore 3D Mammography',
        reason:
          'Top choice for dense Indian breasts (ACR Type C/D), inconclusive 2D shadows, or women seeking the lowest callback rate and highest early sensitivity.',
      },
      {
        id: 'card-sono',
        title: 'Sonomammography (Ultrasound)',
        badge: '100% Radiation-Free',
        recommended: 'High-Frequency Ultrasound + Doppler',
        href: '/services/breast-imaging/sonomammography',
        ctaLabel: 'Explore Sonomammography',
        reason:
          'First-line painless scan for women under age 40, pregnant or breastfeeding mothers, focal pain, or distinguishing fluid cysts from solid fibroadenomas.',
      },
      {
        id: 'card-dual-screening',
        title: 'Dual Dense-Breast & High-Risk Screening',
        badge: 'Gold Standard Combined',
        recommended: '3D DBT + Sonomammography',
        href: '/services/breast-imaging/breast-cancer-screening',
        ctaLabel: 'Explore Cancer Screening',
        reason:
          'Combines microcalcification detection (DBT) and dense-tissue cyst evaluation (ultrasound) in one single-morning visit with unified ACR BI-RADS reporting.',
      },
    ],
    faqs: [
      {
        question: 'Can Sonomammography completely replace Mammography after age 40?',
        answer:
          'No — ultrasound excels at evaluating dense tissue, cysts, and palpable lumps, whereas Mammography and 3D DBT detect tiny clustered microcalcifications (often the earliest sign of Stage 0 DCIS) that ultrasound cannot see reliably. After 40, pairing both provides the most complete protection.',
      },
      {
        question: 'Does 3D Mammography (DBT) expose me to double the radiation dose?',
        answer:
          'No — modern synthesized 2D reconstruction generates the overview image directly from the single low-dose 3D sweep, keeping total exposure well within strict AERB safety limits (~0.4–0.5 mSv per bilateral study).',
      },
      {
        question: 'Why do roughly half of Indian women benefit from dual 3D DBT + Ultrasound?',
        answer:
          'Dense breast tissue (ACR Type C and Type D) is very common in Indian women. On flat 2D X-rays, both dense glands and small lumps appear white — layering 1 mm 3D DBT slices with radiation-free ultrasound removes blind spots cleanly.',
      },
      {
        question: 'Which scan is best if I find a brand-new lump today?',
        answer:
          'Under age 40 usually starts with radiation-free Sonomammography + Color Doppler. Age 40+ typically receives targeted Diagnostic 3D DBT paired immediately with Sonomammography inside our Triple-Assessment pathway.',
      },
      {
        question: 'Do I have to skip deodorant before Sonomammography alone?',
        answer:
          'No — deodorant interference applies strictly to X-ray Mammography and 3D DBT (where metallic particles mimic microcalcifications). For ultrasound-only visits, simply avoid thick body oils so the acoustic gel glides smoothly.',
      },
      {
        question: 'Will a female technician and female MD radiologist perform my scan?',
        answer:
          'Yes — 100% of Mammography, 3D DBT, and Sonomammography appointments inside our private women’s wing are conducted by female staff and interpreted by Dr. Prathibha Patil (MD, DNB Radiodiagnosis).',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

export function getBreastGuideBySlug(slug: string): BreastGuideContent | undefined {
  return STATIC_BREAST_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
