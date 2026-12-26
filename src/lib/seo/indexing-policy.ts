import type { Metadata } from 'next';
import { REGION_LOCATIONS, getLocationBySlug } from '../../config/locations';
import { services } from '../../config/services';
import { calculateHaversineKm, getDistanceFromHubKm } from './geo-utils';
import { servicePath, serviceLocationPath } from '../pseo/urls';
import { DEPRECATED_REGIONS, DUPLICATE_RAIGAD_LOCATIONS } from './location-constants';
export { DEPRECATED_REGIONS, DUPLICATE_RAIGAD_LOCATIONS };

export const BASE_URL = 'https://www.henoticdiagnostics.com';

/**
 * Deterministic sitemap lastmod date updated only on structural content/catalog releases
 * (never computed per request via `new Date()`).
 */
export const SITEMAP_LASTMOD = '2026-12-05';

export type LocationTier = '1A' | '1B' | '2' | '2P' | '3';

export interface IndexingDirective {
  index: boolean;
  follow: boolean;
  canonicalUrl: string;
  includeInSitemap: boolean;
  reason: string;
}

export interface L3IndexingDirective extends IndexingDirective {
  tier: LocationTier;
}

/**
 * Legacy 301/308 synonym redirects enforced in next.config.js.
 */
export const REDIRECTED_SYNONYM_SERVICES: Record<string, string> = {
  'ecg-test': 'ecg',
  'electrocardiogram': 'ecg',
  '2d-echo-test': '2d-echo',
  'echo-test': '2d-echo',
  'echocardiography': '2d-echo',
  'whole-body-pet-scan': 'whole-body-pet-ct',
  'pet-scan': 'pet-ct',
};

/**
 * Pure typo / broken-token NIPT slugs 301-redirected in next.config.js.
 */
export const TYPO_REDIRECT_SLUGS: Record<string, string> = {
  'nippt': 'nipt-test',
  'nip-t-test': 'nipt-test',
  'npt-test-pregnancy': 'nipt-test',
};

/**
 * Union of all service slugs that issue permanent HTTP redirects (301/308).
 */
export const ALL_REDIRECTED_SERVICE_SLUGS: Record<string, string> = {
  ...REDIRECTED_SYNONYM_SERVICES,
  ...TYPO_REDIRECT_SLUGS,
};

/**
 * Legacy flat `/services/[slug]` Allergy URLs 301-redirected into the 4-level
 * `/services/allergy-testing` physical silo in `next.config.js`.
 */
export const ALLERGY_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'allergy-test': '/services/allergy-testing/allergy-blood-test',
  'allergy-blood-test': '/services/allergy-testing/allergy-blood-test',
  'allergy-test-cost': '/services/allergy-testing/allergy-blood-test',
  'allergy-test-price': '/services/allergy-testing/allergy-blood-test',
  'allergy-test-near-me': '/services/allergy-testing/allergy-blood-test',
  'allergy-screening-test': '/services/allergy-testing/allergy-blood-test',
  'allergy-diagnosis-test': '/services/allergy-testing/allergy-blood-test',
  'comprehensive-allergy-test': '/services/allergy-testing/comprehensive-allergy-panel',
  'allergy-panel-test': '/services/allergy-testing/comprehensive-allergy-panel',
  'allergy-profile-test': '/services/allergy-testing/comprehensive-allergy-panel',
  'allergy-testing-lab': '/services/allergy-testing',
};

/**
 * Allergy Testing hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/allergy-testing` physical silo (excluded from legacy flat sitemaps).
 */
export const ALLERGY_SILO_ONLY_SLUGS = new Set<string>([
  'allergy-testing',
  'allergy-blood-test',
  'comprehensive-allergy-panel',
  'food-allergy-test',
  'drug-allergy-test',
  'respiratory-inhalant-allergy-test',
]);

/**
 * Legacy flat `/services/[slug]` NIPT/NIPS/typo URLs 301-redirected into the 4-level
 * `/services/prenatal-testing` physical silo in `next.config.js`.
 */
export const NIPT_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'nipt-test': '/services/prenatal-testing/nipt-test',
  'nips-test': '/services/prenatal-testing/nipt-test',
  nips: '/services/prenatal-testing/nipt-test',
  'nipt-non-invasive-prenatal-testing': '/services/prenatal-testing/nipt-test',
  'blood-test-nipt': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-diagnosis': '/services/prenatal-testing/nipt-test',
  'price-of-nipt-test': '/services/prenatal-testing/nipt-test',
  'nipt-lab-test': '/services/prenatal-testing/nipt-test',
  'down-syndrome-prenatal-diagnosis': '/services/prenatal-testing/nipt-basic-trisomy-screening',
  'nipt-test-in-pregnancy-cost': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-screening-nipt': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-test-nipt': '/services/prenatal-testing/nipt-test',
  'prenatal-down-syndrome': '/services/prenatal-testing/nipt-basic-trisomy-screening',
  'nipt-testing-cost': '/services/prenatal-testing/nipt-test',
  'nipt-test-pregnancy': '/services/prenatal-testing/nipt-test',
  'nipt-test-for-pregnancy': '/services/prenatal-testing/nipt-test',
  'non-invasive-prenatal-screening-test': '/services/prenatal-testing/nipt-test',
  'cost-for-nipt-test': '/services/prenatal-testing/nipt-test',
  'pregnancy-test-nipt': '/services/prenatal-testing/nipt-test',
  nippt: '/services/prenatal-testing/nipt-test',
  'nip-t-test': '/services/prenatal-testing/nipt-test',
  'npt-test-pregnancy': '/services/prenatal-testing/nipt-test',
};

/**
 * NIPT hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/prenatal-testing` physical silo (excluded from legacy flat sitemaps).
 */
export const NIPT_SILO_ONLY_SLUGS = new Set<string>([
  'prenatal-testing',
  'nipt-test',
  'nipt-basic-trisomy-screening',
  'comprehensive-nipt-genome-wide',
  'advanced-nipt-microdeletion-panel',
  'nipt-twin-ivf-screening',
]);

/**
 * Legacy flat `/services/[slug]` DEXA/BMD/DXA/Osteoporosis URLs 301-redirected
 * into the 4-level `/services/bone-health` physical silo in `next.config.js`.
 */
export const DEXA_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'dexa-bone-scan': '/services/bone-health/dexa-bone-scan',
  'bone-density-test': '/services/bone-health/dexa-bone-scan',
  'bmd-test': '/services/bone-health/dexa-bone-scan',
  'dexa-scan': '/services/bone-health/dexa-bone-scan',
  'bone-mineral-density-test': '/services/bone-health/dexa-bone-scan',
  'bone-density-scan': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-near-me': '/services/bone-health/dexa-bone-scan',
  'dexa-near-me': '/services/bone-health/dexa-bone-scan',
  'dxa-near-me': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-price': '/services/bone-health/dexa-bone-scan',
  'bone-density-test-cost': '/services/bone-health/dexa-bone-scan',
  'bone-density-test-price': '/services/bone-health/dexa-bone-scan',
  'bmd-test-price': '/services/bone-health/dexa-bone-scan',
  'bmd-test-cost': '/services/bone-health/dexa-bone-scan',
  'bone-mineral-density-test-price': '/services/bone-health/dexa-bone-scan',
  'bone-mineral-density-test-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-test-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-test-price': '/services/bone-health/dexa-bone-scan',
  'cost-of-dexa': '/services/bone-health/dexa-bone-scan',
  'cost-of-dxa-scan': '/services/bone-health/dexa-bone-scan',
  'dxa-cost': '/services/bone-health/dexa-bone-scan',
  'bone-densitometry-test-cost': '/services/bone-health/dexa-bone-scan',
  'dexa-test': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-test': '/services/bone-health/dexa-bone-scan',
  'bone-densitometry-test': '/services/bone-health/dexa-bone-scan',
  'dexa-bone-density': '/services/bone-health/dexa-bone-scan',
  'dxa-bone-density': '/services/bone-health/dexa-bone-scan',
  'bmd-dexa-scan': '/services/bone-health/dexa-bone-scan',
  'bmd-dexa': '/services/bone-health/dexa-bone-scan',
  'bmd-dxa': '/services/bone-health/dexa-bone-scan',
  'dexa-bone-densitometry': '/services/bone-health/dexa-bone-scan',
  'bone-density-exam': '/services/bone-health/dexa-bone-scan',
  'bone-scan-test': '/services/bone-health/dexa-bone-scan',
  'dexa-scan-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-scan-for-visceral-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-test-for-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dexa-scan-and-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'dxa-body-fat': '/services/bone-health/dexa-scan-body-fat',
  'osteoporosis-screening': '/services/bone-health/osteoporosis-screening',
  'dexa-scan-osteoporosis': '/services/bone-health/osteoporosis-screening',
  'dexa-for-osteoporosis': '/services/bone-health/osteoporosis-screening',
  'dexa-test-for-osteoporosis': '/services/bone-health/osteoporosis-screening',
  'osteoporosis-on-dexa-scan': '/services/bone-health/osteoporosis-screening',
  'osteoporosis-dxa-scan': '/services/bone-health/osteoporosis-screening',
  'dxa-scan-osteoporosis': '/services/bone-health/osteoporosis-screening',
};

