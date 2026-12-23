import type { NiptGuideContent } from './types';

export const STATIC_NIPT_GUIDES: NiptGuideContent[] = [
  {
    slug: 'nipt-vs-double-marker-vs-amniocentesis',
    keyword: 'NIPT vs Double Marker vs Amniocentesis',
    metaTitle: 'NIPT vs Double Marker vs Amniocentesis | Comparison Guide',
    metaDescription:
      'Compare NIPT (cfDNA blood test, >99% T21 sensitivity) vs Double Marker + NT scan vs Amniocentesis/CVS across gestational week, accuracy, fetal risk & India pricing.',
    h1: 'NIPT vs Double Marker vs Amniocentesis: Complete Prenatal Testing Guide',
    heroSubtitle:
      'Evidence-based comparison of cell-free fetal DNA screening (NIPT), first-trimester serum Double Marker with NT scan, and diagnostic Amniocentesis / CVS.',
    eyebrow: 'Clinical Prenatal Genetics Comparison · India 2026',
    quickAnswer:
      'NIPT analyzes placental cell-free DNA (cfDNA) in maternal blood from 10+ weeks with >99% Down syndrome (Trisomy 21) sensitivity and zero miscarriage risk, far outperforming Double Marker (~80–85% detection, 5% false positives). Neither is diagnostic; a high-risk NIPT result must always be confirmed by invasive Amniocentesis (15–20 weeks) or CVS (11–14 weeks).',
    heroImage:
      'https://cdn.henoticdiagnostics.com/NIPT/reception-molecular-genetic-testing-laboratory-henotic-diagnostics.webp',
    heroImageAlt:
      'NIPT vs Double Marker vs Amniocentesis comparison at Henotic Diagnostics Molecular Genetics Lab',
    comparisonRows: [
      {
        dimension: 'Clinical Purpose',
        nipt: 'High-sensitivity non-invasive chromosomal screening',
        doubleMarker: 'Routine biochemical risk calculation screening',
        amniocentesis: 'Definitive diagnostic confirmation (karyotype / microarray / WES)',
      },
      {
        dimension: 'Recommended Gestation',
        nipt: '10+ weeks onwards (anytime through term)',
        doubleMarker: '11 weeks to 13 weeks 6 days (paired with NT scan)',
        amniocentesis: 'Amniocentesis: 15–20 weeks · CVS: 11–14 weeks',
      },
      {
        dimension: 'Sample Collected',
        nipt: '10 mL maternal arm blood (Streck cfDNA BCT)',
        doubleMarker: 'Maternal venous blood (PAPP-A & free beta-hCG) + USG NT',
        amniocentesis: 'Amniotic fluid (needle) or placental chorionic villi (CVS)',
      },
      {
        dimension: 'Procedure-Related Miscarriage Risk',
        nipt: 'Zero (0%) — completely non-invasive',
        doubleMarker: 'Zero (0%) — completely non-invasive',
        amniocentesis: 'Low (~0.1%–0.3% at experienced fetal medicine centres)',
      },
      {
        dimension: 'Trisomy 21 (Down Syndrome) Sensitivity',
        nipt: '>99% (singleton pregnancies)',
        doubleMarker: '~80%–85% (with combined NT measurement)',
        amniocentesis: '>99.9% diagnostic accuracy',
      },
      {
        dimension: 'False-Positive Rate (T21)',
        nipt: '<0.1% (dramatically lowers unnecessary amnio)',
        doubleMarker: '~3%–5% (frequent intermediate/false alarms)',
        amniocentesis: 'Virtually 0%',
      },
      {
        dimension: 'Trisomy 18 & 13 Coverage',
        nipt: 'Included on all panels (Basic, Comp & Advanced)',
        doubleMarker: 'Limited risk ratio for T18/T13',
        amniocentesis: 'Full chromosomal coverage (all 23 pairs)',
      },
      {
        dimension: 'Microdeletions & Genome-Wide CNVs',
        nipt: 'Selected 8 syndromes (Adv) / genome-wide CNVs (Comp)',
        doubleMarker: 'Not detected',
        amniocentesis: 'Comprehensive with Chromosomal Microarray (CMA)',
      },
      {
        dimension: 'Twin & IVF Pregnancy Support',
        nipt: 'Yes (T21/18/13 validated; twin/donor egg rules noted)',
        doubleMarker: 'Reduced accuracy in twins & IVF pregnancies',
        amniocentesis: 'Diagnostic per fetus (separate sampling)',
      },
      {
        dimension: 'Pre-Test Fasting / Prep',
        nipt: 'No fasting required; recent USG dating report helpful',
        doubleMarker: 'No fasting required; accurate CRL/NT scan mandatory',
        amniocentesis: 'Fetal medicine counselling, PCPNDT Form F & blood group check',
      },
      {
        dimension: 'Report Turnaround Time',
        nipt: '7–10 days (NGS & MD Molecular Genetics review)',
        doubleMarker: '24–48 hours',
        amniocentesis: 'QF-PCR: 3–5 days · Karyotype / CMA: 14–21 days',
      },
      {
        dimension: 'Action After High-Risk Result',
        nipt: 'Genetic counselling + confirmatory Amniocentesis / CVS',
        doubleMarker: 'Reflex to NIPT (intermediate) or CVS/Amnio (very high risk)',
        amniocentesis: 'Direct obstetric & clinical genetics management',
      },
      {
        dimension: 'PCPNDT Sex-Disclosure Compliance',
        nipt: 'Strictly no fetal sex disclosure (Govt. of India PCPNDT Act)',
        doubleMarker: 'Not applicable (biochemical markers)',
        amniocentesis: 'Strictly medical indication only under PCPNDT Act',
      },
      {
        dimension: 'Indicative India Pricing (Henotic)',
        nipt: '₹10,000 (Basic) · ₹12,500 (Comp) · ₹15,000 (Advanced)',
        doubleMarker: '₹1,800–₹3,500 (often combined with NT/NB scan)',
        amniocentesis: 'Procedure + lab assay (advised by Fetal Medicine specialist)',
      },
    ],
    decisionCards: [
      {
        id: 'nipt-basic',
        badge: 'Best After Intermediate Double Marker',
        title: 'NIPT Basic Trisomy Screening',
        priceTag: '₹10,000',
        bestFor: [
          'Follow-up after borderline Double/Quadruple Marker risk',
          'Down (T21), Edwards (T18) & Patau (T13) screening',
          'Zero-risk blood draw from 10+ weeks with 7–10 day PDF',
        ],
        href: '/services/prenatal-testing/nipt-basic-trisomy-screening',
        ctaLabel: 'Explore Basic NIPT',
        accentClass: 'bg-violet-50/70 border-violet-200',
      },
      {
        id: 'nipt-comp',
        badge: 'Most Popular Overall',
        title: 'Comprehensive Genome-Wide NIPT',
        priceTag: '₹12,500',
        bestFor: [
          '9 screening categories across chromosomes 1–22',
          'Adds rare autosomal trisomies, segmental CNVs & triploidy',
          'Recommended for maternal age 35+ or prior history',
        ],
        href: '/services/prenatal-testing/comprehensive-nipt-genome-wide',
        ctaLabel: 'Explore Genome-Wide NIPT',
        accentClass: 'bg-emerald-50/70 border-emerald-200',
      },
      {
        id: 'nipt-adv',
        badge: 'Expanded Microdeletions',
        title: 'Advanced NIPT Microdeletion Panel',
        priceTag: '₹15,000',
        bestFor: [
          'Basic + Comprehensive + 8 high-impact microdeletions',
          'Includes DiGeorge (22q11.2), Cri-du-chat & Williams',
          'Ideal for couples seeking maximal non-invasive depth',
        ],
        href: '/services/prenatal-testing/advanced-nipt-microdeletion-panel',
        ctaLabel: 'Explore Advanced NIPT',
        accentClass: 'bg-pink-50/70 border-pink-200',
      },
      {
        id: 'nipt-twin-ivf',
        badge: 'Twins & Assisted Conception',
        title: 'Twin & IVF Pregnancy NIPT',
        priceTag: 'From ₹10,000',
        bestFor: [
          'Validated T21/18/13 screening in dichorionic/monochorionic twins',
          'IVF, ICSI & donor-egg biochemical interference avoidance',
          'Free doorstep maternal blood draw with OB-friendly PDF',
        ],
        href: '/services/prenatal-testing/nipt-twin-ivf-screening',
        ctaLabel: 'Explore Twin & IVF NIPT',
        accentClass: 'bg-indigo-50/70 border-indigo-200',
      },
    ],
    sections: [
      {
        heading: 'Why Clinicians Reflex Intermediate Double Marker Results to NIPT',
        body: 'First-trimester Double Marker (PAPP-A and free beta-hCG) combined with Nuchal Translucency (NT) ultrasound remains a valuable, affordable screening baseline—especially for structural anomalies and preeclampsia risk. However, biochemical screening carries a 3%–5% false-positive rate and misses roughly 15% of Down syndrome pregnancies. Ordering NIPT after a borderline Double or Quadruple Marker result dramatically cuts false alarms while protecting the pregnancy from unnecessary invasive needle procedures.',
      },
      {
        heading: 'When You Should Proceed Directly to Amniocentesis or CVS',
        body: 'NIPT is a powerful screening test, not a substitute for definitive diagnosis. If first- or second-trimester ultrasound detects major structural fetal anomalies (such as increased NT ≥ 3.5 mm, cardiac defects, hydrops, or skeletal abnormalities), or if NIPT returns a High-Risk result, fetal medicine guidelines recommend confirmatory Amniocentesis (15–20 weeks) or CVS (11–14 weeks) paired with Chromosomal Microarray (CMA) or Prenatal Whole Exome Sequencing (WES).',
      },
      {
        heading: 'Pre-Test Checklist, Streck cfDNA Collection & PCPNDT Compliance in India',
        body: 'At Henotic Diagnostics, NIPT requires zero fasting and only 10 mL of maternal blood drawn into Streck Cell-Free DNA BCT stabilization tubes—preventing white-blood-cell DNA lysis during courier transport from Mumbai, Navi Mumbai, Thane, Pune, or Raigad. In strict compliance with India’s PCPNDT Act, fetal sex determination and disclosure are strictly prohibited and never reported.',
      },
    ],
    faqs: [
      {
        question: 'Can NIPT replace the NT/NB ultrasound scan?',
        answer:
          'No. NIPT evaluates chromosomal risk using placental cfDNA in maternal blood, whereas the 11–14 week NT/NB ultrasound evaluates physical fetal anatomy, placenta location, cervical length, and early structural markers. Both work together for complete prenatal care.',
      },
      {
        question: 'Should I do Double Marker first or go straight for NIPT?',
        answer:
          'Both approaches are accepted. Many obstetricians pair NT/NB ultrasound with NIPT directly from 10–12 weeks for >99% T21 sensitivity and fewer false positives, while others use Double Marker first and reflex intermediate-risk results (e.g. 1:50 to 1:1000) to NIPT.',
      },
      {
        question: 'If Double Marker is High Risk but NIPT is Low Risk, which one is more accurate?',
        answer:
          'For common autosomal trisomies (21, 18, 13), NIPT has significantly higher sensitivity (>99%) and specificity (>99.9%) than biochemical Double Marker (~80–85%). Always review the discrepancy with your obstetrician and check whether NT thickness or structural findings require diagnostic follow-up.',
      },
      {
        question: 'What happens if NIPT returns a "No-Call" or low fetal fraction result?',
        answer:
          'Low fetal fraction (typically <4%) can occur with early blood draws (<10 weeks), high maternal BMI, twins, or heparin therapy. Our lab coordinates a complimentary repeat blood draw or advises targeted ultrasound/diagnostic counselling with your doctor.',
      },
      {
        question: 'Does Henotic Diagnostics disclose baby gender on NIPT reports in India?',
        answer:
          'Never. In full compliance with the Government of India PCPNDT Act, prenatal sex determination and reporting of fetal sex are strictly prohibited across all NIPT Basic, Comprehensive, and Advanced panels.',
      },
      {
        question: 'How fast do NIPT results arrive after home sample pickup?',
        answer:
          'Expectant mothers across Mumbai, Navi Mumbai, Thane, Pune, and Raigad receive encrypted MD Molecular Genetics signed PDF reports via WhatsApp and email within 7–10 days of sample collection.',
      },
    ],
    lastReviewed: '2026-12-22',
  },
];

export function getStaticNiptGuide(slug: string): NiptGuideContent | undefined {
  return STATIC_NIPT_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
