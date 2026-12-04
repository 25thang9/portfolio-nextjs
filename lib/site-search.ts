import { projects } from './projects';
import { skillGroups } from './skills';

export type SearchItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  kind: 'page' | 'skill' | 'project';
  keywords: string;
};

type Translate = (text: string) => string;

export function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
}

export function buildSearchItems(t: Translate): SearchItem[] {
  const pages = [
    { title: 'Trang chủ', href: '/', keywords: 'home portfolio cv tải cv download resume' },
    { title: 'Giới thiệu', href: '/about', keywords: 'about profile bản thân physics informatics vật lý tin học' },
    { title: 'Hành trình học vấn', href: '/about#education-title', keywords: 'education university hcmus trường thpt trấn biên cử nhân tài năng' },
    { title: 'Dấu ấn sinh viên', href: '/about#achievement-heading', keywords: 'achievements honors scholarships học bổng danh hiệu sinh viên 5 tốt ICEBA chứng nhận' },
    { title: 'Kỹ năng', href: '/skills', keywords: 'skills technology công nghệ lập trình' },
    { title: 'Dự án', href: '/projects', keywords: 'projects development favorites yêu thích' },
    { title: 'GitHub', href: '/github', keywords: 'repositories source code mã nguồn 25thang9' },
    { title: 'Liên hệ', href: '/contact', keywords: 'contact email message gửi tin nhắn linkedin' },
  ];
  return [
    ...pages.map((page): SearchItem => ({ ...page, id: `page-${page.href}`, title: t(page.title), description: '', kind: 'page', keywords: `${page.title} ${page.keywords}` })),
    ...projects.map((project): SearchItem => ({
      id: `project-${project.slug}`, title: t(project.title), description: t(project.description),
      href: `/projects/${project.slug}`, kind: 'project',
      keywords: `${project.title} ${project.slug} ${project.description} ${project.tags.join(' ')} ${project.details.join(' ')} ${project.details.map(t).join(' ')}`,
    })),
    ...skillGroups.flatMap((group) => group.skills.map((skill): SearchItem => ({
      id: `skill-${group.id}-${skill}`, title: skill, description: group.title,
      href: `/skills?q=${encodeURIComponent(skill)}`, kind: 'skill',
      keywords: `${group.title} ${group.filterLabel} ${group.description} ${t(group.description)}`,
    }))),
  ];
}

export function searchItems(items: SearchItem[], query: string) {
  const term = normalizeSearch(query);
  if (!term) return items.filter((item) => item.kind === 'page');
  const words = term.split(/\s+/);
  return items.map((item, index) => {
    const title = normalizeSearch(item.title);
    const haystack = normalizeSearch(`${item.title} ${item.description} ${item.keywords}`);
    const matches = words.every((word) => haystack.includes(word));
    const score = title === term ? 4 : title.startsWith(term) ? 3 : title.includes(term) ? 2 : 1;
    return { item, index, matches, score };
  }).filter((result) => result.matches)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((result) => result.item);
}
