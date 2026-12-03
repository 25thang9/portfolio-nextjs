import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Code2, FolderCode, Sparkles } from 'lucide-react';
import { getSelectedRepositories, githubProfile, githubUsername } from '@/lib/github';
import styles from './Github.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLocale());
  return {
    title: t("GitHub | Vũ Thị Thanh Thảo"),
    description: t("Các repository và mã nguồn dự án nổi bật trên GitHub."),
  };
}

function formatDate(value: string | null, locale: 'vi' | 'en') {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }).format(date);
}

export default async function GithubPage() {
  const locale = await getLocale();
  const t = translator(locale);
  const entries = await getSelectedRepositories();
  const hasMissingData = entries.some(({ repository }) => !repository);

  return (
    <main className="portfolio-home">
      <header className={styles.heading}>
        <span className="hero-kicker"><Sparkles size={14} aria-hidden="true" /> GITHUB &amp; OPEN SOURCE</span>
        <h1>GitHub <span>{t("& Mã nguồn")}</span></h1>
        <p>{t("Các repository nổi bật trong quá trình học tập và phát triển dự án.")}</p>
      </header>

      <section className={styles.profile} aria-label={t("Tài khoản GitHub")}>
        <div className={styles.profileInfo}>
          <div className={styles.icon}><Code2 size={28} aria-hidden="true" /></div>
          <div>
            <h2>@{githubUsername}</h2>
            <p>{t("Khám phá mã nguồn và các dự án trên GitHub.")}</p>
          </div>
        </div>
        <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="portfolio-button primary">{t("Xem GitHub Profile")}</a>
      </section>

      {hasMissingData && (
        <p className={styles.notice} role="status">{t("Một số thông tin chưa tải được từ GitHub. Bạn vẫn có thể mở repository bằng liên kết bên dưới.")}</p>
      )}

      <section className={styles.grid} aria-label={t("Repository nổi bật")}>
        {entries.map(({ project, name, repository }) => {
          const updated = formatDate(repository?.pushed_at ?? null, locale);
          return (
            <article className={styles.card} key={project.slug}>
              <div className={styles.icon}><FolderCode size={26} aria-hidden="true" /></div>
              <h2>{name}</h2>
              <p>{t(project.description)}</p>
              <div className={styles.meta}>
                {repository ? (
                  <>
                    {repository.language && <span className={styles.language}><span aria-hidden="true" />{repository.language}</span>}
                    {updated && <span>{t("Cập nhật mã nguồn:")+" "}{updated}</span>}
                    {!repository.language && !updated && <span>{t("Chưa có thông tin bổ sung")}</span>}
                  </>
                ) : (
                  <span>{t("Chưa tải được thông tin GitHub")}</span>
                )}
              </div>
              <div className={styles.actions}>
                <a className={styles.repoLink} href={project.github} target="_blank" rel="noopener noreferrer">{t("Xem mã nguồn")}</a>
                <Link className={styles.detailLink} href={`/projects/${project.slug}`}>{t("Chi tiết dự án")}</Link>
              </div>
            </article>
          );
        })}
      </section>
      {entries.length === 0 && <p className={styles.notice}>{t("Chưa có repository được chọn.")}</p>}
      <p className={styles.note}>{t("Thông tin ngôn ngữ và ngày cập nhật lấy từ GitHub REST API, được lưu cache để hạn chế số lần gọi API.")}</p>
    </main>
  );
}
