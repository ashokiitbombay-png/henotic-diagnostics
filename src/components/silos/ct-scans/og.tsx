import { ImageResponse } from 'next/og';
import { getCtLocationDetails, getCtMacroRegion } from '@/config/ct-scans';
import {
  computeCtLocalityLogistics,
  computeCtMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';

export const alt = '128-Slice Low-Dose CT Scan — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function CtLocalityOgImage({
  params,
}: {
  params: Promise<{ ctSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { ctSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getCtMacroRegion(rawSlug);
  const loc = getCtLocationDetails(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = 'ALARA Low-Dose · 128-Slice MDCT';
  let hubLabel = 'Sector 15, Kharghar Flagship';

  if (loc) {
    const log = computeCtLocalityLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computeCtMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #061428 0%, #0b2648 52%, #0f4c81 100%)',
          padding: '56px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'rgba(212,175,106,0.22)',
                border: '1px solid rgba(212,175,106,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 900,
                color: '#f5e1b8',
              }}
            >
              H
            </div>
            <span
              style={{
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#f5e1b8',
              }}
            >
              HENOTIC DIAGNOSTICS · 128-SLICE CT SCANS
            </span>
          </div>
          <div
            style={{
              background: 'rgba(212,175,106,0.2)',
              border: '1px solid rgba(212,175,106,0.75)',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '20px',
              fontWeight: 800,
              color: '#f5e1b8',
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
              color: '#93c5fd',
              letterSpacing: '0.03em',
            }}
          >
            CT Brain · HRCT Chest · CT KUB · Abdomen · Coronary CTA · Biopsy
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '50px' : '58px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`${formatSlug(ctSlug)} in ${placeTitle}`}
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.12)',
                borderRadius: '16px',
                padding: '12px 22px',
                fontSize: '19px',
                fontWeight: 700,
              }}
            >
              {slotLabel}
            </div>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.12)',
                borderRadius: '16px',
                padding: '12px 22px',
                fontSize: '19px',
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
            color: '#f5e1b8',
            borderTop: '1px solid rgba(212,175,106,0.35)',
            paddingTop: '20px',
          }}
        >
          <span>From ₹2,500 · 89 Official CT Scans</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
