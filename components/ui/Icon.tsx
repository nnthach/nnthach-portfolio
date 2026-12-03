import type { IconRef } from '@/content/types';

type Props = { icon: IconRef; size?: number; className?: string };

export function Icon({ icon, size = 16, className }: Props) {
  if ('path' in icon) {
    return (
      <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className}>
        <path d={icon.path} />
      </svg>
    );
  }
  const Lucide = icon;
  return <Lucide size={size} aria-hidden className={className} />;
}
