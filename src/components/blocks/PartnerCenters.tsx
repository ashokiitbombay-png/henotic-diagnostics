import React from 'react';
import {
  MapPin,
  Clock,
  ExternalLink,
  Building2,
  PhoneCall,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import {
  HENOTIC_PHONE,
  HENOTIC_TEL_LINK,
  selectPartnersForPseo,
  type PartnerMatchType,
} from '@/config/certified-partners';

interface PartnerCentersProps {
  service?: string;
  region?: string;
  locationSlug?: string;
  locationName?: string;
  pincode?: string;
  compact?: boolean;
  limit?: number;
}

const MATCH_LABELS: Record<PartnerMatchType, string> = {
  'exact-pincode': 'Exact PIN Match',
  'exact-locality': 'Local Hub Match',
  'regional-nearest': 'Regional Partner',
  'flagship-hub': 'Flagship Hub',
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

  const headingContext = locationName
    ? `${locationName}${pincode ? ` (PIN ${pincode})` : ''}`
    : region && region !== 'all'
      ? region
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Navi Mumbai, Mumbai, Thane & Pune';

  if (compact) {
    return (
      <section className="py-12 bg-slate-50 border-b border-slate-200" aria-label={`Certified partner centers near ${headingContext}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Verified Flagship &amp; Certified Partner Centers — {headingContext}
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto font-medium text-xs sm:text-sm md:text-base">
              Selectively matched by investigation, location, and postal PIN across our 126-center network. Unified booking helpline:{' '}
              <strong className="text-blue-700">{HENOTIC_PHONE}</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {selected.map(({ partner, distanceKm, matchType }) => {
              const distLabel =
                matchType === 'exact-pincode'
                  ? `PIN ${partner.pincode} Match`
                  : distanceKm !== null
                    ? `${distanceKm.toFixed(1)} km away`
                    : MATCH_LABELS[matchType];

              return (
                <article key={partner.id} className="pc-card">
                  <div>
                    <div className={partner.isFlagship ? 'pc-hd-flag' : 'pc-hd'}>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wider text-white/90 mb-1.5">
                        <span>
                          PIN {partner.pincode} · {partner.locality}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-black/25 text-amber-200">
                          {partner.is24x7 ? '24×7 OPEN' : distLabel}
                        </span>
                      </div>
                      <h3 className="text-base md:text-lg font-black leading-snug text-white">
                        {partner.partnerName}
                      </h3>
                      <p className="text-[11px] font-bold text-white/85 mt-1">
                        {partner.partnerTier} · {distLabel}
                      </p>
                    </div>

                    <div className="p-4 text-xs text-slate-700 font-medium space-y-2">
                      <p className="text-[11px] font-bold text-blue-800 bg-blue-50/80 border border-blue-100 rounded-lg px-2.5 py-1.5">
                        {partner.modalitiesText}
                      </p>
                      <p className="leading-relaxed text-slate-600">{partner.address}</p>
                      <p className="font-bold text-emerald-700">{partner.hours}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                    <a
                      href={HENOTIC_TEL_LINK}
                      aria-label={`Call ${HENOTIC_PHONE} for ${partner.partnerName}`}
                      className="pc-btn-pri"
                    >
                      Call Now
                    </a>
                    <a
                      href={partner.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pc-btn"
                    >
                      Google Maps ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Building2 size={15} className="text-blue-600" /> Certified Partner Network (126 Centers)
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Certified Diagnostic Centers — {headingContext}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium text-sm md:text-base">
            Book verified appointments at our flagship hub or selectively matched NABL/AERB certified partners via our central booking desk ({HENOTIC_PHONE}).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selected.map(({ partner, distanceKm, matchType }) => (
            <article key={partner.id} className="pc-card">
              <div>
                <div className={partner.isFlagship ? 'pc-hd-flag' : 'pc-hd'}>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wider text-white/90 mb-1.5">
                    <span>PIN {partner.pincode} · {partner.locality}</span>
                    <span className="px-2 py-0.5 rounded-full bg-black/25 text-amber-200">
                      {distanceKm !== null ? `${distanceKm.toFixed(1)} km` : MATCH_LABELS[matchType]}
                    </span>
                  </div>
                  <h3 className="text-lg font-black leading-snug text-white">
                    {partner.partnerName}
                  </h3>
                  <p className="text-xs font-bold text-white/85 mt-1 inline-flex items-center gap-1">
                    <ShieldCheck size={13} /> {partner.partnerTier}
                  </p>
                </div>

                <div className="p-5 space-y-3 text-xs md:text-sm text-slate-700">
                  <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3 font-semibold text-blue-900">
                    {partner.modalitiesText}
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={15} className="shrink-0 mt-0.5 text-blue-600" />
                    <span className="leading-relaxed">{partner.address}</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-emerald-700 pt-1 border-t border-slate-100">
                    <Clock size={14} className="shrink-0" />
                    <span>{partner.hours}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 space-y-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <a href={HENOTIC_TEL_LINK} className="pc-btn-pri gap-1.5">
                    <PhoneCall size={13} /> Call Now
                  </a>
                  <a href={partner.mapsUrl} target="_blank" rel="noopener noreferrer" className="pc-btn gap-1.5">
                    <ExternalLink size={13} /> Maps
                  </a>
                </div>
                {partner.profileUrl && (
                  <a href={partner.profileUrl} target="_blank" rel="noopener noreferrer" className="pc-btn w-full gap-1.5">
                    <Globe size={13} /> Google Verified Profile
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
