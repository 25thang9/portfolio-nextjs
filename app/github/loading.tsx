'use client';

import { useLanguage } from '@/components/LanguageProvider';
import styles from './Github.module.css';

export default function Loading() {
  const { t } = useLanguage();
  return (
    <main className="portfolio-home" aria-busy="true">
      <header className={styles.heading}>
        <span className="hero-kicker">GITHUB &amp; OPEN SOURCE</span>
        <h1>GitHub <span>{t("& Mã nguồn")}</span></h1>
        <p role="status">{t("Đang tải thông tin repository từ GitHub...")}</p>
      </header>
      <div className={styles.grid} aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className={`${styles.card} ${styles.skeleton}`}>
            <div /><div /><div />
          </div>
        ))}
      </div>
    </main>
  );
}
