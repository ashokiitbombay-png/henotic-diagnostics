import type { CtGuideContent } from './types';
import { CT_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/128-slice-ct-scan-vs-hrct-vs-mri-vs-ultrasound
 */
export const CT_COMPARISON_GUIDE: CtGuideContent = {
  slug: '128-slice-ct-scan-vs-hrct-vs-mri-vs-ultrasound',
  keyword: '128-Slice CT Scan vs HRCT vs MRI vs Ultrasound',
  metaTitle: 'CT Scan vs HRCT vs MRI vs Ultrasound — Guide | Henotic',
  metaDescription:
    'Compare 128-slice MDCT (NCCT/CECT), HRCT & Low-Dose CT, and 3.0T MRI/Ultrasound across 14 dimensions: speed, radiation, lungs, stones, implants, contrast & cost.',
  h1: '128-Slice CT Scan vs HRCT vs MRI vs Ultrasound',
  heroSubtitle:
    'A 14-dimension clinical guide helping patients and clinicians choose between multi-slice CT, high-resolution HRCT/LDCT, and radiation-free MRI or Ultrasound.',
  eyebrow: 'CT Imaging Guide · 14 Dimensions · ACR 2024 & AERB ALARA Standards',
  quickAnswer:
    '128-slice MDCT acquires full-body, trauma, stone, and vascular angiographic slices in seconds using low-dose X-rays and is safe with pacemakers. HRCT/LDCT uses sub-millimetre thin cuts for lung parenchyma, temporal bone, and early lung cancer screening. MRI (0 mSv) and Ultrasound excel for soft-tissue discs, ligaments, pregnancy, and non-ionising screening.',
  heroImage: CT_IMAGES.ctMachineRoom,
  heroImageAlt: '128-slice low-dose MDCT scanner room at Henotic Diagnostics',
  comparisonRows: [
    {
      dimension: 'Energy & Imaging Physics',
      mdct: 'Rotating 128-slice X-ray beam with multi-planar 3D detectors',
      hrctLdct: 'Thin-section (<1 mm) high-resolution / low-dose X-ray CT',
      mriUsg: 'Magnetic field + RF (MRI) or acoustic waves (Ultrasound)',
    },
    {
      dimension: 'Ionising Radiation Dose',
      mdct: 'ALARA low-dose X-ray (~2–10 mSv protocol dependent)',
      hrctLdct: 'Ultra-low-dose (~1–1.5 mSv LDCT) / targeted HRCT',
      mriUsg: '0 mSv (100% radiation-free)',
    },
    {
      dimension: 'Acute Stroke, Bleed & Head Trauma',
      mdct: 'Gold standard ER triage (seconds to detect haemorrhage)',
      hrctLdct: 'Not primary for intracranial parenchyma',
      mriUsg: '3T MRI excels for subacute infarct, epilepsy & pituitary',
    },
    {
      dimension: 'Lungs, ILD & Pulmonary Nodules',
      mdct: 'Standard CECT chest for masses & mediastinal nodes',
      hrctLdct: 'Gold standard — fibrosis, ILD, TB, bronchiectasis & LDCT',
      mriUsg: 'Limited for aerated lung tissue; USG checks pleural effusion',
    },
    {
      dimension: 'Kidney Stones & Haematuria',
      mdct: 'Gold standard NCCT KUB (stones) & CT Urography (tumours)',
      hrctLdct: 'Low-dose renal stone protocol without IV dye',
      mriUsg: 'USG good for screening; misses tiny ureteric stones',
    },
    {
      dimension: 'Complex Fractures & 3D Bone Planning',
      mdct: 'Superior isotropic 3D fracture, skull & fusion hardware',
      hrctLdct: 'Sub-millimetre ossicles (temporal bone) & FESS sinuses',
      mriUsg: 'MRI best for bone marrow oedema, discs & ligaments',
    },
    {
      dimension: 'Coronary & Vascular Angiography',
      mdct: '128-slice Coronary CTA, CTPA, Carotid & Peripheral CTA',
      hrctLdct: 'Non-contrast Agatston Coronary Calcium Score',
      mriUsg: 'Non-contrast MRA / Color Doppler for hemodynamics',
    },
    {
      dimension: 'Typical Table Time',
      mdct: '10–30 sec acquisition (5–15 min total room time)',
      hrctLdct: '10–20 sec single breath-hold acquisition',
      mriUsg: '15–35 min (MRI) or 15–20 min (Ultrasound)',
    },
    {
      dimension: 'Gantry & Claustrophobia Comfort',
      mdct: 'Wide, open doughnut-shaped ring — virtually zero anxiety',
      hrctLdct: 'Wide open ring with brief 5–10 sec breath-hold',
      mriUsg: '70 cm wide-bore tunnel (MRI) / open couch (USG)',
    },
    {
      dimension: 'Pacemaker & Metal Implant Safety',
      mdct: 'Safe with pacemakers, stents, plates & cochlear implants',
      hrctLdct: 'Safe with metal implants (verify beam artefact)',
      mriUsg: 'MRI requires strict implant card verification',
    },
    {
      dimension: 'Contrast Agent & Renal Screening',
      mdct: 'Non-ionic iodinated IV dye (Creatinine/eGFR mandatory)',
      hrctLdct: 'Plain HRCT/LDCT requires NO contrast or creatinine',
      mriUsg: 'Gadolinium (MRI only if advised); none for USG',
    },
    {
      dimension: 'Pregnancy Considerations',
      mdct: 'Avoided unless urgent maternal clinical benefit outweighs risk',
      hrctLdct: 'Deferred unless urgent physician indication',
      mriUsg: 'Ultrasound first-line; plain MRI if clinically indicated',
    },
    {
      dimension: 'Report & 3D Film Turnaround',
      mdct: 'Urgent 2–4 hr / same-day 3D DICOM link & PDF report',
      hrctLdct: 'Same-day high-res lung/bone window PDF & DICOM',
      mriUsg: 'Same-day PDF & digital films (USG 30–60 min)',
    },
    {
      dimension: 'Starting Official Tariff',
      mdct: 'From ₹2,500 (Brain NCCT) · CECT from ₹4,250',
      hrctLdct: 'LDCT ₹4,000 · HRCT Chest ₹4,500 · Temporal ₹5,250',
      mriUsg: 'USG from ₹1,200 · 3.0T MRI from ₹7,700',
    },
  ],
  decisionCards: [
    {
      id: 'pick-ncct-neuro',
      title: 'Sudden Headache, Trauma or Sinusitis',
      badge: 'Rapid 3 Min',
      recommended: 'NCCT Brain or CT PNS',
      href: '/services/ct-scans/ct-brain',
      ctaLabel: 'Explore CT Brain',
      reason:
        'Plain non-contrast CT rules out acute bleeding, skull/facial fractures, and sinus blockages in under 5 minutes without fasting or contrast dye.',
    },
    {
      id: 'pick-hrct-lung',
      title: 'Persistent Cough, ILD or Smoker Screening',
      badge: 'Sub-mm Thin Cuts',
      recommended: 'HRCT Chest or LDCT',
      href: '/services/ct-scans/hrct-chest',
      ctaLabel: 'Explore HRCT Chest',
      reason:
        'Sub-millimetre HRCT detects early fibrosis, bronchiectasis, pneumonia, and tiny nodules missed on standard chest X-rays.',
    },
    {
      id: 'pick-kub-cect',
      title: 'Flank Pain, Stones or Abdominal Staging',
      badge: 'Gold Standard',
      recommended: 'CT KUB or CECT Abdomen',
      href: '/services/ct-scans/ct-kub',
      ctaLabel: 'Explore CT KUB',
      reason:
        'Non-contrast CT KUB pinpoints even 1–2 mm renal/ureteric stones immediately; multi-phase CECT evaluates liver, pancreas, and bowel masses.',
    },
    {
      id: 'pick-cta-cardiac',
      title: 'Chest Tightness, PE Clots or Vessel Mapping',
      badge: '3D Vascular',
      recommended: 'Coronary CTA / CTPA',
      href: '/services/ct-scans/coronary-ct-angiography',
      ctaLabel: 'Explore Coronary CTA',
      reason:
        '128-slice ECG-gated CTA visualizes coronary stenosis and pulmonary embolisms non-invasively within a single breath-hold.',
    },
  ],
  sections: [
    {
      heading: 'When 128-Slice CT Outperforms MRI and Ultrasound',
      body: 'Multi-detector CT is unmatched for speed and high-contrast visualization of air-filled lungs, cortical bone, calcified kidney stones, acute intracranial haemorrhage, and arterial vessels. Because the acquisition finishes in 10–30 seconds, it is safer and far easier to tolerate for trauma, breathlessness, seniors, and claustrophobic patients.',
    },
    {
      heading: 'Plain (NCCT) vs Contrast-Enhanced CT (CECT)',
      body: 'Plain NCCT requires no fasting and no blood work, making it ideal for acute head bleed, sinusitis (CT PNS), lung parenchyma (HRCT), bone fractures, and kidney stones (CT KUB). Contrast CECT, CT Angiography, Triple-Phase Liver CT, and CT Urography inject low-osmolar non-ionic iodinated dye to highlight blood flow, tumours, and inflammation — requiring a 4–6 hour fast and recent Serum Creatinine/eGFR check per ACR 2024 guidelines.',
    },
    {
      heading: 'AERB ALARA Radiation Dose Governance',
      body: 'Every scan at Henotic Diagnostics is calibrated to ALARA (As Low As Reasonably Achievable) using automated tube-current modulation and iterative reconstruction. Ultra-low-dose screening protocols such as LDCT Lung Cancer Screening lower exposure dramatically while preserving sharp diagnostic clarity for pulmonary nodules.',
    },
    {
      heading: 'Pacemakers, Stents & Orthopaedic Metal Implants',
      body: 'Unlike MRI, CT scanners contain no strong permanent magnet. Patients with cardiac pacemakers, coronary stents, cochlear implants, hip replacements, and titanium spine rods can safely undergo CT scanning after notifying the technologist so metal-artefact reduction algorithms are applied.',
    },
  ],
  faqs: [
    {
      question: 'Which is better for persistent cough: HRCT Chest or Chest X-ray?',
      answer:
        'HRCT Chest captures sub-millimetre cross-sectional slices of the entire lung parenchyma without overlapping ribs or heart shadows, revealing early ILD, fibrosis, bronchiectasis, and small nodules that routine chest X-rays frequently miss.',
    },
    {
      question: 'Is a Serum Creatinine test required before every CT scan?',
      answer:
        'No. Creatinine/eGFR testing is ONLY required when intravenous iodinated contrast (CECT, Triple-Phase, CT Urography, or CT Angiography) is prescribed. Plain scans such as NCCT Brain, HRCT Chest, CT PNS, CT KUB Plain, and Spine CT require no blood test.',
    },
    {
      question: 'Can I undergo a CT scan if I have a pacemaker or titanium screw?',
      answer:
        'Yes. CT uses rotating X-rays rather than magnetic fields, so pacemakers, stents, aneurysm clips, and orthopaedic screws are safe for CT scanning.',
    },
    {
      question: 'Why does MRI cost more and take longer than a CT scan?',
      answer:
        'MRI acquires multiple sequential tissue-weighted scans over 15–35 minutes inside a superconducting magnetic tunnel without radiation, whereas 128-slice CT captures volumetric slices in seconds through an open ring.',
    },
    {
      question: 'What is the difference between NCCT KUB and Ultrasound KUB?',
      answer:
        'Ultrasound KUB is radiation-free and ideal for pregnancy or initial screening, but overlying bowel gas can hide small ureteric stones. Non-contrast CT KUB is the clinical gold standard because it detects virtually all stone types down to 1–2 mm and shows exact obstruction size and location.',
    },
    {
      question: 'How fast do I get my CT scan report and 3D films?',
      answer:
        'Most routine CT studies deliver high-resolution DICOM links and MD/FRCR radiologist PDF reports on the same day, with urgent stroke, trauma, or CTPA studies prioritized within 2–4 hours.',
    },
  ],
  lastReviewed: '2026-12-26',
};

export const STATIC_CT_GUIDES: CtGuideContent[] = [CT_COMPARISON_GUIDE];

export function getCtGuideBySlug(slug: string): CtGuideContent | undefined {
  return STATIC_CT_GUIDES.find((g) => g.slug === slug);
}
