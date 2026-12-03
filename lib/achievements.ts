export type Evidence = { year: string; src: string; kind: "certificate" | "email"; width: number; height: number };
export type Achievement = { title: string; summary: string; evidence: Evidence[] };
export type AchievementGroup = { id: "scholarships" | "honors" | "conference"; title: string; items: Achievement[] };

export const achievementGroups: AchievementGroup[] = [
  {
    "id": "scholarships",
    "title": "Học bổng",
    "items": [
      {
        "title": "Học bổng Cử nhân tài năng",
        "summary": "3 năm liên tiếp",
        "evidence": [
          {
            "year": "2024",
            "src": "/certificates/talented-2024.webp",
            "kind": "email",
            "width": 1325,
            "height": 375
          },
          {
            "year": "2025",
            "src": "/certificates/talented-2025.webp",
            "kind": "email",
            "width": 1163,
            "height": 322
          },
          {
            "year": "HK1 · 2026–2027",
            "src": "/certificates/talented-2026.webp",
            "kind": "email",
            "width": 1367,
            "height": 304
          }
        ]
      },
      {
        "title": "Học bổng khuyến khích học tập",
        "summary": "2 lần",
        "evidence": [
          {
            "year": "HK1 · 2023–2024",
            "src": "/certificates/academic-2023-2024.webp",
            "kind": "email",
            "width": 1183,
            "height": 387
          },
          {
            "year": "HK2 · 2025–2026",
            "src": "/certificates/academic-2025-2026.webp",
            "kind": "email",
            "width": 1227,
            "height": 427
          }
        ]
      },
      {
        "title": "Học bổng Tân sinh viên 07 ngành khó tuyển",
        "summary": "2023",
        "evidence": [
          {
            "year": "2023",
            "src": "/certificates/freshman-2023.webp",
            "kind": "email",
            "width": 1331,
            "height": 375
          }
        ]
      },
      {
        "title": "Học bổng Khoa Vật lý – Vật lý kỹ thuật",
        "summary": "2026",
        "evidence": [
          {
            "year": "2026",
            "src": "/certificates/faculty-scholarship-2026.webp",
            "kind": "email",
            "width": 979,
            "height": 435
          }
        ]
      }
    ]
  },
  {
    "id": "honors",
    "title": "Danh hiệu & Hoạt động sinh viên",
    "items": [
      {
        "title": "Sinh viên 5 tốt cấp Trường",
        "summary": "3 năm liên tiếp",
        "evidence": [
          {
            "year": "2023–2024",
            "src": "/certificates/university-2023.webp",
            "kind": "certificate",
            "width": 1208,
            "height": 839
          },
          {
            "year": "2024–2025",
            "src": "/certificates/university-2024.webp",
            "kind": "certificate",
            "width": 1234,
            "height": 820
          },
          {
            "year": "2025–2026",
            "src": "/certificates/university-2025.webp",
            "kind": "email",
            "width": 1018,
            "height": 439
          }
        ]
      },
      {
        "title": "Sinh viên 5 tốt cấp Khoa",
        "summary": "3 năm liên tiếp",
        "evidence": [
          {
            "year": "2023–2024",
            "src": "/certificates/faculty-2023.webp",
            "kind": "certificate",
            "width": 1141,
            "height": 761
          },
          {
            "year": "2024–2025",
            "src": "/certificates/faculty-2024.webp",
            "kind": "certificate",
            "width": 1077,
            "height": 731
          },
          {
            "year": "2025–2026",
            "src": "/certificates/faculty-2025.webp",
            "kind": "email",
            "width": 1050,
            "height": 448
          }
        ]
      },
      {
        "title": "Sinh viên 5 tốt mảng Đạo đức",
        "summary": "2 năm liên tiếp",
        "evidence": [
          {
            "year": "2023–2024",
            "src": "/certificates/ethics-2023.webp",
            "kind": "certificate",
            "width": 1170,
            "height": 749
          },
          {
            "year": "2024–2025",
            "src": "/certificates/ethics-2024.webp",
            "kind": "certificate",
            "width": 1028,
            "height": 728
          }
        ]
      },
      {
        "title": "Ban cán sự xuất sắc",
        "summary": "3 năm liên tiếp",
        "evidence": [
          {
            "year": "2023–2024",
            "src": "/certificates/class-2023.webp",
            "kind": "certificate",
            "width": 1099,
            "height": 770
          },
          {
            "year": "2024–2025",
            "src": "/certificates/class-2024.webp",
            "kind": "certificate",
            "width": 1108,
            "height": 726
          },
          {
            "year": "2025–2026",
            "src": "/certificates/class-2025.webp",
            "kind": "email",
            "width": 971,
            "height": 405
          }
        ]
      },
      {
        "title": "Thanh niên tiên tiến làm theo lời Bác",
        "summary": "2025 · Cấp Trường, cá nhân có thành tích đặc biệt",
        "evidence": [
          {
            "year": "2025",
            "src": "/certificates/youth-2025.webp",
            "kind": "certificate",
            "width": 1600,
            "height": 1200
          }
        ]
      }
    ]
  },
  {
    "id": "conference",
    "title": "Hội nghị quốc tế",
    "items": [
      {
        "title": "ICEBA 2026 – Oral Presentation",
        "summary": "2026",
        "evidence": [
          {
            "year": "2026",
            "src": "/certificates/iceba-2026.webp",
            "kind": "certificate",
            "width": 1600,
            "height": 1200
          }
        ]
      }
    ]
  }
];
