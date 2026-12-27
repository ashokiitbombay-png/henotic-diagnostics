import { ImageResponse } from 'next/og';
import { getInterventionalMacroRegion } from '@/config/interventional-cardiology';
import { computeInterventionalMacroHubLogistics } from '@/lib/pseo/haversine-hub';
import { formatSlug } from '@/lib/utils';

export const alt = 'Interventional Cardiology & Cath Lab — Henotic Diagnostics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function InterventionalRegionOgImage({
  params,
}: {
  params: Promise<{ procedure: string; region: string }>;
}) {
  const { procedure, region } = await params;
  const macro = getInterventionalMacroRegion(region.toLowerCase());
  const mLog = macro ? computeInterventionalMacroHubLogistics(macro.slug) : null;

  const placeTitle = macro?.name ?? formatSlug(region);
  const pinBadge = `${mLog?.uniquePincodes.length ?? 10}+ PIN Codes`;
  const hubLabel = macro?.dispatchHubLocality ?? 'Sector 15, Kharghar Flagship';
  const slotLabel = macro?.coldChainEta ?? '24/7 Cath Lab & Transradial Care';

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
              HENOTIC DIAGNOSTICS · INTERVENTIONAL CARDIOLOGY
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
            DM Cardiology FSCAI · Transradial PCI · FFR/IVUS/OCT · TAVR · Device Closures
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '48px',
              fontWeight: 900,
              lineHeight: 1.08,
            }}
          >
            {`${formatSlug(procedure)} in ${placeTitle}`}
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.12)',
                borderRadius: '16px',
                padding: '12px 22px',
                fontSize: '18px',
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
                fontSize: '18px',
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
          <span>Angiography From ₹40,000 · Angioplasty From ₹1,95,000 · 28 Protocols</span>
          <span>Call 088793 27184</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
