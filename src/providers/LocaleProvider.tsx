'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  LOCALE_META,
  isSupportedLocale,
  translate,
  type SupportedLocale,
  type TranslationKey,
} from '@/lib/i18n/translations';

const LOCALE_STORAGE_KEY = 'henotic_locale';

interface LocaleContextValue {
  locale: SupportedLocale;
  setLocale: (next: SupportedLocale) => void;
  t: (key: TranslationKey) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => undefined,
  t: (key) => translate('en', key),
});

function readPersistedLocale(): SupportedLocale | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isSupportedLocale(stored)) return stored;
  } catch {
    // localStorage unavailable
  }

  if (typeof document !== 'undefined' && document.cookie) {
    for (const part of document.cookie.split(';')) {
      const [rawKey, ...rest] = part.trim().split('=');
      if (rawKey === LOCALE_STORAGE_KEY) {
        const val = rest.join('=').trim();
        if (isSupportedLocale(val)) return val;
      }
    }
  }

  return null;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // Always initialize to 'en' so SSR HTML matches client hydration identically.
  const [locale, setLocaleState] = useState<SupportedLocale>('en');

  useEffect(() => {
    const saved = readPersistedLocale();
    if (saved && saved !== 'en') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(saved);
      document.documentElement.lang = LOCALE_META[saved].htmlLang;
    }
  }, []);

  const setLocale = useCallback((next: SupportedLocale) => {
    if (!isSupportedLocale(next)) return;
    setLocaleState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = LOCALE_META[next].htmlLang;
      try {
        document.cookie = `${LOCALE_STORAGE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      } catch {
        // ignore cookie error
      }
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // ignore storage error
      }
    }
  }, []);

  const t = useCallback((key: TranslationKey) => translate(locale, key), [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