/**
 * Bone Health & DEXA hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/bone-health` physical silo (excluded from legacy flat sitemaps).
 */
export const DEXA_SILO_ONLY_SLUGS = new Set<string>([
  'bone-health',
  'dexa-bone-scan',
  'lumbar-spine-hip-dexa-scan',
  'osteoporosis-screening',
  'dexa-scan-body-fat',
  'single-site-bmd-dexa-scan',
]);

/**
 * All 16 legacy flat Liquid Biopsy `/services/*` slugs permanently 301-redirected
 * into the 4-level `/services/liquid-biopsy` physical silo.
 */
export const LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'liquid-biopsy-ngs': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-cost': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-price': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-blood-test': '/services/liquid-biopsy/targeted-liquid-biopsy-panel',
  'liquid-biopsy-for-cancer': '/services/liquid-biopsy/liquid-biopsy-for-cancer',
  'liquid-biopsy-testing-laboratory': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-near-me': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-diagnostic-services': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'advanced-liquid-biopsy-test': '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp',
  'liquid-biopsy-test-booking': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-cancer-test-price': '/services/liquid-biopsy/liquid-biopsy-for-cancer',
  'liquid-biopsy-sample-collection': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-test-centre': '/services/liquid-biopsy/liquid-biopsy-ngs',
  'liquid-biopsy-molecular-testing': '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp',
  'liquid-biopsy-lab-near-me': '/services/liquid-biopsy/liquid-biopsy-ngs',
};

/**
 * Liquid Biopsy NGS hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/liquid-biopsy` physical silo (excluded from legacy flat sitemaps).
 */
export const LIQUID_BIOPSY_SILO_ONLY_SLUGS = new Set<string>([
  'liquid-biopsy',
  'liquid-biopsy-ngs',
  'targeted-liquid-biopsy-panel',
  'comprehensive-liquid-biopsy-cgp',
  'ctdna-mrd-liquid-biopsy',
  'liquid-biopsy-for-cancer',
]);

/**
 * All 26 legacy flat Health Checkup `/services/*` slugs permanently 301-redirected
 * into the 4-level `/services/health-checkups` physical silo.
 */
export const HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'health-checkup': '/services/health-checkups/full-body-checkup',
  'full-body-check-up': '/services/health-checkups/full-body-checkup',
  'preventive-health-checkup': '/services/health-checkups/full-body-checkup',
  'preventive-health-screening': '/services/health-checkups/full-body-checkup',
  'annual-health-checkup': '/services/health-checkups/full-body-checkup',
  'wellness-screening': '/services/health-checkups/full-body-checkup',
  'health-screening': '/services/health-checkups/full-body-checkup',
  'family-health-checkup': '/services/health-checkups/full-body-checkup',
  'master-health-checkup': '/services/health-checkups/master-health-checkup',
  'executive-health-checkup': '/services/health-checkups/master-health-checkup',
  'executive-health-screening': '/services/health-checkups/master-health-checkup',
  'women-health-checkup': '/services/health-checkups/women-health-checkup',
  'women-health-screening': '/services/health-checkups/women-health-checkup',
  'men-health-checkup': '/services/health-checkups/men-health-checkup',
  'men-health-screening': '/services/health-checkups/men-health-checkup',
  'senior-citizen-health-checkup': '/services/health-checkups/senior-citizen-health-checkup',
  'senior-health-checkup': '/services/health-checkups/senior-citizen-health-checkup',
  'corporate-health-checkup': '/services/health-checkups/corporate-health-checkup',
  'employee-health-checkup': '/services/health-checkups/corporate-health-checkup',
  'pre-employment-health-checkup': '/services/health-checkups/corporate-health-checkup',
  'heart-health-checkup': '/services/health-checkups/heart-health-checkup',
  'cardiac-health-checkup': '/services/health-checkups/heart-health-checkup',
  'diabetes-health-checkup': '/services/health-checkups/diabetes-health-checkup',
  'diabetes-health-screening': '/services/health-checkups/diabetes-health-checkup',
  'cancer-screening': '/services/health-checkups/cancer-screening',
  'cancer-screening-package': '/services/health-checkups/cancer-screening',
};

/**
 * Health Checkups hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/health-checkups` physical silo (excluded from legacy flat sitemaps).
 */
export const HEALTH_CHECKUP_SILO_ONLY_SLUGS = new Set<string>([
  'health-checkups',
  'full-body-checkup',
  'master-health-checkup',
  'women-health-checkup',
  'men-health-checkup',
  'senior-citizen-health-checkup',
  'corporate-health-checkup',
  'heart-health-checkup',
  'diabetes-health-checkup',
  'cancer-screening',
]);

/**
 * All 34 legacy flat Ultrasound & Sonography `/services/*` slugs permanently 301-redirected
 * into the 4-level `/services/ultrasound-sonography` physical silo.
 */
export const ULTRASOUND_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  ultrasound: '/services/ultrasound-sonography/ultrasound-scan',
  sonography: '/services/ultrasound-sonography/ultrasound-scan',
  'usg-scan': '/services/ultrasound-sonography/ultrasound-scan',
  'whole-abdomen-ultrasound': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'whole-abdomen-sonography': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'abdominal-ultrasound': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'abdomen-pelvis-ultrasound': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'upper-abdomen-sonography': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'lower-abdomen-sonography': '/services/ultrasound-sonography/whole-abdomen-ultrasound',
  'pelvic-ultrasound': '/services/ultrasound-sonography/pelvic-ultrasound',
  'transvaginal-ultrasound': '/services/ultrasound-sonography/pelvic-ultrasound',
  'transrectal-ultrasound': '/services/ultrasound-sonography/pelvic-ultrasound',
  'kub-ultrasound': '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound',
  'kidney-ultrasound': '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound',
  'prostate-ultrasound': '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound',
  'scrotal-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'testicular-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'groin-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'inguinal-ultrasound': '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound',
  'thyroid-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'neck-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'neck-sonography': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'parotid-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'salivary-gland-ultrasound': '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound',
  'breast-ultrasound': '/services/ultrasound-sonography/breast-axilla-ultrasound',
  'axilla-ultrasound': '/services/ultrasound-sonography/breast-axilla-ultrasound',
  'musculoskeletal-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'soft-tissue-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'vascular-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'small-parts-ultrasound': '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound',
  'guided-ultrasound': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
  'guided-fnac': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
  'guided-biopsy': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
  'ultrasound-guided-procedure': '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
};

/**
 * Ultrasound & Sonography hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/ultrasound-sonography` physical silo (excluded from legacy flat sitemaps).
 */
export const ULTRASOUND_SILO_ONLY_SLUGS = new Set<string>([
  'ultrasound-sonography',
  'ultrasound-scan',
  'whole-abdomen-ultrasound',
  'pelvic-ultrasound',
  'kub-kidney-prostate-ultrasound',
  'scrotal-groin-hernia-ultrasound',
  'thyroid-neck-parotid-ultrasound',
  'breast-axilla-ultrasound',
  'msk-soft-tissue-vascular-ultrasound',
  'ultrasound-guided-fnac-biopsy',
]);

