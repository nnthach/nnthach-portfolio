'use client';

import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { techRegistry } from '@/content/registry';
import type { Project } from '@/content/types';
import type { Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { l } from '@/lib/l10n';
import { useCursorGlow } from '@/components/motion/useCursorGlow';
import { ProjectCover } from './ProjectCover';

export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations('portfolio');
  const locale = useLocale() as Locale;
  const ref = useCursorGlow<HTMLAnchorElement>();
  return (
    <Link ref={ref} href={`/projects/${project.slug}`} className="glow-card corner-border group block rounded-card p-2.5">
      <div className="relative">
        <ProjectCover project={project} typeLabel={t(`type.${project.type}`)} />
        <span className="pointer-events-none absolute inset-0 grid place-items-center rounded-inner bg-bg/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="flex items-center gap-1.5 rounded-full bg-btn px-3.5 py-1.5 text-sm font-semibold text-btn-text">
            {t('viewProject')} <ArrowRight size={14} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </span>
        </span>
      </div>
      <div className="px-2 pb-2 pt-4">
        <h3 className="text-base font-semibold transition-colors group-hover:text-accent">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{l(project.cardLine, locale)}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((k) => (
            <li key={k} className="rounded-full bg-line px-2.5 py-1 text-xs font-normal text-text">{techRegistry[k].label}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
