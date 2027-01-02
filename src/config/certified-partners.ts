import { LOCATION_DATABASE } from './locations';

// ============================================================================
// STRICT UNIFIED PHONE & GOOGLE MAP CONFIGURATION (HENOTIC DIAGNOSTICS ONLY)
// ============================================================================
export const HENOTIC_PHONE = '08879327184';
export const HENOTIC_TEL_LINK = 'tel:08879327184';
export const HENOTIC_WA_LINK = 'https://wa.me/918879327184';

export const HENOTIC_MAP_QUERY =
  'Henotic Diagnostics, Millennium Empire Business Park, Plot No. 47, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210';
export const HENOTIC_MAPS_URL = 'https://maps.google.com/?cid=11779150789147957572';
export const HENOTIC_PROFILE_URL = 'https://share.google/cfhShzzofe7LmgiPN';
export const getEmbedMapUrl = (query = HENOTIC_MAP_QUERY): string =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=15&ie=UTF8&iwloc=&output=embed`;
export const HENOTIC_EMBED_MAP_URL = getEmbedMapUrl(HENOTIC_MAP_QUERY);

export const SUBLIME_GRADIENT = {
  headerBg: 'bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb]',
  edgeColor: '#5b46b8',
  ringColor: 'rgba(180, 105, 188, 0.42)',
} as const;

export type PartnerRegionGroup = 'navi-mumbai' | 'mumbai' | 'thane' | 'raigad' | 'pune' | 'maharashtra';

export type CertifiedDivisionId =
  | 'blood-testing'
  | 'sonography-services'
  | 'pet-nuclear-medicine'
  | 'mri-ct-services'
  | 'cardiology-services'
  | 'neuro-investigations'
  | 'specialist-hospital';

export type PrepKey =
  | 'blood'
  | 'sonography'
  | 'pet_ct'
  | 'mri_ct'
  | 'cardiac'
  | 'neuro'
  | 'specialist';

export type PartnerServiceCategory =
  | 'blood-test'
  | 'ultrasound'
  | 'pet-ct'
  | 'mri-scan'
  | 'ct-scan'
  | '2d-echo'
  | 'neuro'
  | 'dexa'
  | 'mammography'
  | 'fibroscan'
  | 'urology'
  | 'specialist';

export const REGIONS = [
  'All Regions',
  'Navi Mumbai & Panvel',
  'Mumbai',
  'Thane, Kalyan & Vasai-Virar',
  'Raigad',
  'Pune & PCMC',
  'Maharashtra (Nashik & Shegaon)',
] as const;

export const PARTNER_TIERS = [
  'All Tiers',
  'Flagship Main Center',
  'B2B Certified Franchise',
  'B2B Certified Partner',
  'Partner Center',
  'Partner Hospital',
  'Specialist Partner',
] as const;

// ============================================================================
// SCAN PRE-REQUISITES & PREPARATION PROTOCOLS
// ============================================================================
export const PREP_PROTOCOLS: Record<PrepKey, { title: string; items: string[] }> = {
  blood: {
    title: 'Blood Testing & Pathology Pre-Requisites',
    items: [
      '10–12 hours overnight fasting required for Lipid Profile & Fasting Blood Sugar (plain water permitted).',
      'For NIPT & Double Marker: Carry latest NT/USG Scan report and prescription.',
      'Express Serum Creatinine reports available for urgent MRI/CT/PET contrast scans.',
      '24×7 walk-in sample collection & home visit booking via Central Desk 08879327184.',
    ],
  },
  sonography: {
    title: 'Sonography, Fetal Medicine & FibroScan Prep',
    items: [
      'USG Abdomen / Pelvis: Drink 3–4 glasses of water 45 mins prior for full urinary bladder.',
      'Pregnancy / Anomaly / NT-NB Scans: Mandatory to carry hardcopy doctor prescription & ID proof (PCPNDT compliance).',
      'Liver FibroScan: 3–4 hours fasting required; wear comfortable clothing exposing right upper abdomen.',
      'Detailed sonography reports delivered shortly after scan completion.',
    ],
  },
  pet_ct: {
    title: 'PET-CT / PSMA / DOPA / DTPA / DMSA Pre-Requisites',
    items: [
      'Reach the nuclear medicine centre 15 minutes prior to scheduled appointment.',
      'Strict 6 hours fasting required before 18FDG PET-CT (Plain water is allowed).',
      'Blood Sugar level must be below 180 mg/dL & latest Serum Creatinine report is mandatory.',
      '₹2,000 advance slot confirmation secures custom nuclear medicine isotope ordering.',
      'Remove all metallic items, jewellery, watches, belts & glass bangles prior to scan.',
      'Carry all previous medical records, biopsy notes, CDs, films & Patient Aadhaar Card.',
      'Only 1 adult attendant permitted (Pregnant women & children strictly not allowed).',
    ],
  },
  mri_ct: {
    title: '3 Tesla MRI & Multi-Slice CT Scan Checklist',
    items: [
      'Do NOT wear or carry any metallic objects (jewellery, watches, belts, coins, hairpins).',
      'For Contrast MRI / CT / Coronary Angiography: 4–6 hours fasting & latest Serum Creatinine report mandatory.',
      'Bring all old medical reports (USG, X-Ray, CT, MRI films & discharge summaries).',
      '1 accompanying adult person & Patient Aadhaar Card mandatory at reception.',
      'Free Uber pickup available at Panvel & Roadpali 3T MRI hubs for senior citizens & mobility cases.',
    ],
  },
  cardiac: {
    title: 'ECG, 2D Echo & TMT (Stress Test) Instructions',
    items: [
      'No fasting needed — light meal before the appointment is completely fine.',
      'Continue regular prescribed medicines unless advised otherwise by your cardiologist.',
      'Wear comfortable two-piece clothing & walking/running footwear (essential for TMT/Echo).',
      'Avoid heavy exercise immediately prior to test & bring previous ECG/Echo records.',
    ],
  },
  neuro: {
    title: 'EEG / EMG / NCV / NCS / BERA / VEMP Instructions',
    items: [
      'For EEG & BERA: Wash hair with shampoo the night before; do NOT apply hair oil, gel, spray, or conditioner.',
      'For EMG / NCV / NCS: Keep skin clean and free from body lotions, creams, or oils on arms and legs.',
      'Continue regular anti-epileptic or neurological medications unless instructed otherwise.',
      'Bring neurologist prescription and prior MRI Brain/Spine or blood reports.',
    ],
  },
  specialist: {
    title: 'Specialist Consultations, DEXA, Mammography & Hospital Care',
    items: [
      'Carry all relevant clinical summaries, prior lab/imaging reports, and current prescription list.',
      'For DEXA Bone Densitometry: Avoid calcium supplements for 24 hours prior to scan and wear metal-free clothing.',
      'For Mammography: Do not apply deodorant, talcum powder, or body lotion on the underarms or chest before the scan.',
      'For Uroflowmetry / Urodynamic Study: Arrive with a comfortably full bladder as instructed by the booking desk.',
    ],
  },
};

export interface DivisionMetaItem {
  id: CertifiedDivisionId;
  shortLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  prepKey: PrepKey;
  slugs: string[];
}

export const DIVISION_META: DivisionMetaItem[] = [
  {
    id: 'blood-testing',
    shortLabel: 'Blood Testing',
    badge: 'DIVISION 01 · NABL & CAP PATHOLOGY',
    title: 'BLOOD TESTING & PATHOLOGY PARTNERS',
    subtitle: '24×7 Corporate Booking, NIPT, Genomics, Routine Biochemistry & Express Stat Lab Network',
    prepKey: 'blood',
    slugs: ['blood-testing', 'nipt-test', 'full-body-checkup', 'serum-creatinine', 'pathology-lab'],
  },
  {
    id: 'sonography-services',
    shortLabel: 'Sonography',
    badge: 'DIVISION 02 · ULTRASOUND, DOPPLER & FETAL MEDICINE',
    title: 'SONOGRAPHY, FETAL MEDICINE & FIBROSCAN PARTNERS',
    subtitle: '3D/4D Pregnancy Scans, Anomaly, NT-NB, Color Doppler, Liver FibroScan & Routine USG',
    prepKey: 'sonography',
    slugs: ['sonography', 'ultrasound-abdomen', 'anomaly-scan', 'fetal-medicine', 'fibroscan'],
  },
  {
    id: 'pet-nuclear-medicine',
    shortLabel: 'PET-CT / Nuclear',
    badge: 'DIVISION 03 · AERB NUCLEAR MEDICINE & ONCOLOGY',
    title: 'PET-CT / PSMA / DOPA / DTPA / DMSA NUCLEAR PARTNERS',
    subtitle: 'Services-Certified Nuclear Medicine & Molecular Oncology Imaging Partners',
    prepKey: 'pet_ct',
    slugs: ['pet-ct-scan', 'psma-pet-scan', 'dopa-pet-scan', 'dtpa-renal-scan', 'dmsa-scan'],
  },
  {
    id: 'mri-ct-services',
    shortLabel: '3T MRI & CT',
    badge: 'DIVISION 04 · 3 TESLA MRI & MULTI-SLICE CT',
    title: 'MRI SCAN & MULTI-SLICE CT SCAN PARTNERS',
    subtitle: 'High-Definition 3T MRI, Express Reporting, CT Coronary Angiography & 24×7 Hospital Suites',
    prepKey: 'mri_ct',
    slugs: ['3-tesla-mri', 'ct-scan', 'ct-coronary-angiography', 'mri-spine', 'mri-defecography'],
  },
  {
    id: 'cardiology-services',
    shortLabel: 'Cardiology',
    badge: 'DIVISION 05 · NON-INVASIVE CARDIAC WELLNESS',
    title: 'ECG / 2D ECHO / TMT (STRESS TEST) — CARDIOLOGY PARTNERS',
    subtitle: 'Cardiologist Supervised 2D Echo, Color Doppler, TMT & Digital 12-Lead ECG',
    prepKey: 'cardiac',
    slugs: ['2d-echo', 'ecg-test', 'tmt-stress-test', 'cardiac-wellness', 'cardiologist-consult'],
  },
  {
    id: 'neuro-investigations',
    shortLabel: 'Neuro Labs',
    badge: 'DIVISION 06 · NEURO ELECTROPHYSIOLOGY NETWORK',
    title: 'EEG / EMG / NCV / NCS / BERA / VEMP — NEURO PARTNERS',
    subtitle: 'Paediatric & Adult Electroencephalogram, Nerve Conduction, Electromyography & Evoked Potentials',
    prepKey: 'neuro',
    slugs: ['eeg-test', 'emg-test', 'ncv-test', 'nerve-conduction-study', 'bera-test', 'vemp-test'],
  },
  {
    id: 'specialist-hospital',
    shortLabel: 'Specialist & DEXA',
    badge: 'DIVISION 07 · SPECIALIST CLINICS, DEXA & HOSPITALS',
    title: 'SPECIALIST CLINICS, DEXA, MAMMOGRAPHY & HOSPITAL PARTNERS',
    subtitle: 'Oncology, Urology, Pulmonology, Gastroenterology, DEXA Bone Scan, Mammography & Multispeciality Care',
    prepKey: 'specialist',
    slugs: ['dexa-scan', 'mammography', 'urodynamic-study', 'oncology-consult', 'multispeciality-hospital'],
  },
];

const DIVISION_MAP = Object.fromEntries(DIVISION_META.map((d) => [d.id, d])) as Record<
  CertifiedDivisionId,
  DivisionMetaItem
>;

function inferDivisions(modalitiesText: string, partnerTier: string): CertifiedDivisionId[] {
  const divisions: CertifiedDivisionId[] = [];
  if (
    /pathology|blood test|path lab|nipt|full body checkup|preventive health|health checkup/i.test(
      modalitiesText
    )
  ) {
    divisions.push('blood-testing');
  }
  if (/sonography|ultrasound|fetal medicine|fibroscan|anomaly|nt-nb|3d\/4d|\busg\b/i.test(modalitiesText)) {
    divisions.push('sonography-services');
  }
  if (/pet-ct|pet ct|pet scan|nuclear medicine|psma|dopa|dtpa|dmsa/i.test(modalitiesText)) {
    divisions.push('pet-nuclear-medicine');
  }
  const withoutPetCt = modalitiesText.replace(/\bpet[\s-]*ct\b/gi, '');
  if (/\bmri\b|(?:^|[^a-z])ct(?:$|[^a-z])|ct scan|ct coronary/i.test(withoutPetCt)) {
    divisions.push('mri-ct-services');
  }
  if (/cardiology|\becg\b|2d echo|\btmt\b|stress test|stress diagnostics|cardiac/i.test(modalitiesText)) {
    divisions.push('cardiology-services');
  }
  if (/neuro investigation|\beeg\b|\bemg\b|\bncv\b|\bncs\b|\bbera\b|\bvemp\b/i.test(modalitiesText)) {
    divisions.push('neuro-investigations');
  }
  if (
    partnerTier === 'Specialist Partner' ||
    partnerTier === 'Partner Hospital' ||
    /oncology|urology|urodynamic|uroflowmetry|pulmonology|chest|gastro|endoscopy|neurosurgery|orthopedics|pain management|multispeciality|dialysis|icu|dexa|mammography|hsg|opg|radiology/i.test(
      modalitiesText
    ) ||
    divisions.length === 0
  ) {
    divisions.push('specialist-hospital');
  }
  return divisions;
}

type RawMasterRow = [
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];

// ============================================================================
// ALL 136 MASTER PARTNER CENTERS (NAVI MUMBAI, MUMBAI, THANE, RAIGAD, PUNE, MAHARASHTRA)
// ============================================================================
const RAW_MASTER_ROWS: RawMasterRow[] = [
  // --- NAVI MUMBAI & PANVEL (27) ---
  [1, 'Navi Mumbai & Panvel', 'Kharghar', 'Henotic Diagnostics – Kharghar (Main Center)', 'Flagship Main Center', 'Pathology / Blood Testing, Sonography, PET-CT / Nuclear Medicine, MRI / CT Scan, Cardiology (ECG, 2D Echo, TMT), DEXA, NIPT', '2nd Floor, 213, Millennium Empire Business Park, Plot No. 47, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Open 24 Hours', 'https://maps.google.com/?cid=11779150789147957572', 'https://share.google/cfhShzzofe7LmgiPN'],
  [2, 'Navi Mumbai & Panvel', 'Kharghar', 'TruDiagno Pathology Lab – Kharghar', 'B2B Certified Franchise', 'Pathology / Blood Testing', 'Office No. 1 & 2, 1st Floor, Giriraj Icon, Sector 18 Rd, near Sanjivani International School, Sector 18, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Open 24 Hours', 'https://maps.app.goo.gl/nAE8YksYLpafq6cZ7', 'https://share.google/WFmPvAC1Lb53vwwni'],
  [3, 'Navi Mumbai & Panvel', 'Turbhe', 'General Diagnostics International Pvt. Ltd. – Turbhe', 'B2B Certified Franchise', 'Pathology / Blood Testing', 'RPT House, Turbhe Village Rd, Sector 24, Turbhe, Navi Mumbai, Maharashtra 400703', '400703', 'Open 24 Hours', 'https://maps.app.goo.gl/sEtxnwGHVtFuojEz5', 'https://share.google/sDKfcWxJSfRRL30Tw'],
  [4, 'Navi Mumbai & Panvel', 'Kharghar', 'We Care Diagnostics', 'B2B Certified Partner', 'Sonography / Ultrasound, Fetal Medicine, Liver FibroScan', '1st Floor (108/109), Millennium Empire, Plot No. 47, near D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Open 24 Hours', 'https://maps.app.goo.gl/qtxciKDUpHkxRH6h8', 'https://share.google/oQB9Kyll6JxblLOlT'],
  [5, 'Navi Mumbai & Panvel', 'Kharghar', 'Dr. Siddharth Turkar Clinic', 'Specialist Partner', 'Medical Oncology (Solid Tumors & Hematology)', 'Shop No. 5, Millennium Empire, Plot No. 47, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'By Appointment', 'https://share.google/BJaEHdQCFpPPnUTXK', ''],
  [6, 'Navi Mumbai & Panvel', 'Kharghar', 'NDC Diagnostic Centre – Kharghar (Sector 15)', 'B2B Certified Partner', 'Sonography / Ultrasound, Cardiology (ECG, 2D Echo, TMT), Digital X-Ray', 'Shop No. 1 & 2, Keystone Elita, Plot No. 49, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Open 24 Hours', 'https://maps.app.goo.gl/z3wFKLqF1pw4Hc3q9', 'https://share.google/t6eK5i6AOgSndAN8c'],
  [7, 'Navi Mumbai & Panvel', 'Kharghar', 'Polaris Multispeciality Hospital / NDC Diagnostics (Sector 20)', 'Partner Hospital', '2D Echo, TMT, Dialysis, ICU, Multispeciality Care', 'Plot-19/C, Sector 20, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Open 24 Hours', 'https://g.co/kgs/txQLftF', 'https://g.co/kgs/CwqegZK'],
  [8, 'Navi Mumbai & Panvel', 'Kharghar', 'Radpath Diagnostics & CT Scan Centre', 'Partner Center', 'CT Scan, Radiology & Pathology', 'Shop No. 107, 1st Floor Parking, Kamdhenu Commerz (Commercial Complex), Sector 14, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'By Appointment', 'https://g.co/kgs/rW6zasG', 'https://g.co/kgs/yTs6kSX'],
  [9, 'Navi Mumbai & Panvel', 'Kharghar', 'Medicover Hospitals – Kharghar', 'B2B Certified Partner', 'MRI Scan, CT Scan, 2D Echo, Neurosurgery', 'Plot No. 1 (23PG+MH2), Sector 10, Kharghar, Navi Mumbai, Maharashtra 410210 (Opp. Elite Enclave CHS, Near Bank of India)', '410210', 'Open 24 Hours', 'https://maps.app.goo.gl/5Dom4kKA2M52gnXB6', 'https://share.google/Dy4xSDRv1k71asmhN'],
  [10, 'Navi Mumbai & Panvel', 'Kharghar', 'Aarogyam Comprehensive Neuro Care Centre', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', '3rd Floor, 316–317, The Pacific, Block G, Shilp Chowk, Sector 13, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'By Appointment', 'https://maps.app.goo.gl/afb9HJjuVkq2SHMY8', ''],
  [11, 'Navi Mumbai & Panvel', 'Kharghar', 'Rhea Speciality Clinic & Urodynamic Centre', 'Specialist Partner', 'Urology, Urodynamic Study', '3rd Floor, 307, The Pacific, Shilp Chowk, Sector 13, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'By Appointment', 'https://maps.app.goo.gl/cLDp423EaRCt9K2LA', ''],
  [12, 'Navi Mumbai & Panvel', 'Kharghar', 'Welcare Chest Clinic', 'Specialist Partner', 'Pulmonology / Chest Physician', '312–313, The Pacific Building, Block G, Shilp Chowk, Sector 13, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Mon–Sat: 7:00 PM – 9:30 PM', 'https://share.google/Z79JcV7QvGjl4oHQe', 'https://share.google/Z79JcV7QvGjl4oHQe'],
  [13, 'Navi Mumbai & Panvel', 'Kharghar', 'Lifeline Clinic', 'Specialist Partner', 'Paediatric & Adult EEG, NCV, Paediatric Neurology', '3rd Floor, The Pacific Building, Shilp Chowk, Sector 13, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'By Appointment', '', ''],
  [14, 'Navi Mumbai & Panvel', 'Kharghar', 'Heart Mate – Advanced Cardiac Clinic', 'B2B Certified Partner', 'Cardiology (ECG, 2D Echo, TMT / Stress Test)', 'Shop No. 13, Tharwani Heritage (next to Kharghar Police Station) / Shop No. 8, Ravechi Heights, Sector 7, Kharghar, Navi Mumbai, Maharashtra 410210', '410210', 'Everyday: 11:00 AM – 9:00 PM', 'https://maps.app.goo.gl/68LDEfwTfdTAi1X9A', 'https://share.google/aLr92KgFMB3c0djak'],
  [15, 'Navi Mumbai & Panvel', 'Old Panvel', 'Lotus MRI & CT Scan – Old Panvel', 'B2B Certified Partner', '3 Tesla MRI Scan, CT Scan', 'Shop No. 1 & 2, Plot No. 36, Kanak Samruddhi, near Gandhi/Purohit Hospital, MCCH Society, Panvel, Navi Mumbai, Maharashtra 410206', '410206', 'Open 24 Hours', 'https://maps.app.goo.gl/z1X4RYyT4jbpim3UA', 'https://share.google/Nneg82aYPtt1zECiS'],
  [16, 'Navi Mumbai & Panvel', 'New Panvel', 'Indrayani Imaging Centre – New Panvel', 'Partner Center', 'MRI Scan, CT Scan, USG, X-Ray', 'Shop No. 3 & 4, Plot No. 9, Tulsi Prerna CHSL, Sector-1, Khanda Colony, New Panvel, Maharashtra 410206', '410206', 'By Appointment', 'https://maps.app.goo.gl/K5gZqDuer7jhM684A?g_st=ac', ''],
  [17, 'Navi Mumbai & Panvel', 'Kalamboli / Roadpali', 'White Lotus International Hospital & Research Center', 'B2B Certified Partner', '3 Tesla MRI Scan, CT Scan, CT Coronary Angiography', 'Plot No. 1, Roadpali Rd, Opp. Police Headquarters, Sector 20, Kalamboli, Panvel, Navi Mumbai, Maharashtra 410218', '410218', 'Open 24 Hours', 'https://maps.app.goo.gl/VcGQ31k1ZYsvU1AD7', 'https://share.google/ieL48igFRWKzPZrok'],
  [18, 'Navi Mumbai & Panvel', 'CBD Belapur', 'Apollo Hospitals – CBD Belapur', 'Partner Hospital', 'Pain Management, Orthopedics, Cardiology, Neurosurgery, Multispeciality', 'Plot No. 13, Parsik Hill Rd, Off Uran Rd, Sector 23, CBD Belapur, Navi Mumbai, Maharashtra 400614', '400614', 'Mon–Sun: 10:00 AM – 4:00 PM (OPD)', 'https://maps.app.goo.gl/u9Ruy4Tv7P7PQZq98', ''],
  [19, 'Navi Mumbai & Panvel', 'CBD Belapur', 'Agrawal Diagnostics – CBD Belapur (Hilton Centre)', 'B2B Certified Partner', 'Sonography, PET-CT / Nuclear Medicine (PSMA, DOPA, DTPA, DMSA), MRI / CT Scan', 'Ground Floor, Hilton Centre, Shop No. 13 & 7, Plot No. 66, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra 400614', '400614', 'Open 24 Hours', 'https://maps.app.goo.gl/NWs87cJjGrnYbTXe7', 'https://share.google/t8ZAPGem2llVUk8Lh'],
  [20, 'Navi Mumbai & Panvel', 'CBD Belapur', 'Heart Fitt Cardiac Wellness Clinic', 'B2B Certified Partner', 'Cardiology (ECG, 2D Echo, TMT / Stress Test)', 'Shop No. 22, Balaji Bhavan, Plot No. 42A, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra 400614', '400614', 'By Appointment', 'https://maps.app.goo.gl/PU3Dtt8yfriLMYTe8', 'https://share.google/SSLQBfe1WA6odExuJ'],
  [21, 'Navi Mumbai & Panvel', 'Seawoods', 'NDC Diagnostic Centre – Seawoods', 'B2B Certified Franchise', 'Sonography / Ultrasound, Diagnostics', '2nd Floor, Plot No. 19, NeuroGen Brain & Spine Institute, Seawoods West, Sector 40, Seawoods, Navi Mumbai, Maharashtra 400706', '400706', 'Everyday: 8:00 AM – 9:00 PM', 'https://maps.app.goo.gl/7UZyaWvgawsPJdGM6', 'https://share.google/9CeZoAywTNqpwm1wC'],
  [22, 'Navi Mumbai & Panvel', 'Nerul East', 'Cranium Neurocare Clinic – Nerul East', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', 'Shop No. 2, Moreshwar Plaza / Society, next to Indian Bank, Sector 29, Nerul East, Navi Mumbai, Maharashtra 400706', '400706', 'By Appointment', 'https://maps.app.goo.gl/g9ZZrZZaCTeeTXE86', 'https://share.google/dCN47OaMWXuXKefyN'],
  [23, 'Navi Mumbai & Panvel', 'Sanpada', 'Medcare Institute of Diagnostics – Sanpada', 'B2B Certified Partner', 'MRI Scan (incl. Defecography), CT Scan, Neuro Investigations (EEG/EMG/NCV)', 'Ground Floor, Shop No. B-4, Moraj Palm Paradise, Plot No. 8 & 8A, Sector 18, Palm Beach Service Rd, Sanpada, Navi Mumbai, Maharashtra 400705', '400705', '7:00 AM – 7:00 PM', 'https://maps.app.goo.gl/F59ofYrHaDqKKrjK9', 'https://share.google/nO928czqAXr9OwyqX'],
  [24, 'Navi Mumbai & Panvel', 'Vashi', 'NewEra Hospitals – Vashi', 'B2B Certified Partner', 'MRI Scan, CT Scan, Hospital Diagnostics', 'Sion-Panvel Hwy, Sector 7, Vashi, Navi Mumbai, Maharashtra 400703', '400703', 'Open 24 Hours', 'https://maps.app.goo.gl/hEmicEUyaqT1mvrJ6', 'https://share.google/ovQ7I8x2Bp63yJzyq'],
  [25, 'Navi Mumbai & Panvel', 'Vashi', 'Vishwalata NeuroConnect – Vashi', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', '3rd Floor, A-305, Raikar Bhavan, near Navaratna Hotel, Sector 17, Vashi, Navi Mumbai, Maharashtra 400703', '400703', 'By Appointment', 'https://maps.app.goo.gl/ZyFv6E7FGtRkMonN6', ''],
  [26, 'Navi Mumbai & Panvel', 'Kopar Khairane', 'Echelon Hospital – Kopar Khairane', 'Partner Hospital', 'Hospital Diagnostics & Multispeciality', 'Plot No. 12/13, Near Indian Oil Petrol Pump, Sector 20, Kopar Khairane, Navi Mumbai, Maharashtra 400709', '400709', 'Open 24 Hours', 'https://share.google/PWbHPAnh5jvnnMhwP', ''],
  [27, 'Navi Mumbai & Panvel', 'Kopar Khairane', 'Vishwalata NeuroConnect – Kopar Khairane', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', 'Shop No. 16, Ground Floor, Shree Ravechi Apartments, Sector 20, Kopar Khairane, Navi Mumbai, Maharashtra 400709', '400709', 'By Appointment', 'https://maps.app.goo.gl/CtEiFo8neqA5BD3f8', ''],

  // --- MUMBAI (35) ---
  [28, 'Mumbai', 'Vidyavihar West', 'Neuberg Diagnostics – Vidyavihar', 'B2B Certified Franchise', 'Pathology / Blood Testing', 'Unit No. 8, 1st Floor, Neelkanth Corporate Park, Ramdev Pir Rd, Neelkanth Kingdom, Vidyavihar West, Mumbai, Maharashtra 400086', '400086', 'By Appointment', 'https://maps.app.goo.gl/BAn3tehizSieTbHE6', 'https://share.google/qLWY5FaZvsE6IJbF7'],
  [29, 'Mumbai', 'Ghatkopar West', 'JEEYO PET CT & Nuclear Imaging Centre', 'B2B Certified Partner', 'PET-CT Scan, PSMA, DOPA, DTPA, DMSA, Nuclear Medicine', 'Sarvodaya Hospital Premises, LBS Marg, Gandhi Nagar, Kirti Vihar, Ghatkopar West, Mumbai, Maharashtra 400086', '400086', 'Everyday: 6:30 AM – 6:30 PM', 'https://maps.app.goo.gl/e7wLNkWGsPiqUzaT7', 'https://share.google/XYjWwS8OY8SRIFmzA'],
  [30, 'Mumbai', 'Ghatkopar West', 'RADICARE Imaging & Diagnostic Centre', 'Partner Center', '2D Echo, Sonography, Diagnostic Imaging', 'Shop No. 2, Padmanabh Darshan, LBS Marg, Opp. Titan Showroom, Ghatkopar West, Mumbai, Maharashtra 400086', '400086', 'By Appointment', 'https://maps.app.goo.gl/Bafu3Ytu7Kc2rPa3A', ''],
  [31, 'Mumbai', 'Ghatkopar East', 'Neptune Diagnostics & Fetal Medicine Center', 'Partner Center', 'Fetal Medicine, Sonography, Diagnostics', '1st Floor, 102, Sapphire Business Annexe, MG Rd, Near Rajawadi Signal, Behind Sejal Jewellers, Ghatkopar East, Mumbai, Maharashtra 400077', '400077', 'By Appointment', 'https://share.google/GK84IbcMKZZPaTN6Q', ''],
  [32, 'Mumbai', 'Kurla', 'NDC Diagnostic Centre – Kurla (Criticare Asia Hospital)', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', 'C/o Criticare Asia Multispeciality Hospital & Research Centre, B-1, Kohinoor City, Kirol Rd, Opp. LBS Marg, Kurla, Mumbai, Maharashtra 400070', '400070', 'By Appointment', 'https://maps.app.goo.gl/coiSWxPvGgwxTRTq7', ''],
  [33, 'Mumbai', 'Chembur', 'Medcare Institute of Diagnostics – Chembur', 'B2B Certified Partner', 'PET-CT / Nuclear Medicine, CT Scan, MRI Scan, X-Ray, Sonography, Pathology', 'Ground Floor, Sushrut Hospital & Research Centre, 365, Sant Vershaw Kakkaya Marg, Swastik Park, Chembur, Mumbai, Maharashtra 400071', '400071', 'Open 24 Hours', 'https://maps.app.goo.gl/kmWCDDfPv247Nbb5A', 'https://share.google/RjuPj9NdR0V0H6I8Y'],
  [34, 'Mumbai', 'Chembur', 'Sushrut Hospital – Chembur', 'Specialist Partner', 'Spine & Neurosurgery, Brain Tumor & Hemorrhage Care', '365, Sant Vershaw Kakkaya Marg, Swastik Park, Chembur, Mumbai, Maharashtra 400071', '400071', 'By Prior Appointment', 'https://share.google/iU8EocfSRg8Ktjh01', ''],
  [35, 'Mumbai', 'Chembur', 'Ace Imaging CT, MRI & PET CT Center', 'Partner Center', 'Whole Body 18FDG PET-CT, MRI Scan, CT Scan', '102, Bezzola Complex, V.N. Purav Marg, Swastik Park, Chembur, Mumbai, Maharashtra 400071', '400071', 'By Appointment', 'https://share.google/wbHpOG4DLsURZVsfk', 'https://share.google/WSnRJHqCUaZ1vW8W4'],
  [36, 'Mumbai', 'Chembur', 'Delta Imaging – Chembur', 'Partner Center', 'Diagnostic Imaging & Radiology', '425, 10th Rd, Jai Ambe Nagar, Chembur Gaothan, Chembur, Mumbai, Maharashtra 400071', '400071', 'By Appointment', 'https://share.google/4GfJAONxt2vStvm5C', ''],
  [37, 'Mumbai', 'Chembur', 'Dr. Meghraj Ingle Clinic', 'Specialist Partner', 'Gastroenterology, Endoscopy, Pancreatic Care', 'Plot No. 425, 10th Rd, Near Sandu Garden, Jai Ambe Nagar, Chembur Gaothan, Chembur, Mumbai, Maharashtra 400071', '400071', 'By Appointment', 'https://share.google/2UH6lMOLpXw8dqQHF', ''],
  [38, 'Mumbai', 'Vikhroli East', 'Nebula Diagnostics', 'Partner Center', 'Musculoskeletal Ultrasound, Sonography', 'Ground Floor, Shop No. 2, 282/3632, Next to Ruby Hospital, Tagore Nagar, Vikhroli East, Mumbai, Maharashtra 400083', '400083', '7:00 PM – 9:00 PM', 'https://share.google/y7RccBhMxAMBCwK7o', ''],
  [39, 'Mumbai', 'Bhandup West', 'Clinico Diagnostic Centre – Bhandup West', 'Partner Center', 'MRI, CT, 2D Echo, TMT, ECG, Sonography, Pathology (24x7)', 'Shop No. 1, Neha Annexe Hsg. Soc., S. Pratap Singh Rd, Behind Bhandup Police Station, Bhandup West, Mumbai, Maharashtra 400078', '400078', 'Open 24 Hours', 'https://maps.app.goo.gl/HN3Xa7otWJgzc4tJ7', ''],
  [40, 'Mumbai', 'Mulund West', 'Clinico Diagnostic Centre – Mulund West', 'Partner Center', 'Blood Tests, Sonography, 2D Echo, TMT, Mammography, OPG', 'Ground Floor, Manisha Elite, Purushottam Kheraj Rd, Keshav Pada, Mulund West, Mumbai, Maharashtra 400080', '400080', 'By Appointment', 'https://maps.app.goo.gl/ro2yviqTw92pUiy86', ''],
  [41, 'Mumbai', 'Mulund West', 'NM Medical – Mulund West', 'Partner Center', 'DEXA Scan (Whole Body & Spine/Hip), Pathology, Radiology', 'No. 820, 8th Floor, Corporate Centre, Nirmal Lifestyles Mall, LBS Marg, Mulund West, Mumbai, Maharashtra 400080', '400080', 'After 9:30 AM', 'https://share.google/7BZIK2KDfccV4ByTJ', ''],
  [42, 'Mumbai', 'Mulund West', 'Dr. C. Vasudev Clinic – Mulund West', 'Specialist Partner', 'Liver FibroScan, Gastroenterology', '2nd Floor, 213, The Gateway by Wadhwa (Atmosphere O2), Mulund-Goregaon Link Rd, Near Fortis Hospital, Nahur West, Mulund West, Mumbai, Maharashtra 400080', '400080', 'By Appointment', 'https://share.google/q43YNoNylotsz8sw5', ''],
  [43, 'Mumbai', 'Matunga East', 'Clinico Diagnostic Centre – Matunga East', 'Partner Center', 'Sonography, 2D Echo, TMT, ECG', "Ground Floor, Shop No. 8 & 9, Shanti Heights, Bhaudaji Rd, King's Circle Flyover, Next to Hotel Radha Krishna, Matunga East, Mumbai, Maharashtra 400019", '400019', 'By Appointment', 'https://maps.app.goo.gl/HHoqyDWogrRqMrmh9', ''],
  [44, 'Mumbai', 'Dadar East', 'Sujyot Heart Clinic – Dadar', 'Specialist Partner', 'Cardiology, Cardiac Diagnostics', 'E-203, 2nd Floor, 71 Raintree, 2nd Lane, Lakhamsi Napoo Rd, Near Swaminarayan Temple, Hindu Colony, Dadar, Mumbai, Maharashtra 400014', '400014', 'By Appointment', 'https://share.google/v8w3TDoMDaiBPOU1R', ''],
  [45, 'Mumbai', 'Dadar West', 'Imaginx Diagnostics – Dadar', 'Partner Center', 'MRI, CT Scan, Mammography, Sonography, DEXA, 2D Echo, Blood Test, X-Ray', 'Ground Floor, Unit 4, Shivaji Park Enclave, N.C. Kelkar Road, Near Dadar West Station, Dadar West, Mumbai, Maharashtra 400028', '400028', 'By Appointment', 'https://maps.google.com/?cid=11779150789147957572', ''],
  [46, 'Mumbai', 'Parel West', 'NM Medical – Parel', 'Partner Center', 'Pathology & Radiology Lab', 'Gokhale Rd South, Opp. Motilal Oswal Tower, Next to ST Bus Depot, Dighe Nagar, Parel West, Mumbai, Maharashtra 400025', '400025', 'By Appointment', 'https://maps.app.goo.gl/8wTqngYrQikbth6q6', ''],
  [47, 'Mumbai', 'Mazgaon', 'Phoenix Healthcare & Diagnostics', 'Partner Center', 'Diagnostic Imaging & Pathology', 'Atiq Manzil, 62/64, Shivdas Champsi Rd, Tadwadi, Mazgaon, Mumbai, Maharashtra 400010', '400010', 'By Appointment', 'https://share.google/uGrFVNl9jn2yUtnhq', ''],
  [48, 'Mumbai', 'Nagpada / Byculla', 'Paradise Imaging – Nagpada (Byculla)', 'Partner Center', 'CT Scan, Sonography, Radiology', 'Ali Raza Castle, 488, Sir Jamshedji Jeejeebhoy Rd, Nagpada, Mumbai, Maharashtra 400008', '400008', 'By Appointment', 'https://goo.gl/maps/1imAo61qfUn', ''],
  [49, 'Mumbai', 'Chowpatty / Gamdevi', 'NM Medical – Chowpatty', 'Partner Center', 'Pathology & Radiology Lab', 'Mehta House, 36, Pandita Ramabai Marg, Chowpatty, Gamdevi, Mumbai, Maharashtra 400007', '400007', 'By Appointment', 'https://maps.app.goo.gl/33EH7uCRFqo9QqtbA', ''],
  [50, 'Mumbai', 'Marine Lines', 'Health 360 NM – Marine Lines', 'Partner Center', 'Preventive Health Checkups, Diagnostics', '55, Maharshi Karve Rd, Dhus Wadi, Sonapur, Marine Lines, Mumbai, Maharashtra 400002', '400002', 'By Appointment', 'https://maps.app.goo.gl/Rmo9dNR4P995mfBw8', ''],
  [51, 'Mumbai', 'Marine Lines', 'NM Medical – Marine Lines', 'Partner Center', 'Pathology & Radiology Lab', 'Ground Floor, Daryanagar House, Next to ICICI Bank, Maharshi Karve Rd, Marine Lines East, Mumbai, Maharashtra 400002', '400002', 'By Appointment', 'https://maps.app.goo.gl/EVgjnihyiGiUVz259', ''],
  [52, 'Mumbai', 'Bandra / Khar West', 'NM Medical – Khar / Bandra West', 'Partner Center', 'Pathology & Radiology Lab', 'Junction of 14th & 33rd Rd, Off Linking Rd, Above Bombay Blue Restaurant, Bandra West, Mumbai, Maharashtra 400052', '400052', 'By Appointment', 'https://share.google/stfUo1qGh9vY1Is9E', ''],
  [53, 'Mumbai', 'Andheri East (Marol)', 'PC Diagnostics – Marol, Andheri East', 'B2B Certified Partner', 'MRI Scan, CT Scan, Sonography, 2D Echo, ECG, Digital X-Ray, Neuro Investigations (EEG, EMG, NCV), Pathology', 'PCD Diagnostic LLP, Unit 10, Ground Floor, Mittal Industrial Premises, Andheri–Kurla Road, Mittal Industrial Estate, Marol, Andheri East, Mumbai, Maharashtra 400059', '400059', 'By Appointment', 'https://share.google/i6wVCEVKjGgusB63J', ''],
  [54, 'Mumbai', 'Andheri West', 'Medcare Institute of Diagnostics – Andheri West', 'B2B Certified Partner', 'PET Scan, CT Scan, MRI Scan, X-Ray, Sonography, 2D Echo, Neuro (EEG/EMG/NCV)', 'Ground Floor, Janki Centre, 15–18, Veera Desai Rd, Andheri Industrial Area, Andheri West, Mumbai, Maharashtra 400053', '400053', 'By Appointment', 'https://maps.app.goo.gl/47ghyVBBzVeXnXX27', 'https://share.google/mxdezAik45RavC18w'],
  [55, 'Mumbai', 'Andheri West', 'Gastrohub – D.N. Nagar, Andheri West', 'Specialist Partner', 'Liver FibroScan, Gastroenterology', '1st Floor, No. 4, Platinum Tower CHSL, Nakshatra Hospital, Ganesh Chowk, Shanti Nagar, D.N. Nagar, Andheri West, Mumbai, Maharashtra 400053', '400053', 'Fridays Only (Andheri)', 'https://share.google/ZbaAXAR6Er4A9Q34a', ''],
  [56, 'Mumbai', 'Goregaon West', "Dr. Arvind Malik's Cardiac Centre", 'Specialist Partner', 'Cardiology, ECG, 2D Echo, TMT', '1st Floor, F-37, Hiren Shopping Centre, MG Rd, Opp. Ratna Hotel Junction, Goregaon West, Mumbai, Maharashtra 400104', '400104', 'By Appointment', 'https://share.google/Bx7LmptV4rX6X15OJ', ''],
  [57, 'Mumbai', 'Malad West', 'Medcare Institute of Diagnostics – Malad West', 'B2B Certified Partner', 'Neuro Investigations (EEG/EMG/NCV), MRI, CT, Diagnostics', '1, DLH Park, Swami Vivekanand Rd, Sunder Nagar, Malad West, Mumbai, Maharashtra 400104', '400104', 'By Appointment', 'https://maps.app.goo.gl/7tHZGU3vLnAxUaht5', 'https://share.google/8EFKiob0Az1FC863n'],
  [58, 'Mumbai', 'Malad West', 'NM Medical Center – Malad West', 'Partner Center', 'DEXA Scan (Whole Body & Hip/Spine), Pathology, Radiology', 'Ground Floor, Sej Plaza, Marve Rd, Next to Nutan High School, Malad West, Mumbai, Maharashtra 400064', '400064', 'Mon–Fri: 10:00 AM – 4:00 PM', 'https://share.google/IoqyI3m13cRNHotBk', ''],
  [59, 'Mumbai', 'Kandivali East', 'VCare Imaging & Diagnostic Center', 'Partner Center', 'Diagnostic Imaging & Pathology', 'C, Crystal Lawn Society, M.J. Phule Rd, Nabard Nagar, Thakur Complex, Kandivali East, Mumbai, Maharashtra 400101', '400101', 'By Appointment', 'https://share.google/ipCaQrA7AUMvBaGwX', ''],
  [60, 'Mumbai', 'Borivali West', 'NM Medical – Borivali West', 'Partner Center', 'Pathology & Radiology Lab', '18/6, Swastik Building, R.C. Patel Rd, Chandavarkar Cross Rd No. 2, Next to ICICI Bank, Borivali West, Mumbai, Maharashtra 400092', '400092', 'By Appointment', 'https://share.google/srzy66ffVUg9EAEdT', ''],
  [61, 'Mumbai', 'Borivali West', 'Pulse Hitech Health Services Pvt Ltd', 'Partner Center', 'Diagnostic Imaging & Health Checkups', 'Ground Floor, Shop 1–7, Gokarna CHS, R.M. Bhattad Rd, Opp. Aditya College, TPS III, Haridas Nagar, Borivali West, Mumbai, Maharashtra 400092', '400092', 'By Appointment', 'https://share.google/9pnL8i4xiOjfsGpeB', ''],
  [62, 'Mumbai', 'Dahisar East', 'Sono Hub Imaging Center – Dahisar East', 'Partner Center', 'Sonography, Diagnostic Imaging', 'Shop No. 02, Neptune CHS Ltd, Opp. Manav Kalyan Kendra, S.V. Rd, Dahisar East, Mumbai, Maharashtra 400102', '400102', 'By Appointment', 'https://maps.app.goo.gl/mgRnMyaRNys7vbfo6?g_st=ac', ''],

  // --- THANE, KALYAN & VASAI-VIRAR (21) ---
  [63, 'Thane, Kalyan & Vasai-Virar', 'Khopat, Thane West', 'NDC Diagnostic Centre – Khopat, Thane', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', '104, Beauty Arcade, Kolbad Rd, Opp. Pratap Cinema, Khopat, Thane West, Maharashtra 400601', '400601', 'By Appointment', 'https://maps.app.goo.gl/vJCrCP3tM1yVKGZu6', ''],
  [64, 'Thane, Kalyan & Vasai-Virar', 'Kasarvadavali, Thane West', 'NDC Diagnostic Centre – Kasarvadavali, Thane', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', 'Office No. 05, Puranik Capitol Commercial Premises, Opp. HyperCity Mall, Above SBI Naka, Kasarvadavali, Thane West, Maharashtra 400615', '400615', 'By Appointment', 'https://maps.app.goo.gl/zC4QZStM4JHzpyau9', ''],
  [65, 'Thane, Kalyan & Vasai-Virar', 'Lokmanya Nagar, Thane West', 'NDC Diagnostic Centre – Lokmanya Nagar, Thane', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', 'Shop No. 1, Sai CHS, Bus Stop, near Yashodhan Nagar, Veer Savarkar Nagar, Lokmanya Nagar, Thane West, Maharashtra 400606', '400606', 'By Appointment', 'https://maps.app.goo.gl/SRapMpUrFqT5ELNL7', ''],
  [66, 'Thane, Kalyan & Vasai-Virar', 'Naupada, Thane West', 'Clinico Diagnostic Centre – Naupada, Thane West', 'Partner Center', 'Blood Test, Sonography, 2D Echo, Stress Test, ECG', 'Shop 1 & 2, Siddhant CHS, MG Rd, Neelkanth Vihar, Bhaskar Colony, Naupada, Thane West, Maharashtra 400602', '400602', 'By Appointment', 'https://maps.app.goo.gl/Xc3peCEkVp5ggquC6', ''],
  [67, 'Thane, Kalyan & Vasai-Virar', 'Majiwada, Thane West', 'Core Clinico Imaging – Majiwada, Thane West', 'Partner Center', 'PET Scan, MRI Scan, CT Scan', 'Shop 1, Golden Park S2 Commercial Complex, Hardas Nagar, Majiwada Circle Service Rd, Thane West, Maharashtra 400601', '400601', 'Open 24 Hours', 'https://share.google/l4YsKETuafcMCmuJt', ''],
  [68, 'Thane, Kalyan & Vasai-Virar', 'Naupada, Thane West', 'Medivision Diagnostic Centre – Thane West', 'Partner Center', 'HSG Scan, Pathology Lab, Diagnostics', 'Bldg. No. 3, Inshan Residency, Opp. Hanuman Mandir / Gaodevi Market, Gokhale Rd, Behind Kumar Shirts, Naupada, Thane West, Maharashtra 400602', '400602', 'By Appointment', 'https://maps.app.goo.gl/4NXsW9Jfw6c4ZJRM7', 'https://share.google/1A3X8C5JKXusRABg0'],
  [69, 'Thane, Kalyan & Vasai-Virar', 'Naupada, Thane West', 'Athaayu Uro Care – Teen Hath Naka, Thane', 'Specialist Partner', 'Urology, Uroflowmetry & Uro Care', '1st Floor, Highland Sky Tower, LBS Marg, Damani Estate, Teen Hath Naka, Naupada, Thane, Maharashtra 400602', '400602', 'By Appointment', 'https://share.google/InxqD41uQShm3epWV', ''],
  [70, 'Thane, Kalyan & Vasai-Virar', 'Uthalsar, Thane West', 'Crystal Diagnostic Centre – Thane West', 'Partner Center', 'Diagnostic Imaging & Pathology', '1 & 2, Shrikrishna Bhavan CHS, Opp. Varad Hospital, Uthalsar, Thane West, Maharashtra 400601', '400601', 'By Appointment', 'https://share.google/VEjOHqKaKjsTP751s', ''],
  [71, 'Thane, Kalyan & Vasai-Virar', 'Kolshet, Thane West', 'CerebrumCor Clinic – Heart | Brain | Spine', 'Specialist Partner', 'Cardiology, Neurology & Spine Super Speciality', '621/622, 6th Floor, Lodha Signet A, Kolshet Rd, Near Lodha Amara, Kolshet Industrial Area, Thane West, Maharashtra 400607', '400607', 'By Appointment', 'https://share.google/6Eam1VvBzWhSzdiM3', ''],
  [72, 'Thane, Kalyan & Vasai-Virar', 'Kalyan West', 'NDC Diagnostic Centre – Kalyan West', 'B2B Certified Partner', 'Neuro Investigations (EEG, EMG, NCV, NCS, BERA, VEMP)', '1st Floor, Charms Star Building, Next to Sanai Mangal Marriage Hall, Above HDFC Bank, Kalyan West, Maharashtra 421301', '421301', 'By Appointment', 'https://maps.app.goo.gl/f3t27gWqtUePTLXMA', ''],
  [73, 'Thane, Kalyan & Vasai-Virar', 'Kalyan West', 'STAR PET CT Scan & Cancer Care Services', 'Partner Center', 'PET-CT Scan, Oncology Diagnostics', 'Ground Floor, Shop No. 2, Aricia, Altis Commercial Complex, Fortis Hospital, Kalyan-Shilphata Rd, Below Navrang Banquets, Bail Bazar, Kalyan West, Maharashtra 421301', '421301', 'By Appointment', 'https://share.google/pOga8PlvzL6cTcOaE', ''],
  [74, 'Thane, Kalyan & Vasai-Virar', 'Ambernath East', 'Madhavbaug Clinic – Ambernath East', 'Partner Center', 'Cardiac & Diabetes Care, ECG / Stress Diagnostics', 'Neeraj CHS, Near Datta Mandir, Vadavali, Ambernath East, Maharashtra 421501', '421501', 'By Appointment', 'https://share.google/ImXGQbJsfngIqa0YY', ''],
  [75, 'Thane, Kalyan & Vasai-Virar', 'Badlapur', 'NDC Diagnostic Centre – Badlapur', 'Partner Center', 'Diagnostic Imaging & Pathology', 'Katrap Rd, Opp. Smart Point, Katrap, Badlapur, Maharashtra 421503', '421503', 'By Appointment', 'https://share.google/7NeOFookmrIQAwEjv', ''],
  [76, 'Thane, Kalyan & Vasai-Virar', 'Mira Road East', 'Nidan Excellence Diagnostic Centre (GRP Healthcare)', 'Partner Center', 'Radiology & Pathology Diagnostics', 'Sheetal Palace, Opp. MTNL Rd, Saurabh 1, Mira Road East, Mira-Bhayandar, Maharashtra 401107', '401107', 'By Appointment', 'https://share.google/nSX1NJZEFS1sktUh9', ''],
  [77, 'Thane, Kalyan & Vasai-Virar', 'Mira Road East', 'Garuda Diagnoscan & Healthcare Center', 'Partner Center', 'Radiology, Sonography, Pathology', 'Shop No. 10 & 11, Morning Glory Bldg, Hubtown Gardenia Rd, Near GCC Club Rd, Chandan Shanti, Mira Road East, Maharashtra 401107', '401107', 'By Appointment', 'https://share.google/NUwjhjAZSqqTLRudh', ''],
  [78, 'Thane, Kalyan & Vasai-Virar', 'Vasai West', 'Cardinal Gracias Memorial Hospital', 'Partner Hospital', 'Hospital Radiology & Pathology', 'Bangli Checkpoint, Bassein Rd, Sandor, Mudi, Vasai West, Vasai-Virar, Maharashtra 401207', '401207', 'Open 24 Hours', 'https://maps.app.goo.gl/iPSB3zAt9rqLxsfq5', ''],
  [79, 'Thane, Kalyan & Vasai-Virar', 'Vasai West', 'Bliss Fetal Medicine Centre', 'Specialist Partner', 'Pregnancy Sonography, Anomaly Scan, NT-NB, 3D/4D Scan', '1st Floor, 108–112, Shree Dattatray Shopping Centre, Vasai Station Rd, Opp. Kubera Hotel, Navghar Manikpur, Vasai West, Maharashtra 401202', '401202', 'By Appointment', 'https://maps.app.goo.gl/gGkiYjDw4aNnqRox7', ''],
  [80, 'Thane, Kalyan & Vasai-Virar', 'Vasai West', 'Suyash Diagnostic Centre', 'Partner Center', '3D/4D Scan, Digital X-Ray, Sonography', 'Shop No. 05, Vasant Karishma Ashokvan, 60 Feet Rd, Navghar Manikpur, Sai Nagar, Vasai West, Maharashtra 401202', '401202', 'By Appointment', 'https://share.google/gMdjBSs9fhUWYMqOy', ''],
  [81, 'Thane, Kalyan & Vasai-Virar', 'Vasai West', 'Nidan Diagnostics – Vasai West', 'Partner Center', 'Diagnostic Imaging & Pathology', '1st Floor, Aaradhya Building, Ira Hospital, Bhabola Naka, Near D-Mart, Suyog Nagar, Vasai West, Maharashtra 401207', '401207', 'By Appointment', 'https://share.google/Z5GLhgisSiGvvVUTQ', ''],
  [82, 'Thane, Kalyan & Vasai-Virar', 'Virar West', 'Sanjivani Hospital (Nidan Healthcare) – Virar West', 'Partner Hospital', 'Hospital Diagnostics & Lab Centres', 'Near Dutta Mandir, Vartak Ward, Virar West, Vasai-Virar, Maharashtra 401303', '401303', 'Open 24 Hours', 'http://www.nidanhealthcare.co.in/LabCentres', ''],
  [83, 'Thane, Kalyan & Vasai-Virar', 'Virar West', 'Siddhi Diagnostic & Research Center (SDRC)', 'Partner Center', 'Diagnostic Imaging & Pathology', 'A-Ground Floor, Shree Siddhi Heights, Off Agashi Rd, Near Jakat Naka, Gokul Twp, Virar West, Maharashtra 401303', '401303', 'By Appointment', 'https://maps.app.goo.gl/83a2ib6RXVxUf18y7?g_st=ac', ''],

  // --- RAIGAD (2) ---
  [84, 'Raigad', 'Karjat', 'ImaginX Diagnostics – Karjat', 'Partner Center', 'Sonography, Radiology & Diagnostics', 'Ground Floor, Unit 2, Sahyadri Enclave, Station Road, Near Karjat Railway Junction, Karjat, Maharashtra 410201', '410201', 'By Appointment', 'https://maps.google.com/?cid=11779150789147957572', ''],
  [85, 'Raigad', 'Mangaon', 'Surebiomed – Mangaon', 'Partner Center', 'Pathology & Diagnostic Services', 'Ground Floor, Anoushka Building, Bamnoli Rd, Behind Bus Stand, Near Balaji Mandir, Khandad, Mangaon, Maharashtra 402104', '402104', 'By Appointment', 'https://maps.app.goo.gl/pkJHpTzWX54jX1kk9', ''],

  // --- PUNE & PCMC (41) ---
  [86, 'Pune & PCMC', 'Pimple Saudagar', 'Precision Ultrasound Clinic – Pimple Saudagar', 'Partner Center', 'Sonography / Ultrasound', '1st Floor, Opp. Vijay Sales, Above Just Casuals, Rahatani Rd, Pimple Saudagar, Pune, Maharashtra 411017', '411017', 'By Appointment', 'https://g.co/kgs/hR2pto', ''],
  [87, 'Pune & PCMC', 'Pimple Saudagar', 'Pune Institute of Nephro Urology', 'Specialist Partner', 'Urology, Uroflowmetry, Urodynamic Study', '2nd Floor, Avenue Plaza, Above Reliance Digital, Rahatani Rd, Near Kokane Chowk, Pimple Saudagar, PCMC, Maharashtra 411017', '411017', 'Mon–Sat: 8:00 AM – 5:00 PM', 'https://goo.gl/maps/Gse9LzfJuauK2dqKA', 'https://share.google/dFtqPtD6YNW2pYk4l'],
  [88, 'Pune & PCMC', 'Dange Chowk', 'Dr. Dhake Urology Clinic', 'Specialist Partner', 'Urology, Robotic & Laparoscopic Consultations', '107, Khinvasara Trade Centre, Datta Mandir Rd, Beside CNG Petrol Pump, Near Dange Chowk, Pune, Maharashtra 411033', '411033', 'Mon–Sat', 'https://goo.gl/maps/EGGvpqxHzctNh3ez5', ''],
  [89, 'Pune & PCMC', 'Wakad', 'Dr. Kartik Bhosale’s Cardiology Clinic – Wakad', 'Specialist Partner', 'Cardiology, ECG, 2D Echo', 'Office No. 207, 2nd Floor, Oriana Crest Building, Datta Mandir Rd, Postal Colony, Shankar Kalat Nagar, Wakad, PCMC, Maharashtra 411057', '411057', 'By Appointment', 'https://share.google/nQ5ILs9DQSNcD3jbu', ''],
  [90, 'Pune & PCMC', 'Wakad', 'Meditech Diagnostics & Polyclinic – Wakad', 'Partner Center', 'Blood Test, Path Lab, X-Ray, 2D Echo, Ultrasound / Sonography', 'Survey No. 80, Shop 09 & 10, Building B, Zinnia Elegans, Marunji Rd, Opp. Bafna Jewellers, Wakad, PCMC, Maharashtra 411057', '411057', 'By Appointment', 'https://share.google/n6bgpJdnDIm8L5y1h', ''],
  [91, 'Pune & PCMC', 'Wakad', 'Radiovision Diagnostics – Wakad', 'Partner Center', 'Radiology & Diagnostic Imaging', '105 & 106, The Address Commercia, Near Hinjawadi Flyover, Wakad, Pune, Maharashtra 411057', '411057', 'By Appointment', 'https://share.google/gbwQS1hT94AgzygLv', ''],
  [92, 'Pune & PCMC', 'Pimpri', 'Megavision Diagnostic Centre – Pimpri', 'Partner Center', 'Diagnostic Imaging & Pathology', '1, KBS Rd, MIDC, Pimpri Colony, Pimpri-Chinchwad, Maharashtra 411018', '411018', 'By Appointment', 'https://share.google/gLa5TbeYgWbvYnqz4', ''],
  [93, 'Pune & PCMC', 'Chinchwad', 'Vijaya PH Diagnostic Centre – Chinchwad', 'Partner Center', 'Pathology & Radiology Lab, Full Body Checkup', 'Sai Plaza, Chapekar Chowk Flyover, Next to Chinchwad Police Station, Gandhi Peth, Chinchwad Gaon, PCMC, Maharashtra 411033', '411033', 'By Appointment', 'https://share.google/saa29m0Rsb9azXkoc', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Chinchwad+Pune'],
  [94, 'Pune & PCMC', 'Bhosari', 'Jai Ganesh Diagnostics – Bhosari', 'Partner Center', 'Sonography, Mammography, CT Scan', 'Moshi Rd, Sector No. 3, Bhosari, Pimpri-Chinchwad, Maharashtra 411039', '411039', 'By Appointment', 'https://share.google/qX5zuu2reCUXz0jki', ''],
  [95, 'Pune & PCMC', 'Baner / Pashan', 'Neuberg Star Imaging & Labs – Baner', 'Partner Center', 'Whole Body & 3-Part DEXA Scan, Imaging & Pathology', '1, Deron Heights, Baner Rd, Opp. Hotel Mahabaleshwar, Varsha Park Society, Pashan/Baner, Pune, Maharashtra 411069', '411069', '12:00 PM – 5:00 PM (DEXA)', 'https://maps.app.goo.gl/akRPZ8nx1rMytQsZ8', ''],
  [96, 'Pune & PCMC', 'Baner', "Dr. Tonde's Neuro & Ortho Clinic – Baner", 'Specialist Partner', 'Pelvic Floor EMG, Neuro & Ortho Diagnostics', 'Flat 103, 1st Floor, Shivom Regency, Main Baner Rd, Above Jyoti Gas Appliances, Baner, Pune, Maharashtra 411069', '411069', 'Mon–Sat (Thursday Off)', 'https://share.google/5qJLnGYDQzIhPgy3k', ''],
  [97, 'Pune & PCMC', 'Baner', 'Dr. Ranjeet Patil Cardiology Clinic – Baner', 'Specialist Partner', 'Cardiology, ECG, 2D Echo', 'Office No. 10, 4th Floor, Shrinivas Classic, Baner Rd, Above Union Bank of India, Shambhu Vihar Society, Baner, Pune, Maharashtra 411069', '411069', 'By Appointment', 'https://share.google/e83APWPC9oFX7O1oC', ''],
  [98, 'Pune & PCMC', 'Baner', 'Dr. Kadam Heart Clinic & Diagnostic Centre – Baner', 'Specialist Partner', 'Cardiology & Cardiac Diagnostics', 'Lane 10, Pancard Club Rd, Vasant Vihar, Veerbhadra Nagar, Baner, Pune, Maharashtra 411069', '411069', 'By Appointment', 'https://share.google/jRicBlHhaIvRrUa0W', ''],
  [99, 'Pune & PCMC', 'Shivajinagar', 'NM Medical Health Check (Sancheti Hospital) – Shivajinagar', 'Partner Center', 'Health Checkups, DEXA, Radiology & Pathology', 'Sancheti Hospital, SIOR Building, Thube Park, Shivajinagar, Pune, Maharashtra 411005', '411005', 'By Appointment', 'https://share.google/3hONSG8Wk2g1Fd95T', 'https://share.google/QnrS675p0sY32clrh'],
  [100, 'Pune & PCMC', 'Kalyani Nagar', 'NM Medical – Kalyani Nagar', 'Partner Center', 'DEXA Scan (Whole Body Fat & Hip/Spine/Forearm), Radiology, Pathology', '1st Floor, Fortaleza F Annex, Above Sampath Hotel, Near Metro Station, Prathamesh Society, Kalyani Nagar, Pune, Maharashtra 411006', '411006', 'By Appointment', 'https://maps.app.goo.gl/p7yyMHdaWC5u2hoo7', ''],
  [101, 'Pune & PCMC', 'Kharadi', 'Texas Imaging & Labs – Kharadi', 'Partner Center', 'Diagnostic Imaging & Pathology Lab', 'Lotus Court, Old Mundhwa Rd, Tukaram Nagar, Kharadi, Pune, Maharashtra 411014', '411014', 'By Appointment', 'https://share.google/X05jquy9IUSFy2k9F', ''],
  [102, 'Pune & PCMC', 'Kharadi', 'Sonoclinic Diagnostic Center – Kharadi', 'Partner Center', 'Sonography / Ultrasound & Diagnostics', 'Prospero Building, D.P. Farm, Kharadi Rd, Kharadi, Pune, Maharashtra 411014', '411014', 'By Appointment', 'https://maps.app.goo.gl/Epvanik95qEt4gdU6', ''],
  [103, 'Pune & PCMC', 'Hadapsar', 'Dr. Jagjeet Deshmukh Clinic – Hadapsar', 'Specialist Partner', 'Cardiology, 2D Echo, ECG', '5th Floor, 515, City Centre, Opp. Vaibhav Complex, Laxmi Vihar, Hadapsar, Pune, Maharashtra 411028', '411028', 'By Appointment', 'https://maps.app.goo.gl/jzvibKn6Nj8DsJzL7', ''],
  [104, 'Pune & PCMC', 'Phursungi / Bhekrai Nagar', 'S. S. Diagnostic Centre – Bhekrai Nagar Branch', 'Partner Center', 'Sonography, Digital X-Ray, Pathology', 'Flat No. A102, Trimurti Apartment, Opp. BP Deshmukh Petrol Pump, Phursungi, Bhekrai Nagar, Pune, Maharashtra 412308', '412308', 'By Appointment', 'https://share.google/r1JFE2ziH50se01xa', ''],
  [105, 'Pune & PCMC', 'Hadapsar', 'S. S. Diagnostic Centre – Sayyed Nagar Branch', 'Partner Center', 'Digital X-Ray, Sonography, Pathology', 'Next to National Hospital, Lane 18A, Syed Nagar Rd, Hadapsar, Pune, Maharashtra 411028', '411028', 'By Appointment', 'https://share.google/OZtO6Hktdpgp3AE7C', ''],
  [106, 'Pune & PCMC', 'Hadapsar', 'S. S. Diagnostic Centre – Bhosale Nagar Branch', 'Partner Center', 'Sonography, Digital X-Ray, Pathology', '1st Floor, Flat No. 4, Aru Palace, Malwadi Rd, Near Mahalaxmi Temple, Bhosale Nagar, Hadapsar, Pune, Maharashtra 411028', '411028', 'By Appointment', 'https://share.google/lnGWl51qQmfItro8S', ''],
  [107, 'Pune & PCMC', 'Kondhwa', 'S. S. Diagnostic Centre – Kondhwa', 'Partner Center', 'Sonography, Digital X-Ray, 2D Echo, Pathology Lab', 'Shop No. 10, Sheetal Square, Near Sheetal Petrol Pump, Meeta Nagar, Kondhwa, Pune, Maharashtra 411048', '411048', 'By Appointment', 'https://share.google/HeG5ynvQcquKsPGx7', ''],
  [108, 'Pune & PCMC', 'Satara Road', 'Vardhan Diagnostics Centre & Gastro Liver Clinic', 'Partner Center', 'Gastro & Liver Diagnostics, Radiology & Pathology', '1st Floor, Atharv Feriyaz Plaza, Opp. Shankar Maharaj Rd, Near Vijaya Sales, KK Market Chowk, Satara Rd, Pune, Maharashtra 411043', '411043', 'By Appointment', 'https://share.google/hOWLkUBckuKMlAr8g', ''],
  [109, 'Pune & PCMC', 'Satara Road', 'Vijaya PH Diagnostic Centre – Satara Road', 'Partner Center', 'Pathology & Radiology Lab', 'Lotus Court, Pune - Satara Rd, opposite Adinath Society, near Parvati Industrial, Pune, Maharashtra 411009', '411009', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Satara+Road+Pune', ''],
  [110, 'Pune & PCMC', 'Mayur Colony, Kothrud', 'Vijaya PH Diagnostic Centre – Mayur Colony', 'Partner Center', 'Pathology & Radiology Lab', '5, Karve Rd, opp. Bank of Maharashtra, Mayur Colony, Kothrud, Pune, Maharashtra 411038', '411038', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Mayur+Colony+Pune', ''],
  [111, 'Pune & PCMC', 'Kondhwa', 'Vijaya PH Diagnostic Centre – Kondhwa', 'Partner Center', 'Pathology & Radiology Lab', 'Aditya Business Centre, 1st Floor, B Wing, above YES Bank, Kondhwa, Pune, Maharashtra 411048', '411048', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Kondhwa+Pune', ''],
  [112, 'Pune & PCMC', 'Aundh', 'Vijaya PH Diagnostic Centre – Aundh', 'Partner Center', 'Pathology & Radiology Lab', '1st Floor, Shankar Smruti Apartment, ITI Rd, opp. Kobe Sizzler, Aundh, Pune, Maharashtra 411007', '411007', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Aundh+Pune', ''],
  [113, 'Pune & PCMC', 'Magarpatta, Hadapsar', 'Vijaya PH Diagnostic Centre – Magarpatta', 'Partner Center', 'Pathology & Radiology Lab', 'Vishal Ventila, Magarpatta Rd, near Noble Hospital, Hadapsar, Pune, Maharashtra 411028', '411028', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Magarpatta+Pune', ''],
  [114, 'Pune & PCMC', 'Ambegaon', 'Vijaya PH Diagnostic Centre – Ambegaon', 'Partner Center', 'Pathology & Radiology Lab', 'Ground and First Floor, Besides DIY Store, Aston Plaza, Narhe Ambegaon Rd, Ambegaon Budruk, Pune, Maharashtra 411046', '411046', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Ambegaon+Pune', ''],
  [115, 'Pune & PCMC', 'Sinhagad Road', 'Vijaya PH Diagnostic Centre – Sinhagad Road', 'Partner Center', 'Pathology & Radiology Lab', 'Sinhagad Rd, Near Santosh Hall, Below Prachiti Hospital, Hingne Khurd, Pune, Maharashtra 411051', '411051', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Sinhagad+Road+Pune', ''],
  [116, 'Pune & PCMC', 'Kalyani Nagar', 'Vijaya PH Diagnostic Centre – Kalyani Nagar', 'Partner Center', 'Pathology & Radiology Lab', '1st Floor, Mulik Capital, above Tonique, Kalyani Nagar, Pune, Maharashtra 411014', '411014', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Kalyani+Nagar+Pune', ''],
  [117, 'Pune & PCMC', 'Pimple Saudagar', 'Vijaya PH Diagnostic Centre – Pimple Saudagar', 'Partner Center', 'Pathology & Radiology Lab', 'Showroom No. 1, ANP Commerce, Shivar Chowk, Pimple Saudagar, Pune, Maharashtra 411027', '411027', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Pimple+Saudagar+Pune', ''],
  [118, 'Pune & PCMC', 'Somwar Peth', 'Vijaya PH Diagnostic Centre – Somwar Peth', 'Partner Center', 'Pathology & Radiology Lab', '308, August Chowk, opp. Jadhav Bakers, Somwar Peth, Pune, Maharashtra 411011', '411011', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Somwar+Peth+Pune', ''],
  [119, 'Pune & PCMC', 'Kothrud', 'Vijaya PH Diagnostic Centre – Kothrud', 'Partner Center', 'Pathology & Radiology Lab', 'Kothrud, Pune, Maharashtra 411038', '411038', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Kothrud+Pune', ''],
  [120, 'Pune & PCMC', 'Gangadham / Bibwewadi', 'Vijaya PH Diagnostic Centre – Gangadham', 'Partner Center', 'Pathology & Radiology Lab', 'Shop No. 12, Gagan Samruddhi, near Ganga Dham Society, Bibwewadi, Pune, Maharashtra 411037', '411037', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Gangadham+Pune', ''],
  [121, 'Pune & PCMC', 'Dhankawadi', 'Vijaya PH Diagnostic Centre – Dhankawadi', 'Partner Center', 'Pathology & Radiology Lab', 'Near Vyapar Sankulan, Dhankawadi, Pune, Maharashtra 411043', '411043', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Dhankawadi+Pune', ''],
  [122, 'Pune & PCMC', 'Lake Town Road, Bibwewadi', 'Vijaya PH Diagnostic Centre – Lake Town Road', 'Partner Center', 'Pathology & Radiology Lab', 'Shop No. 9, Kapil Upvan Building-C, Lake Town Rd, Pune, Maharashtra 411046', '411046', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Lake+Town+Road+Pune', ''],
  [123, 'Pune & PCMC', 'Kharadi / Chandan Nagar', 'Vijaya PH Diagnostic Centre – Kharadi', 'Partner Center', 'Pathology & Radiology Lab, Full Body Checkup', 'Survey No. 21 & 21/4, Part MP-1, Raghoba Nagar, Chandan Nagar, near Manipal Hospital, Kharadi, Pune, Maharashtra 411014', '411014', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Kharadi+Pune', ''],
  [124, 'Pune & PCMC', 'Dhanori', 'Vijaya PH Diagnostic Centre – Dhanori', 'Partner Center', 'Pathology & Radiology Lab', "Ground Floor and Mezzanine Floor, City Centre, TRIAA Vasantam, besides McDonald's, Dhanori Rd, Pune, Maharashtra 411015", '411015', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Dhanori+Pune', ''],
  [125, 'Pune & PCMC', 'Wadgaon Sheri', 'Vijaya PH Diagnostic Centre – Wadgaon Sheri', 'Partner Center', 'Pathology & Radiology Lab', 'Near Reliance Fresh, Opp. Sun City, Kharadkar Nagar, Sainikwadi, Wadgaon Sheri Main Rd, Pune, Maharashtra 411014', '411014', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Wadgaon+Sheri+Pune', ''],
  [126, 'Pune & PCMC', 'Undri / Hadapsar', 'Vijaya PH Diagnostic Centre – Undri / Hadapsar', 'Partner Center', 'Pathology & Radiology Lab', "City Center, Shop No. 1, Keystone Capella, near Bishop's School, opp. Undri, Undri - Hadapsar Rd, Pune, Maharashtra 411060", '411060', 'By Appointment', 'https://www.google.com/maps/search/?api=1&query=Vijaya+PH+Diagnostic+Centre+Undri+Hadapsar+Pune', ''],

  // --- EXPANDED VERIFIED PARTNER NETWORK (10 NEW BRANCHES: 127–136) ---
  [127, 'Mumbai', 'Sewri', 'Invicta Diagnostic – Sewri', 'B2B Certified Partner', 'Sonography, 2D Echo, ECG, Digital X-Ray, Neuro Investigations (EEG, EMG, NCV), Pathology', 'Invicta Diagnostic Limited, Vitthal Sadan, 7A/B, Tokershi Jivraj Road, opposite Ashok Gardens, Sewri, Mumbai, Maharashtra 400015', '400015', 'By Appointment', '', ''],
  [128, 'Mumbai', 'Lower Parel / Parel', 'Invicta Diagnostic – Parel', 'B2B Certified Partner', 'Sonography, 2D Echo, ECG, Digital X-Ray, Dental X-Ray / OPG, Neuro Investigations (EEG, EMG, NCV), Pathology', 'Invicta Diagnostic Limited, 217/1 Ambavat Bhawan, near Janta Club, N.M. Joshi Marg, opposite Marathon Futurex, Parel, Mumbai, Maharashtra 400013', '400013', 'By Appointment', '', ''],
  [129, 'Maharashtra (Nashik & Shegaon)', 'Shegaon', 'Sant Nagari Multispeciality Hospital – Shegaon', 'Partner Center', 'CT Scan', 'Sant Nagari Multispeciality Hospital, Pavanputra Nagar, SBI Colony, Goulkhed Road, Shegaon, Maharashtra 444203', '444203', 'By Appointment', '', ''],
  [130, 'Thane, Kalyan & Vasai-Virar', 'Thane West (ESIC Hospital Road)', 'Invicta Diagnostic – Thane', 'B2B Certified Partner', 'MRI Scan, CT Scan, PET-CT, Sonography, 2D Echo, ECG, Digital X-Ray, Neuro Investigations (EEG, EMG, NCV), Pathology', 'Invicta Diagnostic Limited, Ground Floor, Ranka Banquet Hall, ESIC Hospital Road, Thane, Maharashtra 400607', '400607', 'By Appointment', '', ''],
  [131, 'Mumbai', 'Byculla / New Nagpada', 'Primacare Healthcare – Byculla', 'B2B Certified Partner', 'MRI Scan, CT Scan, Sonography, 2D Echo, ECG, Digital X-Ray, Dental X-Ray / OPG, Neuro Investigations (EEG, EMG, NCV), Pathology', 'Primacare Healthcare LLP, Shop 3, Al-Haffiz Building, Mirza Galib Road, New Nagpada, Byculla, Mumbai, Maharashtra 400008', '400008', 'By Appointment', '', ''],
  [132, 'Thane, Kalyan & Vasai-Virar', 'Kalwa West, Thane', 'PC Diagnostics – Kalwa West, Thane', 'B2B Certified Partner', 'MRI Scan, CT Scan, PET-CT, Sonography, Color Doppler, 2D Echo, Digital X-Ray, Pathology, Health Checkup', 'Shop 1, Ground Floor, Akshay Apartment, Budhaji Nagar, Kalwa West, Thane, Maharashtra 400605', '400605', 'By Appointment', '', ''],
  [133, 'Thane, Kalyan & Vasai-Virar', 'Bhayandar East, Mira-Bhayandar', 'PC Diagnostics – Bhayandar East, Mira-Bhayandar', 'B2B Certified Partner', 'MRI Scan, CT Scan, Sonography, Color Doppler, 2D Echo, OPG, Digital X-Ray, Pathology, Health Checkup', 'Shop 1 & 2, Salasar Commercial Centre, same building as Meera Banquet, Phatak Road, near Reliance Energy, Bhayandar East, Mira Bhayandar, Maharashtra 401105', '401105', 'By Appointment', '', ''],
  [134, 'Mumbai', 'Dadar East (Naigaon)', 'Primacare Diagnostics – Dadar East (Naigaon)', 'B2B Certified Partner', 'PET-CT, Sonography, 2D Echo, ECG, Digital X-Ray, Neuro Investigations (EEG, EMG, NCV), Pathology', 'Gala 1 to 5, Plot 30, Ghaswala Chawl, opposite Wadala Telephone Exchange, G.D. Ambekar Marg, Naigaon, Dadar East, Mumbai, Maharashtra 400014', '400014', 'By Appointment', '', ''],
  [135, 'Maharashtra (Nashik & Shegaon)', 'Nashik', 'PC Diagnostics – Nashik', 'B2B Certified Partner', 'MRI Scan, CT Scan, Sonography, 2D Echo, ECG, Digital X-Ray, Neuro Investigations (EEG, EMG, NCV), Pathology', 'H. No. 1372/A, Vinchurkar Banglow, behind SBI, Old Agra Road, Nashik, Maharashtra 422002', '422002', 'By Appointment', '', ''],
  [136, 'Pune & PCMC', 'Pune-Satara Road', 'PC Diagnostics – Pune-Satara Road', 'B2B Certified Partner', '3T MRI Scan, Cardiac CT, Sonography, 2D Echo, ECG, Stress Test (TMT), Digital X-Ray, Mammography, Neuro Investigations (EEG, EMG, NCV), Pathology', 'Arco Skylife, Shop 7, Ground Floor, opposite City Pride Theatre, Bhapkar Petrol Pump Lane, near Arihant Medicals, Pune-Satara Road, Pune, Maharashtra 411009', '411009', 'By Appointment', '', ''],
];

export interface CertifiedPartnerServiceMeta {
  divisionId: CertifiedDivisionId;
  divisionShort: string;
  divisionTitle: string;
  prepKey: PrepKey;
  slugs: string[];
}

export interface CertifiedPartner {
  id: string;
  masterId: number;
  region: string;
  regionGroup: PartnerRegionGroup;
  regionSlugs: string[];
  locality: string;
  partnerName: string;
  partnerTier: string;
  modalitiesText: string;
  address: string;
  pincode: string;
  hours: string;
  isFlagship: boolean;
  is24x7: boolean;
  mapsUrl: string;
  profileUrl: string;
  mapQuery: string;
  embedMapUrl: string;
  latitude: number;
  longitude: number;
  services: CertifiedPartnerServiceMeta[];
  serviceCategories: PartnerServiceCategory[];
}

export interface PincodeDirectoryEntry {
  pincode: string;
  region: string;
  areaLabel: string;
  localities: string[];
  count: number;
}

const PINNED_IDS: Record<number, string> = {
  1: 'kharghar-flagship',
  45: 'dadar-imaginx-diagnostics',
  84: 'karjat-imaginx-diagnostics',
};

const PINNED_COORDS: Record<number, { latitude: number; longitude: number }> = {
  1: { latitude: 19.0445195, longitude: 73.0787376 },
  4: { latitude: 19.0445, longitude: 73.0787 },
  5: { latitude: 19.0445, longitude: 73.0787 },
  6: { latitude: 19.0448, longitude: 73.0785 },
  9: { latitude: 19.048, longitude: 73.067 },
  19: { latitude: 19.016, longitude: 73.038 },
  23: { latitude: 19.062, longitude: 73.005 },
  45: { latitude: 19.0213, longitude: 72.8424 },
  67: { latitude: 19.210, longitude: 72.978 },
  129: { latitude: 20.7931, longitude: 76.6996 },
  135: { latitude: 19.9975, longitude: 73.7898 },
  136: { latitude: 18.4810, longitude: 73.8576 },
};

const REGION_FALLBACK_COORDS: Record<PartnerRegionGroup, { latitude: number; longitude: number }> = {
  'navi-mumbai': { latitude: 19.0445, longitude: 73.0787 },
  mumbai: { latitude: 19.076, longitude: 72.8777 },
  thane: { latitude: 19.2183, longitude: 72.9781 },
  raigad: { latitude: 18.91, longitude: 73.32 },
  pune: { latitude: 18.5204, longitude: 73.8567 },
  maharashtra: { latitude: 19.9975, longitude: 73.7898 },
};

function inferRegionMapping(
  region: string,
  locality: string,
  pincode: string,
  address: string
): { regionGroup: PartnerRegionGroup; regionSlugs: string[] } {
  if (region === 'Navi Mumbai & Panvel') {
    const locLower = `${locality} ${address}`.toLowerCase();
    const slugs = ['navi-mumbai'];
    if (locLower.includes('panvel')) slugs.push('raigad');
    return { regionGroup: 'navi-mumbai', regionSlugs: slugs };
  }
  if (region === 'Thane, Kalyan & Vasai-Virar') {
    return { regionGroup: 'thane', regionSlugs: ['thane'] };
  }
  if (region === 'Raigad') {
    return { regionGroup: 'raigad', regionSlugs: ['raigad'] };
  }
  if (region === 'Pune & PCMC') {
    return { regionGroup: 'pune', regionSlugs: ['pune'] };
  }
  if (region === 'Maharashtra (Nashik & Shegaon)') {
    return { regionGroup: 'maharashtra', regionSlugs: ['maharashtra'] };
  }

  // Mumbai split into exact metro sub-regions matching REGION_LOCATIONS keys
  const text = `${locality} ${address}`.toLowerCase();
  const southPins = new Set([
    '400001',
    '400002',
    '400005',
    '400007',
    '400008',
    '400010',
    '400011',
    '400012',
    '400013',
    '400014',
    '400015',
    '400018',
    '400019',
    '400021',
    '400025',
    '400028',
    '400031',
  ]);
  const westernPins = new Set([
    '400050',
    '400052',
    '400053',
    '400054',
    '400055',
    '400058',
    '400059',
    '400060',
    '400061',
    '400062',
    '400063',
    '400064',
    '400067',
    '400068',
    '400069',
    '400091',
    '400092',
    '400097',
    '400101',
    '400102',
    '400104',
  ]);

  if (
    southPins.has(pincode) ||
    /dadar|prabhadevi|matunga|parel|mazgaon|nagpada|byculla|chowpatty|gamdevi|marine lines|sewri|naigaon/.test(text)
  ) {
    return { regionGroup: 'mumbai', regionSlugs: ['south-mumbai'] };
  }

  if (pincode === '400059' || text.includes('marol')) {
    return { regionGroup: 'mumbai', regionSlugs: ['western-suburbs', 'central-suburbs'] };
  }

  if (
    westernPins.has(pincode) ||
    /bandra|khar west|andheri|jogeshwari|goregaon|malad|kandivali|borivali|dahisar|marol/.test(text)
  ) {
    return { regionGroup: 'mumbai', regionSlugs: ['western-suburbs'] };
  }

  if (/chembur|ghatkopar east|vikhroli east/.test(text) || ['400071', '400077', '400083'].includes(pincode)) {
    return { regionGroup: 'mumbai', regionSlugs: ['eastern-suburbs', 'central-suburbs'] };
  }

  return { regionGroup: 'mumbai', regionSlugs: ['central-suburbs', 'eastern-suburbs'] };
}

function extractServiceCategories(modalitiesText: string, partnerTier: string): PartnerServiceCategory[] {
  const m = modalitiesText.toLowerCase();
  const cats = new Set<PartnerServiceCategory>();

  if (
    /pathology|blood test|path lab|nipt|full body|preventive health|health checkup|diagnostic services|diagnostic imaging & pathology|imaging & pathology|radiology & pathology|\blab\s+cent(?:re|er)s?\b/.test(
      m
    )
  ) {
    cats.add('blood-test');
  }
  if (/sonography|ultrasound|fetal medicine|anomaly|nt-nb|3d\/4d|\busg\b|hsg|diagnostic imaging|radiology/.test(m)) {
    cats.add('ultrasound');
  }
  if (/fibroscan|elastography/.test(m)) {
    cats.add('fibroscan');
    cats.add('ultrasound');
  }
  if (/pet-ct|pet ct|pet scan|nuclear medicine|psma|dopa|dtpa|dmsa/.test(m)) {
    cats.add('pet-ct');
  }
  if (/\bmri\b|defecography/.test(m)) {
    cats.add('mri-scan');
  }
  const withoutPetCt = m.replace(/\bpet[\s-]*ct\b/gi, '');
  if (/(?:^|[^a-z])ct(?:$|[^a-z])|ct scan|ct coronary/.test(withoutPetCt)) {
    cats.add('ct-scan');
  }
  if (/cardiology|\becg\b|2d echo|\btmt\b|stress test|stress diagnostics|cardiac/.test(m)) {
    cats.add('2d-echo');
  }
  if (/neuro investigation|\beeg\b|\bemg\b|\bncv\b|\bncs\b|\bbera\b|\bvemp\b|neurology/.test(m)) {
    cats.add('neuro');
  }
  if (/\bdexa\b/.test(m)) {
    cats.add('dexa');
  }
  if (/mammography/.test(m)) {
    cats.add('mammography');
  }
  if (/urology|urodynamic|uroflowmetry/.test(m)) {
    cats.add('urology');
  }
  if (
    partnerTier === 'Specialist Partner' ||
    partnerTier === 'Partner Hospital' ||
    /oncology|pulmonology|chest|gastro|endoscopy|neurosurgery|orthopedics|pain management|multispeciality|hospital/.test(
      m
    )
  ) {
    cats.add('specialist');
  }

  if (cats.size === 0) {
    cats.add('blood-test');
  }
  return Array.from(cats);
}

function resolvePartnerCoordinates(
  masterId: number,
  regionGroup: PartnerRegionGroup,
  regionSlugs: string[],
  locality: string,
  pincode: string
): { latitude: number; longitude: number } {
  if (PINNED_COORDS[masterId]) {
    return PINNED_COORDS[masterId];
  }

  const tokens = locality
    .toLowerCase()
    .replace(/,/g, ' ')
    .split(/[/\s]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3 && !['east', 'west', 'road', 'rd', 'pune', 'thane', 'mumbai', 'navi'].includes(t));

  // 1. Exact locality + pincode match
  for (const loc of LOCATION_DATABASE) {
    if (loc.pincode === pincode && tokens.some((tok) => loc.name.toLowerCase().includes(tok) || loc.slug.includes(tok))) {
      return { latitude: loc.latitude, longitude: loc.longitude };
    }
  }
  // 2. Match by locality slug within regionSlugs
  for (const loc of LOCATION_DATABASE) {
    if (
      regionSlugs.includes(loc.region) &&
      tokens.some((tok) => loc.name.toLowerCase().includes(tok) || loc.slug.includes(tok))
    ) {
      return { latitude: loc.latitude, longitude: loc.longitude };
    }
  }
  // 3. Match by pincode anywhere in LOCATION_DATABASE
  const byPin = LOCATION_DATABASE.find((loc) => loc.pincode === pincode);
  if (byPin) {
    return { latitude: byPin.latitude, longitude: byPin.longitude };
  }
  // 4. Region centroid fallback
  return REGION_FALLBACK_COORDS[regionGroup];
}

export const MASTER_PARTNERS: CertifiedPartner[] = RAW_MASTER_ROWS.map(
  ([
    masterId,
    region,
    locality,
    partnerName,
    partnerTier,
    modalitiesText,
    address,
    pincode,
    hours,
  ]) => {
    const divisionIds = inferDivisions(modalitiesText, partnerTier);
    const services: CertifiedPartnerServiceMeta[] = divisionIds.map((divId) => {
      const meta = DIVISION_MAP[divId];
      return {
        divisionId: meta.id,
        divisionShort: meta.shortLabel,
        divisionTitle: meta.title,
        prepKey: meta.prepKey,
        slugs: meta.slugs,
      };
    });

    const { regionGroup, regionSlugs } = inferRegionMapping(region, locality, pincode, address);
    const serviceCategories = extractServiceCategories(modalitiesText, partnerTier);
    const coords = resolvePartnerCoordinates(masterId, regionGroup, regionSlugs, locality, pincode);

    return {
      id: PINNED_IDS[masterId] ?? `partner-${masterId}`,
      masterId,
      region,
      regionGroup,
      regionSlugs,
      locality,
      partnerName,
      partnerTier,
      modalitiesText,
      address,
      pincode,
      hours,
      isFlagship: masterId === 1,
      is24x7: /24\s*hours|24x7/i.test(hours),
      // Strictly unified Henotic Diagnostics Google Map across ALL 136 centers
      mapsUrl: HENOTIC_MAPS_URL,
      profileUrl: HENOTIC_PROFILE_URL,
      mapQuery: HENOTIC_MAP_QUERY,
      embedMapUrl: HENOTIC_EMBED_MAP_URL,
      latitude: coords.latitude,
      longitude: coords.longitude,
      services,
      serviceCategories,
    };
  }
);

export const PINCODE_DIRECTORY: PincodeDirectoryEntry[] = (() => {
  const regionOrder = REGIONS.filter((r) => r !== 'All Regions');
  const entries: PincodeDirectoryEntry[] = [];
  const seen = new Set<string>();

  for (const reg of regionOrder) {
    for (const p of MASTER_PARTNERS) {
      if (p.region !== reg || seen.has(p.pincode)) continue;
      seen.add(p.pincode);

      const matching = MASTER_PARTNERS.filter((m) => m.pincode === p.pincode);
      const localities = Array.from(new Set(matching.map((m) => m.locality)));
      const areaLabel =
        localities.length <= 2
          ? localities.join(' & ')
          : `${localities[0]}, ${localities[1]} +${localities.length - 2}`;

      entries.push({
        pincode: p.pincode,
        region: reg,
        areaLabel,
        localities,
        count: matching.length,
      });
    }
  }

  return entries;
})();

const CT_TOKEN_RE = /(?:^|-)ct(?:$|-)|hrct|cect|ncct|computed-tomography/;

/**
 * Maps any of the 388 diagnostic service slugs to its canonical partner fulfillment category.
 * Checks PET/Nuclear before CT to prevent accidental substring matches.
 */
export function mapServiceSlugToCategory(serviceSlug: string): PartnerServiceCategory | 'default' {
  const s = serviceSlug.toLowerCase();
  if (!s || s === 'all') return 'default';

  if (
    s.includes('dexa') ||
    s.includes('dxa') ||
    s.includes('bone-density') ||
    s.includes('bone-mineral-density') ||
    s.includes('bone-densitometry') ||
    s.includes('bmd') ||
    s.includes('osteoporosis') ||
    s === 'bone-scan-test' ||
    s === 'bone-health'
  ) {
    return 'dexa';
  }
  if (
    s.includes('mammography') ||
    s.includes('tomosynthesis') ||
    s.includes('sonomammography') ||
    s.includes('breast-diagnostics')
  ) {
    return 'mammography';
  }
  if (
    s.includes('fibroscan') ||
    s.includes('elastography') ||
    s.includes('fatty-liver') ||
    s.includes('liver-health') ||
    s.includes('liver-screening') ||
    s.includes('liver-fibrosis') ||
    s.includes('liver-stiffness') ||
    s.includes('cirrhosis') ||
    s.includes('chronic-liver') ||
    s.includes('hepatic') ||
    s.includes('masld') ||
    s.includes('mash') ||
    s.includes('spleen-stiffness')
  ) {
    return 'fibroscan';
  }
  if (
    s.includes('pet') ||
    s.includes('nuclear') ||
    s.includes('psma') ||
    s.includes('dopa') ||
    s.includes('dota') ||
    s.includes('fapi') ||
    s.includes('dtpa') ||
    s.includes('dmsa') ||
    s.includes('mag3') ||
    s.includes('ec-scan') ||
    s.includes('ec-renal') ||
    s.includes('spect') ||
    s === 'bone-scan' ||
    s.includes('bone-scintigraphy') ||
    s.includes('thyroid-scan') ||
    s.includes('thyroid-scintigraphy') ||
    s.includes('thyroid-uptake') ||
    s.includes('parathyroid-scan') ||
    s.includes('myocardial-perfusion') ||
    s.includes('lung-perfusion') ||
    s.includes('gastric-emptying') ||
    s.includes('hepatobiliary') ||
    s.includes('gfr-test') ||
    s === 'renal-scan' ||
    s === 'renal-function-scan'
  ) {
    return 'pet-ct';
  }
  if (s.includes('mri') || s.includes('mrcp') || s.includes('mr-') || s.includes('defecography')) {
    return 'mri-scan';
  }
  if (CT_TOKEN_RE.test(s)) {
    return 'ct-scan';
  }
  if (
    s.includes('eeg') ||
    s.includes('emg') ||
    s.includes('ncv') ||
    s.includes('ncs') ||
    s.includes('nerve-conduction') ||
    s.includes('bera') ||
    s.includes('vemp') ||
    s.includes('evoked-potential')
  ) {
    return 'neuro';
  }
  if (
    s.includes('uroflowmetry') ||
    s.includes('urodynamic') ||
    s.includes('cystometry') ||
    s.includes('pressure-flow-study') ||
    s.includes('post-void-residual') ||
    s.includes('urethral-pressure') ||
    s.includes('leak-point-pressure') ||
    s.includes('pelvic-floor-electromyography')
  ) {
    return 'urology';
  }
  // Check NIPT/NIPS & fetal genetic blood screening before ultrasound (`fetal`/`pregnancy`)
  if (
    s.includes('nipt') ||
    s.includes('nips') ||
    s.includes('nippt') ||
    s.includes('nip-t') ||
    s.includes('fetal-genetic')
  ) {
    return 'blood-test';
  }
  // Check intravascular ultrasound (IVUS) before generic `ultra` so coronary cath-lab IVUS stays Cardiology
  if (s.includes('intravascular-ultrasound') || s === 'ivus') {
    return '2d-echo';
  }
  if (
    s.includes('ultra') ||
    s.includes('sono') ||
    s.includes('pregnancy') ||
    s.includes('anomaly') ||
    s.includes('nt-scan') ||
    s.includes('dating-scan') ||
    s.includes('growth-scan') ||
    s.includes('fetal') ||
    s.includes('usg') ||
    s.includes('doppler') ||
    s.includes('follicular') ||
    s.includes('hsg') ||
    s.includes('ssg') ||
    s.includes('fertility-scan') ||
    s.includes('biophysical') ||
    s.includes('bpp') ||
    s.includes('cervical-length') ||
    s.includes('first-trimester') ||
    s.includes('early-pregnancy') ||
    s.includes('antenatal') ||
    s.includes('target-scan') ||
    s.includes('level-2') ||
    s.includes('guided-fnac') ||
    s.includes('guided-biopsy') ||
    s.includes('deep-vein-thrombosis') ||
    s.includes('dvt')
  ) {
    return 'ultrasound';
  }
  if (
    s.includes('echo') ||
    s.includes('ecg') ||
    s.includes('electrocardiogram') ||
    s.includes('tmt') ||
    s.includes('holter') ||
    s.includes('stress') ||
    s.includes('bp-monitoring') ||
    s.includes('cardiac') ||
    s.includes('heart-screening') ||
    s.includes('angioplasty') ||
    s.includes('stent') ||
    s.includes('pci') ||
    s.includes('percutaneous-coronary') ||
    s.includes('coronary-intervention') ||
    s.includes('atherectomy') ||
    s.includes('lithotripsy') ||
    s.includes('angiography') ||
    s.includes('ffr') ||
    s.includes('ifr') ||
    s.includes('ivus') ||
    s.includes('intravascular-ultrasound') ||
    s.includes('coronary-oct') ||
    s.includes('tavr') ||
    s.includes('tmvr') ||
    s.includes('transcatheter') ||
    s.includes('appendage-closure') ||
    s.includes('device-closure') ||
    s.includes('coarctation') ||
    s.includes('valvotomy') ||
    s.includes('valvuloplasty') ||
    s.includes('balloon-pump') ||
    s.includes('impella') ||
    s.includes('interventional-cardiology') ||
    s.includes('cardiac-catheterization')
  ) {
    return '2d-echo';
  }
  if (
    s.includes('blood') ||
    s.includes('body-check') ||
    s.includes('checkup') ||
    s.includes('check-up') ||
    s.includes('pathology') ||
    s.includes('cbc') ||
    s.includes('thyroid') ||
    s.includes('lipid') ||
    s.includes('liver-function') ||
    s.includes('kidney-function') ||
    s.includes('creatinine') ||
    s.includes('hba1c') ||
    s.includes('vitamin') ||
    s.includes('iron') ||
    s.includes('hormone') ||
    s.includes('allergy') ||
    s.includes('tumor-marker') ||
    s.includes('dengue') ||
    s.includes('urine') ||
    s.includes('stool') ||
    s.includes('nipt') ||
    s.includes('nips') ||
    s.includes('prenatal') ||
    s.includes('down-syndrome') ||
    s.includes('genetic') ||
    s.includes('karyotype') ||
    s.includes('chromosom') ||
    s.includes('exome') ||
    s.includes('genome') ||
    s.includes('transcriptome') ||
    s.includes('sequencing') ||
    s.includes('gene-panel') ||
    s.includes('copy-number-variation') ||
    s.includes('microbiome') ||
    s.includes('gut-health') ||
    s.includes('gut-dysbiosis') ||
    s.includes('gut-flora') ||
    s.includes('dna-test') ||
    s.includes('dna-analysis') ||
    s.includes('paternity') ||
    s.includes('molecular-diagnostics') ||
    s.includes('cytogenetics') ||
    s.includes('diabetes') ||
    s.includes('cancer-screening') ||
    s.includes('screening') ||
    s.includes('biopsy') ||
    s.includes('ctdna') ||
    s.includes('cfdna') ||
    s.includes('infection')
  ) {
    return 'blood-test';
  }
  return 'default';
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function regionSlugToPartnerGroup(regionSlug: string): PartnerRegionGroup {
  const r = regionSlug.toLowerCase();
  if (r === 'pune') return 'pune';
  if (r === 'thane') return 'thane';
  if (r === 'raigad') return 'raigad';
  if (r === 'navi-mumbai') return 'navi-mumbai';
  if (r === 'maharashtra' || r === 'nashik' || r === 'shegaon') return 'maharashtra';
  return 'mumbai';
}

function extractPinTokens(pinStr: string): string[] {
  return (pinStr || '').match(/\d{6}/g) ?? [];
}

export type PartnerMatchType =
  | 'exact-pincode'
  | 'exact-locality'
  | 'regional-nearest'
  | 'flagship-hub';

export interface SelectedPseoPartner {
  partner: CertifiedPartner;
  distanceKm: number | null;
  matchType: PartnerMatchType;
}

export interface SelectPartnersParams {
  serviceSlug?: string;
  regionSlug?: string;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  limit?: number;
  strictPincodeOnly?: boolean;
  strictRegionOnly?: boolean;
}

/**
 * Selectively matches Certified Partner Centers by exact service category,
 * postal pincode, location name, and region — preserving high-relevance PSEO output.
 */
export function selectPartnersForPseo({
  serviceSlug = '',
  regionSlug = '',
  locationSlug = '',
  locationName = '',
  pincode = '',
  limit = 6,
  strictPincodeOnly = false,
  strictRegionOnly = false,
}: SelectPartnersParams): SelectedPseoPartner[] {
  const category = mapServiceSlugToCategory(serviceSlug);
  const qPin = pincode.trim();
  const rLower = regionSlug.toLowerCase();
  const targetGroup = rLower && rLower !== 'all' ? regionSlugToPartnerGroup(rLower) : null;

  const isCapable = (p: CertifiedPartner): boolean => {
    if (category === 'default') return true;
    if (p.serviceCategories.includes(category)) return true;
    // Flagship Kharghar covers general radiology, ultrasound, PET, MRI, CT, pathology, cardiology, DEXA, NIPT
    if (p.isFlagship && category !== 'neuro' && category !== 'urology' && category !== 'fibroscan') {
      return true;
    }
    return false;
  };

  const locObj = locationSlug
    ? LOCATION_DATABASE.find(
        (l) => l.slug === locationSlug.toLowerCase() && (!rLower || l.region === rLower)
      ) ?? LOCATION_DATABASE.find((l) => l.slug === locationSlug.toLowerCase())
    : undefined;

  const effectivePin = qPin || locObj?.pincode || '';
  const effectivePins = extractPinTokens(effectivePin);
  const locTokens = (locationName || locObj?.name || locationSlug.replace(/-/g, ' '))
    .toLowerCase()
    .split(/[\s-]+/)
    .filter((w) => w.length >= 3 && !['east', 'west', 'north', 'south', 'sector'].includes(w));

  const originLat = locObj?.latitude ?? null;
  const originLng = locObj?.longitude ?? null;

  if (strictPincodeOnly) {
    if (effectivePins.length === 0) return [];
    const pinScopedAll = MASTER_PARTNERS.filter((p) => effectivePins.includes(p.pincode));
    if (pinScopedAll.length === 0) return [];

    let pinPool = pinScopedAll.filter(isCapable);
    if (pinPool.length === 0 && (category === 'fibroscan' || category === 'mammography')) {
      pinPool = pinScopedAll.filter(
        (p) => p.serviceCategories.includes('ultrasound') || p.isFlagship
      );
    }
    if (pinPool.length === 0) return [];

    pinPool.sort((a, b) => {
      if (a.isFlagship && !b.isFlagship) return -1;
      if (!a.partnerName && b.partnerName) return 1;
      if (!a.isFlagship && b.isFlagship) return 1;
      return a.masterId - b.masterId;
    });

    return pinPool.slice(0, limit).map((partner) => ({
      partner,
      distanceKm:
        originLat !== null && originLng !== null
          ? haversineKm(originLat, originLng, partner.latitude, partner.longitude)
          : 0,
      matchType: 'exact-pincode' as const,
    }));
  }

  let pool = MASTER_PARTNERS.filter(isCapable);
  if (strictRegionOnly && targetGroup) {
    pool = pool.filter(
      (p) => (rLower && p.regionSlugs.includes(rLower)) || p.regionGroup === targetGroup
    );
    if (pool.length === 0) return [];
  } else if (pool.length === 0) {
    // Broaden to compatible division fallback only if specialty pool is tiny (e.g., fibroscan -> ultrasound)
    if (category === 'fibroscan' || category === 'mammography') {
      pool = MASTER_PARTNERS.filter(
        (p) => p.serviceCategories.includes('ultrasound') || p.isFlagship
      );
    } else {
      pool = MASTER_PARTNERS.filter((p) => p.isFlagship);
    }
  }

  const scored: Array<{
    partner: CertifiedPartner;
    tierScore: number;
    distanceKm: number | null;
    matchType: PartnerMatchType;
  }> = [];

  for (const partner of pool) {
    const distanceKm =
      originLat !== null && originLng !== null
        ? haversineKm(originLat, originLng, partner.latitude, partner.longitude)
        : null;

    const exactPin = effectivePins.length > 0 && effectivePins.includes(partner.pincode);
    const partnerLocLower = `${partner.locality} ${partner.address}`.toLowerCase();
    const exactLoc =
      locTokens.length > 0 && locTokens.some((tok) => partnerLocLower.includes(tok));
    const sameRegionSlug = Boolean(rLower && partner.regionSlugs.includes(rLower));
    const sameRegionGroup = Boolean(targetGroup && partner.regionGroup === targetGroup);

    let tierScore: number;
    let matchType: PartnerMatchType;

    if (exactPin && (sameRegionGroup || !targetGroup)) {
      tierScore = 0;
      matchType = 'exact-pincode';
    } else if (exactLoc && (sameRegionGroup || !targetGroup)) {
      tierScore = 1;
      matchType = 'exact-locality';
    } else if (sameRegionSlug) {
      tierScore = 2;
      matchType = partner.isFlagship ? 'flagship-hub' : 'regional-nearest';
    } else if (sameRegionGroup) {
      tierScore = 3;
      matchType = partner.isFlagship ? 'flagship-hub' : 'regional-nearest';
    } else if (!targetGroup) {
      // L1 global service view: spread flagship + regional hubs across metros
      tierScore = partner.isFlagship ? 0 : 2;
      matchType = partner.isFlagship ? 'flagship-hub' : 'regional-nearest';
    } else if (partner.isFlagship) {
      tierScore = 4;
      matchType = 'flagship-hub';
    } else {
      // Nearby metro capable center (only included if close or filling fallback)
      tierScore = 5;
      matchType = 'regional-nearest';
    }

    scored.push({ partner, tierScore, distanceKm, matchType });
  }

  scored.sort((a, b) => {
    if (a.tierScore !== b.tierScore) return a.tierScore - b.tierScore;

    // Prioritize Flagship within same exact pincode/locality tier
    if (a.tierScore <= 1) {
      if (a.partner.isFlagship && !b.partner.isFlagship) return -1;
      if (!a.partner.isFlagship && b.partner.isFlagship) return 1;
    }

    // On L1 ('all'), showcase diversity across regions first before stacking one metro
    if (!targetGroup) {
      return a.partner.masterId - b.partner.masterId;
    }

    if (a.distanceKm !== null && b.distanceKm !== null) {
      return a.distanceKm - b.distanceKm;
    }
    if (a.partner.isFlagship && !b.partner.isFlagship) return -1;
    if (!a.partner.isFlagship && b.partner.isFlagship) return 1;
    return a.partner.masterId - b.partner.masterId;
  });

  // For regional/local pages where capable regional partners exist, keep regional partners (<=50km / tierScore <= 4)
  if (targetGroup) {
    const regionalMatches = scored.filter(
      (s) => s.tierScore <= 3 || (s.distanceKm !== null && s.distanceKm <= 35 && s.tierScore < 5)
    );
    if (regionalMatches.length > 0) {
      return regionalMatches.slice(0, limit).map(({ partner, distanceKm, matchType }) => ({
        partner,
        distanceKm,
        matchType,
      }));
    }
  } else if (scored.length > limit) {
    // On L1 global view, pick top flagship + 1 representative partner per region before remaining
    const picked: typeof scored = [];
    const usedIds = new Set<number>();
    const groupOrder: PartnerRegionGroup[] = ['navi-mumbai', 'mumbai', 'thane', 'pune', 'raigad'];
    for (const grp of groupOrder) {
      const candidate = scored.find((s) => s.partner.regionGroup === grp && !usedIds.has(s.partner.masterId));
      if (candidate) {
        picked.push(candidate);
        usedIds.add(candidate.partner.masterId);
      }
    }
    for (const item of scored) {
      if (picked.length >= limit) break;
      if (!usedIds.has(item.partner.masterId)) {
        picked.push(item);
        usedIds.add(item.partner.masterId);
      }
    }
    return picked.slice(0, limit).map(({ partner, distanceKm, matchType }) => ({
      partner,
      distanceKm,
      matchType,
    }));
  }

  return scored.slice(0, limit).map(({ partner, distanceKm, matchType }) => ({
    partner,
    distanceKm,
    matchType,
  }));
}

const MACRO_REGION_NORMALIZE: Record<string, string> = {
  'central-suburbs-mumbai': 'central-suburbs',
  'western-suburbs-mumbai': 'western-suburbs',
  'eastern-suburbs-mumbai': 'eastern-suburbs',
};

function hashLocationKey(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Deterministic multi-tier selector guaranteeing up to `limit` (default 3) distinct,
 * real physical partner centers for every location & macro-hub page:
 *   1. Exact PIN + service-capable (Flagship first; rotates excess deterministically by slug hash)
 *   2. Exact PIN + any verified physical center
 *   3. Exact locality name match in the same region group (capable first)
 *   4. Nearest regional centers (same regionSlug -> same regionGroup, capable first),
 *      anchoring the nearest center and rotating remaining slots across the top-8 nearby pool
 *   5. Nearest network fallback across Maharashtra so zero location pages are ever empty
 */
export function selectUniqueLocationPartners({
  serviceSlug = '',
  regionSlug = '',
  locationSlug = '',
  locationName = '',
  pincode = '',
  limit = 3,
}: SelectPartnersParams): SelectedPseoPartner[] {
  const category = mapServiceSlugToCategory(serviceSlug);
  const qPin = pincode.trim();
  const rawRegion = regionSlug.toLowerCase();
  const rLower = MACRO_REGION_NORMALIZE[rawRegion] ?? rawRegion;
  const isUmbrellaMumbai = rawRegion === 'mumbai' || locationSlug.toLowerCase() === 'mumbai';
  const targetGroup =
    isUmbrellaMumbai
      ? 'mumbai'
      : rLower && rLower !== 'all'
        ? regionSlugToPartnerGroup(rLower)
        : null;

  const isCapable = (p: CertifiedPartner): boolean => {
    if (category === 'default') return true;
    if (p.serviceCategories.includes(category)) return true;
    if (p.isFlagship && category !== 'neuro' && category !== 'urology' && category !== 'fibroscan') {
      return true;
    }
    return false;
  };

  const locLower = locationSlug.toLowerCase();
  const locObj = locLower
    ? LOCATION_DATABASE.find((l) => l.slug === locLower && (!rLower || l.region === rLower)) ??
      LOCATION_DATABASE.find((l) => l.slug === locLower)
    : undefined;

  const effectivePin = qPin || locObj?.pincode || '';
  const effectivePins = extractPinTokens(effectivePin);
  const effectivePinNum = effectivePins[0] ? parseInt(effectivePins[0], 10) : null;

  const locTokens = (locationName || locObj?.name || locLower.replace(/-/g, ' '))
    .toLowerCase()
    .split(/[\s-]+/)
    .filter((w) => w.length >= 3 && !['east', 'west', 'north', 'south', 'sector', 'city', 'mumbai'].includes(w));

  // Fallback coordinates for macro-hubs using exact-PIN partner centroids if locObj is absent
  const pinCentroidPartner = effectivePins.length > 0
    ? MASTER_PARTNERS.find((p) => effectivePins.includes(p.pincode))
    : undefined;
  const originLat = locObj?.latitude ?? pinCentroidPartner?.latitude ?? (targetGroup ? REGION_FALLBACK_COORDS[targetGroup].latitude : null);
  const originLng = locObj?.longitude ?? pinCentroidPartner?.longitude ?? (targetGroup ? REGION_FALLBACK_COORDS[targetGroup].longitude : null);

  const seed = hashLocationKey(`${locLower}|${effectivePin}|${rawRegion}`);

  const distOf = (p: CertifiedPartner): number | null =>
    originLat !== null && originLng !== null
      ? haversineKm(originLat, originLng, p.latitude, p.longitude)
      : null;

  const pinDeltaOf = (p: CertifiedPartner): number =>
    effectivePinNum !== null && /^\d{6}$/.test(p.pincode)
      ? Math.abs(parseInt(p.pincode, 10) - effectivePinNum)
      : Number.MAX_SAFE_INTEGER;

  const compareProximity = (a: CertifiedPartner, b: CertifiedPartner): number => {
    const dA = distOf(a);
    const dB = distOf(b);
    if (dA !== null && dB !== null && Math.abs(dA - dB) > 0.05) return dA - dB;
    const pA = pinDeltaOf(a);
    const pB = pinDeltaOf(b);
    if (pA !== pB) return pA - pB;
    if (a.isFlagship && !b.isFlagship) return -1;
    if (!a.isFlagship && b.isFlagship) return 1;
    return a.masterId - b.masterId;
  };

  const picked: SelectedPseoPartner[] = [];
  const usedIds = new Set<number>();

  const pushPartner = (partner: CertifiedPartner, matchType: PartnerMatchType) => {
    if (picked.length >= limit || usedIds.has(partner.masterId)) return;
    usedIds.add(partner.masterId);
    picked.push({
      partner,
      distanceKm: distOf(partner),
      matchType,
    });
  };

  const pushWithDeterministicRotation = (
    candidates: CertifiedPartner[],
    matchType: PartnerMatchType,
    anchorFirst: boolean,
  ) => {
    const available = candidates.filter((p) => !usedIds.has(p.masterId));
    if (available.length === 0 || picked.length >= limit) return;

    if (anchorFirst) {
      pushPartner(available.shift()!, matchType);
    }

    if (available.length === 0 || picked.length >= limit) return;

    const remainingSlots = limit - picked.length;
    if (available.length <= remainingSlots) {
      for (const p of available) pushPartner(p, matchType);
      return;
    }

    const window = available.slice(0, Math.min(8, available.length));
    const startIdx = seed % window.length;
    for (let i = 0; i < window.length && picked.length < limit; i++) {
      pushPartner(window[(startIdx + i) % window.length], matchType);
    }
  };

  // Tier 1: Exact PIN + Service-Capable (Flagship pinned first if present)
  if (effectivePins.length > 0) {
    const exactPinAll = MASTER_PARTNERS.filter((p) => effectivePins.includes(p.pincode));
    const exactPinCapable = exactPinAll.filter(isCapable).sort((a, b) => {
      if (a.isFlagship && !b.isFlagship) return -1;
      if (!a.isFlagship && b.isFlagship) return 1;
      return a.masterId - b.masterId;
    });
    const hasFlagship = exactPinCapable.some((p) => p.isFlagship);
    pushWithDeterministicRotation(exactPinCapable, 'exact-pincode', hasFlagship);

    // Tier 2: Exact PIN + Any Verified Physical Center
    const exactPinOther = exactPinAll
      .filter((p) => !usedIds.has(p.masterId))
      .sort((a, b) => a.masterId - b.masterId);
    pushWithDeterministicRotation(exactPinOther, 'exact-pincode', picked.length === 0);
  }

  // Tier 3: Exact Locality Name Match in same region group
  if (picked.length < limit && locTokens.length > 0) {
    const locMatches = MASTER_PARTNERS.filter((p) => {
      if (usedIds.has(p.masterId)) return false;
      if (targetGroup && p.regionGroup !== targetGroup) return false;
      const hay = `${p.locality} ${p.address}`.toLowerCase();
      return locTokens.some((tok) => hay.includes(tok));
    }).sort((a, b) => {
      const cA = isCapable(a) ? 0 : 1;
      const cB = isCapable(b) ? 0 : 1;
      if (cA !== cB) return cA - cB;
      return compareProximity(a, b);
    });
    pushWithDeterministicRotation(locMatches, 'exact-locality', picked.length === 0);
  }

  // Tier 4: Nearest Regional Centers (same regionSlug first, then same regionGroup; capable first)
  if (picked.length < limit && targetGroup) {
    // For the umbrella `mumbai` hub, spread remaining picks across distinct Mumbai sub-regions
    if (isUmbrellaMumbai) {
      const mumbaiSubRegions = ['western-suburbs', 'central-suburbs', 'eastern-suburbs', 'south-mumbai'];
      for (const sub of mumbaiSubRegions) {
        if (picked.length >= limit) break;
        const candidate = MASTER_PARTNERS.filter(
          (p) => !usedIds.has(p.masterId) && p.regionGroup === 'mumbai' && p.regionSlugs.includes(sub),
        ).sort((a, b) => {
          const cA = isCapable(a) ? 0 : 1;
          const cB = isCapable(b) ? 0 : 1;
          if (cA !== cB) return cA - cB;
          return compareProximity(a, b);
        })[0];
        if (candidate) pushPartner(candidate, 'regional-nearest');
      }
    }

    const regionalPool = MASTER_PARTNERS.filter(
      (p) =>
        !usedIds.has(p.masterId) &&
        ((rLower && p.regionSlugs.includes(rLower)) || p.regionGroup === targetGroup),
    ).sort((a, b) => {
      const sA = rLower && a.regionSlugs.includes(rLower) ? 0 : 1;
      const sB = rLower && b.regionSlugs.includes(rLower) ? 0 : 1;
      if (sA !== sB) return sA - sB;
      const cA = isCapable(a) ? 0 : 1;
      const cB = isCapable(b) ? 0 : 1;
      if (cA !== cB) return cA - cB;
      return compareProximity(a, b);
    });
    pushWithDeterministicRotation(
      regionalPool,
      'regional-nearest',
      picked.length === 0,
    );
  }

  // Tier 5: Nearest Network Fallback across all remaining MASTER_PARTNERS
  if (picked.length < limit) {
    const fallbackPool = MASTER_PARTNERS.filter((p) => !usedIds.has(p.masterId)).sort(
      (a, b) => {
        const cA = isCapable(a) ? 0 : 1;
        const cB = isCapable(b) ? 0 : 1;
        if (cA !== cB) return cA - cB;
        return compareProximity(a, b);
      },
    );
    for (const p of fallbackPool) {
      if (picked.length >= limit) break;
      pushPartner(p, p.isFlagship ? 'flagship-hub' : 'regional-nearest');
    }
  }

  return picked;
}

/**
 * Returns the exact Certified Partner subset and verified pincode directory for each City Hub.
 */
export function getPartnersForCity(citySlug: string): {
  partners: CertifiedPartner[];
  pincodes: string[];
} {
  const slug = citySlug.toLowerCase();
  let partners: CertifiedPartner[];

  switch (slug) {
    case 'navi-mumbai':
      partners = MASTER_PARTNERS.filter((p) => p.regionGroup === 'navi-mumbai');
      break;
    case 'mumbai':
      partners = MASTER_PARTNERS.filter((p) => p.regionGroup === 'mumbai');
      break;
    case 'thane':
      partners = MASTER_PARTNERS.filter((p) => p.regionGroup === 'thane');
      break;
    case 'pune':
      partners = MASTER_PARTNERS.filter((p) => p.regionGroup === 'pune');
      break;
    case 'panvel':
      partners = MASTER_PARTNERS.filter(
        (p) =>
          p.regionGroup === 'navi-mumbai' ||
          p.regionGroup === 'raigad'
      );
      break;
    case 'kalyan-dombivli':
      partners = MASTER_PARTNERS.filter(
        (p) =>
          p.regionGroup === 'thane' &&
          /kalyan|ambernath|badlapur|thane/i.test(`${p.locality} ${p.address}`)
      );
      break;
    case 'mira-bhayandar':
      partners = MASTER_PARTNERS.filter(
        (p) =>
          /mira road|mira[- ]bhayandar|bhayandar|vasai|virar|dahisar|borivali|kasarvadavali/i.test(
            `${p.locality} ${p.address}`
          )
      );
      break;
    case 'pimpri-chinchwad':
      partners = MASTER_PARTNERS.filter(
        (p) =>
          p.regionGroup === 'pune' &&
          /pimpri|chinchwad|pimple saudagar|wakad|dange chowk|bhosari|baner|aundh/i.test(
            `${p.locality} ${p.address}`
          )
      );
      break;
    case 'raigad':
      partners = MASTER_PARTNERS.filter(
        (p) =>
          p.regionGroup === 'raigad' ||
          /panvel|kalamboli|kharghar/i.test(p.locality)
      );
      break;
    default:
      partners = MASTER_PARTNERS;
  }

  const pincodes = Array.from(new Set(partners.map((p) => p.pincode)));
  return { partners, pincodes };
}
