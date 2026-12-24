import type { DiagnosticTrustContent } from './types';
import {
  DIAGNOSTIC_GBP_PROFILE_URL,
  DIAGNOSTIC_GOOGLE_MAPS_URL,
  DIAGNOSTIC_TESTIMONIALS,
  FACILITY_WALKTHROUGH_STAGES,
  INSTITUTIONAL_DOCTORS,
  INSTITUTIONAL_REFERENCES,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Diagnostic Services & Center pages.
 * All external media URLs strictly serve from https://cdn.henoticdiagnostics.com/
 * and all bespoke institutional images serve from /images/diagnostics/*.jpg.
 * Used as static fallback when Payload global `diagnostic-trust` is unconfigured.
 */
export const STATIC_DIAGNOSTIC_TRUST_CONTENT: DiagnosticTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: DIAGNOSTIC_GBP_PROFILE_URL,
    mapsUrl: DIAGNOSTIC_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: FACILITY_WALKTHROUGH_STAGES,
  doctors: INSTITUTIONAL_DOCTORS,
  certificates: [
    {
      id: 'nabl',
      name: 'NABL Certified',
      authority: 'National Accreditation Board for Testing and Calibration Laboratories',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp',
      desc: 'Strict ISO 15189 compliance for diagnostic accuracy, automated lab calibration, and reproducible clinical results.',
    },
    {
      id: 'cap',
      name: 'CAP Accredited Standards',
      authority: 'College of American Pathologists Guidelines',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-cap-certified.webp',
      desc: 'International quality benchmark upholding clinical safety, molecular NGS accuracy, and rigorous QA controls.',
    },
    {
      id: 'iso',
      name: 'ISO Certified Quality',
      authority: 'International Organization for Standardization',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-iso-certified.webp',
      desc: 'Standardized SOPs spanning 24/7 home phlebotomy, imaging suites, and verified same-day digital report delivery.',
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
        'Recognized for high-precision diagnostic quality governance and rapid same-day MD Radiology & Pathology reporting.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
      badgeLabel: 'Quality Excellence',
      accentGlow: '#047857',
    },
    {
      id: 'india-excellence',
      title: 'India Excellence Award',
      category: 'Multi-Specialty Diagnostics',
      year: '2024',
      organization: 'India Excellence Forum',
      description:
        'Honoured for patient-centric diagnostic imaging, automated pathology accuracy, and accessible healthcare across MMR & Pune.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'National Honour',
      accentGlow: '#d97706',
    },
    {
      id: 'asiatoday',
      title: 'AsiaToday Healthcare Recognition',
      category: 'Radiology & Pathology',
      year: '2024',
      organization: 'AsiaToday Research & Media',
      description:
        'Awarded for clinical trust, ethical medical governance, and integrated PACS + LIMS diagnostic pathways.',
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
        'Recognized for delivering affordable, transparent diagnostic services and preventive checkups across Maharashtra.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/sbi-award-henotic-diagnostics-certified.webp',
      badgeLabel: 'Regional Impact',
      accentGlow: '#0f766e',
    },
    {
      id: 'corona-puraskar',
      title: 'Corona Yodha Puraskar',
      category: 'Frontline Diagnostic Service',
      year: '2022',
      organization: 'Maharashtra Healthcare Forum',
      description:
        'Honouring uninterrupted 24×7 laboratory diagnostics, home collection, and critical radiology support.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Frontline Honour',
      accentGlow: '#059669',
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
      category: 'Pathology & NGS QA',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
    },
    {
      id: 'iso-9001',
      name: 'ISO 9001:2015',
      category: 'Quality Management',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'aerb-pcpndt',
      name: 'AERB & PCPNDT',
      category: 'Statutory Imaging Safety',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
  ],
  testimonials: DIAGNOSTIC_TESTIMONIALS,
  references: INSTITUTIONAL_REFERENCES,
};
