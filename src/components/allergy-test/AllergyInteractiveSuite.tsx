'use client';

import { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import type {
  AllergyAwardItem,
  AllergyCertificateItem,
  AllergyPageData,
  AllergyPanel,
} from '@/config/allergy-test';
import { formatAllergyINR } from '@/config/allergy-test';
import AllergyHeroCard from './AllergyHeroCard';
import AllergyPanelCard from './AllergyPanelCard';
import AllergyComparisonTable from './AllergyComparisonTable';
import AllergyProcessAndPrep from './AllergyProcessAndPrep';
import AllergyResultsAndReport from './AllergyResultsAndReport';
import AllergyAuthorityContent from './AllergyAuthorityContent';
import AllergyInfrastructureSlider from './AllergyInfrastructureSlider';
import AllergyDoctorsSection from './AllergyDoctorsSection';
import AllergyCertificatesSection from './AllergyCertificatesSection';
import AllergyAwardsCoverflow from './AllergyAwardsCoverflow';
import AllergyTestimonialsSlider from './AllergyTestimonialsSlider';
import AllergyFaqAndLocationHub from './AllergyFaqAndLocationHub';
import AllergyPanelDrawer from './AllergyPanelDrawer';
import AllergyBookingModal from './AllergyBookingModal';
import {
  AllergyAwardModal,
  AllergyCertificateModal,
  AllergySampleReportModal,
} from './AllergyModals';

interface AllergyInteractiveSuiteProps {
  data: AllergyPageData;
}

/**
 * Client orchestrator for the complete mobile-first Allergy Testing & Specific IgE suite.
 */
export default function AllergyInteractiveSuite({ data }: AllergyInteractiveSuiteProps) {
  const { routeSlug, page, panels, trust, locationContext } = data;
  const defaultPanel = panels.find((p) => p.popular) ?? panels[0];
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 7500;

  const [activeDrawerPanel, setActiveDrawerPanel] = useState<AllergyPanel | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPanelForBooking, setSelectedPanelForBooking] = useState<AllergyPanel | null>(
    defaultPanel ?? null,
  );
  const [selectedCert, setSelectedCert] = useState<AllergyCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<AllergyAwardItem | null>(null);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);

  const handleOpenBooking = (panel?: AllergyPanel) => {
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
      <AllergyHeroCard
        routeSlug={routeSlug}
        page={page}
        panels={panels}
        trust={trust}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      {/* 2. 3D Pop-Out Allergy Panel Rate Cards Showcase (4 Cards) */}
      <section id="allergy-panels" aria-labelledby="allergy-rate-cards-heading" className="scroll-mt-28 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-purple-200 shadow-sm text-xs font-semibold text-purple-900 mb-3 tracking-wide uppercase">
          <FlaskConical className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
          <span>Choose Your Specific IgE Panel</span>
        </div>

        <h2 id="allergy-rate-cards-heading" className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          {page.keyword} Cost &amp; Panels{areaHeadingSuffix}
        </h2>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Quantitative Specific IgE Allergy Panels starting at{' '}
          <span className="font-semibold text-purple-700">₹{formatAllergyINR(minPrice)}</span> — zero skin pricks, no fasting required, free home sample pickup &amp; MD Pathologist reports.
        </p>

        <div className="text-left grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 pt-8 sm:pt-10 items-stretch">
          {panels.map((panel) => (
            <AllergyPanelCard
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
      <AllergyComparisonTable />

      {/* 4. Prerequisites, Checklist, 8-Step Process, IgE Class 0-6 Explorer & Sample Report PDF */}
      <section id="allergy-prerequisites-process" aria-labelledby="allergy-process-heading" className="space-y-12">
        <AllergyProcessAndPrep defaultPanel={defaultPanel} onOpenBooking={handleOpenBooking} />
        <AllergyResultsAndReport
          defaultPanel={defaultPanel}
          locationContext={locationContext}
          onOpenSampleModal={() => setIsSampleModalOpen(true)}
          onOpenBooking={handleOpenBooking}
        />
      </section>

      {/* 5. Keyword-Tailored Authority Sections & Who Should Book */}
      <AllergyAuthorityContent page={page} locationContext={locationContext} />

      {/* 6. Allergy Lab & Phlebotomy Infrastructure Slider */}
      <AllergyInfrastructureSlider items={trust.infrastructure} />

      {/* 7. Pulmonology & Clinical Pathology Leadership */}
      <AllergyDoctorsSection doctors={trust.doctors} onBook={() => handleOpenBooking(defaultPanel)} />

      {/* 8. NABL, CAP & ISO Certificates */}
      <AllergyCertificatesSection certificates={trust.certificates} onSelectCert={setSelectedCert} />

      {/* 9. 3D Coverflow Healthcare Awards */}
      <AllergyAwardsCoverflow
        awards={trust.awards}
        onSelectAward={setSelectedAward}
        modalOpen={selectedAward !== null}
      />

      {/* 10. Verified Google Reviews & Testimonials */}
      <AllergyTestimonialsSlider
        testimonials={trust.testimonials}
        googleRating={trust.googleRating}
        googleWordmarkLogo={trust.googleWordmarkLogo}
        googleGBadge={trust.googleGBadge}
      />

      {/* 11. Clinical FAQ Accordion & Local Conversion Hub */}
      <AllergyFaqAndLocationHub
        keyword={page.keyword}
        faqs={page.faqs}
        defaultPanel={defaultPanel}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      {/* Drawers & Modals */}
      <AllergyPanelDrawer
        panel={activeDrawerPanel}
        onClose={() => setActiveDrawerPanel(null)}
        onBook={(panel) => handleOpenBooking(panel)}
      />

      <AllergyBookingModal
        open={isBookingOpen}
        panels={panels}
        initialPanel={selectedPanelForBooking}
        pageKeyword={page.keyword}
        locationContext={locationContext}
        onClose={() => setIsBookingOpen(false)}
      />

      <AllergyCertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <AllergyAwardModal award={selectedAward} onClose={() => setSelectedAward(null)} />
      <AllergySampleReportModal open={isSampleModalOpen} onClose={() => setIsSampleModalOpen(false)} />
    </div>
  );
}
