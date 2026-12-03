import type { CSSProperties, ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

type Props = { children: ReactNode; delay?: number; y?: number; className?: string };

// CSS keyframe, not JS: it plays on first paint, so content (and LCP) never waits for hydration
export function Reveal({ children, delay = 0, y = 16, className = '' }: Props) {
  return (
    <div className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as CSSProperties}>
      {children}
    </div>
  );
}
