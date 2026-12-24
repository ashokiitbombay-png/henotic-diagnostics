import type { MriGuideContent } from './types';
import { MRI_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/3-tesla-mri-vs-1-5-tesla-mri-vs-ct-scan
 */
export const MRI_COMPARISON_GUIDE: MriGuideContent = {
  slug: '3-tesla-mri-vs-1-5-tesla-mri-vs-ct-scan',
  keyword: '3 Tesla MRI vs 1.5 Tesla MRI vs CT Scan',
  metaTitle: '3T MRI vs 1.5T MRI vs CT Scan — Key Differences | Henotic',
  metaDescription:
    'Compare 3 Tesla MRI vs 1.5 Tesla MRI vs CT Scan across 14 dimensions: radiation dose, brain/spine/knee resolution, implants, contrast, speed & pricing.',
  h1: '3 Tesla MRI vs 1.5 Tesla MRI vs CT Scan',
  heroSubtitle:
    'A 14-dimension clinical guide helping patients and physicians select between high-field 3.0T wide-bore MRI, standard 1.5T MRI, and fast multi-slice CT.',
  eyebrow: 'MRI Imaging Guide · 14 Dimensions · ACR & RSNA Safety Standards',
  quickAnswer:
    '3 Tesla MRI delivers twice the magnetic field signal of 1.5 Tesla MRI with zero ionising radiation, making it ideal for brain micro-lesions, epilepsy, cartilage, prostate, and neurovascular mapping. 1.5 Tesla MRI excels for select cardiac/implant-conditional studies. CT Scan uses low-dose X-rays for rapid trauma, bone fractures, lungs, and kidney stones.',
  heroImage: MRI_IMAGES.wideBoreScanner,
  heroImageAlt: 'Modern wide-bore 3.0 Tesla MRI scanner suite at Henotic Diagnostics',
  comparisonRows: [
    {
      dimension: 'Imaging Modality & Energy',
      mri3t: '3.0 Tesla magnetic field + radiofrequency pulses',
      mri15t: '1.5 Tesla magnetic field + radiofrequency pulses',
      ctScan: 'Rotating multi-slice X-ray beam',
    },
    {
      dimension: 'Ionising Radiation Dose',
      mri3t: '0 mSv (100% radiation-free)',
      mri15t: '0 mSv (100% radiation-free)',
      ctScan: 'Low-dose X-ray (~1–10 mSv depending on study)',
    },
    {
      dimension: 'Brain & Neuro Resolution',
      mri3t: 'Highest — epilepsy, pituitary, MRS & stroke micro-detail',
      mri15t: 'High diagnostic clarity for routine neuro exams',
      ctScan: 'Best for acute bleed, skull fracture & rapid ER triage',
    },
    {
      dimension: 'Spine & Disc Assessment',
      mri3t: 'Superior cord, nerve root & disc-herniation contrast',
      mri15t: 'Strong clarity; less metal artefact near spinal screws',
      ctScan: 'Superior fine cortical bone & fusion hardware view',
    },
    {
      dimension: 'Joints, Cartilage & Ligaments',
      mri3t: 'Gold standard for ACL, meniscus, labrum & cartilage',
      mri15t: 'Reliable for routine ligament & tendon tears',
      ctScan: 'Best for complex fractures & 3D surgical bone mapping',
    },
    {
      dimension: 'Lungs, Chest & Kidney Stones',
      mri3t: 'Limited for aerated lung tissue & tiny calcifications',
      mri15t: 'Limited for aerated lung parenchyma & stones',
      ctScan: 'Gold standard — HRCT chest, stones & trauma',
    },
    {
      dimension: 'Prostate, MRCP & Cardiac',
      mri3t: 'Optimal PI-RADS v2.1 prostate & high-res MRCP',
      mri15t: 'Preferred for certain cardiac & pacemaker protocols',
      ctScan: 'CT coronary angio & stone/urography protocols',
    },
    {
      dimension: 'Typical Scan Duration',
      mri3t: '15–30 minutes (region & protocol dependent)',
      mri15t: '20–40 minutes (region & protocol dependent)',
      ctScan: '5–10 minutes (seconds for actual X-ray sweep)',
    },
    {
      dimension: 'Bore Comfort & Claustrophobia',
      mri3t: 'Wide-bore 70 cm gantry with ambient lighting',
      mri15t: 'Available in standard & wide-bore configurations',
      ctScan: 'Open, very short ring — minimal claustrophobia',
    },
    {
      dimension: 'Implant & Metal Safety',
      mri3t: 'Strict 3T conditional check; stronger metal artefact',
      mri15t: 'Wider conditional clearance for legacy implants',
      ctScan: 'Safe with pacemakers, clips & metal implants',
    },
    {
      dimension: 'Contrast Medium Used',
      mri3t: 'Macrocyclic gadolinium (only if clinically advised)',
      mri15t: 'Macrocyclic gadolinium (only if clinically advised)',
      ctScan: 'Iodinated IV contrast (eGFR / allergy checked)',
    },
    {
      dimension: 'Pregnancy Considerations',
      mri3t: 'Non-ionising (plain MRI if clinically indicated)',
      mri15t: 'Non-ionising (often first choice in 2nd/3rd trimester)',
      ctScan: 'Avoided unless urgent maternal benefit outweighs risk',
    },
    {
      dimension: 'Report & Film Turnaround',
      mri3t: 'Same-day digital films, DICOM link & PDF report',
      mri15t: 'Same-day digital films, DICOM link & PDF report',
      ctScan: '2–6 hours urgent / same-day routine report',
    },
    {
      dimension: 'Indicative Starting Tariff',
      mri3t: 'From ₹7,700 (plain single-region · MRP ₹10,000)',
      mri15t: '₹5,500 – ₹7,500 (varies by centre & coil)',
      ctScan: 'From ₹2,200 – ₹4,500 (region & contrast dependent)',
    },
  ],
  decisionCards: [
    {
      id: 'pick-3t-neuro',
      title: 'Brain, Spine & Fine Joint MRI',
      badge: 'Highest Clarity',
      recommended: '3.0 Tesla Wide-Bore MRI',
      href: '/services/mri-services/mri-brain',
      ctaLabel: 'Explore MRI Brain',
      reason:
        'Choose 3T MRI for epilepsy, pituitary microadenomas, early stroke, ACL/meniscus cartilage detail, and PI-RADS v2.1 multiparametric prostate studies.',
    },
    {
      id: 'pick-15t-implant',
      title: 'Patients with Older Implants or Screws',
      badge: 'Lower Artefact',
      recommended: '1.5T MRI-Conditional Protocol',
      href: '/services/mri-services/mri-scan',
      ctaLabel: 'Check Implant Compatibility',
      reason:
        'Always share your implant card before booking — some orthopaedic rods, pacemakers, or aneurysm clips are cleared specifically for 1.5T rather than 3T.',
    },
    {
      id: 'pick-spine-msk',
      title: 'Sciatica, Slip Disc & Knee Injury',
      badge: '0 mSv Soft Tissue',
      recommended: 'MRI Spine or Knee Plain',
      href: '/services/mri-services/mri-spine',
      ctaLabel: 'Explore MRI Spine',
      reason:
        'MRI visualises discs, spinal cord compression, ligaments, and bone marrow oedema clearly without exposing you to X-ray radiation.',
    },
    {
      id: 'pick-ct-bone',
      title: 'Lung Infection, Kidney Stones or Trauma',
      badge: 'Rapid 5 Min',
      recommended: 'Multi-Slice CT Scan',
      href: '/services/ct-scan',
      ctaLabel: 'Explore CT Scan Services',
      reason:
        'Multi-slice CT excels for HRCT chest lung detail, acute intracranial haemorrhage, complex cortical bone fractures, and renal stones.',
    },
  ],
  faqs: [
    {
      question: 'Is a 3 Tesla MRI always better than a 1.5 Tesla MRI?',
      answer:
        '3T delivers stronger signal-to-noise ratio for brain micro-lesions, cartilage, prostate, and neurovascular MRA. However, 1.5T may be preferred when imaging patients with specific MRI-conditional implants or heavy metal hardware because susceptibility artefact is lower at 1.5T.',
    },
    {
      question: 'Does an MRI scan use radiation like a CT scan?',
      answer:
        'No. Both 1.5T and 3T MRI use a magnetic field and radiofrequency waves (0 mSv ionising radiation). CT scans use X-rays to capture rapid cross-sectional slices.',
    },
    {
      question: 'Why does MRI take longer than a CT scan?',
      answer:
        'MRI acquires multiple weighted sequences (T1, T2, FLAIR, DWI, STIR) to contrast soft tissues, fluids, and nerves clearly. Depending on region and contrast, exams take 15–30 minutes versus a few minutes for CT.',
    },
    {
      question: 'Can I request a contrast MRI without a prescription?',
      answer:
        'No. Contrast MRI requires a referring physician’s clinical request, implant screening, and radiologist approval after reviewing kidney function (creatinine/eGFR) where indicated.',
    },
    {
      question: 'Which scan is better for persistent lower back pain?',
      answer:
        'For radiating pain, numbness, or suspected slip disc, MRI Lumbosacral Spine is the preferred study because it shows discs, nerve roots, and the spinal cord directly with zero radiation.',
    },
    {
      question: 'How much does a 3T MRI cost at Henotic Diagnostics?',
      answer:
        'Standard single-region plain 3T MRI scans (Brain, Cervical/Lumbar Spine, Knee, Shoulder, Hip, Abdomen, or Pelvis) start at ₹7,700 (indicative MRP ₹10,000, 23% OFF). Specialized protocols such as MRCP (₹9,000), MP Prostate (₹11,500), Cardiac MRI (₹25,000), and Whole Body MRI (₹27,000) are listed in our 92-scan tariff directory.',
    },
  ],
  lastReviewed: '2026-12-24',
};

export const STATIC_MRI_GUIDES = [MRI_COMPARISON_GUIDE];

export function getMriGuideBySlug(slug: string): MriGuideContent | undefined {
  return STATIC_MRI_GUIDES.find((g) => g.slug === slug);
}
