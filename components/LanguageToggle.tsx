"use client";

import { useState, useTransition } from 'react';
import { setLanguage } from '@/app/actions/language';
import { useLanguage } from './LanguageProvider';

export default function LanguageToggle() {
  const { locale } = useLanguage();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState(false);

  return (
    <div className="portfolio-language" role="group" aria-label={locale === 'vi' ? 'Ngôn ngữ' : 'Language'} aria-busy={pending}>
      {(['vi', 'en'] as const).map((value) => (
        <button key={value} type="button" lang={value} aria-pressed={locale === value}
          aria-label={value === 'vi' ? 'Tiếng Việt' : 'English'} disabled={pending}
          onClick={() => {
            if (value === locale) return;
            setError(false);
            startTransition(async () => {
              try { await setLanguage(value); }
              catch { setError(true); }
            });
          }}>{value.toUpperCase()}</button>
      ))}
      {error && <span className="sr-only" role="alert">{locale === 'vi' ? 'Không đổi được ngôn ngữ. Vui lòng thử lại.' : 'Unable to change language. Please try again.'}</span>}
    </div>
  );
}
