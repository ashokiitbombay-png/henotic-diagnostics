import React from 'react';
import { Building2, Sparkles } from 'lucide-react';
import {
  HENOTIC_MAPS_URL,
  HENOTIC_PHONE,
  HENOTIC_TEL_LINK,
  mapServiceSlugToCategory,
  selectPartnersForPseo,
  selectUniqueLocationPartners,
  type CertifiedDivisionId,
  type PartnerServiceCategory,
} from '@/config/certified-partners';
import { getPricingForService, formatINR, type ServicePricing } from '@/config/pricing';
import { resolveServiceSpecs } from '@/lib/seo/local-content-builder';
import PartnerCentersGrid from './PartnerCentersGrid';

interface PartnerCentersProps {
  service?: string;
  serviceName?: string;
  region?: string;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  pricing?: ServicePricing;
  compact?: boolean;
  limit?: number;
  strictPincodeOnly?: boolean;
  strictRegionOnly?: boolean;
  uniqueTriplet?: boolean;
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
  serviceName,
  region = 'all',
  locationSlug = '',
  locationName = '',
  pincode = '',
  pricing: passedPricing,
  compact = false,
  limit,
  strictPincodeOnly = false,
  strictRegionOnly = false,
  uniqueTriplet = false,
}: PartnerCentersProps) {
  const effectiveLimit = limit ?? (uniqueTriplet ? 3 : 6);
  const selected = uniqueTriplet
    ? selectUniqueLocationPartners({
        serviceSlug: service,
        regionSlug: region,
        locationSlug,
        locationName,
        pincode,
        limit: effectiveLimit,
      })
    : selectPartnersForPseo({
        serviceSlug: service,
        regionSlug: region,
        locationSlug,
        locationName,
        pincode,
        limit: effectiveLimit,
        strictPincodeOnly,
        strictRegionOnly,
      });

  if (selected.length === 0) return null;

  const preferredDivisionId = CATEGORY_TO_DIVISION[mapServiceSlugToCategory(service)];
  const pricing = passedPricing ?? (service ? getPricingForService(service) : undefined);
  const resolvedServiceName =
    serviceName ||
    (service
      ? service
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Diagnostic Investigation');
  const specs = resolveServiceSpecs(
    service || 'diagnostics',
    resolvedServiceName,
    `${service}:${region}:${locationSlug}`
  );

  const headingContext = locationName
    ? `${locationName}${pincode ? ` (PIN ${pincode})` : ''}`
    : region && region !== 'all'
      ? region
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Navi Mumbai, Mumbai, Thane & Pune';

  const uniquePins = Array.from(new Set(selected.map((s) => s.partner.pincode)));
  const servedPins: string[] = pincode.match(/\d{6}/g) ?? [];
  const allMatchServedPin = Boolean(
    servedPins.length > 0 && selected.every((s) => servedPins.includes(s.partner.pincode)),
  );

  const partnerListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Henotic Diagnostics ${resolvedServiceName} Rate Card & Centers — ${headingContext}`,
    numberOfItems: selected.length,
    itemListElement: selected.map(({ partner }, idx) => {
      const displayName = partner.isFlagship
        ? 'Henotic Diagnostics — Kharghar Main Center'
        : `Henotic Diagnostics — ${partner.partnerName}`;

      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'DiagnosticLab',
          name: displayName,
          telephone: `+91${HENOTIC_PHONE.replace(/^0/, '')}`,
          hasMap: HENOTIC_MAPS_URL,
          url: HENOTIC_MAPS_URL,
          parentOrganization: {
            '@id': 'https://www.henoticdiagnostics.com/#diagnosticlab',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: partner.address,
            addressLocality: partner.locality,
            addressRegion: 'Maharashtra',
            postalCode: partner.pincode,
            addressCountry: 'IN',
          },
          ...(pricing
            ? {
                makesOffer: {
                  '@type': 'Offer',
                  name: `${resolvedServiceName} — ${partner.locality} (PIN ${partner.pincode})`,
                  price: pricing.henoticPrice,
                  priceCurrency: 'INR',
                  availability: 'https://schema.org/InStock',
                },
              }
            : {}),
        },
      };
    }),
  };

  return (
    <section
      id="certified-partner-centers"
      aria-label={`Henotic Diagnostics ${resolvedServiceName} centers and rate card for ${headingContext}`}
      className={
        compact
          ? 'py-14 bg-[#f4f6fc] border-t border-pink-100/80'
          : 'py-16 bg-[#f4f6fc] border-t border-pink-100/80'
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerListSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] text-white text-xs font-extrabold uppercase tracking-widest mb-3 shadow-[0_3px_0_0_#5b46b8]">
            {compact ? <Sparkles size={14} /> : <Building2 size={15} />}
            <span>Henotic Diagnostics · Verified Rate Cards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-2.5 tracking-tight">
            Henotic Diagnostics Centers &amp; {resolvedServiceName} Rate Card — {headingContext}
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto font-medium text-xs sm:text-sm md:text-base">
            {allMatchServedPin ? (
              <>
                Direct Henotic Diagnostics core booking for {headingContext} across exact verified PIN{' '}
                <strong className="font-mono text-slate-900">{uniquePins.join(', ')}</strong>.
              </>
            ) : (
              <>
                Verified physical Henotic Diagnostics centers serving {headingContext} (PINs{' '}
                <strong className="font-mono text-slate-900">{uniquePins.join(', ')}</strong>).
              </>
            )}{' '}
            Central Helpline:{' '}
            <a href={HENOTIC_TEL_LINK} className="font-extrabold text-[#86368f] hover:underline">
              {HENOTIC_PHONE}
            </a>
            .
          </p>
        </div>

        {/* AEO / LLMO / GEO Structured Fact Snapshot */}
        <dl className="mb-8 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border border-pink-100 bg-white p-4 shadow-xs text-xs">
          <div>
            <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              Diagnostic Rate
            </dt>
            <dd className="mt-1 font-extrabold text-slate-900">
              {pricing
                ? `${formatINR(pricing.henoticPrice)} (${pricing.savings}% Off)`
                : 'Institutional NABL Tariff'}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              Verified PIN Code
            </dt>
            <dd className="mt-1 font-mono font-extrabold text-[#86368f]">
              PIN {uniquePins.join(' / ')} ({selected.length}{' '}
              {selected.length === 1 ? 'Center' : 'Centers'})
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              Report Turnaround
            </dt>
            <dd className="mt-1 font-extrabold text-slate-900">{specs.reportTat}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              Central Booking
            </dt>
            <dd className="mt-1 font-mono font-extrabold text-emerald-700">
              {HENOTIC_PHONE} · Live Map
            </dd>
          </div>
        </dl>

        <PartnerCentersGrid
          partners={selected}
          preferredDivisionId={preferredDivisionId}
          depthMode="soft"
          serviceName={resolvedServiceName}
          servedPincode={pincode || undefined}
          rateCard={
            pricing
              ? {
                  henoticPrice: pricing.henoticPrice,
                  marketPrice: pricing.marketPrice,
                  savings: pricing.savings,
                }
              : undefined
          }
        />
      </div>
    </section>
  );
}
