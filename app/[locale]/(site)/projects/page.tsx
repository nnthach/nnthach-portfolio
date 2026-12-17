import type { Locale } from '@/i18n/config';
import type { Metadata } from 'next';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Suspense } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/ui/PageHeader';
import { PortfolioGrid, PortfolioGridFromUrl } from '@/components/portfolio/PortfolioGrid';

export async function generateMetadata({ params }: PageProps<'/[locale]/projects'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta.portfolio' });
  return pageMetadata({ locale, path: '/projects', title: t('title'), description: t('description') });
}

export default async function PortfolioPage({ params }: PageProps<'/[locale]/projects'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('portfolio');
  return (
    <>
      <JsonLd data={collectionJsonLd(locale as Locale)} />
      <PageHeader title={t('title')} />
      {/* searchParams are read on the client so the page stays static; the fallback puts the unfiltered grid in the HTML */}
      <Suspense fallback={<PortfolioGrid filter="all" />}><PortfolioGridFromUrl /></Suspense>
    </>
  );
}
