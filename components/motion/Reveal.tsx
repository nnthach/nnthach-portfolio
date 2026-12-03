'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

type Props = { children: ReactNode; delay?: number; y?: number; className?: string };

export function Reveal({ children, delay = 0, y = 16, className }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0.15 } : { duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
