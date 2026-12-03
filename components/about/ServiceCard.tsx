'use client';

import type { ReactNode } from 'react';
import { useCursorGlow } from '@/components/motion/useCursorGlow';

export function ServiceCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  const ref = useCursorGlow<HTMLLIElement>();
  return (
    <li ref={ref} className="glow-card flex gap-4 rounded-inner border border-line bg-card-2 p-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-accent-dim text-accent">
        {icon}
      </span>
      <div>
        <h3 className="mb-1 text-base font-semibold">{title}</h3>
        <p className="text-sm text-muted">{text}</p>
      </div>
    </li>
  );
}
