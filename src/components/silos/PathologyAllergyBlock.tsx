import React from 'react';
import { FlaskConical } from 'lucide-react';
import type { VerifiedPartnerRecord } from '@/lib/pseo/partner-coverage';

interface PathologyAllergyBlockProps {
  partner?: VerifiedPartnerRecord | null;
  fastingProtocol?: string;
  homeCollectionNote?: string;
}

export default function PathologyAllergyBlock({
  partner,
  fastingProtocol,
  homeCollectionNote,
}: PathologyAllergyBlockProps) {
  const hasLab =
    Boolean(partner?.serviceCategories.includes('blood-test')) ||
    Boolean(fastingProtocol);
  if (!partner || !hasLab) return null;

  return (
    <section className="bg-emerald-50/70 rounded-2xl border border-emerald-200 p-5 space-y-2">
      <div className="flex items-center gap-2 text-emerald-900 font-black text-sm">
        <FlaskConical size={16} />
        Verified Pathology &amp; Specific IgE Lab Hub
      </div>
      <p className="text-xs text-slate-700 leading-relaxed">
        Processed through <strong>{partner.name}</strong> ({partner.locality}, PIN {partner.pincode}).
      </p>
      {partner.equipment.nablCertificate && (
        <p className="text-xs font-semibold text-emerald-800">Accreditation: {partner.equipment.nablCertificate}</p>
      )}
      {fastingProtocol && <p className="text-xs text-slate-600">Fasting guidance: {fastingProtocol}</p>}
      {homeCollectionNote && <p className="text-xs text-slate-600">{homeCollectionNote}</p>}
    </section>
  );
}
