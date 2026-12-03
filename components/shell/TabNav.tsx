'use client';

import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';

const TABS = [
  { key: 'about', href: '/' },
  { key: 'resume', href: '/resume' },
  { key: 'portfolio', href: '/portfolio' },
  { key: 'contact', href: '/contact' },
] as const;

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

export function TabNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  return (
    <nav aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/75 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:absolute md:inset-x-auto md:bottom-auto md:right-0 md:top-0 md:rounded-bl-[18px] md:rounded-tr-card md:border-l md:border-t-0 md:border-b md:bg-card-2 md:pb-0 md:backdrop-blur-none">
      <ul className="flex justify-around px-2 md:gap-2 md:px-4">
        {TABS.map(({ key, href }) => {
          const active = isActive(pathname, href);
          return (
            <li key={key} className="relative">
              <Link href={href} aria-current={active ? 'page' : undefined}
                className={`relative block px-3 py-4 text-sm font-normal transition-colors duration-200 md:px-4 md:text-[15px] ${active ? 'text-accent' : 'text-muted hover:text-text'}`}>
                {t(key)}
                {active && <motion.span layoutId="tab-indicator" aria-hidden
                  className="absolute inset-x-3 bottom-2 h-0.5 rounded-full bg-accent md:inset-x-4"
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
