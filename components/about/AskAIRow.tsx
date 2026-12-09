import { MessageCircle } from 'lucide-react';
import { getProject } from '@/lib/projects';
import { Icon } from '@/components/ui/Icon';

export function AskAIRow({ title, listLabel }: { title: string; listLabel: string }) {
  const chatbot = getProject('ask-thach')?.links.live;
  if (!chatbot) return null;
  return (
    <section className="scroll-reveal mt-10 flex flex-col items-center text-center">
      <span aria-hidden className="bar-grow mb-4 [--bar-w:96px]" />
      <h2 className="mb-4 text-lg font-semibold md:text-xl">{title}</h2>
      <ul aria-label={listLabel} className="flex justify-center">
        <li>
          <a href={chatbot} target="_blank" rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-btn border border-accent-dim bg-card-2 px-4 py-2.5 text-sm text-accent transition-[color,border-color,transform] duration-200 hover:border-accent active:scale-[0.97] motion-reduce:active:scale-100">
            <span className="transition-transform duration-300 group-hover:rotate-12 motion-reduce:transform-none"><Icon icon={MessageCircle} size={16} /></span> Ask Thach
          </a>
        </li>
      </ul>
    </section>
  );
}
