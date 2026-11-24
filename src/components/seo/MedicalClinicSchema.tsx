import React from 'react';

export default function MedicalClinicSchema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "DiagnosticLab",
    "name": "Henotic Diagnostics",
    "medicalSpecialty": [
      "Pathology",
      "DiagnosticImaging",
      "Cardiology"
    ],
    "image": "https://cdn.henoticdiagnostics.com/Front%20Office/henotic-diagnostics-name-plate.webp",
    "@id": "https://www.henoticdiagnostics.com/#clinic",
    "url": "https://www.henoticdiagnostics.com",
    "parentOrganization": {
      "@id": "https://www.henoticdiagnostics.com/#organization"
    },
    "telephone": "+91-8879327184",
    "priceRange": "₹200 - ₹25,500",
    "hasMap": "https://maps.app.goo.gl/w5sBPF89Pf4nYQW97",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Second floor, Millennium Empire, Business Park, Plot No 47, D Mart Rd",
      "addressLocality": "Sector 15, Kharghar, Navi Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "410210",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.0445195,
      "longitude": 73.0787376
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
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
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}