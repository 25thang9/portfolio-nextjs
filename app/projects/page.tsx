import type { Metadata } from 'next';
import { FolderCode } from 'lucide-react';
import ProjectExplorer from '@/components/ProjectExplorer';
import { projects } from '@/lib/projects';
import styles from './Projects.module.css';

export const metadata: Metadata = {
  title: 'Dự án | Vũ Thị Thanh Thảo',
  description: 'Các dự án học tập và phát triển phần mềm có mã nguồn công khai.',
};

export default function ProjectsPage() {
  return (
    <main className="portfolio-home">
      <header className={styles.heading}>
        <span className="hero-kicker"><FolderCode size={15} aria-hidden="true" /> PROJECTS &amp; DEVELOPMENT</span>
        <h1>Dự án <span>nổi bật</span></h1>
        <p>Các dự án cá nhân và dự án nhóm trong quá trình học tập, phát triển phần mềm.</p>
      </header>
      <ProjectExplorer projects={projects} />
    </main>
  );
}
