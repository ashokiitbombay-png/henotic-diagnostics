import type { UltrasoundGuideContent } from './types';
import { SONO_CDN_IMAGES } from './data';

export const STATIC_ULTRASOUND_GUIDES: UltrasoundGuideContent[] = [
  {
    slug: 'ultrasound-vs-sonography-vs-doppler-vs-ct-mri',
    keyword: 'Ultrasound vs Sonography vs Doppler vs CT & MRI',
    metaTitle: 'Ultrasound vs Sonography vs Doppler vs CT & MRI Guide',
    metaDescription:
      'Compare Ultrasound / Sonography vs Color Doppler vs CT & 3T MRI across 14 clinical dimensions: radiation, real-time motion, cost in India, contrast dye, prep & best indications.',
    h1: 'Ultrasound vs Sonography vs Color Doppler vs CT & MRI',
    heroSubtitle:
      'Clinical comparison guide explaining why doctors choose radiation-free Ultrasound/Sonography first, when Color Doppler adds hemodynamic clarity, and when CT or 3T MRI is needed.',
    eyebrow: 'Clinical Imaging Comparison · India 2026',
    quickAnswer:
      'Ultrasound and Sonography (USG) are identical names for radiation-free acoustic imaging (₹1,200–₹2,600) ideal first-line for abdomen, pelvis, KUB stones, thyroid, breast, and MSK tears. Color Doppler adds real-time blood-flow velocity mapping (₹1,800–₹3,800) for DVT, varicocele, and carotids. CT and 3T MRI (₹3,500–₹12,000+) provide deep cross-sectional detail when bone or bowel gas limits ultrasound.',
    heroImage: SONO_CDN_IMAGES.labImagingWing,
    heroImageAlt:
      'Comparing Ultrasound, Sonography, Color Doppler, CT Scan, and 3T MRI at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Clinical Terminology',
        ultrasound: 'Ultrasound = Sonography = USG (same B-mode greyscale test)',
        doppler: 'Enhanced ultrasound mode measuring blood flow & velocity',
        ctMri: 'CT uses X-ray slices; MRI uses strong magnetic fields & RF waves',
      },
      {
        dimension: 'Ionizing Radiation Exposure',
        ultrasound: 'Zero — 100% safe for pregnancy, kids & repeat tracking',
        doppler: 'Zero — safe non-invasive vascular evaluation',
        ctMri: 'CT: Moderate X-ray dose · MRI: Zero ionizing radiation',
      },
      {
        dimension: 'Primary Diagnostic Strengths',
        ultrasound: 'Liver/GB, stones, cysts vs solids, thyroid, breast, TVS/TRUS',
        doppler: 'DVT clots, arterial stenosis, varicocele reflux, torsion',
        ctMri: 'CT: Lung/trauma/bone/small ureteric stone · MRI: Brain/spine/ligaments',
      },
      {
        dimension: 'Real-Time Dynamic Motion',
        ultrasound: 'Yes — live hernia Valsalva, tendon glide & fluid shift',
        doppler: 'Yes — live pulsatile waveforms & valve reflux timing',
        ctMri: 'No — static snapshot images requiring still breath-holds',
      },
      {
        dimension: 'Intravenous Contrast Dye Needed',
        ultrasound: 'No contrast dye — safe in high creatinine & allergy',
        doppler: 'No contrast dye — safe for chronic kidney disease',
        ctMri: 'Often requires iodinated (CT) or gadolinium (MRI) contrast',
      },
      {
        dimension: 'Limiting Acoustic Factors',
        ultrasound: 'Overlying bowel gas, dense bone & severe obesity',
        doppler: 'Motion artifacts or deeply calcified vessel plaques',
        ctMri: 'CT: Pregnancy/radiation · MRI: Pacemakers & metallic implants',
      },
      {
        dimension: 'Guided Biopsy / FNAC Suitability',
        ultrasound: 'Gold standard for thyroid, breast, lymph node & liver',
        doppler: 'Maps safe needle path avoiding adjacent vessels',
        ctMri: 'CT reserved for deep lung, retroperitoneal, or bone biopsies',
      },
      {
        dimension: 'Standardized Risk Scoring',
        ultrasound: 'ACR TI-RADS (thyroid), ACR BI-RADS (breast), Fatty Liver Gr.',
        doppler: 'PSV/EDV stenosis ratios, Resistive Index (RI), reflux sec',
        ctMri: 'LI-RADS, PI-RADS, Lung-RADS, RECIST oncology staging',
      },
      {
        dimension: 'Typical Preparation Required',
        ultrasound: '6–8h fast (abdomen) · Full bladder (KUB/pelvis) · None (neck)',
        doppler: 'None for limbs/carotid · 6–8h fast for renal/abdominal',
        ctMri: '4–6h fast & recent serum creatinine if contrast is ordered',
      },
      {
        dimension: 'Comfort & Claustrophobia Risk',
        ultrasound: 'Open bed, warmed gel, zero tunnel or loud noise',
        doppler: 'Open bed, brief cuff/transducer compression only',
        ctMri: 'CT: Fast open ring · MRI: Enclosed 30–45 min noisy tunnel',
      },
      {
        dimension: 'Typical Scan Duration',
        ultrasound: '15–25 minutes',
        doppler: '20–35 minutes',
        ctMri: 'CT: 5–15 minutes · MRI: 25–45 minutes',
      },
      {
        dimension: 'Report Turnaround Time (TAT)',
        ultrasound: '20–45 minutes (printed plates + WhatsApp PDF)',
        doppler: '30–60 minutes (MD Radiologist velocity interpretation)',
        ctMri: '2–6 hours (same-day urgent reporting available)',
      },
      {
        dimension: 'Best First-Line Role',
        ultrasound: 'Initial triage for abdominal, pelvic, neck & lump symptoms',
        doppler: 'Vascular pain, swelling, infertility varicocele & torsion',
        ctMri: 'Problem-solving after ultrasound or complex staging',
      },
      {
        dimension: 'Indicative Cost in India (Henotic)',
        ultrasound: '₹1,200 – ₹2,600 (Whole Abdomen ₹1,800)',
        doppler: '₹1,800 – ₹3,800 (Scrotal / Vascular Doppler)',
        ctMri: 'CT: ₹3,500 – ₹8,500 · 3T MRI: ₹5,500 – ₹14,000+',
      },
    ],
    decisionCards: [
      {
        id: 'abdomen-baseline',
        title: 'Abdominal Pain, Gallstones or Fatty Liver Check',
        badge: 'First-Line · Zero Radiation',
        recommended: 'Whole Abdomen Ultrasound',
        href: '/services/ultrasound-sonography/whole-abdomen-ultrasound',
        ctaLabel: 'Explore Whole Abdomen USG (₹1,800)',
        reason:
          'Fast, accurate, radiation-free assessment of liver grading, gallstones, pancreas, kidneys, bladder PVR, and pelvic organs.',
      },
      {
        id: 'thyroid-breast-lump',
        title: 'Thyroid Nodule, Neck Gland or Breast Lump',
        badge: 'ACR TI-RADS / BI-RADS',
        recommended: 'Thyroid & Breast High-Freq USG',
        href: '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
        ctaLabel: 'Explore Thyroid & Neck USG (₹1,500+)',
        reason:
          '12–18 MHz linear transducers resolve millimeter cysts and microcalcifications far better than CT for superficial glands.',
      },
      {
        id: 'vascular-clot-torsion',
        title: 'Leg Swelling (DVT), Hernia Bulge or Scrotal Pain',
        badge: 'Dynamic Color Doppler',
        recommended: 'MSK & Vascular / Scrotal Doppler',
        href: '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
        ctaLabel: 'Explore MSK & Vascular Doppler',
        reason:
          'Combines real-time motion testing (Valsalva / joint glide) with Spectral Color Doppler blood-flow waveforms without contrast dye.',
      },
      {
        id: 'tissue-confirmation',
        title: 'Suspicious Nodule Needing Tissue Diagnosis',
        badge: 'Interventional USG',
        recommended: 'Ultrasound Guided FNAC & Biopsy',
        href: '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
        ctaLabel: 'Explore Guided FNAC & Biopsy',
        reason:
          'Continuous real-time Doppler needle tracking maximizes cytology/histopathology adequacy while safeguarding major vessels.',
      },
    ],
    faqs: [
      {
        question: 'Is there any medical difference between Ultrasound, Sonography, and USG?',
        answer:
          'No. All three terms describe the exact same diagnostic test using high-frequency sound waves (2–18 MHz) to create live internal organ images without radiation.',
      },
      {
        question: 'When does a doctor ask for Color Doppler in addition to Ultrasound?',
        answer:
          'Color Doppler is added whenever blood flow, vessel blockages, clots (DVT), varicocele reflux, testicular torsion, tumor vascularity, or arterial stenosis need evaluation.',
      },
      {
        question: 'Why do doctors usually order Ultrasound before CT or MRI?',
        answer:
          'Ultrasound is faster, far more affordable, completely free of ionizing radiation and contrast dye, and ideal for gallstones, fatty liver, kidney hydronephrosis, cysts, thyroid nodules, and breast lumps.',
      },
      {
        question: 'When is CT or 3T MRI preferred over Ultrasound?',
        answer:
          'CT is preferred for lung parenchyma, acute head/chest trauma, complex bone fractures, and tiny mid-ureteric stones. 3T MRI excels for brain, spinal cord, intervertebral discs, cruciate ligaments/menisci, and complex pelvic/liver cancer staging.',
      },
      {
        question: 'Can Ultrasound safely replace CT for patients with high creatinine?',
        answer:
          'Yes for many kidney, abdominal, and vascular questions, because ultrasound and Doppler need zero iodinated contrast dye and avoid radiation.',
      },
      {
        question: 'Are Ultrasound, Color Doppler, CT, and 3T MRI all available at Henotic Diagnostics?',
        answer:
          'Yes. Our Sector 15 Kharghar flagship center and partner hubs coordinate seamless escalation from first-line Ultrasound/Doppler to 128-Slice CT, 3T MRI, and PET-CT when clinically indicated.',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

export function getUltrasoundGuideBySlug(slug: string): UltrasoundGuideContent | undefined {
  return STATIC_ULTRASOUND_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
