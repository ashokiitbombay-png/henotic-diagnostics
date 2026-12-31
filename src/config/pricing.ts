// Service Pricing Configuration for Henotic Diagnostics PSEO Platform
// All prices in INR (₹) with realistic market comparisons showing 30-50% savings

export interface ServicePricing {
  serviceSlug: string;
  serviceName: string;
  henoticPrice: number;
  marketPrice: number;
  savings: number; // percentage
  currency: string;
  category: string;
  detailsHref?: string;
}

export const SERVICE_PRICING: ServicePricing[] = [
  // ────────────────────────────────────
  // MRI SERVICES (10)
  // ────────────────────────────────────
  { serviceSlug: 'mri-scan', serviceName: 'MRI Scan', henoticPrice: 4500, marketPrice: 8500, savings: 47, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-brain', serviceName: 'MRI Brain', henoticPrice: 4500, marketPrice: 8500, savings: 47, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-spine', serviceName: 'MRI Spine (Single Region)', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-knee', serviceName: 'MRI Knee', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-shoulder', serviceName: 'MRI Shoulder', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'whole-spine-mri', serviceName: 'Whole Spine MRI', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'whole-body-mri', serviceName: 'Whole Body MRI', henoticPrice: 25500, marketPrice: 35000, savings: 27, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'contrast-mri', serviceName: 'MRI with Contrast', henoticPrice: 10500, marketPrice: 15000, savings: 30, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-mrcp', serviceName: 'MRCP Scan', henoticPrice: 10500, marketPrice: 15000, savings: 30, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'cardiac-mri', serviceName: 'Cardiac MRI', henoticPrice: 15000, marketPrice: 25000, savings: 40, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-services', serviceName: '3.0T Wide-Bore MRI Services', henoticPrice: 7700, marketPrice: 10000, savings: 23, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-head-neck-ent', serviceName: 'MRI Pituitary, Orbit, PNS & Neck', henoticPrice: 7700, marketPrice: 10000, savings: 23, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-joints-msk', serviceName: 'MRI Joints & Musculoskeletal', henoticPrice: 7700, marketPrice: 10000, savings: 23, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-abdomen-pelvis', serviceName: 'MRI Abdomen & Pelvis', henoticPrice: 7700, marketPrice: 10000, savings: 23, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-angiography', serviceName: 'MRI Angiography (MRA / MRV)', henoticPrice: 8500, marketPrice: 11500, savings: 26, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'mri-prostate', serviceName: 'Multiparametric Prostate MRI', henoticPrice: 11500, marketPrice: 15000, savings: 23, currency: 'INR', category: 'MRI' },
  { serviceSlug: 'breast-mri', serviceName: 'Bilateral Breast MRI', henoticPrice: 14500, marketPrice: 19000, savings: 24, currency: 'INR', category: 'MRI' },

  // ────────────────────────────────────
  // CT SCAN SERVICES (27)
  // ────────────────────────────────────
  { serviceSlug: 'ct-scan', serviceName: 'CT Scan', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-brain', serviceName: 'CT Brain', henoticPrice: 3500, marketPrice: 4500, savings: 22, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'hrct-chest', serviceName: 'HRCT Chest', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-abdomen-pelvis', serviceName: 'CT Abdomen & Pelvis', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'coronary-ct-angiography', serviceName: 'CT Coronary Angiography', henoticPrice: 15000, marketPrice: 22000, savings: 32, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-pulmonary-angiography', serviceName: 'CT Pulmonary Angiography', henoticPrice: 10500, marketPrice: 15000, savings: 30, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'contrast-ct-scan', serviceName: 'CT Scan with Contrast', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'whole-body-ct-scan', serviceName: 'Whole Body CT Scan', henoticPrice: 18500, marketPrice: 25000, savings: 26, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'hrct-scan', serviceName: 'HRCT Scan', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-neck', serviceName: 'CT Neck', henoticPrice: 4250, marketPrice: 6000, savings: 29, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-face', serviceName: 'CT Face', henoticPrice: 4250, marketPrice: 6000, savings: 29, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-orbit', serviceName: 'CT Orbit', henoticPrice: 2500, marketPrice: 3800, savings: 34, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-pns', serviceName: 'CT PNS', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-temporal-bone', serviceName: 'CT Temporal Bone', henoticPrice: 5250, marketPrice: 7500, savings: 30, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-spine', serviceName: 'CT Spine', henoticPrice: 4250, marketPrice: 6000, savings: 29, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'chest-ct-scan', serviceName: 'Chest CT Scan', henoticPrice: 4250, marketPrice: 6000, savings: 29, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'abdomen-ct-scan', serviceName: 'Abdomen CT Scan', henoticPrice: 4250, marketPrice: 6000, savings: 29, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-kub', serviceName: 'CT KUB', henoticPrice: 6050, marketPrice: 8500, savings: 29, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'cardiac-ct-scan', serviceName: 'Cardiac CT Scan', henoticPrice: 7000, marketPrice: 10000, savings: 30, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-angiography', serviceName: 'CT Angiography', henoticPrice: 9700, marketPrice: 13500, savings: 28, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-enterography', serviceName: 'CT Enterography', henoticPrice: 9700, marketPrice: 13500, savings: 28, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-colonography', serviceName: 'CT Colonography', henoticPrice: 7250, marketPrice: 10500, savings: 31, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-urology', serviceName: 'CT Urology', henoticPrice: 9700, marketPrice: 13500, savings: 28, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-guided-biopsy', serviceName: 'CT Guided Biopsy', henoticPrice: 26000, marketPrice: 35000, savings: 26, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'ct-guided-fnac', serviceName: 'CT Guided FNAC', henoticPrice: 26000, marketPrice: 35000, savings: 26, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'low-dose-ct', serviceName: 'Low Dose CT', henoticPrice: 3050, marketPrice: 4500, savings: 32, currency: 'INR', category: 'CT Scan' },
  { serviceSlug: 'lung-cancer-screening-ct', serviceName: 'Lung Cancer Screening CT', henoticPrice: 4000, marketPrice: 6000, savings: 33, currency: 'INR', category: 'CT Scan' },

  // ────────────────────────────────────
  // PET CT & NUCLEAR MEDICINE (37)
  // ────────────────────────────────────
  // PET Scan & PET CT variants (Our Price: ₹14,500 | Market Avg: ₹16,500 | Save 12%)
  { serviceSlug: 'pet-scan', serviceName: 'PET Scan', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'pet-ct', serviceName: 'PET CT Scan', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'whole-body-pet-ct', serviceName: 'Whole Body PET CT', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'whole-body-pet-scan', serviceName: 'Whole Body PET Scan', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'fdg-pet-ct', serviceName: 'FDG PET CT', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'oncology-pet-ct', serviceName: 'Oncology PET CT', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'cardiac-pet-ct', serviceName: 'Cardiac PET CT', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'neurology-pet-ct', serviceName: 'Neurology PET CT', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'pet-cancer-screening', serviceName: 'PET Cancer Screening', henoticPrice: 14500, marketPrice: 16500, savings: 12, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Cancer PET Scan (Our Price: ₹7,500 | Market Avg: ₹10,500 | Save 29%)
  { serviceSlug: 'cancer-pet-scan', serviceName: 'Cancer PET Scan', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // SPECT & Nuclear Medicine (Our Price: ₹7,500 | Market Avg: ₹10,500 | Save 29%)
  { serviceSlug: 'spect-scan', serviceName: 'SPECT Scan', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'nuclear-medicine', serviceName: 'Nuclear Medicine', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'dtpa-scan', serviceName: 'DTPA Scan', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'ec-scan', serviceName: 'EC Scan', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Renal Scans (Our Price: ₹7,500 | Market Avg: ₹12,500 | Save 40%)
  { serviceSlug: 'renal-scan', serviceName: 'Renal Scan', henoticPrice: 7500, marketPrice: 12500, savings: 40, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'renal-function-scan', serviceName: 'Renal Function Scan', henoticPrice: 7500, marketPrice: 12500, savings: 40, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // EC Renal & MAG3 Scans (Our Price: ₹10,500 | Market Avg: ₹12,500 | Save 16%)
  { serviceSlug: 'ec-renal-scan', serviceName: 'EC Renal Scan', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'mag3-scan', serviceName: 'MAG3 Scan', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Bone Scans (Our Price: ₹10,500 | Market Avg: ₹12,500 | Save 16%)
  { serviceSlug: 'bone-scan', serviceName: 'Bone Scan', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'bone-scintigraphy', serviceName: 'Bone Scintigraphy', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Thyroid Scans (Our Price: ₹5,500 | Market Avg: ₹8,500 | Save 35%)
  { serviceSlug: 'thyroid-scan', serviceName: 'Thyroid Scan', henoticPrice: 5500, marketPrice: 8500, savings: 35, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'thyroid-scintigraphy', serviceName: 'Thyroid Scintigraphy', henoticPrice: 5500, marketPrice: 8500, savings: 35, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'thyroid-uptake-scan', serviceName: 'Thyroid Uptake Scan', henoticPrice: 5500, marketPrice: 8500, savings: 35, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Parathyroid Scan (Our Price: ₹10,500 | Market Avg: ₹12,500 | Save 16%)
  { serviceSlug: 'parathyroid-scan', serviceName: 'Parathyroid Scan', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // GFR Test (Our Price: ₹7,500 | Market Avg: ₹12,500 | Save 40%)
  { serviceSlug: 'gfr-test', serviceName: 'GFR Test', henoticPrice: 7500, marketPrice: 12500, savings: 40, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Myocardial Perfusion Scan (Our Price: ₹10,500 | Market Avg: ₹12,500 | Save 16%)
  { serviceSlug: 'myocardial-perfusion-scan', serviceName: 'Myocardial Perfusion Scan', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Lung Perfusion Scan (Our Price: ₹10,500 | Market Avg: ₹12,500 | Save 16%)
  { serviceSlug: 'lung-perfusion-scan', serviceName: 'Lung Perfusion Scan', henoticPrice: 10500, marketPrice: 12500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Gastric Emptying Study (Our Price: ₹5,500 | Market Avg: ₹10,500 | Save 48%)
  { serviceSlug: 'gastric-emptying-study', serviceName: 'Gastric Emptying Study', henoticPrice: 5500, marketPrice: 10500, savings: 48, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Hepatobiliary Scan (Our Price: ₹5,500 | Market Avg: ₹10,500 | Save 48%)
  { serviceSlug: 'hepatobiliary-scan', serviceName: 'Hepatobiliary Scan', henoticPrice: 5500, marketPrice: 10500, savings: 48, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // Specialty PET Tracers — FAPI, DOTA, DOPA, PSMA (Our Price: ₹25,500 | Market Avg: ₹30,500 | Save 16%)
  { serviceSlug: 'fapi-pet-ct', serviceName: 'FAPI PET CT', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'fapi-pet-scan', serviceName: 'FAPI PET Scan', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'dota-pet-ct', serviceName: 'DOTA PET CT', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'dota-pet-scan', serviceName: 'DOTA PET Scan', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'dopa-scan', serviceName: 'DOPA Scan', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'dopa-pet-ct', serviceName: 'DOPA PET CT', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },
  { serviceSlug: 'psma-pet-scan', serviceName: 'PSMA PET Scan', henoticPrice: 25500, marketPrice: 30500, savings: 16, currency: 'INR', category: 'PET CT & Nuclear Medicine' },

  // ────────────────────────────────────
  // ULTRASOUND & SONOGRAPHY (18)
  // ────────────────────────────────────
  { serviceSlug: 'ultrasound', serviceName: 'Ultrasound (Single Part)', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'abdominal-ultrasound', serviceName: 'Abdominal Ultrasound', henoticPrice: 2200, marketPrice: 3000, savings: 27, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'whole-abdomen-ultrasound', serviceName: 'Whole Abdomen & Pelvis Ultrasound', henoticPrice: 2200, marketPrice: 3200, savings: 31, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'pelvic-ultrasound', serviceName: 'Pelvic Ultrasound', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'kub-ultrasound', serviceName: 'KUB Ultrasound (Kidney, Ureter, Bladder)', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Ultrasound', detailsHref: '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound' },
  { serviceSlug: 'thyroid-ultrasound', serviceName: 'Thyroid Ultrasound', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'small-parts-ultrasound', serviceName: 'Small Parts Ultrasound (Thyroid / Neck / Soft Tissue)', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound', detailsHref: '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound' },
  { serviceSlug: 'breast-ultrasound', serviceName: 'Breast Ultrasound', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'transvaginal-ultrasound', serviceName: 'Transvaginal Ultrasound', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'musculoskeletal-ultrasound', serviceName: 'Musculoskeletal Ultrasound', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'ultrasound-scan', serviceName: 'Ultrasound Scan & Sonography', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'kub-kidney-prostate-ultrasound', serviceName: 'KUB, Kidney & Prostate Ultrasound', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'scrotal-groin-hernia-ultrasound', serviceName: 'Scrotal, Groin & Hernia Ultrasound', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'thyroid-neck-parotid-ultrasound', serviceName: 'Thyroid, Neck & Parotid Ultrasound', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'breast-axilla-ultrasound', serviceName: 'Breast & Axilla Ultrasound (BI-RADS)', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'msk-soft-tissue-vascular-ultrasound', serviceName: 'MSK, Soft Tissue & Vascular Ultrasound', henoticPrice: 2500, marketPrice: 3500, savings: 29, currency: 'INR', category: 'Ultrasound' },
  { serviceSlug: 'ultrasound-guided-fnac-biopsy', serviceName: 'Ultrasound Guided FNAC & Biopsy', henoticPrice: 6500, marketPrice: 9000, savings: 28, currency: 'INR', category: 'Interventional Diagnostics' },

  // ────────────────────────────────────
  // PREGNANCY & FETAL SCANS (13)
  // ────────────────────────────────────
  { serviceSlug: 'pregnancy-sonography', serviceName: 'Pregnancy Sonography (Obstetric Routine)', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'nt-scan', serviceName: 'NT Scan (Nuchal Translucency)', henoticPrice: 3000, marketPrice: 4200, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'anomaly-scan', serviceName: 'Anomaly Scan (Level 2)', henoticPrice: 4000, marketPrice: 5500, savings: 27, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'fetal-echocardiography', serviceName: 'Fetal Echocardiography', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'growth-scan', serviceName: 'Fetal Growth Scan', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'fetal-doppler', serviceName: 'Fetal Doppler Study', henoticPrice: 3500, marketPrice: 5500, savings: 36, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'early-pregnancy-dating-viability-scan', serviceName: 'Early Pregnancy, Dating & Viability Scan', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'anomaly-level-2-scan', serviceName: 'Anomaly & Level 2 Scan (TIFFA)', henoticPrice: 4000, marketPrice: 5500, savings: 27, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'fetal-growth-wellbeing-scan', serviceName: 'Fetal Growth & Wellbeing Scan', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'cervical-length-scan', serviceName: 'Cervical Length Scan (TVS)', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'fetal-doppler-study', serviceName: 'Fetal Doppler Study (UA/MCA/CPR)', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'biophysical-profile-bpp-scan', serviceName: 'Biophysical Profile & BPP Scan (8/8)', henoticPrice: 2000, marketPrice: 2800, savings: 29, currency: 'INR', category: 'Pregnancy & Fetal' },
  { serviceSlug: 'high-risk-twin-fetal-medicine-scan', serviceName: 'High-Risk & Twin Pregnancy Scan', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: 'Pregnancy & Fetal' },

  // ────────────────────────────────────
  // BLOOD TESTS & PATHOLOGY (8)
  // ────────────────────────────────────
  { serviceSlug: 'cbc-test', serviceName: 'CBC (Complete Blood Count)', henoticPrice: 250, marketPrice: 500, savings: 50, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'lipid-profile', serviceName: 'Lipid Profile', henoticPrice: 350, marketPrice: 650, savings: 46, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'thyroid-test', serviceName: 'Thyroid Profile (T3, T4, TSH)', henoticPrice: 400, marketPrice: 750, savings: 47, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'liver-function-test', serviceName: 'Liver Function Test (LFT)', henoticPrice: 350, marketPrice: 650, savings: 46, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'kidney-function-test', serviceName: 'Kidney Function Test (KFT/RFT)', henoticPrice: 400, marketPrice: 700, savings: 43, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'hba1c-test', serviceName: 'HbA1c (Glycated Hemoglobin)', henoticPrice: 350, marketPrice: 600, savings: 42, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'vitamin-d-test', serviceName: 'Vitamin D Test (25-OH)', henoticPrice: 600, marketPrice: 1100, savings: 45, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'vitamin-b12-test', serviceName: 'Vitamin B12 Test', henoticPrice: 550, marketPrice: 1000, savings: 45, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'blood-test', serviceName: 'Blood Test & Home Collection Lab', henoticPrice: 250, marketPrice: 500, savings: 50, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'vitamin-d-b12-iron-profile', serviceName: 'Vitamin D, B12 & Iron Profile', henoticPrice: 1499, marketPrice: 2800, savings: 46, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'urine-stool-microscopy-test', serviceName: 'Urine & Stool Microscopy Test', henoticPrice: 250, marketPrice: 500, savings: 50, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'hormone-tumor-marker-test', serviceName: 'Hormone & Tumor Marker Test', henoticPrice: 999, marketPrice: 1800, savings: 45, currency: 'INR', category: 'Blood Tests & Pathology' },
  { serviceSlug: 'fever-infection-blood-test', serviceName: 'Fever & Infection Blood Test Panel', henoticPrice: 1299, marketPrice: 2400, savings: 46, currency: 'INR', category: 'Blood Tests & Pathology' },

  // ────────────────────────────────────
  // CARDIOLOGY DIAGNOSTICS (5)
  // ────────────────────────────────────
  { serviceSlug: 'ecg', serviceName: 'ECG (Electrocardiogram)', henoticPrice: 200, marketPrice: 400, savings: 50, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: '2d-echo', serviceName: '2D Echocardiography', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'tmt-test', serviceName: 'TMT (Treadmill Stress Test)', henoticPrice: 2800, marketPrice: 4500, savings: 38, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'stress-echo', serviceName: 'Stress Echocardiography', henoticPrice: 3500, marketPrice: 6000, savings: 42, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'holter-monitoring', serviceName: 'Holter Monitoring (24-hour)', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'Cardiology' },

  // ────────────────────────────────────
  // WOMEN'S IMAGING & BREAST (5)
  // ────────────────────────────────────
  { serviceSlug: 'mammography', serviceName: 'Digital Mammography (Only)', henoticPrice: 2500, marketPrice: 4000, savings: 38, currency: 'INR', category: 'Women\'s Imaging' },
  { serviceSlug: '3d-mammography', serviceName: '3D Mammography (Tomosynthesis)', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: 'Women\'s Imaging' },
  { serviceSlug: 'breast-cancer-screening', serviceName: 'Breast Cancer Screening (3D DBT + Sono)', henoticPrice: 4999, marketPrice: 7500, savings: 33, currency: 'INR', category: 'Women\'s Imaging' },
  { serviceSlug: 'breast-diagnostics', serviceName: 'Breast Diagnostics (Triple Assessment)', henoticPrice: 5499, marketPrice: 8500, savings: 35, currency: 'INR', category: 'Women\'s Imaging' },
  { serviceSlug: 'follicular-study', serviceName: 'Follicular Study / Monitoring', henoticPrice: 600, marketPrice: 1200, savings: 50, currency: 'INR', category: 'Women\'s Imaging' },

  // ────────────────────────────────────
  // DOPPLER STUDIES (3)
  // ────────────────────────────────────
  { serviceSlug: 'color-doppler', serviceName: 'Color Doppler (Single Limb / One Part)', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'carotid-doppler', serviceName: 'Carotid Artery Doppler', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'scrotal-doppler', serviceName: 'Scrotal Color Doppler', henoticPrice: 3200, marketPrice: 4500, savings: 29, currency: 'INR', category: 'Doppler Studies', detailsHref: '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound' },

  // ────────────────────────────────────
  // DEXA & BONE HEALTH (47)
  // ────────────────────────────────────
  { serviceSlug: 'dexa-bone-scan', serviceName: 'DEXA Bone Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-health', serviceName: 'Bone Health & DEXA Scan Hub', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'lumbar-spine-hip-dexa-scan', serviceName: 'Lumbar Spine & Hip DEXA Scan (3-Site)', henoticPrice: 4950, marketPrice: 6400, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'single-site-bmd-dexa-scan', serviceName: 'Single-Site BMD DEXA Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-density-test', serviceName: 'Bone Density Test', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bmd-test', serviceName: 'BMD Test', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'osteoporosis-screening', serviceName: 'Osteoporosis Screening', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan', serviceName: 'DEXA Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-mineral-density-test', serviceName: 'Bone Mineral Density Test', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-density-scan', serviceName: 'Bone Density Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-near-me', serviceName: 'DEXA Scan Near Me', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-near-me', serviceName: 'DEXA Near Me', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dxa-near-me', serviceName: 'DXA Near Me', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-cost', serviceName: 'DEXA Scan Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-price', serviceName: 'DEXA Scan Price', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-density-test-cost', serviceName: 'Bone Density Test Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-density-test-price', serviceName: 'Bone Density Test Price', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bmd-test-price', serviceName: 'BMD Test Price', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bmd-test-cost', serviceName: 'BMD Test Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-mineral-density-test-price', serviceName: 'Bone Mineral Density Test Price', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-mineral-density-test-cost', serviceName: 'Bone Mineral Density Test Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-test-cost', serviceName: 'DEXA Test Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-test-price', serviceName: 'DEXA Test Price', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'cost-of-dexa', serviceName: 'Cost of DEXA', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'cost-of-dxa-scan', serviceName: 'Cost of DXA Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dxa-cost', serviceName: 'DXA Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-densitometry-test-cost', serviceName: 'Bone Densitometry Test Cost', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-body-fat', serviceName: 'DEXA Scan Body Fat', henoticPrice: 6000, marketPrice: 7800, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-body-fat', serviceName: 'DEXA Body Fat', henoticPrice: 6000, marketPrice: 7800, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-for-visceral-fat', serviceName: 'DEXA Scan for Visceral Fat', henoticPrice: 6000, marketPrice: 7800, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-test-for-body-fat', serviceName: 'DEXA Test for Body Fat', henoticPrice: 6000, marketPrice: 7800, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-and-body-fat', serviceName: 'DEXA Scan and Body Fat', henoticPrice: 6000, marketPrice: 7800, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dxa-body-fat', serviceName: 'DXA Body Fat', henoticPrice: 6000, marketPrice: 7800, savings: 23, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-test', serviceName: 'DEXA Test', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-test', serviceName: 'DEXA Scan Test', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-densitometry-test', serviceName: 'Bone Densitometry Test', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-bone-density', serviceName: 'DEXA Bone Density', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dxa-bone-density', serviceName: 'DXA Bone Density', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bmd-dexa-scan', serviceName: 'BMD DEXA Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bmd-dexa', serviceName: 'BMD DEXA', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bmd-dxa', serviceName: 'BMD DXA', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-bone-densitometry', serviceName: 'DEXA Bone Densitometry', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-density-exam', serviceName: 'Bone Density Exam', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'bone-scan-test', serviceName: 'Bone Scan Test (DEXA BMD)', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-scan-osteoporosis', serviceName: 'DEXA Scan Osteoporosis', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-for-osteoporosis', serviceName: 'DEXA for Osteoporosis', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dexa-test-for-osteoporosis', serviceName: 'DEXA Test for Osteoporosis', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'osteoporosis-on-dexa-scan', serviceName: 'Osteoporosis on DEXA Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'osteoporosis-dxa-scan', serviceName: 'Osteoporosis DXA Scan', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },
  { serviceSlug: 'dxa-scan-osteoporosis', serviceName: 'DXA Scan Osteoporosis', henoticPrice: 4500, marketPrice: 5800, savings: 22, currency: 'INR', category: 'Bone Health' },

  // ────────────────────────────────────
  // LIVER & FIBROSCAN (14)
  // ────────────────────────────────────
  { serviceSlug: 'fibroscan', serviceName: 'Fibroscan (Liver Elastography)', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'fibroscan-test', serviceName: 'Fibroscan Test', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'liver-fibroscan', serviceName: 'Liver Fibroscan', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'liver-elastography', serviceName: 'Liver Elastography', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'hepatic-elastography', serviceName: 'Hepatic Elastography', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'fatty-liver-assessment', serviceName: 'Fatty Liver Assessment', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'fatty-liver-screening', serviceName: 'Fatty Liver Screening', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'fatty-liver-scan', serviceName: 'Fatty Liver Scan', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'liver-health-assessment', serviceName: 'Liver Health Assessment', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'liver-screening', serviceName: 'Liver Screening', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'liver-fibrosis-assessment', serviceName: 'Liver Fibrosis Assessment', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'liver-stiffness-test', serviceName: 'Liver Stiffness Test', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'cirrhosis-screening', serviceName: 'Cirrhosis Screening', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },
  { serviceSlug: 'chronic-liver-disease-screening', serviceName: 'Chronic Liver Disease Screening', henoticPrice: 4500, marketPrice: 5500, savings: 18, currency: 'INR', category: 'Liver Diagnostics' },

  // ────────────────────────────────────
  // GENETIC TESTING (21)
  // ────────────────────────────────────
  { serviceSlug: 'nipt-test', serviceName: 'NIPT (Non-Invasive Prenatal Test)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-non-invasive-prenatal-testing', serviceName: 'NIPT Non-Invasive Prenatal Testing', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'blood-test-nipt', serviceName: 'Blood Test NIPT (cfDNA Screening)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'non-invasive-prenatal-diagnosis', serviceName: 'Non-Invasive Prenatal Diagnosis (NIPT)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'price-of-nipt-test', serviceName: 'Price of NIPT Test', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-lab-test', serviceName: 'NIPT Lab Test (Maternal cfDNA)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'down-syndrome-prenatal-diagnosis', serviceName: 'Down Syndrome Prenatal Diagnosis (NIPT)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-test-in-pregnancy-cost', serviceName: 'NIPT Test in Pregnancy Cost', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'non-invasive-prenatal-screening-nipt', serviceName: 'Non-Invasive Prenatal Screening (NIPT)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'non-invasive-prenatal-test-nipt', serviceName: 'Non-Invasive Prenatal Test (NIPT)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'prenatal-down-syndrome', serviceName: 'Prenatal Down Syndrome Screening (NIPT)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nips', serviceName: 'NIPS (Non-Invasive Prenatal Screening)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-testing-cost', serviceName: 'NIPT Testing Cost', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-test-pregnancy', serviceName: 'NIPT Test Pregnancy Screening', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-test-for-pregnancy', serviceName: 'NIPT Test for Pregnancy', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'non-invasive-prenatal-screening-test', serviceName: 'Non-Invasive Prenatal Screening Test', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'cost-for-nipt-test', serviceName: 'Cost for NIPT Test', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nip-t-test', serviceName: 'NIP-T Test (Prenatal cfDNA)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'npt-test-pregnancy', serviceName: 'NPT Test Pregnancy Screening', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'pregnancy-test-nipt', serviceName: 'Pregnancy Test NIPT', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-basic-trisomy-screening', serviceName: 'NIPT Basic Trisomy Screening (T21/T18/T13)', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'comprehensive-nipt-genome-wide', serviceName: 'Comprehensive Genome-Wide NIPT (9 Categories)', henoticPrice: 12500, marketPrice: 15500, savings: 19, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'advanced-nipt-microdeletion-panel', serviceName: 'Advanced NIPT Microdeletion Panel (8 Syndromes)', henoticPrice: 15000, marketPrice: 18500, savings: 19, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'nipt-twin-ivf-screening', serviceName: 'Twin & IVF Pregnancy NIPT Screening', henoticPrice: 10000, marketPrice: 12500, savings: 20, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'karyotype-test', serviceName: 'Karyotype Analysis', henoticPrice: 3500, marketPrice: 6000, savings: 42, currency: 'INR', category: 'Genetic Testing' },

  // ────────────────────────────────────
  // EXPANDED DOPPLER STUDIES (10)
  // ────────────────────────────────────
  { serviceSlug: 'arterial-doppler', serviceName: 'Arterial Doppler (Single Limb)', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'venous-doppler', serviceName: 'Venous Doppler (Single Limb)', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'renal-doppler', serviceName: 'Renal Artery Doppler', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'lower-limb-doppler', serviceName: 'Lower Limb Color Doppler', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'upper-limb-doppler', serviceName: 'Upper Limb Color Doppler', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'dvt-doppler', serviceName: 'DVT Color Doppler Scan', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'arterial-peripheral-doppler', serviceName: 'Arterial & Peripheral Arterial Doppler (PAD)', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'venous-doppler-insufficiency', serviceName: 'Venous Doppler & Standing Reflux Scan', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'deep-vein-thrombosis-scan', serviceName: 'Deep Vein Thrombosis (DVT) Compression Scan', henoticPrice: 3000, marketPrice: 4500, savings: 33, currency: 'INR', category: 'Doppler Studies' },
  { serviceSlug: 'pregnancy-obstetric-doppler', serviceName: 'Obstetric Multi-Vessel Doppler (UtA/UA/MCA)', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: 'Doppler Studies' },

  // ────────────────────────────────────
  // EXPANDED WOMEN'S & FERTILITY IMAGING (7)
  // ────────────────────────────────────
  { serviceSlug: 'digital-mammography', serviceName: 'Digital Mammography (Bilateral Only)', henoticPrice: 2500, marketPrice: 4000, savings: 38, currency: 'INR', category: "Women's Imaging" },
  { serviceSlug: 'sonomammography', serviceName: 'Sonomammography (Breast Ultrasound)', henoticPrice: 3500, marketPrice: 5000, savings: 30, currency: 'INR', category: "Women's Imaging" },
  { serviceSlug: 'hsg-test', serviceName: 'HSG Test (Hysterosalpingography)', henoticPrice: 5500, marketPrice: 7500, savings: 27, currency: 'INR', category: "Women's Imaging" },
  { serviceSlug: 'ssg-test', serviceName: 'SSG Test (Sonosalpingography)', henoticPrice: 9500, marketPrice: 12500, savings: 24, currency: 'INR', category: "Women's Imaging" },
  { serviceSlug: 'fertility-scan', serviceName: 'Pelvic Fertility Ultrasound Scan', henoticPrice: 1800, marketPrice: 2500, savings: 28, currency: 'INR', category: "Women's Imaging" },
  { serviceSlug: 'gynecology-ultrasound', serviceName: 'Gynecology Pelvic Ultrasound (TAS/TVS)', henoticPrice: 1500, marketPrice: 2200, savings: 32, currency: 'INR', category: "Women's Imaging" },
  { serviceSlug: 'reproductive-health-screening', serviceName: 'Reproductive Health Screening (Scan + Panel)', henoticPrice: 3499, marketPrice: 5200, savings: 33, currency: 'INR', category: "Women's Imaging" },

  // ────────────────────────────────────
  // INTERVENTIONAL DIAGNOSTICS (2)
  // ────────────────────────────────────
  { serviceSlug: 'guided-fnac', serviceName: 'Ultrasound-Guided FNAC', henoticPrice: 6500, marketPrice: 9000, savings: 28, currency: 'INR', category: 'Interventional Diagnostics' },
  { serviceSlug: 'guided-biopsy', serviceName: 'Image-Guided Tissue Biopsy', henoticPrice: 5500, marketPrice: 8500, savings: 35, currency: 'INR', category: 'Interventional Diagnostics' },

  // ────────────────────────────────────
  // UROLOGY & URODYNAMICS (5)
  // ────────────────────────────────────
  { serviceSlug: 'uroflowmetry', serviceName: 'Uroflowmetry Test', henoticPrice: 1200, marketPrice: 2000, savings: 40, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'urodynamic-study', serviceName: 'Urodynamic Study (UDS)', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'complete-urodynamic-study', serviceName: 'Complete Urodynamic Study', henoticPrice: 7500, marketPrice: 11000, savings: 32, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'post-void-residual-urine', serviceName: 'Post-Void Residual Urine (PVR) Scan', henoticPrice: 1000, marketPrice: 1600, savings: 38, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'cystometry', serviceName: 'Cystometry Study', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'Urology & Urodynamics' },

  // ────────────────────────────────────
  // GENOMIC SEQUENCING (8)
  // ────────────────────────────────────
  { serviceSlug: 'clinical-exome-sequencing', serviceName: 'Clinical Exome Sequencing (CES)', henoticPrice: 14500, marketPrice: 20000, savings: 28, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'whole-exome-sequencing', serviceName: 'Whole Exome Sequencing (Singleton WES — 20,000+ Genes)', henoticPrice: 40000, marketPrice: 50000, savings: 20, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'trio-whole-exome-sequencing', serviceName: 'Trio Whole Exome Sequencing (Proband + Parents)', henoticPrice: 85000, marketPrice: 106250, savings: 20, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'prenatal-whole-exome-sequencing', serviceName: 'Prenatal Whole Exome Sequencing (Fetal WES)', henoticPrice: 60000, marketPrice: 75000, savings: 20, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'whole-exome-sequencing-mitochondrial-dna', serviceName: 'Whole Exome Sequencing + Mitochondrial DNA (mtDNA) & CNV', henoticPrice: 60000, marketPrice: 75000, savings: 20, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'whole-genome-sequencing', serviceName: 'Whole Genome Sequencing (WGS)', henoticPrice: 45000, marketPrice: 65000, savings: 31, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'targeted-gene-panel', serviceName: 'Targeted NGS Gene Panel', henoticPrice: 12500, marketPrice: 18000, savings: 31, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'chromosomal-microarray', serviceName: 'Chromosomal Microarray (CMA)', henoticPrice: 13500, marketPrice: 19000, savings: 29, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'carrier-screening', serviceName: 'Genetic Carrier Screening Panel', henoticPrice: 6500, marketPrice: 10000, savings: 35, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-ngs', serviceName: 'Liquid Biopsy (ctDNA NGS)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'metagenomic-sequencing', serviceName: 'Metagenomic Sequencing', henoticPrice: 16500, marketPrice: 24000, savings: 31, currency: 'INR', category: 'Genomic Sequencing' },

  // ────────────────────────────────────
  // LIQUID BIOPSY NGS & ctDNA PROFILING (15)
  // ────────────────────────────────────
  { serviceSlug: 'liquid-biopsy-test', serviceName: 'Liquid Biopsy Test (ctDNA NGS Panel)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-test-cost', serviceName: 'Liquid Biopsy Test Cost & Tariff', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-test-price', serviceName: 'Liquid Biopsy Test Price List', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-blood-test', serviceName: 'Liquid Biopsy Blood Test (cfDNA / ctDNA)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-for-cancer', serviceName: 'Liquid Biopsy for Cancer Genomic Profiling', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-testing-laboratory', serviceName: 'CAP/NABL Liquid Biopsy Testing Laboratory', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-test-near-me', serviceName: 'Liquid Biopsy Test Near Me (24/7 Home Pickup)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-diagnostic-services', serviceName: 'Liquid Biopsy Diagnostic Services', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'advanced-liquid-biopsy-test', serviceName: 'Advanced Liquid Biopsy Test (500+ Gene CGP)', henoticPrice: 90000, marketPrice: 112500, savings: 20, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-test-booking', serviceName: 'Liquid Biopsy Test Online Booking', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-cancer-test-price', serviceName: 'Liquid Biopsy Cancer Test Price', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-sample-collection', serviceName: 'Liquid Biopsy Sample Collection (cfDNA Tubes)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-test-centre', serviceName: 'Liquid Biopsy Test Centre (Kharghar & Hubs)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-molecular-testing', serviceName: 'Liquid Biopsy Molecular Testing & MRD Assay', henoticPrice: 75000, marketPrice: 90000, savings: 17, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy-lab-near-me', serviceName: 'Liquid Biopsy Lab Near Me', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'liquid-biopsy', serviceName: 'Liquid Biopsy NGS & ctDNA Hub', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'targeted-liquid-biopsy-panel', serviceName: 'Targeted Liquid Biopsy NGS Panel (50+ Genes)', henoticPrice: 45000, marketPrice: 55000, savings: 18, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'comprehensive-liquid-biopsy-cgp', serviceName: 'Comprehensive Liquid Biopsy CGP (500+ Genes)', henoticPrice: 90000, marketPrice: 112500, savings: 20, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'ctdna-mrd-liquid-biopsy', serviceName: 'ctDNA MRD Liquid Biopsy Assay', henoticPrice: 75000, marketPrice: 90000, savings: 17, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'full-body-checkup', serviceName: 'Full Body Checkup (85+ Vital Parameters)', henoticPrice: 2500, marketPrice: 6495, savings: 62, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'health-checkups', serviceName: 'Health Checkups & Preventive Screening Hub', henoticPrice: 2500, marketPrice: 6495, savings: 62, currency: 'INR', category: 'Health Checkups' },

  // ────────────────────────────────────
  // GUT MICROBIOME (4)
  // ────────────────────────────────────
  { serviceSlug: 'gut-microbiome-test', serviceName: 'Gut Microbiome Test', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Gut Microbiome' },
  { serviceSlug: 'gut-health-test', serviceName: 'Comprehensive Gut Health Test', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Gut Microbiome' },
  { serviceSlug: 'stool-microbiome-analysis', serviceName: 'Stool Microbiome Analysis', henoticPrice: 7500, marketPrice: 11000, savings: 32, currency: 'INR', category: 'Gut Microbiome' },
  { serviceSlug: 'microbiome-dna-sequencing', serviceName: 'Microbiome DNA Sequencing (16S/Shotgun)', henoticPrice: 9500, marketPrice: 14000, savings: 32, currency: 'INR', category: 'Gut Microbiome' },

  // ────────────────────────────────────
  // ALLERGY TESTING & SPECIFIC IgE (12)
  // ────────────────────────────────────
  { serviceSlug: 'allergy-test', serviceName: 'Allergy Test (Specific IgE Blood Panel)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-testing', serviceName: 'Allergy Testing (Food, Inhalant & Drug IgE)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-blood-test', serviceName: 'Allergy Blood Test (Serum Specific IgE)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-test-cost', serviceName: 'Allergy Test Cost & Package Rates', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-test-price', serviceName: 'Allergy Test Price List', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-test-near-me', serviceName: 'Allergy Test Near Me (Free Home Collection)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-testing-lab', serviceName: 'NABL Accredited Allergy Testing Lab', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-profile-test', serviceName: 'Allergy Profile Test (Veg, Non-Veg & Drug IgE)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-panel-test', serviceName: 'Allergy Panel Test (Class 0-6 Grading)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'comprehensive-allergy-test', serviceName: 'Comprehensive Allergy Test (200+ Allergens)', henoticPrice: 12500, marketPrice: 17500, savings: 29, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-screening-test', serviceName: 'Allergy Screening Test', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'allergy-diagnosis-test', serviceName: 'Allergy Diagnosis Test', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'comprehensive-allergy-panel', serviceName: 'Comprehensive Allergy Panel (200+ Allergens)', henoticPrice: 12500, marketPrice: 17500, savings: 29, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'food-allergy-test', serviceName: 'Food Allergy Test (60+ Veg / 65+ Non-Veg IgE)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'drug-allergy-test', serviceName: 'Drug Allergy Test (40+ Medicines & Antibiotics IgE)', henoticPrice: 7500, marketPrice: 9800, savings: 23, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'respiratory-inhalant-allergy-test', serviceName: 'Respiratory & Inhalant Allergy Test (Specific IgE)', henoticPrice: 7500, marketPrice: 9500, savings: 21, currency: 'INR', category: 'Pathology & Allergy Testing' },
  { serviceSlug: 'diagnostic-center', serviceName: 'Multi-Specialty Diagnostic Center Package', henoticPrice: 1999, marketPrice: 4500, savings: 56, currency: 'INR', category: 'Diagnostic Services' },
  { serviceSlug: 'radiology-center', serviceName: 'Radiology Center Imaging (USG/X-Ray)', henoticPrice: 1200, marketPrice: 1800, savings: 33, currency: 'INR', category: 'Diagnostic Services' },
  { serviceSlug: 'medical-imaging-center', serviceName: 'Medical Imaging Center Suite (USG/X-Ray)', henoticPrice: 1200, marketPrice: 1800, savings: 33, currency: 'INR', category: 'Diagnostic Services' },
  { serviceSlug: 'pathology-lab', serviceName: 'Pathology Lab Core Blood Panel', henoticPrice: 499, marketPrice: 1100, savings: 55, currency: 'INR', category: 'Diagnostic Services' },
  { serviceSlug: 'diagnostic-lab', serviceName: 'Diagnostic Lab Preventive Blood Panel', henoticPrice: 499, marketPrice: 1100, savings: 55, currency: 'INR', category: 'Diagnostic Services' },
  { serviceSlug: 'pft-test', serviceName: 'PFT (Pulmonary Function Test / Spirometry)', henoticPrice: 1000, marketPrice: 1500, savings: 33, currency: 'INR', category: 'Diagnostic Services', detailsHref: '/services/diagnostic-services/diagnostic-center' },

  // ────────────────────────────────────
  // INTERVENTIONAL CARDIOLOGY (27)
  // ────────────────────────────────────
  { serviceSlug: 'interventional-cardiology', serviceName: 'Interventional Cardiology & Cath Lab Suite', henoticPrice: 40000, marketPrice: 52000, savings: 23, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'coronary-angioplasty', serviceName: 'Coronary Angioplasty (Transradial PTCA)', henoticPrice: 195000, marketPrice: 240000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'coronary-stenting', serviceName: 'Coronary Stenting (Single-Vessel)', henoticPrice: 198000, marketPrice: 245000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'percutaneous-coronary-intervention', serviceName: 'Percutaneous Coronary Intervention (Multi-Vessel PCI)', henoticPrice: 240000, marketPrice: 295000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'drug-eluting-stent', serviceName: 'Drug-Eluting Stent (DES — NPPA-Aligned)', henoticPrice: 190000, marketPrice: 235000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'chronic-total-occlusion-pci', serviceName: 'Chronic Total Occlusion (CTO) PCI', henoticPrice: 265000, marketPrice: 325000, savings: 18, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'bifurcation-pci', serviceName: 'Bifurcation PCI (DK-Crush / Left Main)', henoticPrice: 250000, marketPrice: 305000, savings: 18, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'rotational-atherectomy', serviceName: 'Rotational Atherectomy (Rotablation)', henoticPrice: 260000, marketPrice: 315000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'intravascular-lithotripsy', serviceName: 'Intravascular Lithotripsy (IVL / Shockwave)', henoticPrice: 285000, marketPrice: 345000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'coronary-angiography', serviceName: 'Transradial Coronary Angiography (CAG)', henoticPrice: 40000, marketPrice: 52000, savings: 23, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'coronary-ffr', serviceName: 'Coronary FFR Pressure-Wire Study', henoticPrice: 150000, marketPrice: 185000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'coronary-ifr', serviceName: 'Coronary iFR / RFR (Adenosine-Free)', henoticPrice: 155000, marketPrice: 190000, savings: 18, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'intravascular-ultrasound', serviceName: 'Intravascular Ultrasound (IVUS)', henoticPrice: 175000, marketPrice: 215000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'coronary-oct', serviceName: 'Coronary OCT (10-Micron Imaging)', henoticPrice: 185000, marketPrice: 225000, savings: 18, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'transcatheter-aortic-valve-replacement', serviceName: 'TAVR / TAVI Pre-Workup & Heart-Team Sizing', henoticPrice: 90000, marketPrice: 115000, savings: 22, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'transcatheter-mitral-valve-repair', serviceName: 'TMVR / MitraClip Evaluation', henoticPrice: 155000, marketPrice: 195000, savings: 21, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'left-atrial-appendage-closure', serviceName: 'Left Atrial Appendage Closure (LAAC)', henoticPrice: 410000, marketPrice: 480000, savings: 15, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'asd-device-closure', serviceName: 'ASD Device Closure', henoticPrice: 480000, marketPrice: 580000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'pfo-device-closure', serviceName: 'PFO Device Closure', henoticPrice: 450000, marketPrice: 540000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'vsd-device-closure', serviceName: 'VSD Device Closure', henoticPrice: 500000, marketPrice: 600000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'pda-device-closure', serviceName: 'PDA Device Closure', henoticPrice: 430000, marketPrice: 520000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'aortic-coarctation-stenting', serviceName: 'Aortic Coarctation Stenting (CoA)', henoticPrice: 440000, marketPrice: 540000, savings: 19, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'balloon-mitral-valvotomy', serviceName: 'Balloon Mitral Valvotomy (BMV / PTMC)', henoticPrice: 300000, marketPrice: 360000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'aortic-balloon-valvuloplasty', serviceName: 'Aortic Balloon Valvuloplasty (BAV)', henoticPrice: 300000, marketPrice: 360000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'pulmonary-balloon-valvuloplasty', serviceName: 'Pulmonary Balloon Valvuloplasty (BPV)', henoticPrice: 290000, marketPrice: 350000, savings: 17, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'intra-aortic-balloon-pump', serviceName: 'Intra-Aortic Balloon Pump (IABP)', henoticPrice: 135000, marketPrice: 165000, savings: 18, currency: 'INR', category: 'Interventional Cardiology' },
  { serviceSlug: 'impella-device-insertion', serviceName: 'Impella Device Insertion (pLVAD)', henoticPrice: 495000, marketPrice: 580000, savings: 15, currency: 'INR', category: 'Interventional Cardiology' },

  // ────────────────────────────────────
  // SPECIALTY SILO PARITY — CARDIOLOGY (14)
  // ────────────────────────────────────
  { serviceSlug: 'color-echo', serviceName: 'Color Doppler Echocardiography', henoticPrice: 3200, marketPrice: 4800, savings: 33, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'dobutamine-stress-echo', serviceName: 'Dobutamine Stress Echocardiography', henoticPrice: 4500, marketPrice: 6800, savings: 34, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'stress-test', serviceName: 'Cardiac Stress Test (TMT)', henoticPrice: 2800, marketPrice: 4500, savings: 38, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: '24-hour-holter', serviceName: '24-Hour Holter Monitoring', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: '48-hour-holter', serviceName: '48-Hour Extended Holter Monitoring', henoticPrice: 8500, marketPrice: 11500, savings: 26, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: '72-hour-holter', serviceName: '72-Hour Extended Holter Monitoring', henoticPrice: 10500, marketPrice: 14000, savings: 25, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'ambulatory-ecg', serviceName: 'Ambulatory ECG Telemetry', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'ambulatory-bp-monitoring', serviceName: 'Ambulatory BP Monitoring (ABPM)', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'bp-monitoring', serviceName: 'BP Monitoring Study', henoticPrice: 2200, marketPrice: 3200, savings: 31, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: '24-hour-bp-monitoring', serviceName: '24-Hour Ambulatory BP Monitoring', henoticPrice: 6500, marketPrice: 8500, savings: 24, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'heart-screening', serviceName: 'Preventive Heart Screening Panel', henoticPrice: 2499, marketPrice: 4500, savings: 44, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'cardiac-screening', serviceName: 'Comprehensive Cardiac Screening', henoticPrice: 2999, marketPrice: 5200, savings: 42, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'cardiac-risk-assessment', serviceName: 'Cardiac Risk Assessment Profile', henoticPrice: 3499, marketPrice: 5800, savings: 40, currency: 'INR', category: 'Cardiology' },
  { serviceSlug: 'cardiac-evaluation', serviceName: 'Complete Cardiac Evaluation', henoticPrice: 4999, marketPrice: 7800, savings: 36, currency: 'INR', category: 'Cardiology' },

  // ────────────────────────────────────
  // SPECIALTY SILO PARITY — UROLOGY & URODYNAMICS (5)
  // ────────────────────────────────────
  { serviceSlug: 'video-urodynamic-study', serviceName: 'Video Urodynamic Study (VUDS)', henoticPrice: 9500, marketPrice: 13500, savings: 30, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'pressure-flow-study', serviceName: 'Urodynamic Pressure-Flow Study', henoticPrice: 5500, marketPrice: 8000, savings: 31, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'urethral-pressure-profile', serviceName: 'Urethral Pressure Profile (UPP)', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'leak-point-pressure-test', serviceName: 'Leak Point Pressure Test (VLPP/ALPP)', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'Urology & Urodynamics' },
  { serviceSlug: 'pelvic-floor-electromyography', serviceName: 'Pelvic Floor EMG Study', henoticPrice: 4000, marketPrice: 6000, savings: 33, currency: 'INR', category: 'Urology & Urodynamics' },

  // ────────────────────────────────────
  // SPECIALTY SILO PARITY — GENOMIC SEQUENCING (11)
  // ────────────────────────────────────
  { serviceSlug: 'next-generation-sequencing', serviceName: 'Next-Generation Sequencing (NGS)', henoticPrice: 14500, marketPrice: 20000, savings: 28, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'rna-sequencing', serviceName: 'Clinical RNA Sequencing', henoticPrice: 22000, marketPrice: 30000, savings: 27, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'transcriptome-sequencing', serviceName: 'Transcriptome Sequencing', henoticPrice: 24000, marketPrice: 32000, savings: 25, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'exome-plus-sequencing', serviceName: 'Exome Plus Sequencing (WES + mtDNA)', henoticPrice: 22500, marketPrice: 30000, savings: 25, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'mitochondrial-genome-sequencing', serviceName: 'Mitochondrial Genome Sequencing (mtDNA)', henoticPrice: 16500, marketPrice: 23000, savings: 28, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'long-read-genome-sequencing', serviceName: 'Long-Read Genome Sequencing', henoticPrice: 58000, marketPrice: 75000, savings: 23, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'copy-number-variation-analysis', serviceName: 'Copy Number Variation (CNV) Analysis', henoticPrice: 13500, marketPrice: 19000, savings: 29, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'whole-transcriptome-sequencing', serviceName: 'Whole Transcriptome Sequencing (WTS)', henoticPrice: 28000, marketPrice: 38000, savings: 26, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'cell-free-dna-sequencing', serviceName: 'Cell-Free DNA (cfDNA) Sequencing', henoticPrice: 18500, marketPrice: 25000, savings: 26, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'somatic-tumor-sequencing', serviceName: 'Somatic Tumor Sequencing Panel', henoticPrice: 29500, marketPrice: 40000, savings: 26, currency: 'INR', category: 'Genomic Sequencing' },
  { serviceSlug: 'germline-sequencing', serviceName: 'Hereditary Germline Sequencing', henoticPrice: 16500, marketPrice: 23000, savings: 28, currency: 'INR', category: 'Genomic Sequencing' },

  // ────────────────────────────────────
  // SPECIALTY SILO PARITY — GUT MICROBIOME (3)
  // ────────────────────────────────────
  { serviceSlug: '16s-rrna-sequencing', serviceName: '16S rRNA Gut Microbiome Sequencing', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Gut Microbiome' },
  { serviceSlug: 'gut-dysbiosis-test', serviceName: 'Gut Dysbiosis Analysis', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Gut Microbiome' },
  { serviceSlug: 'gut-flora-analysis', serviceName: 'Gut Flora Profile & Analysis', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Gut Microbiome' },

  // ────────────────────────────────────
  // SPECIALTY SILO PARITY — GENERAL GENETIC TESTING (15)
  // ────────────────────────────────────
  { serviceSlug: 'prenatal-test', serviceName: 'Prenatal Diagnostic Test', henoticPrice: 9500, marketPrice: 13500, savings: 30, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'prenatal-genetic-testing', serviceName: 'Prenatal Genetic Testing Panel', henoticPrice: 11500, marketPrice: 16000, savings: 28, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'chromosomal-analysis', serviceName: 'Chromosomal Analysis (Karyotyping)', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'genetic-test', serviceName: 'Clinical Genetic Test', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'genetic-screening', serviceName: 'Preventive Genetic Screening', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'genetic-counselling', serviceName: 'Genetic Counselling Consultation', henoticPrice: 1500, marketPrice: 2500, savings: 40, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'dna-test', serviceName: 'Clinical DNA Test', henoticPrice: 6500, marketPrice: 9500, savings: 32, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'dna-analysis', serviceName: 'Diagnostic DNA Analysis', henoticPrice: 7500, marketPrice: 10500, savings: 29, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'paternity-test', serviceName: 'DNA Paternity Test', henoticPrice: 12500, marketPrice: 17500, savings: 29, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'relationship-dna-test', serviceName: 'Relationship DNA Test', henoticPrice: 13500, marketPrice: 19000, savings: 29, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'molecular-diagnostics', serviceName: 'Molecular Diagnostics Assay', henoticPrice: 4500, marketPrice: 6500, savings: 31, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'cytogenetics', serviceName: 'Clinical Cytogenetics Study', henoticPrice: 4800, marketPrice: 7000, savings: 31, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'fertility-genetic-test', serviceName: 'Fertility Genetic Test Panel', henoticPrice: 8500, marketPrice: 12000, savings: 29, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'reproductive-genetics', serviceName: 'Reproductive Genetics Panel', henoticPrice: 9500, marketPrice: 13500, savings: 30, currency: 'INR', category: 'Genetic Testing' },
  { serviceSlug: 'fetal-genetic-testing', serviceName: 'Fetal Genetic Testing Panel', henoticPrice: 12500, marketPrice: 17500, savings: 29, currency: 'INR', category: 'Genetic Testing' },

  // ────────────────────────────────────
  // HEALTH CHECKUPS (8)
  // ────────────────────────────────────
  { serviceSlug: 'master-health-checkup', serviceName: 'Master Health Checkup', henoticPrice: 3800, marketPrice: 7500, savings: 49, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'women-health-checkup', serviceName: 'Women Health Checkup', henoticPrice: 2500, marketPrice: 5000, savings: 50, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'men-health-checkup', serviceName: 'Men Health Checkup', henoticPrice: 1650, marketPrice: 3500, savings: 53, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'senior-citizen-health-checkup', serviceName: 'Senior Citizen Health Checkup', henoticPrice: 2500, marketPrice: 5000, savings: 50, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'corporate-health-checkup', serviceName: 'Corporate Health Checkup', henoticPrice: 2500, marketPrice: 5000, savings: 50, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'heart-health-checkup', serviceName: 'Heart Health Checkup', henoticPrice: 3800, marketPrice: 7500, savings: 49, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'diabetes-health-checkup', serviceName: 'Diabetes Health Checkup', henoticPrice: 1650, marketPrice: 3500, savings: 53, currency: 'INR', category: 'Health Checkups' },
  { serviceSlug: 'cancer-screening', serviceName: 'Cancer Screening Package', henoticPrice: 3500, marketPrice: 6500, savings: 46, currency: 'INR', category: 'Health Checkups' },
];

// ────────────────────────────────────
// Utility Functions
// ────────────────────────────────────

/** Look up pricing for a specific service by slug */
export function getPricingForService(slug: string): ServicePricing | undefined {
  return SERVICE_PRICING.find(p => p.serviceSlug === slug);
}

/** Get all services in a pricing category */
export function getPricingByCategory(category: string): ServicePricing[] {
  return SERVICE_PRICING.filter(p => p.category === category);
}

/** Get all unique pricing categories */
export function getPricingCategories(): string[] {
  return [...new Set(SERVICE_PRICING.map(p => p.category))];
}

/** Format price in INR with ₹ symbol and commas */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Calculate absolute savings amount */
export function getSavingsAmount(pricing: ServicePricing): number {
  return pricing.marketPrice - pricing.henoticPrice;
}
