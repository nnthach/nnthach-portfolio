import { Sparkles } from 'lucide-react';
import { siClaude } from 'simple-icons';
import type { Locale } from '@/i18n/config';
import { askAiLinks } from '@/lib/ask-ai';
import { SITE_URL } from '@/lib/site';
import { Icon } from '@/components/ui/Icon';

const ICONS = { chatgpt: Sparkles, claude: siClaude, grok: Sparkles } as const;

export function AskAIRow({ locale, title, listLabel }: { locale: Locale; title: string; listLabel: string }) {
  return (
    <section className="scroll-reveal mt-10">
      <h2 className="mb-4 text-lg font-semibold md:text-xl">{title}</h2>
      <ul aria-label={listLabel} className="flex flex-wrap gap-3">
        {askAiLinks(SITE_URL, locale).map(({ provider, label, href }) => (
          <li key={provider}>
            <a href={href} target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-btn border border-line bg-card-2 px-4 py-2.5 text-sm transition-[color,border-color,transform] duration-200 hover:border-accent-dim hover:text-accent active:scale-[0.97] motion-reduce:active:scale-100">
              <span className="transition-transform duration-300 group-hover:rotate-12 motion-reduce:transform-none"><Icon icon={ICONS[provider]} size={16} /></span> {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