/**
 * All 31 legacy flat Pregnancy & Fetal Medicine `/services/*` slugs (30 requested + `fetal-echo`)
 * permanently 301-redirected into the 4-level `/services/pregnancy-fetal-medicine` physical silo.
 */
export const PREGNANCY_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'pregnancy-sonography': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'obstetric-ultrasound': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'antenatal-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'first-trimester-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'second-trimester-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'third-trimester-scan': '/services/pregnancy-fetal-medicine/pregnancy-sonography',
  'early-pregnancy-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'pregnancy-dating-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'dating-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'viability-scan': '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan',
  'nt-scan': '/services/pregnancy-fetal-medicine/nt-scan',
  'anomaly-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'target-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'targeted-anomaly-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'level-2-scan': '/services/pregnancy-fetal-medicine/anomaly-level-2-scan',
  'growth-scan': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'fetal-growth-scan': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'fetal-wellbeing-scan': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'fetal-weight-estimation': '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan',
  'cervical-length-scan': '/services/pregnancy-fetal-medicine/cervical-length-scan',
  'fetal-doppler': '/services/pregnancy-fetal-medicine/fetal-doppler-study',
  'fetal-doppler-study': '/services/pregnancy-fetal-medicine/fetal-doppler-study',
  'fetal-echocardiography': '/services/pregnancy-fetal-medicine/fetal-echocardiography',
  'fetal-echo': '/services/pregnancy-fetal-medicine/fetal-echocardiography',
  'biophysical-profile': '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan',
  'fetal-bpp': '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan',
  'bpp-scan': '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan',
  'high-risk-pregnancy-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
  'multiple-pregnancy-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
  'twin-pregnancy-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
  'fetal-medicine-scan': '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan',
};

/**
 * Pregnancy & Fetal Medicine hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/pregnancy-fetal-medicine` physical silo (excluded from legacy flat sitemaps).
 */
export const PREGNANCY_SILO_ONLY_SLUGS = new Set<string>([
  'pregnancy-fetal-medicine',
  'pregnancy-sonography',
  'early-pregnancy-dating-viability-scan',
  'nt-scan',
  'anomaly-level-2-scan',
  'fetal-growth-wellbeing-scan',
  'cervical-length-scan',
  'fetal-doppler-study',
  'fetal-echocardiography',
  'biophysical-profile-bpp-scan',
  'high-risk-twin-fetal-medicine-scan',
]);

/**
 * Doppler Studies 4-level silo redirected legacy flat URLs (21 total slugs).
 */
export const DOPPLER_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'color-doppler': '/services/doppler-studies/color-doppler',
  'doppler-scan': '/services/doppler-studies/color-doppler',
  'vascular-doppler': '/services/doppler-studies/color-doppler',
  'vascular-color-doppler': '/services/doppler-studies/color-doppler',
  'carotid-doppler': '/services/doppler-studies/carotid-doppler',
  'carotid-artery-doppler': '/services/doppler-studies/carotid-doppler',
  'renal-doppler': '/services/doppler-studies/renal-doppler',
  'arterial-doppler': '/services/doppler-studies/arterial-peripheral-doppler',
  'peripheral-arterial-doppler': '/services/doppler-studies/arterial-peripheral-doppler',
  'lower-limb-doppler': '/services/doppler-studies/lower-limb-doppler',
  'upper-limb-doppler': '/services/doppler-studies/upper-limb-doppler',
  'deep-vein-thrombosis-scan': '/services/doppler-studies/deep-vein-thrombosis-scan',
  'dvt-doppler': '/services/doppler-studies/deep-vein-thrombosis-scan',
  'venous-doppler': '/services/doppler-studies/venous-doppler-insufficiency',
  'venous-insufficiency-scan': '/services/doppler-studies/venous-doppler-insufficiency',
  'pregnancy-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'obstetric-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'uterine-artery-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'uterine-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'umbilical-artery-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
  'middle-cerebral-artery-doppler': '/services/doppler-studies/pregnancy-obstetric-doppler',
};

/**
 * Doppler Studies hub & canonical pillar slugs owned exclusively by the 4-level
 * `/services/doppler-studies` physical silo (excluded from legacy flat sitemaps).
 */
export const DOPPLER_SILO_ONLY_SLUGS = new Set<string>([
  'doppler-studies',
  'color-doppler',
  'carotid-doppler',
  'renal-doppler',
  'arterial-peripheral-doppler',
  'lower-limb-doppler',
  'upper-limb-doppler',
  'deep-vein-thrombosis-scan',
  'venous-doppler-insufficiency',
  'pregnancy-obstetric-doppler',
]);

/**
 * All 9 legacy flat Diagnostic Services /services/* slugs permanently 301-redirected
 * into the 4-level /services/diagnostic-services physical silo (excluding diagnostic-services
 * itself, which IS the 200 OK Category Silo Hub).
 */
export const DIAGNOSTIC_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'diagnostic-center': '/services/diagnostic-services/diagnostic-center',
  'medical-diagnostics': '/services/diagnostic-services/diagnostic-center',
  'radiology-center': '/services/diagnostic-services/radiology-center',
  'radiology-services': '/services/diagnostic-services/radiology-center',
  'medical-imaging-center': '/services/diagnostic-services/medical-imaging-center',
  'diagnostic-imaging': '/services/diagnostic-services/medical-imaging-center',
  'medical-imaging': '/services/diagnostic-services/medical-imaging-center',
  'pathology-lab': '/services/diagnostic-services/pathology-lab',
  'diagnostic-lab': '/services/diagnostic-services/diagnostic-lab',
};

/**
 * Diagnostic Services hub & canonical pillar slugs owned exclusively by the 4-level
 * /services/diagnostic-services physical silo (excluded from legacy flat sitemaps).
 */
export const DIAGNOSTIC_SILO_ONLY_SLUGS = new Set<string>([
  'diagnostic-services',
  'diagnostic-center',
  'radiology-center',
  'medical-imaging-center',
  'pathology-lab',
  'diagnostic-lab',
]);

/**
 * All 24 legacy flat Pathology & Lab Tests /services/* slugs permanently 301-redirected
 * into the 4-level /services/pathology-lab-tests physical silo.
 */
export const PATHOLOGY_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'blood-test': '/services/pathology-lab-tests/blood-test',
  'lab-test': '/services/pathology-lab-tests/blood-test',
  'pathology-test': '/services/pathology-lab-tests/blood-test',
  'home-blood-collection': '/services/pathology-lab-tests/blood-test',
  'cbc-test': '/services/pathology-lab-tests/cbc-test',
  'lipid-profile': '/services/pathology-lab-tests/lipid-profile',
  'thyroid-test': '/services/pathology-lab-tests/thyroid-test',
  'thyroid-profile': '/services/pathology-lab-tests/thyroid-test',
  'liver-function-test': '/services/pathology-lab-tests/liver-function-test',
  'kidney-function-test': '/services/pathology-lab-tests/kidney-function-test',
  'hba1c-test': '/services/pathology-lab-tests/hba1c-test',
  'diabetes-test': '/services/pathology-lab-tests/hba1c-test',
  'vitamin-d-test': '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
  'vitamin-b12-test': '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
  'iron-profile': '/services/pathology-lab-tests/vitamin-d-b12-iron-profile',
  'urine-test': '/services/pathology-lab-tests/urine-stool-microscopy-test',
  'stool-test': '/services/pathology-lab-tests/urine-stool-microscopy-test',
  'hormone-test': '/services/pathology-lab-tests/hormone-tumor-marker-test',
  'tumor-marker-test': '/services/pathology-lab-tests/hormone-tumor-marker-test',
  'infection-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'covid-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'dengue-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'malaria-test': '/services/pathology-lab-tests/fever-infection-blood-test',
  'typhoid-test': '/services/pathology-lab-tests/fever-infection-blood-test',
};

/**
 * Pathology & Lab Tests hub & 11 canonical pillar slugs owned exclusively by the 4-level
 * /services/pathology-lab-tests physical silo (excluded from legacy flat sitemaps).
 */
