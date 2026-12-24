import type { FertilityTrustContent } from './types';
import {
  FERTILITY_CLINICAL_REFERENCES,
  FERTILITY_DOCTORS,
  FERTILITY_GBP_PROFILE_URL,
  FERTILITY_GOOGLE_MAPS_URL,
  FERTILITY_SANCTUARY_STAGES,
  FERTILITY_TESTIMONIALS,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for Women's Health & Fertility Services pages.
 * All external media URLs strictly serve from https://cdn.henoticdiagnostics.com/
 * and all bespoke sanctuary images serve from /images/fertility/*.jpg.
 * Used as static fallback when Payload global `fertility-trust` is unconfigured.
 */
export const STATIC_FERTILITY_TRUST_CONTENT: FertilityTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1240,
    profileUrl: FERTILITY_GBP_PROFILE_URL,
    mapsUrl: FERTILITY_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: FERTILITY_SANCTUARY_STAGES,
  doctors: FERTILITY_DOCTORS,
  certificates: [
    {
      id: 'nabl',
      name: 'NABL Certified',
      authority: 'National Accreditation Board for Testing and Calibration Laboratories',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-nabl-certified.webp',
      desc: 'Strict ISO 15189:2022 governance covering automated CLIA reproductive hormone assays (AMH, LH, FSH, Estradiol, Progesterone, TSH, Prolactin).',
    },
    {
      id: 'cap',
      name: 'CAP Accredited Standards',
      authority: 'College of American Pathologists Guidelines',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-cap-certified.webp',
      desc: 'International diagnostic quality benchmarks safeguarding reproductive endocrinology precision and pre-conception infectious screening rigor.',
    },
    {
      id: 'iso',
      name: 'ISO 9001:2015 Certified',
      authority: 'International Organization for Standardization',
      logo: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
      certImage:
        'https://cdn.henoticdiagnostics.com/Certificates/Certificates_henotic-diagnostics-iso-certified.webp',
      desc: 'Standardized SOPs spanning female-led TVS suite privacy, PCPNDT/AERB compliance, cumulative follicular charts & rapid specialist WhatsApp relay.',
    },
  ],
  awards: [
    {
      id: 'six-sigma',
      title: 'Six Sigma Healthcare Award',
      category: "Women's & Fertility Imaging Excellence",
      year: '2024',
      organization: 'Six Sigma Healthcare Excellence Awards',
      description:
        'Recognized for standardized cycle monitoring charts, low-dose AERB HSG governance, and compassionate female-led diagnostic suites.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
      badgeLabel: 'Quality Excellence',
      accentGlow: '#115e59',
    },
    {
      id: 'india-excellence',
      title: 'India Excellence Award',
      category: "Women's Diagnostics",
      year: '2024',
      organization: 'India Excellence Forum',
      description:
        'Honoured for dignified female-led fertility diagnostics, radiation-free SSG tubal patency, and integrated AMH/AFC reporting across MMR & Pune.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'National Honour',
      accentGlow: '#c2410c',
    },
    {
      id: 'asiatoday',
      title: 'AsiaToday Healthcare Recognition',
      category: 'Clinical Radiology Trust',
      year: '2024',
      organization: 'AsiaToday Research & Media',
      description:
        "Awarded for ethical PCPNDT/AERB women's imaging governance, transparent cycle-pack pricing, and seamless IVF specialist coordination.",
      image:
        'https://cdn.henoticdiagnostics.com/Awards/asiatoday-henotic-diagnostics-certified.webp',
      badgeLabel: 'Clinical Trust',
      accentGlow: '#0f241e',
    },
    {
      id: 'sbi-award',
      title: 'SBI Healthcare Excellence Citation',
      category: 'Community Women’s Health Impact',
      year: '2023',
      organization: 'State Bank of India Healthcare Initiative',
      description:
        'Recognized for proactive preconception wellness, PCOS screening access, and affordable preventive diagnostics across Maharashtra.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/sbi-award-henotic-diagnostics-certified.webp',
      badgeLabel: 'Regional Impact',
      accentGlow: '#115e59',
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
      id: 'asrm-eshre',
      name: 'ASRM / ESHRE Standards',
      category: 'Fertility Imaging Protocols',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/cap-accredidation-logo.webp',
    },
    {
      id: 'nabl-iso',
      name: 'NABL / ISO 15189',
      category: 'Hormone & AMH Lab QA',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/NABL-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'iso-9001',
      name: 'ISO 9001:2015',
      category: 'Suite Quality Management',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Accreditation%20Logos/iso-certification-for-henotic-diagnsotics-kharghar.webp',
    },
    {
      id: 'six-sigma-fert',
      name: 'Six Sigma QA',
      category: 'ALARA & Patient Safety',
      logoUrl: 'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
    },
  ],
  testimonials: FERTILITY_TESTIMONIALS,
  references: FERTILITY_CLINICAL_REFERENCES,
};
