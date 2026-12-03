import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { siGithub } from 'simple-icons';
import { techRegistry } from '@/content/registry';
import type { TechKey } from '@/content/types';
import { locales, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { l } from '@/lib/l10n';
import { getNeighbors, getProject, getProjects } from '@/lib/projects';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ProjectCover } from '@/components/portfolio/ProjectCover';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getProjects().map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/portfolio/[slug]'>): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ locale, path: `/portfolio/${slug}`, title: project.title, description: l(project.cardLine, locale) });
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/portfolio/[slug]'>) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  const t = await getTranslations('project');
  const tp = await getTranslations('portfolio');
  const { prev, next } = getNeighbors(slug);

  return (
    <article>
      <Link href="/portfolio" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
        <ArrowLeft size={14} aria-hidden /> {t('back')}
      </Link>
      <ProjectCover project={project} typeLabel={tp(`type.${project.type}`)} size="hero" />

      <h1 className="mt-8 text-[26px] font-semibold leading-tight md:text-[32px]">{project.title}</h1>
      <span aria-hidden className="mt-3 block h-1 w-9 rounded-[3px] bg-accent" />

      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
        <div><dt className="text-[11px] uppercase tracking-[0.08em] text-muted">{t('type')}</dt><dd>{tp(`type.${project.type}`)}</dd></div>
        <div><dt className="text-[11px] uppercase tracking-[0.08em] text-muted">{t('year')}</dt><dd>{l(project.period, locale)}</dd></div>
        <div className="sm:col-span-3"><dt className="text-[11px] uppercase tracking-[0.08em] text-muted">{t('role')}</dt><dd>{l(project.role, locale)}</dd></div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.links.live && <Button href={project.links.live} external>{t('live')} <ExternalLink size={14} aria-hidden /></Button>}
        {project.links.github && <Button href={project.links.github} external variant="secondary"><Icon icon={siGithub} size={14} /> {t('github')}</Button>}
      </div>

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold">{t('problem')}</h2>
        <p className="max-w-[68ch] text-muted">{l(project.problem, locale)}</p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t('highlights')}</h2>
        <ul aria-label={t('highlights')} className="max-w-[68ch] space-y-2 text-muted">
          {project.highlights.map((h) => (
            <li key={h.en} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-accent">{l(h, locale)}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t('stack')}</h2>
        <ul aria-label={t('stack')} className="flex flex-wrap gap-2">
          {project.stack.map((k) => <StackBadge key={k} k={k} />)}
        </ul>
        {project.teamStack && (
          <>
            <h3 className="mb-3 mt-5 text-sm font-semibold text-muted">{t('teamStack')}</h3>
            <ul aria-label={t('teamStack')} className="flex flex-wrap gap-2">
              {project.teamStack.map((k) => <StackBadge key={k} k={k} />)}
            </ul>
          </>
        )}
      </section>

      {project.rebuiltNote && (
        <aside className="mt-8 rounded-inner border border-accent-dim bg-card-2 p-5">
          <h2 className="mb-2 text-sm font-semibold text-accent">{t('rebuilt')}</h2>
          <p className="text-sm text-muted">{l(project.rebuiltNote, locale)}</p>
        </aside>
      )}

      <nav aria-label={tp('projects')} className="mt-12 flex justify-between gap-4 border-t border-line pt-6 text-sm">
        {prev ? <Link href={`/portfolio/${prev.slug}`} className="group flex flex-col hover:text-accent">
          <span className="flex items-center gap-1 text-muted"><ArrowLeft size={14} aria-hidden />{t('prev')}</span>{prev.title}</Link> : <span />}
        {next && <Link href={`/portfolio/${next.slug}`} className="group flex flex-col items-end text-right hover:text-accent">
          <span className="flex items-center gap-1 text-muted">{t('next')}<ArrowRight size={14} aria-hidden /></span>{next.title}</Link>}
      </nav>
    </article>
  );
}

function StackBadge({ k }: { k: TechKey }) {
  return (
    <li className="flex items-center gap-2 rounded-full border border-line bg-card-2 py-1.5 pl-2.5 pr-3.5 text-[13px]">
      <Icon icon={techRegistry[k].icon} size={14} className="text-muted" /> {techRegistry[k].label}
    </li>
  );
}
