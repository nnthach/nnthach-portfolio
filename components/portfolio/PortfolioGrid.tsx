'use client';

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { ProjectFilter } from '@/content/types';
import { usePathname, useRouter } from '@/i18n/routing';
import { filterProjects, getProjects, parseFilter } from '@/lib/projects';
import { EASE } from '@/components/motion/Reveal';
import { ProjectCard } from './ProjectCard';

const FILTERS: ProjectFilter[] = ['all', 'web', 'mobile', 'ai'];

/** Reads ?filter= on the client; the page renders <PortfolioGrid filter="all" /> as the Suspense fallback so the grid is in the static HTML. */
export function PortfolioGridFromUrl() {
  return <PortfolioGrid filter={parseFilter(useSearchParams().get('filter') ?? undefined)} />;
}

export function PortfolioGrid({ filter }: { filter: ProjectFilter }) {
  const t = useTranslations('portfolio');
  const reduce = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const projects = filterProjects(getProjects(), filter);

  const select = (f: ProjectFilter) =>
    router.replace(f === 'all' ? pathname : `${pathname}?filter=${f}`, { scroll: false });

  return (
    <LayoutGroup>
      <div role="group" aria-label={t('filters')} className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => select(f)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-normal transition-colors ${f === filter ? 'text-btn-text' : 'text-muted hover:text-text'}`}>
            {f === filter && <motion.span layoutId="filter-pill" aria-hidden className="absolute inset-0 rounded-full bg-btn" transition={{ duration: 0.35, ease: EASE }} />}
            <span className="relative">{t(f)}</span>
          </button>
        ))}
      </div>
      <ul aria-label={t('projects')} className="grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {projects.map((p) => (
            <motion.li key={p.slug} layout={!reduce}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }} transition={{ duration: reduce ? 0.15 : 0.4, ease: EASE }}>
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </LayoutGroup>
  );
}
