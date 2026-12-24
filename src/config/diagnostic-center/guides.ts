import type { DiagnosticGuideContent } from './types';
import { DIAGNOSTIC_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/diagnostic-center-vs-pathology-lab-vs-radiology-center
 */
export const STATIC_DIAGNOSTIC_GUIDES: DiagnosticGuideContent[] = [
  {
    slug: 'diagnostic-center-vs-pathology-lab-vs-radiology-center',
    keyword: 'Diagnostic Center vs Pathology Lab vs Radiology Center',
    metaTitle: 'Diagnostic Center vs Pathology Lab vs Radiology | Henotic',
    metaDescription:
      'Compare a Multi-Specialty Diagnostic Center vs Automated Pathology Lab vs Radiology & Imaging Center across 14 dimensions: tests, imaging, home pickup, TAT, pricing & accreditation.',
    h1: 'Diagnostic Center vs Pathology Lab vs Radiology Center',
    heroSubtitle:
      'A 14-dimension clinical guide helping patients and physicians pick the exact diagnostic department — integrated hub, automated blood lab, or walk-in imaging wing.',
    eyebrow: 'Institutional Guide · 14 Dimensions · NABL, AERB & PCPNDT',
    quickAnswer:
      'Choose a Multi-Specialty Diagnostic Center when your doctor orders both blood tests and imaging scans in one visit. Choose an Automated Pathology Lab for blood, urine, hormone, biopsy, or 24/7 home-collection checkups. Choose a Radiology & Imaging Center for walk-in X-Ray, Ultrasound, Color Doppler, CT, MRI, DEXA, or guided biopsy.',
    heroImage: DIAGNOSTIC_IMAGES.mdBoard,
    heroImageAlt:
      'Multidisciplinary MD Radiologists and Pathologists comparing imaging and lab records at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Primary Clinical Scope',
        diagnosticCenter: 'Unified Radiology + Pathology + Cardiac + NGS',
        pathologyLab: 'Blood, Urine, Stool, Cytology, Biopsy & DNA',
        radiologyCenter: 'X-Ray, USG, Doppler, CT, MRI, DEXA & PET-CT',
      },
      {
        dimension: 'Sample / Exam Mode',
        diagnosticCenter: 'Hybrid: 24/7 home pickup + walk-in suites',
        pathologyLab: '24/7 home phlebotomy + walk-in lab draw',
        radiologyCenter: 'Strictly walk-in shielded/acoustic suites',
      },
      {
        dimension: '24/7 Home Blood Collection',
        diagnosticCenter: 'Yes — free with preventive packages',
        pathologyLab: 'Yes — sterile cold-chain doorstep pickup',
        radiologyCenter: 'Not applicable (imaging requires scanner)',
      },
      {
        dimension: 'MD Specialist Sign-Off',
        diagnosticCenter: 'Dual MD Radiologist & MD Pathologist board',
        pathologyLab: 'MMC-registered MD / DNB Pathologist',
        radiologyCenter: 'MMC-registered MD / DNB Radiologist',
      },
      {
        dimension: 'Digital Records & Archive',
        diagnosticCenter: 'Unified PACS + LIMS longitudinal trend record',
        pathologyLab: 'Barcode LIMS with smart color-coded PDFs',
        radiologyCenter: 'Encrypted DICOM / PACS prior comparison',
      },
      {
        dimension: 'Key Quality Accreditations',
        diagnosticCenter: 'NABL, ISO 15189, CAP-aligned, AERB & PCPNDT',
        pathologyLab: 'NABL / ISO 15189, Westgard QC & EQAS',
        radiologyCenter: 'AERB radiation safety & PCPNDT Form F',
      },
      {
        dimension: 'Best for Full-Body Checkups',
        diagnosticCenter: 'Best — Blood + ECG/Echo + USG in 1 visit',
        pathologyLab: 'Great for blood-only preventive panels',
        radiologyCenter: 'Imaging add-on (USG, X-Ray, DEXA, Echo)',
      },
      {
        dimension: 'Fasting Preparation',
        diagnosticCenter: '10–12h (blood) & 6–8h (abdomen USG) combined',
        pathologyLab: '10–12h only for Lipid / Sugar / Iron',
        radiologyCenter: 'Modality-specific (USG, contrast CT, MRI)',
      },
      {
        dimension: 'Critical-Value Escalation',
        diagnosticCenter: 'Direct call correlating lab + scan alerts',
        pathologyLab: 'Immediate physician call for critical values',
        radiologyCenter: 'Urgent alerts for DVT, stroke, ectopic, trauma',
      },
      {
        dimension: 'Typical Report Turnaround',
        diagnosticCenter: '20 min – same day (NGS 7–14 days)',
        pathologyLab: '4–8 hrs routine · 3–5d biopsy · 7–14d NGS',
        radiologyCenter: '20–45 min USG/Doppler · same-day CT/MRI',
      },
      {
        dimension: 'Structured Grading Systems',
        diagnosticCenter: 'Lab ref intervals + TI-RADS/BI-RADS/SRU',
        pathologyLab: 'Age/sex reference intervals & HPLC/IHC',
        radiologyCenter: 'ACR TI-RADS, BI-RADS, NASCET, ISUOG, FMF',
      },
      {
        dimension: 'Indicative Starting Tariff',
        diagnosticCenter: '₹1,999 blood · ₹4,999 blood + USG combo',
        pathologyLab: '₹150 routine · ₹1,999 80+ parameter profile',
        radiologyCenter: '₹450 X-Ray · ₹1,200+ USG · ₹4,500+ CT/MRI',
      },
      {
        dimension: 'Insurance & GST Billing',
        diagnosticCenter: 'Single unified GST invoice (Sec 80D eligible)',
        pathologyLab: 'Itemized GST invoice for reimbursements',
        radiologyCenter: 'Itemized GST invoice with diagnostic plates',
      },
      {
        dimension: 'Best Patient Fit',
        diagnosticCenter: 'Multi-test referrals, executives & families',
        pathologyLab: 'Routine bloods, chronic care & home draws',
        radiologyCenter: 'Pain, trauma, pregnancy, lumps & vascular scans',
      },
    ],
    decisionCards: [
      {
        id: 'card-dx-center',
        title: 'Multi-Specialty Diagnostic Center',
        badge: 'Most Complete · One Roof',
        recommended: 'Blood Tests + Scans Together',
        href: '/services/diagnostic-services/diagnostic-center',
        ctaLabel: 'Open Diagnostic Center',
        reason:
          'Ideal when your physician orders both pathology panels and ultrasound, X-Ray, CT, or MRI — complete everything under one roof with unified PACS + LIMS records.',
      },
      {
        id: 'card-path-lab',
        title: 'Automated Pathology Lab',
        badge: '24/7 Home Pickup · NABL',
        recommended: 'CBC, HbA1c, Thyroid & Checkups',
        href: '/services/diagnostic-services/pathology-lab',
        ctaLabel: 'Open Pathology Lab',
        reason:
          'Best for fasting blood checkups, diabetes/thyroid monitoring, fever panels, allergy IgE, and guided biopsy histopathology with gentle doorstep collection.',
      },
      {
        id: 'card-rad-center',
        title: 'Radiology & Imaging Center',
        badge: 'AERB & PCPNDT Certified',
        recommended: 'USG, Doppler, CT, MRI & Biopsy',
        href: '/services/diagnostic-services/radiology-center',
        ctaLabel: 'Open Radiology Center',
        reason:
          'Choose when you need acute fracture/chest X-Ray, abdominal or pelvic USG, urgent DVT Doppler, obstetric Form F scans, or subspecialty CT/MRI interpretation.',
      },
      {
        id: 'card-med-img',
        title: 'Medical Imaging Center',
        badge: 'Wide-Bore & PACS Digital',
        recommended: 'Cross-Modality Digital Imaging',
        href: '/services/diagnostic-services/medical-imaging-center',
        ctaLabel: 'Open Medical Imaging',
        reason:
          'Built for serial follow-ups, oncology staging, women’s private imaging, and claustrophobia-friendly wide-bore suites archived in secure DICOM/PACS.',
      },
    ],
    faqs: [
      {
        question: 'Can I book both blood tests and an ultrasound at a single Diagnostic Center?',
        answer:
          'Yes — at Henotic Diagnostics Sector 15, Kharghar, our unified desk completes your fasting blood draw immediately upon arrival and transitions you straight into your ultrasound, Doppler, or X-Ray suite in one morning visit.',
      },
      {
        question: 'What is the difference between a Pathology Lab and a Diagnostic Lab?',
        answer:
          'A Pathology Lab specializes in hematology, biochemistry, hormones, cytology (FNAC), and biopsy histopathology. A Diagnostic Lab covers the same core blood/urine testing plus specialized allergy, prenatal markers, PCR, and molecular NGS panels.',
      },
      {
        question: 'Do I need to visit in person for Radiology Center scans?',
        answer:
          'Yes — Ultrasound, Color Doppler, Digital X-Ray, CT, MRI, DEXA, and PET-CT require fixed calibrated equipment and AERB/PCPNDT-licensed rooms. Home collection applies strictly to blood, urine, stool, and genomic swab/tube tests.',
      },
      {
        question: 'How fast are Pathology vs Radiology reports delivered?',
        answer:
          'Ultrasound, Pregnancy, and Doppler reports are released in 20–45 minutes (15–30 min urgent DVT). Routine blood tests arrive in 4–8 hours the same day, CT/MRI same day, biopsy histopathology in 3–5 days, and NGS panels in 7–14 days.',
      },
      {
        question: 'Are Henotic Diagnostics reports accepted by major hospitals and insurers?',
        answer:
          'Yes — all reports follow NABL/ISO 15189, CAP-aligned, AERB, and PCPNDT governance with MMC-registered MD signatures and itemized GST invoices eligible for corporate reimbursements and Section 80D tax deductions.',
      },
      {
        question: 'Which department handles PCPNDT-compliant pregnancy scans?',
        answer:
          'Our Radiology & Medical Imaging Wing performs all obstetric scans strictly in-center with original government photo ID, signed OB/GYN prescription, and Form F documentation. Fetal sex determination is strictly prohibited.',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

export function getDiagnosticGuideBySlug(slug: string): DiagnosticGuideContent | undefined {
  return STATIC_DIAGNOSTIC_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
