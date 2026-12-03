import { setRequestLocale } from 'next-intl/server';

export default async function AboutPage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <h1>About me</h1>;
}
