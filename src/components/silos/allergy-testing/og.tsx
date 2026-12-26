import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * allergy-testing silo — og module (moved from src/app/services/allergy-testing during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `allergyTestSlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import { getAllergyMacroRegion, getCanonicalAllergyLocality } from '@/config/allergy-test';
import {
  computeAllergyHubLogistics,
  computeAllergyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt = 'Allergy Blood Test (Specific IgE) — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function AllergyLocalityOgImage({
  params,
}: {
  params: Promise<{ allergyTestSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { allergyTestSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getAllergyMacroRegion(rawSlug);
  const loc = getCanonicalAllergyLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let etaLabel = '45–90 mins';
  let hubLabel = 'Sector 15, Kharghar Flagship Lab';

  if (loc) {
    const log = computeAllergyHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    etaLabel = log?.coldChainEtaMinutes || loc.homeCollectionTurnaround;
    hubLabel = log ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)` : hubLabel;
  } else if (macro) {
    const mLog = computeAllergyMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #2e1065 0%, #6b21a8 42%, #be185d 100%)',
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
              HENOTIC DIAGNOSTICS · ALLERGY TESTING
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
            Specific IgE Blood Panels · 40+ to 200+ Allergens · Zero Skin Pricks
          </div>
          <div style={{ display: 'flex', fontSize: placeTitle.length > 18 ? '56px' : '64px', fontWeight: 900, lineHeight: 1.08 }}>
            {`Allergy Blood Test in ${placeTitle}`}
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
              {`Free Home Pickup: ${etaLabel}`}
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
          <span>From INR 7,500 (Veg / Non-Veg / Drug) | INR 12,500 (200+ Panel)</span>
          <span style={{ color: '#fde68a' }}>Rated 4.9 / 5 | 08879327184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
