import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * pathology-lab-tests silo — og module (moved from src/app/services/pathology-lab-tests during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pathologySlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import {
  getCanonicalPathologyLocality,
  getPathologyMacroRegion,
} from '@/config/pathology-test';
import {
  computePathologyHubLogistics,
  computePathologyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt =
  'Blood Test, Pathology & Home Sample Collection — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function PathologyLocalityOgImage({
  params,
}: {
  params: Promise<{ pathologySlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { pathologySlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getPathologyMacroRegion(rawSlug);
  const loc = getCanonicalPathologyLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = '24/7 Home Blood Collection';
  let hubLabel = 'Sector 15, Kharghar Flagship';

  if (loc) {
    const log = computePathologyHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computePathologyMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #881337 0%, #0f172a 55%, #0f766e 100%)',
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
                color: '#ffe4e6',
              }}
            >
              HENOTIC DIAGNOSTICS · PATHOLOGY &amp; LAB TESTS
            </span>
          </div>
          <div
            style={{
              background: 'rgba(245,158,11,0.25)',
              border: '1px solid rgba(252,211,77,0.65)',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '20px',
              fontWeight: 800,
              color: '#fef3c7',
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
              color: '#99f6e4',
              letterSpacing: '0.03em',
            }}
          >
            CBC · Lipid · Thyroid · LFT · KFT · HbA1c · Vitamins · Urine/Stool · Fever Panels
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '50px' : '58px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`Blood Test in ${placeTitle}`}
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
              {slotLabel}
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
            color: '#ffe4e6',
            borderTop: '1px solid rgba(255,255,255,0.22)',
            paddingTop: '20px',
          }}
        >
          <span>From ₹150 · NABL · ISO 15189 · 2–8°C Cold Chain · Same-Day MD Reports</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
