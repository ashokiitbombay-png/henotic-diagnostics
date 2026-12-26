import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * womens-fertility silo — og module (moved from src/app/services/womens-fertility during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `fertilitySlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import {
  getCanonicalFertilityLocality,
  getFertilityMacroRegion,
} from '@/config/womens-fertility';
import {
  computeFertilityHubLogistics,
  computeFertilityMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt =
  "Follicular Study, Ovulation Monitoring, Fertility Scan, HSG & SSG — Henotic Diagnostics";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function FertilityLocalityOgImage({
  params,
}: {
  params: Promise<{ fertilitySlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { fertilitySlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getFertilityMacroRegion(rawSlug);
  const loc = getCanonicalFertilityLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = '100% Female-Led Private Suite';
  let hubLabel = 'Sector 15, Kharghar Flagship';

  if (loc) {
    const log = computeFertilityHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computeFertilityMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #0f241e 0%, #115e59 52%, #c2410c 100%)',
          padding: '56px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#faf9f5',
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
                color: '#99f6e4',
              }}
            >
              HENOTIC DIAGNOSTICS · WOMEN&apos;S HEALTH &amp; FERTILITY
            </span>
          </div>
          <div
            style={{
              background: 'rgba(253,186,116,0.22)',
              border: '1px solid rgba(153,246,228,0.7)',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '20px',
              fontWeight: 800,
              color: '#faf9f5',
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
            Follicular Study · AFC + AMH · Gynecology USG · HSG &amp; SSG
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '50px' : '58px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`Follicular Study in ${placeTitle}`}
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.14)',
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
                background: 'rgba(255,255,255,0.14)',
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
            color: '#faf9f5',
            borderTop: '1px solid rgba(255,255,255,0.22)',
            paddingTop: '20px',
          }}
        >
          <span>From ₹2,499/Cycle · 100% Female-Led · PCPNDT &amp; AERB Compliant</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
