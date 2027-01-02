'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { LOCALE_META, SUPPORTED_LOCALES } from '@/lib/i18n/translations';
import { useLocale } from '@/providers/LocaleProvider';

interface LocaleSwitcherProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export default function LocaleSwitcher({ variant = 'light', className = '' }: LocaleSwitcherProps) {
  const { locale, setLocale, t } = useLocale();

  const containerClasses =
    variant === 'dark'
      ? 'bg-white/10 border-white/25 text-white backdrop-blur-md'
      : 'bg-slate-100 border-slate-200 text-slate-700';

  const activeClasses =
    variant === 'dark'
      ? 'bg-white text-slate-950 shadow-sm'
      : 'bg-blue-600 text-white shadow-sm';

  const inactiveClasses =
    variant === 'dark'
      ? 'text-white/85 hover:text-white hover:bg-white/10'
      : 'text-slate-700 hover:bg-slate-200/80';

  return (
    <div
      role="group"
      aria-label={t('languageLabel')}
      className={`inline-flex items-center gap-1 rounded-full border p-1 ${containerClasses} ${className}`}
    >
      <Globe className="w-3.5 h-3.5 ml-1.5 mr-0.5 opacity-80 shrink-0" aria-hidden="true" />
      {SUPPORTED_LOCALES.map((code) => {
        const active = locale === code;
        const meta = LOCALE_META[code];
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            aria-label={meta.label}
            onClick={() => setLocale(code)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-tight transition cursor-pointer ${
              active ? activeClasses : inactiveClasses
            }`}
          >
            {meta.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
