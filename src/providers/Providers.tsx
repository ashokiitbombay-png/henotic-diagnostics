"use client";

import React from 'react';
import { ThemeProvider } from './ThemeProvider';
import { LocaleProvider } from './LocaleProvider';

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Global client context provider wrapper.
 * Wraps theme and zero-URL-breaking locale preferences (defaulting to `'en'` during SSR).
 */
export default function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <LocaleProvider>{children}</LocaleProvider>
    </ThemeProvider>
  );
}
