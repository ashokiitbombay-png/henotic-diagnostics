import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, PhoneCall, ShieldCheck, ArrowRight, Navigation } from 'lucide-react';
import type { VerifiedPartnerRecord } from '@/lib/pseo/partner-coverage';

interface VerifiedPartnerCardProps {
  partner: VerifiedPartnerRecord;
  distanceKm?: number | null;
  priceINR?: number | null;
  serviceLabel?: string;
}

export default function VerifiedPartnerCard({
  partner,
  distanceKm = null,
  priceINR = null,
  serviceLabel,
}: VerifiedPartnerCardProps) {
  const equipmentBadges = [
    partner.equipment.mriTesla && `${partner.equipment.mriTesla} MRI`,
    partner.equipment.ctSlices && `${partner.equipment.ctSlices} CT`,
    partner.equipment.nablCertificate,
    partner.equipment.aerbLicence,
  ].filter(Boolean) as string[];

  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
                <ShieldCheck size={12} />
                {partner.isFlagship ? 'Flagship HQ' : 'Verified Partner'}
              </span>
              {typeof distanceKm === 'number' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-bold text-blue-800">
                  <Navigation size={11} />
                  {distanceKm.toFixed(1)} km away
                </span>
              )}
            </div>
            <h3 className="text-base font-black text-slate-900 leading-snug">
              <Link prefetch={false} href={`/partners/${partner.slug}`} className="hover:text-blue-700 transition-colors">
                {partner.name}
              </Link>
            </h3>
          </div>
          {typeof priceINR === 'number' && priceINR > 0 && (
            <div className="text-right shrink-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {serviceLabel ? 'Verified tariff' : 'From'}
              </div>
              <div className="text-lg font-black text-blue-700">₹{priceINR.toLocaleString('en-IN')}</div>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
          <MapPin size={14} className="text-blue-600 shrink-0 mt-0.5" />
          <span>
            {partner.streetAddress} · <strong className="text-slate-800">PIN {partner.pincode}</strong>
          </span>
        </p>

        <p className="text-xs text-slate-600 flex items-center gap-2">
          <Clock size={14} className="text-slate-400 shrink-0" />
          <span>{partner.hours}</span>
        </p>

        {partner.modalitiesText && (
          <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-2.5 border border-slate-100 leading-relaxed">
            {partner.modalitiesText}
          </p>
        )}

        {equipmentBadges.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {equipmentBadges.map((badge) => (
              <span
                key={badge}
                className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-[11px] font-semibold text-indigo-800"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <a
          href="tel:+918879327184"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors"
        >
          <PhoneCall size={13} />
          088793 27184
        </a>
        <Link
          prefetch={false}
          href={`/partners/${partner.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900 transition-colors"
        >
          Center Profile <ArrowRight size={13} />
        </Link>
      </div>
    </article>
  );
}
