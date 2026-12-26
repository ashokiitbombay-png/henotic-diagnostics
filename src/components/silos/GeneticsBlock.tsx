import React from 'react';
import { Dna } from 'lucide-react';
import type { VerifiedPartnerRecord } from '@/lib/pseo/partner-coverage';

interface GeneticsBlockProps {
  partner?: VerifiedPartnerRecord | null;
  turnaroundDays?: string;
  sampleProtocol?: string;
}

export default function GeneticsBlock({ partner, turnaroundDays, sampleProtocol }: GeneticsBlockProps) {
  const hasGenetics =
    Boolean(
      partner?.serviceCategories.includes('blood-test') &&
        /genetic|nipt|ngs|exome|pathology|blood/i.test(partner.modalitiesText),
    ) || Boolean(sampleProtocol);
  if (!partner || !hasGenetics) return null;

  return (
    <section className="bg-purple-50/70 rounded-2xl border border-purple-200 p-5 space-y-2">
      <div className="flex items-center gap-2 text-purple-900 font-black text-sm">
        <Dna size={16} />
        Verified Genomics &amp; Molecular Collection Hub
      </div>
      <p className="text-xs text-slate-700 leading-relaxed">
        Fulfilled via <strong>{partner.name}</strong> ({partner.locality}, PIN {partner.pincode}).
      </p>
      {sampleProtocol && <p className="text-xs text-slate-600">Sample protocol: {sampleProtocol}</p>}
      {turnaroundDays && <p className="text-xs text-slate-600">Reporting window: {turnaroundDays}</p>}
      {partner.equipment.nablCertificate && (
        <p className="text-xs font-semibold text-purple-800">Accreditation: {partner.equipment.nablCertificate}</p>
      )}
    </section>
  );
}
