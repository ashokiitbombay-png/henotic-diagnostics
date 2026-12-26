import { getRegionDisplayName } from '@/lib/pseo/locations-index';
import { formatSlug } from '@/lib/utils';
/**
 * pregnancy-fetal-medicine silo — og module (moved from src/app/services/pregnancy-fetal-medicine during the henotic-pseo
 * migration). Rendered by the unified /services/[category]/[service]/[location] engine via
 * src/components/silos/registry.ts. Route params are mapped to `pregnancySlug` / `locationSlug`.
 */
import { ImageResponse } from 'next/og';
import {
  getCanonicalPregnancyLocality,
  getPregnancyMacroRegion,
} from '@/config/pregnancy-scan';
import {
  computePregnancyHubLogistics,
  computePregnancyMacroHubLogistics,
} from '@/lib/pseo/haversine-hub';

export const alt =
  'Pregnancy Sonography & Fetal Medicine (30 Prenatal Scans) — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function PregnancyLocalityOgImage({
  params,
}: {
  params: Promise<{ pregnancySlug: string; locationSlug: string; regionSlug?: string }>;
}) {
  const { pregnancySlug, locationSlug, regionSlug } = await params;
  const rawSlug = locationSlug.toLowerCase();

  const macro = getPregnancyMacroRegion(rawSlug);
  const loc = getCanonicalPregnancyLocality(rawSlug);

  let placeTitle = rawSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let pinBadge = 'Maharashtra';
  let slotLabel = '20–45 min MD Report';
  let hubLabel = 'Sector 15, Kharghar Wing';

  if (loc) {
    const log = computePregnancyHubLogistics(loc.slug);
    placeTitle = regionSlug ? `${loc.name}, ${getRegionDisplayName(regionSlug)}` : loc.name;
    pinBadge = `PIN ${loc.pincode}`;
    slotLabel = log?.coldChainEtaMinutes || slotLabel;
    hubLabel = log
      ? `${log.nearestHubLocality} (${log.distanceToNearestHubKm.toFixed(1)} km)`
      : hubLabel;
  } else if (macro) {
    const mLog = computePregnancyMacroHubLogistics(macro.slug);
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
          background: 'linear-gradient(135deg, #4c0519 0%, #831843 38%, #581c87 100%)',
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
                color: '#fce7f3',
              }}
            >
              HENOTIC DIAGNOSTICS · PREGNANCY &amp; FETAL MEDICINE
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
              color: '#fbcfe8',
              letterSpacing: '0.03em',
            }}
          >
            30 Prenatal Scans · FMF NT · Level 2 Anomaly · Doppler &amp; Fetal Echo · PCPNDT Form F
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: placeTitle.length > 18 ? '50px' : '58px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`Pregnancy Sonography in ${placeTitle}`}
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
            color: '#fce7f3',
            borderTop: '1px solid rgba(255,255,255,0.22)',
            paddingTop: '20px',
          }}
        >
          <span>From ₹1,400 · NT ₹2,200 · Level 2 Anomaly ₹2,800 · Strictly Zero Sex Determination</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
