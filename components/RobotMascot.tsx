"use client";

import { useLanguage } from '@/components/LanguageProvider';
import { useEffect, useId, useRef, useState } from 'react';
import styles from './RobotMascot.module.css';

export default function RobotMascot() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bubbleId = `${id}-greeting`;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reset = () => eyesRef.current?.removeAttribute('transform');

    const look = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== 'mouse') {
        reset();
        return;
      }

      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect || !eyesRef.current) return;

      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height * 0.36);
      const distance = Math.max(80, Math.hypot(dx, dy));

      eyesRef.current.setAttribute(
        'transform',
        `translate(${(dx / distance) * 5} ${(dy / distance) * 3})`
      );
    };

    window.addEventListener('pointermove', look, { passive: true });
    window.addEventListener('blur', reset);
    document.documentElement.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);

    return () => {
      window.removeEventListener('pointermove', look);
      window.removeEventListener('blur', reset);
      document.documentElement.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <div className={styles.mascot}>
      <div id={bubbleId} className={styles.bubble} hidden={!open}>
        <strong>{t("Xin chào! 👋")}</strong>
        <span>{t("Chào mừng bạn đến với portfolio của mình!")}</span>
      </div>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-label={open ? t("Đóng lời chào của robot") : t("Chào robot")}
        aria-expanded={open}
        aria-controls={bubbleId}
        onClick={() => setOpen(value => !value)}
        onKeyDown={event => {
          if (event.key === 'Escape') setOpen(false);
        }}
      >
    <svg className={styles.robot} viewBox="0 0 160 164" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-robotShell`} x1="28" y1="20" x2="132" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset=".5" stopColor="#e9ddff"/><stop offset="1" stopColor="#9982da"/></linearGradient>
        <linearGradient id={`${id}-robotScreen`} x1="37" y1="40" x2="120" y2="88" gradientUnits="userSpaceOnUse"><stop stopColor="#19142f"/><stop offset="1" stopColor="#39235f"/></linearGradient>
        <radialGradient id={`${id}-robotEye`}><stop stopColor="#fff"/><stop offset=".4" stopColor="#e9b9ff"/><stop offset="1" stopColor="#9b57e8"/></radialGradient>
      </defs>
      <ellipse cx="80" cy="153" rx="43" ry="6" fill="#8155c7" opacity=".22"/>
      <path d="M80 27V13" stroke="#ba9ff0" strokeWidth="4" strokeLinecap="round"/><circle cx="80" cy="10" r="6" fill="#d9b6ff"/>
      <rect x="47" y="116" width="28" height="28" rx="13" fill={`url(#${id}-robotShell)`} stroke="#af9bdf"/><rect x="85" y="116" width="28" height="28" rx="13" fill={`url(#${id}-robotShell)`} stroke="#af9bdf"/>
      <rect x="43" y="82" width="74" height="52" rx="25" fill={`url(#${id}-robotShell)`} stroke="#af9bdf"/>
      <rect x="28" y="87" width="21" height="34" rx="10" transform="rotate(14 28 87)" fill={`url(#${id}-robotShell)`}/><rect x="111" y="87" width="21" height="34" rx="10" transform="rotate(-14 111 87)" fill={`url(#${id}-robotShell)`}/>
      <rect x="20" y="25" width="120" height="70" rx="35" fill={`url(#${id}-robotShell)`} stroke="#b5a1e8" strokeWidth="2"/>
      <rect x="29" y="34" width="102" height="52" rx="26" fill={`url(#${id}-robotScreen)`}/>
      <g ref={eyesRef}>
        <g className={styles.eyes}>
          <ellipse cx="58" cy="59" rx="7" ry="11" fill={`url(#${id}-robotEye)`}/>
          <ellipse cx="102" cy="59" rx="7" ry="11" fill={`url(#${id}-robotEye)`}/>
        </g>
      </g>
      <path d="M75 72Q80 76 85 72" stroke="#d9b6ff" strokeWidth="2" strokeLinecap="round"/>
      <path d="M80 96L85 104L80 112L75 104Z" fill="#a66be9"/><path d="M43 38Q80 29 114 40" stroke="white" strokeOpacity=".16" strokeWidth="2" strokeLinecap="round"/>
    </svg>
      </button>
    </div>
  );
}
