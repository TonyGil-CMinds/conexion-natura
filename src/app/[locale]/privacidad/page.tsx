import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalPage } from '@/features/legal';
import { getDictionary, isLocale } from '@/i18n';
import { socialMeta } from '@/config/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const { title, description } = t.meta.privacy;
  return {
    title,
    description,
    ...socialMeta({
      // Al compartir no hay plantilla que ponga el sufijo: va escrito.
      title: `${title} - ${t.meta.siteName}`,
      description,
      locale,
      siteName: t.meta.siteName,
    }),
  };
}

/** Aviso de privacidad, con la piel de la lámina tipográfica de CEIBA (`LegalPage`). */
export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <LegalPage locale={locale} kind="privacy" legal={t.legal}
      footer={{ partners: t.journey.partners, rights: t.journey.rights }} />
  );
}
