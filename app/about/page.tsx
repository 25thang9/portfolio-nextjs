import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, GraduationCap, MapPin, School, Sparkles, UserRound } from 'lucide-react';
import Achievements from '@/components/Achievements';
import styles from './About.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLocale());
  return {
    title: t("Giới thiệu | Vũ Thị Thanh Thảo"),
    description: t("Học vấn, học bổng và thành tích của Vũ Thị Thanh Thảo, sinh viên chuyên ngành Vật lý Tin học."),
  };
}

const education = [
  {
    id: 'high-school',
    period: '2020 – 2023',
    school: 'Trường THPT Trấn Biên',
    location: 'Đồng Nai, Việt Nam',
    major: null,
    status: 'Đã tốt nghiệp',
    current: false,
    icon: School,
    website: 'https://tranbien.edu.vn/',
  },
  {
    id: 'university',
    period: '2023 – Hiện tại',
    school: 'Trường Đại học Khoa học Tự nhiên – ĐHQG TP.HCM',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    major: 'Vật lý Tin học',
    status: 'Đang theo học',
    current: true,
    icon: GraduationCap,
    website: 'https://hcmus.edu.vn/',
  },
];

export default async function AboutPage() {
  const locale = await getLocale();
  const t = translator(locale);
  return (
    <main className="portfolio-home">
      <header className={styles.heading}>
        <span className="hero-kicker"><Sparkles size={14} aria-hidden="true" /> ABOUT ME</span>
        <h1>{locale === "vi" ? <>Giới <span>thiệu</span></> : <>About <span>me</span></>}</h1>
        <p>{t("Hành trình học tập, định hướng nghiên cứu và những thành tích nổi bật.")}</p>
      </header>

      <section className={styles.profile} aria-labelledby="profile-title">
        <div className={styles.portraitPanel}>
          <div className={styles.portrait}>
            <Image
              src="/avatar.webp"
              alt={t("Vũ Thị Thanh Thảo")}
              fill
              sizes="(max-width: 680px) 180px, 240px"
              className={styles.image}
            />
          </div>
          <span className={styles.location}><MapPin size={16} aria-hidden="true" />{" "+t("TP. Hồ Chí Minh, Việt Nam")}</span>
        </div>
        <div className={styles.copy}>
          <span className={styles.eyebrow}><UserRound size={16} aria-hidden="true" />{" "+t("GIỚI THIỆU BẢN THÂN")}</span>
          <h2 id="profile-title">{t("Vũ Thị")+" "}<span>{t("Thanh Thảo")}</span></h2>
          <p className={styles.subtitle}>{t("Sinh viên chuyên ngành Vật lý Tin học")}</p>
          <p>{t("Mình là sinh viên năm cuối chuyên ngành Vật lý Tin học, định hướng nghiên cứu Robotics, Trí tuệ nhân tạo, Học máy và Học tăng cường.")}</p>
          <p>{t("Mình quan tâm đến các ứng dụng điều khiển thông minh, mô phỏng, hệ thống nhúng và phát triển phần mềm, hướng đến việc kết hợp các thuật toán AI với hệ thống robot trong thực tế.")}</p>
          <div className={styles.tags} aria-label={t("Lĩnh vực quan tâm")}>
            {['Robotics', 'AI', 'Machine Learning', 'Reinforcement Learning'].map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <Link href="/projects" className="portfolio-button primary">{t("Khám phá dự án")+" "}<ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className={styles.education} aria-labelledby="education-title">
        <div className={styles.sectionHeading}>
          <span className="section-kicker">EDUCATION</span>
          <h2 id="education-title"><GraduationCap aria-hidden="true" />{" "+t("Hành trình học vấn")}</h2>
        </div>
        <ol className={styles.timeline}>
          {education.map(({ id, period, school, location, major, status, current, icon: Icon, website }) => (
            <li key={id} className={styles.timelineItem}>
              <div className={styles.marker}><Icon size={22} aria-hidden="true" /></div>
              <article className={`${styles.educationCard} ${current ? styles.current : ''}`}>
                <div className={styles.cardTop}>
                  <span className={styles.period}>{t(period)}</span>
                  <span className={styles.status}><span aria-hidden="true" />{t(status)}</span>
                </div>
                <h3>{t(school)}</h3>
                <p className={styles.detail}><MapPin size={16} aria-hidden="true" /> {t(location)}</p>
                {major && <p className={styles.detail}><BookOpen size={16} aria-hidden="true" /> {t(major)}</p>}
                {current && <p className={styles.detail}><GraduationCap size={16} aria-hidden="true" />{" "+t("Chương trình Cử nhân tài năng")}</p>}
                {!current && (
                  <div className={styles.highSchoolHonors}>
                    <span><strong>{t("3 năm")}</strong>{t("Lớp trưởng")}</span>
                    <span><strong>{t("3 năm")}</strong>{t("Học sinh giỏi")}</span>
                  </div>
                )}
                <a href={website} target="_blank" rel="noopener noreferrer" className={styles.schoolLink}>{t("Website của trường")}<span className="sr-only">{" "+t("(mở trong tab mới)")}</span></a>
              </article>
            </li>
          ))}
        </ol>
      </section>
      <Achievements />
    </main>
  );
}
