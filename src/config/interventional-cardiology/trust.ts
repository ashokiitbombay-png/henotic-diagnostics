import type { InterventionalTrustContent } from './types';
import {
  INTERVENTIONAL_AWARDS,
  INTERVENTIONAL_BASE_FAQS,
  INTERVENTIONAL_CERTIFICATES,
  INTERVENTIONAL_CLINICAL_LEADERSHIP,
  INTERVENTIONAL_FACILITY_GALLERY,
  INTERVENTIONAL_GBP_PROFILE_URL,
  INTERVENTIONAL_GOOGLE_MAPS_URL,
  INTERVENTIONAL_IMAGES,
  INTERVENTIONAL_REFERENCES,
  INTERVENTIONAL_TESTIMONIALS,
} from './data';

/**
 * Shared E-E-A-T authority trust signals for the nested Interventional Cardiology silo.
 * Strictly CDN-only media URLs (`https://cdn.henoticdiagnostics.com/...`).
 */
export const STATIC_INTERVENTIONAL_TRUST_CONTENT: InterventionalTrustContent = {
  googleRating: {
    rating: 4.9,
    reviewCount: 1100,
    profileUrl: INTERVENTIONAL_GBP_PROFILE_URL,
    mapsUrl: INTERVENTIONAL_GOOGLE_MAPS_URL,
  },
  googleWordmarkLogo: INTERVENTIONAL_IMAGES.googleWordmark,
  googleGBadge: INTERVENTIONAL_IMAGES.googleGBadge,
  facilityGallery: INTERVENTIONAL_FACILITY_GALLERY,
  leaders: INTERVENTIONAL_CLINICAL_LEADERSHIP,
  certificates: INTERVENTIONAL_CERTIFICATES,
  awards: INTERVENTIONAL_AWARDS,
  testimonials: INTERVENTIONAL_TESTIMONIALS,
  references: INTERVENTIONAL_REFERENCES,
  faqs: INTERVENTIONAL_BASE_FAQS,
};
