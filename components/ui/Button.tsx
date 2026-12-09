import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@/i18n/routing';

type Variant = 'primary' | 'secondary';
const styles: Record<Variant, string> = {
  primary: 'bg-btn text-btn-text hover:brightness-95',
  secondary: 'border border-line text-text hover:text-accent hover:border-accent-dim',
};
const base = 'inline-flex items-center justify-center gap-2 rounded-btn px-4 py-2.5 text-sm font-semibold font-heading transition-[color,border-color,filter,transform] duration-200 active:scale-[0.97] motion-reduce:active:scale-100';

type Props = { variant?: Variant; children: ReactNode; className?: string } & (
  | ({ href: string; external?: boolean; download?: boolean } & Omit<ComponentProps<'a'>, 'href'>)
  | ({ href?: undefined } & ComponentProps<'button'>)
);

export function Button({ variant = 'primary', className = '', children, ...rest }: Props) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (rest.href !== undefined) {
    const { href, external, download, ...a } = rest;
    // files and external links bypass the locale-aware Link
    if (external || download) {
      return (
        <a href={href} className={cls} download={download || undefined}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...a}>
          {children}
        </a>
      );
    }
    return <Link href={href} className={cls} {...a}>{children}</Link>;
  }
  return <button className={cls} {...rest}>{children}</button>;
}
