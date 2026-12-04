import type { Metadata } from 'next';
import { Code2, Mail, MapPin, Sparkles } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { getLocale } from '@/lib/locale';
import styles from './Contact.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const en = (await getLocale()) === 'en';
  return { title: en ? 'Contact | Vu Thi Thanh Thao' : 'Liên hệ | Vũ Thị Thanh Thảo', description: en ? 'Get in touch about research and projects.' : 'Kết nối và trao đổi về nghiên cứu, học tập và dự án.' };
}

export default async function ContactPage() {
  const en = (await getLocale()) === 'en';
  const text = (vi: string, english: string) => en ? english : vi;
  return (
    <main className="portfolio-home">
      <header className={styles.heading}>
        <span className="hero-kicker"><Sparkles size={14} aria-hidden="true" /> CONTACT</span>
        <h1>{text('Liên hệ', 'Contact')} <span>{text('& Kết nối', '& Connect')}</span></h1>
        <p>{text('Trao đổi về học tập, nghiên cứu và các cơ hội hợp tác.', 'Get in touch about coursework, research and collaboration opportunities.')}</p>
      </header>
      <div className={styles.grid}>
        <section className={styles.panel} aria-labelledby="contact-info-title">
          <h2 id="contact-info-title">{text('Thông tin liên hệ', 'Get in touch')}</h2>
          <p className={styles.description}>{text('Bạn có thể gửi tin nhắn hoặc kết nối với mình qua các nền tảng bên dưới.', 'Send a message or connect with me on the platforms below.')}</p>
          <div className={styles.links}>
            <a href="https://github.com/25thang9" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <span className={styles.icon}><Code2 size={24} aria-hidden="true" /></span>
              <span><strong>GitHub</strong><small>@25thang9</small></span>
            </a>
            <a href="https://www.linkedin.com/in/th%E1%BA%A3o-v%C5%A9-434aa7296/" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <span className={styles.icon}><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2 9h4v13H2zM9 9h4v2c1-2 3-2 4-2 4 0 5 3 5 6v7h-4v-7c0-2-1-3-2-3s-3 1-3 3v7H9z"/></svg></span>
              <span><strong>LinkedIn</strong><small>{text('Vũ Thị Thanh Thảo', 'Vu Thi Thanh Thao')}</small></span>
            </a>
            <div className={styles.link}><span className={styles.icon}><MapPin size={24} aria-hidden="true" /></span><span><strong>{text('Địa điểm', 'Location')}</strong><small>{text('TP. Hồ Chí Minh, Việt Nam', 'Ho Chi Minh City, Vietnam')}</small></span></div>
            <div className={styles.link}><span className={styles.icon}><Mail size={24} aria-hidden="true" /></span><span><strong>Email</strong><small>{text('Gửi qua biểu mẫu bên cạnh', 'Send via the contact form')}</small></span></div>
          </div>
        </section>
        <ContactForm />
      </div>
    </main>
  );
}
