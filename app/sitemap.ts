import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', '/skills', '/projects', '/github', '/contact',
    ...projects.map((project) => `/projects/${project.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
