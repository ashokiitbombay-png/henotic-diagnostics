import type { PetCtGuideContent } from './types';
import { PET_CT_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/digital-tof-pet-ct-vs-spect-gamma-vs-ct-mri
 */
export const PET_CT_COMPARISON_GUIDE: PetCtGuideContent = {
  slug: 'digital-tof-pet-ct-vs-spect-gamma-vs-ct-mri',
  keyword: 'Digital ToF PET-CT vs SPECT Gamma Scintigraphy vs CT & MRI',
  metaTitle: 'PET-CT vs SPECT Gamma Scan vs CT & MRI Guide | Henotic',
  metaDescription:
    'Compare Digital ToF PET-CT (FDG/PSMA/DOTANOC/FAPI), Gamma SPECT scintigraphy (DTPA/Bone/Thyroid/MPI), and 128-slice CT/3T MRI across 14 clinical dimensions.',
  h1: 'Digital ToF PET-CT vs SPECT Gamma Scintigraphy vs CT & MRI',
  heroSubtitle:
    'A 14-dimension clinical guide helping oncology, cardiology, neurology, and urology patients choose between molecular PET-CT, functional SPECT gamma scans, and anatomical CT/MRI.',
  eyebrow: 'Nuclear Medicine Guide · 14 Dimensions · EANM, SNMMI & IAEA Standards',
  quickAnswer:
    'Digital ToF PET-CT maps cellular metabolism and receptor expression (18F-FDG, 68Ga-PSMA, DOTANOC, FAPI) fused with CT — ideal for cancer staging, lymphoma Deauville response, rising PSA, and Lu-177 PRRT eligibility. Gamma SPECT scintigraphy uses Tc-99m/I-131 tracers for dynamic organ function (DTPA/EC/MAG3 renal drainage, Bone Scan, Thyroid uptake, Cardiac MPI, Lung V/Q, HIDA). 128-slice CT and 3.0T MRI provide ultra-sharp structural anatomy.',
  heroImage: PET_CT_IMAGES.tofSuite,
  heroImageAlt: 'Digital Time-of-Flight wide-bore PET-CT imaging suite at Henotic Diagnostics',
  comparisonRows: [
    {
      dimension: 'Core Diagnostic Principle',
      petCt: 'Positron-emitting metabolic & receptor PET fused with CT',
      spectGamma: 'Single-photon gamma camera dynamic/planar functional imaging',
      ctMri: 'Anatomical X-ray attenuation (CT) or magnetic soft tissue (MRI)',
    },
    {
      dimension: 'Primary Radiotracers / Energy',
      petCt: '18F-FDG, 68Ga-PSMA, 18F-PSMA-1007, DOTANOC, FAPI, FDOPA, FET',
      spectGamma: 'Tc-99m (DTPA, EC, MAG3, MDP, Sestamibi, HIDA), I-131',
      ctMri: 'Low-dose X-rays (CT) or 0 mSv magnetic field + RF (MRI)',
    },
    {
      dimension: 'Isotope Physical Half-Life',
      petCt: 'Short: 18F (~110 min), 68Ga (~68 min)',
      spectGamma: 'Moderate: Tc-99m (~6 hrs), I-131 (~8 days)',
      ctMri: 'Zero retained radioactivity after scan',
    },
    {
      dimension: 'Spatial Resolution & Quantification',
      petCt: 'Highest molecular resolution · SUVmax, Deauville, miTNM, Krenning',
      spectGamma: 'Functional curves · Split GFR %, EF %, T½ gastric emptying',
      ctMri: 'Sub-millimetre structural detail (tumour size, vessel, disc)',
    },
    {
      dimension: 'Oncology Staging & Chemo Response',
      petCt: 'Gold standard — detects active disease & early metabolic response',
      spectGamma: 'Tc-99m MDP Bone Scan screens osteoblastic skeletal metastases',
      ctMri: 'Tracks anatomical size (RECIST); slower to reflect remission',
    },
    {
      dimension: 'Prostate Cancer & Rising PSA',
      petCt: '68Ga / 18F-PSMA PET-CT detects relapse even at very low PSA',
      spectGamma: 'Bone scan detects late osteoblastic bone spread only',
      ctMri: 'Multiparametric MRI excels for local prostate gland biopsy guide',
    },
    {
      dimension: 'Kidney Function & Obstruction',
      petCt: 'Not primary (CT urography/PET only for renal masses)',
      spectGamma: 'Gold standard — DTPA, EC, MAG3 & Nuclear GFR split %',
      ctMri: 'NCCT KUB for stones; MRI/USG for cysts & anatomy',
    },
    {
      dimension: 'Thyroid & Parathyroid Evaluation',
      petCt: '18F-FDG for TENIS thyroid cancer; 18F-Choline for occult parathyroid',
      spectGamma: 'Gold standard — Tc-99m Thyroid, I-131 Uptake & Sestamibi',
      ctMri: 'Ultrasound first-line for nodules; 4D CT for parathyroid surgery',
    },
    {
      dimension: 'Cardiac Viability & Ischaemia',
      petCt: 'Gold standard — FDG viability, Sarcoidosis & 13N-Ammonia mismatch',
      spectGamma: 'Stress/Rest Myocardial Perfusion Imaging (SPECT MPI)',
      ctMri: 'Coronary CTA (plaque) & Cardiac MRI (LGE scar mapping)',
    },
    {
      dimension: 'Neurology (Dementia / Epilepsy / Glioma)',
      petCt: '18F-FDG, FDOPA, FET (radionecrosis) & Amyloid plaque PET',
      spectGamma: 'Ictal/interictal cerebral perfusion SPECT',
      ctMri: '3.0T Brain MRI mandatory baseline structural correlation',
    },
    {
      dimension: 'Fasting & Preparation Rules',
      petCt: '4–6 hr fast & sugar <180 for FDG; no fast for PSMA/DOTA/FAPI',
      spectGamma: 'Hydrate well for DTPA/Bone; 4–8 hr fast for HIDA/Gastric',
      ctMri: 'No fast plain; 4–6 hr fast & Creatinine for CECT',
    },
    {
      dimension: 'Typical Total Clinic Visit',
      petCt: '2–2.5 hrs (uptake 45–60m + 15–25m wide-bore scan)',
      spectGamma: '1–4 hrs depending on delayed bone/gastric/thyroid timing',
      ctMri: '5–15 min (CT) or 15–35 min (3.0T MRI)',
    },
    {
      dimension: 'Theranostic / PRRT Planning',
      petCt: 'Required before Lu-177 PSMA & Lu-177 DOTATATE PRRT',
      spectGamma: 'Post-therapy whole-body gamma dosimetry verification',
      ctMri: 'Used alongside PET for organ-at-risk sizing',
    },
    {
      dimension: 'Indicative Tariff Range (INR)',
      petCt: '₹18,000 – ₹45,000 (50 verified Digital ToF protocols)',
      spectGamma: '₹5,500 – ₹10,500 (13 verified gamma/SPECT scans)',
      ctMri: '₹2,500 – ₹26,000 (CT) · ₹4,500 – ₹28,000 (3.0T MRI)',
    },
  ],
  decisionCards: [
    {
      id: 'fdg-card',
      badge: 'ONCOLOGY & LYMPHOMA',
      title: '18F-FDG Whole-Body PET-CT',
      recommended: 'From ₹18,000 · Deauville & SUVmax',
      reason: 'Choose for baseline cancer staging, chemotherapy response, lymphoma 5-point Deauville grading, myeloma, or fever of unknown origin.',
      href: '/services/pet-ct-scans/fdg-pet-ct',
      ctaLabel: 'Explore FDG PET-CT',
    },
    {
      id: 'psma-card',
      badge: 'PROSTATE THERANOSTICS',
      title: '68Ga / 18F-PSMA PET-CT',
      recommended: 'From ₹30,000 · Low Urinary Option',
      reason: 'Choose for high-risk prostate staging, rising PSA biochemical recurrence, and Lu-177 PSMA radioligand therapy eligibility.',
      href: '/services/pet-ct-scans/psma-pet-scan',
      ctaLabel: 'Explore PSMA PET-CT',
    },
    {
      id: 'dota-fapi-card',
      badge: 'TARGETED RECEPTORS',
      title: 'DOTANOC & FAPI PET-CT',
      recommended: 'From ₹35,000 · NET / GI / PRRT',
      reason: 'Choose 68Ga-DOTANOC/DOTATATE for neuroendocrine tumours & PRRT, or 68Ga-FAPI for low-FDG gastric, peritoneal & liver tumours.',
      href: '/services/pet-ct-scans/dota-pet-ct',
      ctaLabel: 'Explore DOTA & FAPI',
    },
    {
      id: 'spect-card',
      badge: 'DYNAMIC ORGAN FUNCTION',
      title: 'Gamma SPECT & Renal/Bone Scans',
      recommended: 'From ₹5,500 · Tc-99m Scintigraphy',
      reason: 'Choose DTPA/EC/MAG3 for split kidney function & PUJ obstruction, Bone Scan, Thyroid Uptake, Parathyroid Sestamibi, MPI, or HIDA.',
      href: '/services/pet-ct-scans/nuclear-medicine',
      ctaLabel: 'Explore Nuclear Medicine',
    },
  ],
  sections: [
    {
      heading: 'Why Metabolic PET-CT Detects Change Earlier Than CT or MRI',
      body: 'Anatomical modalities such as 128-slice CT and 3.0T MRI excel at measuring organ size, fracture lines, and soft-tissue margins. However, tumours often remain physically unchanged for weeks after starting effective chemotherapy or immunotherapy. Digital Time-of-Flight (ToF) PET-CT tracks cellular glucose metabolism (18F-FDG) or specific surface receptors (PSMA, SSTR, FAPI), allowing oncologists to confirm complete metabolic response (Deauville 1–2) or detect occult relapse months earlier.',
    },
    {
      heading: 'When Nuclear Medicine SPECT Scintigraphy Beats PET-CT',
      body: 'Not every functional question needs a high-cost PET radiotracer. Dynamic gamma camera studies using Tc-99m provide unique time-activity curves that PET cannot routinely replicate at ₹5,500–₹10,500 — including differential split kidney function and diuretic washout (DTPA, EC, MAG3), exact plasma/camera GFR, hot vs cold thyroid nodule mapping, dual-phase parathyroid adenoma localisation, gallbladder ejection fraction (HIDA), and solid-meal gastric emptying half-time.',
    },
    {
      heading: 'Receptor-Targeted Tracers vs 18F-FDG: Matching Biology to Disease',
      body: 'Certain cancers show low glucose avidity on standard 18F-FDG scans. Well-differentiated neuroendocrine tumours require somatostatin receptor tracers (68Ga-DOTANOC or DOTATATE), prostate cancer requires PSMA ligands (68Ga-PSMA or low-urinary-excretion 18F-PSMA-1007), medullary thyroid cancer and pheochromocytoma favour 18F-FDOPA, and mucinous GI or peritoneal tumours light up sharply with 68Ga-FAPI. Selecting the right ligand prevents false-negative staging.',
    },
    {
      heading: 'Radiation Safety, Contrast Creatinine & Practical Scheduling',
      body: 'All PET-CT and gamma scans follow AERB and IAEA ALARA radiation-protection standards using short-lived isotopes cleared primarily through hydration and urination. Low-dose attenuation-correction CT is included in every PET-CT without IV dye or Serum Creatinine. Recent Serum Creatinine/eGFR is required only when diagnostic iodinated contrast-enhanced CT (CECT) is explicitly prescribed. Avoid prolonged close contact with pregnant women and infants for 6–12 hours post-scan.',
    },
  ],
  faqs: [
    {
      question: 'Should I get a PET-CT or a Bone Scan for prostate cancer?',
      answer: 'Current SNMMI and international guidelines favour 68Ga-PSMA or 18F-PSMA-1007 PET-CT for high-risk staging and biochemical recurrence (rising PSA) because PSMA detects soft-tissue nodal and early marrow lesions missed by conventional Tc-99m MDP Bone Scintigraphy. Bone Scan remains a cost-effective option (₹10,500) when screening purely for osteoblastic skeletal metastases.',
    },
    {
      question: 'What is the difference between DTPA, EC, and MAG3 renal scans?',
      answer: 'Tc-99m DTPA is filtered by glomeruli (ideal for normal kidney function and GFR calculation). Tc-99m EC and MAG3 are actively secreted by renal tubules, delivering cleaner images and lower background in hydronephrosis, impaired eGFR, paediatric PUJ obstruction, and kidney transplant evaluation.',
    },
    {
      question: 'Can I book a PET-CT without a Serum Creatinine test?',
      answer: 'Yes for plain PET-CT (which includes low-dose CT for anatomical fusion without IV dye). A recent Serum Creatinine/eGFR report is mandatory only when your doctor orders fused diagnostic IV contrast-enhanced CT (CECT).',
    },
    {
      question: 'Why does FDG PET-CT require fasting while PSMA and DOTANOC do not?',
      answer: '18F-FDG behaves like glucose, so food or insulin spikes push tracer into healthy muscle instead of lesions. PSMA, DOTANOC, DOTATATE, and FAPI bind to specific cell-surface receptors independent of blood sugar, so fasting is generally unnecessary unless diagnostic IV contrast CT is combined.',
    },
    {
      question: 'Is a SPECT scan cheaper than a PET-CT scan?',
      answer: 'Yes. Gamma camera / SPECT scans cost ₹5,500–₹10,500 (e.g., Thyroid ₹5,500, DTPA Renal ₹7,500, Bone Scan ₹10,500, Cardiac MPI ₹10,500), whereas Digital ToF PET-CT scans range from ₹18,000 (Whole-Body 18F-FDG) to ₹45,000 (18F-FES).',
    },
    {
      question: 'How long do I stay radioactive after a PET-CT or Tc-99m scan?',
      answer: 'Isotopes decay rapidly: 68Ga has a 68-minute half-life, 18F has a 110-minute half-life, and Tc-99m has a 6-hour half-life. Drinking generous plain water flushes remaining activity quickly through urine; maintain brief distance from pregnant women and infants for 6–12 hours as an ALARA precaution.',
    },
  ],
  lastReviewed: '2026-12-27',
};

export const STATIC_PET_CT_GUIDES: PetCtGuideContent[] = [PET_CT_COMPARISON_GUIDE];

export function getPetCtGuideBySlug(slug: string): PetCtGuideContent | undefined {
  return STATIC_PET_CT_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
