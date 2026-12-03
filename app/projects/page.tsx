import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import type { Metadata } from 'next';
import { FolderCode } from 'lucide-react';
import ProjectExplorer from '@/components/ProjectExplorer';
import { projects } from '@/lib/projects';
import styles from './Projects.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLocale());
  return {
    title: t("Dự án | Vũ Thị Thanh Thảo"),
    description: t("Các dự án học tập và phát triển phần mềm có mã nguồn công khai."),
  };
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = translator(locale);
  return (
    <main className="portfolio-home">
      <header className={styles.heading}>
        <span className="hero-kicker"><FolderCode size={15} aria-hidden="true" /> PROJECTS &amp; DEVELOPMENT</span>
        <h1>{locale === "vi" ? <>Dự án <span>nổi bật</span></> : <>Featured <span>Projects</span></>}</h1>
        <p>{t("Các dự án cá nhân và dự án nhóm trong quá trình học tập, phát triển phần mềm.")}</p>
      </header>
      <ProjectExplorer projects={projects} />
    </main>
  );
}
