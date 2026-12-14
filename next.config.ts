import type { NextConfig } from 'next';
import { GALLERY } from './src/features/gallery/config/gallery';
import { REPORTS } from './src/config/reports';

/** El bucket de R2. Sin él —en local, donde las claves no existen— no hay reenvíos. */
const bucket = () => process.env.R2_PUBLIC_BASE_URL?.replace(/\/+$/, '');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  images: { remotePatterns: [{ protocol: 'https', hostname: 'images.pexels.com', pathname: '/photos/**' }] },

  /**
   * Las fotos de la galería, servidas desde este dominio aunque vivan en R2.
   *
   * «Compartir» descarga la foto en la página para pasarla a JPEG, y eso exige
   * CORS de lectura en otro origen, que el bucket no tiene: su regla solo abre
   * el PUT de los retratos, y cambiarla pide un token de administración. Por el
   * mismo dominio no hay nada que pedir. Solo pasan por aquí las previews y las miniaturas; las
   * descargas van directas al bucket.
   *
   * Sin `R2_PUBLIC_BASE_URL` —en local, donde las claves no existen— no hay
   * reenvío, y la galería lee las fotos de `public/img`.
   */
  async rewrites() {
    const base = bucket();
    return {
      beforeFiles: base
        ? [{ source: `${GALLERY.proxyPath}/:path*`, destination: `${base}/${GALLERY.prefix}/:path*` }]
        : [],
      afterFiles: [],
      fallback: [],
    };
  },

  /**
   * Los informes en PDF (`src/config/reports.ts`) se redirigen al bucket en vez
   * de reenviarse como las fotos: pesan decenas de MB, y así la descarga va
   * directa a R2 sin pasar por Vercel. Sin bucket, los sirve `public/informes`.
   */
  async redirects() {
    const base = bucket();
    return base
      ? [{ source: `/${REPORTS.prefix}/:path*`, destination: `${base}/${REPORTS.prefix}/:path*`, permanent: false }]
      : [];
  },
};

export default nextConfig;
