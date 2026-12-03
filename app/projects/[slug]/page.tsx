
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  GitBranch,
  Globe,
  Layers,
} from 'lucide-react';

import ProjectShareButton from '@/components/ProjectShareButton';
import { ProjectArtwork } from '@/components/ProjectCard';
import {
  categoryLabels,
  getProject,
  projects,
} from '@/lib/projects';

import styles from '../Projects.module.css';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  return project
    ? {
        title: `${project.title} | Vũ Thị Thanh Thảo`,
        description: project.description,
      }
    : {
        title: 'Không tìm thấy dự án',
      };
}

export default async function ProjectPage({
  params,
}: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex(
    (item) => item.slug === slug
  );

  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <main className="portfolio-home">
      <nav
        className={styles.breadcrumb}
        aria-label="Đường dẫn trang"
      >
        <Link href="/projects">
          <ArrowLeft size={17} aria-hidden="true" />
          Tất cả dự án
        </Link>
      </nav>

      <article className={styles.detail}>
        <ProjectArtwork category={project.category} />

        <div className={styles.detailBody}>
          <span className={styles.category}>
            {categoryLabels[project.category]}
          </span>

          <h1>{project.title}</h1>

          <p className={styles.intro}>
            {project.description}
          </p>

          <div className={styles.actions}>
            {project.github && (
              <a
                className="portfolio-button primary"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitBranch
                  size={19}
                  aria-hidden="true"
                />
                GitHub
              </a>
            )}

            {project.demo && (
              <a
                className="portfolio-button secondary"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe
                  size={19}
                  aria-hidden="true"
                />
                Xem website
              </a>
            )}

            <ProjectShareButton />
          </div>

          <section className={styles.detailSection}>
            <h2>
              <Layers size={22} aria-hidden="true" />
              Nội dung thực hiện
            </h2>

            <ul className={styles.detailsList}>
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>

          <section className={styles.detailSection}>
            <h2>
              <Code2 size={22} aria-hidden="true" />
              Công nghệ sử dụng
            </h2>

            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <nav
        className={styles.projectNav}
        aria-label="Điều hướng giữa các dự án"
      >
        {previous ? (
          <Link href={`/projects/${previous.slug}`}>
            <ArrowLeft
              size={20}
              aria-hidden="true"
            />

            <span>
              <small>Dự án trước</small>
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {next ? (
          <Link href={`/projects/${next.slug}`}>
            <span>
              <small>Dự án tiếp theo</small>
              {next.title}
            </span>

            <ArrowRight
              size={20}
              aria-hidden="true"
            />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
