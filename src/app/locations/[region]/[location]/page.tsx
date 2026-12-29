import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, ArrowRight, Stethoscope } from 'lucide-react';
import BreadcrumbNav from '@/components/seo/BreadcrumbNav';
import QuickFactTable from '@/components/seo/QuickFactTable';
import SchemaGraph from '@/components/seo/SchemaGraph';
import VerifiedPartnerCard from '@/components/partners/VerifiedPartnerCard';
import PatientBookingForm from '@/components/cro/PatientBookingForm';
import { getLocationBySlug } from '@/config/locations';
import {
  getLegacyRegionForMacro,
  getRegionDisplayName,
  getRegionForLocation,
} from '@/lib/pseo/locations-index';
import {
  getConfirmedPartnersForLocation,
  type ConfirmedPartnerMatch,
} from '@/lib/pseo/partner-coverage';
import { getEffectiveStatus } from '@/lib/pseo/route-action-cache';
import { absoluteUrl, serviceLocationPath } from '@/lib/pseo/urls';
import { formatSlug } from '@/lib/utils';

export const revalidate = 86400;

const FLAGSHIP_SERVICES = [
  'whole-exome-sequencing',
  'mri-scan',
  'ct-scan',
  'pet-ct',
  'blood-test',
  'full-body-checkup',
  'allergy-blood-test',
  'nipt-test',
  'dexa-bone-scan',
  'ultrasound-scan',
  'pregnancy-sonography',
  'color-doppler',
  'mammography',
  '2d-echo',
  'fibroscan',
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string; location: string }>;
}): Promise<Metadata> {
  const { region, location } = await params;
  const legacyRegion = getLegacyRegionForMacro(region);
  if (!legacyRegion || getRegionForLocation(location) !== legacyRegion) return {};
  const loc = getLocationBySlug(location, legacyRegion);
  if (!loc) return {};
  const regionName = getRegionDisplayName(legacyRegion);
  const url = absoluteUrl(`/locations/${region}/${location}`);
  return {
    title: `Diagnostic Centers & Home Blood Test in ${loc.name} (${loc.pincode}) | Henotic`,
    description: `Book NABL-accredited pathology tests, MRI, CT, ultrasound & doorstep sample collection in ${loc.name}, ${regionName} (PIN ${loc.pincode}).`,
    alternates: { canonical: url },
    openGraph: {
      title: `Henotic Diagnostics in ${loc.name}, ${regionName}`,
      description: `Confirmed partner centers and 24/7 home sample collection serving PIN ${loc.pincode}.`,
      url,
      type: 'website',
    },
  };
}

