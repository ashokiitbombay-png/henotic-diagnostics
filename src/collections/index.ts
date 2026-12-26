import { Categories } from './Categories';
import { Services } from './Services';
import { Partners } from './Partners';
import { PartnerServices } from './PartnerServices';
import { Regions } from './Regions';
import { Locations } from './Locations';
import { PublishedPages } from './PublishedPages';
import { MedicalReviewers } from './MedicalReviewers';
import { BookingLeads } from './BookingLeads';
import { Prescriptions } from './Prescriptions';
import { Media } from './Media';
import { SlugRedirects } from './SlugRedirects';
import { StaffAuditLogs } from './StaffAuditLogs';

export const COLLECTIONS = [
  Categories,
  Services,
  Partners,
  PartnerServices,
  Regions,
  Locations,
  PublishedPages,
  MedicalReviewers,
  BookingLeads,
  Prescriptions,
  Media,
  SlugRedirects,
  StaffAuditLogs,
] as const;

export type CollectionSlug = (typeof COLLECTIONS)[number]['slug'];

export {
  Categories,
  Services,
  Partners,
  PartnerServices,
  Regions,
  Locations,
  PublishedPages,
  MedicalReviewers,
  BookingLeads,
  Prescriptions,
  Media,
  SlugRedirects,
  StaffAuditLogs,
};
