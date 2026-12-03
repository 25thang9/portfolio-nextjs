import type { Metadata } from 'next';
import { FolderCode } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/projects';
import styles from './Projects.module.css';

export const metadata: Metadata = {
  title: 'Dự án | Vũ Thị Thanh Thảo',
  description: 'Các dự án cá nhân về robotics, trí tuệ nhân tạo, tự động hóa và phát triển phần mềm.',
};

export default function ProjectsPage() {
  return (
    <main className="portfolio-home">
      <header className={styles.heading}>
        <span className="hero-kicker"><FolderCode size={15} aria-hidden="true" /> PROJECTS &amp; DEVELOPMENT</span>
        <h1>Dự án <span>cá nhân</span></h1>
        <p>Các dự án trong quá trình học tập, nghiên cứu và phát triển phần mềm.</p>
      </header>
      <div className={styles.grid}>
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </main>
  );
}
