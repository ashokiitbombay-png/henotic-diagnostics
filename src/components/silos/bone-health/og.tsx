import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * bone-health silo — og module (moved from src/app/services/bone-health during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `dexaScanSlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import { getCanonicalDexaLocality, getDexaMacroRegion } from '@/config/dexa-scan';
import {
  computeDexaHubLogistics,
  computeDexaMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt = 'DEXA Bone Mineral Density Scan & Osteoporosis Screening — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function DexaLocalityOgImage({
  params,
}: {
  params: Promise<{ dexaScanSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { dexaScanSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getDexaMacroRegion(rawSlug);
  const loc = getCanonicalDexaLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = 'Same-day 15-min slot';
  let hubLabel = 'Sector 15, Kharghar DEXA Suite';

  if (loc) {
    const log = computeDexaHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)` : hubLabel;
  } else if (macro) {
    const mLog = computeDexaMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #2e1065 0%, #6d28d9 42%, #be185d 100%)',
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
            <span style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '0.1em', color: '#f3e8ff' }}>
              HENOTIC DIAGNOSTICS · BONE HEALTH &amp; DEXA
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
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#fbcfe8', letterSpacing: '0.04em' }}>
            In-Center Open-Table DXA · 10-15 Min · Zero Fasting · NABL &amp; AERB
          </div>
          <div style={{ display: 'flex', fontSize: placeTitle.length > 18 ? '54px' : '62px', fontWeight: 900, lineHeight: 1.08 }}>
            {`DEXA Bone Scan in ${placeTitle}`}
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
              {`Slots: ${slotLabel}`}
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
            paddingTop: '24px',
            fontSize: '20px',
            fontWeight: 700,
            color: '#f5d0fe',
          }}
        >
          <span>From INR 4,500 (Single) | INR 4,950 (3-Site) | INR 6,000 (Whole Body)</span>
          <span style={{ color: '#fde68a' }}>Rated 4.9 / 5 | 08879327184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
