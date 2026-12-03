import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import LanguageProvider from '@/components/LanguageProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import './globals.css';
import './portfolio.css';
import './navbar.css';
import './footer.css';

const geist = Geist({ variable: '--font-portfolio-geist', subsets: ['latin'], display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLocale());
  return {
    title: t("Portfolio | Vũ Thị Thanh Thảo"),
    description: t("Portfolio cá nhân của Vũ Thị Thanh Thảo — Robotics, AI, Machine Learning và Reinforcement Learning."),
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={geist.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider locale={locale}>
          <div className="portfolio-shell">
            <Navbar />
            <div className="portfolio-content">{children}</div>
            <Footer />
            <BackToTop />
          </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
