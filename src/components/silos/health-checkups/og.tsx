import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * health-checkups silo — og module (moved from src/app/services/health-checkups during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `healthCheckupSlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import {
  STATIC_HEALTH_PACKAGES,
  formatINR,
  getCanonicalHealthCheckupLocality,
  getHealthCheckupMacroRegion,
} from '@/config/health-checkup';
import {
  computeHealthCheckupHubLogistics,
  computeHealthCheckupMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt = 'Full Body Health Checkup & Preventive Screening — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function HealthCheckupLocalityOgImage({
  params,
}: {
  params: Promise<{ healthCheckupSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { healthCheckupSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getHealthCheckupMacroRegion(rawSlug);
  const loc = getCanonicalHealthCheckupLocality(rawSlug);
  const minPkg = Math.min(...STATIC_HEALTH_PACKAGES.map((p) => p.offerPrice));
  const maxPkg = Math.max(...STATIC_HEALTH_PACKAGES.map((p) => p.offerPrice));

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let etaLabel = '24/7 Free Home Pickup';
  let hubLabel = 'Sector 15, Kharghar Flagship Lab';

  if (loc) {
    const log = computeHealthCheckupHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    etaLabel = log?.coldChainEtaMinutes || etaLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computeHealthCheckupMacroHubLogistics(macro.slug);
    placeTitle = macro.name;
    pinBadge = `${mLog?.uniquePincodes.length ?? 10}+ PIN Codes`;
    etaLabel = macro.coldChainEta;
    hubLabel = macro.dispatchHubLocality;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #1e1b4b 0%, #5b21b6 45%, #be185d 100%)',
          padding: '56px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 900,
              }}
            >
              H
            </div>
            <span
              style={{
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#f3e8ff',
              }}
            >
              HENOTIC DIAGNOSTICS · HEALTH CHECKUPS
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              background: 'rgba(16,185,129,0.22)',
              border: '1px solid rgba(110,231,183,0.55)',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '20px',
              fontWeight: 800,
              color: '#d1fae5',
            }}
          >
            {pinBadge}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              fontWeight: 700,
              color: '#fbcfe8',
              letterSpacing: '0.04em',
            }}
          >
            72–110 Tests · NABL-Aligned Automated Lab · MD Reports 8–12 Hrs
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '52px' : '60px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`Full Body Checkup in ${placeTitle}`}
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.14)',
                borderRadius: '16px',
                padding: '12px 22px',
                fontSize: '20px',
                fontWeight: 700,
              }}
            >
              {`ETA: ${etaLabel}`}
            </div>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.14)',
                borderRadius: '16px',
                padding: '12px 22px',
                fontSize: '20px',
                fontWeight: 700,
              }}
            >
              {`Hub: ${hubLabel}`}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: '20px',
            fontSize: '20px',
            fontWeight: 700,
            color: '#e9d5ff',
          }}
        >
          <div style={{ display: 'flex' }}>
            {`INR ${formatINR(minPkg)}–${formatINR(maxPkg)} · Free 24/7 Fasting Home Pickup`}
          </div>
          <div style={{ display: 'flex', color: '#ffffff' }}>Call 088793 27184</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
