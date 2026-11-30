'use client';

import { useState } from 'react';
import { Bone, Calendar, Phone } from 'lucide-react';
import type { DexaAwardItem, DexaCertificateItem, DexaPageData, DexaPanel } from '@/config/dexa-scan';
import { DEXA_PHONE_DISPLAY, DEXA_PHONE_HREF, formatDexaINR } from '@/config/dexa-scan';
import DexaHeroCard from './DexaHeroCard';
import DexaPanelCard from './DexaPanelCard';
import DexaComparisonTable from './DexaComparisonTable';
import DexaProcessAndPrep from './DexaProcessAndPrep';
import DexaResultsAndReport from './DexaResultsAndReport';
import DexaAuthorityContent from './DexaAuthorityContent';
import DexaInfrastructureSlider from './DexaInfrastructureSlider';
import DexaDoctorsSection from './DexaDoctorsSection';
import DexaCertificatesSection from './DexaCertificatesSection';
import DexaAwardsCoverflow from './DexaAwardsCoverflow';
import DexaTestimonialsSlider from './DexaTestimonialsSlider';
import DexaFaqAndLocationHub from './DexaFaqAndLocationHub';
import DexaPanelDrawer from './DexaPanelDrawer';
import DexaBookingModal from './DexaBookingModal';
import { DexaAwardModal, DexaCertificateModal, DexaSampleReportModal } from './DexaModals';

interface DexaInteractiveSuiteProps {
  data: DexaPageData;
}

/**
 * Client orchestrator for the complete mobile-first DEXA Bone Density & Osteoporosis suite.
 */
export default function DexaInteractiveSuite({ data }: DexaInteractiveSuiteProps) {
  const { page, panels, trust, locationContext } = data;
  const defaultPanel = panels.find((p) => p.popular) ?? panels[0];
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 4500;

  const [activeDrawerPanel, setActiveDrawerPanel] = useState<DexaPanel | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPanelForBooking, setSelectedPanelForBooking] = useState<DexaPanel | null>(defaultPanel ?? null);
  const [selectedCert, setSelectedCert] = useState<DexaCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<DexaAwardItem | null>(null);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);

  const handleOpenBooking = (panel?: DexaPanel) => {
    setSelectedPanelForBooking(panel ?? defaultPanel ?? null);
    setIsBookingOpen(true);
  };

  const areaHeadingSuffix = locationContext?.locationName
    ? ` in ${locationContext.locationName}`
    : locationContext?.regionName
    ? ` in ${locationContext.regionName}`
    : '';

  return (
    <div className="space-y-10 sm:space-y-16">
      {/* 1. Conversion & AEO Quick Summary Card */}
      <DexaHeroCard
        page={page}
        panels={panels}
        trust={trust}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      {/* 2. 3D Pop-Out DEXA Rate Cards Showcase */}
      <section id="dexa-panels" aria-labelledby="dexa-rate-cards-heading" className="scroll-mt-28 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-purple-200 shadow-sm text-xs font-semibold text-purple-900 mb-3 tracking-wide uppercase">
          <Bone className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
          <span>Choose Your DEXA Scan Package</span>
        </div>

        <h2 id="dexa-rate-cards-heading" className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          {page.keyword} Cost &amp; Packages{areaHeadingSuffix}
        </h2>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Transparent Dual-Energy X-Ray Absorptiometry starting at{' '}
          <span className="font-semibold text-purple-700">₹{formatDexaINR(minPrice)}</span> — no fasting required, ultra-low radiation, and same-day MD Radiologist reports.
        </p>

        <div className="text-left grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pt-8 sm:pt-10 items-stretch">
          {panels.map((panel) => (
            <DexaPanelCard
              key={panel.id}
              panel={panel}
              locationName={locationContext?.locationName || locationContext?.regionName}
              onOpenDrawer={setActiveDrawerPanel}
              onOpenBooking={handleOpenBooking}
            />
          ))}
        </div>
      </section>

      {/* 3. Mobile + Desktop Comparison Matrix */}
      <DexaComparisonTable />

      {/* 4. Prerequisites, Checklist, 8-Step Process, WHO T-Score Explorer & Sample Report PDF */}
      <section id="dexa-prerequisites-process" aria-labelledby="dexa-process-heading" className="space-y-12">
        <DexaProcessAndPrep defaultPanel={defaultPanel} onOpenBooking={handleOpenBooking} />
        <DexaResultsAndReport
          defaultPanel={defaultPanel}
          locationContext={locationContext}
          onOpenSampleModal={() => setIsSampleModalOpen(true)}
          onOpenBooking={handleOpenBooking}
        />
      </section>

      {/* 5. Keyword-Tailored Authority Sections & Who Should Book */}
      <DexaAuthorityContent page={page} locationContext={locationContext} />

      {/* 6. DEXA Facility & Radiology Wing Infrastructure Slider */}
      <DexaInfrastructureSlider items={trust.infrastructure} />

      {/* 7. Spine & Orthopedic Advisory Team (Dr. Suresh Sonmale & Dr. Pramod Sawant) */}
      <DexaDoctorsSection doctors={trust.doctors} onBook={() => handleOpenBooking(defaultPanel)} />

      {/* 8. NABL, CAP & ISO Certificates */}
      <DexaCertificatesSection certificates={trust.certificates} onSelectCert={setSelectedCert} />

      {/* 9. 3D Coverflow Healthcare Awards */}
      <DexaAwardsCoverflow
        awards={trust.awards}
        onSelectAward={setSelectedAward}
        modalOpen={selectedAward !== null}
      />

      {/* 10. Verified Google Reviews & Testimonials */}
      <DexaTestimonialsSlider
        testimonials={trust.testimonials}
        googleRating={trust.googleRating}
        googleWordmarkLogo={trust.googleWordmarkLogo}
        googleGBadge={trust.googleGBadge}
      />

      {/* 11. Clinical FAQ Accordion & Local Conversion Hub */}
      <DexaFaqAndLocationHub
        keyword={page.keyword}
        faqs={page.faqs}
        defaultPanel={defaultPanel}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      {/* Drawers & Modals */}
      <DexaPanelDrawer
        panel={activeDrawerPanel}
        onClose={() => setActiveDrawerPanel(null)}
        onBook={(panel) => handleOpenBooking(panel)}
      />

      <DexaBookingModal
        open={isBookingOpen}
        panels={panels}
        initialPanel={selectedPanelForBooking}
        pageKeyword={page.keyword}
        locationContext={locationContext}
        onClose={() => setIsBookingOpen(false)}
      />

      <DexaCertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <DexaAwardModal award={selectedAward} onClose={() => setSelectedAward(null)} />
      <DexaSampleReportModal open={isSampleModalOpen} onClose={() => setIsSampleModalOpen(false)} />

      {/* Sticky Mobile Bottom Conversion Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-purple-200 shadow-[0_-8px_24px_rgba(15,23,42,0.12)] px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5">
        <a
          href={DEXA_PHONE_HREF}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl border-2 border-slate-900 bg-white text-slate-950 text-xs font-extrabold"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          <span>{DEXA_PHONE_DISPLAY}</span>
        </a>
        <button
          type="button"
          onClick={() => handleOpenBooking(defaultPanel)}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-gradient-to-r from-purple-700 to-rose-600 text-white text-xs font-black shadow-md"
        >
          <Calendar className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
          <span>Book ₹{formatDexaINR(minPrice)}</span>
        </button>
      </div>
    </div>
  );
}
