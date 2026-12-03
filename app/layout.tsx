import type { Metadata } from 'next';
import Link from 'next/link';
import { Geist } from 'next/font/google';
import { Sparkles } from 'lucide-react';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import './globals.css';
import './portfolio.css';

const geist = Geist({ variable: '--font-portfolio-geist', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Portfolio | Vũ Thị Thanh Thảo',
  description: 'Portfolio cá nhân của Vũ Thị Thanh Thảo — Robotics, AI, Machine Learning và Reinforcement Learning.',
};

const navigation = [
  { href: '/', label: 'Trang chủ' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/#interests', label: 'Lĩnh vực' },
  { href: '/projects', label: 'Dự án' },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={geist.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="portfolio-header">
            <nav className="portfolio-nav" aria-label="Điều hướng chính">
              <Link href="/" className="portfolio-logo"><Sparkles size={24} aria-hidden="true" /> VTTT<span>.</span></Link>
              <div className="portfolio-nav-links">
                {navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
              </div>
              <div className="portfolio-theme"><ThemeToggle /></div>
            </nav>
          </header>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
