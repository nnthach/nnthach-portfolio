'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '@/components/motion/Reveal';

export function Timeline({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section className="mb-10">
      <div className="mb-6 flex items-center gap-4">
        <span className="grid size-10 place-items-center rounded-[10px] border border-line bg-card-2 text-accent">
          {icon}
        </span>
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <div className="relative ml-5 pl-8">
        {/* the line draws top to bottom as the section scrolls into view */}
        <motion.span aria-hidden className="absolute bottom-0 left-0 top-0 w-px origin-top bg-line"
          initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: EASE }} />
        <ol aria-label={title} className="space-y-8">{children}</ol>
      </div>
    </section>
  );
}

export function TimelineItem({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <li className="relative">
      <motion.span aria-hidden className="absolute -left-[37px] top-1.5 size-2.5 rounded-full ring-4 ring-card-2"
        initial={reduce ? false : { scale: 0, backgroundColor: 'var(--line)' }}
        whileInView={{ scale: 1, backgroundColor: 'var(--accent)' }} viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4, ease: EASE }} style={reduce ? { backgroundColor: 'var(--accent)' } : undefined} />
      {children}
    </li>
  );
}
