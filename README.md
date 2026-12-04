# Portfolio – Next.js

Website portfolio cá nhân của Vũ Thị Thanh Thảo, sinh viên chuyên ngành Vật lý Tin học, Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM.

Dự án được phát triển từ bài thực hành tuần 7 của học phần Phát triển ứng dụng web, sử dụng Next.js App Router và TypeScript. Website Next.js được xây dựng độc lập với phiên bản Portfolio React/Vite.

- Website: https://vttt-portfolio-nextjs.vercel.app/
- GitHub: https://github.com/25thang9/portfolio-nextjs

## Công nghệ sử dụng

- Next.js (App Router), React, TypeScript
- Tailwind CSS, CSS Modules, shadcn/ui
- Lucide React, next-themes, next/image, next/font
- GitHub REST API, Formspree
- Git, GitHub và Vercel

## Chức năng

- Trang chủ với hiệu ứng Typewriter, robot tương tác và nút xem/tải CV song ngữ.
- Trang giới thiệu, học vấn, học bổng, danh hiệu và thư viện minh chứng.
- Trang kỹ năng với tìm kiếm và lọc theo nhóm công nghệ.
- Danh sách dự án có tìm kiếm, lọc, sắp xếp và lưu yêu thích bằng localStorage.
- Trang chi tiết dự án sử dụng Dynamic Route, có liên kết mã nguồn, demo (nếu có) và chia sẻ đường dẫn.
- Trang GitHub lấy dữ liệu repository công khai phía server, có cache revalidation và danh sách dự phòng khi API không khả dụng.
- Trang liên hệ sử dụng Server Action để kiểm tra dữ liệu và gửi tin nhắn qua Formspree.
- Chuyển đổi tiếng Việt/tiếng Anh, lưu lựa chọn bằng cookie.
- Light/Dark Mode, giao diện responsive và tìm kiếm nhanh bằng Ctrl+K/Cmd+K hoặc nút tìm kiếm trên Navbar.
- Metadata, favicon VTTT, Open Graph, sitemap, robots.txt và trang không tìm thấy tùy chỉnh.

## Cấu trúc chính

```text
app/
  layout.tsx              Root layout và metadata
  page.tsx                Trang chủ
  about/page.tsx          Giới thiệu, học vấn, thành tích
  skills/page.tsx         Kỹ năng và công nghệ
  projects/page.tsx       Danh sách dự án
  projects/[slug]/page.tsx  Chi tiết dự án
  github/page.tsx         Repository GitHub
  contact/page.tsx        Liên hệ
  actions/                Server Actions
  not-found.tsx           Trang không tìm thấy
  sitemap.ts              Sitemap
  robots.ts               Robots.txt
components/               Các component dùng lại và giao diện tương tác
components/ui/            Các component shadcn/ui
lib/                      Dữ liệu, kiểu dữ liệu và hàm hỗ trợ
public/                   Ảnh, CV PDF và tài nguyên tĩnh
```

## Chạy trên máy cá nhân

Cài Node.js và npm tương thích với phiên bản Next.js trong `package.json`, sau đó chạy:

```bash
git clone https://github.com/25thang9/portfolio-nextjs.git
cd portfolio-nextjs
npm ci
npm run dev
```

Mở http://localhost:3000 để xem website. Trên Windows PowerShell, có thể sử dụng `npm.cmd` và `npx.cmd` nếu gặp lỗi execution policy.

GitHub API sử dụng dữ liệu công khai; chức năng liên hệ sử dụng endpoint Formspree đã cấu hình trong `app/actions/contact.ts`. Cần kết nối mạng để sử dụng hai dịch vụ này.

## Kiểm tra và chạy bản production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Kiến trúc Next.js

Dự án sử dụng file-based routing của App Router. Root layout chia sẻ Navbar, Footer và các provider giữa các trang. Server Components xử lý nội dung trang và truy xuất dữ liệu phù hợp; Client Components xử lý tương tác như bộ lọc, yêu thích, dialog và tìm kiếm nhanh. Server Actions xử lý chuyển ngôn ngữ và biểu mẫu liên hệ.

## Tác giả

Vũ Thị Thanh Thảo – Vật lý Tin học, Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM.

GitHub: https://github.com/25thang9
