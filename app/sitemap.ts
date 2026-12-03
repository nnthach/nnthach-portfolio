import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { getProjects } from '@/lib/projects';
import { localeUrl, sitePaths } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...sitePaths, ...getProjects().map((p) => `/portfolio/${p.slug}`)];
  return locales.flatMap((locale) => paths.map((path) => ({
    url: localeUrl(locale, path),
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, localeUrl(x, path)])) },
  })));
}
