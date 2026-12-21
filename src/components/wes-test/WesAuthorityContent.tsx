import { CheckCircle2, MapPin, ShieldCheck, Truck } from 'lucide-react';
import type { WesLocationContext, WesPageContent } from '@/config/wes-test';

export default function WesAuthorityContent({
  page,
  locationContext,
}: {
  page: WesPageContent;
  locationContext?: WesLocationContext;
}) {
  return (
    <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-8">
      {locationContext?.locationName && (
        <div className="rounded-2xl bg-gradient-to-r from-purple-50 via-white to-emerald-50 border border-purple-200 p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-purple-700">Nearest Verified Hub</p>
              <p className="text-sm font-black text-slate-950">{locationContext.nearestPartnerHub}</p>
              {typeof locationContext.distanceToNearestHubKm === 'number' && (
                <p className="text-xs font-semibold text-slate-600">
                  ~{locationContext.distanceToNearestHubKm.toFixed(1)} km Haversine distance
                </p>
              )}
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Truck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-emerald-700">Cold-Chain EDTA Pickup</p>
              <p className="text-sm font-black text-slate-950">{locationContext.coldChainEta || '45–90 mins'}</p>
              <p className="text-xs font-semibold text-slate-600">
                {locationContext.coldChainProtocol || '2–8°C Temperature-Logged Transit'}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-pink-700">Verified Locality PIN</p>
              <p className="text-sm font-black text-slate-950 font-mono">
                {locationContext.locationName} {locationContext.pincode ? `— ${locationContext.pincode}` : ''}
              </p>
              <p className="text-xs font-semibold text-slate-600">{locationContext.macroRegionName || locationContext.regionName}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {page.sections.map((sec, idx) => (
            <article key={idx} className="space-y-2 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">{sec.heading}</h2>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-2xl bg-purple-50/70 border border-purple-200 p-5 space-y-4">
            <h3 className="text-base font-black text-purple-950">Who Should Book {page.shortLabel}?</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
              {page.whoShouldBook.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
