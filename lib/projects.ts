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
    "slug": "portfolio",
    "title": "Portfolio cá nhân",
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
    "slug": "machine-cycle-time",
    "title": "Machine Sequence & Cycle Time Tool",
    "description": "Công cụ quản lý sequence và cycle time của máy.",
    "category": "automation",
    "tags": [
      "Python",
      "PySide6",
      "SQLite"
    ],
    "details": [
      "Tính toán thời gian chu kỳ hoạt động của máy.",
      "Trình bày biểu đồ thời gian và hỗ trợ xác định điểm nghẽn trong chu trình."
    ]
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
  },
  {
    "slug": "pet-management",
    "title": "Pet Management System",
    "description": "Chương trình quản lý thông tin thú cưng.",
    "category": "software",
    "tags": [
      "C++",
      "OOP"
    ],
    "details": [
      "Phát triển ứng dụng console quản lý thông tin thú cưng bằng C++.",
      "Thực hiện theo nhóm 4 thành viên với kiến trúc mô-đun."
    ],
    "github": "https://github.com/25thang9/Pet-Management-System"
  },
  {
    "slug": "robot-leg-3dof",
    "title": "Điều khiển chân robot 3-DOF bằng Reinforcement Learning",
    "description": "Điều khiển chuyển động chân robot bằng reinforcement learning.",
    "category": "robotics",
    "tags": [
      "MATLAB",
      "Simulink",
      "Simscape Multibody",
      "Reinforcement Learning",
      "TD3",
      "Robotics"
    ],
    "details": [
      "Mô phỏng chuyển động chân robot ba bậc tự do.",
      "Kết hợp bộ tạo dáng đi cơ sở, điều khiển PD và bộ điều khiển residual TD3.",
      "Huấn luyện trong điều kiện ma sát thay đổi và đánh giá khả năng điều khiển chuyển động."
    ]
  },
  {
    "slug": "quadruped-12dof",
    "title": "Robot bốn chân 12-DOF",
    "description": "Mô phỏng và phát triển robot bốn chân 12 bậc tự do.",
    "category": "robotics",
    "tags": [
      "Python",
      "Reinforcement Learning",
      "Robotics"
    ],
    "details": [
      "Mô phỏng và phát triển robot bốn chân với 12 bậc tự do."
    ]
  },
  {
    "slug": "rl-python",
    "title": "Mô phỏng Reinforcement Learning bằng Python",
    "description": "Thử nghiệm các thuật toán reinforcement learning bằng Python.",
    "category": "ai",
    "tags": [
      "Python",
      "Reinforcement Learning"
    ],
    "details": [
      "Thử nghiệm thuật toán học tăng cường trong môi trường mô phỏng bằng Python."
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
