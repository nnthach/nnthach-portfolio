import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/next';
import { GoogleTagManager } from '@next/third-parties/google';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';
import '../globals.css';

const sora = Sora({ subsets: ['latin', 'latin-ext'], weight: ['500', '600', '700'], variable: '--font-sora' });
const inter = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' });

// Unset (local dev, previews without the var) means no GTM at all.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: 'Nguyen Ngoc Thach' };

// Any other first segment (e.g. /favicon.ico, /llms.txt) is a 404 at routing time instead of a 500 from notFound() in the root layout.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} className={`${sora.variable} ${inter.variable}`}>
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
