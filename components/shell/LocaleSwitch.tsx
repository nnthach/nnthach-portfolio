'use client';

import { useLocale, useTranslations } from 'next-intl';
import NextLink from 'next/link';
import { getPathname, usePathname } from '@/i18n/routing';
import { locales } from '@/i18n/config';

export function LocaleSwitch() {
  const t = useTranslations('shell');
  const current = useLocale();
  const pathname = usePathname();
  return (
    <div role="group" aria-label={t('language')} className="inline-flex h-9 items-center gap-0.5 rounded-[10px] bg-card-2 p-1 text-[13px] font-medium">
      {locales.map((l) => (
        // plain href: next-intl's locale Link would emit /en/..., which the proxy 307s back to the unprefixed URL
        <NextLink key={l} href={getPathname({ href: pathname, locale: l })} aria-current={l === current ? 'true' : undefined}
          className={`grid h-7 place-items-center rounded-[7px] px-3 transition-colors ${l === current ? 'bg-line text-accent' : 'text-muted hover:text-text'}`}>
          {l.toUpperCase()}
        </NextLink>
      ))}
    </div>
  );
}
