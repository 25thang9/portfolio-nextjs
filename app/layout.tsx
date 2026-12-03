import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import './globals.css';
import './portfolio.css';
import './navbar.css';
import './footer.css';

const geist = Geist({ variable: '--font-portfolio-geist', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Portfolio | Vũ Thị Thanh Thảo',
  description: 'Portfolio cá nhân của Vũ Thị Thanh Thảo — Robotics, AI, Machine Learning và Reinforcement Learning.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={geist.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="portfolio-shell">
            <Navbar />
            <div className="portfolio-content">{children}</div>
            <Footer />
            <BackToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
