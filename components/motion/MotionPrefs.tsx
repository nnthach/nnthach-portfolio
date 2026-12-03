'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

// honour prefers-reduced-motion in every Motion component (layoutId slides, scales)
export function MotionPrefs({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
