'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './Typewriter.module.css';

const roles = [
  'Robotics & AI Research',
  'Machine Learning',
  'Reinforcement Learning',
  'Intelligent Control Systems',
  'Embedded Systems Development',
  'Software Development',
] as const;

const motionQuery = '(prefers-reduced-motion: reduce)';

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getMotionPreference() {
  return window.matchMedia(motionQuery).matches;
}

function getServerMotionPreference() {
  return false;
}

export default function Typewriter() {
  const { t } = useLanguage();
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionPreference,
    getServerMotionPreference,
  );
  const [paused, setPaused] = useState(false);
  const [position, setPosition] = useState({
    word: 0,
    length: roles[0].length as number,
    deleting: false,
  });

  useEffect(() => {
    if (paused || reducedMotion) return;

    const word = roles[position.word];
    const atEnd = !position.deleting && position.length === word.length;
    const atStart = position.deleting && position.length === 0;
    const delay = atEnd ? 1800 : atStart ? 300 : position.deleting ? 42 : 80;

    const timer = window.setTimeout(() => {
      setPosition((previous) => {
        if (atEnd) return { ...previous, deleting: true };
        if (atStart) {
          return {
            word: (previous.word + 1) % roles.length,
            length: 0,
            deleting: false,
          };
        }
        return {
          ...previous,
          length: previous.length + (previous.deleting ? -1 : 1),
        };
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [position, paused, reducedMotion]);

  return (
    <span className={styles.root}>
      <span className="sr-only">{roles.join(', ')}</span>
      <span className={styles.words} aria-hidden="true">
        {roles.map((role) => (
          <span className={styles.reserve} key={role}>{role}<span className={styles.cursor}/></span>
        ))}
        <span className={styles.text}>
          {reducedMotion ? roles[0] : roles[position.word].slice(0, position.length)}
          {!reducedMotion && <span className={`${styles.cursor} ${paused ? styles.paused : ''}`}/>}
        </span>
      </span>
      {!reducedMotion && (
        <button
          type="button"
          className={styles.toggle}
          aria-label={paused ? t("Tiếp tục hiệu ứng đánh chữ") : t("Tạm dừng hiệu ứng đánh chữ")}
          title={paused ? t("Tiếp tục") : t("Tạm dừng")}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={13} aria-hidden="true"/> : <Pause size={13} aria-hidden="true"/>}
        </button>
      )}
    </span>
  );
}
