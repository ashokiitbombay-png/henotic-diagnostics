export interface MultilingualSearchAlias {
  terms: string[];
  canonicalQuery: string;
  label: string;
  subtitle: string;
  url: string;
  category: string;
}

/**
 * Maps common Hindi, Marathi, and colloquial Indian patient terms to canonical
 * diagnostic services and `/tools` interactive utilities.
 */
export const MULTILINGUAL_SEARCH_ALIASES: MultilingualSearchAlias[] = [
  {
    terms: ['मधुमेह', 'शुगर', 'sugar', 'diabetes', 'hba1c', 'रक्त शर्करा', 'साखर'],
    canonicalQuery: 'hba1c diabetes',
    label: 'Diabetes / HbA1c & eAG Calculator',
    subtitle: 'Check HbA1c average glucose & book diabetes screening',
    url: '/tools?tab=calculators&calc=hba1c',
    category: 'Clinical Tool',
  },
  {
    terms: ['थायरॉइड', 'थायरॉईड', 'thyroid', 'tsh', 't3', 't4'],
    canonicalQuery: 'thyroid profile',
    label: 'Thyroid Profile (T3, T4, TSH)',
    subtitle: 'Home blood sample collection across MMR & Pune',
    url: '/services/pathology-lab-tests/thyroid-profile',
    category: 'Pathology',
  },
  {
    terms: ['सोनोग्राफी', 'अल्ट्रासाउंड', 'गर्भधारणा', 'गर्भवती', 'sonography', 'usg', 'pregnancy scan'],
    canonicalQuery: 'ultrasound pregnancy',
    label: 'Ultrasound & Pregnancy Sonography',
    subtitle: 'PC-PNDT certified NT, Anomaly & 3D/4D fetal scans',
    url: '/services/ultrasound-sonography/ultrasound-scan',
    category: 'Imaging',
  },
  {
    terms: ['पाठदुखी', 'कमर दर्द', 'पाठीचे दुखणे', 'slip disc', 'sciatica', 'spine pain', 'back pain'],
    canonicalQuery: 'back pain mri spine',
    label: 'Back Pain & Spine MRI Matcher',
    subtitle: 'Match spine symptoms to 3.0T MRI Spine & CT tests',
    url: '/tools?tab=symptoms&q=back%20pain',
    category: 'Symptom Tool',
  },
  {
    terms: ['छाती दुखना', 'छातीत दुखणे', 'सीने में दर्द', 'हार्ट', 'हृदय', 'chest pain', 'ecg', '2d echo'],
    canonicalQuery: 'chest pain cardiac echo ecg',
    label: 'Cardiac Symptoms & Echo / ECG Guide',
    subtitle: 'Check urgent cardiac guidance & diagnostic tests',
    url: '/tools?tab=symptoms&q=chest%20pain',
    category: 'Symptom Tool',
  },
  {
    terms: ['फैटी लिवर', 'लिवर', 'यकृत', 'फॅटी लिव्हर', 'fibroscan', 'fib-4', 'fib4', 'liver stiffness'],
    canonicalQuery: 'liver fibroscan fib-4',
    label: 'FIB-4 Liver Fibrosis Calculator & FibroScan®',
    subtitle: 'Estimate liver fibrosis risk & book non-invasive FibroScan',
    url: '/tools?tab=calculators&calc=fib4',
    category: 'Clinical Tool',
  },
  {
    terms: ['हाडांची तपासणी', 'हड्डी की जांच', 'हड्डी', 'osteoporosis', 'bone density', 'dexa', 'bmd'],
    canonicalQuery: 'dexa bone density',
    label: 'DEXA Bone Mineral Density (BMD) Scan',
    subtitle: 'Evaluate bone strength & fracture risk',
    url: '/services/bone-health/dexa-bone-scan',
    category: 'Imaging',
  },
  {
    terms: ['किडनी', 'गुर्दा', 'creatinine', 'egfr', 'gfr', 'contrast safety', 'ckd'],
    canonicalQuery: 'egfr kidney creatinine contrast',
    label: 'CKD-EPI 2021 eGFR & Contrast Safety Calculator',
    subtitle: 'Verify kidney filtration before contrast MRI/CT scans',
    url: '/tools?tab=calculators&calc=egfr',
    category: 'Clinical Tool',
  },
  {
    terms: ['bmi', 'मोटापा', 'वजन', 'obesity', 'waist', 'asian indian bmi'],
    canonicalQuery: 'bmi asian indian',
    label: 'Asian-Indian BMI & Metabolic Risk Calculator',
    subtitle: 'WHO Asia-Pacific cutoffs with waist-to-height ratio',
    url: '/tools?tab=calculators&calc=bmi',
    category: 'Clinical Tool',
  },
  {
    terms: ['fasting', 'prep', 'preparation', 'उपवास', 'तैयारी', 'तयारी', 'empty stomach', 'खाली पेट'],
    canonicalQuery: 'fasting preparation checklist',
    label: 'Fasting & Test Preparation Checklist',
    subtitle: 'Time-stamped cutoff calculator with WhatsApp & print export',
    url: '/tools?tab=prep',
    category: 'Clinical Tool',
  },
  {
    terms: ['nearest center', 'near me', 'pincode', 'pin code', 'नजदीकी सेंटर', 'जवळचे केंद्र', 'gps'],
    canonicalQuery: 'nearest diagnostic center pincode',
    label: 'Nearest NABL Center & PIN Finder',
    subtitle: 'Distance, drive time & home-collection coverage lookup',
    url: '/tools?tab=centers',
    category: 'Center Finder',
  },
  {
    terms: ['कैंसर', 'कर्करोग', 'pet ct', 'pet scan', 'cancer screening'],
    canonicalQuery: 'pet ct scan cancer',
    label: 'PET-CT & Oncology Molecular Imaging',
    subtitle: 'AERB-certified whole-body PET-CT & liquid biopsy panels',
    url: '/services/pet-ct-scans/pet-ct',
    category: 'Imaging',
  },
];

/**
 * Matches Hindi, Marathi, and colloquial English search queries against clinical aliases.
 */
export function matchMultilingualAliases(rawQuery: string, limit = 5): MultilingualSearchAlias[] {
  const q = (rawQuery || '').trim().toLowerCase();
  if (!q) return [];

  const scored: Array<{ alias: MultilingualSearchAlias; score: number }> = [];
  for (const alias of MULTILINGUAL_SEARCH_ALIASES) {
    let bestScore = 0;
    for (const term of alias.terms) {
      const normalized = term.toLowerCase();
      if (normalized === q) {
        bestScore = Math.max(bestScore, 100);
      } else if (normalized.startsWith(q)) {
        bestScore = Math.max(bestScore, 80);
      } else if (normalized.includes(q) || q.includes(normalized)) {
        bestScore = Math.max(bestScore, 60);
      }
    }
    if (bestScore === 0 && alias.label.toLowerCase().includes(q)) {
      bestScore = 40;
    }
    if (bestScore > 0) {
      scored.push({ alias, score: bestScore });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.alias);
}