export const PATHOLOGY_SILO_ONLY_SLUGS = new Set<string>([
  'pathology-lab-tests',
  'blood-test',
  'cbc-test',
  'lipid-profile',
  'thyroid-test',
  'liver-function-test',
  'kidney-function-test',
  'hba1c-test',
  'vitamin-d-b12-iron-profile',
  'urine-stool-microscopy-test',
  'hormone-tumor-marker-test',
  'fever-infection-blood-test',
]);

/**
 * All 9 legacy flat Breast Imaging /services/* slugs permanently 301-redirected
 * into the 4-level /services/breast-imaging physical silo (excluding breast-imaging
 * itself, which IS the 200 OK Category Silo Hub).
 */
export const BREAST_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  mammography: '/services/breast-imaging/mammography',
  'digital-mammography': '/services/breast-imaging/mammography',
  '3d-mammography': '/services/breast-imaging/3d-mammography',
  'digital-breast-tomosynthesis': '/services/breast-imaging/3d-mammography',
  '3d-breast-imaging': '/services/breast-imaging/3d-mammography',
  sonomammography: '/services/breast-imaging/sonomammography',
  'breast-cancer-screening': '/services/breast-imaging/breast-cancer-screening',
  'breast-screening': '/services/breast-imaging/breast-cancer-screening',
  'breast-diagnostics': '/services/breast-imaging/breast-diagnostics',
};

/**
 * Breast Imaging hub & 5 canonical pillar slugs owned exclusively by the 4-level
 * /services/breast-imaging physical silo (excluded from legacy flat sitemaps).
 */
export const BREAST_SILO_ONLY_SLUGS = new Set<string>([
  'breast-imaging',
  'mammography',
  '3d-mammography',
  'sonomammography',
  'breast-cancer-screening',
  'breast-diagnostics',
]);

/**
 * All 11 legacy flat Women's Health & Fertility /services/* slugs permanently 301-redirected
 * into the 4-level /services/womens-fertility physical silo (excluding womens-fertility
 * itself, which IS the 200 OK Category Silo Hub).
 */
export const FERTILITY_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'follicular-study': '/services/womens-fertility/follicular-study',
  'ovulation-study': '/services/womens-fertility/follicular-study',
  'ovulation-monitoring': '/services/womens-fertility/follicular-study',
  'fertility-monitoring': '/services/womens-fertility/follicular-study',
  'fertility-scan': '/services/womens-fertility/fertility-scan',
  'fertility-assessment': '/services/womens-fertility/fertility-scan',
  'pelvic-scan-for-fertility': '/services/womens-fertility/fertility-scan',
  'gynecology-ultrasound': '/services/womens-fertility/gynecology-ultrasound',
  'reproductive-health-screening': '/services/womens-fertility/reproductive-health-screening',
  'hsg-test': '/services/womens-fertility/hsg-test',
  'ssg-test': '/services/womens-fertility/ssg-test',
};

/**
 * Women's Health & Fertility hub & 6 canonical pillar slugs owned exclusively by the 4-level
 * /services/womens-fertility physical silo (excluded from legacy flat sitemaps).
 */
export const FERTILITY_SILO_ONLY_SLUGS = new Set<string>([
  'womens-fertility',
  'follicular-study',
  'fertility-scan',
  'gynecology-ultrasound',
  'reproductive-health-screening',
  'hsg-test',
  'ssg-test',
]);

/**
 * All 39 legacy flat MRI /services/* slugs permanently 301-redirected
 * into the 4-level /services/mri-services physical silo.
 */
export const MRI_SILO_REDIRECTED_SLUGS: Record<string, string> = {
  'mri-scan': '/services/mri-services/mri-scan',
  'contrast-mri': '/services/mri-services/mri-scan',
  'mri-brain': '/services/mri-services/mri-brain',
  'brain-mri': '/services/mri-services/mri-brain',
  'mri-brain-screening': '/services/mri-services/mri-brain',
  'mri-spine': '/services/mri-services/mri-spine',
  'spine-mri': '/services/mri-services/mri-spine',
  'cervical-spine-mri': '/services/mri-services/mri-spine',
  'lumbar-spine-mri': '/services/mri-services/mri-spine',
  'whole-spine-mri': '/services/mri-services/mri-spine',
  'mri-neck': '/services/mri-services/mri-head-neck-ent',
  'mri-pituitary': '/services/mri-services/mri-head-neck-ent',
  'mri-orbit': '/services/mri-services/mri-head-neck-ent',
  'mri-face': '/services/mri-services/mri-head-neck-ent',
  'mri-paranasal-sinus': '/services/mri-services/mri-head-neck-ent',
  'mri-knee': '/services/mri-services/mri-knee',
  'knee-mri': '/services/mri-services/mri-knee',
  'mri-shoulder': '/services/mri-services/mri-shoulder',
  'shoulder-mri': '/services/mri-services/mri-shoulder',
  'mri-joint': '/services/mri-services/mri-joints-msk',
  'mri-hip': '/services/mri-services/mri-joints-msk',
  'mri-thigh': '/services/mri-services/mri-joints-msk',
  'mri-ankle': '/services/mri-services/mri-joints-msk',
  'mri-foot': '/services/mri-services/mri-joints-msk',
  'mri-elbow': '/services/mri-services/mri-joints-msk',
  'mri-wrist': '/services/mri-services/mri-joints-msk',
  'mri-hand': '/services/mri-services/mri-joints-msk',
  'abdominal-mri': '/services/mri-services/mri-abdomen-pelvis',
  'mri-whole-abdomen': '/services/mri-services/mri-abdomen-pelvis',
  'pelvis-mri': '/services/mri-services/mri-abdomen-pelvis',
  'mri-enterography': '/services/mri-services/mri-abdomen-pelvis',
  'mri-mrcp': '/services/mri-services/mri-mrcp',
  'mrcp-scan': '/services/mri-services/mri-mrcp',
  'mri-angiography': '/services/mri-services/mri-angiography',
  'mr-angiography': '/services/mri-services/mri-angiography',
  'cardiac-mri': '/services/mri-services/cardiac-mri',
  'mri-prostate': '/services/mri-services/mri-prostate',
  'breast-mri': '/services/mri-services/breast-mri',
  'whole-body-mri': '/services/mri-services/whole-body-mri',
};

/**
 * MRI Services hub & 14 canonical pillar slugs owned exclusively by the 4-level
 * /services/mri-services physical silo (excluded from legacy flat sitemaps).
 */
export const MRI_SILO_ONLY_SLUGS = new Set<string>([
  'mri-services',
  'mri-scan',
  'mri-brain',
  'mri-spine',
  'mri-head-neck-ent',
  'mri-knee',
  'mri-shoulder',
  'mri-joints-msk',
  'mri-abdomen-pelvis',
  'mri-mrcp',
  'mri-angiography',
  'cardiac-mri',
  'mri-prostate',
  'breast-mri',
  'whole-body-mri',
]);

/**
 * Inpatient hospital surgical procedures that do not have L2/L3 neighborhood pages.
 */
export const HOSPITAL_SURGICAL_SERVICES = new Set<string>([
  'angioplasty',
  'tavr',
  'cardiac-catheterization',
]);

/**
 * Raigad location slugs that already redirect to canonical Navi Mumbai nodes.
 */
/**
 * Deprecated synthetic region key redirected in next.config.js (re-exported from `./location-constants`).
 */

/**
 * Intentional keyword/pricing variants and exact word-order permutations:
 * L1 guide pages remain live; L2/L3 trees consolidate canonical -> primary slug
 * and are excluded from XML sitemaps and internal links.
 */
