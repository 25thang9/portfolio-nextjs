export type ProjectCategory = 'robotics' | 'ai' | 'automation' | 'software' | 'web';

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  details: string[];
  github?: string;
  demo?: string;
};

export const categoryLabels: Record<ProjectCategory, string> = {
  robotics: 'Robotics',
  ai: 'AI / Machine Learning',
  automation: 'Automation',
  software: 'Software Development',
  web: 'Web Development',
};

export const projects: Project[] = [
  {
    "slug": "capstone-flow",
    "title": "Capstone Flow",
    "description": "Đồ án nhóm xây dựng hệ thống quản lý và đăng ký đề tài đồ án giữa sinh viên và giảng viên.",
    "category": "web",
    "tags": [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    "details": [
      "Dự án nhóm trong học phần Phát triển ứng dụng web.",
      "Hỗ trợ tra cứu đề tài, đăng ký và theo dõi phản hồi từ giảng viên.",
      "Phân công phụ trách chức năng dành cho giảng viên."
    ],
    "github": "https://github.com/25thang9/capstone-flow",
    "demo": "https://capstone-flow.vercel.app/"
  },
  {
    "slug": "finance-planner",
    "title": "Finance Planner",
    "description": "Ứng dụng quản lý tài chính cá nhân, theo dõi thu chi, ngân sách và mục tiêu tiết kiệm.",
    "category": "web",
    "tags": [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
      "Recharts"
    ],
    "details": [
      "Quản lý giao dịch thu chi, thống kê và ngân sách.",
      "Theo dõi mục tiêu tiết kiệm, nhập và xuất CSV, quy đổi ngoại tệ.",
      "Hỗ trợ xác thực người dùng và chế độ sáng tối."
    ],
    "github": "https://github.com/25thang9/finance-planner",
    "demo": "https://finance-planner-25thang9.vercel.app/"
  },
  {
    "slug": "portfolio",
    "title": "Portfolio React",
    "description": "Website giới thiệu bản thân, kỹ năng và các dự án cá nhân.",
    "category": "web",
    "tags": [
      "React",
      "HTML",
      "CSS",
      "JavaScript",
      "Tailwind CSS"
    ],
    "details": [
      "Xây dựng website cá nhân với React và Vite.",
      "Phân nhóm kỹ năng, tìm kiếm và lọc dự án.",
      "Tích hợp GitHub API, giao diện sáng tối và chuyển đổi ngôn ngữ."
    ],
    "github": "https://github.com/25thang9/portfolio-react",
    "demo": "https://vttt-portfolio.vercel.app/"
  },
  {
    "slug": "cv",
    "title": "CV cá nhân",
    "description": "Website CV giới thiệu bản thân, kỹ năng, dự án và liên hệ.",
    "category": "web",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "details": [
      "Xây dựng website CV bằng HTML, CSS và JavaScript.",
      "Hiển thị thông tin giới thiệu, kỹ năng và danh sách dự án.",
      "Tích hợp tìm kiếm dự án và chuyển đổi giao diện sáng tối."
    ],
    "github": "https://github.com/25thang9/CV",
    "demo": "https://cv-25thang9.vercel.app/"
  },
  {
    "slug": "keyence-kv8000",
    "title": "KEYENCE KV-8000 Machine Monitoring System",
    "description": "Hệ thống theo dõi trạng thái máy và dữ liệu sản xuất.",
    "category": "automation",
    "tags": [
      "Python",
      "Django",
      "PostgreSQL"
    ],
    "details": [
      "Tham gia xây dựng nguyên mẫu thu thập dữ liệu PLC.",
      "Hiển thị dữ liệu trên dashboard web phục vụ theo dõi máy."
    ],
    "github": "https://github.com/25thang9/KV8000-Machine-Monitoring"
  },
  {
    "slug": "warehouse-management",
    "title": "Internal Warehouse Management System",
    "description": "Hệ thống quản lý kho nội bộ.",
    "category": "web",
    "tags": [
      "Python",
      "Django",
      "PostgreSQL"
    ],
    "details": [
      "Tham gia xây dựng nguyên mẫu hệ thống quản lý kho.",
      "Hỗ trợ phân quyền người dùng và tính năng mã vạch."
    ],
    "github": "https://github.com/25thang9/warehouse-management-system"
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
