import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Giới thiệu
      </h1>
      <Image
        src="/avatar.png"
        alt="Ảnh chân dung"
        width={160}
        height={160}
        className="mt-4 rounded-full"
      />
      <p className="mt-2">
        Mình là sinh viên Vật lý yêu thích web.
      </p>
    </main>
  );
}
