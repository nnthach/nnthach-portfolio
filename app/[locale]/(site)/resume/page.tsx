import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Briefcase, Download, GraduationCap } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { education } from '@/content/education';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import type { Locale } from '@/i18n/config';
import { formatPeriod, formatYearMonth } from '@/lib/dates';
import { l } from '@/lib/l10n';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { Timeline, TimelineItem } from '@/components/resume/Timeline';

export async function generateMetadata({ params }: PageProps<'/[locale]/resume'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta.resume' });
  return pageMetadata({ locale, path: '/resume', title: t('title'), description: t('description') });
}

export default async function ResumePage({ params }: PageProps<'/[locale]/resume'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('resume');
  return (
    <>
      <PageHeader title={t('title')} />
      <Button href={profile.cvPath} download className="mb-10"><Download size={16} aria-hidden />{t('downloadCv')}</Button>

      <Timeline icon={<GraduationCap size={18} aria-hidden />} title={t('education')}>
        {education.map((e) => (
          <TimelineItem key={e.school}>
            <h3 className="font-semibold">{e.school}</h3>
            <p className="text-muted">{l(e.degree, locale)}</p>
            <p data-testid="period" className="text-sm text-accent">{formatYearMonth(e.start, locale)} — {formatYearMonth(e.end, locale)}</p>
            <p className="text-sm text-muted">{t('gpa')}: <span className="text-text">{e.gpa}</span></p>
          </TimelineItem>
        ))}
      </Timeline>

      <Timeline icon={<Briefcase size={18} aria-hidden />} title={t('experience')}>
        {experience.map((e) => (
          <TimelineItem key={e.company}>
            <h3 className="font-semibold">{l(e.role, locale)}</h3>
            <p data-testid="company" className="text-muted">{e.company}</p>
            <p data-testid="period" className="text-sm text-accent">{formatPeriod(e.start, e.end, locale)}</p>
            <p className="mt-1 text-xs text-muted">{t('tech')}: {e.tech.join(', ')}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {e.bullets.map((b) => (
                <li key={b.en} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-accent">
                  {l(b, locale)}
                </li>
              ))}
            </ul>
          </TimelineItem>
        ))}
      </Timeline>
    </>
  );
}
