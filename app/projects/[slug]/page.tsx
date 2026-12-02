import { notFound } from 'next/navigation';
import { getProject } from '@/lib/projects';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project?.title ?? 'Không tìm thấy',
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.title}</h1>
      <p className="mt-2">{project.description}</p>
    </main>
  );
}
