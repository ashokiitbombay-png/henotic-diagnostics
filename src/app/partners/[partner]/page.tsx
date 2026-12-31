import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Clock, PhoneCall, ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react';
import BreadcrumbNav from '@/components/seo/BreadcrumbNav';
import QuickFactTable from '@/components/seo/QuickFactTable';
import SchemaGraph from '@/components/seo/SchemaGraph';
import RadiologyImagingBlock from '@/components/silos/RadiologyImagingBlock';
import NuclearPetCtBlock from '@/components/silos/NuclearPetCtBlock';
import PatientBookingForm from '@/components/cro/PatientBookingForm';
import { getPartnerBySlug, listPartners } from '@/lib/pseo/partner-coverage';
import { getLocationsByPincode } from '@/config/locations';
import { absoluteUrl, toMacroSlug } from '@/lib/pseo/urls';

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return listPartners().map((p) => ({ partner: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ partner: string }>;
}): Promise<Metadata> {
  const { partner } = await params;
  const record = getPartnerBySlug(partner);
  if (!record) return {};
  const url = absoluteUrl(`/partners/${record.slug}`);
  return {
    title: `${record.name} (${record.pincode}) | Verified Partner`,
    description: `${record.name} — ${record.streetAddress} (PIN ${record.pincode}). Verified Henotic Diagnostics partner center for ${record.modalitiesText}.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${record.name} | Henotic Diagnostics Network`,
      description: `${record.streetAddress}, PIN ${record.pincode}. Hours: ${record.hours}.`,
      url,
      type: 'website',
    },
  };
}

export default async function PartnerProfilePage({
  params,
}: {
  params: Promise<{ partner: string }>;
}) {
  const { partner } = await params;
  const record = getPartnerBySlug(partner);
  if (!record) notFound();

  const matchingLocalities = getLocationsByPincode(record.pincode).slice(0, 12);
  const pageUrl = absoluteUrl(`/partners/${record.slug}`);

  return (
    <div className="min-h-screen bg-slate-50 mt-[80px] pb-20">
      <SchemaGraph
        nodes={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Locations', item: absoluteUrl('/locations') },
              { '@type': 'ListItem', position: 3, name: record.name, item: pageUrl },
            ],
          },
          {
            '@type': ['DiagnosticLab', 'MedicalClinic'],
            '@id': `${pageUrl}#clinic`,
            name: record.name,
            url: pageUrl,
            telephone: '+91-8879327184',
            address: {
              '@type': 'PostalAddress',
              streetAddress: record.streetAddress,
              addressLocality: record.locality,
              addressRegion: 'Maharashtra',
              postalCode: record.pincode,
              addressCountry: 'IN',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: record.latitude,
              longitude: record.longitude,
            },
            parentOrganization: { '@id': absoluteUrl('/#diagnosticlab') },
          },
        ]}
      />

      <section className="bg-gradient-to-br from-[#0c1e3e] via-[#1a2d54] to-[#254680] text-white py-14 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <BreadcrumbNav
            items={[
              { label: 'Home', href: '/' },
              { label: 'Locations', href: '/locations' },
              { label: record.name },
            ]}
            className="text-blue-200 mb-5"
          />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/30 text-xs font-bold text-emerald-200 mb-4">
            <ShieldCheck size={14} /> {record.isFlagship ? 'Flagship HQ Center' : record.tier}
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3">{record.name}</h1>
          <p className="text-blue-100 text-base md:text-lg max-w-3xl leading-relaxed flex items-start gap-2">
            <MapPin size={18} className="shrink-0 mt-1 text-cyan-300" />
            <span>
              {record.streetAddress} · PIN {record.pincode}
            </span>
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <QuickFactTable
            title="Verified Center Details"
            rows={[
              { label: 'Center Name', value: record.name },
              { label: 'Street Address', value: record.streetAddress },
              { label: 'Locality', value: record.locality },
              { label: 'PIN Code', value: record.pincode },
              { label: 'Hours', value: record.hours },
              { label: 'Modalities', value: record.modalitiesText },
              { label: 'Booking Line', value: '+91 88793 27184' },
            ]}
          />

          <RadiologyImagingBlock partner={record} />
          <NuclearPetCtBlock partner={record} />

          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+918879327184"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors"
            >
              <PhoneCall size={15} /> Call 088793 27184
            </a>
            <a
              href={record.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold hover:border-blue-400 hover:text-blue-700 transition-colors"
            >
              <ExternalLink size={15} /> Open Google Maps
            </a>
            <span className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">
              <Clock size={14} /> {record.hours}
            </span>
          </div>

          {matchingLocalities.length > 0 && (
            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4">
                Localities Served in PIN {record.pincode}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {matchingLocalities.map((loc) => (
                  <Link
                    prefetch={false}
                    key={`${loc.region}-${loc.slug}`}
                    href={`/locations/${toMacroSlug(loc.region)}/${loc.slug}`}
                    className="px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-blue-400 hover:text-blue-700 transition-all flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{loc.name}</span>
                    <ArrowRight size={13} className="text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside>
          <div className="sticky top-24">
            <PatientBookingForm
              mode="inline"
              title={`Book at ${record.name}`}
              subtitle={`Verified partner · PIN ${record.pincode}`}
              defaultCity={record.locality}
              defaultLocation={record.locality}
              defaultPincode={record.pincode}
              collectionMode="both"
              channel="partner_profile_form"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