export const CANONICAL_VARIANT_TO_PRIMARY: Record<string, string> = {
  // (MRI duplicates moved into 4-level /services/mri-services silo)
  // CT exact permutations & suffix duplicates (2)
  'brain-ct-scan': 'ct-brain',
  'ct-coronary-angiography': 'coronary-ct-angiography',
  // PET-CT & Nuclear Medicine duplicates (6)
  'fapi-pet-scan': 'fapi-pet-ct',
  'dota-pet-scan': 'dota-pet-ct',
  'dopa-scan': 'dopa-pet-ct',
  'bone-scintigraphy': 'bone-scan',
  'thyroid-scintigraphy': 'thyroid-scan',
  'ec-renal-scan': 'ec-scan',
  // Liver / FibroScan duplicates (Doppler duplicates moved into 4-level /services/doppler-studies silo)
  'fibroscan-test': 'fibroscan',
  'liver-fibroscan': 'fibroscan',
  'hepatic-elastography': 'liver-elastography',
  // (Pathology thyroid-profile moved into 4-level /services/pathology-lab-tests silo)
  // Genetics duplicates (5)
  'genetic-counselling-service': 'genetic-counselling',
  'chromosomal-testing': 'chromosomal-analysis',
  'chromosome-analysis': 'chromosomal-analysis',
  'carrier-testing': 'carrier-screening',
  'fertility-genetic-screening': 'fertility-genetic-test',
  // Whole Exome Sequencing (WES) clinical variant pillars → canonical L2/L3 primary 'whole-exome-sequencing' (L1 & 4-level silo stay independently indexed)
  'prenatal-whole-exome-sequencing': 'whole-exome-sequencing',
  'whole-exome-sequencing-mitochondrial-dna': 'whole-exome-sequencing',
};

/**
 * Baseline 49 core high-intent services (retained as exported subset for compatibility).
 */
export const TIER2_CORE_SERVICES = new Set<string>([
  // Diagnostic Center & Checkups (7)
  'diagnostic-center',
  'pathology-lab',
  'health-checkup',
  'full-body-check-up',
  'master-health-checkup',
  'executive-health-checkup',
  'senior-citizen-health-checkup',
  // Pathology & Blood (8)
  'blood-test',
  'home-blood-collection',
  'cbc-test',
  'thyroid-test',
  'lipid-profile',
  'liver-function-test',
  'kidney-function-test',
  'hba1c-test',
  // MRI (6)
  'mri-scan',
  'mri-brain',
  'mri-spine',
  'mri-knee',
  'mri-shoulder',
  'whole-body-mri',
  // CT (6)
  'ct-scan',
  'hrct-chest',
  'ct-brain',
  'ct-angiography',
  'coronary-ct-angiography',
  'abdomen-ct-scan',
  // PET-CT & Nuclear (4)
  'pet-ct',
  'whole-body-pet-ct',
  'fdg-pet-ct',
  'psma-pet-scan',
  // Ultrasound & Pregnancy (7)
  'ultrasound',
  'sonography',
  'abdominal-ultrasound',
  'pregnancy-sonography',
  'nt-scan',
  'anomaly-scan',
  'color-doppler',
  // Breast, Women, Bone & Liver (5)
  'mammography',
  '3d-mammography',
  'dexa-bone-scan',
  'fibroscan',
  'follicular-study',
  // Cardiology (4)
  '2d-echo',
  'ecg',
  'tmt-test',
  'holter-monitoring',
  // Genetics & Genomics (2)
  'nipt-test',
  'whole-exome-sequencing',
]);

/**
 * Value- & intent-evaluated Tier 2 metro service set (107 services):
 * rescues high-demand, priced, and partner/home-collection-fulfillable investigations across
 * Mumbai and Thane metro corridors while keeping ultra-niche genomic analytes out of Tier 2.
 */
export const TIER2_VALUE_SERVICES = new Set<string>([
  ...TIER2_CORE_SERVICES,
  // Home-collectable pathology & preventive checkups (17)
  'vitamin-d-test',
  'vitamin-b12-test',
  'diabetes-test',
  'iron-profile',
  'hormone-test',
  'allergy-blood-test',
  'tumor-marker-test',
  'dengue-test',
  'preventive-health-checkup',
  'women-health-checkup',
  'men-health-checkup',
  'heart-health-checkup',
  'cancer-screening',
  'corporate-health-checkup',
  'pre-employment-health-checkup',
  'karyotype-test',
  'gut-microbiome-test',
  // Pregnancy, Ultrasound, Breast & Doppler (21)
  'pelvic-ultrasound',
  'abdomen-pelvis-ultrasound',
  'whole-abdomen-ultrasound',
  'kub-ultrasound',
  'thyroid-ultrasound',
  'breast-ultrasound',
  'transvaginal-ultrasound',
  'early-pregnancy-scan',
  'dating-scan',
  'first-trimester-scan',
  'growth-scan',
  'fetal-doppler',
  'fetal-echocardiography',
  'digital-mammography',
  'sonomammography',
  'carotid-doppler',
  'venous-doppler',
  'arterial-doppler',
  'renal-doppler',
  'hsg-test',
  'fertility-scan',
  // High-demand MRI, CT, PET-CT, Cardiology & Urology (20)
  'cervical-spine-mri',
  'lumbar-spine-mri',
  'whole-spine-mri',
  'pelvis-mri',
  'cardiac-mri',
  'mri-mrcp',
  'mri-angiography',
  'hrct-scan',
  'chest-ct-scan',
  'ct-abdomen-pelvis',
  'ct-kub',
  'ct-pns',
  'cardiac-ct-scan',
  'oncology-pet-ct',
  'dtpa-scan',
  'bone-scan',
  'stress-echo',
  '24-hour-holter',
  'ambulatory-bp-monitoring',
  'uroflowmetry',
]);

/**
 * Expanded Tier 1B clinical services (148 services) for the 10–24.1 km Navi Mumbai / Uran belt
 * and Raigad regional hubs, incorporating priced and WP-authored clinical specialties.
 */
export const TIER1B_CLINICAL_SERVICES = new Set<string>([
  ...TIER2_VALUE_SERVICES,
  // Additional Diagnostic & Preventive Checkups (3)
  'radiology-center',
  'medical-imaging-center',
  'annual-health-checkup',
  // Additional Pathology & Urine/Infection (2)
  'urine-test',
  'infection-test',
  // Additional Ultrasound, Guided Procedures, Doppler & Fertility (10)
  'kidney-ultrasound',
  'neck-ultrasound',
  'scrotal-ultrasound',
  'musculoskeletal-ultrasound',
  'vascular-ultrasound',
  'guided-fnac',
  'guided-biopsy',
  'lower-limb-doppler',
  'upper-limb-doppler',
  'ssg-test',
  // Additional Fetal & Breast MRI (3)
  'biophysical-profile',
  'cervical-length-scan',
  'breast-mri',
  // Additional MRI, CT & Nuclear Medicine (14)
  'contrast-mri',
  'mri-ankle',
  'mri-pituitary',
  'ct-pulmonary-angiography',
  'whole-body-ct-scan',
  'contrast-ct-scan',
  'fapi-pet-ct',
  'dota-pet-ct',
  'dopa-pet-ct',
  'mag3-scan',
  'ec-scan',
  'spect-scan',
  'thyroid-scan',
  'parathyroid-scan',
  // Additional Cardiology, Liver, Genomics & Urology (9)
  'dobutamine-stress-echo',
  'fatty-liver-scan',
  'liver-elastography',
  'whole-genome-sequencing',
  'clinical-exome-sequencing',
  'carrier-screening',
  'chromosomal-microarray',
  'urodynamic-study',
]);

/**
 * Exact 40 high-density Pune metro & IT hubs (Tier 2P) supported by verified Pune partner labs
 * (Spect Lab Bavdhan, Dr Rajesh Dhake Thergaon/Wakad) and 24/7 doorstep Pune phlebotomy.
 */
export const PUNE_TIER2P_LOCATIONS = new Set<string>([
  'pune-city',
  'bavdhan',
  'wakad',
  'thergaon',
  'tathawade',
  'balewadi',
  'hinjewadi',
  'kothrud',
  'pashan',
  'hinjewadi-phase-1',
  'hinjewadi-phase-2',
  'mahalunge',
  'punawale',
  'pimple-nilakh',
  'pimple-saudagar',
  'sus',
  'warje',
  'karve-nagar',
  'baner',
  'pimpri-chinchwad',
  'erandwane',
  'pimpri',
  'akurdi',
  'aundh',
  'nigdi',
  'pradhikaran',
  'pimple-gurav',
  'kasarwadi',
  'deccan',
  'fc-road',
  'jm-road',
  'chinchwad',
  'ravet',
  'shivajinagar',
  'koregaon-park',
  'kalyani-nagar',
  'viman-nagar',
  'magarpatta-city',
  'hadapsar',
  'kharadi',
]);

