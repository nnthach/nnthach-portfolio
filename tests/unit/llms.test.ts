import { describe, expect, it } from 'vitest';
import { llmsTxt } from '@/lib/llms';
import { SITE_URL } from '@/lib/site';

describe('llms.txt', () => {
  const txt = llmsTxt();
  it('starts with the llms.txt title and summary', () => {
    expect(txt).toMatch(/^# Nguyen Ngoc Thach\n\n> /);
  });
  it('says in the summary that the handle nnthach is Thach', () => {
    expect(txt.split('\n\n')[1]).toContain('known online as nnthach');
  });
  it('links every project page and the key pages', () => {
    for (const path of ['/resume', '/projects', '/contact', '/vi', '/projects/ecommerce-bakery', '/projects/buddy-verse']) expect(txt).toContain(`(${SITE_URL}${path})`);
  });
  it('carries the quick answers and profile links', () => {
    expect(txt).toContain('## Who is Nguyen Ngoc Thach?');
    expect(txt).toContain('https://github.com/nnthach');
  });
});
