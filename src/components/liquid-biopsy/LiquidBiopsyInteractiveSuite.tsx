'use client';

import { useState } from 'react';
import { Dna } from 'lucide-react';
import type {
  LiquidBiopsyAwardItem,
  LiquidBiopsyCertificateItem,
  LiquidBiopsyPageData,
  LiquidBiopsyPanel,
} from '@/config/liquid-biopsy';
import { formatLiquidBiopsyINR } from '@/config/liquid-biopsy';
import LiquidBiopsyHeroCard from './LiquidBiopsyHeroCard';
import LiquidBiopsyPanelCard from './LiquidBiopsyPanelCard';
import LiquidBiopsyClinicalMatcher from './LiquidBiopsyClinicalMatcher';
import LiquidBiopsyComparisonTable from './LiquidBiopsyComparisonTable';
import LiquidBiopsyProcessAndPrep from './LiquidBiopsyProcessAndPrep';
import LiquidBiopsyResultsAndReport, {
  type LiquidBiopsyPdfDocType,
} from './LiquidBiopsyResultsAndReport';
import LiquidBiopsyAuthorityContent from './LiquidBiopsyAuthorityContent';
import LiquidBiopsyInfrastructureSlider from './LiquidBiopsyInfrastructureSlider';
import LiquidBiopsyDoctorsSection from './LiquidBiopsyDoctorsSection';
import LiquidBiopsyCertificatesSection from './LiquidBiopsyCertificatesSection';
import LiquidBiopsyPartnersCarousel from './LiquidBiopsyPartnersCarousel';
import LiquidBiopsyAwardsCoverflow from './LiquidBiopsyAwardsCoverflow';
import LiquidBiopsyTestimonialsSlider from './LiquidBiopsyTestimonialsSlider';
import LiquidBiopsyFaqAndLocationHub from './LiquidBiopsyFaqAndLocationHub';
import LiquidBiopsyRelatedEcosystem from './LiquidBiopsyRelatedEcosystem';
import LiquidBiopsyPanelDrawer from './LiquidBiopsyPanelDrawer';
import LiquidBiopsyBookingModal from './LiquidBiopsyBookingModal';
import {
  LiquidBiopsyAwardModal,
  LiquidBiopsyCertificateModal,
  LiquidBiopsySampleReportModal,
} from './LiquidBiopsyModals';

interface LiquidBiopsyInteractiveSuiteProps {
  data: LiquidBiopsyPageData;
}

/**
 * Client orchestrator for the complete mobile-first Liquid Biopsy NGS & ctDNA Oncology suite.
 */
