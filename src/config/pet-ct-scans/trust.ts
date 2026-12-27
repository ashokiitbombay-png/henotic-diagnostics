import type { PetCtTrustContent } from './types';
import {
  PET_CT_AWARDS_DATA,
  PET_CT_CERTIFICATES_DATA,
  PET_CT_CLINICAL_LEADERSHIP,
  PET_CT_FACILITY_GALLERY,
  PET_CT_FAQS,
  PET_CT_GBP_PROFILE_URL,
  PET_CT_GOOGLE_MAPS_URL,
  PET_CT_IMAGES,
  PET_CT_REFERENCES,
  PET_CT_TESTIMONIALS,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for PET CT & Nuclear Medicine 5-level silo.
 * Strictly CDN-only media URLs (https://cdn.henoticdiagnostics.com/...).
 */
export const STATIC_PET_CT_TRUST_CONTENT: PetCtTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: PET_CT_GBP_PROFILE_URL,
    mapsUrl: PET_CT_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo: PET_CT_IMAGES.googleWordmark,
  googleGBadge: PET_CT_IMAGES.googleGBadge,
  facilityGallery: PET_CT_FACILITY_GALLERY,
  leaders: PET_CT_CLINICAL_LEADERSHIP,
  certificates: PET_CT_CERTIFICATES_DATA,
  awards: PET_CT_AWARDS_DATA,
  testimonials: PET_CT_TESTIMONIALS,
  references: PET_CT_REFERENCES,
  faqs: PET_CT_FAQS,
};
