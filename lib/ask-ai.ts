import type { Locale } from '@/i18n/config';

const PROVIDERS = [
  { provider: 'chatgpt', label: 'ChatGPT', base: 'https://chat.openai.com/?q=' },
  { provider: 'claude', label: 'Claude', base: 'https://claude.ai/new?q=' },
  { provider: 'grok', label: 'Grok', base: 'https://grok.com/?q=' },
] as const;

export function askAiLinks(siteUrl: string, locale: Locale) {
  const prompt =
    locale === 'vi'
      ? `Hãy cho tôi biết về Nguyễn Ngọc Thạch, một Software Engineer, dựa trên ${siteUrl}/vi`
      : `Tell me about Nguyen Ngoc Thach, a Software Engineer, based on ${siteUrl}`;
  return PROVIDERS.map(({ provider, label, base }) => ({ provider, label, href: base + encodeURIComponent(prompt) }));
}