export default function LiquidBiopsyInteractiveSuite({ data }: LiquidBiopsyInteractiveSuiteProps) {
  const { routeSlug, page, panels, trust, locationContext } = data;
  const defaultPanel = panels.find((p) => p.popular) ?? panels[0];
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 45000;

  const [activeDrawerPanel, setActiveDrawerPanel] = useState<LiquidBiopsyPanel | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPanelForBooking, setSelectedPanelForBooking] = useState<LiquidBiopsyPanel | null>(
    defaultPanel ?? null,
  );
  const [selectedCert, setSelectedCert] = useState<LiquidBiopsyCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<LiquidBiopsyAwardItem | null>(null);
  const [sampleModalDocType, setSampleModalDocType] = useState<LiquidBiopsyPdfDocType | null>(null);

  const handleOpenBooking = (panel?: LiquidBiopsyPanel) => {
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
      <LiquidBiopsyHeroCard
        routeSlug={routeSlug}
        page={page}
        panels={panels}
        trust={trust}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      {/* 2. 3D Pop-Out Liquid Biopsy Panel Rate Cards (3 Cards) */}
      <section
        id="liquid-biopsy-panels"
        aria-labelledby="liquid-biopsy-rate-cards-heading"
        className="scroll-mt-28 text-center"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-purple-200 shadow-sm text-xs font-semibold text-purple-900 mb-3 tracking-wide uppercase">
          <Dna className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
          <span>Choose Your ctDNA Liquid Biopsy NGS Panel</span>
        </div>

        <h2
          id="liquid-biopsy-rate-cards-heading"
          className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight"
        >
          {page.keyword} Cost &amp; Panels{areaHeadingSuffix}
        </h2>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Ultra-deep UMI Liquid Biopsy NGS starting at{' '}
          <span className="font-semibold text-purple-700">₹{formatLiquidBiopsyINR(minPrice)}</span> — validated Streck/PAXgene cfDNA collection, no fasting required, 24/7 home pickup &amp; dual MD oncology reports.
        </p>

        <div className="text-left grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8 sm:pt-10 items-stretch">
          {panels.map((panel) => (
            <LiquidBiopsyPanelCard
              key={panel.id}
              panel={panel}
              locationName={locationContext?.locationName || locationContext?.regionName}
              onOpenDrawer={setActiveDrawerPanel}
              onOpenBooking={handleOpenBooking}
            />
          ))}
        </div>
      </section>

      {/* 3. Interactive 6-Scenario Precision Oncology Matcher + 5 Companion Workup Add-Ons */}
      <LiquidBiopsyClinicalMatcher panels={panels} onOpenBooking={handleOpenBooking} />

      {/* 4. Mobile + Desktop Comparison Matrix */}
      <LiquidBiopsyComparisonTable />

      {/* 5. Prerequisites, Checklist, 8-Step Workflow, Outcome Explorer & Dual-PDF Viewer */}
      <LiquidBiopsyProcessAndPrep defaultPanel={defaultPanel} onOpenBooking={handleOpenBooking} />
      <LiquidBiopsyResultsAndReport
        defaultPanel={defaultPanel}
        locationContext={locationContext}
        onOpenSampleModal={(docType) => setSampleModalDocType(docType)}
        onOpenBooking={handleOpenBooking}
      />

      {/* 6. Keyword-Tailored Authority Sections & Who Should Book */}
      <LiquidBiopsyAuthorityContent page={page} locationContext={locationContext} />

      {/* 7. 22-Slide Phase-Filterable Cleanroom Infrastructure Slider */}
      <LiquidBiopsyInfrastructureSlider
        phases={trust.infrastructurePhases}
        items={trust.infrastructure}
      />

      {/* 8. Dual MD Molecular Genetics & Pathology Leadership */}
      <LiquidBiopsyDoctorsSection doctors={trust.doctors} onBook={() => handleOpenBooking(defaultPanel)} />

      {/* 9. NABL, CAP & ISO Certificates */}
      <LiquidBiopsyCertificatesSection certificates={trust.certificates} onSelectCert={setSelectedCert} />

      {/* 10. Partners & Scientific/Govt Recognitions Marquee Carousels */}
      <LiquidBiopsyPartnersCarousel partners={trust.partners} />

      {/* 11. 3D Healthcare Awards Coverflow */}
      <LiquidBiopsyAwardsCoverflow
        awards={trust.awards}
        onSelectAward={setSelectedAward}
        modalOpen={selectedAward !== null}
      />

      {/* 12. Verified Google Reviews & Oncology Patient Testimonials */}
      <LiquidBiopsyTestimonialsSlider
        testimonials={trust.testimonials}
        googleRating={trust.googleRating}
        googleWordmarkLogo={trust.googleWordmarkLogo}
        googleGBadge={trust.googleGBadge}
      />

      {/* 13. Clinical FAQ Accordion & Local Conversion Hub */}
      <LiquidBiopsyFaqAndLocationHub
        keyword={page.keyword}
        faqs={page.faqs}
        defaultPanel={defaultPanel}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      {/* 14. Connected Oncology Ecosystem, 4 Regional Hubs & 9 Authoritative Citations */}
      <LiquidBiopsyRelatedEcosystem />

      {/* Drawers & Modals */}
      <LiquidBiopsyPanelDrawer
        panel={activeDrawerPanel}
        onClose={() => setActiveDrawerPanel(null)}
        onBook={(panel) => handleOpenBooking(panel)}
      />

      <LiquidBiopsyBookingModal
        open={isBookingOpen}
        panels={panels}
        initialPanel={selectedPanelForBooking}
        pageKeyword={page.keyword}
        locationContext={locationContext}
        onClose={() => setIsBookingOpen(false)}
      />

      <LiquidBiopsyCertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <LiquidBiopsyAwardModal award={selectedAward} onClose={() => setSelectedAward(null)} />
      <LiquidBiopsySampleReportModal
        open={sampleModalDocType !== null}
        docType={sampleModalDocType ?? 'report'}
        onClose={() => setSampleModalDocType(null)}
      />
    </div>
  );
}
