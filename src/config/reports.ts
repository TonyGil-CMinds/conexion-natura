/**
 * Los informes en PDF. Pesan decenas de MB y no van en git: viven en R2 bajo
 * `informes/` y se suben con `npm run informes:subir:send`.
 *
 * El enlace es siempre `/informes/<archivo>`. En producción `next.config.ts` lo
 * redirige al bucket, así que la descarga no pasa por Vercel. En local, sin R2,
 * lo sirve la copia de `public/informes`, ignorada en git.
 */
export const REPORTS = { prefix: 'informes', source: 'public/informes' } as const;

export const reportHref = (file: string) => `/${REPORTS.prefix}/${file}`;
