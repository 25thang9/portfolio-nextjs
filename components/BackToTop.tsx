'use client';

import { useSyncExternalStore } from 'react';
import { ArrowUp } from 'lucide-react';

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}

function getSnapshot() {
  return window.scrollY > 400;
}

function getServerSnapshot() {
  return false;
}

export default function BackToTop() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  if (!visible) return null;

  return (
    <button type="button" className="pf-back-top" onClick={scrollToTop} aria-label="Về đầu trang" title="Về đầu trang">
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  );
}
