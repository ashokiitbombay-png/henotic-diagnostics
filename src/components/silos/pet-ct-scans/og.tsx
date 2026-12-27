import { ImageResponse } from 'next/og';
import { getPetCtLocationDetails, getPetCtMacroRegion } from '@/config/pet-ct-scans';
import {
  computePetCtLocalityLogistics,
  computePetCtMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';
import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';

export const alt = 'Digital ToF PET-CT & Nuclear Medicine — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function PetCtLocalityOgImage({
  params,
}: {
  params: Promise<{ petSlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { petSlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getPetCtMacroRegion(rawSlug);
  const loc = getPetCtLocationDetails(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = 'Digital ToF PET-CT & Gamma SPECT';
  let hubLabel = 'Sector 15, Kharghar Flagship';

  if (loc) {
    const log = computePetCtLocalityLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computePetCtMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #1a103a 0%, #3b1e6d 52%, #6d28d9 100%)',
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
                background: 'rgba(252,211,77,0.2)',
                border: '1px solid rgba(252,211,77,0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 900,
                color: '#fef08a',
              }}
            >
              H
            </div>
            <span
              style={{
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#fef08a',
              }}
            >
              HENOTIC DIAGNOSTICS · PET-CT &amp; NUCLEAR MEDICINE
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
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#ddd6fe',
              letterSpacing: '0.03em',
            }}
          >
            18F-FDG · 68Ga-PSMA · DOTANOC · FAPI · DTPA · Bone · Thyroid SPECT
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '50px' : '58px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`${formatSlug(petSlug)} in ${placeTitle}`}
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
            color: '#fef08a',
            borderTop: '1px solid rgba(252,211,77,0.35)',
            paddingTop: '20px',
          }}
        >
          <span>SPECT From ₹5,500 · PET-CT From ₹18,000 · 63 Protocols</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
