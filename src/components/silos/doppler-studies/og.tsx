import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * doppler-studies silo — og module (moved from src/app/services/doppler-studies during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `dopplerSlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import {
  getCanonicalDopplerLocality,
  getDopplerMacroRegion,
} from '@/config/doppler-scan';
import {
  computeDopplerHubLogistics,
  computeDopplerMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt =
  'Color Doppler & Vascular Hemodynamics (21 Scans) — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function DopplerLocalityOgImage({
  params,
}: {
  params: Promise<{ dopplerSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { dopplerSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getDopplerMacroRegion(rawSlug);
  const loc = getCanonicalDopplerLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = 'Urgent DVT 15–30 min';
  let hubLabel = 'Sector 15, Kharghar Suite';

  if (loc) {
    const log = computeDopplerHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computeDopplerMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #881337 0%, #0f172a 48%, #0369a1 100%)',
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
              HENOTIC DIAGNOSTICS · DOPPLER &amp; VASCULAR HEMODYNAMICS
            </span>
          </div>
          <div
            style={{
              background: 'rgba(16,185,129,0.24)',
              border: '1px solid rgba(110,231,183,0.6)',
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
            21 Scans · Carotid · Renal · PAD · Urgent DVT · Venous Reflux · Obstetric UtA/UA/MCA
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '50px' : '58px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`Color Doppler Scan in ${placeTitle}`}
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
            color: '#e0f2fe',
            borderTop: '1px solid rgba(255,255,255,0.22)',
            paddingTop: '20px',
          }}
        >
          <span>From ₹1,800 · Zero Contrast Dye · Zero Radiation · MD Waveform Reports</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
