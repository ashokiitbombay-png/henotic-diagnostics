'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export const HIDDEN_SECOND_FOOTER_PATHS = new Set<string>([
  '/',
  '/about-us',
  '/contact',
]);

export default function SecondFooterGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const normalized =
    pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') : pathname;

  if (normalized && HIDDEN_SECOND_FOOTER_PATHS.has(normalized)) {
    return null;
  }

  return <>{children}</>;
}
