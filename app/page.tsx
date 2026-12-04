import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import Image from 'next/image';
import Link from 'next/link';
import RobotMascot from '@/components/RobotMascot';
import Typewriter from '@/components/Typewriter';
import CvMenu from '@/components/CvMenu';
import { projects } from '@/lib/projects';
import { ArrowRight, ArrowUpRight, Bot, BrainCircuit, Code2, Cpu, GraduationCap, Mail, MapPin, Sparkles, UserRound, Wallet, Layers } from 'lucide-react';

const interests = [
  { title: 'Robotics', text: 'Điều khiển thông minh & động học robot', icon: Bot },
  { title: 'Artificial Intelligence', text: 'Machine Learning & Reinforcement Learning', icon: BrainCircuit },
  { title: 'Embedded Systems', text: 'ESP32, mô phỏng & hệ thống nhúng', icon: Cpu },
  { title: 'Software Development', text: 'Python, C/C++, React & Next.js', icon: Code2 },
];

const featured = projects.slice(0, 3);
const featuredIcons = [Layers, Wallet, Code2];

export default async function HomePage() {
  const locale = await getLocale();
  const t = translator(locale);
  const vi = locale === 'vi';
  return (
    <main className="portfolio-home home-final" id="main-content">
      <section className="portfolio-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker"><Sparkles size={14} aria-hidden="true"/> PHYSICS INFORMATICS</span>
          <p className="hero-greeting">{t("Xin chào, mình là")}</p>
          <h1 id="hero-title">{t("Vũ Thị")+" "}<span>{t("Thanh Thảo")}</span></h1>
          <div className="hero-role"><span className="role-dot" aria-hidden="true"/><Typewriter/></div>
          <p className="hero-description">{t("Mình là sinh viên năm cuối chuyên ngành Vật lý Tin học, định hướng nghiên cứu Robotics, Trí tuệ nhân tạo, Học máy và Học tăng cường. Mình quan tâm đến các ứng dụng điều khiển thông minh, mô phỏng, hệ thống nhúng và phát triển phần mềm, hướng đến việc kết hợp các thuật toán AI với hệ thống robot trong thực tế.")}</p>
          <div className="hero-actions">
            <Link href="/projects" className="portfolio-button primary">{t("Khám phá dự án")+" "}<ArrowRight size={17} aria-hidden="true"/></Link>
            <Link href="/about" className="portfolio-button secondary"><UserRound size={17} aria-hidden="true"/>{" "+t("Giới thiệu")}</Link>
            <CvMenu />
          </div>
        </div>
        <div className="hero-art">
          <div className="avatar-halo" aria-hidden="true"/>
          <div className="orbit orbit-one" aria-hidden="true"><i/></div>
          <div className="orbit orbit-two" aria-hidden="true"><i/></div>
          <div className="portrait-frame"><div className="portrait-inner"><Image src="/avatar.webp" alt={t("Vũ Thị Thanh Thảo")} fill sizes="(max-width: 600px) 230px, (max-width: 900px) 300px, 360px" preload className="portrait-image"/></div></div>
          <span className="art-star star-one" aria-hidden="true">✦</span><span className="art-star star-two" aria-hidden="true">✧</span><span className="art-star star-three" aria-hidden="true">✦</span>
          <RobotMascot/>
        </div>
      </section>
      <div className="portfolio-info">
        <div><GraduationCap aria-hidden="true"/><span><strong>HCMUS</strong><small>{t("Vật lý Tin học")}</small></span></div>
        <div><BrainCircuit aria-hidden="true"/><span><strong>Robotics &amp; AI</strong><small>{t("Định hướng nghiên cứu")}</small></span></div>
        <div><MapPin aria-hidden="true"/><span><strong>{t("TP. Hồ Chí Minh")}</strong><small>{t("Việt Nam")}</small></span></div>
      </div>
      <section className="portfolio-section" id="interests">
        <div className="section-heading"><div><span className="section-kicker">RESEARCH &amp; TECHNOLOGY</span><h2><Sparkles aria-hidden="true"/>{" "+t("Lĩnh vực quan tâm")}</h2></div><Link className="home-section-link" href="/skills">{t("Xem tất cả kỹ năng")}<ArrowRight size={17} aria-hidden="true"/></Link></div>
        <div className="interest-grid">{interests.map(({title,text,icon:Icon})=><article className="interest-card" key={title}><div className="interest-icon"><Icon size={26} aria-hidden="true"/></div><h3>{title}</h3><p>{t(text)}</p></article>)}</div>
      </section>
      <section className="portfolio-section">
        <div className="section-heading"><div><span className="section-kicker">SELECTED WORK</span><h2>{t("Dự án nổi bật")}</h2></div><Link className="home-section-link" href="/projects">{t("Xem tất cả dự án")}<ArrowRight size={17} aria-hidden="true"/></Link></div>
        <div className="featured-grid">
          {featured.map((project, index) => {
            const Icon = featuredIcons[index] ?? Code2;
            return (
              <Link href={`/projects/${project.slug}`} className="featured-card" key={project.slug}>
                <div className="project-art" data-project={project.slug}>
                  <div className="project-orbit"/>
                  <Icon size={52} strokeWidth={1.4} aria-hidden="true"/>
                  <ArrowUpRight className="project-decoration" size={20} aria-hidden="true"/>
                </div>
                <div className="project-copy">
                  <span className="project-tag">{project.tags[0]}</span>
                  <h3>{t(project.title)}</h3>
                  <p>{t(project.description)}</p>
                  <span className="home-project-more">{t("Xem chi tiết")}<ArrowRight size={16} aria-hidden="true"/></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="home-contact" aria-labelledby="home-contact-title">
        <div>
          <span className="section-kicker">CONTACT &amp; CONNECTION</span>
          <h2 id="home-contact-title">{vi ? 'Cùng kết nối' : 'Let’s connect'}</h2>
          <p>{vi ? 'Trao đổi về học tập, nghiên cứu và phát triển dự án.' : 'Get in touch about coursework, research and project development.'}</p>
        </div>
        <Link href="/contact" className="portfolio-button primary"><Mail size={18} aria-hidden="true"/>{t("Liên hệ")}</Link>
      </section>
    </main>
  );
}
