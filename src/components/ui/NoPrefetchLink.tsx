import Link from 'next/link';
import type { ComponentProps } from 'react';

export type NoPrefetchLinkProps = ComponentProps<typeof Link>;

/**
 * Drop-in wrapper over `next/link` that defaults `prefetch={false}` to prevent
 * aggressive mobile viewport `?_rsc=` prefetch storms while keeping SSR `<a>`
 * tags, hrefs, crawlability, and client-side navigation 100% intact.
 */
export default function NoPrefetchLink({
  prefetch = false,
  ...props
}: NoPrefetchLinkProps) {
  return <Link prefetch={prefetch} {...props} />;
}
