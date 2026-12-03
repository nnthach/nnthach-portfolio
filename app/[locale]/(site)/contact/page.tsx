import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Download, Mail, Phone } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { profile } from '@/content/profile';
import type { Locale } from '@/i18n/config';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { ContactForm } from '@/components/contact/ContactForm';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  return pageMetadata({ locale, path: '/contact', title: t('title'), description: t('description') });
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const link = 'inline-flex items-center gap-2 rounded-btn border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-accent-dim hover:text-accent';
  return (
    <>
      <PageHeader title={t('title')} />
      {/* DRAFT copy: confirm with Thach */}
      <p className="mb-6 max-w-[60ch] text-muted">{t('intro')}</p>
      <ul aria-label={t('quick')} className="mb-8 flex flex-wrap gap-3">
        <li><a href={`mailto:${profile.email}`} className={link}><Mail size={16} aria-hidden />{profile.email}</a></li>
        <li><a href={profile.phoneHref} className={link}><Phone size={16} aria-hidden />{profile.phone}</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a></li>
        <li><Button href={profile.cvPath} download variant="secondary"><Download size={16} aria-hidden />{t('downloadCv')}</Button></li>
      </ul>
      <h2 className="mb-5 text-lg font-semibold md:text-xl">{t('formTitle')}</h2>
      <ContactForm />
    </>
  );
}
