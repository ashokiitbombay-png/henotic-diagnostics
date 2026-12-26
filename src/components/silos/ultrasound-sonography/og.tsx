import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * ultrasound-sonography silo — og module (moved from src/app/services/ultrasound-sonography during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `ultrasoundSlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import {
  getCanonicalUltrasoundLocality,
  getUltrasoundMacroRegion,
} from '@/config/ultrasound-scan';
import {
  computeUltrasoundHubLogistics,
  computeUltrasoundMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt = 'Ultrasound Scan & Clinical Sonography (34 USG Scans) — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function UltrasoundLocalityOgImage({
  params,
}: {
  params: Promise<{ ultrasoundSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { ultrasoundSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getUltrasoundMacroRegion(rawSlug);
  const loc = getCanonicalUltrasoundLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = '20–45 min MD Report';
  let hubLabel = 'Sector 15, Kharghar Suite';

  if (loc) {
    const log = computeUltrasoundHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computeUltrasoundMacroHubLogistics(macro.slug);
    placeTitle = macro.name;
    pinBadge = `${mLog?.uniquePincodes.length ?? 10}+ PIN Codes`;
    slotLabel = macro.coldChainEta;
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
          background: 'linear-gradient(135deg, #0f172a 0%, #4c1d95 45%, #0369a1 100%)',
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
                letterSpacing: '0.08em',
                color: '#e0f2fe',
              }}
            >
              HENOTIC DIAGNOSTICS · ULTRASOUND &amp; SONOGRAPHY
            </span>
          </div>
          <div
            style={{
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
              fontSize: '24px',
              fontWeight: 700,
              color: '#bae6fd',
              letterSpacing: '0.03em',
            }}
          >
            34 USG Scans · 2–18 MHz Doppler · TI-RADS / BI-RADS · PCPNDT Compliant
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '54px' : '62px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`Ultrasound Scan in ${placeTitle}`}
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
              {`TAT: ${slotLabel}`}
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
              {hubLabel}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '20px',
            fontWeight: 700,
            color: '#e2e8f0',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: '20px',
          }}
        >
          <span>From ₹1,200 · Whole Abdomen ₹1,800 · Guided FNAC ₹3,500+</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
