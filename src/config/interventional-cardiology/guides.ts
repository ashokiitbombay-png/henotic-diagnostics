import { INTERVENTIONAL_IMAGES } from './data';
import type { InterventionalGuideContent } from './types';

export const INTERVENTIONAL_COMPARISON_GUIDE: InterventionalGuideContent = {
  slug: 'coronary-angioplasty-vs-stenting-vs-ffr-ivus-tavr-guide',
  keyword: 'Coronary Angioplasty vs Stenting vs FFR/IVUS vs TAVR Guide',
  metaTitle: 'Angioplasty vs Stenting vs FFR/IVUS vs TAVR Guide | Henotic',
  metaDescription:
    'Clinical guide comparing diagnostic angiography & FFR/iFR/IVUS vs coronary angioplasty/PCI/DES/CTO vs TAVR/TMVR/device closures vs IABP/Impella shock support.',
  h1: 'Coronary Angioplasty vs Stenting vs FFR/IVUS vs TAVR — Clinical Decision Guide',
  heroSubtitle:
    'Understand which interventional cardiology procedure matches your symptoms, angiogram findings, calcium burden, valve disease, or emergency hemodynamic status.',
  eyebrow: 'DM Cardiology Decision Guide · Evidence-Based Pathways',
  quickAnswer:
    'Diagnostic angiography maps blockages; FFR (≤0.80) and iFR (≤0.89) prove whether borderline lesions need a stent; IVUS and OCT guide precise stent sizing and calcium modification (Rotablation/IVL); coronary angioplasty + Drug-Eluting Stenting opens critical blockages; structural procedures (TAVR, TMVR, LAAC, ASD/PFO/VSD/PDA) repair valves or heart defects without open surgery; and IABP/Impella support the heart in cardiogenic shock.',
  heroImage: INTERVENTIONAL_IMAGES.facilityAdvancedLab,
  heroImageAlt: 'Digital flat-panel interventional cardiology cath lab comparison guide',
  comparisonRows: [
    {
      dimension: 'Primary Clinical Goal',
      angiographyFfr: 'Diagnose anatomy & verify ischemia',
      pciStenting: 'Open blocked arteries & implant DES',
      structural: 'Replace/repair valves or close septal holes',
      mcs: 'Stabilize blood pressure & cardiac output',
    },
    {
      dimension: 'Key Procedures',
      angiographyFfr: 'CAG, FFR, iFR, IVUS, OCT',
      pciStenting: 'PTCA, DES, CTO, Bifurcation, Rotablation, IVL',
      structural: 'TAVR, TMVR, LAAC, ASD, PFO, VSD, PDA, BMV',
      mcs: 'IABP Counterpulsation, Impella pLVAD',
    },
    {
      dimension: 'Vascular Access',
      angiographyFfr: 'Right Wrist (Transradial) First',
      pciStenting: 'Transradial / Femoral (Complex CTO)',
      structural: 'Femoral Artery or Vein',
      mcs: 'Large-Bore Femoral / Axillary',
    },
    {
      dimension: 'Anaesthesia',
      angiographyFfr: 'Local Numbing + Mild Sedation',
      pciStenting: 'Local Numbing + Mild Sedation',
      structural: 'Conscious Sedation or GA',
      mcs: 'ICU Analgesia / GA (STAT)',
    },
    {
      dimension: 'Typical Lab Time',
      angiographyFfr: '20–55 minutes',
      pciStenting: '45–150 minutes',
      structural: '45–150 minutes',
      mcs: '20–45 minutes',
    },
    {
      dimension: 'Hospital Stay',
      angiographyFfr: '4–6 hr Day-Care',
      pciStenting: '24–48 hr CCU',
      structural: '24–72 hr CCU / Ward',
      mcs: 'Continuous ICU Telemetry',
    },
    {
      dimension: 'Contrast Dye Needed',
      angiographyFfr: 'Low / Iso-Osmolar',
      pciStenting: 'Moderate (Renal-Safe Protocols)',
      structural: 'Low (Echo / 3D TEE Guided)',
      mcs: 'None (IABP) / Minimal (Impella)',
    },
    {
      dimension: 'Avoids Open-Heart Surgery',
      angiographyFfr: 'Yes (100% catheter-based)',
      pciStenting: 'Yes (vs CABG in eligible cases)',
      structural: 'Yes (vs sternotomy)',
      mcs: 'Yes (percutaneous support)',
    },
    {
      dimension: 'Indicative Tariff Range',
      angiographyFfr: '₹40,000 – ₹1,85,000',
      pciStenting: '₹1,90,000 – ₹2,85,000',
      structural: '₹90,000* – ₹5,00,000',
      mcs: '₹1,35,000 – ₹4,95,000',
    },
  ],
  decisionCards: [
    {
      id: 'angio-ffr',
      badge: 'Diagnostic First',
      title: 'Abnormal TMT / Echo or Borderline Blockage',
      recommended: 'Transradial Angiography + FFR / iFR',
      reason:
        'Objective pressure-wire ischemia testing avoids unnecessary stenting when narrowing is 50–69%.',
      href: '/services/cardiology/interventional-cardiology/coronary-ffr',
      ctaLabel: 'Explore Coronary FFR',
    },
    {
      id: 'pci-des',
      badge: 'Blocked Artery',
      title: 'Severe Narrowing (≥70%) or Calcified Vessel',
      recommended: 'Angioplasty + DES (or Rotablation / IVL)',
      reason:
        'Restores TIMI-3 flow immediately; IVUS/OCT + calcium modification ensure durable stent expansion.',
      href: '/services/cardiology/interventional-cardiology/coronary-angioplasty',
      ctaLabel: 'Explore Coronary Angioplasty',
    },
    {
      id: 'structural',
      badge: 'Valve / Defect',
      title: 'Aortic/Mitral Disease or Septal Hole',
      recommended: 'TAVR / TMVR / BMV / Device Closure',
      reason:
        'Catheter-based valve repair or septal occlusion eliminates sternotomy in eligible patients.',
      href: '/services/cardiology/interventional-cardiology/transcatheter-aortic-valve-replacement',
      ctaLabel: 'Explore TAVR / Structural',
    },
    {
      id: 'mcs',
      badge: 'High-Risk / Shock',
      title: 'Low Ejection Fraction or Cardiogenic Shock',
      recommended: 'IABP / Impella Protected PCI',
      reason:
        'Continuous mechanical output maintains vital organ perfusion during complex life-saving PCI.',
      href: '/services/cardiology/interventional-cardiology/impella-device-insertion',
      ctaLabel: 'Explore Impella Support',
    },
  ],
  sections: [
    {
      heading: 'Why Physiology (FFR/iFR) and Intravascular Imaging (IVUS/OCT) Matter',
      body: 'Visual angiography alone shows only a 2D silhouette of the lumen. Combining FFR (≤0.80) or adenosine-free iFR (≤0.89) proves whether a lesion actually deprives heart muscle of blood, while IVUS and 10-micron OCT visualize plaque calcium, true vessel diameter, and optimal stent strut expansion — cutting long-term restenosis and stent thrombosis rates dramatically.',
    },
    {
      heading: 'Choosing Between Rotablation and Intravascular Lithotripsy (IVL)',
      body: 'Heavy coronary calcium prevents standard balloons from opening stents fully. Rotational Atherectomy uses a diamond-tipped micro-burr to sand uncrossable luminal calcium, whereas Shockwave IVL emits gentle sonic pressure waves to fracture both superficial and deep concentric calcium rings. Senior operators frequently pair them with IVUS/OCT for complete vessel preparation.',
    },
    {
      heading: 'Heart-Team Planning for Complex PCI vs CABG & Structural Interventions',
      body: 'Multivessel disease in diabetics, Left Main bifurcation stenosis, severe aortic stenosis (TAVR vs SAVR), and complex congenital shunts are reviewed jointly by interventional cardiologists, cardiac imaging specialists, and cardiothoracic surgeons so every patient receives the safest evidence-based option.',
    },
  ],
  faqs: [
    {
      question: 'What is the difference between angioplasty and stenting?',
      answer:
        'Angioplasty (PTCA) uses a tiny balloon to push plaque open and widen the artery. Stenting places a permanent metal mesh scaffold (usually a Drug-Eluting Stent) during the same procedure so the widened artery stays open long-term.',
    },
    {
      question: 'Can FFR avoid an unnecessary stent?',
      answer:
        'Yes. International trials confirm that deferring stents in borderline blockages with FFR > 0.80 (or iFR > 0.89) delivers equal or better outcomes using medications alone.',
    },
    {
      question: 'When is IVUS preferred over OCT?',
      answer:
        'IVUS penetrates deeper into large vessels like the Left Main artery and requires zero contrast dye (ideal for CKD). OCT offers 10× higher resolution (10 microns) for plaque rupture, thrombus, and post-PCI strut apposition.',
    },
    {
      question: 'Who is eligible for TAVR instead of open-heart aortic valve surgery?',
      answer:
        'TAVR is approved for severe symptomatic aortic stenosis across high-, intermediate-, and selected low-surgical-risk patients after Heart-Team CT annulus sizing and femoral access verification.',
    },
    {
      question: 'Do ASD, PFO, VSD, or PDA closures require open-heart surgery?',
      answer:
        'Most secundum ASDs, PFOs, PDAs, and selected muscular/perimembranous VSDs can be closed non-surgically via femoral catheterization using self-expanding nitinol occluders under echo/TEE guidance.',
    },
    {
      question: 'When is IABP or Impella used during angioplasty?',
      answer:
        'Both devices stabilize blood pressure and organ perfusion in cardiogenic shock, massive heart attacks, or extremely high-risk protected PCI when the heart’s pumping function (LVEF) is severely depressed.',
    },
  ],
  lastReviewed: '2026-12-27',
};

export const STATIC_INTERVENTIONAL_GUIDES: InterventionalGuideContent[] = [
  INTERVENTIONAL_COMPARISON_GUIDE,
];

export function getInterventionalGuideBySlug(slug: string): InterventionalGuideContent | undefined {
  return STATIC_INTERVENTIONAL_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
