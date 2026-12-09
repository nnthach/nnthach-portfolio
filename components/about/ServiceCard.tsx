'use client';

import type { ReactNode } from 'react';
import { useCursorGlow } from '@/components/motion/useCursorGlow';

export function ServiceCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  const ref = useCursorGlow<HTMLLIElement>();
  return (
    <li ref={ref} className="scroll-reveal glow-card corner-border group flex gap-4 rounded-inner p-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-accent-dim text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none">
        {icon}
      </span>
      <div>
        <h3 className="mb-1 text-base font-semibold">{title}</h3>
        <p className="text-sm text-muted">{text}</p>
      </div>
    </li>
  );
}
