export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân',
    description: 'HTML, CSS, JS, React rồi Next.js.',
    tags: ['web'],
  },
  {
    slug: 'dashboard-nhiet-do',
    title: 'Dashboard nhiệt độ',
    description: 'Đọc cảm biến LM35 rồi vẽ biểu đồ theo thời gian.',
    tags: ['web', 'data'],
  },
  {
    slug: 'do-pho-quang-hoc',
    title: 'Đo phổ quang học',
    description: 'Xử lý dữ liệu đo bằng NumPy, xuất báo cáo PDF.',
    tags: ['data'],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
