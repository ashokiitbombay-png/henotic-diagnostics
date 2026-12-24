import type { PregnancyTrustContent } from './types';
import {
  FETAL_MEDICINE_REFERENCES,
  MATERNAL_SUITE_STAGES,
  PREGNANCY_GBP_PROFILE_URL,
  PREGNANCY_GOOGLE_MAPS_URL,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Pregnancy & Fetal Medicine pages.
 * All external media URLs strictly serve from https://cdn.henoticdiagnostics.com/
 * and all bespoke obstetric images serve from /images/pregnancy/*.jpg.
 * Used as static fallback when Payload global `pregnancy-trust` is unconfigured.
 */
export const STATIC_PREGNANCY_TRUST_CONTENT: PregnancyTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: PREGNANCY_GBP_PROFILE_URL,
    mapsUrl: PREGNANCY_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: MATERNAL_SUITE_STAGES,
  doctors: [
    {
      id: 'dr-prathibha-patil',
      name: 'Dr. Prathibha Patil',
      roleTitle: 'Senior Consulting Radiologist & Fetal Imaging Governance Lead',
      degrees: 'MBBS, MD, DNB – Radiodiagnosis & Clinical Governance',
      registration: '61719 Maharashtra Medical Council, 1989',
      experienceBadge: '30+ Years Clinical Experience',
      location: 'Kharghar & Navi Mumbai',
      quote:
        'Every antenatal scan is a moment of care and reassurance. Pairing FMF/ISUOG clinical rigor with patience and compassion gives families and obstetricians clarity they can trust.',
      bio: 'With over three decades of clinical diagnostic experience across leading hospitals including MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil oversees obstetric imaging quality, ALARA fetal safety, and statutory PCPNDT compliance across Henotic Diagnostics.',
      image:
        'https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp',
      focus: [
        'NT & Level 2 Anomaly',
        'Fetal Doppler & BPP',
        'Twin Surveillance',
        'PCPNDT Governance',
      ],
    },
    {
      id: 'dr-amulya-patil',
      name: 'Dr. Amulya Patil',
      roleTitle: 'Consultant Pathologist — Prenatal Screening Lab Correlation',
      degrees: 'MBBS, MD, DNB – Pathology',
      registration: '2010/01/0129 Maharashtra Medical Council, 2010',
      experienceBadge: '15+ Years Clinical Experience',
      location: 'Kharghar & Navi Mumbai',
      quote:
        'Integrating ultrasound findings seamlessly with Dual Marker, Quad Marker, gestational diabetes, and prenatal laboratory panels gives obstetricians a complete picture of maternal-fetal health.',
      bio: 'Dr. Amulya Patil leads diagnostic pathology quality assurance and prenatal biochemical correlation—ensuring smooth lab-imaging synergy for first-trimester screening, GDM glucose profiles, anemia panels, and thyroid monitoring in pregnancy.',
      image: 'https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp',
      focus: [
        'Dual & Quad Correlation',
        'GDM & Thyroid Panels',
        'Maternal Hematology',
        'ISO 15189 Lab QA',
      ],
    },
  ],
  certificates: [
    {
      id: 'nabl',
      name: 'NABL Certified',
      authority: 'National Accreditation Board for Testing and Calibration Laboratories',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp',
      desc: 'Strict ISO 15189 compliance for diagnostic accuracy, equipment calibration, and reproducible clinical results.',
    },
    {
      id: 'cap',
      name: 'CAP Accredited Standards',
      authority: 'College of American Pathologists Guidelines',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-cap-certified.webp',
      desc: 'International quality benchmark upholding clinical safety, maternal-fetal care, and rigorous quality controls.',
    },
    {
      id: 'iso',
      name: 'ISO Certified Quality',
      authority: 'International Organization for Standardization',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-iso-certified.webp',
      desc: 'Standardized operational procedures from patient positioning to verified same-day digital report delivery.',
    },
  ],
  awards: [
    {
      id: 'six-sigma',
      title: 'Six Sigma Healthcare Award',
      category: 'Diagnostic Excellence',
      year: '2024',
      organization: 'Six Sigma Healthcare Excellence Awards',
      description:
        'Recognized for high-precision diagnostic quality governance and rapid same-day MD Radiology reporting standards.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
      badgeLabel: 'Quality Excellence',
      accentGlow: '#8b5cf6',
    },
    {
      id: 'india-excellence',
      title: 'India Excellence Award',
      category: 'Medical Imaging Leadership',
      year: '2024',
      organization: 'India Excellence Forum',
      description:
        'Honoured for patient-centric diagnostic imaging, PCPNDT compliance, and accessible fetal medicine sonography.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'National Honour',
      accentGlow: '#0284c7',
    },
    {
      id: 'asiatoday',
      title: 'AsiaToday Healthcare Recognition',
      category: 'Radiology & Diagnostics',
      year: '2024',
      organization: 'AsiaToday Research & Media',
      description:
        'Awarded for clinical trust, ethical medical governance, and integrated fetal imaging–pathology care.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/asiatoday-henotic-diagnostics-certified.webp',
      badgeLabel: 'Clinical Trust',
      accentGlow: '#0d9488',
    },
    {
      id: 'sbi-award',
      title: 'SBI Healthcare Excellence Citation',
      category: 'Community Health Impact',
      year: '2023',
      organization: 'State Bank of India Healthcare Initiative',
      description:
        'Recognized for delivering affordable, transparent maternal-fetal imaging and diagnostic services across Maharashtra.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/sbi-award-henotic-diagnostics-certified.webp',
      badgeLabel: 'Regional Impact',
      accentGlow: '#4f46e5',
    },
    {
      id: 'corona-puraskar',
      title: 'Corona Yodha Puraskar',
      category: 'Frontline Diagnostic Service',
      year: '2022',
      organization: 'Maharashtra Healthcare Forum',
      description:
        'Honouring uninterrupted 24×7 diagnostic support and compassionate maternal care during critical healthcare needs.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Frontline Honour',
      accentGlow: '#ec4899',
    },
  ],
  partners: [
    {
      id: 'isuog',
      name: 'ISUOG Guidelines',
      category: 'Fetal Ultrasound Standards',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'fmf-uk',
      name: 'FMF UK Protocol',
      category: '11–13+6w NT Screening',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
    },
    {
      id: 'aium',
      name: 'AIUM Level 2',
      category: 'Detailed Anatomy Checklist',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'pcpndt',
      name: 'PCPNDT Compliant',
      category: 'MoHFW Form F Governance',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
  ],
  testimonials: [
    {
      id: 1,
      name: 'Priya Sharma',
      service: 'NT Scan & First Trimester Screening (12w)',
      quote:
        'Our NT Scan at Henotic Diagnostics was calm, unhurried, and reassuring. The team explained Form F smoothly, took a little break so baby turned into the perfect position, and delivered our report on WhatsApp in 35 minutes.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp',
      rating: 5,
    },
    {
      id: 2,
      name: 'Sneha Patil',
      service: 'Level 2 Targeted Anomaly Scan (20w)',
      quote:
        'Having a gentle female radiologist during our Level 2 Anomaly Scan made all the difference. She patiently checked the heart, spine, and brain, and gave us crystal-clear reassurance with a beautifully structured report.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp',
      rating: 5,
    },
    {
      id: 3,
      name: 'Neha Kulkarni',
      service: 'Fetal Echocardiography (24w)',
      quote:
        'Our gynecologist advised a Fetal Echo since we conceived via IVF. The specialist spent 40 minutes carefully checking every chamber, valve, and rhythm on the Doppler monitor—we walked out feeling completely at peace.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp',
      rating: 5,
    },
    {
      id: 4,
      name: 'Rahul Mehta',
      service: 'Growth Scan, Fetal Doppler & BPP (34w)',
      quote:
        "When my wife's blood pressure spiked at 34 weeks, Henotic arranged a same-day Growth + Color Doppler + BPP Scan. Getting exact weight centiles, CPR ratio, and an 8/8 BPP score within 30 minutes helped our OB plan safely.",
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp',
      rating: 5,
    },
    {
      id: 5,
      name: 'Amit Deshmukh',
      service: 'Twin Pregnancy Scan (MCDA Surveillance)',
      quote:
        "Monitoring twins can feel overwhelming, but Henotic's meticulous Twin A / Twin B labeling, separate fluid pockets, and discordance tracking every fortnight gave us and our doctor total confidence right up to delivery.",
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp',
      rating: 5,
    },
    {
      id: 6,
      name: 'Suresh Iyer',
      service: 'Early Viability & Dating Scan (7w)',
      quote:
        "Spotless rooms, punctual slots in Kharghar Sector 15, zero long waiting times, and super warm staff. Seeing our baby's first steady heartbeat and getting an accurate EDD made it a memory we'll cherish forever.",
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp',
      rating: 5,
    },
  ],
  references: FETAL_MEDICINE_REFERENCES,
};
