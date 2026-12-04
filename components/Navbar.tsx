'use client';

import { useLanguage } from '@/components/LanguageProvider';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { House, UserRound, Layers, FolderCode, Sparkles, Menu, X, Mail } from 'lucide-react';
import QuickSearch from '@/components/QuickSearch';
import LanguageToggle from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/theme-toggle';

const navigation = [
  { href: '/', label: 'Trang chủ', icon: House },
  { href: '/about', label: 'Giới thiệu', icon: UserRound },
  { href: '/skills', label: 'Kỹ năng', icon: Layers },
  { href: '/projects', label: 'Dự án', icon: FolderCode },
  { href: '/github', label: 'GitHub', icon: FolderCode },
  { href: '/contact', label: 'Liên hệ', icon: Mail },
];

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function isActive(href: string) {
    return pathname === href || (href !== '/' && pathname?.startsWith(`${href}/`));
  }

  return (
    <header className="portfolio-header">
      <nav
        className="portfolio-nav"
        aria-label={t("Điều hướng chính")}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <Link href="/" className="portfolio-logo" onClick={() => setOpen(false)}>
          <Sparkles size={24} aria-hidden="true" />
          VTTT<span>.</span>
        </Link>

        <div className="portfolio-nav-links portfolio-desktop-links">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined}>
              {t(label)}
            </Link>
          ))}
        </div>

        <div className="portfolio-nav-actions">
          <QuickSearch onNavigate={() => setOpen(false)} />
          <LanguageToggle />
          <div className="portfolio-theme"><ThemeToggle /></div>
          <button
            ref={menuButton}
            type="button"
            className="portfolio-menu-toggle"
            aria-label={open ? t("Đóng menu") : t("Mở menu")}
            aria-expanded={open}
            aria-controls="portfolio-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        <div id="portfolio-mobile-menu" className="portfolio-mobile-links" hidden={!open}>
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <Icon size={19} aria-hidden="true" />
              {t(label)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
