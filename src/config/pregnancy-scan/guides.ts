import type { PregnancyGuideContent } from './types';
import { PREGNANCY_IMAGES } from './data';

export const STATIC_PREGNANCY_GUIDES: PregnancyGuideContent[] = [
  {
    slug: 'nt-scan-vs-level-2-anomaly-scan-vs-growth-doppler-bpp',
    keyword: 'NT Scan vs Level 2 Anomaly Scan vs Growth, Doppler & BPP',
    metaTitle: 'NT Scan vs Level 2 Anomaly vs Growth Doppler BPP Guide',
    metaDescription:
      'Compare NT Scan (11–13+6w) vs Level 2 Anomaly Scan (18–22w) vs Growth + Doppler + BPP (28–40w) across 14 clinical dimensions: timing, purpose, prep, TAT & cost in India.',
    h1: 'NT Scan vs Level 2 Anomaly Scan vs Growth, Doppler & BPP',
    heroSubtitle:
      'Trimester-by-trimester prenatal ultrasound guide explaining the exact gestational window, clinical goal, Doppler protocol, PCPNDT rules, and India tariff for each pregnancy scan.',
    eyebrow: 'Prenatal Ultrasound Comparison · India 2026',
    quickAnswer:
      'The NT Scan (11w 0d–13w 6d, ₹2,200+) screens chromosomal risk (Nuchal Translucency, nasal bone & CRL dating). The Level 2 Anomaly Scan (18–22w, ₹2,800+) performs a head-to-toe organ morphology survey of the brain, spine, heart, kidneys, and limbs. Growth + Fetal Doppler + BPP (28–40w, ₹3,400+ bundle) tracks fetal weight centiles, placental blood flow, amniotic fluid, and Manning 8/8 wellbeing ahead of delivery.',
    heroImage: PREGNANCY_IMAGES.anomalyConsult,
    heroImageAlt:
      'Comparing NT Scan, Level 2 Anomaly Scan, and Third-Trimester Growth Doppler BPP at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Ideal Gestational Window',
        ntDating: '6–10w (Viability/Dating) · 11w 0d–13w 6d (NT)',
        level2Anomaly: '18–22 Weeks (Sweet Spot: 19–21 Weeks)',
        growthDopplerBpp: '28–32w & 35–37w (or weekly if high-risk)',
      },
      {
        dimension: 'Primary Clinical Objective',
        ntDating: 'Confirm viability, lock EDD & screen chromosomal risk',
        level2Anomaly: 'Head-to-toe structural organ & soft-marker audit',
        growthDopplerBpp: 'Track weight velocity, oxygenation & delivery safety',
      },
      {
        dimension: 'Key Measurements Recorded',
        ntDating: 'CRL (45–84 mm), FHR, NT (mm), nasal bone, chorionicity',
        level2Anomaly: '25+ ISUOG planes: CNS, face, spine, 4CH/outflows, kidneys',
        growthDopplerBpp: 'BPD/HC/AC/FL EFW, AFI/SDP, UA/MCA/CPR PI & BPP 8/8',
      },
      {
        dimension: 'Guideline Standard Used',
        ntDating: 'FMF UK (11–13+6w) & SRU Early Pregnancy Criteria',
        level2Anomaly: 'ISUOG / AIUM Level 2 Mid-Trimester Standard',
        growthDopplerBpp: 'Hadlock / Intergrowth-21st / ISUOG / Manning',
      },
      {
        dimension: 'Paired Blood / Lab Tests',
        ntDating: 'Dual Marker (PAPP-A + free β-hCG) or NIPT cfDNA',
        level2Anomaly: 'Correlates with prior Dual / Quad Marker & NIPT',
        growthDopplerBpp: 'GDM glucose profile, BP chart & Rh antibody titer',
      },
      {
        dimension: 'Color Doppler Assessment',
        ntDating: 'Optional Ductus Venosus & Uterine Artery PI',
        level2Anomaly: 'Included for cardiac outflows & uterine PI',
        growthDopplerBpp: 'Included (UA, MCA, CPR, Ductus Venosus as needed)',
      },
      {
        dimension: 'Ionizing Radiation Exposure',
        ntDating: 'Zero ionizing radiation (ALARA fetal presets)',
        level2Anomaly: 'Zero ionizing radiation (ALARA fetal presets)',
        growthDopplerBpp: 'Zero ionizing radiation (ALARA fetal presets)',
      },
      {
        dimension: 'Fasting Requirement',
        ntDating: 'None — eat a normal light meal before arrival',
        level2Anomaly: 'None — light snack supports helpful baby motion',
        growthDopplerBpp: 'None — eat 1–2h prior so baby is active for BPP',
      },
      {
        dimension: 'Urinary Bladder Preparation',
        ntDating: 'Lightly full (abdominal) or empty (if TVS early)',
        level2Anomaly: 'Normal comfort (empty if TVS cervical check added)',
        growthDopplerBpp: 'Normal comfort — no full bladder required',
      },
      {
        dimension: 'Mandatory PCPNDT Documents',
        ntDating: 'Original photo ID + signed OB/GYN slip (Form F)',
        level2Anomaly: 'Original photo ID + signed OB/GYN slip (Form F)',
        growthDopplerBpp: 'Original photo ID + signed OB/GYN slip (Form F)',
      },
      {
        dimension: 'Fetal Sex Determination',
        ntDating: 'Strictly prohibited & never disclosed (PCPNDT)',
        level2Anomaly: 'Strictly prohibited & never disclosed (PCPNDT)',
        growthDopplerBpp: 'Strictly prohibited & never disclosed (PCPNDT)',
      },
      {
        dimension: 'Typical Scan Duration',
        ntDating: '15–30 minutes',
        level2Anomaly: '30–45 minutes',
        growthDopplerBpp: '25–40 minutes (30 min timed BPP window)',
      },
      {
        dimension: 'MD Report Turnaround (TAT)',
        ntDating: '20–45 minutes (print + WhatsApp PDF)',
        level2Anomaly: '30–45 minutes (print + WhatsApp PDF)',
        growthDopplerBpp: '20–45 minutes (urgent OB/GYN call if flagged)',
      },
      {
        dimension: 'Indicative Cost at Henotic',
        ntDating: '₹1,400–₹2,200 (NT + Uterine Doppler ₹2,200)',
        level2Anomaly: '₹2,800 – ₹4,200 (Package tariff ₹2,800)',
        growthDopplerBpp: '₹1,800+ (Growth + Doppler + BPP Triad ₹3,400)',
      },
    ],
    decisionCards: [
      {
        id: 'early-nt',
        title: 'First Trimester (6–13+6 Weeks)',
        badge: 'Lock EDD & Screen NT',
        recommended: 'NT Scan (FMF UK Protocol)',
        href: '/services/pregnancy-fetal-medicine/nt-scan',
        ctaLabel: 'Explore NT Scan (₹2,200)',
        reason:
          'Strictly timed between 11w 0d and 13w 6d (CRL 45–84 mm) to measure Nuchal Translucency, nasal bone, and preeclampsia uterine PI.',
      },
      {
        id: 'level2-anomaly',
        title: 'Mid-Trimester (18–22 Weeks)',
        badge: '25+ ISUOG Views',
        recommended: 'Anomaly & Level 2 Scan',
        href: '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
        ctaLabel: 'Explore Level 2 Anomaly (₹2,800)',
        reason:
          'Head-to-toe organ survey of fetal brain, face, spine, heart chambers/outflows, kidneys, limbs, placenta, and optional cervical length.',
      },
      {
        id: 'fetal-echo',
        title: 'Cardiac Audit (22–28 Weeks)',
        badge: 'Diabetes / IVF / CHD',
        recommended: 'Fetal Echocardiography',
        href: '/services/pregnancy-fetal-medicine/fetal-echocardiography',
        ctaLabel: 'Explore Fetal Echo (₹3,500)',
        reason:
          'Deep-dive evaluation of fetal heart valves, arches, pulmonary veins, and M-mode rhythm beyond standard Level 2 cardiac screening.',
      },
      {
        id: 'growth-doppler-bpp',
        title: 'Third Trimester (28–40 Weeks)',
        badge: 'EFW + CPR + BPP 8/8',
        recommended: 'Growth, Doppler & BPP Triad',
        href: '/services/pregnancy-fetal-medicine/fetal-doppler-study',
        ctaLabel: 'Explore Doppler & Growth (₹3,400)',
        reason:
          'Verifies healthy baby weight velocity, amniotic fluid balance, placental blood flow, and acute oxygenation before delivery.',
      },
    ],
    faqs: [
      {
        question: 'Can I skip the NT Scan if I already did a Level 2 Anomaly Scan?',
        answer:
          'No — they serve distinct diagnostic purposes. The NT Scan (11w 0d–13w 6d) screens early chromosomal markers and locks your exact EDD; the Level 2 Anomaly Scan (18–22w) evaluates mature organ anatomy.',
      },
      {
        question: 'Why must the NT Scan happen strictly between 11w 0d and 13w 6d?',
        answer:
          'FMF UK reference charts are validated exclusively for CRL 45–84 mm. After 14 weeks, normal lymphatic maturation alters the neck fluid measurement, reducing chromosomal screening accuracy.',
      },
      {
        question: 'Do I need a Fetal Echo if my Level 2 Anomaly Scan is normal?',
        answer:
          'Not in every low-risk pregnancy. However, specialists advise Fetal Echocardiography (22–28w) for maternal diabetes, IVF/ICSI, twins, elevated NT (>3.5 mm), family history of CHD, or autoimmune antibodies.',
      },
      {
        question: 'What is the difference between a Growth Scan, Fetal Doppler, and BPP?',
        answer:
          'A Growth Scan measures size/weight centiles and fluid; Fetal Doppler checks placental blood flow (UA, MCA, CPR); BPP scores 4 acute wellbeing behaviors (breathing, movement, tone, fluid) out of 8.',
      },
      {
        question: 'Can I combine Growth + Doppler + BPP in one appointment?',
        answer:
          'Yes — our combined third-trimester Growth + Fetal Doppler + BPP package (₹3,400, MRP ₹5,000) covers all three assessments in one unhurried visit with MD-signed reporting in 30–45 minutes.',
      },
      {
        question: 'Are all three scans safe and PCPNDT compliant?',
        answer:
          'Yes. All prenatal ultrasounds use zero ionizing radiation under ALARA limits and strictly enforce PCPNDT Form F documentation with zero sex determination.',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

const GUIDE_MAP = new Map(STATIC_PREGNANCY_GUIDES.map((g) => [g.slug, g]));

export function getPregnancyGuideBySlug(slug: string): PregnancyGuideContent | undefined {
  return GUIDE_MAP.get(slug.toLowerCase());
}
