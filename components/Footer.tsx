import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import Link from 'next/link';
import { MapPin, Sparkles } from 'lucide-react';

const github = 'https://github.com/25thang9';
const linkedin = 'https://www.linkedin.com/in/th%E1%BA%A3o-v%C5%A9-434aa7296/';

function SocialIcon({ name }: { name: 'github' | 'linkedin' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'github' ? (
        <>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3" />
          <path d="M15 22v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 19 4a5.3 5.3 0 0 0-.2-3S17.5.6 15 3a14 14 0 0 0-6 0C6.5.6 5.2 1 5.2 1A5.3 5.3 0 0 0 5 4a5.7 5.7 0 0 0-1.7 4c0 5.7 3.4 6.9 6.7 7.3A3.5 3.5 0 0 0 9 18v4" />
        </>
      ) : (
        <>
          <rect x="3" y="8" width="4" height="13" />
          <circle cx="5" cy="4" r="2" />
          <path d="M11 21V8h4v2a4 4 0 0 1 7 3v8h-4v-7a2 2 0 0 0-4 0v7Z" />
        </>
      )}
    </svg>
  );
}

export default async function Footer() {
  const locale = await getLocale();
  const t = translator(locale);
  return (
    <footer className="pf-footer">
      <div className="pf-footer-panel">
        <div className="pf-footer-main">
          <div className="pf-footer-identity">
            <Link href="/" className="pf-footer-name">
              <Sparkles size={21} aria-hidden="true" />{t("Vũ Thị Thanh Thảo")}</Link>
            <p>Robotics · AI · Reinforcement Learning</p>
            <p className="pf-footer-location"><MapPin size={15} aria-hidden="true" />{" "+t("TP. Hồ Chí Minh, Việt Nam")}</p>
          </div>
          <div className="pf-footer-socials">
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label={t("GitHub (mở tab mới)")} className="pf-footer-social">
              <SocialIcon name="github" />
              GitHub
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={t("LinkedIn (mở tab mới)")} className="pf-footer-social">
              <SocialIcon name="linkedin" />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="pf-footer-bottom">
          <p>© {new Date().getFullYear()}{" "+t("Vũ Thị Thanh Thảo")}</p>
          <p className="pf-footer-stack">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="currentColor" />
              <path d="M8 17V7l9 12M16 7v8" fill="none" stroke="var(--pf-panel-solid, var(--card))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>{t("Phát triển bằng")+" "}<strong>Next.js &amp; Tailwind CSS</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
