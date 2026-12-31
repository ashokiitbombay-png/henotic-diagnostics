/**
 * Global Schema.org structured data graph for Henotic Diagnostics.
 * Mounted once via the pure Server Component `src/components/seo/GlobalJsonLd.tsx`
 * in `src/app/layout.tsx` (zero client-side JS bundle impact).
 *
 * Unifies the 3 root entities in a single `@graph` with explicit `@id` links:
 *   - MedicalClinic (`#medicalclinic`)
 *   - DiagnosticLab (`#diagnosticlab`) — also carries merged brand credentials/areaServed
 *   - WebSite (`#website`) — active `SearchAction` wired to `/services?q=`
 */

export const SITE_URL = 'https://www.henoticdiagnostics.com';

export interface IdReference {
  '@id': string;
}

export interface PostalAddressNode {
  '@type': 'PostalAddress';
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

export interface GeoCoordinatesNode {
  '@type': 'GeoCoordinates';
  latitude: number;
  longitude: number;
}

export interface OpeningHoursSpecificationNode {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: readonly string[];
  opens: string;
  closes: string;
}

export interface AvailableServiceNode {
  '@type': 'Service' | 'MedicalProcedure';
  name: string;
  url: string;
}

export interface ImageObjectNode {
  '@type': 'ImageObject';
  '@id': string;
  url: string;
}

export interface ContactPointNode {
  '@type': 'ContactPoint';
  telephone: string;
  contactType: string;
  areaServed: string;
  availableLanguage: readonly string[];
}

export interface AreaServedNode {
  '@type': 'City' | 'AdministrativeArea';
  name: string;
}

export interface CredentialNode {
  '@type': 'EducationalOccupationalCredential';
  name: string;
}

export interface MedicalClinicNode {
  '@type': 'MedicalClinic';
  '@id': string;
  name: string;
  url: string;
  hasMap: string;
  image: string;
  logo: IdReference;
  telephone: string;
  priceRange: string;
  parentOrganization: IdReference;
  address: PostalAddressNode;
  geo: GeoCoordinatesNode;
  openingHoursSpecification: OpeningHoursSpecificationNode;
  availableService: readonly AvailableServiceNode[];
  sameAs: readonly string[];
}

export interface DiagnosticLabNode {
  '@type': 'DiagnosticLab';
  '@id': string;
  name: string;
  alternateName: string;
  url: string;
  description: string;
  foundingDate: string;
  logo: ImageObjectNode;
  contactPoint: ContactPointNode;
  areaServed: readonly AreaServedNode[];
  hasCredential: readonly CredentialNode[];
  sameAs: readonly string[];
}

export interface EntryPointNode {
  '@type': 'EntryPoint';
  urlTemplate: string;
}

export interface SearchActionNode {
  '@type': 'SearchAction';
  target: EntryPointNode;
  'query-input': string;
}

export interface WebSiteNode {
  '@type': 'WebSite';
  '@id': string;
  name: string;
  url: string;
  publisher: IdReference;
  potentialAction: SearchActionNode;
}

export type GlobalGraphNode = MedicalClinicNode | DiagnosticLabNode | WebSiteNode;

export interface GlobalSchemaGraph {
  '@context': 'https://schema.org';
  '@graph': readonly GlobalGraphNode[];
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export const GLOBAL_SAME_AS: readonly string[] = [
  'https://www.facebook.com/henoticdiagnostics2019/',
  'https://x.com/henoticservices',
  'https://www.instagram.com/henoticdiagnostics2019/',
  'https://www.youtube.com/@HenoticDiagnostics',
  'https://www.linkedin.com/company/14610097/',
  'https://medium.com/@henoticdiagnostics',
  'https://www.tumblr.com/henotichealthcare',
  'https://github.com/ashokiitbombay-png/henotic-diagnostics/',
  'https://peeptown.com/medical-diagnostic-imaging-center/henoticdiagnostics',
  'https://share.google/N84jTMZWyZrpnt0GA',
  'https://share.google/FxVw7h0uVlY3sa4qE',
];

const MEDICAL_CLINIC_ID = `${SITE_URL}/#medicalclinic`;
const DIAGNOSTIC_LAB_ID = `${SITE_URL}/#diagnosticlab`;
const LOGO_ID = `${SITE_URL}/#logo`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const medicalClinicNode: MedicalClinicNode = {
  '@type': 'MedicalClinic',
  '@id': MEDICAL_CLINIC_ID,
  name: 'Henotic Diagnostics',
  url: `${SITE_URL}/`,
  hasMap: 'https://share.google/N84jTMZWyZrpnt0GA',
  image:
    'https://lh3.googleusercontent.com/grass-cs/AL4_8Wjag7H4IaNcINghiuV-VbCpUJQl-3feaIXU0tV9546HrrwuQrprt0CYjUSHRjAW5jcBS6Nk4GECjg3ast2xKrzGvobfsF43DCEQfVEP6Q1e997Qu7Ck99zXrff3se0cM8DPdmFXeSG4Bl3t=w7016-h4961-k-no',
  logo: { '@id': LOGO_ID },
  telephone: '+91-8879327184',
  priceRange: '₹500 - ₹25,000',
  parentOrganization: { '@id': DIAGNOSTIC_LAB_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Second floor, Millennium Empire, Business Park, Plot No 47, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Panvel',
    addressLocality: 'Navi Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '410210',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 19.04314483037223,
    longitude: 73.07792937294231,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  availableService: [
    {
      '@type': 'Service',
      name: 'Diagnostic Services',
      url: `${SITE_URL}/services/diagnostic-services`,
    },
    {
      '@type': 'MedicalProcedure',
      name: 'Medical Imaging Center',
      url: `${SITE_URL}/services/diagnostic-services/medical-imaging-center`,
    },
    {
      '@type': 'MedicalProcedure',
      name: 'Diagnostic Lab',
      url: `${SITE_URL}/services/diagnostic-services/diagnostic-lab`,
    },
    {
      '@type': 'MedicalProcedure',
      name: 'Pathology Lab',
      url: `${SITE_URL}/services/diagnostic-services/pathology-lab`,
    },
    {
      '@type': 'MedicalProcedure',
      name: 'Radiology Center',
      url: `${SITE_URL}/services/diagnostic-services/radiology-center`,
    },
  ],
  sameAs: [...GLOBAL_SAME_AS],
};

const diagnosticLabNode: DiagnosticLabNode = {
  '@type': 'DiagnosticLab',
  '@id': DIAGNOSTIC_LAB_ID,
  name: 'Henotic Diagnostics',
  alternateName: 'Henotic Diagnostics',
  url: `${SITE_URL}/`,
  description:
    'Henotic Diagnostics is a NABL-accredited medical diagnostic and imaging network anchored in Kharghar, Navi Mumbai, serving Navi Mumbai, Mumbai, Thane, and Pune with 3.0T MRI, 128-slice CT, PET-CT, ultrasound, pathology, and cardiac diagnostics.',
  foundingDate: '2012',
  logo: {
    '@type': 'ImageObject',
    '@id': LOGO_ID,
    url: 'https://lh3.googleusercontent.com/a-/ALV-UjXp5nOCSISjtfXGbypAv--1or18axx5V0yCehVppmq_7wwTR-rn=w108-h108-p-rp-mo-br100',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-8879327184',
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['en', 'hi', 'mr'],
  },
  areaServed: [
    { '@type': 'City', name: 'Navi Mumbai' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Thane' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'AdministrativeArea', name: 'Raigad' },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'NABL Accredited Laboratory' },
    { '@type': 'EducationalOccupationalCredential', name: 'AERB Accredited' },
    { '@type': 'EducationalOccupationalCredential', name: 'PCPNDT Registered' },
    { '@type': 'EducationalOccupationalCredential', name: 'ISO 9001:2015 Certified' },
  ],
  sameAs: [...GLOBAL_SAME_AS],
};

const webSiteNode: WebSiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Henotic Diagnostics',
  url: `${SITE_URL}/`,
  publisher: { '@id': DIAGNOSTIC_LAB_ID },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export const globalGraphSchema: GlobalSchemaGraph = {
  '@context': 'https://schema.org',
  '@graph': [medicalClinicNode, diagnosticLabNode, webSiteNode],
};
