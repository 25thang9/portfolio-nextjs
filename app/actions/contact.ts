'use server';

import { validateContact, type ContactState } from '@/lib/contact';

const endpoint = 'https://formspree.io/f/xljbqwvg';

export async function sendContact(formData: FormData): Promise<ContactState> {
  const { values, errors, honeypot } = validateContact(formData);
  if (honeypot) return { status: 'error' };
  if (Object.keys(errors).length) return { status: 'invalid', errors };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, _subject: 'Portfolio Next.js - Contact' }),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    if (response.status === 429) return { status: 'limited' };
    if (!response.ok) return { status: 'error' };
    const result: unknown = await response.json();
    if (typeof result === 'object' && result !== null && 'ok' in result && result.ok === true) {
      return { status: 'success' };
    }
    return { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}
