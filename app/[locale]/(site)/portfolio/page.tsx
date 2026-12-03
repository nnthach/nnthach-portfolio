import { Suspense } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/ui/PageHeader';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';

export default async function PortfolioPage({ params }: PageProps<'/[locale]/portfolio'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('portfolio');
  return (
    <>
      <PageHeader title={t('title')} />
      {/* searchParams are read on the client so the page stays static */}
      <Suspense><PortfolioGrid /></Suspense>
    </>
  );
}