/**
 * Exact 42 services genuinely fulfillable inside Pune via partner pathology/ultrasound/urology hubs
 * and 24/7 Pune doorstep sample collection (heavy Kharghar-only MRI/CT/PET scanners stay noindex in Pune).
 */
export const PUNE_FULFILLABLE_SERVICES = new Set<string>([
  'diagnostic-center',
  'pathology-lab',
  'blood-test',
  'home-blood-collection',
  'cbc-test',
  'thyroid-test',
  'lipid-profile',
  'liver-function-test',
  'kidney-function-test',
  'hba1c-test',
  'vitamin-d-test',
  'vitamin-b12-test',
  'diabetes-test',
  'iron-profile',
  'hormone-test',
  'allergy-blood-test',
  'tumor-marker-test',
  'dengue-test',
  'urine-test',
  'health-checkup',
  'full-body-check-up',
  'master-health-checkup',
  'executive-health-checkup',
  'senior-citizen-health-checkup',
  'preventive-health-checkup',
  'annual-health-checkup',
  'women-health-checkup',
  'men-health-checkup',
  'heart-health-checkup',
  'cancer-screening',
  'corporate-health-checkup',
  'pre-employment-health-checkup',
  'nipt-test',
  'whole-exome-sequencing',
  'karyotype-test',
  'gut-microbiome-test',
  'ultrasound',
  'sonography',
  'abdominal-ultrasound',
  'pelvic-ultrasound',
  'pregnancy-sonography',
  'uroflowmetry',
]);

/**
 * 6 Navi Mumbai commercial/clinical sector slugs anchored directly to Henotic hubs
 * (Sector 17 Vashi, Sector 11 CBD Belapur, Sector 40 Seawoods, Kharghar Sectors 7/10/12).
 */
export const CENTER_ANCHORED_SECTORS = new Set<string>([
  'vashi-sector-17',
  'cbd-belapur-sector-11',
  'seawoods-sector-40',
  'kharghar-sector-7',
  'kharghar-sector-10',
  'kharghar-sector-12',
]);

/**
 * Exact 20 flagship services kept independently indexable on the 6 center-anchored sectors
 * (120 high-intent sector pages); all other sector pages canonicalize to their parent town.
 */
export const ANCHOR_SECTOR_FLAGSHIP_SERVICES = new Set<string>([
  'diagnostic-center',
  'pathology-lab',
  'health-checkup',
  'full-body-check-up',
  'blood-test',
  'home-blood-collection',
  'cbc-test',
  'thyroid-test',
  'mri-scan',
  'mri-brain',
  'mri-spine',
  'ct-scan',
  'hrct-chest',
  'pet-ct',
  'ultrasound',
  'pregnancy-sonography',
  'mammography',
  '2d-echo',
  'ecg',
  'nipt-test',
]);

const URAN_BELT_LOCATIONS = new Set<string>(['uran', 'jnpt-township', 'jasai', 'chirner']);
const RAIGAD_INNER_TIER2 = new Set<string>(['neral', 'karjat', 'pen', 'khopoli']);
const THANE_RURAL_TIER3 = new Set<string>(['shahapur', 'wada', 'palghar']);

export const MICRO_SECTOR_SLUG_RE = /-sector-\d+[a-z]?$/i;

export interface CoveredSectorInfo {
  slug: string;
  label: string;
  pincode: string;
}

/**
 * Returns true for granular Navi Mumbai micro-sector sub-locations (e.g. `kharghar-sector-12`,
 * `kalamboli-sector-10e`).
 */
export function isMicroSectorLocation(locationSlug: string): boolean {
  return MICRO_SECTOR_SLUG_RE.test(locationSlug.toLowerCase());
}

/**
 * Resolves the parent town slug inside `regionSlug` for a micro-sector location
 * (e.g. `kharghar-sector-36` -> `kharghar`), or `null` if no parent town exists.
 */
export function getParentTownForMicroSector(
  regionSlug: string,
  locationSlug: string
): string | null {
  const region = regionSlug.toLowerCase();
  const loc = locationSlug.toLowerCase();
  if (!MICRO_SECTOR_SLUG_RE.test(loc)) return null;
  const candidate = loc.replace(MICRO_SECTOR_SLUG_RE, '');
  const locs = REGION_LOCATIONS[region] || [];
  return locs.includes(candidate) ? candidate : null;
}

/**
 * Lists all covered sub-sectors belonging to a parent town inside a region along with their PIN codes.
 */
export function getCoveredSectorsForLocation(
  regionSlug: string,
  locationSlug: string
): CoveredSectorInfo[] {
  const region = regionSlug.toLowerCase();
  const parent = locationSlug.toLowerCase();
  const locs = REGION_LOCATIONS[region] || [];
  const sectors: CoveredSectorInfo[] = [];

  for (const slug of locs) {
    if (!slug.startsWith(`${parent}-sector-`)) continue;
    const match = slug.slice(parent.length).match(/^-sector-(\d+[a-z]?)$/i);
    if (!match) continue;
    const item = getLocationBySlug(slug, region);
    sectors.push({
      slug,
      label: `Sector ${match[1].toUpperCase()}`,
      pincode: item?.pincode || '',
    });
  }

  return sectors;
}

const ALL_SERVICE_SET = new Set<string>(services);

export const CANONICAL_PRIMARY_SERVICES: string[] = services.filter(
  (slug) =>
    !(slug in ALL_REDIRECTED_SERVICE_SLUGS) &&
    !(slug in ALLERGY_SILO_REDIRECTED_SLUGS) &&
    !ALLERGY_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in NIPT_SILO_REDIRECTED_SLUGS) &&
    !NIPT_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in DEXA_SILO_REDIRECTED_SLUGS) &&
    !DEXA_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS) &&
    !LIQUID_BIOPSY_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS) &&
    !HEALTH_CHECKUP_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in ULTRASOUND_SILO_REDIRECTED_SLUGS) &&
    !ULTRASOUND_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in PREGNANCY_SILO_REDIRECTED_SLUGS) &&
    !PREGNANCY_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in DOPPLER_SILO_REDIRECTED_SLUGS) &&
    !DOPPLER_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in DIAGNOSTIC_SILO_REDIRECTED_SLUGS) &&
    !DIAGNOSTIC_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in PATHOLOGY_SILO_REDIRECTED_SLUGS) &&
    !PATHOLOGY_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in BREAST_SILO_REDIRECTED_SLUGS) &&
    !BREAST_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in FERTILITY_SILO_REDIRECTED_SLUGS) &&
    !FERTILITY_SILO_ONLY_SLUGS.has(slug) &&
    !(slug in MRI_SILO_REDIRECTED_SLUGS) &&
    !MRI_SILO_ONLY_SLUGS.has(slug) &&
    !HOSPITAL_SURGICAL_SERVICES.has(slug) &&
    !(slug in CANONICAL_VARIANT_TO_PRIMARY)
);

const CANONICAL_PRIMARY_SET = new Set<string>(CANONICAL_PRIMARY_SERVICES);

const PRIMARY_TO_ALIASES = new Map<string, string[]>();
for (const [alias, primary] of Object.entries({
  ...CANONICAL_VARIANT_TO_PRIMARY,
  ...REDIRECTED_SYNONYM_SERVICES,
})) {
  const arr = PRIMARY_TO_ALIASES.get(primary) || [];
  arr.push(alias);
  PRIMARY_TO_ALIASES.set(primary, arr);
}

/**
 * Returns known variant/synonym slugs pointing to `primarySlug` (useful for WP failsafe fallback lookup).
 */
export function getAliasesForPrimaryService(primarySlug: string): string[] {
  return PRIMARY_TO_ALIASES.get(primarySlug.toLowerCase()) || [];
}

/**
 * Resolves redirected synonyms/typos or duplicate variants to their primary service slug.
 */
export function getCanonicalServiceSlug(serviceSlug: string): string {
  const s = serviceSlug.toLowerCase();
  if (s in ALL_REDIRECTED_SERVICE_SLUGS) return ALL_REDIRECTED_SERVICE_SLUGS[s];
  if (s in CANONICAL_VARIANT_TO_PRIMARY) return CANONICAL_VARIANT_TO_PRIMARY[s];
  return s;
}

export function isRedirectedServiceSlug(serviceSlug: string): boolean {
  return serviceSlug.toLowerCase() in ALL_REDIRECTED_SERVICE_SLUGS;
}

