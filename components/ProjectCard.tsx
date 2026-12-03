'use client';

import { useLanguage } from '@/components/LanguageProvider';
import Link from 'next/link';
import { ArrowRight, Bot, BrainCircuit, Code2, Globe, MonitorCog } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { categoryLabels, type Project } from '@/lib/projects';
import styles from '@/app/projects/Projects.module.css';

const icons = {
  robotics: Bot,
  ai: BrainCircuit,
  automation: MonitorCog,
  software: Code2,
  web: Globe,
};

export function ProjectArtwork({ category }: { category: Project['category'] }) {
  const Icon = icons[category];
  return (
    <div className={styles.art} data-category={category} aria-hidden="true">
      <div className={styles.orbit} />
      <div className={styles.orbitInner} />
      <Icon className={styles.artIcon} strokeWidth={1.4} />
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  return (
    <Card className={styles.card}>
      <Link href={`/projects/${project.slug}`} className={styles.cardLink}>
        <ProjectArtwork category={project.category} />
        <div className={styles.cardBody}>
          <span className={styles.category}>{categoryLabels[project.category]}</span>
          <h2>{t(project.title)}</h2>
          <p>{t(project.description)}</p>
          <ul className={styles.tags} aria-label={t("Công nghệ sử dụng")}>
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <span className={styles.more}>{t("Xem chi tiết")+" "}<ArrowRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </Card>
  );
}
