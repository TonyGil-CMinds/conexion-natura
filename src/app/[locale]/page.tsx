import { loadGallery } from '@/features/gallery';
import { films, Journey } from '@/features/journey';
import { getDictionary, isLocale } from '@/i18n';
import { notFound } from 'next/navigation';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  // El vídeo de Quito es el de su álbum de la galería: el mismo archivo y la misma portada.
  // Los de Cali (YouTube) y Lima no están en la galería: van en `films`.
  const recap = (await loadGallery()).quito.find((item) => item.video);
  const videos = {
    cali: { ...films.cali, title: t.journey.film.titles.cali },
    lima: { ...films.lima, title: t.journey.film.titles.lima },
    ...(recap?.video && { quito: { src: recap.video, poster: recap.preview, title: t.journey.film.titles.quito } }),
  };

  return <Journey locale={locale} copy={t.journey} header={t.header} videos={videos} />;
}
