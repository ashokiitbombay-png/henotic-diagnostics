import {
  HENOTIC_PHONE,
  MASTER_PARTNERS,
  mapServiceSlugToCategory,
  regionSlugToPartnerGroup,
  type CertifiedPartner,
  type PartnerRegionGroup,
} from './certified-partners';

export type HubRegionGroup = PartnerRegionGroup;

export interface PartnerHub {
  id: string;
  masterId?: number;
  name: string;
  subtitle: string;
  type: 'flagship' | 'imaging' | 'pathology' | 'cardiology';
  address: string;
  locality: string;
  pincode: string;
  phone: string;
  hours: string;
  gbpUrl: string;
  mapsUrl: string;
  embedUrl: string;
  services: string[];
  regionGroup: HubRegionGroup;
  latitude: number;
  longitude: number;
  isFlagship?: boolean;
  partnerTier?: string;
  modalitiesText?: string;
}

function inferHubType(partner: CertifiedPartner): PartnerHub['type'] {
  if (partner.isFlagship) return 'flagship';
  const cats = partner.serviceCategories;
  if (cats.includes('2d-echo') && !cats.includes('mri-scan') && !cats.includes('ct-scan')) {
    return 'cardiology';
  }
  if (cats.includes('blood-test') && !cats.includes('mri-scan') && !cats.includes('ct-scan') && !cats.includes('ultrasound')) {
    return 'pathology';
  }
  return 'imaging';
}

export function certifiedPartnerToHub(partner: CertifiedPartner): PartnerHub {
  return {
    id: partner.id,
    masterId: partner.masterId,
    name: partner.partnerName,
    subtitle: `${partner.partnerTier} · ${partner.locality}`,
    type: inferHubType(partner),
    address: partner.address,
    locality: partner.locality,
    pincode: partner.pincode,
    phone: HENOTIC_PHONE,
    hours: partner.hours,
    gbpUrl: partner.profileUrl || partner.mapsUrl,
    mapsUrl: partner.mapsUrl,
    embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(partner.mapQuery)}&t=m&z=15&ie=UTF8&iwloc=&output=embed`,
    services: partner.serviceCategories,
    regionGroup: partner.regionGroup,
    latitude: partner.latitude,
    longitude: partner.longitude,
    isFlagship: partner.isFlagship,
    partnerTier: partner.partnerTier,
    modalitiesText: partner.modalitiesText,
  };
}

export const PARTNER_HUBS: PartnerHub[] = MASTER_PARTNERS.map(certifiedPartnerToHub);

export function mapServiceToHubCategory(serviceSlug: string): string {
  return mapServiceSlugToCategory(serviceSlug);
}

export function regionToHubGroup(regionSlug: string): HubRegionGroup {
  return regionSlugToPartnerGroup(regionSlug);
}
