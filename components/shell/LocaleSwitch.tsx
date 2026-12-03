'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { locales } from '@/i18n/config';

export function LocaleSwitch() {
  const t = useTranslations('shell');
  const current = useLocale();
  const pathname = usePathname();
  return (
    <div role="group" aria-label={t('language')} className="inline-flex rounded-full bg-card-2 p-0.5 text-xs font-medium">
      {locales.map((l) => (
        <Link key={l} href={pathname} locale={l} aria-current={l === current ? 'true' : undefined}
          className={`rounded-full px-2.5 py-1 transition-colors ${l === current ? 'bg-line text-accent' : 'text-muted hover:text-text'}`}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
