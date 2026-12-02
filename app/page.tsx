import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Xin chào, mình là sinh viên Vật lý
      </h1>
      <p className="mt-2">
        Trang này làm bằng Next.js – xem{' '}
        <Link href="/projects">danh sách dự án</Link>.
      </p>
    </main>
  );
}
