import React from 'react';
import GeneticsBlock from './GeneticsBlock';
import PathologyAllergyBlock from './PathologyAllergyBlock';
import RadiologyImagingBlock from './RadiologyImagingBlock';
import NuclearPetCtBlock from './NuclearPetCtBlock';
import { getTemplateBlockForCategory } from './registry';
import {
  getConfirmedPartnersForLocation,
  listPartners,
  type VerifiedPartnerRecord,
} from '@/lib/pseo/partner-coverage';

interface VerifiedSiloSpecBlockProps {
  category: string;
  serviceSlug: string;
  locationSlug?: string;
  regionSlug?: string;
  pincode?: string;
  partner?: VerifiedPartnerRecord | null;
}

/**
 * Renders the appropriate verified-data block for any category strictly from
 * verified partner records. Returns `null` when no verified partner matches.
 */
export default function VerifiedSiloSpecBlock({
  category,
  serviceSlug,
  locationSlug,
  regionSlug,
  pincode,
  partner,
}: VerifiedSiloSpecBlockProps) {
  let resolvedPartner: VerifiedPartnerRecord | null = partner ?? null;

  if (!resolvedPartner && pincode) {
    const matches = getConfirmedPartnersForLocation({
      serviceSlug,
      locationSlug,
      pincode,
    });
    resolvedPartner = matches[0]?.partner ?? null;
  }

  if (!resolvedPartner && regionSlug) {
    const normalizedRegion = regionSlug.toLowerCase();
    resolvedPartner =
      listPartners().find(
        (p) =>
          p.isActive &&
          (p.regionGroup === normalizedRegion || p.regionSlugs.includes(normalizedRegion)) &&
          (category === 'pet-ct-scans'
            ? p.serviceCategories.includes('pet-ct') || /pet|nuclear/i.test(p.modalitiesText)
            : true),
      ) ?? null;
  }

  if (!resolvedPartner) return null;

  const blockType = getTemplateBlockForCategory(category);
  switch (blockType) {
    case 'genetics':
      return <GeneticsBlock partner={resolvedPartner} />;
    case 'nuclear_pet_ct':
      return <NuclearPetCtBlock partner={resolvedPartner} />;
    case 'radiology_imaging':
      return <RadiologyImagingBlock partner={resolvedPartner} />;
    case 'pathology_allergy':
    default:
      return <PathologyAllergyBlock partner={resolvedPartner} />;
  }
}
