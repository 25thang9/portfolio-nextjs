import { getLocale } from '@/lib/locale';
import { translator } from '@/lib/i18n';
import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import SkillsExplorer from '@/components/SkillsExplorer';
import { skillGroups } from '@/lib/skills';
import styles from './Skills.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLocale());
  return {
    title: t("Kỹ năng & Công nghệ | Vũ Thị Thanh Thảo"),
    description: t("Các kỹ năng và công nghệ trong lập trình, AI, robotics, mô phỏng, hệ thống nhúng và phát triển web."),
  };
}

export default async function SkillsPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const initialQuery = (typeof q === 'string' ? q : q?.[0] ?? '').slice(0, 100);
  const locale = await getLocale();
  const t = translator(locale);
  return (
    <main className={`portfolio-home ${styles.page}`}>
      <header className={styles.heading}>
        <span className="hero-kicker"><Sparkles size={14} aria-hidden="true" /> SKILLS &amp; TECHNOLOGY</span>
        <h1>{t("Kỹ năng")+" "}<span>{t("& Công nghệ")}</span></h1>
        <p>{t("Các công nghệ và kiến thức mình đã tiếp cận trong quá trình học tập, nghiên cứu và phát triển dự án.")}</p>
      </header>
      <SkillsExplorer key={initialQuery} groups={skillGroups} initialQuery={initialQuery} />
    </main>
  );
}
