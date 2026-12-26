import type { CtTrustContent } from './types';
import {
  CT_AWARDS_DATA,
  CT_CERTIFICATES_DATA,
  CT_CLINICAL_LEADERSHIP,
  CT_FACILITY_GALLERY,
  CT_GBP_PROFILE_URL,
  CT_GOOGLE_MAPS_URL,
  CT_IMAGES,
  CT_REFERENCES,
  CT_REFERENCE_SOURCES,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for CT Scan Services 5-level physical silo.
 * Strictly CDN-only media URLs (https://cdn.henoticdiagnostics.com/...).
 */
export const STATIC_CT_TRUST_CONTENT: CtTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1240,
    profileUrl: CT_GBP_PROFILE_URL,
    mapsUrl: CT_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo: CT_IMAGES.googleWordmark,
  googleGBadge: CT_IMAGES.googleGBadge,
  facilityGallery: CT_FACILITY_GALLERY,
  leaders: CT_CLINICAL_LEADERSHIP,
  certificates: CT_CERTIFICATES_DATA,
  awards: CT_AWARDS_DATA,
  references: CT_REFERENCES,
  referenceSources: CT_REFERENCE_SOURCES,
};
