import Link from 'next/link';
import { projects } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dự án</h1>
      <TagFilter tags={tags} />
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.slug}>
            <CardHeader>
              <CardTitle>
                <Link href={`/projects/${p.slug}`}>{p.title}</Link>
              </CardTitle>
            </CardHeader>
            <CardContent>{p.description}</CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