export default async function LocationLocalityPage({
  params,
}: {
  params: Promise<{ region: string; location: string }>;
}) {
  const { region, location } = await params;
  const legacyRegion = getLegacyRegionForMacro(region);
  if (!legacyRegion || getRegionForLocation(location) !== legacyRegion) notFound();

  const loc = getLocationBySlug(location, legacyRegion);
  if (!loc) notFound();

  const regionName = getRegionDisplayName(legacyRegion);
  const cleanPin = (loc.pincode || '').split('/')[0].trim();

  // Deduplicate confirmed-pincode partners across flagship modalities
  const partnerMap = new Map<string, ConfirmedPartnerMatch>();
  for (const svc of ['blood-test', 'mri-scan', 'ct-scan', 'pet-ct', 'ultrasound-scan', '2d-echo']) {
    for (const match of getConfirmedPartnersForLocation({
      serviceSlug: svc,
      locationSlug: loc.slug,
      pincode: cleanPin,
      latitude: loc.latitude,
      longitude: loc.longitude,
    })) {
      if (!partnerMap.has(match.partner.slug)) {
        partnerMap.set(match.partner.slug, match);
      }
    }
  }
  const confirmedPartners = [...partnerMap.values()].sort(
    (a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999),
  );

  const publishedLinks = FLAGSHIP_SERVICES.map((slug) => ({
    slug,
    label: formatSlug(slug),
    href: serviceLocationPath(slug, legacyRegion, loc.slug),
  })).filter((item) => getEffectiveStatus(item.href) === 'published');

  const pageUrl = absoluteUrl(`/locations/${region}/${loc.slug}`);

  return (
    <div className="min-h-screen bg-slate-50 mt-[80px] pb-20">
      <SchemaGraph
        nodes={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Locations', item: absoluteUrl('/locations') },
              { '@type': 'ListItem', position: 3, name: regionName, item: absoluteUrl(`/locations/${region}`) },
              { '@type': 'ListItem', position: 4, name: loc.name, item: pageUrl },
            ],
          },
          {
            '@type': 'MedicalWebPage',
            '@id': `${pageUrl}#webpage`,
            name: `Diagnostic Services in ${loc.name}, ${regionName}`,
            url: pageUrl,
            description: `NABL-accredited pathology, imaging, and home collection serving ${loc.name} (PIN ${loc.pincode}).`,
          },
        ]}
      />

      <section className="bg-gradient-to-br from-[#0c1e3e] via-[#1a2d54] to-[#254680] text-white py-14 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <BreadcrumbNav
            items={[
              { label: 'Home', href: '/' },
              { label: 'Locations', href: '/locations' },
              { label: regionName, href: `/locations/${region}` },
              { label: loc.name },
            ]}
            className="text-blue-200 mb-5"
          />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-cyan-200 mb-4">
            <MapPin size={13} /> PIN {loc.pincode}
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3">
            Diagnostic Centers &amp; Tests in {loc.name}
          </h1>
          <p className="text-blue-100 text-base md:text-lg max-w-3xl leading-relaxed">
            Book verified diagnostic scans, NABL blood tests, and 24/7 doorstep sample collection in {loc.name}, {regionName}.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          <QuickFactTable
            title={`${loc.name} Coverage Snapshot`}
            rows={[
              { label: 'Locality', value: loc.name },
              { label: 'Region', value: regionName },
              { label: 'PIN Code', value: loc.pincode },
              { label: 'Coordinates', value: `${loc.latitude.toFixed(4)}°N, ${loc.longitude.toFixed(4)}°E` },
              { label: 'Home Collection', value: loc.hasHomeCollection ? 'Available (24/7 doorstep pickup)' : 'In-center visit' },
              { label: 'Digital Reports', value: loc.sameDayReportDelivery ? 'Same-day verified PDF & WhatsApp' : 'Standard TAT' },
            ]}
          />

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Confirmed Partner Centers for PIN {cleanPin}
            </h2>
            {confirmedPartners.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {confirmedPartners.map(({ partner, distanceKm }) => (
                  <VerifiedPartnerCard key={partner.slug} partner={partner} distanceKm={distanceKm} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 text-sm text-slate-600 leading-relaxed">
                Doorstep home blood collection serves <strong>{loc.name} (PIN {loc.pincode})</strong> daily. Call{' '}
                <a href="tel:+918879327184" className="font-bold text-blue-700 hover:underline">
                  088793 27184
                </a>{' '}
                to confirm the nearest imaging slot in {regionName}.
              </div>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-2">
              <Stethoscope size={20} className="text-blue-600" />
              Popular Tests &amp; Scans in {loc.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {publishedLinks.map((item) => (
                <Link
                  prefetch={false}
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-800 hover:border-blue-400 hover:text-blue-700 transition-all flex items-center justify-between gap-2"
                >
                  <span>{item.label} in {loc.name}</span>
                  <ArrowRight size={14} className="text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="sticky top-24">
            <PatientBookingForm
              mode="inline"
              title={`Book a Test in ${loc.name}`}
              subtitle={`Fast callback & doorstep slot for PIN ${cleanPin}`}
              defaultCity={loc.name}
              defaultLocation={loc.name}
              defaultPincode={cleanPin}
              channel="location_hub_form"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