export function isCanonicalPrimaryService(serviceSlug: string): boolean {
  return CANONICAL_PRIMARY_SET.has(serviceSlug.toLowerCase());
}

/**
 * Classifies a region+location into Tier 1A (<=10km), 1B (10-24.1km), Tier 2 (Mumbai/Thane/Inner Raigad),
 * Tier 2P (Pune urban/IT partner hubs), or Tier 3 (outstation / rural).
 */
export function getLocationTier(regionSlug: string, locationSlug: string): LocationTier {
  const region = regionSlug.toLowerCase();
  const location = locationSlug.toLowerCase();

  if (region === 'navi-mumbai') {
    const dist = getDistanceFromHubKm(location, region);
    if (dist !== null && dist <= 10.0) return '1A';
    return '1B';
  }
  if (region === 'raigad' && URAN_BELT_LOCATIONS.has(location)) {
    return '1B';
  }
  if (region === 'pune') {
    return PUNE_TIER2P_LOCATIONS.has(location) ? '2P' : '3';
  }
  if (region === 'thane' && THANE_RURAL_TIER3.has(location)) {
    return '3';
  }
  if (region === 'raigad' && !RAIGAD_INNER_TIER2.has(location)) {
    return '3';
  }
  if (DEPRECATED_REGIONS.has(region)) {
    return '3';
  }
  return '2';
}

function isPrimaryAllowedForTier(primarySlug: string, _tier: LocationTier): boolean {
  return isCanonicalPrimaryService(primarySlug);
}

function isPrimaryAllowedForRegion(primarySlug: string, regionSlug: string): boolean {
  if (!isCanonicalPrimaryService(primarySlug)) return false;
  if (DEPRECATED_REGIONS.has(regionSlug) || !(regionSlug in REGION_LOCATIONS)) return false;
  return true;
}

/**
 * Returns indexing directive and canonical URL for L1 `/services/[service]`.
 */
export function getL1IndexingDirective(serviceSlug: string): IndexingDirective {
  const s = serviceSlug.toLowerCase();
  const selfUrl = `${BASE_URL}/services/${s}`;
  if (s in ALL_REDIRECTED_SERVICE_SLUGS) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-synonym-or-typo',
    };
  }
  if (s === 'allergy-testing') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/allergy-testing`,
      includeInSitemap: false,
      reason: 'allergy-silo-category-hub',
    };
  }
  if (s in ALLERGY_SILO_REDIRECTED_SLUGS || ALLERGY_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-allergy-silo',
    };
  }
  if (s === 'prenatal-testing') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/prenatal-testing`,
      includeInSitemap: false,
      reason: 'nipt-silo-category-hub',
    };
  }
  if (s in NIPT_SILO_REDIRECTED_SLUGS || NIPT_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-nipt-silo',
    };
  }
  if (s === 'bone-health') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/bone-health`,
      includeInSitemap: false,
      reason: 'dexa-silo-category-hub',
    };
  }
  if (s in DEXA_SILO_REDIRECTED_SLUGS || DEXA_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-dexa-silo',
    };
  }
  if (s === 'liquid-biopsy') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/liquid-biopsy`,
      includeInSitemap: false,
      reason: 'liquid-biopsy-silo-category-hub',
    };
  }
  if (s in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS || LIQUID_BIOPSY_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-liquid-biopsy-silo',
    };
  }
  if (s === 'health-checkups') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/health-checkups`,
      includeInSitemap: false,
      reason: 'health-checkup-silo-category-hub',
    };
  }
  if (s in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS || HEALTH_CHECKUP_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-health-checkup-silo',
    };
  }
  if (s === 'ultrasound-sonography') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/ultrasound-sonography`,
      includeInSitemap: false,
      reason: 'ultrasound-silo-category-hub',
    };
  }
  if (s in ULTRASOUND_SILO_REDIRECTED_SLUGS || ULTRASOUND_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-ultrasound-silo',
    };
  }
  if (s === 'pregnancy-fetal-medicine') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/pregnancy-fetal-medicine`,
      includeInSitemap: false,
      reason: 'pregnancy-silo-category-hub',
    };
  }
  if (s in PREGNANCY_SILO_REDIRECTED_SLUGS || PREGNANCY_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-pregnancy-silo',
    };
  }
  if (s === 'doppler-studies') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/doppler-studies`,
      includeInSitemap: false,
      reason: 'doppler-silo-category-hub',
    };
  }
  if (s in DOPPLER_SILO_REDIRECTED_SLUGS || DOPPLER_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-doppler-silo',
    };
  }
  if (s === 'diagnostic-services') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/diagnostic-services`,
      includeInSitemap: false,
      reason: 'diagnostic-silo-category-hub',
    };
  }
  if (s in DIAGNOSTIC_SILO_REDIRECTED_SLUGS || DIAGNOSTIC_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-diagnostic-silo',
    };
  }
  if (s === 'pathology-lab-tests') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/pathology-lab-tests`,
      includeInSitemap: false,
      reason: 'pathology-silo-category-hub',
    };
  }
  if (s in PATHOLOGY_SILO_REDIRECTED_SLUGS || PATHOLOGY_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-pathology-silo',
    };
  }
  if (s === 'breast-imaging') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/breast-imaging`,
      includeInSitemap: false,
      reason: 'breast-silo-category-hub',
    };
  }
  if (s in BREAST_SILO_REDIRECTED_SLUGS || BREAST_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-breast-silo',
    };
  }
  if (s === 'womens-fertility') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/womens-fertility`,
      includeInSitemap: false,
      reason: 'fertility-silo-category-hub',
    };
  }
  if (s in FERTILITY_SILO_REDIRECTED_SLUGS || FERTILITY_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-fertility-silo',
    };
  }
  if (s === 'mri-services') {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}/services/mri-services`,
      includeInSitemap: false,
      reason: 'mri-silo-category-hub',
    };
  }
  if (s in MRI_SILO_REDIRECTED_SLUGS || MRI_SILO_ONLY_SLUGS.has(s)) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-mri-silo',
    };
  }
  const exists = ALL_SERVICE_SET.has(s);
  if (!exists) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'unknown-service-slug',
    };
  }
  return {
    index: true,
    follow: true,
    canonicalUrl: `${BASE_URL}${servicePath(s)}`,
    includeInSitemap: true,
    reason:
      s in CANONICAL_VARIANT_TO_PRIMARY
        ? 'l1-keyword-intent-variant'
        : HOSPITAL_SURGICAL_SERVICES.has(s)
          ? 'l1-hospital-surgical-guide'
          : 'l1-canonical-primary',
  };
}

/**
 * Returns indexing directive and canonical URL for L2 `/services/[service]/[region]`.
 */
export function getL2IndexingDirective(serviceSlug: string, regionSlug: string): IndexingDirective {
  const s = serviceSlug.toLowerCase();
  const r = regionSlug.toLowerCase();
  const primary = getCanonicalServiceSlug(s);
  const selfUrl = `${BASE_URL}/services/${s}/${r}`;

  if (
    DEPRECATED_REGIONS.has(r) ||
    s in ALL_REDIRECTED_SERVICE_SLUGS ||
    s in ALLERGY_SILO_REDIRECTED_SLUGS ||
    ALLERGY_SILO_ONLY_SLUGS.has(s) ||
    s in NIPT_SILO_REDIRECTED_SLUGS ||
    NIPT_SILO_ONLY_SLUGS.has(s) ||
    s in DEXA_SILO_REDIRECTED_SLUGS ||
    DEXA_SILO_ONLY_SLUGS.has(s) ||
    s in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS ||
    LIQUID_BIOPSY_SILO_ONLY_SLUGS.has(s) ||
    s in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS ||
    HEALTH_CHECKUP_SILO_ONLY_SLUGS.has(s) ||
    s in ULTRASOUND_SILO_REDIRECTED_SLUGS ||
    ULTRASOUND_SILO_ONLY_SLUGS.has(s) ||
    s in PREGNANCY_SILO_REDIRECTED_SLUGS ||
    PREGNANCY_SILO_ONLY_SLUGS.has(s) ||
    s in DOPPLER_SILO_REDIRECTED_SLUGS ||
    DOPPLER_SILO_ONLY_SLUGS.has(s) ||
    s in DIAGNOSTIC_SILO_REDIRECTED_SLUGS ||
    DIAGNOSTIC_SILO_ONLY_SLUGS.has(s) ||
    s in PATHOLOGY_SILO_REDIRECTED_SLUGS ||
    PATHOLOGY_SILO_ONLY_SLUGS.has(s) ||
    s in BREAST_SILO_REDIRECTED_SLUGS ||
    BREAST_SILO_ONLY_SLUGS.has(s) ||
    s in FERTILITY_SILO_REDIRECTED_SLUGS ||
    FERTILITY_SILO_ONLY_SLUGS.has(s) ||
    s in MRI_SILO_REDIRECTED_SLUGS ||
    MRI_SILO_ONLY_SLUGS.has(s) ||
    HOSPITAL_SURGICAL_SERVICES.has(s)
  ) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: 'redirected-301-route',
    };
  }

  const primaryIndexable = isPrimaryAllowedForRegion(primary, r);

  if (s in CANONICAL_VARIANT_TO_PRIMARY) {
    if (primaryIndexable) {
      return {
        index: true,
        follow: true,
        canonicalUrl: `${BASE_URL}${serviceLocationPath(primary, r)}`,
        includeInSitemap: false,
        reason: 'variant-canonical-to-primary',
      };
    }
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: r === 'pune' ? 'outstation-no-local-fulfillment' : 'low-local-intent-niche-service',
    };
  }

  if (!primaryIndexable) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      reason: r === 'pune' ? 'outstation-no-local-fulfillment' : 'low-local-intent-niche-service',
    };
  }

  return {
    index: true,
    follow: true,
    canonicalUrl: `${BASE_URL}${serviceLocationPath(s, r)}`,
    includeInSitemap: true,
    reason: r === 'pune' ? 'pune-partner-fulfillable-hub' : 'l2-regional-hub-indexable',
  };
}

/**
 * Returns indexing directive, canonical URL, and tier for L3 `/services/[service]/[region]/[location]`.
 */
export function getL3IndexingDirective(
  serviceSlug: string,
  regionSlug: string,
  locationSlug: string
): L3IndexingDirective {
  const s = serviceSlug.toLowerCase();
  const r = regionSlug.toLowerCase();
  const l = locationSlug.toLowerCase();
  const tier = getLocationTier(r, l);
  const primary = getCanonicalServiceSlug(s);
  const selfUrl = `${BASE_URL}/services/${s}/${r}/${l}`;

  if (
    DEPRECATED_REGIONS.has(r) ||
    (r === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(l)) ||
    s in ALL_REDIRECTED_SERVICE_SLUGS ||
    s in ALLERGY_SILO_REDIRECTED_SLUGS ||
    ALLERGY_SILO_ONLY_SLUGS.has(s) ||
    s in NIPT_SILO_REDIRECTED_SLUGS ||
    NIPT_SILO_ONLY_SLUGS.has(s) ||
    s in DEXA_SILO_REDIRECTED_SLUGS ||
    DEXA_SILO_ONLY_SLUGS.has(s) ||
    s in LIQUID_BIOPSY_SILO_REDIRECTED_SLUGS ||
    LIQUID_BIOPSY_SILO_ONLY_SLUGS.has(s) ||
    s in HEALTH_CHECKUP_SILO_REDIRECTED_SLUGS ||
    HEALTH_CHECKUP_SILO_ONLY_SLUGS.has(s) ||
    s in ULTRASOUND_SILO_REDIRECTED_SLUGS ||
    ULTRASOUND_SILO_ONLY_SLUGS.has(s) ||
    s in PREGNANCY_SILO_REDIRECTED_SLUGS ||
    PREGNANCY_SILO_ONLY_SLUGS.has(s) ||
    s in DOPPLER_SILO_REDIRECTED_SLUGS ||
    DOPPLER_SILO_ONLY_SLUGS.has(s) ||
    s in DIAGNOSTIC_SILO_REDIRECTED_SLUGS ||
    DIAGNOSTIC_SILO_ONLY_SLUGS.has(s) ||
    s in PATHOLOGY_SILO_REDIRECTED_SLUGS ||
    PATHOLOGY_SILO_ONLY_SLUGS.has(s) ||
    s in BREAST_SILO_REDIRECTED_SLUGS ||
    BREAST_SILO_ONLY_SLUGS.has(s) ||
    s in FERTILITY_SILO_REDIRECTED_SLUGS ||
    FERTILITY_SILO_ONLY_SLUGS.has(s) ||
    s in MRI_SILO_REDIRECTED_SLUGS ||
    MRI_SILO_ONLY_SLUGS.has(s) ||
    HOSPITAL_SURGICAL_SERVICES.has(s)
  ) {
    return {
      index: false,
      follow: true,
      canonicalUrl: selfUrl,
      includeInSitemap: false,
      tier,
      reason: 'redirected-301-route',
    };
  }

  if (s in CANONICAL_VARIANT_TO_PRIMARY) {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}${serviceLocationPath(primary, r, l)}`,
      includeInSitemap: false,
      tier,
      reason: 'variant-canonical-to-primary',
    };
  }

  if (isPrimaryAllowedForTier(s, tier)) {
    return {
      index: true,
      follow: true,
      canonicalUrl: `${BASE_URL}${serviceLocationPath(s, r, l)}`,
      includeInSitemap: true,
      tier,
      reason:
        isMicroSectorLocation(l)
          ? 'center-anchored-sector-flagship'
          : tier === '2P'
            ? 'pune-partner-fulfillable-hub'
            : tier === '1A'
              ? 'primary-tier1a-flagship'
              : tier === '1B'
                ? 'tier1b-clinical-catchment'
                : tier === '2'
                  ? 'tier2-high-intent-clinical'
                  : 'regional-partner-fulfillable',
    };
  }

  return {
    index: false,
    follow: true,
    canonicalUrl: selfUrl,
    includeInSitemap: false,
    tier,
    reason: 'unknown-service-slug',
  };
}

