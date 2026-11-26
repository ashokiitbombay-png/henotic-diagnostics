import {
  HENOTIC_EMBED_MAP_URL,
  HENOTIC_MAPS_URL,
  HENOTIC_PHONE,
  HENOTIC_PROFILE_URL,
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
    gbpUrl: HENOTIC_PROFILE_URL,
    mapsUrl: HENOTIC_MAPS_URL,
    embedUrl: HENOTIC_EMBED_MAP_URL,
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
