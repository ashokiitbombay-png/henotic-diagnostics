import type { DopplerGuideContent } from './types';
import { DOPPLER_IMAGES } from './data';

export const STATIC_DOPPLER_GUIDES: DopplerGuideContent[] = [
  {
    slug: 'color-doppler-vs-ct-angiography-vs-mr-angiography',
    keyword: 'Color Doppler vs CT Angiography vs MR Angiography',
    metaTitle: 'Color Doppler vs CT Angiography vs MR Angiography Guide',
    metaDescription:
      'Compare Color Duplex Doppler vs CT Angiography (CTA) vs MR Angiography (MRA) across 14 clinical dimensions: contrast dye, radiation, kidney safety, speed, accuracy & cost.',
    h1: 'Color Doppler vs CT Angiography vs MR Angiography',
    heroSubtitle:
      'Side-by-side vascular imaging guide comparing real-time triplex Color Doppler, 128-slice CT Angiography, and 3T MR Angiography across CKD safety, radiation, stenosis grading, and India tariffs.',
    eyebrow: 'Vascular Imaging Comparison · India 2026',
    quickAnswer:
      'Color Duplex Doppler (₹1,800–₹4,800) is the first-line, zero-contrast, zero-radiation test for Carotid, Renal, DVT, varicose reflux, diabetic PAD, and obstetric blood flow. CT Angiography (₹7,500–₹15,000) maps calcified plaque and surgical roadmaps rapidly using iodinated contrast and low X-ray dose. MR Angiography (₹7,000–₹14,000) delivers radiation-free vessel lumen mapping ideal for intracranial aneurysms and contrast-allergic patients.',
    heroImage: DOPPLER_IMAGES.arterialConsole,
    heroImageAlt:
      'Comparing Color Duplex Doppler, CT Angiography, and MR Angiography at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Primary Imaging Principle',
        colorDoppler: 'High-frequency ultrasound + Spectral PW velocity',
        ctAngio: 'Multi-slice X-ray with timed IV iodinated dye',
        mrAngio: '3.0T magnetic field (TOF non-contrast or gadolinium)',
      },
      {
        dimension: 'IV Contrast Dye Required',
        colorDoppler: 'Zero dye — 100% contrast-free',
        ctAngio: 'Required (iodinated contrast bolus)',
        mrAngio: 'Optional (non-contrast TOF available for brain/neck)',
      },
      {
        dimension: 'Ionizing Radiation Exposure',
        colorDoppler: 'Zero ionizing radiation (ALARA safe)',
        ctAngio: 'Low–moderate X-ray radiation dose',
        mrAngio: 'Zero ionizing radiation',
      },
      {
        dimension: 'Kidney Safety (CKD / High Creatinine)',
        colorDoppler: '100% safe at any eGFR / creatinine level',
        ctAngio: 'Caution required if eGFR <45 mL/min',
        mrAngio: 'Safe (non-contrast TOF) or macrocyclic dye',
      },
      {
        dimension: 'Real-Time Hemodynamic Velocity',
        colorDoppler: 'Direct PSV, EDV, RAR, RI, PI, CPR & reflux (sec)',
        ctAngio: 'Static anatomic lumen snapshot only',
        mrAngio: 'Anatomic lumen; limited phase-contrast flow',
      },
      {
        dimension: 'Urgent DVT & Varicose Valve Reflux',
        colorDoppler: 'Global gold standard (compression + >0.5s reflux)',
        ctAngio: 'Not first-line (reserved for central IVC/PE)',
        mrAngio: 'Rarely used for superficial leg valves',
      },
      {
        dimension: 'Pregnancy & Fetal Blood Flow',
        colorDoppler: 'Gold standard (UtA, UA, MCA, CPR — PCPNDT)',
        ctAngio: 'Avoided in pregnancy due to radiation',
        mrAngio: 'No fetal Doppler velocity capability',
      },
      {
        dimension: 'Calcified Plaque / Stent Lumen View',
        colorDoppler: 'Acoustic shadow can limit dense calcium',
        ctAngio: 'Superior calcium & surgical bypass roadmap',
        mrAngio: 'Good soft-plaque detail; stent artifact possible',
      },
      {
        dimension: 'Intracranial / Aortic Arch Coverage',
        colorDoppler: 'Limited to cervical neck & accessible windows',
        ctAngio: 'Complete arch-to-toe & cerebral coverage',
        mrAngio: 'Excellent Circle of Willis & carotid arch view',
      },
      {
        dimension: 'Fasting / Pre-Scan Preparation',
        colorDoppler: 'None (6–8h fast for Renal Doppler only)',
        ctAngio: '4–6h fast + recent serum creatinine mandatory',
        mrAngio: 'Metal implant screen + 4h fast if contrast',
      },
      {
        dimension: 'Claustrophobia / Implant Limits',
        colorDoppler: 'Open bed — safe with pacemakers & implants',
        ctAngio: 'Wide open ring — pacemaker safe',
        mrAngio: 'Enclosed bore; unsafe with older pacemakers',
      },
      {
        dimension: 'Typical Scan Duration',
        colorDoppler: '15–40 minutes',
        ctAngio: '5–15 minutes (breath-hold bolus)',
        mrAngio: '20–40 minutes',
      },
      {
        dimension: 'MD Report Turnaround (TAT)',
        colorDoppler: '15–45 minutes (print + WhatsApp PDF)',
        ctAngio: '2–6 hours (3D VR reconstructions)',
        mrAngio: '3–6 hours (MD neuroradiology / vascular review)',
      },
      {
        dimension: 'Indicative Cost in India (Henotic)',
        colorDoppler: '₹1,800 – ₹4,800',
        ctAngio: '₹7,500 – ₹15,000',
        mrAngio: '₹7,000 – ₹14,000',
      },
    ],
    decisionCards: [
      {
        id: 'doppler-dvt',
        title: 'Swollen Calf, Varicose Veins or Clot',
        badge: 'First-Line Gold Standard',
        recommended: 'Urgent DVT & Venous Doppler',
        href: '/services/doppler-studies/deep-vein-thrombosis-scan',
        ctaLabel: 'Explore DVT Doppler (₹2,000+)',
        reason:
          'Directly tests vein compressibility and standing SFJ/GSV valve reflux (>0.5s) in 15–30 minutes with zero contrast dye or radiation.',
      },
      {
        id: 'doppler-carotid',
        title: 'Dizziness, TIA or Stroke Screening',
        badge: 'NASCET / IMT Duplex',
        recommended: 'Carotid & Vertebral Doppler',
        href: '/services/doppler-studies/carotid-doppler',
        ctaLabel: 'Explore Carotid Doppler (₹2,200)',
        reason:
          'Measures plaque stability, IMT, and ICA peak systolic velocities without dye before escalating to CTA/MRA for surgical planning.',
      },
      {
        id: 'doppler-renal',
        title: 'High BP With Raised Creatinine',
        badge: 'CKD-Safe • Zero Dye',
        recommended: 'Bilateral Renal Doppler',
        href: '/services/doppler-studies/renal-doppler',
        ctaLabel: 'Explore Renal Doppler (₹2,800)',
        reason:
          'Assesses renal-to-aortic ratio (RAR) and intrarenal RI safely when iodinated CT contrast is risky due to reduced kidney function.',
      },
      {
        id: 'doppler-ob',
        title: 'High-Risk Pregnancy Blood Flow',
        badge: 'ISUOG • PCPNDT Safe',
        recommended: 'Pregnancy / Obstetric Doppler',
        href: '/services/doppler-studies/pregnancy-obstetric-doppler',
        ctaLabel: 'Explore Obstetric Doppler (₹2,400)',
        reason:
          'Only bedside modality able to track Uterine, Umbilical, MCA-PSV anemia, and CPR oxygenation waveforms safely throughout pregnancy.',
      },
    ],
    faqs: [
      {
        question: 'Should I get a Color Doppler before a CT Angiography?',
        answer:
          'In most outpatient scenarios — Carotid screening, Renal hypertension with raised creatinine, diabetic leg PAD, and DVT — Color Duplex Doppler is the recommended first-line test. CTA or MRA is ordered if surgeons need a complete 3D anatomic roadmap before stenting or bypass.',
      },
      {
        question: 'Which vascular scan is safest if my creatinine is high?',
        answer:
          'Color Duplex Doppler is 100% safe at any creatinine or eGFR because it uses zero contrast dye. Non-contrast Time-of-Flight (TOF) MR Angiography is an alternative for brain/neck arteries.',
      },
      {
        question: 'Can CT Angiography detect varicose vein valve reflux?',
        answer:
          'No. CT Angiography captures a static snapshot lying down and cannot time gravity-induced valve reflux (>0.5s). Standing Color Venous Doppler is the gold standard before laser/EVLA treatment.',
      },
      {
        question: 'Why might a doctor order CTA after an abnormal Carotid Doppler?',
        answer:
          'If Carotid Doppler finds ≥70% ICA stenosis or heavy calcified plaque, a CT Angiography maps the aortic arch, tandem intracranial stenoses, and exact vessel lengths before stenting or endarterectomy.',
      },
      {
        question: 'Is Color Doppler accurate for diagnosing DVT?',
        answer:
          'Yes. Whole-leg compression venous Color Doppler exceeds 95% sensitivity and specificity for proximal DVT and delivers same-day results in 15–30 minutes without X-rays or dye.',
      },
      {
        question: 'Do Henotic Diagnostics centers offer Doppler, CTA, and MRA under one network?',
        answer:
          'Yes. Henotic Diagnostics coordinates Color Duplex Doppler, 128-slice CT Angiography, and 3.0T MR Angiography across Navi Mumbai (Kharghar flagship), Mumbai, Thane, Pune, and Raigad.',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

const GUIDE_MAP = new Map(STATIC_DOPPLER_GUIDES.map((g) => [g.slug, g]));

export function getDopplerGuideBySlug(slug: string): DopplerGuideContent | undefined {
  return GUIDE_MAP.get(slug.toLowerCase());
}
