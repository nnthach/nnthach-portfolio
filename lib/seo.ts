import type { Metadata } from 'next';
import { education } from '@/content/education';
import { techRegistry } from '@/content/registry';
import type { Project } from '@/content/types';
import { profile } from '@/content/profile';
import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { l } from '@/lib/l10n';
import { getProjects } from '@/lib/projects';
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

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const personDescription = {
  en: 'Software Engineer from Vietnam and 2026 Software Engineering graduate of FPT University. Full-stack developer with a backend focus who builds web and mobile products, RAG chatbots and n8n automations.',
  vi: 'Software Engineer tại Việt Nam, tốt nghiệp Kỹ thuật Phần mềm tại Đại học FPT năm 2026. Full-stack developer thiên về backend, xây dựng sản phẩm web và mobile, chatbot RAG và tự động hoá với n8n.',
};

/** ProfilePage + Person + WebSite for the home page; the Person @id and url stay the same in every locale. */
export function profileJsonLd(locale: Locale) {
  const school = education[0]!;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url(locale, '')}#profilepage`,
        url: url(locale, ''),
        name: `${profile.name} | ${l(profile.title, locale)}`,
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: profile.name,
        alternateName: ['Nguyễn Ngọc Thạch', 'Thach Nguyen', 'nnthach'],
        url: SITE_URL,
        image: SITE_URL + profile.avatar,
        jobTitle: l(profile.title, locale),
        description: personDescription[locale],
        email: profile.email,
        address: { '@type': 'PostalAddress', addressCountry: 'VN' },
        sameAs: [profile.github, profile.linkedin],
        alumniOf: { '@type': 'CollegeOrUniversity', name: school.school, sameAs: 'https://en.wikipedia.org/wiki/FPT_University' },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: school.degree.en,
          recognizedBy: { '@type': 'CollegeOrUniversity', name: school.school },
        },
        knowsAbout: [
          'Full-stack web development', 'Backend development', 'REST APIs', 'Retrieval-Augmented Generation (RAG)', 'AI integration',
          'Workflow automation', 'n8n', 'TypeScript', 'React', 'Next.js', 'React Native', 'Node.js', 'NestJS', 'Python', 'FastAPI',
          'PostgreSQL', 'pgvector', 'Redis', 'RabbitMQ', 'Docker',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: profile.name,
        inLanguage: ['en', 'vi'],
        publisher: { '@id': PERSON_ID },
      },
    ],
  };
}

export const sitePaths = ['', '/resume', '/projects', '/contact'];
export const localeUrl = url;

const graph = (...nodes: Record<string, unknown>[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** Resume (ProfilePage) and Contact (ContactPage): a page node that points at the one Person. */
export function pageJsonLd(type: 'ProfilePage' | 'ContactPage', locale: Locale, path: string) {
  const link = type === 'ProfilePage' ? { mainEntity: { '@id': PERSON_ID } } : { about: { '@id': PERSON_ID } };
  return graph({ '@type': type, '@id': `${url(locale, path)}#webpage`, url: url(locale, path), inLanguage: locale, isPartOf: { '@id': WEBSITE_ID }, ...link });
}

/** /projects: a CollectionPage whose ItemList names every project page in display order. */
export function collectionJsonLd(locale: Locale) {
  return graph({
    '@type': 'CollectionPage',
    '@id': `${url(locale, '/projects')}#webpage`,
    url: url(locale, '/projects'),
    inLanguage: locale,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: getProjects().map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: url(locale, `/projects/${p.slug}`) })),
    },
  });
}

/** A project page: the work itself, credited honestly (team projects list Thach as a contributor), plus breadcrumbs. */
export function projectJsonLd(p: Project, locale: Locale) {
  const page = url(locale, `/projects/${p.slug}`);
  const credit = p.type === 'team' ? { contributor: { '@id': PERSON_ID } } : { creator: { '@id': PERSON_ID } };
  return graph(
    { '@type': 'WebPage', '@id': `${page}#webpage`, url: page, name: p.title, inLanguage: locale, isPartOf: { '@id': WEBSITE_ID }, about: { '@id': `${page}#project` }, breadcrumb: { '@id': `${page}#breadcrumb` } },
    {
      '@type': 'CreativeWork',
      '@id': `${page}#project`,
      name: p.title,
      description: l(p.cardLine, locale),
      abstract: l(p.problem, locale),
      ...credit,
      ...(p.links.live ? { url: p.links.live } : {}),
      ...(p.links.github ? { codeRepository: p.links.github } : {}),
      ...(p.image ? { image: SITE_URL + p.image } : {}),
      keywords: p.stack.map((k) => techRegistry[k].label).join(', '),
      inLanguage: locale,
      mainEntityOfPage: { '@id': `${page}#webpage` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${page}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: profile.name, item: url(locale, '') },
        { '@type': 'ListItem', position: 2, name: locale === 'vi' ? 'Dự án' : 'Projects', item: url(locale, '/projects') },
        { '@type': 'ListItem', position: 3, name: p.title, item: page },
      ],
    },
  );
}
