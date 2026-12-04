import type { Metadata } from 'next';
import { education } from '@/content/education';
import { profile } from '@/content/profile';
import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { l } from '@/lib/l10n';
import { SITE_URL } from '@/lib/site';

const url = (locale: Locale, path: string) => SITE_URL + (locale === defaultLocale ? '' : `/${locale}`) + path;

/** path is locale-free and starts with '/' ('' for the About root). */
export function pageMetadata({ locale, path, title, description, fullTitle = `${title} | ${profile.name}` }: { locale: Locale; path: string; title: string; description: string; fullTitle?: string }): Metadata {
  const canonical = url(locale, path);
  // page-level openGraph replaces the inherited one, so the generated image must be listed here
  const image = url(locale, '/opengraph-image');
  return {
    metadataBase: new URL(SITE_URL),
    title: fullTitle,
    description,
    alternates: {
      canonical,
      languages: { ...Object.fromEntries(locales.map((x) => [x, url(x, path)])), 'x-default': url(defaultLocale, path) },
    },
    openGraph: { type: 'website', url: canonical, title: fullTitle, description, siteName: profile.name, locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
}

export function personJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: l(profile.title, locale),
    url: url(locale, ''),
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    alumniOf: { '@type': 'CollegeOrUniversity', name: education[0]!.school },
    knowsAbout: ['Full-stack web development', 'Backend development', 'Next.js', 'NestJS', 'FastAPI', 'PostgreSQL', 'Redis', 'AI integration', 'RAG (Retrieval-Augmented Generation)'],
  };
}

export const sitePaths = ['', '/resume', '/projects', '/contact'];
export const localeUrl = url;
