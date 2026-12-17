import { describe, expect, it } from 'vitest';
import { collectionJsonLd, pageJsonLd, pageMetadata, profileJsonLd, projectJsonLd } from '@/lib/seo';
import { getProject, getProjects } from '@/lib/projects';
import { SITE_URL } from '@/lib/site';

describe('pageMetadata', () => {
  const m = pageMetadata({ locale: 'vi', path: '/resume', title: 'Hồ sơ', description: 'd' });
  it('builds hreflang alternates with x-default to en', () => {
    expect(m.alternates?.languages).toEqual({
      en: SITE_URL + '/resume', vi: SITE_URL + '/vi/resume', 'x-default': SITE_URL + '/resume',
    });
  });
  it('sets canonical and title pattern', () => {
    expect(m.alternates?.canonical).toBe(SITE_URL + '/vi/resume');
    expect(m.title).toBe('Hồ sơ | Nguyen Ngoc Thach');
  });
  it('points og and twitter images at the locale og route', () => {
    expect(m.openGraph?.images).toEqual([{ url: SITE_URL + '/vi/opengraph-image', width: 1200, height: 630 }]);
    expect(m.twitter?.images).toEqual([SITE_URL + '/vi/opengraph-image']);
  });
  it('maps the en root to the bare site url', () => {
    expect(pageMetadata({ locale: 'en', path: '', title: 'About', description: 'd' }).alternates?.canonical).toBe(SITE_URL);
  });
});

describe('profileJsonLd', () => {
  const byType = (locale: 'en' | 'vi') => Object.fromEntries(profileJsonLd(locale)['@graph'].map((n) => [n['@type'], n])) as Record<string, Record<string, unknown>>;

  it('links ProfilePage, Person and WebSite through stable @ids', () => {
    const g = byType('en');
    expect(Object.keys(g).sort()).toEqual(['Person', 'ProfilePage', 'WebSite']);
    expect(g.Person!['@id']).toBe(SITE_URL + '/#person');
    expect(g.ProfilePage!.mainEntity).toEqual({ '@id': SITE_URL + '/#person' });
    expect(g.ProfilePage!.isPartOf).toEqual({ '@id': SITE_URL + '/#website' });
    expect(g.WebSite!.publisher).toEqual({ '@id': SITE_URL + '/#person' });
  });

  it('describes Thach with verifiable facts only', () => {
    const p = byType('en').Person!;
    expect(p.name).toBe('Nguyen Ngoc Thach');
    expect(p.alternateName).toContain('Nguyễn Ngọc Thạch');
    expect(p.alternateName).toContain('nnthach'); // the handle people search for
    expect(p.image).toBe(SITE_URL + '/images/avatar.jpg');
    expect(p.email).toBe('nguyenngocthach2301@gmail.com');
    expect(p.sameAs).toEqual(['https://github.com/nnthach', 'https://www.linkedin.com/in/nnthach/']);
    expect(p.alumniOf).toMatchObject({ '@type': 'CollegeOrUniversity', name: 'FPT University' });
    expect(p.knowsAbout).toEqual(expect.arrayContaining(['Retrieval-Augmented Generation (RAG)', 'n8n', 'PostgreSQL']));
  });

  it('keeps one Person entity across locales, with a localized ProfilePage', () => {
    const en = byType('en'), vi = byType('vi');
    expect(vi.Person!['@id']).toBe(en.Person!['@id']);
    expect(vi.Person!.url).toBe(en.Person!.url);
    expect(en.ProfilePage!.url).toBe(SITE_URL);
    expect(vi.ProfilePage!.url).toBe(SITE_URL + '/vi');
    expect(vi.ProfilePage!.inLanguage).toBe('vi');
    expect(vi.Person!.description).not.toBe(en.Person!.description);
  });
});

describe('inner page JSON-LD links every page to the one Person', () => {
  const PERSON = { '@id': SITE_URL + '/#person' };
  const types = (d: { '@graph': Record<string, unknown>[] }) => d['@graph'].map((n) => n['@type']);

  it('project page: WebPage + CreativeWork + BreadcrumbList, credit matches the project type', () => {
    const solo = projectJsonLd(getProject('ask-thach')!, 'en');
    expect(types(solo)).toEqual(['WebPage', 'CreativeWork', 'BreadcrumbList']);
    const work = solo['@graph'][1] as Record<string, unknown>;
    expect(work.creator).toEqual(PERSON);
    expect(work.url).toBe('https://portfolio-chatbot-olive-one.vercel.app');
    expect(work.keywords).toContain('Next.js');
    const team = projectJsonLd(getProject('toyshelf')!, 'vi')['@graph'][1] as Record<string, unknown>;
    expect(team.contributor).toEqual(PERSON);
    expect(team.creator).toBeUndefined(); // team project: Thach is not the sole creator
    expect(team.mainEntityOfPage).toEqual({ '@id': SITE_URL + '/vi/projects/toyshelf#webpage' });
    const crumbs = (solo['@graph'][2] as { itemListElement: { item: string }[] }).itemListElement.map((i) => i.item);
    expect(crumbs).toEqual([SITE_URL, SITE_URL + '/projects', SITE_URL + '/projects/ask-thach']);
  });

  it('projects page: CollectionPage listing every project in order', () => {
    const d = collectionJsonLd('en');
    expect(types(d)).toEqual(['CollectionPage']);
    const list = (d['@graph'][0] as { mainEntity: { itemListElement: { url: string }[] } }).mainEntity.itemListElement;
    expect(list.map((i) => i.url)).toEqual(getProjects().map((p) => `${SITE_URL}/projects/${p.slug}`));
  });

  it('resume and contact pages point at the Person', () => {
    expect(pageJsonLd('ProfilePage', 'en', '/resume')['@graph'][0]).toMatchObject({ '@type': 'ProfilePage', mainEntity: PERSON, url: SITE_URL + '/resume' });
    expect(pageJsonLd('ContactPage', 'vi', '/contact')['@graph'][0]).toMatchObject({ '@type': 'ContactPage', about: PERSON, url: SITE_URL + '/vi/contact' });
  });
});
