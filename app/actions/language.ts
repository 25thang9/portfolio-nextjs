"use server";

import { cookies } from 'next/headers';
import type { Locale } from '@/lib/i18n';

export async function setLanguage(locale: Locale) {
  if (locale !== 'vi' && locale !== 'en') return;
  (await cookies()).set('portfolio-language', locale, {
    path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
  });
}
