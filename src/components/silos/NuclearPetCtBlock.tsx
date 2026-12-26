import React from 'react';
import { Activity } from 'lucide-react';
import type { VerifiedPartnerRecord } from '@/lib/pseo/partner-coverage';

interface NuclearPetCtBlockProps {
  partner?: VerifiedPartnerRecord | null;
  isotopeSchedule?: string;
  glucoseProtocol?: string;
}

/** Displays ONLY partner-verified nuclear/PET-CT details & reviewed glucose/fasting rules. */
export default function NuclearPetCtBlock({
  partner,
  isotopeSchedule,
  glucoseProtocol,
}: NuclearPetCtBlockProps) {
  if (!partner) return null;
  const hasPet = partner.serviceCategories.includes('pet-ct') || /pet|nuclear|spect|dtpa/i.test(partner.modalitiesText);
  if (!hasPet) return null;
  if (!isotopeSchedule && !glucoseProtocol && !partner.equipment.aerbLicence) return null;

  return (
    <section className="bg-amber-50/70 rounded-2xl border border-amber-200 p-5 space-y-2">
      <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
        <Activity size={16} />
        Nuclear Medicine &amp; PET-CT Protocol
      </div>
      <p className="text-xs text-slate-700 leading-relaxed">
        In-center nuclear suite at <strong>{partner.name}</strong> (PIN {partner.pincode}).
      </p>
      {isotopeSchedule && <p className="text-xs text-slate-700">Isotope schedule: {isotopeSchedule}</p>}
      {glucoseProtocol && <p className="text-xs text-slate-700">Fasting &amp; blood glucose rule: {glucoseProtocol}</p>}
      {partner.equipment.aerbLicence && (
        <p className="text-xs font-semibold text-amber-900">Licence: {partner.equipment.aerbLicence}</p>
      )}
    </section>
  );
}
