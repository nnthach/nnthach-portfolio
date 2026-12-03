import { projects } from '@/content/projects';
import type { Project, ProjectFilter } from '@/content/types';

const FILTERS: ProjectFilter[] = ['all', 'web', 'mobile', 'ai'];
const sorted = [...projects].sort((a, b) => a.order - b.order);

export const getProjects = (): Project[] => sorted;
export const getProject = (slug: string) => sorted.find((p) => p.slug === slug);

export function parseFilter(v: string | string[] | undefined): ProjectFilter {
  return typeof v === 'string' && FILTERS.includes(v as ProjectFilter) ? (v as ProjectFilter) : 'all';
}

export function filterProjects(ps: Project[], f: ProjectFilter) {
  return f === 'all' ? ps : ps.filter((p) => p.categories.includes(f));
}

export function getNeighbors(slug: string): { prev?: Project; next?: Project } {
  const i = sorted.findIndex((p) => p.slug === slug);
  return { prev: sorted[i - 1], next: i < 0 ? undefined : sorted[i + 1] };
}
