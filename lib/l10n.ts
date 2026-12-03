import type { Locale } from '@/i18n/config';
import type { Localized } from '@/content/types';

export const l = (value: Localized, locale: Locale) => value[locale];
