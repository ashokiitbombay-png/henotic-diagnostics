'use client';

import { useState } from 'react';
import { Calendar, ChevronDown, Phone } from 'lucide-react';
import type { WesFaqItem, WesLocationContext, WesPanel } from '@/config/wes-test';
import { WES_PHONE_DISPLAY, WES_PHONE_HREF, formatWesINR } from '@/config/wes-test';

export default function WesFaqAndLocationHub({
  keyword,
  faqs,
  defaultPanel,
  locationContext,
  onOpenBooking,
}: {
  keyword: string;
  faqs: WesFaqItem[];
  defaultPanel?: WesPanel;
  locationContext?: WesLocationContext;
  onOpenBooking: (panel?: WesPanel) => void;
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const place =
    locationContext?.locationName ||
    locationContext?.macroRegionName ||
    locationContext?.regionName ||
    'Navi Mumbai & Mumbai';

  return (
    <section
      aria-labelledby="wes-faq-heading"
      className="rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6"
    >
      <div>
        <h2 id="wes-faq-heading" className="text-2xl sm:text-3xl font-black text-slate-950">
          Frequently Asked Questions — {keyword} in {place}
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Clear clinical answers on pricing, EDTA sample collection, ACMG variant tiers, and turnaround time.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-slate-900 hover:bg-purple-50/40 transition"
              >
                <span className="text-sm sm:text-[15px]">{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-purple-700 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-purple-700 via-violet-700 to-indigo-800 text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg sm:text-xl font-black">
            Ready to Schedule {keyword} in {place}?
          </h3>
          <p className="text-xs sm:text-sm text-purple-100 mt-1">
            24/7 cold-chain EDTA home pickup · Zero fasting · GST billing · Starting ₹{formatWesINR(defaultPanel?.offerPrice ?? 40000)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking(defaultPanel)}
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white text-slate-950 font-extrabold text-sm hover:bg-purple-50 transition"
          >
            <Calendar className="w-4 h-4 text-purple-700" /> Book Slot
          </button>
          <a
            href={WES_PHONE_HREF}
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-white/30 bg-white/10 text-white font-extrabold text-sm hover:bg-white/20 transition"
          >
            <Phone className="w-4 h-4 text-emerald-300" /> {WES_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
