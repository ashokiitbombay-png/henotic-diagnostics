import React from 'react';
import { globalGraphSchema, serializeJsonLd } from '@/lib/schema/globalSchema';

/**
 * Pure React Server Component — zero client-side JavaScript bundle impact.
 * Injects the unified global Schema.org @graph (MedicalClinic, DiagnosticLab, WebSite).
 */
export default function GlobalJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(globalGraphSchema) }}
    />
  );
}
