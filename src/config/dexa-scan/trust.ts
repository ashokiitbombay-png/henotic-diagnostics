import type { DexaTrustContent } from './types';
import { DEXA_GBP_PROFILE_URL, DEXA_GOOGLE_MAPS_URL } from './panels';

/**
 * Shared E-E-A-T authority trust signals for DEXA Bone Scan & Osteoporosis pages.
 * All media URLs strictly serve from https://cdn.henoticdiagnostics.com/.
 * Used as static fallback when Payload global `dexa-trust` is unconfigured.
 */
export const STATIC_DEXA_TRUST_CONTENT: DexaTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: DEXA_GBP_PROFILE_URL,
    mapsUrl: DEXA_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/Google-name.webp',
  googleGBadge:
    'https://cdn.henoticdiagnostics.com/Google%20Trust%20Symbols/google-g-logo.webp',
  infrastructure: [
    {
      title: 'Henotic Diagnostics Main Facility',
      subtitle: 'Millennium Empire Business Park, Sector 15, Kharghar',
      tag: 'Main Building',
      image:
        'https://cdn.henoticdiagnostics.com/Front%20Office/henotic-diagnostics-main-building.webp',
    },
    {
      title: 'Dedicated DEXA Bone Densitometry Suite',
      subtitle: 'High-Precision Open-Table Dual-Energy X-Ray Absorptiometry',
      tag: 'DEXA Suite',
      image:
        'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-laboratory-suite-henotic-diagnostics-seo-optimized.webp',
    },
    {
      title: 'Radiology & Imaging Reception Desk',
      subtitle: 'Fast Registration, Prior-Report Linking & Senior Assistance',
      tag: 'Reception Area',
      image:
        'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-reception-area-henotic-diagnostics-seo-optimized.webp',
    },
    {
      title: 'Senior-Friendly Patient Comfort Lounge',
      subtitle: 'Wheelchair-Accessible, Calm & Sanitized Waiting Area',
      tag: 'Waiting Area',
      image:
        'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-waiting-area-henotic-diagnostics-seo-optimized.webp',
    },
    {
      title: 'Digital BMD & FRAX Analysis Workstation',
      subtitle: 'Calibrated WHO T-Score, Z-Score & Longitudinal Trend Software',
      tag: 'Reporting Bay',
      image:
        'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-reporting-bay-henotic-diagnostics-seo-optimized.webp',
    },
    {
      title: 'Integrated Radiology & Preventive Wing',
      subtitle: 'Strict AERB, ISO & NABL-Aligned Diagnostic Quality Controls',
      tag: 'Imaging Wing',
      image:
        'https://cdn.henoticdiagnostics.com/Trust%20Signal/dexa-bone-mineral-density-imaging-wing-henotic-diagnostics-seo-optimized.webp',
    },
  ],
  doctors: [
    {
      id: 'dr-suresh-sonmale',
      name: 'Dr. Suresh Sonmale',
      roleTitle: 'Senior Consultant Neurosurgeon & Spine Specialist',
      degrees: 'MBBS, MS (General Surgery), MCh (Neurosurgery)',
      location: 'Kharghar & Navi Mumbai',
      experienceBadge: 'Spine & Vertebral Bone Health',
      quote:
        'Early lumbar spine DEXA screening prevents silent vertebral compression fractures and enables safer, evidence-based spinal care.',
      bio: 'Dr. Suresh Sonmale is a distinguished Neurosurgeon and Spine Specialist recognized for precision management of complex spinal disorders, osteoporotic vertebral fractures, and degenerative spine conditions. He works closely with diagnostic densitometry teams to correlate Lumbar Spine BMD and T-Scores with targeted spine-preservation protocols.',
      image:
        'https://cdn.henoticdiagnostics.com/Doctors/dr-suresh-sonmale-best-nuero-surgeon-kharghar-henotic-diagnostics.webp',
      highlights: [
        { label: 'Clinical Focus', value: 'Lumbar Spine BMD & Fracture Care' },
        { label: 'Specialty', value: 'Neurosurgery & Spine Preservation' },
      ],
      focus: [
        'Lumbar Spine Densitometry',
        'Osteoporotic Spine Care',
        'Vertebral Fragility Prevention',
        'Minimally Invasive Spine',
      ],
      theme: {
        headerBg: 'from-slate-950 via-purple-950 to-indigo-950',
        accentLine: '#a78bfa',
        pillBg: 'bg-purple-50 text-purple-900 border-purple-200',
        ringBorder: 'border-purple-200/90 hover:border-purple-400/90',
        shadowGlow: 'bg-purple-600/20',
        ctaBg:
          'from-purple-700 via-violet-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900',
        checkColor: 'text-purple-600',
      },
    },
    {
      id: 'dr-pramod-sawant',
      name: 'Dr. Pramod Sawant',
      roleTitle: 'Senior Consultant Orthopedic & Joint Replacement Surgeon',
      degrees: 'MBBS, MS (Orthopedics), Joint & Bone Health Specialist',
      location: 'Kharghar & Navi Mumbai',
      experienceBadge: 'Hip, Joint & Osteoporosis Care',
      quote:
        'Measuring hip, femoral neck, and forearm BMD on a calibrated DEXA scanner is the cornerstone of lifelong mobility and fracture prevention.',
      bio: 'Dr. Pramod Sawant is a highly respected Orthopedic Specialist dedicated to comprehensive bone, joint, and osteoporosis care. With deep expertise in hip fracture prevention, osteopenia reversal, and post-menopausal bone health management, Dr. Sawant guides patients from accurate DEXA T-Score evaluation to long-term skeletal strength.',
      image:
        'https://cdn.henoticdiagnostics.com/Doctors/dr-pramod-sawant-best-orthopedic-doctor-kharghar-henotic-diagnostics_team.webp',
      highlights: [
        { label: 'Clinical Focus', value: 'Hip, Femoral Neck & Osteoporosis' },
        { label: 'Specialty', value: 'Orthopedics & Joint Preservation' },
      ],
      focus: [
        'Osteoporosis & Osteopenia',
        'Hip & Femoral Neck BMD',
        'FRAX® Fracture Prevention',
        'Senior Mobility & Joint Care',
      ],
      theme: {
        headerBg: 'from-slate-950 via-emerald-950 to-teal-950',
        accentLine: '#34d399',
        pillBg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
        ringBorder: 'border-emerald-200/90 hover:border-emerald-400/90',
        shadowGlow: 'bg-emerald-600/20',
        ctaBg:
          'from-emerald-700 via-teal-700 to-cyan-800 hover:from-emerald-800 hover:to-cyan-900',
        checkColor: 'text-emerald-600',
      },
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
      id: 'india-excellence',
      title: 'India Excellence Awards',
      category: 'National Recognition',
      year: '2023',
      organization: 'ET Now & Industry Leaders Forum',
      description:
        'Honored with the Outstanding Achievement Award in Healthcare Diagnostics for uncompromising clinical accuracy and rapid diagnostic turnarounds.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/India%20Excellence-henotic-diagnostics-certified.webp',
      badgeLabel: 'Excellence',
      accentGlow: '#e7569b',
    },
    {
      id: 'asia-today',
      title: 'Asia Today Award',
      category: 'International Honor',
      year: '2022',
      organization: 'Asia Today Research & Media',
      description:
        'Proudly presented the Grand Trophy for Best Diagnostic Center in Central Region, marking exceptional regional service standards.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/asiatoday-henotic-diagnostics-certified.webp',
      badgeLabel: 'Continental',
      accentGlow: '#6c6cf6',
    },
    {
      id: 'corona-puraskar',
      title: 'Corona Purashkar',
      category: 'Frontline Healthcare Citation',
      year: '2021',
      organization: 'National Medical Council & Red Cross',
      description:
        'Commended for relentless 24/7 diagnostic operations, frontline medical support, and emergency patient service delivery.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/corona-purshkar-henotic-diagnostics-certified.webp',
      badgeLabel: 'Healthcare Hero',
      accentGlow: '#bb60b9',
    },
    {
      id: 'sbi-award',
      title: 'SBI Appreciation Award',
      category: 'Corporate Excellence',
      year: '2022',
      organization: 'State Bank of India Corporate Wellness',
      description:
        'Certificate of Appreciation for maintaining premier healthcare screening drives and corporate welfare partnerships across state branches.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/sbi-award-henotic-diagnostics-certified.webp',
      badgeLabel: 'Corporate Trust',
      accentGlow: '#9f68c8',
    },
    {
      id: 'six-sigma',
      title: 'Six Sigma Quality Award',
      category: 'Clinical Standard of Care',
      year: '2023',
      organization: 'Healthcare Quality & Six Sigma Council',
      description:
        'Recognized for near-zero diagnostic deviation, strict adherence to ISO 15189 compliance, and premier clinical quality pipelines.',
      image:
        'https://cdn.henoticdiagnostics.com/Awards/six-sigma-henotic-diagnostics-certified.webp',
      badgeLabel: 'Quality Assurance',
      accentGlow: '#8f64cf',
    },
  ],
  testimonials: [
    {
      id: 1,
      name: 'Priya Sharma',
      service: '3 Body Parts (Lumbar Spine, Hip & Forearm) DEXA Scan',
      quote:
        'My gynaecologist advised a DEXA bone density scan after menopause. The scan at Henotic Diagnostics took barely 15 minutes on an open table with zero discomfort, and we got our clear T-Score report the very same day.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp',
      rating: 5,
    },
    {
      id: 2,
      name: 'Rahul Mehta',
      service: 'DEXA Scan for Seniors',
      quote:
        'Brought my 68-year-old mother for her osteoporosis screening in Kharghar. The staff was patient, wheelchair-friendly, and guided her gently onto the scanner. Our orthopaedist praised the clarity of the BMD and FRAX report.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp',
      rating: 5,
    },
    {
      id: 3,
      name: 'Sneha Patil',
      service: 'Whole Body DEXA Scan',
      quote:
        'I booked the Whole Body DEXA Scan to check both my bone density and body composition. No fasting was needed, the technician reminded me beforehand to skip calcium tablets for 24 hours, and the detailed graphs were super easy to understand.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp',
      rating: 5,
    },
    {
      id: 4,
      name: 'Amit Deshmukh',
      service: 'Lumbar Spine & Hip BMD Test',
      quote:
        'After long-term steroid medication, my doctor recommended a bone mineral density check. Booking via phone was effortless, waiting time was under 10 minutes, and the pricing was completely transparent.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp',
      rating: 5,
    },
    {
      id: 5,
      name: 'Neha Kulkarni',
      service: 'Osteopenia Monitoring Scan',
      quote:
        'I do a follow-up DEXA scan every two years to track my osteopenia. Henotic Diagnostics compared my current spine and femoral neck T-Scores with my previous report so my doctor could immediately see the improvement.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp',
      rating: 5,
    },
    {
      id: 6,
      name: 'Suresh Iyer',
      service: 'Bone Health Checkup (60+)',
      quote:
        'I was worried a DEXA scan might feel claustrophobic like an MRI, but it is completely open and painless. Very hygienic radiology wing in Kharghar and prompt same-day WhatsApp and printed reports.',
      image:
        'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp',
      rating: 5,
    },
  ],
};
