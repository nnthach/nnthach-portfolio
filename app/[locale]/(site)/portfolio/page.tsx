import type { Locale } from '@/i18n/config';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Suspense } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/ui/PageHeader';
import { PortfolioGrid, PortfolioGridFromUrl } from '@/components/portfolio/PortfolioGrid';

export async function generateMetadata({ params }: PageProps<'/[locale]/portfolio'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta.portfolio' });
  return pageMetadata({ locale, path: '/portfolio', title: t('title'), description: t('description') });
}

export default async function PortfolioPage({ params }: PageProps<'/[locale]/portfolio'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('portfolio');
  return (
    <>
      <PageHeader title={t('title')} />
      {/* searchParams are read on the client so the page stays static; the fallback puts the unfiltered grid in the HTML */}
      <Suspense fallback={<PortfolioGrid filter="all" />}><PortfolioGridFromUrl /></Suspense>
    </>
  );
}
