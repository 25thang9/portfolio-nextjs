'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { useState, useSyncExternalStore } from 'react';
import { Heart, Search, X, SlidersHorizontal, FolderSearch } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { categoryLabels, type Project, type ProjectCategory } from '@/lib/projects';
import { getFavoritesSnapshot, getServerFavoritesSnapshot, subscribeFavorites, parseFavorites, toggleFavorite } from '@/lib/project-favorites';
import styles from '@/app/projects/Projects.module.css';

type Filter = 'all' | ProjectCategory;
type Sort = 'default' | 'asc' | 'desc';
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'robotics', label: 'Robotics' },
  { value: 'ai', label: 'AI / ML' },
  { value: 'automation', label: 'Automation' },
  { value: 'software', label: 'Software' },
  { value: 'web', label: 'Web' },
];

function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
}

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('default');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const rawFavorites = useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getServerFavoritesSnapshot);
  const favorites = parseFavorites(rawFavorites);
  const tokens = normalize(query).trim().split(/\s+/).filter(Boolean);
  const visible = projects.filter((project) => {
    if (filter !== 'all' && project.category !== filter) return false;
    if (onlyFavorites && !favorites.includes(project.slug)) return false;
    const text = normalize([project.title, project.description, categoryLabels[project.category], ...project.tags, ...project.details, t(project.title), t(project.description), ...project.details.map(t)].join(' '));
    return tokens.every((token) => text.includes(token));
  });
  if (sort !== 'default') {
    visible.sort((a, b) => (sort === 'asc' ? 1 : -1) * t(a.title).localeCompare(t(b.title), locale, { sensitivity: 'base' }));
  }

  function reset() {
    setQuery('');
    setFilter('all');
    setSort('default');
    setOnlyFavorites(false);
  }

  return (
    <section aria-label={t("Khám phá dự án")}>
      <div className={styles.explorer}>
        <div className={styles.searchRow}>
          <div className={styles.searchField}>
            <Search size={19} aria-hidden="true" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("Tìm kiếm dự án, công nghệ...")} aria-label={t("Tìm kiếm dự án")} />
            {query && <button type="button" onClick={() => setQuery('')} aria-label={t("Xóa từ khóa")}><X size={17} /></button>}
          </div>
          <label className={styles.sortField}>
            <SlidersHorizontal size={18} aria-hidden="true" />
            <select value={sort} onChange={(event) => setSort(event.target.value as Sort)} aria-label={t("Sắp xếp dự án")}>
              <option value="default">{t("Mặc định")}</option>
              <option value="asc">{t("Tên A–Z")}</option>
              <option value="desc">{t("Tên Z–A")}</option>
            </select>
          </label>
          <button type="button" className={styles.resetButton} onClick={reset}>{t("Đặt lại")}</button>
        </div>
        <div className={styles.filterRow} aria-label={t("Lọc dự án")}>
          {filters.filter((item) => item.value === 'all' || projects.some((project) => project.category === item.value)).map((item) => (
            <button type="button" key={item.value} className={styles.filterButton} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{t(item.label)}</button>
          ))}
          <button type="button" className={`${styles.filterButton} ${styles.favoriteFilter}`} aria-pressed={onlyFavorites} onClick={() => setOnlyFavorites((value) => !value)}>
            <Heart size={17} fill={onlyFavorites ? 'currentColor' : 'none'} aria-hidden="true" />{" "+t("Yêu thích")}</button>
        </div>
      </div>
      <p className={styles.srOnly} role="status">{visible.length}{" "+t("dự án phù hợp")}</p>
      {visible.length ? (
        <div className={styles.grid}>
          {visible.map((project) => {
            const saved = favorites.includes(project.slug);
            return (
              <div key={project.slug} className={styles.cardWrap}>
                <ProjectCard project={project} />
                <button type="button" className={styles.favoriteButton} aria-pressed={saved} aria-label={`${saved ? t("Bỏ yêu thích") : t("Thêm yêu thích")}: ${t(project.title)}`} title={saved ? t("Bỏ yêu thích") : t("Thêm yêu thích")} onClick={() => toggleFavorite(project.slug)}>
                  <Heart size={21} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <FolderSearch size={38} strokeWidth={1.5} aria-hidden="true" />
          <h2>{t("Không tìm thấy dự án phù hợp")}</h2>
          <p>{onlyFavorites ? t("Thử bỏ bộ lọc yêu thích hoặc thay đổi từ khóa.") : t("Thử một từ khóa khác hoặc đặt lại bộ lọc.")}</p>
          <button type="button" className={styles.resetButton} onClick={reset}>{t("Xem tất cả dự án")}</button>
        </div>
      )}
    </section>
  );
}
