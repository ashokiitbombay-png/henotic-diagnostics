import type { BreastTrustContent } from './types';
import {
  BREAST_CLINICAL_REFERENCES,
  BREAST_DOCTORS,
  BREAST_GBP_PROFILE_URL,
  BREAST_GOOGLE_MAPS_URL,
  BREAST_SANCTUARY_STAGES,
  BREAST_TESTIMONIALS,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Breast Imaging & 3D Mammography pages.
 * All external media URLs strictly serve from https://cdn.henoticdiagnostics.com/
 * and all bespoke sanctuary images serve from /images/breast/*.jpg.
 * Used as static fallback when Payload global `breast-trust` is unconfigured.
 */
export const STATIC_BREAST_TRUST_CONTENT: BreastTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1240,
    profileUrl: BREAST_GBP_PROFILE_URL,
    mapsUrl: BREAST_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: BREAST_SANCTUARY_STAGES,
  doctors: BREAST_DOCTORS,
  certificates: [
    {
      id: 'nabl',
      name: 'NABL Certified',
      authority: 'National Accreditation Board for Testing and Calibration Laboratories',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp',
      desc: 'Strict ISO 15189:2022 governance supporting integrated Triple-Assessment radiology and breast biopsy/histopathology accuracy.',
    },
    {
      id: 'cap',
      name: 'CAP Accredited Standards',
      authority: 'College of American Pathologists Guidelines',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-cap-certified.webp',
      desc: 'International diagnostic quality benchmarks covering breast oncology biomarker assays (ER/PR/HER2) and multidisciplinary tumor board rigor.',
    },
    {
      id: 'iso',
      name: 'ISO 9001:2015 Certified',
      authority: 'International Organization for Standardization',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-iso-certified.webp',
      desc: 'Standardized SOPs spanning female-led suite privacy, AERB ALARA mammography calibration, ACR BI-RADS structured reporting & PACS archiving.',
    },
  ],
  awards: [
    {
      id: 'six-sigma',
      title: 'Six Sigma Healthcare Award',
      category: 'Breast Imaging Excellence',
      year: '2024',
      organization: 'Six Sigma Healthcare Excellence Awards',
      description:
        'Recognized for ACR BI-RADS structured reporting precision, low-dose AERB governance, and same-day diagnostic workflows.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
      badgeLabel: 'Quality Excellence',
      accentGlow: '#be185d',
    },
    {
      id: 'india-excellence',
      title: 'India Excellence Award',
      category: 'Women’s Diagnostics',
      year: '2024',
      organization: 'India Excellence Forum',
      description:
        'Honoured for dignified female-led 3D mammography, dense-breast dual screening, and accessible early detection across MMR & Pune.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'National Honour',
      accentGlow: '#0f766e',
    },
    {
      id: 'asiatoday',
      title: 'AsiaToday Healthcare Recognition',
      category: 'Clinical Radiology Trust',
      year: '2024',
      organization: 'AsiaToday Research & Media',
      description:
        'Awarded for ethical women’s imaging governance, transparent pricing, and Triple-Assessment radiology–pathology collaboration.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/asiatoday-henotic-diagnostics-certified.webp',
      badgeLabel: 'Clinical Trust',
      accentGlow: '#831843',
    },
    {
      id: 'sbi-award',
      title: 'SBI Healthcare Excellence Citation',
      category: 'Community Screening Impact',
      year: '2023',
      organization: 'State Bank of India Healthcare Initiative',
      description:
        'Recognized for proactive preventive breast cancer awareness and affordable early-detection programs across Maharashtra.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/sbi-award-henotic-diagnostics-certified.webp',
      badgeLabel: 'Regional Impact',
      accentGlow: '#0f766e',
    },
    {
      id: 'corona-puraskar',
      title: 'Corona Yodha Puraskar',
      category: 'Frontline Diagnostics',
      year: '2022',
      organization: 'Maharashtra Healthcare Forum',
      description:
        'Honouring uninterrupted safe clinical imaging and compassionate patient care standards across Navi Mumbai.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Frontline Honour',
      accentGlow: '#d97706',
    },
  ],
  partners: [
    {
      id: 'acr-birads',
      name: 'ACR BI-RADS (5th Ed.)',
      category: 'Structured Reporting',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
    },
    {
      id: 'nabl-iso',
      name: 'NABL / ISO 15189',
      category: 'Triple-Assessment Pathology',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'iso-9001',
      name: 'ISO 9001:2015',
      category: 'Quality Management',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'six-sigma-breast',
      name: 'Six Sigma QA',
      category: 'ALARA & Patient Safety',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
    },
  ],
  testimonials: BREAST_TESTIMONIALS,
  references: BREAST_CLINICAL_REFERENCES,
};
