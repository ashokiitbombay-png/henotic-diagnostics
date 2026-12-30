import React from 'react';
import {
  buildBreadcrumbFromPathname,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
  type BreadcrumbInputItem,
} from '@/lib/schema/breadcrumbSchema';

export type BreadcrumbJsonLdProps =
  | {
      items: readonly BreadcrumbInputItem[];
      pathname?: never;
      customLabels?: never;
    }
  | {
      pathname: string;
      customLabels?: Readonly<Record<string, string>>;
      items?: never;
    };

/**
 * Pure React Server Component — zero client-side JavaScript bundle impact.
 * Renders a conflict-free `BreadcrumbList` JSON-LD script for routes that do not
 * already emit one. Always returns `null` for the `/` homepage.
 */
export default function BreadcrumbJsonLd(props: BreadcrumbJsonLdProps) {
  if ('pathname' in props && typeof props.pathname === 'string') {
    const clean = props.pathname.split('#')[0].split('?')[0].trim().replace(/\/+$/, '');
    if (!clean || clean === '/') {
      return null;
    }
    const schema = buildBreadcrumbFromPathname(props.pathname, props.customLabels);
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />
    );
  }

  const schema = buildBreadcrumbJsonLd(props.items);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}