export function buildRobotsMetadata(index: boolean): NonNullable<Metadata['robots']> {
  return {
    index,
    follow: true,
    googleBot: {
      index,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  };
}

export interface NearbyIndexableLocation {
  slug: string;
  name: string;
  distanceKm: number | null;
  href: string;
}

/**
 * Returns the nearest `limit` indexable L3 sibling locations in the same region,
 * sorted by Haversine distance from `currentLocationSlug`.
 */
export function getNearestIndexableLocations(
  serviceSlug: string,
  regionSlug: string,
  currentLocationSlug: string,
  limit: number = 8
): NearbyIndexableLocation[] {
  const primaryService = getCanonicalServiceSlug(serviceSlug);
  const region = regionSlug.toLowerCase();
  const currentSlug = currentLocationSlug.toLowerCase();
  const candidates = REGION_LOCATIONS[region] || [];
  const origin = getLocationBySlug(currentSlug, region);

  const valid: NearbyIndexableLocation[] = [];

  for (const candidateSlug of candidates) {
    if (candidateSlug === currentSlug) continue;
    if (region === 'raigad' && DUPLICATE_RAIGAD_LOCATIONS.has(candidateSlug)) continue;
    const directive = getL3IndexingDirective(primaryService, region, candidateSlug);
    if (!directive.includeInSitemap) continue;

    const candidateLoc = getLocationBySlug(candidateSlug, region);
    const distanceKm =
      origin && candidateLoc
        ? calculateHaversineKm(
            origin.latitude,
            origin.longitude,
            candidateLoc.latitude,
            candidateLoc.longitude
          )
        : null;

    valid.push({
      slug: candidateSlug,
      name:
        candidateLoc?.name ||
        candidateSlug
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' '),
      distanceKm,
      href: serviceLocationPath(primaryService, region, candidateSlug),
    });
  }

  valid.sort((a, b) => {
    if (a.distanceKm !== null && b.distanceKm !== null) {
      return a.distanceKm - b.distanceKm;
    }
    if (a.distanceKm !== null) return -1;
    if (b.distanceKm !== null) return 1;
    return a.name.localeCompare(b.name);
  });

  return valid.slice(0, limit);
}
