'use client';

import { useState } from 'react';
import { Dna } from 'lucide-react';
import type {
  WesAwardItem,
  WesCertificateItem,
  WesPageData,
  WesPanel,
} from '@/config/wes-test';
import { formatWesINR } from '@/config/wes-test';
import WesHeroCard from './WesHeroCard';
import WesPanelCard from './WesPanelCard';
import WesClinicalMatcher from './WesClinicalMatcher';
import WesComparisonTable from './WesComparisonTable';
import WesProcessAndPrep from './WesProcessAndPrep';
import WesResultsAndReport, { type WesPdfDocType } from './WesResultsAndReport';
import WesAuthorityContent from './WesAuthorityContent';
import WesInfrastructureSlider from './WesInfrastructureSlider';
import WesDoctorsSection from './WesDoctorsSection';
import WesCertificatesSection from './WesCertificatesSection';
import WesPartnersCarousel from './WesPartnersCarousel';
import WesAwardsCoverflow from './WesAwardsCoverflow';
import WesTestimonialsSlider from './WesTestimonialsSlider';
import WesFaqAndLocationHub from './WesFaqAndLocationHub';
import WesRelatedEcosystem from './WesRelatedEcosystem';
import WesPanelDrawer from './WesPanelDrawer';
import WesBookingModal from './WesBookingModal';
import { WesAwardModal, WesCertificateModal, WesSampleReportModal } from './WesModals';

interface WesInteractiveSuiteProps {
  data: WesPageData;
  basePath: string;
}

export default function WesInteractiveSuite({ data, basePath }: WesInteractiveSuiteProps) {
  const { routeSlug, page, panels, trust, locationContext } = data;
  const defaultPanel = panels.find((p) => p.popular) ?? panels[0];
  const minPrice = panels.length ? Math.min(...panels.map((p) => p.offerPrice)) : 40000;

  const [activeDrawerPanel, setActiveDrawerPanel] = useState<WesPanel | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPanelForBooking, setSelectedPanelForBooking] = useState<WesPanel | null>(
    defaultPanel ?? null,
  );
  const [selectedCert, setSelectedCert] = useState<WesCertificateItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<WesAwardItem | null>(null);
  const [sampleModalDocType, setSampleModalDocType] = useState<WesPdfDocType | null>(null);

  const handleOpenBooking = (panel?: WesPanel) => {
    setSelectedPanelForBooking(panel ?? defaultPanel ?? null);
    setIsBookingOpen(true);
  };

  const areaHeadingSuffix = locationContext?.locationName
    ? ` in ${locationContext.locationName}`
    : locationContext?.macroRegionName || locationContext?.regionName
    ? ` in ${locationContext.macroRegionName || locationContext.regionName}`
    : '';

  return (
    <div className="space-y-10 sm:space-y-16">
      <WesHeroCard
        routeSlug={routeSlug}
        basePath={basePath}
        page={page}
        panels={panels}
        trust={trust}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />

      <section
        id="wes-panels"
        aria-labelledby="wes-rate-cards-heading"
        className="scroll-mt-28 text-center"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-purple-200 shadow-sm text-xs font-semibold text-purple-900 mb-3 tracking-wide uppercase">
          <Dna className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
          <span>Choose Your Whole Exome Sequencing Package</span>
        </div>

        <h2 id="wes-rate-cards-heading" className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          {page.keyword} Cost &amp; Packages{areaHeadingSuffix}
        </h2>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Transparent CAP/NABL-aligned WES pricing starting at{' '}
          <span className="font-semibold text-purple-700">₹{formatWesINR(minPrice)}</span> — zero fasting required, 24/7 cold-chain EDTA home pickup &amp; dual MD sign-off.
        </p>

        <div className="text-left grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8 sm:pt-10 items-stretch">
          {panels.map((panel) => (
            <WesPanelCard
              key={panel.id}
              panel={panel}
              locationName={locationContext?.locationName || locationContext?.macroRegionName || locationContext?.regionName}
              onOpenDrawer={setActiveDrawerPanel}
              onOpenBooking={handleOpenBooking}
            />
          ))}
        </div>
      </section>

      <WesClinicalMatcher panels={panels} onOpenBooking={handleOpenBooking} />
      <WesComparisonTable />
      <WesProcessAndPrep defaultPanel={defaultPanel} onOpenBooking={handleOpenBooking} />
      <WesResultsAndReport
        defaultPanel={defaultPanel}
        locationContext={locationContext}
        onOpenSampleModal={(docType) => setSampleModalDocType(docType)}
        onOpenBooking={handleOpenBooking}
      />
      <WesAuthorityContent page={page} locationContext={locationContext} />
      <WesInfrastructureSlider phases={trust.infrastructurePhases} items={trust.infrastructure} />
      <WesDoctorsSection doctors={trust.doctors} onBook={() => handleOpenBooking(defaultPanel)} />
      <WesCertificatesSection certificates={trust.certificates} onSelectCert={setSelectedCert} />
      <WesPartnersCarousel partners={trust.partners} />
      <WesAwardsCoverflow
        awards={trust.awards}
        onSelectAward={setSelectedAward}
        modalOpen={selectedAward !== null}
      />
      <WesTestimonialsSlider
        testimonials={trust.testimonials}
        googleRating={trust.googleRating}
        googleWordmarkLogo={trust.googleWordmarkLogo}
        googleGBadge={trust.googleGBadge}
      />
      <WesFaqAndLocationHub
        keyword={page.keyword}
        faqs={page.faqs}
        defaultPanel={defaultPanel}
        locationContext={locationContext}
        onOpenBooking={handleOpenBooking}
      />
      <WesRelatedEcosystem showRegionalHubCards={Boolean(locationContext)} />

      <WesPanelDrawer
        panel={activeDrawerPanel}
        onClose={() => setActiveDrawerPanel(null)}
        onBook={(panel) => handleOpenBooking(panel)}
      />
      <WesBookingModal
        open={isBookingOpen}
        panels={panels}
        initialPanel={selectedPanelForBooking}
        pageKeyword={page.keyword}
        locationContext={locationContext}
        onClose={() => setIsBookingOpen(false)}
      />
      <WesCertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <WesAwardModal award={selectedAward} onClose={() => setSelectedAward(null)} />
      <WesSampleReportModal
        open={sampleModalDocType !== null}
        docType={sampleModalDocType ?? 'report'}
        onClose={() => setSampleModalDocType(null)}
      />
    </div>
  );
}
