import { Journey } from '@/features/journey';
import { getDictionary, isLocale } from '@/i18n';
import { notFound } from 'next/navigation';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return <Journey locale={locale} copy={t.journey} header={t.header} />;
}
