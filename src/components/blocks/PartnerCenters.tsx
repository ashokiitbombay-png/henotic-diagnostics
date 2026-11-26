import React from 'react';
import { Building2, Sparkles } from 'lucide-react';
import {
  HENOTIC_PHONE,
  HENOTIC_TEL_LINK,
  mapServiceSlugToCategory,
  selectPartnersForPseo,
  type CertifiedDivisionId,
  type PartnerServiceCategory,
} from '@/config/certified-partners';
import PartnerCentersGrid from './PartnerCentersGrid';

interface PartnerCentersProps {
  service?: string;
  region?: string;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  compact?: boolean;
  limit?: number;
}

const CATEGORY_TO_DIVISION: Record<PartnerServiceCategory | 'default', CertifiedDivisionId | 'all'> = {
  'blood-test': 'blood-testing',
  ultrasound: 'sonography-services',
  'pet-ct': 'pet-nuclear-medicine',
  'mri-scan': 'mri-ct-services',
  'ct-scan': 'mri-ct-services',
  '2d-echo': 'cardiology-services',
  neuro: 'neuro-investigations',
  dexa: 'specialist-hospital',
  mammography: 'specialist-hospital',
  fibroscan: 'sonography-services',
  urology: 'specialist-hospital',
  specialist: 'specialist-hospital',
  default: 'all',
};

export default function PartnerCenters({
  service = '',
  region = 'all',
  locationSlug = '',
  locationName = '',
  pincode = '',
  compact = false,
  limit,
}: PartnerCentersProps) {
  const effectiveLimit = limit ?? (locationSlug ? 4 : 6);
  const selected = selectPartnersForPseo({
    serviceSlug: service,
    regionSlug: region,
    locationSlug,
    locationName,
    pincode,
    limit: effectiveLimit,
  });

  if (selected.length === 0) return null;

  const preferredDivisionId = CATEGORY_TO_DIVISION[mapServiceSlugToCategory(service)];

  const headingContext = locationName
    ? `${locationName}${pincode ? ` (PIN ${pincode})` : ''}`
    : region && region !== 'all'
      ? region
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Navi Mumbai, Mumbai, Thane & Pune';

  return (
    <section
      id="certified-partner-centers"
      aria-label={`Certified partner centers near ${headingContext}`}
      className={
        compact
          ? 'py-14 bg-[#f4f6fc] border-t border-pink-100/80'
          : 'py-16 bg-[#f4f6fc] border-t border-pink-100/80'
      }
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] text-white text-xs font-extrabold uppercase tracking-widest mb-3 shadow-[0_3px_0_0_#5b46b8]">
            {compact ? <Sparkles size={14} /> : <Building2 size={15} />}
            <span>Certified Partner Network · 126 Centers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-2.5 tracking-tight">
            Verified Flagship &amp; Certified Partner Centers — {headingContext}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium text-xs sm:text-sm md:text-base">
            Selectively matched by investigation, location, and postal PIN across our 126-center network. Unified booking helpline:{' '}
            <a
              href={HENOTIC_TEL_LINK}
              className="font-extrabold text-[#b469bc] hover:underline"
            >
              {HENOTIC_PHONE}
            </a>
            .
          </p>
        </div>

        <PartnerCentersGrid
          partners={selected}
          preferredDivisionId={preferredDivisionId}
          depthMode="soft"
        />
      </div>
    </section>
  );
}
