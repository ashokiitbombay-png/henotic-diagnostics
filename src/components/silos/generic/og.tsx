/**
 * Generic L4 Open Graph card for non-silo categories (1200×630 PNG).
 */
import { ImageResponse } from 'next/og';
import { formatSlug } from '@/lib/utils';
import { getCategoryLabel } from '@/lib/pseo/urls';
import { classifyLocationSlug, getRegionDisplayName } from '@/lib/pseo/locations-index';
import { getLocationBySlug } from '@/config/locations';

export default async function GenericLocationOgImage({
  category,
  service,
  region,
  location,
}: {
  category: string;
  service: string;
  region?: string;
  location: string;
}) {
  const node = classifyLocationSlug(location);
  const placeTitle = node?.kind === 'macro' ? getRegionDisplayName(node.region) : formatSlug(location);
  const regionTitle =
    node?.kind === 'locality'
      ? getRegionDisplayName(region || node.region)
      : undefined;
  const headingPlace = regionTitle ? `${placeTitle}, ${regionTitle}` : placeTitle;
  const pin = node?.kind === 'locality' ? getLocationBySlug(node.slug, node.region)?.pincode : undefined;
  const badge = pin ? `PIN ${pin}` : 'Mumbai · Navi Mumbai · Thane · Pune · Raigad';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #0b1d3a 0%, #1e1b4b 55%, #6a82fb 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: '#c7d2fe' }}>
          HENOTIC DIAGNOSTICS · {getCategoryLabel(category).toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 900, lineHeight: 1.05 }}>{formatSlug(service)}</div>
          <div style={{ display: 'flex', fontSize: 48, fontWeight: 800, color: '#fbcfe8', marginTop: 12 }}>
            in {headingPlace}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 700 }}>
          <div style={{ display: 'flex' }}>{badge}</div>
          <div style={{ display: 'flex' }}>NABL · ISO 15189 · AERB · Same-day reports</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
