import type { SiloCategorySlug } from '@/config/taxonomy/generic-categories';

export type SerpGallerySiloSlug = Exclude<SiloCategorySlug, 'pet-ct-scans'>;

export type GenericCategorySerpSlug =
  | 'cardiology'
  | 'liver-tests'
  | 'genomic-sequencing'
  | 'microbiome-testing'
  | 'urology-tests';

export type AnySerpGalleryCategorySlug = SerpGallerySiloSlug | GenericCategorySerpSlug;

export interface SerpGalleryImage {
  url: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface SiloSerpGalleryConfig {
  heading: string;
  accentBorderClass: string;
  accentTextClass: string;
  hoverBorderClass: string;
  images: [SerpGalleryImage, SerpGalleryImage, SerpGalleryImage];
}

const SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
const CDN = 'https://cdn.henoticdiagnostics.com';

export function toAbsoluteSerpImageUrl(url: string): string {
  if (!url) return `${CDN}/Laboratory/henotic-diagnostics.webp`;
  if (url.startsWith('https://') || url.startsWith('http://')) return url;
  return `${SITE_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const SILO_SERP_GALLERIES: Record<SerpGallerySiloSlug, SiloSerpGalleryConfig> = {
  'health-checkups': {
    heading: 'Inside Our Preventive Health Checkup & Pathology Suites',
    accentBorderClass: 'border-rose-200/80',
    accentTextClass: 'text-rose-800',
    hoverBorderClass: 'hover:border-rose-300',
    images: [
      {
        url: `${CDN}/health-checkup/comprehensive-profile-full-body-checkup-cost-in-pune-henotic-diagnostics.webp`,
        alt: 'Comprehensive full body health checkup package at Henotic Diagnostics',
        title: 'Full Body Health Checkup — Henotic Diagnostics',
        caption: 'Preventive whole-body checkup profiles with 24/7 free doorstep sample pickup.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/health-checkup/full-body-health-checkup-package-henotic-diagnostics.webp`,
        alt: 'Family preventive health screening packages at Henotic Diagnostics',
        title: 'Executive & Family Screening — Henotic Diagnostics',
        caption: 'Curated cardiac, diabetes, thyroid, vitamin & cancer screening packages.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Laboratory/henotic-diagnostics.webp`,
        alt: 'NABL-accredited automated clinical biochemistry laboratory at Henotic Diagnostics',
        title: 'NABL Automated Pathology Lab — Henotic Diagnostics',
        caption: 'ISO 15189 automated analyzers with same-day MD Pathologist-signed PDF reports.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'mri-services': {
    heading: 'Inside Our 3.0 Tesla Wide-Bore MRI Suites',
    accentBorderClass: 'border-sky-200/80',
    accentTextClass: 'text-sky-900',
    hoverBorderClass: 'hover:border-sky-300',
    images: [
      {
        url: `${CDN}/MRI%20SCAN/Content/modern-3t-wide-bore-mri-scanner-henotic-diagnostics-mobile-with-bg.webp`,
        alt: 'Modern 3.0 Tesla wide-bore MRI scanner suite at Henotic Diagnostics',
        title: '3.0T Wide-Bore MRI Suite — Henotic Diagnostics',
        caption: 'Claustrophobia-friendly wide-bore 3.0T MRI for brain, spine, joint & body imaging.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/MRI%20SCAN/Content/modern-mri-imaging-suite-interior-henotic-diagnostics-mobile-with-bg.webp`,
        alt: 'Ambient-lit MRI imaging suite interior at Henotic Diagnostics',
        title: 'MRI Suite Comfort Interior — Henotic Diagnostics',
        caption: 'Acoustic noise-dampened imaging suites with guided breathing & comfort support.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/MRI%20SCAN/Content/indian-radiologist-reviewing-mri-images-henotic-diagnostics-mobile-with-bg.webp`,
        alt: 'MD Radiologist reviewing high-resolution 3T MRI scans at workstation',
        title: 'MD Radiologist MRI Reporting — Henotic Diagnostics',
        caption: 'Sub-specialty MD Radiologist review with same-day digital DICOM & PDF reports.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'ct-scans': {
    heading: 'Inside Our 128-Slice Low-Dose MDCT Suites',
    accentBorderClass: 'border-blue-200/80',
    accentTextClass: 'text-blue-900',
    hoverBorderClass: 'hover:border-blue-300',
    images: [
      {
        url: `${CDN}/CT%20SCAN/content/advanced-ct-scan-machine-room-henotic-diagnostics-with-bg.webp`,
        alt: '128-slice low-dose MDCT scanner room at Henotic Diagnostics',
        title: '128-Slice Low-Dose CT Suite — Henotic Diagnostics',
        caption: 'AERB-aligned ALARA low-dose 128-slice CT for HRCT, brain, abdomen & angiography.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/CT%20SCAN/content/ct-scanner-gantry-patient-table-henotic-diagnostics-with-bg.webp`,
        alt: 'Open-ring CT scanner gantry and patient table at Henotic Diagnostics',
        title: 'Open-Ring CT Gantry — Henotic Diagnostics',
        caption: 'Rapid 10–30 second helical acquisition with serum creatinine contrast screening.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/CT%20SCAN/content/ct-scan-diagnostic-image-review-henotic-diagnostics-with-bg.webp`,
        alt: 'Radiologist reviewing 3D reconstructed CT imaging scans at Henotic Diagnostics',
        title: '3D CT Reconstruction & Review — Henotic Diagnostics',
        caption: 'Multi-planar 3D DICOM reconstructions reviewed by senior MD Radiologists.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'ultrasound-sonography': {
    heading: 'Inside Our High-Resolution Ultrasound & Sonography Suites',
    accentBorderClass: 'border-cyan-200/80',
    accentTextClass: 'text-cyan-900',
    hoverBorderClass: 'hover:border-cyan-300',
    images: [
      {
        url: `${CDN}/Ultrasound/henotic-diagnostics-sonography-ultrasound-pregnancy-scan-anomaly%20scan-nt-scan-kharghar-taloja%2C%20roadpali-navi%20mumbai.webp`,
        alt: 'High-resolution ultrasound and sonography suite at Henotic Diagnostics',
        title: 'Digital Ultrasound Suite — Henotic Diagnostics',
        caption: 'PCPNDT-registered diagnostic sonography suites for abdomen, pelvis & small parts.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/GMC/SONOGRAPHY/ultrasound-scan-roadpali-navi-mumbai-henotic-diagnostics_service.webp`,
        alt: 'Diagnostic ultrasound examination room at Henotic Diagnostics',
        title: 'Same-Day USG Imaging — Henotic Diagnostics',
        caption: 'Radiation-free real-time ultrasound with female radiologist available on request.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp`,
        alt: 'Multi-modality medical imaging department at Henotic Diagnostics',
        title: 'MD Radiologist Reporting — Henotic Diagnostics',
        caption: 'Same-day MD Radiologist-signed sonography reports within 20–45 minutes.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'pregnancy-fetal-medicine': {
    heading: 'Inside Our PCPNDT-Compliant Pregnancy & Fetal Medicine Suites',
    accentBorderClass: 'border-pink-200/80',
    accentTextClass: 'text-pink-900',
    hoverBorderClass: 'hover:border-pink-300',
    images: [
      {
        url: '/images/pregnancy/hero-pregnancy-sonography.jpg',
        alt: 'PCPNDT-compliant pregnancy sonography suite at Henotic Diagnostics',
        title: 'Pregnancy Sonography Suite — Henotic Diagnostics',
        caption: 'Gentle, radiation-free obstetric scans with Form F compliance across all trimesters.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/pregnancy/anomaly-level2-scan.jpg',
        alt: 'Detailed Level 2 anomaly ultrasound scan at Henotic Diagnostics',
        title: 'Level 2 Anomaly Scan — Henotic Diagnostics',
        caption: 'ISUOG-guided 25+ view targeted fetal anatomy evaluation (18–22 weeks).',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/pregnancy/doppler-fetal-echo.jpg',
        alt: 'Fetal Doppler and echocardiography evaluation at Henotic Diagnostics',
        title: 'Fetal Doppler & Echo — Henotic Diagnostics',
        caption: 'High-precision UA, MCA, CPR Doppler and fetal cardiac screening by specialists.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'prenatal-testing': {
    heading: 'Inside Our NIPT & Non-Invasive Prenatal Genomics Lab',
    accentBorderClass: 'border-fuchsia-200/80',
    accentTextClass: 'text-fuchsia-900',
    hoverBorderClass: 'hover:border-fuchsia-300',
    images: [
      {
        url: `${CDN}/NIPT/hero-image-nipt-test-trisomy-21-screening.webp`,
        alt: 'NIPT non-invasive prenatal cfDNA screening at Henotic Diagnostics',
        title: 'NIPT Prenatal Screening — Henotic Diagnostics',
        caption: 'Safe single maternal blood draw for Trisomy 21, 18, 13 & microdeletion screening.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/NIPT/next-generation-sequencing-lab-henotic-diagnostics.webp`,
        alt: 'Automated NGS sequencing lab for cell-free fetal DNA analysis',
        title: 'NGS cfDNA Lab — Henotic Diagnostics',
        caption: 'High-depth NGS sequencing validated for singleton, twin & IVF pregnancies.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/NIPT/reception-molecular-genetic-testing-laboratory-henotic-diagnostics.webp`,
        alt: 'Molecular genetic testing reception and genetic counseling desk',
        title: 'Genetic Counseling Support — Henotic Diagnostics',
        caption: 'PCPNDT-compliant pre/post-test counseling with zero fetal sex disclosure.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'bone-health': {
    heading: 'Inside Our Open-Table DEXA Bone Densitometry Suites',
    accentBorderClass: 'border-amber-200/80',
    accentTextClass: 'text-amber-900',
    hoverBorderClass: 'hover:border-amber-300',
    images: [
      {
        url: `${CDN}/DEXA-BONE-SCAN/dual-energy-xray-dxa-bone-scan-seo-optimized.webp`,
        alt: 'Open-table Dual-Energy X-Ray Absorptiometry (DEXA) bone density scanner',
        title: 'DEXA Bone Density Suite — Henotic Diagnostics',
        caption: 'Low-dose open-table DXA scanning lumbar spine, dual hip & forearm in 10–15 min.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Trust%20Signal/dexa-bone-mineral-density-laboratory-suite-henotic-diagnostics-seo-optimized.webp`,
        alt: 'Calibrated BMD DEXA laboratory suite at Henotic Diagnostics',
        title: 'BMD & Body Composition Suite — Henotic Diagnostics',
        caption: 'Phantom-calibrated precision for osteoporosis WHO T-Score & visceral fat tracking.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Trust%20Signal/dexa-bone-mineral-density-reporting-bay-henotic-diagnostics-seo-optimized.webp`,
        alt: 'DEXA bone mineral density radiologist reporting bay',
        title: 'FRAX & BMD Reporting Bay — Henotic Diagnostics',
        caption: 'Same-day MD Radiologist reports with WHO T-Score, Z-Score & 10-year FRAX® risk.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'allergy-testing': {
    heading: 'Inside Our Specific IgE Allergy Diagnostics Laboratory',
    accentBorderClass: 'border-emerald-200/80',
    accentTextClass: 'text-emerald-900',
    hoverBorderClass: 'hover:border-emerald-300',
    images: [
      {
        url: `${CDN}/Allergy/allergy-testing-hero-image-henotic-diagnostics.webp`,
        alt: 'Comprehensive Specific IgE allergy blood testing at Henotic Diagnostics',
        title: 'Specific IgE Allergy Testing — Henotic Diagnostics',
        caption: 'Quantitative ImmunoCAP-class allergy profiling with zero skin-prick discomfort.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Allergy/modern-henotic-diagnostics-laboratory-mobile-with-bg.webp`,
        alt: 'Modern automated allergy and immunology laboratory at Henotic Diagnostics',
        title: 'Automated Immunology Lab — Henotic Diagnostics',
        caption: '200+ food, respiratory, inhalant & drug allergen panels with 24/7 home pickup.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Allergy/modern-diagnostic-laboratory-team-1-mobile-with-bg.webp`,
        alt: 'Clinical pathologists and lab team reviewing allergy panel results',
        title: 'MD Pathologist Review — Henotic Diagnostics',
        caption: 'Class 0–6 kUA/L allergen sensitivity reports verified by MD Pathologists.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'pathology-lab-tests': {
    heading: 'Inside Our Automated NABL Pathology & Home Collection Network',
    accentBorderClass: 'border-indigo-200/80',
    accentTextClass: 'text-indigo-900',
    hoverBorderClass: 'hover:border-indigo-300',
    images: [
      {
        url: '/images/pathology/hero-automated-biochemistry.jpg',
        alt: 'Automated clinical biochemistry and immunoassay lab at Henotic Diagnostics',
        title: 'Automated Biochemistry Lab — Henotic Diagnostics',
        caption: 'High-throughput NABL/ISO 15189 analyzers for CBC, LFT, KFT, lipid & thyroid tests.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/pathology/home-phlebotomy-collection.jpg',
        alt: 'Trained phlebotomist performing hygienic doorstep blood sample collection',
        title: '24/7 Home Blood Collection — Henotic Diagnostics',
        caption: 'Temperature-controlled cold-chain doorstep sample pickup across 349 localities.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/pathology/hematology-microscopy-station.jpg',
        alt: 'Hematology and clinical microscopy review station at Henotic Diagnostics',
        title: 'Hematology & Microscopy — Henotic Diagnostics',
        caption: 'Peripheral smear, urine/stool microscopy & fever panels signed by MD Pathologists.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'doppler-studies': {
    heading: 'Inside Our Vascular & Obstetric Color Doppler Suites',
    accentBorderClass: 'border-teal-200/80',
    accentTextClass: 'text-teal-900',
    hoverBorderClass: 'hover:border-teal-300',
    images: [
      {
        url: '/images/doppler/hero-vascular-doppler.jpg',
        alt: 'Contrast-free Color Doppler vascular imaging suite at Henotic Diagnostics',
        title: 'Color Doppler Suite — Henotic Diagnostics',
        caption: 'Zero-radiation, contrast-free real-time arterial and venous hemodynamic studies.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/doppler/carotid-renal-arterial.jpg',
        alt: 'Carotid and renal artery Color Doppler scan at Henotic Diagnostics',
        title: 'Carotid & Renal Doppler — Henotic Diagnostics',
        caption: 'NASCET carotid grading, RAR renal stenosis mapping & urgent DVT triage scans.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/doppler/vascular-specialist-review.jpg',
        alt: 'Vascular radiologist reviewing spectral Doppler waveform measurements',
        title: 'Spectral Waveform Reporting — Henotic Diagnostics',
        caption: 'Peak systolic velocity & reflux indexing reviewed by senior MD Radiologists.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'breast-imaging': {
    heading: 'Inside Our 100% Female-Led Breast Imaging & 3D DBT Suites',
    accentBorderClass: 'border-rose-200/80',
    accentTextClass: 'text-rose-900',
    hoverBorderClass: 'hover:border-rose-300',
    images: [
      {
        url: '/images/breast/hero-3d-mammography-suite.jpg',
        alt: 'Low-dose 3D Digital Breast Tomosynthesis mammography suite at Henotic Diagnostics',
        title: '3D Mammography (DBT) Suite — Henotic Diagnostics',
        caption: 'AERB low-dose 2D FFDM & 3D DBT inside private, all-female breast care suites.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/breast/sonomammography-private-room.jpg',
        alt: 'Private radiation-free sonomammography examination room at Henotic Diagnostics',
        title: 'Sonomammography Suite — Henotic Diagnostics',
        caption: '100% radiation-free high-frequency breast ultrasound ideal for dense breast tissue.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/breast/female-radiologist-dbt-workstation.jpg',
        alt: 'Female breast radiologist interpreting 3D mammography BI-RADS images',
        title: 'Female Radiologist BI-RADS Review — Henotic Diagnostics',
        caption: 'ACR BI-RADS 0–6 & Density A–D dual-modality reporting by women’s imaging experts.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'womens-fertility': {
    heading: 'Inside Our Female-Led Women’s Health & Fertility Suites',
    accentBorderClass: 'border-purple-200/80',
    accentTextClass: 'text-purple-900',
    hoverBorderClass: 'hover:border-purple-300',
    images: [
      {
        url: '/images/fertility/hero-fertility-tvs-suite.jpg',
        alt: 'Private female-led transvaginal fertility ultrasound suite at Henotic Diagnostics',
        title: 'Fertility Ultrasound Suite — Henotic Diagnostics',
        caption: 'Dignified private TVS/TAS suites for follicular tracking, AFC & gynecology scans.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/fertility/follicular-cycle-consultation.jpg',
        alt: 'Follicular monitoring and reproductive hormone consultation at Henotic Diagnostics',
        title: 'Follicular Monitoring — Henotic Diagnostics',
        caption: 'Fast cycle-day tracking with 15–30 min PDF relay for your IVF or OB/GYN clinic.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/fertility/tubal-patency-hsg-ssg-suite.jpg',
        alt: 'Digital HSG and radiation-free SSG tubal patency suite at Henotic Diagnostics',
        title: 'HSG & SSG Tubal Patency Suite — Henotic Diagnostics',
        caption: 'Gentle Day 7–10 digital fluoroscopy HSG and radiation-free saline SSG testing.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'diagnostic-services': {
    heading: 'Inside Our Multi-Specialty Flagship Diagnostic Network',
    accentBorderClass: 'border-blue-200/80',
    accentTextClass: 'text-blue-900',
    hoverBorderClass: 'hover:border-blue-300',
    images: [
      {
        url: '/images/diagnostics/hero-flagship-center.jpg',
        alt: 'Henotic Diagnostics flagship multi-specialty diagnostic center',
        title: 'Flagship Diagnostic Center — Henotic Diagnostics',
        caption: 'Unified radiology, pathology, cardiac & molecular genomics under one NABL roof.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/diagnostics/advanced-radiology-mri-ct.jpg',
        alt: 'Integrated 3.0T MRI and 128-slice CT radiology wing at Henotic Diagnostics',
        title: 'Radiology & Imaging Wing — Henotic Diagnostics',
        caption: 'AERB-aligned MRI, CT, DEXA, ultrasound & Color Doppler with PACS DICOM access.',
        width: 1200,
        height: 675,
      },
      {
        url: '/images/diagnostics/automated-pathology-lab.jpg',
        alt: 'ISO 15189 automated pathology and clinical chemistry laboratory',
        title: 'Automated Pathology Lab — Henotic Diagnostics',
        caption: '24/7 doorstep blood collection backed by 126 verified centers across Maharashtra.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'liquid-biopsy': {
    heading: 'Inside Our Liquid Biopsy NGS & ctDNA Molecular Oncology Lab',
    accentBorderClass: 'border-violet-200/80',
    accentTextClass: 'text-violet-900',
    hoverBorderClass: 'hover:border-violet-300',
    images: [
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-advanced-ngs-sequencing-platform-mobile-with-bg.webp`,
        alt: 'Ultra-deep NGS sequencing platform for liquid biopsy ctDNA testing',
        title: 'Liquid Biopsy NGS Platform — Henotic Diagnostics',
        caption: 'Ultra-deep UMI sequencing for 50+ to 500+ gene ctDNA oncology profiling.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-somatic-variant-detection-genomic-interpretation-mobile-with-bg.webp`,
        alt: 'Somatic variant detection and bioinformatics workstation at Henotic Diagnostics',
        title: 'Somatic Variant Analysis — Henotic Diagnostics',
        caption: 'Actionable EGFR, ALK, BRCA, KRAS, PIK3CA, TMB & MSI biomarker interpretation.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-molecular-oncology-reporting-clinical-review-mobile-with-bg.webp`,
        alt: 'Molecular oncology board reviewing liquid biopsy clinical report',
        title: 'Molecular Oncology Reporting — Henotic Diagnostics',
        caption: 'Ambient Streck/PAXgene blood pickup with therapy-matched AMP/ASCO/CAP reports.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'genetic-testing': {
    heading: 'Inside Our Whole Exome Sequencing & Clinical Genomics Lab',
    accentBorderClass: 'border-purple-200/80',
    accentTextClass: 'text-purple-900',
    hoverBorderClass: 'hover:border-purple-300',
    images: [
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-ngs-library-preparation-automation-mobile-with-bg.webp`,
        alt: 'Automated NGS library preparation suite for Whole Exome Sequencing',
        title: 'WES Library Preparation Lab — Henotic Diagnostics',
        caption: 'Automated robotic exome capture covering 20,000+ protein-coding genes at 100× depth.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-umi-hybrid-capture-sequencing-mobile-with-bg.webp`,
        alt: 'Hybrid-capture exome sequencing workflow for Singleton, Trio & Prenatal WES',
        title: 'Exome & mtDNA Capture — Henotic Diagnostics',
        caption: 'Singleton WES, Trio WES, Clinical Exome, Prenatal WES & mtDNA + CNV analysis.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-bioinformatics-genomic-data-analysis-mobile-with-bg.webp`,
        alt: 'Bioinformatics team classifying ACMG variants for clinical exome reports',
        title: 'ACMG Variant Interpretation — Henotic Diagnostics',
        caption: 'Board-certified geneticist ACMG classification with pre/post-test counseling.',
        width: 1200,
        height: 675,
      },
    ],
  },
};

export const GENERIC_CATEGORY_SERP_GALLERIES: Record<GenericCategorySerpSlug, SiloSerpGalleryConfig> = {
  cardiology: {
    heading: 'Inside Our Non-Invasive Cardiology & Cardiac Diagnostic Suites',
    accentBorderClass: 'border-rose-200/80',
    accentTextClass: 'text-rose-900',
    hoverBorderClass: 'hover:border-rose-300',
    images: [
      {
        url: `${CDN}/Hero%20Image/2d-echo-test-henotic-diagnostics_cta.webp`,
        alt: '2D Echocardiography and Color Doppler cardiac imaging suite at Henotic Diagnostics',
        title: '2D Echo & Color Doppler Suite — Henotic Diagnostics',
        caption: 'Real-time 2D Echocardiography, Stress Echo & ejection fraction assessment with cardiologist reporting.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Hero%20Image/holter-monitoring-henotic-diagnostics_cta.webp`,
        alt: '24/48/72-hour ambulatory Holter ECG monitoring and telemetry at Henotic Diagnostics',
        title: 'Ambulatory Holter & BP Monitoring — Henotic Diagnostics',
        caption: 'Continuous 24, 48 & 72-hour rhythm Holter plus 24-hour ambulatory blood pressure tracking.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Cardiac%20Catheterization/content/cardiac-hemodynamic-monitoring-system-henotic-diagnostics-mobile-with-bg.webp`,
        alt: 'Advanced cardiac hemodynamic monitoring and ECG evaluation suite at Henotic Diagnostics',
        title: 'Cardiac Hemodynamic Monitoring — Henotic Diagnostics',
        caption: 'Multi-parameter cardiac risk evaluation, TMT stress testing & specialist clinical correlation.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'liver-tests': {
    heading: 'Inside Our Liver FibroScan & Elastography Diagnostic Suites',
    accentBorderClass: 'border-amber-200/80',
    accentTextClass: 'text-amber-900',
    hoverBorderClass: 'hover:border-amber-300',
    images: [
      {
        url: `${CDN}/Hero%20Image/liver-fibroscan-henotic-diagnostics_cta.webp`,
        alt: 'Non-invasive FibroScan transient elastography liver stiffness testing at Henotic Diagnostics',
        title: 'Liver FibroScan & CAP Steatosis — Henotic Diagnostics',
        caption: 'Painless transient elastography measuring liver stiffness (kPa) and CAP fatty liver grading.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Ultrasound/henotic-diagnostics-sonography-ultrasound-pregnancy-scan-anomaly%20scan-nt-scan-kharghar-taloja%2C%20roadpali-navi%20mumbai.webp`,
        alt: 'High-resolution abdominal ultrasound and shear-wave liver elastography suite at Henotic Diagnostics',
        title: 'Liver Ultrasound & Elastography — Henotic Diagnostics',
        caption: 'Correlated hepatic ultrasound, portal Doppler & fibrosis staging under MD Radiologist supervision.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Laboratory/henotic-diagnostics.webp`,
        alt: 'NABL-accredited automated biochemistry lab for liver function and fibrosis panels',
        title: 'NABL Hepatic Pathology Lab — Henotic Diagnostics',
        caption: 'ISO 15189 liver enzyme, bilirubin, viral hepatitis & FIB-4 blood panels with same-day digital PDF.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'genomic-sequencing': {
    heading: 'Inside Our Next-Generation Genomic Sequencing & Bioinformatics Lab',
    accentBorderClass: 'border-indigo-200/80',
    accentTextClass: 'text-indigo-900',
    hoverBorderClass: 'hover:border-indigo-300',
    images: [
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-advanced-ngs-sequencing-platform-mobile-with-bg.webp`,
        alt: 'High-throughput NGS sequencing platform for WGS, gene panels and RNA sequencing',
        title: 'High-Throughput NGS Platform — Henotic Diagnostics',
        caption: 'Clinical-grade Whole Genome Sequencing (30×), targeted panels, RNA-seq & long-read genomics.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-bioinformatics-genomic-data-analysis-mobile-with-bg.webp`,
        alt: 'Clinical bioinformatics pipeline and ACMG genomic variant classification team',
        title: 'Genomic Bioinformatics Pipeline — Henotic Diagnostics',
        caption: 'Board-certified ACMG/AMP variant interpretation, CNV calling & clinical geneticist sign-off.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Liquid%20Bipsy%20Ngs/henotic-diagnostics-ngs-library-preparation-automation-mobile-with-bg.webp`,
        alt: 'Automated genomic DNA library preparation lab at Henotic Diagnostics',
        title: 'Automated Library Preparation — Henotic Diagnostics',
        caption: 'Barcoded EDTA/tissue sample handling with traceable ISO 15189 quality control checkpoints.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'microbiome-testing': {
    heading: 'Inside Our Gut Microbiome Sequencing & Molecular Pathology Lab',
    accentBorderClass: 'border-emerald-200/80',
    accentTextClass: 'text-emerald-900',
    hoverBorderClass: 'hover:border-emerald-300',
    images: [
      {
        url: `${CDN}/Hero%20Image/pathology-lab-henotic-diagnostics_cta.webp`,
        alt: 'Home-stabilized stool collection and molecular sample reception at Henotic Diagnostics',
        title: 'Microbiome Sample Processing — Henotic Diagnostics',
        caption: 'Doorstep DNA-stabilized stool collection with cold-chain-free ambient nucleic acid preservation.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/NIPT/next-generation-sequencing-lab-henotic-diagnostics.webp`,
        alt: 'Next-generation sequencing facility for 16S rRNA and shotgun metagenomic profiling',
        title: '16S rRNA & Metagenomic NGS Lab — Henotic Diagnostics',
        caption: 'High-depth 16S rRNA amplicon and shotgun metagenomic gut flora sequencing workflows.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Laboratory/henotic-diagnostics.webp`,
        alt: 'NABL-accredited molecular pathology lab delivering gut dysbiosis and microbiome reports',
        title: 'Microbiome Reporting & QC — Henotic Diagnostics',
        caption: 'Actionable alpha/beta diversity, SCFA pathway & dysbiosis scoring reviewed by clinical specialists.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'urology-tests': {
    heading: 'Inside Our Urodynamics, Uroflowmetry & Urology Diagnostic Suites',
    accentBorderClass: 'border-sky-200/80',
    accentTextClass: 'text-sky-900',
    hoverBorderClass: 'hover:border-sky-300',
    images: [
      {
        url: `${CDN}/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp`,
        alt: 'Private multi-specialty diagnostic imaging and urodynamic evaluation facility at Henotic Diagnostics',
        title: 'Urodynamic Diagnostic Facility — Henotic Diagnostics',
        caption: 'Discreet, specialist-supervised uroflowmetry, cystometry & pressure-flow bladder studies.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Ultrasound/henotic-diagnostics-sonography-ultrasound-pregnancy-scan-anomaly%20scan-nt-scan-kharghar-taloja%2C%20roadpali-navi%20mumbai.webp`,
        alt: 'High-resolution KUB and post-void residual bladder ultrasound suite at Henotic Diagnostics',
        title: 'Post-Void Residual Bladder Ultrasound — Henotic Diagnostics',
        caption: 'Real-time bladder volume, prostate & urinary tract ultrasound integrated with flow studies.',
        width: 1200,
        height: 675,
      },
      {
        url: `${CDN}/Trust%20Signal/reception-desk-henotic-diagnostics_hero.webp`,
        alt: 'Private patient reception and appointment coordination desk at Henotic Diagnostics',
        title: 'Dedicated Urology Care Desk — Henotic Diagnostics',
        caption: 'Fast appointment coordination, same-day digital PDF curves & urologist-ready reports.',
        width: 1200,
        height: 675,
      },
    ],
  },
};

export function isSerpGalleryCategorySlug(slug: string): slug is AnySerpGalleryCategorySlug {
  return slug in SILO_SERP_GALLERIES || slug in GENERIC_CATEGORY_SERP_GALLERIES;
}

export interface GetSerpGalleryOptions {
  keyword?: string;
  locationLabel?: string;
  primaryImageOverride?: {
    url: string;
    alt?: string;
    title?: string;
    caption?: string;
    width?: number;
    height?: number;
  };
}

function buildLocalizedSerpGallery(
  cfg: SiloSerpGalleryConfig,
  opts?: GetSerpGalleryOptions,
): {
  heading: string;
  accentBorderClass: string;
  accentTextClass: string;
  hoverBorderClass: string;
  images: [SerpGalleryImage, SerpGalleryImage, SerpGalleryImage];
} {
  const kw = opts?.keyword?.trim();
  const loc = opts?.locationLabel?.trim();

  const images: [SerpGalleryImage, SerpGalleryImage, SerpGalleryImage] = cfg.images.map(
    (img, idx) => {
      const absUrl = toAbsoluteSerpImageUrl(img.url);
      let alt = img.alt;
      let title = img.title;
      let caption = img.caption;

      if (kw && idx === 0) {
        alt = loc
          ? `${kw} in ${loc} — ${img.alt}`
          : `${kw} — ${img.alt}`;
        title = loc
          ? `${kw} in ${loc} | Henotic Diagnostics`
          : `${kw} | Henotic Diagnostics`;
      } else if (loc) {
        alt = `${img.alt} serving ${loc}`;
        caption = `${img.caption} (${loc})`;
      }

      return { ...img, url: absUrl, alt, title, caption };
    },
  ) as [SerpGalleryImage, SerpGalleryImage, SerpGalleryImage];

  const override = opts?.primaryImageOverride;
  if (override?.url) {
    const absOverride = toAbsoluteSerpImageUrl(override.url);
    const isFullBleed = !/no[-_]?bg/i.test(absOverride);
    const duplicatesOthers = absOverride === images[1].url || absOverride === images[2].url;
    if (isFullBleed && !duplicatesOthers) {
      images[0] = {
        url: absOverride,
        alt: override.alt || images[0].alt,
        title: override.title || images[0].title,
        caption: override.caption || images[0].caption,
        width: override.width || images[0].width,
        height: override.height || images[0].height,
        objectPosition: images[0].objectPosition,
      };
    }
  }

  return {
    heading: loc && kw ? `${kw} in ${loc} — Verified Clinical Suites` : cfg.heading,
    accentBorderClass: cfg.accentBorderClass,
    accentTextClass: cfg.accentTextClass,
    hoverBorderClass: cfg.hoverBorderClass,
    images,
  };
}

export function getSerpGalleryForSilo(
  category: SerpGallerySiloSlug,
  opts?: GetSerpGalleryOptions,
): {
  heading: string;
  accentBorderClass: string;
  accentTextClass: string;
  hoverBorderClass: string;
  images: [SerpGalleryImage, SerpGalleryImage, SerpGalleryImage];
} {
  return buildLocalizedSerpGallery(SILO_SERP_GALLERIES[category], opts);
}

export function getSerpGalleryForCategory(
  category: AnySerpGalleryCategorySlug,
  opts?: GetSerpGalleryOptions,
): {
  heading: string;
  accentBorderClass: string;
  accentTextClass: string;
  hoverBorderClass: string;
  images: [SerpGalleryImage, SerpGalleryImage, SerpGalleryImage];
} {
  const cfg =
    category in SILO_SERP_GALLERIES
      ? SILO_SERP_GALLERIES[category as SerpGallerySiloSlug]
      : GENERIC_CATEGORY_SERP_GALLERIES[category as GenericCategorySerpSlug];
  return buildLocalizedSerpGallery(cfg, opts);
}

export interface OgImageEntry {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: string;
}

function inferImageMimeType(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes('opengraph-image') || lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  return 'image/webp';
}

export function buildOpenGraphSerpImages(
  images: SerpGalleryImage[],
  extraFirst?: Array<{ url: string; width: number; height: number; alt: string; type?: string }>,
): OgImageEntry[] {
  const seen = new Set<string>();
  const out: OgImageEntry[] = [];

  for (const item of extraFirst ?? []) {
    if (!item?.url) continue;
    const absUrl = toAbsoluteSerpImageUrl(item.url);
    if (seen.has(absUrl)) continue;
    seen.add(absUrl);
    out.push({
      url: absUrl,
      width: item.width,
      height: item.height,
      alt: item.alt,
      type: item.type || inferImageMimeType(absUrl),
    });
  }

  for (const img of images) {
    const absUrl = toAbsoluteSerpImageUrl(img.url);
    if (seen.has(absUrl)) continue;
    seen.add(absUrl);
    out.push({
      url: absUrl,
      width: img.width,
      height: img.height,
      alt: img.alt,
      type: inferImageMimeType(absUrl),
    });
  }

  return out;
}

export function buildSerpGalleryJsonLd(
  canonicalUrl: string,
  heading: string,
  images: SerpGalleryImage[],
): Record<string, unknown> {
  const imageNodes = images.map((img, idx) => {
    const absUrl = toAbsoluteSerpImageUrl(img.url);
    return {
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#serp-image-${idx + 1}`,
      url: absUrl,
      contentUrl: absUrl,
      name: img.title,
      caption: img.caption,
      width: img.width,
      height: img.height,
      representativeOfPage: idx === 0,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    };
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageGallery',
        '@id': `${canonicalUrl}#serp-gallery`,
        name: heading,
        url: canonicalUrl,
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
        associatedMedia: imageNodes.map((n) => ({ '@id': n['@id'] })),
      },
      ...imageNodes,
    ],
  };
}
