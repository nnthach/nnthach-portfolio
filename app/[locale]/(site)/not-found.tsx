'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (
    <>
      <PageHeader title={t('title')} />
      <p className="mb-6 text-muted">{t('text')}</p>
      <Button href="/" variant="secondary">{t('back')}</Button>
    </>
  );
}
