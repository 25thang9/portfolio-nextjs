export default function ProjectsPage() {
  const titles = ['Portfolio cá nhân', 'Dashboard nhiệt độ'];
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dự án</h1>
      <ul className="mt-4 list-disc pl-5">
        {titles.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </main>
  );
}
