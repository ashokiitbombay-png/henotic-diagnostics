import React from 'react';
import {
  resolveServiceSpecs,
  type LocalLogisticsContext,
} from '@/lib/seo/local-content-builder';
import {
  getPricingForService,
  formatINR,
  type ServicePricing,
} from '@/config/pricing';
import { resolveNearestFulfillmentHub } from '@/lib/seo/geo-utils';
import { isHomeCollectionService } from '@/lib/seo/location-faqs';
import type { PartnerHub } from '@/config/partner-hubs';

export interface AeoQuickAnswerProps {
  mode: 'service' | 'region' | 'location';
  serviceSlug: string;
  serviceName: string;
  regionSlug?: string;
  regionName?: string;
  locationSlug?: string;
  locationName?: string;
  pricing?: ServicePricing;
  logistics?: LocalLogisticsContext;
  nearestHub?: PartnerHub;
}

export default function AeoQuickAnswer({
  mode,
  serviceSlug,
  serviceName,
  regionSlug,
  regionName,
  locationSlug,
  locationName,
  pricing: passedPricing,
  logistics,
  nearestHub,
}: AeoQuickAnswerProps) {
  const pricing = passedPricing ?? getPricingForService(serviceSlug);
  const specs = resolveServiceSpecs(
    serviceSlug,
    serviceName,
    `${serviceSlug}:${regionSlug || 'pillar'}:${locationSlug || 'overview'}`
  );
  const homeEligible =
    logistics?.supportsHomeCollection ?? isHomeCollectionService(serviceSlug);

  const priceSummary = pricing
    ? `starts at ${formatINR(pricing.henoticPrice)} (saving ${pricing.savings}% off standard ${formatINR(pricing.marketPrice)} rates)`
    : 'is available at transparent, NABL-accredited diagnostic rates';

  const tariffValue = pricing ? formatINR(pricing.henoticPrice) : 'Request Quote';

  if (mode === 'service') {
    const modeValue = homeEligible ? '24/7 Home Pickup / Center' : specs.modalityLabel;
    const deliverySummary = homeEligible
      ? 'with 24/7 doorstep blood pickup across Mumbai, Navi Mumbai, Thane, and Pune plus walk-in testing at 126 Henotic Diagnostics certified centers across 68 PIN codes'
      : 'at our Sector 15 Kharghar flagship laboratory and 126 Henotic Diagnostics certified centers across Mumbai, Navi Mumbai, Thane, and Pune';

    return (
      <section aria-label="Quick clinical summary" className="qa-box">
        <div className="qa-kicker">Quick Clinical Summary · Verified Facts</div>
        <p id="quick-answer" className="qa-text">
          {serviceName} at Henotic Diagnostics {priceSummary}. {specs.fastingAndPrep}.
          {' '}Digital MD-signed reports release {specs.reportTat.toLowerCase()}, {deliverySummary}.
        </p>
        <div className="qa-grid">
          <div className="qa-pill">
            <span className="qa-lbl">Starting Tariff</span>
            <span className="qa-val">{tariffValue}</span>
          </div>
          <div className="qa-pill">
            <span className="qa-lbl">Report Time</span>
            <span className="qa-val">{specs.reportTat}</span>
          </div>
          <div className="qa-pill">
            <span className="qa-lbl">Prep &amp; Fasting</span>
            <span className="qa-val">{specs.fastingAndPrep}</span>
          </div>
          <div className="qa-pill">
            <span className="qa-lbl">Fulfillment Mode</span>
            <span className="qa-val">{modeValue}</span>
          </div>
        </div>
      </section>
    );
  }

  const rSlug = regionSlug || 'navi-mumbai';
  const resolved = nearestHub
    ? {
        hub: nearestHub,
        distanceKm: logistics?.distanceKm ?? null,
        isRegionalPartner: !nearestHub.isFlagship,
        isFlagshipFallback:
          Boolean(nearestHub.isFlagship) &&
          rSlug.toLowerCase() !== 'navi-mumbai' &&
          rSlug.toLowerCase() !== 'raigad',
      }
    : resolveNearestFulfillmentHub(rSlug, locationSlug, serviceSlug);

  const hub = resolved.hub;
  const distKm = logistics?.distanceKm ?? resolved.distanceKm;
  const placeLabel =
    mode === 'location' && locationName
      ? `${locationName}${regionName ? `, ${regionName}` : ''}`
      : regionName || rSlug;

  const turnaround =
    logistics?.homeCollectionTurnaround ||
    (rSlug.toLowerCase() === 'pune' ? '45–90 mins' : '30–60 mins');

  let centerClause: string;
  let centerPillValue: string;

  if (homeEligible) {
    centerClause = resolved.isRegionalPartner
      ? `supported by 24/7 home sample pickup in ${turnaround} and processing via Henotic Diagnostics (${hub.name}, ${hub.locality})`
      : `supported by 24/7 home phlebotomy arrival within ${turnaround} and walk-in testing at ${hub.name} (${hub.locality})`;
    centerPillValue = resolved.isRegionalPartner
      ? `24/7 Home Pickup (${turnaround})`
      : `${hub.locality} + Home Pickup`;
  } else if (resolved.isFlagshipFallback) {
    const distTag = distKm !== null ? ` (~${distKm.toFixed(0)} km via highway)` : '';
    centerClause = `fulfilled in-center at Henotic Diagnostics Sector 15, Kharghar flagship imaging suite${distTag} as advanced ${specs.modalityLabel} is coordinated directly via central desk`;
    centerPillValue = `${hub.name} (Flagship Hub)`;
  } else {
    const distTag =
      distKm !== null && mode === 'location' ? ` (${distKm.toFixed(1)} km away)` : '';
    centerClause = resolved.isRegionalPartner
      ? `fulfilled in-center via Henotic Diagnostics (${hub.name}, ${hub.locality})${distTag}`
      : `fulfilled in-center via ${hub.name}, ${hub.locality}${distTag}`;
    centerPillValue =
      distKm !== null && mode === 'location'
        ? `${hub.locality} (${distKm.toFixed(1)} km)`
        : `${hub.name} (${hub.locality})`;
  }

  return (
    <section aria-label="Quick local answer" className="qa-box">
      <div className="qa-kicker">
        Quick Local Summary · {placeLabel}
      </div>
      <p id="quick-answer" className="qa-text">
        Book {serviceName} in {placeLabel} {priceSummary}, {centerClause}. {specs.fastingAndPrep}.
        {' '}Reports deliver digitally ({specs.reportTat.toLowerCase()}).
      </p>
      <div className="qa-grid">
        <div className="qa-pill">
          <span className="qa-lbl">Starting Tariff</span>
          <span className="qa-val">{tariffValue}</span>
        </div>
        <div className="qa-pill">
          <span className="qa-lbl">Report Time</span>
          <span className="qa-val">{specs.reportTat}</span>
        </div>
        <div className="qa-pill">
          <span className="qa-lbl">Prep &amp; Fasting</span>
          <span className="qa-val">{specs.fastingAndPrep}</span>
        </div>
        <div className="qa-pill">
          <span className="qa-lbl">Nearest Center / Mode</span>
          <span className="qa-val">{centerPillValue}</span>
        </div>
      </div>
    </section>
  );
}
