'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import styles from '@/app/projects/Projects.module.css';

export default function ProjectShareButton() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [url, setUrl] = useState('');

  async function copyLink() {
    const link = new URL(window.location.pathname, window.location.origin).href;
    setUrl(link);
    try {
      await navigator.clipboard.writeText(link);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return (
    <div className={styles.shareWrap}>
      <button type="button" className="portfolio-button secondary" onClick={copyLink}>
        {status === 'copied' ? <Check size={19} aria-hidden="true" /> : <Link2 size={19} aria-hidden="true" />}
        {status === 'copied' ? t("Đã sao chép") : t("Sao chép liên kết")}
      </button>
      <span className={styles.srOnly} role="status">{status === 'copied' ? t("Đã sao chép liên kết dự án") : ''}</span>
      {status === 'manual' && (
        <label className={styles.manualCopy}>{t("Sao chép đường dẫn bên dưới:")}<input readOnly value={url} onFocus={(event) => event.target.select()} />
        </label>
      )}
    </div>
  );
}
