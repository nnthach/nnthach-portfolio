import type { Metadata } from 'next';
import { pageJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import { PageHeader } from '@/components/ui/PageHeader';
import { ContactForm } from '@/components/contact/ContactForm';
import { profile } from '@/content/profile';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  return pageMetadata({ locale, path: '/contact', title: t('title'), description: t('description') });
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  return (
    <>
      <JsonLd data={pageJsonLd('ContactPage', locale, '/contact')} />
      <PageHeader title={t('title')} />
      {/* DRAFT copy: confirm with Thach */}
      <p className="mb-3 text-muted">{t('intro')}</p>
      {/* a plain sentence tying the email to the name, so search and AI answers can quote it */}
      <p className="mb-8 text-muted">
        {t.rich('emailLine', {
          address: profile.email,
          email: (chunks) => <a href={`mailto:${profile.email}`} className="text-accent hover:underline">{chunks}</a>,
        })}
      </p>
      <h2 className="mb-5 text-lg font-semibold md:text-xl">{t('formTitle')}</h2>
      <ContactForm />
    </>
  );
}
