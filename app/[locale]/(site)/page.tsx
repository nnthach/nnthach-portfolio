import type { Metadata } from 'next';
import { pageMetadata, personJsonLd } from '@/lib/seo';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { about, services } from '@/content/about';
import { skillGroups } from '@/content/skills';
import type { Locale } from '@/i18n/config';
import { l } from '@/lib/l10n';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { ServiceCard } from '@/components/about/ServiceCard';
import { SkillGroup } from '@/components/about/SkillGroup';
import { AskAIRow } from '@/components/about/AskAIRow';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta.about' });
  return pageMetadata({ locale, path: '', title: t('title'), description: t('description') });
}

export default async function AboutPage({ params }: PageProps<'/[locale]'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  return (
    <>
      {/* JSON-LD is our own static data; escape < so it can't close the script tag */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)).replace(/</g, '\\u003c') }} />
      <PageHeader title={t('title')} />
      <div className="max-w-[68ch] space-y-4 text-muted">
        {l(about.intro, locale).split('\n\n').map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className="mt-6">
        <MagneticButton><Button href="/contact">{t('cta')}</Button></MagneticButton>
      </div>

      <section className="mt-10">
        <h2 className="mb-5 text-lg font-semibold md:text-xl">{t('enjoy')}</h2>
        <ul aria-label={t('enjoy')} className="grid gap-4 sm:grid-cols-2">
          {services.map((s) => <ServiceCard key={s.key} icon={<s.icon size={18} aria-hidden />} title={l(s.title, locale)} text={l(s.text, locale)} />)}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-lg font-semibold md:text-xl">{t('skills')}</h2>
        <div className="space-y-6">
          {skillGroups.map((g) => <SkillGroup key={g.key} title={l(g.title, locale)} items={g.items} />)}
        </div>
      </section>

      <AskAIRow locale={locale} title={t('askAi')} listLabel={t('askAiList')} />
    </>
  );
}
