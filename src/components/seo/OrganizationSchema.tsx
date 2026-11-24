import React from 'react';

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.henoticdiagnostics.com/#organization",
    "name": "Henotic Diagnostics",
    "url": "https://www.henoticdiagnostics.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.henoticdiagnostics.com/icon-512.png",
      "width": 512,
      "height": 512
    },
    "description": "Henotic Diagnostics is a NABL-accredited medical diagnostic and imaging network anchored in Kharghar, Navi Mumbai, serving Navi Mumbai, Mumbai, Thane, and Pune with 3.0T MRI, 128-slice CT, PET-CT, ultrasound, pathology, and cardiac diagnostics.",
    "foundingDate": "2012",
    "founder": {
      "@type": "Person",
      "name": "Dr. Ashok Kumar"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Second floor, Millennium Empire, Business Park, Plot No 47, D Mart Rd",
      "addressLocality": "Kharghar, Panvel",
      "addressRegion": "Maharashtra",
      "postalCode": "410210",
      "addressCountry": "IN"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+91-8879327184",
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi", "Marathi"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+91-9372853584",
        "contactType": "reservations"
      }
    ],
    "areaServed": [
      { "@type": "City", "name": "Navi Mumbai" },
      { "@type": "City", "name": "Mumbai" },
      { "@type": "City", "name": "Thane" },
      { "@type": "City", "name": "Pune" },
      { "@type": "AdministrativeArea", "name": "Raigad" }
    ],
    "sameAs": [
      "https://share.google/aG0qwzCP4qUDMMDzQ",
      "https://maps.app.goo.gl/w5sBPF89Pf4nYQW97",
      "https://www.facebook.com/henoticdiagnostics2019/",
      "https://x.com/henoticservices",
      "https://www.instagram.com/henoticdiagnostics2019/",
      "https://www.youtube.com/@HenoticDiagnostics",
      "https://www.linkedin.com/company/14610097/",
      "https://in.pinterest.com/henoticdiagnostics2019/",
      "https://www.tumblr.com/henotichealthcare"
    ],
    "hasCredential": [
      { "@type": "EducationalOccupationalCredential", "name": "NABL Accredited Laboratory" },
      { "@type": "EducationalOccupationalCredential", "name": "AERB Accredited" },
      { "@type": "EducationalOccupationalCredential", "name": "PCPNDT Registered" },
      { "@type": "EducationalOccupationalCredential", "name": "ISO 9001:2015 Certified" }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
