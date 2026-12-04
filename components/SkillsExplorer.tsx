'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { useMemo, useState } from 'react';
import { Bot, BrainCircuit, CircuitBoard, Code2, Cpu, Globe, Layers, Search, X, type LucideIcon } from 'lucide-react';
import type { SkillGroup } from '@/lib/skills';
import styles from '@/app/skills/Skills.module.css';

const icons: Record<string, LucideIcon> = {
  code: Code2,
  brain: BrainCircuit,
  robot: Bot,
  simulation: CircuitBoard,
  chip: Cpu,
  web: Globe,
};

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
}

export default function SkillsExplorer({ groups, initialQuery = '' }: { groups: SkillGroup[]; initialQuery?: string }) {
  const { t } = useLanguage();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const term = normalize(query);
    return groups
      .filter((group) => category === 'all' || group.id === category)
      .map((group) => {
        const groupMatch = normalize(`${group.title} ${group.filterLabel} ${group.description} ${t(group.description)}`).includes(term);
        const skills = groupMatch ? group.skills : group.skills.filter((skill) => normalize(skill).includes(term));
        return { ...group, skills };
      })
      .filter((group) => group.skills.length > 0);
  }, [groups, category, query, t]);

  function reset() {
    setCategory('all');
    setQuery('');
  }

  return (
    <>
      <section className={styles.toolbar} aria-label={t("Tìm kiếm và lọc kỹ năng")}>
        <div className={styles.searchRow}>
          <div className={styles.searchBox}>
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              aria-label={t("Tìm kiếm kỹ năng")}
              placeholder={t("Tìm kiếm kỹ năng...")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && <button type="button" className={styles.clear} aria-label={t("Xóa từ khóa")} onClick={() => setQuery('')}><X size={18} aria-hidden="true" /></button>}
          </div>
          <button type="button" className={styles.reset} onClick={reset} disabled={category === 'all' && !query}>{t("Đặt lại")}</button>
        </div>
        <div className={styles.filters} role="group" aria-label={t("Nhóm kỹ năng")}>
          <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}><Layers size={17} aria-hidden="true" />{" "+t("Tất cả")}</button>
          {groups.map((group) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <button key={group.id} type="button" aria-pressed={category === group.id} onClick={() => setCategory(group.id)}>
                <Icon size={17} aria-hidden="true" /> {group.filterLabel}
              </button>
            );
          })}
        </div>
      </section>
      <span className="sr-only" role="status">{filtered.length ? t("Danh sách công nghệ đã cập nhật.") : t("Không tìm thấy công nghệ phù hợp.")}</span>
      {filtered.length ? (
        <section className={styles.grid} aria-label={t("Danh sách kỹ năng")}>
          {filtered.map((group) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <article key={group.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <div className={styles.icon}><Icon size={28} strokeWidth={1.8} aria-hidden="true" /></div>
                </div>
                <h2>{group.title}</h2>
                <p>{t(group.description)}</p>
                <ul className={styles.tags}>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            );
          })}
        </section>
      ) : (
        <div className={styles.empty}>
          <Search size={36} aria-hidden="true" />
          <h2>{t("Không tìm thấy kỹ năng phù hợp")}</h2>
          <p>{t("Thử từ khóa khác hoặc đặt lại bộ lọc.")}</p>
          <button type="button" className="portfolio-button primary" onClick={reset}>{t("Xem tất cả kỹ năng")}</button>
        </div>
      )}
    </>
  );
}
