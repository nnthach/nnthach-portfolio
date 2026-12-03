import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';

export default function Template({ children }: { children: ReactNode }) {
  return <Reveal>{children}</Reveal>;
}
