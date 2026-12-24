import type { MriTrustContent } from './types';
import {
  AWARDS_DATA,
  CERTIFICATES_DATA,
  CLINICAL_LEADERSHIP,
  FACILITY_GALLERY,
  MRI_GBP_PROFILE_URL,
  MRI_GOOGLE_MAPS_URL,
  MRI_IMAGES,
  MRI_REFERENCES,
  REFERENCE_SOURCES,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for MRI Services 4-level physical silo.
 * Strictly CDN-only media URLs (https://cdn.henoticdiagnostics.com/...).
 */
export const STATIC_MRI_TRUST_CONTENT: MriTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1240,
    profileUrl: MRI_GBP_PROFILE_URL,
    mapsUrl: MRI_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo: MRI_IMAGES.googleWordmark,
  googleGBadge: MRI_IMAGES.googleGBadge,
  facilityGallery: FACILITY_GALLERY,
  leaders: CLINICAL_LEADERSHIP,
  certificates: CERTIFICATES_DATA,
  awards: AWARDS_DATA,
  references: MRI_REFERENCES,
  referenceSources: REFERENCE_SOURCES,
};
