import { ImageResponse } from 'next/og';
import { getLiverLocationDetails } from '@/config/liver-fibroscan';
import { computeLiverLocalityLogistics } from '@/lib/pseo/haversine-hub';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';

export const alt = 'Liver & FibroScan® Elastography — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function LiverLocalityOgImage({
  params,
}: {
  params: Promise<{ service: string; region: string; location: string }>;
}) {
  const { service, region, location } = await params;
  const loc = getLiverLocationDetails(location.toLowerCase());
  const log = loc ? computeLiverLocalityLogistics(loc.slug) : null;

  const placeTitle = loc
    ? `${loc.name}, ${getRegionDisplayName(region)}`
    : `${formatSlug(location)}, ${getRegionDisplayName(region)}`;
  const pinBadge = loc?.pincode ? `PIN ${loc.pincode}` : 'Maharashtra';
  const slotLabel = log?.coldChainEtaMinutes ?? '10–15 Min Painless Scan · ~2 hr MD PDF';
  const hubLabel = log
    ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
    : 'Sector 15, Kharghar Flagship';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #1a103a 0%, #3b1e6d 52%, #0f766e 100%)',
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
                background: 'rgba(110,231,183,0.2)',
                border: '1px solid rgba(110,231,183,0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 900,
                color: '#a7f3d0',
              }}
            >
              H
            </div>
            <span
              style={{
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#a7f3d0',
              }}
            >
              HENOTIC DIAGNOSTICS · LIVER &amp; FIBROSCAN®
            </span>
          </div>
          <div
            style={{
              background: 'rgba(252,211,77,0.2)',
              border: '1px solid rgba(252,211,77,0.75)',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '20px',
              fontWeight: 800,
              color: '#fef08a',
            }}
          >
            {pinBadge}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#ddd6fe' }}>
            VCTE Stiffness (kPa) · CAP™ Fatty Liver (dB/m) · S / M / XL · 100 Hz Spleen SSM
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 26 ? '42px' : '48px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`${formatSlug(service)} in ${placeTitle}`}
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.12)',
                borderRadius: '14px',
                padding: '12px 22px',
                fontSize: '20px',
                fontWeight: 700,
              }}
            >
              {`Hub: ${hubLabel}`}
            </div>
            <div
              style={{
                display: 'flex',
                background: 'rgba(16,185,129,0.22)',
                border: '1px solid rgba(110,231,183,0.55)',
                borderRadius: '14px',
                padding: '12px 22px',
                fontSize: '20px',
                fontWeight: 700,
                color: '#d1fae5',
              }}
            >
              {slotLabel}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '18px', color: '#e2e8f0' }}>
          <span>From ₹5,500 · 107 Verified Protocols · Zero Biopsy</span>
          <span>www.henoticdiagnostics.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
