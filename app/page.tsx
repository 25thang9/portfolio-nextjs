import Image from 'next/image';
import Link from 'next/link';
import RobotMascot from '@/components/RobotMascot';
import Typewriter from '@/components/Typewriter';
import { ArrowRight, ArrowUpRight, Bot, BrainCircuit, Code2, Cpu, GraduationCap, MapPin, Sparkles, UserRound } from 'lucide-react';

const interests = [
  { title: 'Robotics', text: 'Điều khiển thông minh & động học robot', icon: Bot },
  { title: 'Artificial Intelligence', text: 'Machine Learning & Reinforcement Learning', icon: BrainCircuit },
  { title: 'Embedded Systems', text: 'ESP32, mô phỏng & hệ thống nhúng', icon: Cpu },
  { title: 'Software Development', text: 'Python, C/C++, React & Next.js', icon: Code2 },
];

const featured = [
  { title: 'Robot bốn chân 12-DOF', text: 'Mô phỏng và phát triển robot bốn chân 12 bậc tự do.', tag: 'Robotics', icon: Bot },
  { title: 'Điều khiển chân robot 3-DOF', text: 'Điều khiển chuyển động chân robot bằng reinforcement learning.', tag: 'AI / RL', icon: BrainCircuit },
  { title: 'Portfolio cá nhân', text: 'Website giới thiệu bản thân, kỹ năng và dự án cá nhân.', tag: 'Web', icon: Code2 },
];

export default function HomePage() {
  return (
    <main className="portfolio-home">
      <section className="portfolio-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker"><Sparkles size={14} aria-hidden="true"/> PHYSICS INFORMATICS</span>
          <p className="hero-greeting">Xin chào, mình là</p>
          <h1 id="hero-title">Vũ Thị <span>Thanh Thảo</span></h1>
          <div className="hero-role"><span className="role-dot" aria-hidden="true"/><Typewriter/></div>
          <p className="hero-description">Mình là sinh viên năm cuối chuyên ngành Vật lý Tin học, định hướng nghiên cứu Robotics, Trí tuệ nhân tạo, Học máy và Học tăng cường. Mình quan tâm đến các ứng dụng điều khiển thông minh, mô phỏng, hệ thống nhúng và phát triển phần mềm, hướng đến việc kết hợp các thuật toán AI với hệ thống robot trong thực tế.</p>
          <div className="hero-actions">
            <Link href="/projects" className="portfolio-button primary">Khám phá dự án <ArrowRight size={17} aria-hidden="true"/></Link>
            <Link href="/about" className="portfolio-button secondary"><UserRound size={17} aria-hidden="true"/> Giới thiệu</Link>
          </div>
        </div>
        <div className="hero-art">
          <div className="avatar-halo" aria-hidden="true"/>
          <div className="orbit orbit-one" aria-hidden="true"><i/></div>
          <div className="orbit orbit-two" aria-hidden="true"><i/></div>
          <div className="portrait-frame"><div className="portrait-inner"><Image src="/avatar.webp" alt="Vũ Thị Thanh Thảo" fill sizes="(max-width: 600px) 230px, (max-width: 900px) 300px, 360px" preload className="portrait-image"/></div></div>
          <span className="art-star star-one" aria-hidden="true">✦</span><span className="art-star star-two" aria-hidden="true">✧</span><span className="art-star star-three" aria-hidden="true">✦</span>
          <RobotMascot/>
        </div>
      </section>
      <div className="portfolio-info">
        <div><GraduationCap aria-hidden="true"/><span><strong>HCMUS</strong><small>Vật lý Tin học</small></span></div>
        <div><BrainCircuit aria-hidden="true"/><span><strong>Robotics &amp; AI</strong><small>Định hướng nghiên cứu</small></span></div>
        <div><MapPin aria-hidden="true"/><span><strong>TP. Hồ Chí Minh</strong><small>Việt Nam</small></span></div>
      </div>
      <section className="portfolio-section" id="interests">
        <div className="section-heading"><div><span className="section-kicker">RESEARCH &amp; TECHNOLOGY</span><h2><Sparkles aria-hidden="true"/> Lĩnh vực quan tâm</h2></div></div>
        <div className="interest-grid">{interests.map(({title,text,icon:Icon})=><article className="interest-card" key={title}><div className="interest-icon"><Icon size={26} aria-hidden="true"/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="portfolio-section">
        <div className="section-heading"><div><span className="section-kicker">SELECTED WORK</span><h2>Dự án nổi bật</h2></div></div>
        <div className="featured-grid">{featured.map(({title,text,tag,icon:Icon})=><article className="featured-card" key={title}><div className="project-art"><div className="project-orbit"/><Icon size={58} strokeWidth={1.2} aria-hidden="true"/><ArrowUpRight className="project-decoration" size={20} aria-hidden="true"/></div><div className="project-copy"><span className="project-tag">{tag}</span><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>
    </main>
  );
}
