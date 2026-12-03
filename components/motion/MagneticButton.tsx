'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

const MAX = 6;

export function MagneticButton({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 });

  function move(e: PointerEvent<HTMLSpanElement>) {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 2 * MAX);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 2 * MAX);
  }
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.span className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}
