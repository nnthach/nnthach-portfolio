import type { IconRef } from '@/content/types';

type Props = { icon: IconRef; size?: number; className?: string; brand?: boolean };

// Relative luminance of a simple-icons hex; near-black brands (Next.js, Express) would vanish on the dark card.
const isTooDark = (hex: string) => {
  const lin = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(0) + 0.7152 * lin(2) + 0.0722 * lin(4) < 0.04;
};

export function Icon({ icon, size = 16, className, brand }: Props) {
  if ('path' in icon) {
    const fill = brand && !isTooDark(icon.hex) ? `#${icon.hex}` : 'currentColor';
    return (
      <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} fill={fill} className={className}>
        <path d={icon.path} />
      </svg>
    );
  }
  const Lucide = icon;
  return <Lucide size={size} aria-hidden className={className} />;
}
