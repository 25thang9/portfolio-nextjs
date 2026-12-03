import { projects } from './projects';

export const githubUsername = '25thang9';
export const githubProfile = `https://github.com/${githubUsername}`;

export type Repository = {
  name: string;
  language: string | null;
  pushed_at: string | null;
};

function isRepository(value: unknown): value is Repository {
  if (!value || typeof value !== 'object') return false;
  const repo = value as Record<string, unknown>;
  return typeof repo.name === 'string' &&
    (repo.language === null || typeof repo.language === 'string') &&
    (repo.pushed_at === null || typeof repo.pushed_at === 'string');
}

export async function getSelectedRepositories() {
  const selected = projects.flatMap((project) => {
    if (!project.github?.startsWith(`${githubProfile}/`)) return [];
    const name = project.github.slice(githubProfile.length + 1).replace(/\/$/, '');
    if (!name || name.includes('/')) return [];
    return [{ project, name }];
  });

  const remaining = new Set(selected.map(({ name }) => name.toLowerCase()));
  const repositories = new Map<string, Repository>();

  try {
    for (let page = 1; remaining.size > 0; page += 1) {
      const response = await fetch(
        `https://api.github.com/users/${githubUsername}/repos?type=owner&per_page=100&page=${page}`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
          },
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(8000),
        },
      );
      if (!response.ok) break;
      const data: unknown = await response.json();
      if (!Array.isArray(data)) break;

      for (const repo of data) {
        if (!isRepository(repo)) continue;
        const name = repo.name.toLowerCase();
        if (!remaining.has(name)) continue;
        repositories.set(name, repo);
        remaining.delete(name);
      }

      if (data.length < 100) break;
    }
  } catch {
    // Keep curated repository links available if GitHub cannot be reached.
  }

  return selected.map(({ project, name }) => ({
    project,
    name,
    repository: repositories.get(name.toLowerCase()) ?? null,
  }));
}
