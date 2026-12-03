import { expect, test } from 'vitest';
import { askAiLinks } from '@/lib/ask-ai';

const SITE = 'https://x.vercel.app';

test('english prompt for chatgpt, claude, grok', () => {
  const links = askAiLinks(SITE, 'en');
  const prompt = encodeURIComponent(`Tell me about Nguyen Ngoc Thach, a Software Engineer, based on ${SITE}`);
  expect(links.map((l) => l.provider)).toEqual(['chatgpt', 'claude', 'grok']);
  expect(links[0]?.href).toBe(`https://chat.openai.com/?q=${prompt}`);
  expect(links[1]?.href).toBe(`https://claude.ai/new?q=${prompt}`);
  expect(links[2]?.href).toBe(`https://grok.com/?q=${prompt}`);
});

test('vietnamese prompt points at /vi', () => {
  const href = askAiLinks(SITE, 'vi')[0]?.href ?? '';
  expect(decodeURIComponent(href.split('?q=')[1] ?? '')).toBe(
    'Hãy cho tôi biết về Nguyễn Ngọc Thạch, một Software Engineer, dựa trên https://x.vercel.app/vi',
  );
});
