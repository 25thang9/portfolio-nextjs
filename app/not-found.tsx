import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { getLocale } from '@/lib/locale';

export default async function NotFound() {
  const vi = (await getLocale()) === 'vi';
  return (
    <main className="portfolio-home">
      <section className="portfolio-not-found" aria-labelledby="not-found-title">
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 id="not-found-title">{vi ? 'Không tìm thấy trang' : 'Page not found'}</h1>
        <p>{vi ? 'Trang bạn đang tìm có thể không tồn tại hoặc đường dẫn đã thay đổi.' : 'The page you are looking for may not exist or its address may have changed.'}</p>
        <div className="hero-actions">
          <Link href="/" className="portfolio-button primary"><ArrowLeft size={18} aria-hidden="true"/>{vi ? 'Về trang chủ' : 'Back to home'}</Link>
          <Link href="/projects" className="portfolio-button secondary"><Search size={18} aria-hidden="true"/>{vi ? 'Xem dự án' : 'Explore projects'}</Link>
        </div>
      </section>
    </main>
  );
}
