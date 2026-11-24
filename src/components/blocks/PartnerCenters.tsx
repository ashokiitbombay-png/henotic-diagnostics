import React from 'react';
import {
  MapPin,
  Clock,
  ExternalLink,
  Building2,
  Activity,
  Microscope,
  PhoneCall,
  Globe,
} from 'lucide-react';
import {
  PARTNER_HUBS,
  mapServiceToHubCategory,
  regionToHubGroup,
} from '@/config/partner-hubs';

// Curated theme styles selector
const getCardTheme = (isMainHub: boolean, index: number) => {
  if (isMainHub) {
    return {
      container:
        'bg-gradient-to-br from-blue-50/80 via-white to-white border-blue-300 shadow-[0_20px_40px_rgba(37,99,235,0.06)] hover:shadow-[0_30px_60px_rgba(37,99,235,0.12)] hover:border-blue-400',
      header: 'bg-gradient-to-r from-blue-900 to-blue-950 text-white border-b border-blue-800',
      addressBg: 'bg-blue-50/80 border border-blue-100/50',
      mapFrame: 'border-4 border-blue-600/80 bg-blue-50/50',
      badge: 'bg-blue-100 text-blue-900 border border-blue-200',
      accentText: 'text-blue-700',
      btnPrimary: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white',
    };
  }

  const schemes = [
    {
      container:
        'bg-gradient-to-br from-pink-50/80 via-white to-white border-pink-200 shadow-[0_20px_40px_rgba(223,137,181,0.06)] hover:shadow-[0_30px_60px_rgba(223,137,181,0.12)] hover:border-pink-300',
      header: 'bg-gradient-to-r from-[#b03a74] to-[#c85694] text-white border-b border-[#a12f65]',
      addressBg: 'bg-[#fdf2f8]/90 border border-pink-100/60',
      mapFrame: 'border-4 border-[#c85694]/80 bg-pink-50/50',
      badge: 'bg-pink-100 text-[#b03a74] border border-pink-200',
      accentText: 'text-[#c85694]',
      btnPrimary: 'bg-gradient-to-r from-[#c85694] to-pink-600 hover:from-pink-600 hover:to-pink-750 text-white shadow-sm',
    },
    {
      container:
        'bg-gradient-to-br from-emerald-50/80 via-white to-white border-emerald-200 shadow-[0_20px_40px_rgba(16,185,129,0.06)] hover:shadow-[0_30px_60px_rgba(16,185,129,0.12)] hover:border-emerald-300',
      header: 'bg-gradient-to-r from-emerald-800 to-emerald-900 text-white border-b border-emerald-700',
      addressBg: 'bg-emerald-50/90 border border-emerald-100/60',
      mapFrame: 'border-4 border-emerald-600/80 bg-emerald-50/50',
      badge: 'bg-emerald-100 text-emerald-900 border border-emerald-200',
      accentText: 'text-emerald-700',
      btnPrimary: 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-sm',
    },
    {
      container:
        'bg-gradient-to-br from-indigo-50/80 via-white to-white border-indigo-200 shadow-[0_20px_40px_rgba(99,102,241,0.06)] hover:shadow-[0_30px_60px_rgba(99,102,241,0.12)] hover:border-indigo-300',
      header: 'bg-gradient-to-r from-indigo-850 to-indigo-950 text-white border-b border-indigo-800',
      addressBg: 'bg-indigo-50/90 border border-indigo-100/60',
      mapFrame: 'border-4 border-indigo-600/80 bg-indigo-50/50',
      badge: 'bg-indigo-100 text-indigo-900 border border-indigo-200',
      accentText: 'text-indigo-700',
      btnPrimary: 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white shadow-sm',
    },
  ];

  return schemes[index % schemes.length];
};

interface PartnerCentersProps {
  service: string;
  region: string;
  compact?: boolean;
}

