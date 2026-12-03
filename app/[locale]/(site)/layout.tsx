import { SiteShell } from '@/components/shell/SiteShell';

export default function SiteLayout({ children }: LayoutProps<'/[locale]'>) {
  return <SiteShell>{children}</SiteShell>;
}
