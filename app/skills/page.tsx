import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import SkillsExplorer from '@/components/SkillsExplorer';
import { skillGroups } from '@/lib/skills';
import styles from './Skills.module.css';

export const metadata: Metadata = {
  title: 'Kỹ năng & Công nghệ | Vũ Thị Thanh Thảo',
  description: 'Các kỹ năng và công nghệ trong lập trình, AI, robotics, mô phỏng, hệ thống nhúng và phát triển web.',
};

export default function SkillsPage() {
  return (
    <main className={`portfolio-home ${styles.page}`}>
      <header className={styles.heading}>
        <span className="hero-kicker"><Sparkles size={14} aria-hidden="true" /> SKILLS &amp; TECHNOLOGY</span>
        <h1>Kỹ năng <span>&amp; Công nghệ</span></h1>
        <p>Các công nghệ và kiến thức mình đã tiếp cận trong quá trình học tập, nghiên cứu và phát triển dự án.</p>
      </header>
      <SkillsExplorer groups={skillGroups} />
    </main>
  );
}
