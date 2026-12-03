import { describe, expect, it } from 'vitest';
import { pageMetadata, personJsonLd } from '@/lib/seo';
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

describe('personJsonLd', () => {
  it('describes Thach', () => {
    const p = personJsonLd('en') as ReturnType<typeof personJsonLd>;
    expect(p['@type']).toBe('Person');
    expect(p.alumniOf.name).toBe('FPT University');
    expect(p.sameAs).toEqual(expect.arrayContaining(['https://github.com/nnthach', 'https://www.linkedin.com/in/nnthach/']));
  });
});
