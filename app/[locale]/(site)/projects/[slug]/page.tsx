import type { Metadata } from 'next';
import { pageMetadata, projectJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { siGithub } from 'simple-icons';
import { locales, type Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { l } from '@/lib/l10n';
import { getNeighbors, getProject, getProjects } from '@/lib/projects';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ProjectCover } from '@/components/portfolio/ProjectCover';
import { SkillBadge } from '@/components/about/SkillGroup';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getProjects().map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ locale, path: `/projects/${slug}`, title: project.title, description: l(project.cardLine, locale) });
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/projects/[slug]'>) {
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
      <JsonLd data={projectJsonLd(project, locale)} />
      <Link href="/projects" className="group mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
        <ArrowLeft size={14} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none" /> {t('back')}
      </Link>
      <ProjectCover project={project} typeLabel={tp(`type.${project.type}`)} size="hero" />

      <h1 className="mt-8 text-[26px] font-semibold leading-tight md:text-[32px]">{project.title}</h1>
      <span aria-hidden className="bar-grow mt-3" />

      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
        <div><dt className="text-[11px] uppercase tracking-[0.08em] text-muted">{t('type')}</dt><dd>{tp(`type.${project.type}`)}</dd></div>
        <div><dt className="text-[11px] uppercase tracking-[0.08em] text-muted">{t('year')}</dt><dd>{l(project.period, locale)}</dd></div>
        <div className="sm:col-span-3"><dt className="text-[11px] uppercase tracking-[0.08em] text-muted">{t('role')}</dt><dd>{l(project.role, locale)}</dd></div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.links.live && <Button href={project.links.live} external>{t('live')} <ExternalLink size={14} aria-hidden /></Button>}
        {project.links.github && <Button href={project.links.github} external variant="secondary"><Icon icon={siGithub} size={14} /> {t('github')}</Button>}
      </div>

      <section className="scroll-reveal mt-10">
        <h2 className="mb-3 text-lg font-semibold">{t('problem')}</h2>
        <p className="text-muted">{l(project.problem, locale)}</p>
      </section>

      <section className="scroll-reveal mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t('highlights')}</h2>
        <ul aria-label={t('highlights')} className="space-y-2 text-muted">
          {project.highlights.map((h) => (
            <li key={h.en} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-accent">{l(h, locale)}</li>
          ))}
        </ul>
      </section>

      <section className="scroll-reveal mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t('stack')}</h2>
        <ul aria-label={t('stack')} className="flex flex-wrap gap-2">
          {project.stack.map((k) => <SkillBadge key={k} tech={k} />)}
        </ul>
        {project.teamStack && (
          <>
            <h3 className="mb-3 mt-5 text-sm font-semibold text-muted">{t('teamStack')}</h3>
            <ul aria-label={t('teamStack')} className="flex flex-wrap gap-2">
              {project.teamStack.map((k) => <SkillBadge key={k} tech={k} />)}
            </ul>
          </>
        )}
      </section>

      {project.rebuiltNote && (
        <aside className="scroll-reveal mt-8 rounded-inner border border-accent-dim bg-card-2 p-5">
          <h2 className="mb-2 text-sm font-semibold text-accent">{t('rebuilt')}</h2>
          <p className="text-sm text-muted">{l(project.rebuiltNote, locale)}</p>
        </aside>
      )}

      <nav aria-label={tp('projects')} className="mt-12 flex justify-between gap-4 border-t border-line pt-6 text-sm">
        {prev ? <Link href={`/projects/${prev.slug}`} className="group flex flex-col hover:text-accent">
          <span className="flex items-center gap-1 text-muted"><ArrowLeft size={14} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none" />{t('prev')}</span>{prev.title}</Link> : <span />}
        {next && <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end text-right hover:text-accent">
          <span className="flex items-center gap-1 text-muted">{t('next')}<ArrowRight size={14} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" /></span>{next.title}</Link>}
      </nav>
    </article>
  );
}
