import type { UltrasoundTrustContent } from './types';
import {
  IMAGING_SUITE_STAGES,
  RADIOLOGY_REFERENCES,
  ULTRASOUND_GBP_PROFILE_URL,
  ULTRASOUND_GOOGLE_MAPS_URL,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Ultrasound & Sonography pages.
 * All media URLs strictly serve from https://cdn.henoticdiagnostics.com/.
 * Used as static fallback when Payload global `ultrasound-trust` is unconfigured.
 */
export const STATIC_ULTRASOUND_TRUST_CONTENT: UltrasoundTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: ULTRASOUND_GBP_PROFILE_URL,
    mapsUrl: ULTRASOUND_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: IMAGING_SUITE_STAGES,
  doctors: [
    {
      id: 'dr-prathibha-patil',
      name: 'Dr. Prathibha Patil',
      roleTitle: 'Senior Consulting Radiologist & Imaging Governance Lead',
      degrees: 'MBBS, MD, DNB – Radiodiagnosis & Clinical Governance',
      registration: '61719 Maharashtra Medical Council, 1989',
      experienceBadge: '30+ Years Clinical Experience',
      location: 'Kharghar & Navi Mumbai',
      quote:
        'High-resolution ultrasound paired with careful Doppler technique and standardized TI-RADS/BI-RADS scoring gives clinicians immediate, radiation-free diagnostic clarity.',
      bio: 'Dr. Prathibha Patil brings over three decades of clinical diagnostic leadership with institutional associations including MGM Hospitals, Apollo, and Medicover—overseeing diagnostic quality, radiation-free imaging governance, and clinician-ready reporting across Henotic Diagnostics.',
      image:
        'https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp',
      focus: [
        'Abdomen & Pelvic USG',
        'Small Parts & TI-RADS',
        'Doppler Imaging',
        'PCPNDT & QA Governance',
      ],
    },
    {
      id: 'dr-amulya-patil',
      name: 'Dr. Amulya Patil',
      roleTitle: 'Consultant Pathologist — Guided FNAC & Biopsy Correlation',
      degrees: 'MBBS, MD, DNB – Pathology',
      registration: '2010/01/0129 Maharashtra Medical Council, 2010',
      experienceBadge: '15+ Years Clinical Experience',
      location: 'Kharghar & Navi Mumbai',
      quote:
        'When an ultrasound identifies a lesion needing tissue sampling, seamless radiologist–pathologist coordination ensures optimal slide adequacy and faster definitive diagnosis.',
      bio: 'Dr. Amulya Patil leads diagnostic pathology correlation for ultrasound-guided FNAC and core needle biopsies, ensuring every sample retrieved under imaging guidance receives accurate cytological, histopathological, and IHC assessment. Academic associations include MGM and Dr. D. Y. Patil institutions.',
      image: 'https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp',
      focus: [
        'USG-Guided FNAC Cytology',
        'Core Biopsy Histopath',
        'Thyroid Bethesda Grading',
        'Oncology QA Standards',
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
      desc: 'International quality benchmark upholding clinical safety, patient care, and rigorous quality controls.',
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
        'Honoured for patient-centric diagnostic imaging, PCPNDT compliance, and accessible specialist sonography.',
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
        'Awarded for clinical trust, ethical medical governance, and integrated radiology–pathology care.',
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
        'Recognized for delivering affordable, transparent preventive imaging and diagnostic services across Maharashtra.',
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
        'Honouring uninterrupted 24×7 diagnostic support and compassionate patient care during critical healthcare needs.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Frontline Honour',
      accentGlow: '#ec4899',
    },
  ],
  testimonials: [
    {
      id: 1,
      name: 'Priya Sharma',
      service: 'Whole Abdomen & Pelvis Ultrasound',
      quote:
        'Booked a same-morning Whole Abdomen & Pelvis USG for persistent stomach pain. Check-in took barely 5 minutes, the suite was spotless, and I received my MD-signed report on WhatsApp in 30 minutes.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp',
      rating: 5,
    },
    {
      id: 2,
      name: 'Rahul Mehta',
      service: 'KUB Ultrasound & Kidney Stone Check',
      quote:
        'I came in with sharp flank pain for a KUB Ultrasound. The radiologist quickly spotted a 5 mm stone with zero hydronephrosis and gave exact measurements plus PVR volume so my urologist could treat me immediately.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp',
      rating: 5,
    },
    {
      id: 3,
      name: 'Sneha Patil',
      service: 'Breast & Axilla Ultrasound (BI-RADS)',
      quote:
        'I was anxious about a breast lump, and the female staff made me feel completely comfortable and respected. Clear BI-RADS scoring confirmed a benign cyst within 25 minutes—huge relief!',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp',
      rating: 5,
    },
    {
      id: 4,
      name: 'Amit Deshmukh',
      service: 'Musculoskeletal Shoulder Ultrasound',
      quote:
        'My orthopedist recommended a dynamic MSK ultrasound for shoulder pain. Watching the tendon glide live while they explained the small partial tear was far quicker and more affordable than jumping straight to MRI.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp',
      rating: 5,
    },
    {
      id: 5,
      name: 'Neha Kulkarni',
      service: 'Thyroid Ultrasound & Guided FNAC',
      quote:
        'After an initial Thyroid Ultrasound scored a nodule TR4, Henotic performed my ultrasound-guided FNAC calmly under local anesthesia. Virtually painless, sterile setup, and clear Bethesda cytology results in 2 days.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp',
      rating: 5,
    },
    {
      id: 6,
      name: 'Suresh Iyer',
      service: 'Vascular Doppler & Prostate Ultrasound',
      quote:
        'Transparent pricing, punctual slot timings in Kharghar Sector 15, and thorough Color Doppler reporting for leg swelling and prostate evaluation. Both printed plates and digital PDF were shared promptly.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp',
      rating: 5,
    },
  ],
  references: RADIOLOGY_REFERENCES,
};
