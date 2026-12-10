import { describe, expect, it } from 'vitest';
import { pageMetadata, profileJsonLd } from '@/lib/seo';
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
