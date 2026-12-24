import type { DopplerTrustContent } from './types';
import {
  DOPPLER_GOOGLE_MAPS_URL,
  DOPPLER_GBP_PROFILE_URL,
  VASCULAR_REFERENCES,
  VASCULAR_SUITE_STAGES,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Doppler Studies & Vascular Hemodynamics pages.
 * All external media URLs strictly serve from https://cdn.henoticdiagnostics.com/
 * and all bespoke vascular images serve from /images/doppler/*.jpg.
 * Used as static fallback when Payload global `doppler-trust` is unconfigured.
 */
export const STATIC_DOPPLER_TRUST_CONTENT: DopplerTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: DOPPLER_GBP_PROFILE_URL,
    mapsUrl: DOPPLER_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: VASCULAR_SUITE_STAGES,
  doctors: [
    {
      id: 'dr-prathibha-patil',
      name: 'Dr. Prathibha Patil',
      roleTitle: 'Senior Consulting Radiologist & Vascular Doppler Lead',
      degrees: 'MBBS, MD, DNB – Radiodiagnosis & Clinical Governance',
      registration: '61719 Maharashtra Medical Council, 1989',
      experienceBadge: '30+ Years Clinical Experience',
      location: 'Kharghar & Navi Mumbai',
      quote:
        'Accurate angle-corrected spectral waveforms turn complex vascular questions—stroke risk, renal hypertension, clots, and placental reserve—into clear, actionable decisions without dye or radiation.',
      bio: "With over 30 years of clinical leadership across MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil oversees vascular duplex accuracy, urgent DVT triage protocols, and ALARA obstetric Doppler safety at Henotic Diagnostics.",
      image:
        'https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp',
      focus: [
        'Carotid & Renal Duplex',
        'PAD & Urgent DVT',
        'Varicose Reflux Mapping',
        'Obstetric UtA/UA/MCA',
      ],
    },
    {
      id: 'dr-amulya-patil',
      name: 'Dr. Amulya Patil',
      roleTitle: 'Consultant Pathologist — Vascular & Coagulation Lab Lead',
      degrees: 'MBBS, MD, DNB – Pathology',
      registration: '2010/01/0129 Maharashtra Medical Council, 2010',
      experienceBadge: '15+ Years Clinical Experience',
      location: 'Kharghar & Navi Mumbai',
      quote:
        'Pairing Color Doppler findings with D-dimer, PT-INR, HbA1c, lipid profiles, and renal panels gives clinicians a unified vascular risk picture for faster, safer treatment.',
      bio: "Dr. Amulya Patil leads pathology quality assurance and clinical correlation for coagulation studies, D-dimer triage, metabolic risk panels, and kidney-function profiles alongside Henotic Diagnostics' vascular radiology suite.",
      image: 'https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp',
      focus: [
        'D-Dimer & Coagulation',
        'Renal & KFT Correlation',
        'Lipid & HbA1c Risk',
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
      desc: 'Strict ISO 15189 compliance for diagnostic accuracy, duplex probe calibration, and reproducible clinical results.',
    },
    {
      id: 'cap',
      name: 'CAP Accredited Standards',
      authority: 'College of American Pathologists Guidelines',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-cap-certified.webp',
      desc: 'International quality benchmark upholding clinical safety, contrast-free imaging care, and rigorous QA controls.',
    },
    {
      id: 'iso',
      name: 'ISO Certified Quality',
      authority: 'International Organization for Standardization',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-iso-certified.webp',
      desc: 'Standardized vascular SOPs from urgent DVT triage to verified same-day digital report delivery.',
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
      accentGlow: '#0284c7',
    },
    {
      id: 'india-excellence',
      title: 'India Excellence Award',
      category: 'Medical Imaging Leadership',
      year: '2024',
      organization: 'India Excellence Forum',
      description:
        'Honoured for patient-centric diagnostic imaging, urgent DVT triage, and accessible vascular Color Doppler care.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'National Honour',
      accentGlow: '#dc2626',
    },
    {
      id: 'asiatoday',
      title: 'AsiaToday Healthcare Recognition',
      category: 'Radiology & Diagnostics',
      year: '2024',
      organization: 'AsiaToday Research & Media',
      description:
        'Awarded for clinical trust, ethical medical governance, and integrated vascular Doppler–pathology care.',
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
        'Recognized for delivering affordable, transparent Color Doppler and diagnostic services across Maharashtra.',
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
        'Honouring uninterrupted 24×7 diagnostic support and rapid thrombosis evaluation during critical healthcare needs.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Frontline Honour',
      accentGlow: '#2563eb',
    },
  ],
  partners: [
    {
      id: 'sru',
      name: 'SRU Consensus',
      category: 'Carotid, Renal & DVT Duplex',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'esvs',
      name: 'ESVS Guidelines',
      category: 'Venous Reflux & PAD Care',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
    },
    {
      id: 'isuog',
      name: 'ISUOG Obstetric',
      category: 'UtA, UA & MCA Velocimetry',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'pcpndt',
      name: 'PCPNDT Compliant',
      category: 'Obstetric Form F Governance',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
  ],
  testimonials: [
    {
      id: 1,
      name: 'Suresh Iyer',
      service: 'Urgent DVT / Lower Limb Venous Doppler',
      quote:
        'My calf swelled suddenly after a long international flight. Henotic gave me an urgent DVT Doppler slot immediately, ruled out a clot cleanly within 20 minutes, and sent the report straight to my physician.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp',
      rating: 5,
    },
    {
      id: 2,
      name: 'Rahul Mehta',
      service: 'Carotid & Vertebral Artery Doppler',
      quote:
        'My cardiologist ordered a Carotid Doppler before deciding on statin intensity. Detailed NASCET ratios, IMT numbers, and crisp waveform printouts ready on WhatsApp in 35 minutes — spotless center in Kharghar.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp',
      rating: 5,
    },
    {
      id: 3,
      name: 'Amit Deshmukh',
      service: 'Bilateral Renal Artery Doppler',
      quote:
        "Because my father's creatinine was borderline high, our nephrologist preferred Renal Doppler over CT angio. Morning fasting slot had zero wait, zero contrast dye, and crystal-clear RAR/RI reporting.",
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp',
      rating: 5,
    },
    {
      id: 4,
      name: 'Priya Sharma',
      service: 'Pregnancy / Umbilical & MCA Doppler (34w)',
      quote:
        'Calm, reassuring female radiologist checked uterine, umbilical, and MCA blood flow during my high-BP pregnancy. Seeing normal forward flow and CPR ratio gave us tremendous peace of mind.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp',
      rating: 5,
    },
    {
      id: 5,
      name: 'Neha Kulkarni',
      service: 'Venous Insufficiency Varicose Mapping',
      quote:
        "Before my mother's laser varicose treatment, the surgeon requested standing reflux mapping. Henotic documented every SFJ/GSV diameter and perforator height so clearly the surgeon praised the report.",
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp',
      rating: 5,
    },
    {
      id: 6,
      name: 'Sneha Patil',
      service: 'Lower Limb Peripheral Arterial Doppler',
      quote:
        "Quick, painless, zero dye — mapped my grandfather's diabetic foot arterial flow right down to the pedal vessels so his vascular surgeon could plan care safely.",
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp',
      rating: 5,
    },
  ],
  references: VASCULAR_REFERENCES,
};