export default function PartnerCenters({ service, region, compact = false }: PartnerCentersProps) {
  const category = mapServiceToHubCategory(service);
  const regionGroup = regionToHubGroup(region);

  const filteredCenters = PARTNER_HUBS.filter((center) => {
    if (center.isFlagship) {
      return true;
    }
    if (center.regionGroup !== regionGroup) {
      return false;
    }
    if (category === 'default') return true;
    return center.services.includes(category);
  });

  // Sort regional centers ahead of flagship fallback when in non-Navi-Mumbai regions so local partners appear prominently
  const sortedCenters = [...filteredCenters].sort((a, b) => {
    const aRegional = a.regionGroup === regionGroup && !a.isFlagship ? 0 : a.isFlagship ? 1 : 2;
    const bRegional = b.regionGroup === regionGroup && !b.isFlagship ? 0 : b.isFlagship ? 1 : 2;
    if (regionGroup !== 'navi-mumbai' && aRegional !== bRegional) {
      return aRegional - bRegional;
    }
    if (a.isFlagship && !b.isFlagship) return -1;
    if (!a.isFlagship && b.isFlagship) return 1;
    return 0;
  });

  const visibleCenters = compact ? sortedCenters.slice(0, 3) : sortedCenters;

  if (visibleCenters.length === 0) return null;

  if (compact) {
    return (
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Our Parent &amp; Partner Diagnostic Centers
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto font-medium text-sm md:text-base">
              Henotic Diagnostics operates our Kharghar flagship alongside accredited partner centers across Navi Mumbai, Mumbai, Thane, and Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCenters.map((center) => {
              const isMainHub = Boolean(center.isFlagship);
              const [brandPart, locationPart] = center.name.includes(' - ')
                ? center.name.split(' - ')
                : ['Henotic Diagnostics', center.name.replace('Henotic Diagnostics ', '')];

              return (
                <div key={center.id} className="pc-card">
                  <div>
                    <div className={isMainHub ? 'pc-hd-flag' : 'pc-hd'}>
                      <span className="block text-[10px] font-black tracking-widest uppercase text-white/80 mb-1">
                        {isMainHub ? 'Flagship Hub · Parent Center' : 'Parent / Partner Network Center'}
                      </span>
                      <span className="block text-xl font-black uppercase leading-tight">
                        {brandPart} — {locationPart}
                      </span>
                      <span className="block text-xs font-bold text-white/90 mt-1">
                        {center.subtitle}
                      </span>
                    </div>

                    <div className="p-5 text-xs md:text-sm text-slate-700 font-medium space-y-2">
                      <p className="leading-relaxed">{center.address}</p>
                      <p className="text-blue-700 font-bold">{center.hours}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 space-y-2.5">
                    <a href={center.mapsUrl} target="_blank" rel="noreferrer" className="pc-btn w-full">
                      Open in Google Maps ↗
                    </a>
                    <div className="grid grid-cols-2 gap-2.5">
                      <a href={`tel:${center.phone.replace(/\s+/g, '')}`} className="pc-btn-pri">
                        Call Center
                      </a>
                      <a href={center.gbpUrl} target="_blank" rel="noreferrer" className="pc-btn">
                        Google Profile
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden border-b border-slate-200">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-pink-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs md:text-sm font-bold uppercase tracking-widest mb-4 shadow-sm backdrop-blur-md">
            <Building2 size={16} className="text-[#c85694]" /> Direct Network Centers
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Our Parent Diagnostic Centers
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium text-base md:text-lg">
            Henotic Diagnostics operates high-precision flagship and diagnostic network hubs near you, providing standardized clinical scans and pathology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {visibleCenters.map((center, i) => {
            const isMainHub = Boolean(center.isFlagship);
            const theme = getCardTheme(isMainHub, i);
            const [brandPart, locationPart] = center.name.includes(' - ')
              ? center.name.split(' - ')
              : ['Henotic Diagnostics', center.name.replace('Henotic Diagnostics ', '')];

            return (
              <div
                key={center.id}
                className={`relative rounded-[2.5rem] overflow-hidden border flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 ${theme.container}`}
              >
                {isMainHub && (
                  <span className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-gradient-to-r from-[#E55D87] to-pink-500 text-white text-[9px] font-black uppercase tracking-widest shadow-md">
                    Flagship Hub
                  </span>
                )}

                <div>
                  <div className={`p-6 ${theme.header}`}>
                    <span className="block text-[11px] font-black tracking-[0.25em] uppercase text-white/80 mb-1 leading-none">
                      Parent Network Center
                    </span>
                    <span className="block text-xl md:text-2xl font-black tracking-wide uppercase leading-tight text-white drop-shadow-sm">
                      {brandPart}
                    </span>
                    <span className="block text-md md:text-lg font-bold text-white/95 mt-1">
                      — {locationPart}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {center.subtitle}
                      </p>
                      <div className={`p-2.5 rounded-xl flex items-center justify-center shrink-0 ${theme.badge}`}>
                        {center.type === 'pathology' ? (
                          <Microscope size={18} />
                        ) : center.type === 'cardiology' ? (
                          <Activity size={18} />
                        ) : (
                          <Building2 size={18} />
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-600 border border-slate-100">
                        NABL Compliant
                      </span>
                      <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-600 border border-slate-100">
                        ISO 9001
                      </span>
                      <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                        Priority Desk
                      </span>
                    </div>

                    <div className={`p-4 rounded-2xl mb-4 ${theme.addressBg}`}>
                      <div className="space-y-3 text-xs md:text-sm text-slate-700 font-medium">
                        <div className="flex items-start gap-2.5">
                          <MapPin size={16} className={`shrink-0 mt-0.5 ${theme.accentText}`} />
                          <span className="leading-relaxed">{center.address}</span>
                        </div>
                        <div className="flex items-center gap-2.5 border-t border-slate-200/50 pt-2 mt-2">
                          <Clock size={16} className="text-blue-500 shrink-0" />
                          <span>{center.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 mt-auto">
                  {!compact ? (
                    <div className={`w-full h-44 rounded-2xl overflow-hidden shadow-inner relative mb-4 ${theme.mapFrame}`}>
                      <iframe
                        title={`Google Map - ${center.name}`}
                        src={center.embedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 w-full h-full object-cover rounded-xl"
                      />
                    </div>
                  ) : (
                    <a
                      href={center.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 px-4 mb-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all"
                    >
                      <ExternalLink size={13} /> Open in Google Maps
                    </a>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`tel:${center.phone.replace(/\s+/g, '')}`}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs transition-all text-center ${theme.btnPrimary}`}
                    >
                      <PhoneCall size={13} /> Call Center
                    </a>
                    <a
                      href={center.gbpUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 hover:border-slate-300 transition-all text-center shadow-sm"
                    >
                      <Globe size={13} /> Google Profile
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
