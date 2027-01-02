/**
 * Zero-dependency static route constants for global client layout components
 * (SiteHeader, etc.). Keeps the 16 silo config barrels inside `@/lib/pseo/urls`
 * strictly out of the global client bundle.
 */
export const NAV_ROUTES = {
  home: '/',
  aboutUs: '/about-us',
  contact: '/contact',
  services: '/services',
  tools: '/tools',
  payOnline: '/pay-online',
  privacy: '/privacy',
  terms: '/terms',
  mriScan: '/services/mri-services/mri-scan',
  ctScan: '/services/ct-scans/ct-scan',
  petCt: '/services/pet-ct-scans/pet-ct',
  bloodTest: '/services/pathology-lab-tests/blood-test',
  fullBodyCheckup: '/services/health-checkups/full-body-checkup',
  ultrasound: '/services/ultrasound-sonography/ultrasound-scan',
} as const;
