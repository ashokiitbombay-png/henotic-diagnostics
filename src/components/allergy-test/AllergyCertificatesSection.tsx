import Image from 'next/image';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { AllergyCertificateItem } from '@/config/allergy-test';

interface AllergyCertificatesSectionProps {
  certificates: AllergyCertificateItem[];
  onSelectCert: (cert: AllergyCertificateItem) => void;
}

/** NABL, CAP & ISO Accreditation Certificates Grid. */
export default function AllergyCertificatesSection({
  certificates,
  onSelectCert,
}: AllergyCertificatesSectionProps) {
  return (
    <section
      aria-labelledby="allergy-certs-heading"
      className="rounded-[2rem] bg-white/90 backdrop-blur-xl border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm"
    >
      <div className="text-center max-w-2xl mx-auto mb-7">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900 mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          <span>National &amp; International Accreditations</span>
        </span>
        <h2 id="allergy-certs-heading" className="text-2xl sm:text-3xl font-black text-slate-950">
          Verified Laboratory Quality Accreditations
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {certificates.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => onSelectCert(cert)}
            className="text-left group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md hover:border-purple-300 transition flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <Image
                  src={cert.logo}
                  alt={`${cert.name} Logo`}
                  width={56}
                  height={56}
                  sizes="80px"
                  quality={75}
                  className="h-12 w-auto object-contain"
                />
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-purple-700 group-hover:underline">
                  <span>View Certificate</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>
              <div>
                <h3 className="text-base font-black text-slate-950">{cert.name}</h3>
                <p className="text-[11px] font-bold text-slate-500">{cert.authority}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{cert.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
