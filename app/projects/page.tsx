import Link from 'next/link';
import { projects } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dự án</h1>
      <TagFilter tags={tags} />
      <ul className="mt-4 list-disc pl-5">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
