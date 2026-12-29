'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Calendar, ChevronDown, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import type {
  LiquidBiopsyFaqItem,
  LiquidBiopsyLocationContext,
  LiquidBiopsyPanel,
} from '@/config/liquid-biopsy';
import {
  LIQUID_BIOPSY_GBP_PROFILE_URL,
  LIQUID_BIOPSY_GOOGLE_MAPS_URL,
  LIQUID_BIOPSY_PHONE_DISPLAY,
  LIQUID_BIOPSY_PHONE_HREF,
  LIQUID_BIOPSY_SERVICE_AREAS,
} from '@/config/liquid-biopsy';

const HUB_BUILDING_IMAGE =
  'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-oncology-molecular-hub-main-building-mobile-with-bg.webp';

interface LiquidBiopsyFaqAndLocationHubProps {
  keyword: string;
  faqs: LiquidBiopsyFaqItem[];
  defaultPanel?: LiquidBiopsyPanel;
  locationContext?: LiquidBiopsyLocationContext;
  onOpenBooking: (panel?: LiquidBiopsyPanel) => void;
}

/** Clinical FAQ Accordion + Local GEO Open-24-Hours Liquid Biopsy Molecular Conversion Hub. */
export default function LiquidBiopsyFaqAndLocationHub({
  keyword,
  faqs,
  defaultPanel,
  locationContext,
  onOpenBooking,
}: LiquidBiopsyFaqAndLocationHubProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const locationBadge =
    locationContext?.locationName && locationContext?.regionName
      ? `${locationContext.locationName}, ${locationContext.regionName}${locationContext.pincode ? ` (${locationContext.pincode})` : ''}`
      : locationContext?.regionName
      ? locationContext.regionName
      : 'Sector 15, Kharghar, Navi Mumbai';

  return (
    <section
      id="liquid-biopsy-faqs"
      aria-labelledby="liquid-biopsy-faq-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
    >
      {/* FAQ Accordion */}
      <div className="lg:col-span-7 rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-lg p-5 sm:p-8">
        <div className="mb-6">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
            Frequently Asked Clinical Questions
          </span>
          <h2 id="liquid-biopsy-faq-heading" className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
            {keyword} FAQs &amp; Preparation
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'border-purple-300 bg-purple-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[48px] text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3"
                >
                  <span className="text-xs sm:text-sm font-black text-slate-950 leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-purple-700 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-purple-100/70 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Local GEO Conversion Hub Card */}
      <aside className="lg:col-span-5">
        <div className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-xl overflow-hidden flex flex-col h-full">
          <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
            <Image
              src={HUB_BUILDING_IMAGE}
              alt="Henotic Diagnostics Sector 15 Kharghar Molecular Oncology & Liquid Biopsy Hub"
              width={640}
              height={400}
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
              quality={75}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-wider mb-1.5">
                <Clock className="w-3 h-3" aria-hidden="true" />
                <span>24/7 Ambient cfDNA Pickup • Open 24 Hours</span>
              </span>
              <h3 className="text-lg font-black leading-tight">
                Henotic Diagnostics – Molecular Oncology Hub
              </h3>
              <p className="text-[11px] text-slate-200">Serving {locationBadge}</p>
            </div>
          </div>

          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Address:</strong> Second Floor, Millennium Empire Business Park, Plot No. 47, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210
                </p>
              </div>
              {locationContext?.nearestPartnerHub && (
                <div className="p-3 rounded-xl bg-purple-50/80 border border-purple-200/70 text-xs text-purple-950">
                  <strong>Local Coordination Desk:</strong> {locationContext.nearestPartnerHub}
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <a href={LIQUID_BIOPSY_PHONE_HREF} className="font-black text-slate-950 hover:text-purple-700">
                  {LIQUID_BIOPSY_PHONE_DISPLAY} (24/7 Liquid Biopsy Oncology Desk)
                </a>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {LIQUID_BIOPSY_SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenBooking(defaultPanel)}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-600 text-white text-xs sm:text-sm font-black shadow-md transition hover:opacity-95"
              >
                <Calendar className="w-4 h-4 text-amber-200" aria-hidden="true" />
                <span>Book {keyword} Home Visit</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={LIQUID_BIOPSY_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 text-xs font-extrabold transition"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LIQUID_BIOPSY_GBP_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 text-xs font-extrabold transition"
                >
                  <span>Google Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
