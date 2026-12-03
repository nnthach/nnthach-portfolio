import type { ReactNode } from 'react';
import { MotionPrefs } from '@/components/motion/MotionPrefs';
import { Reveal } from '@/components/motion/Reveal';
import { ToastProvider } from '@/components/ui/Toast';
import { ProfileSidebar } from './ProfileSidebar';
import { TabNav } from './TabNav';

// The shell persists across routes, so its entrance plays once per page load.
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionPrefs>
    <ToastProvider>
      <div className="mx-auto max-w-[1200px] px-3 pb-28 pt-4 md:px-6 md:pb-12 md:pt-12 desk:flex desk:items-start desk:gap-6">
        <Reveal y={12} className="desk:sticky desk:top-12"><ProfileSidebar /></Reveal>
        {/* TabNav sits outside the animated wrapper: a transformed ancestor would break position: fixed on mobile */}
        <div className="relative mt-4 min-w-0 flex-1 desk:mt-0">
          <Reveal y={12} delay={0.12}>
            <main className="bg-main-card rounded-card border border-line p-5 pt-6 md:p-[30px] md:pt-20 lg:pt-[30px]">
              {children}
            </main>
          </Reveal>
          <TabNav />
        </div>
      </div>
    </ToastProvider>
    </MotionPrefs>
  );
}
