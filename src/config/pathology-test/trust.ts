import type { PathologyTrustContent } from './types';
import {
  LAB_WALKTHROUGH_STAGES,
  PATHOLOGY_DOCTORS,
  PATHOLOGY_GBP_PROFILE_URL,
  PATHOLOGY_GOOGLE_MAPS_URL,
  PATHOLOGY_REFERENCES,
  PATHOLOGY_TESTIMONIALS,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Pathology & Lab Tests pages.
 * All external media URLs strictly serve from https://cdn.henoticdiagnostics.com/
 * and all bespoke lab images serve from /images/pathology/*.jpg.
 * Used as static fallback when Payload global `pathology-trust` is unconfigured.
 */
export const STATIC_PATHOLOGY_TRUST_CONTENT: PathologyTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1240,
    profileUrl: PATHOLOGY_GBP_PROFILE_URL,
    mapsUrl: PATHOLOGY_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: LAB_WALKTHROUGH_STAGES,
  doctors: PATHOLOGY_DOCTORS,
  certificates: [
    {
      id: 'nabl',
      name: 'NABL Certified',
      authority: 'National Accreditation Board for Testing and Calibration Laboratories',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp',
      desc: 'Strict ISO 15189:2022 compliance for clinical pathology accuracy, automated lab calibration, Westgard IQC, and EQAS proficiency.',
    },
    {
      id: 'cap',
      name: 'CAP Accredited Standards',
      authority: 'College of American Pathologists Guidelines',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-cap-certified.webp',
      desc: 'International laboratory quality benchmark upholding pre-analytical cold chain, molecular PCR accuracy, and dual MD review.',
    },
    {
      id: 'iso',
      name: 'ISO 9001:2015 Certified',
      authority: 'International Organization for Standardization',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-iso-certified.webp',
      desc: 'Standardized SOPs spanning 24/7 home phlebotomy, barcode LIMS tracking, and verified same-day digital PDF delivery.',
    },
  ],
  awards: [
    {
      id: 'six-sigma',
      title: 'Six Sigma Healthcare Award',
      category: 'Laboratory Excellence',
      year: '2024',
      organization: 'Six Sigma Healthcare Excellence Awards',
      description:
        'Recognized for Six-Sigma pre-analytical error control, barcode LIMS tracking, and rapid same-day MD Pathology reporting.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
      badgeLabel: 'Quality Excellence',
      accentGlow: '#9f1239',
    },
    {
      id: 'india-excellence',
      title: 'India Excellence Award',
      category: 'Pathology & Lab Tests',
      year: '2024',
      organization: 'India Excellence Forum',
      description:
        'Honoured for automated biochemistry, 5-part hematology precision, and accessible 24/7 home blood collection across MMR & Pune.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'National Honour',
      accentGlow: '#0d9488',
    },
    {
      id: 'asiatoday',
      title: 'AsiaToday Healthcare Recognition',
      category: 'Clinical Diagnostics',
      year: '2024',
      organization: 'AsiaToday Research & Media',
      description:
        'Awarded for ethical medical governance, transparent lab pricing, and EQAS-benchmarked CLIA/HPLC reporting rigor.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/asiatoday-henotic-diagnostics-certified.webp',
      badgeLabel: 'Clinical Trust',
      accentGlow: '#be123c',
    },
    {
      id: 'sbi-award',
      title: 'SBI Healthcare Excellence Citation',
      category: 'Community Health Impact',
      year: '2023',
      organization: 'State Bank of India Healthcare Initiative',
      description:
        'Recognized for delivering affordable preventive blood panels and senior doorstep care across Maharashtra.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/sbi-award-henotic-diagnostics-certified.webp',
      badgeLabel: 'Regional Impact',
      accentGlow: '#0f766e',
    },
    {
      id: 'corona-puraskar',
      title: 'Corona Yodha Puraskar',
      category: 'Frontline Lab Diagnostics',
      year: '2022',
      organization: 'Maharashtra Healthcare Forum',
      description:
        'Honouring uninterrupted 24×7 biosafety RT-PCR, acute fever triage, and doorstep blood collection services.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Frontline Honour',
      accentGlow: '#d97706',
    },
  ],
  partners: [
    {
      id: 'nabl-iso',
      name: 'NABL / ISO 15189',
      category: 'Laboratory Competence',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'cap-eqas',
      name: 'CAP & EQAS',
      category: 'Bio-Rad & CMC Vellore QA',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
    },
    {
      id: 'iso-9001',
      name: 'ISO 9001:2015',
      category: 'Quality Management',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'six-sigma-lab',
      name: 'Six Sigma QA',
      category: 'Pre-Analytical Safety',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
    },
  ],
  testimonials: PATHOLOGY_TESTIMONIALS,
  references: PATHOLOGY_REFERENCES,
};
