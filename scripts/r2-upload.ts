/**
 * Subidas a R2 de los scripts (`upload-gallery.ts`, `upload-reports.ts`).
 *
 * Firma con las claves de R2 si están en `.env.local`. Si no —lo normal: en
 * Vercel son secretas y `vercel env pull` las trae vacías—, pide las firmas a
 * producción en `/api/galeria/firmar` con `CEIBA_GALLERY_TOKEN`. En los dos
 * casos los archivos van directos de aquí al bucket.
 */

export type Pending = {
  key: string;
  contentType: string;
  cacheControl: string;
  contentDisposition?: string;
  body: Buffer;
};

type Signed = { key: string; uploadUrl: string; headers: Record<string, string> };

export const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Firma con las claves locales si las hay; si no, pide la firma a producción. */
export async function sign(objects: Pending[]): Promise<{ publicBaseUrl: string; uploads: Signed[] }> {
  const requested = objects.map(({ key, contentType, cacheControl, contentDisposition }) => ({
    key,
    contentType,
    cacheControl,
    contentDisposition,
  }));

  if (process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY) {
    const { signGalleryUpload, publicBaseUrl } = await import('../src/lib/r2');
    return {
      publicBaseUrl: publicBaseUrl(),
      uploads: await Promise.all(requested.map((object) => signGalleryUpload(object))),
    };
  }

  const token = process.env.CEIBA_GALLERY_TOKEN;
  const site = process.env.GALLERY_SIGNER_URL ?? process.env.NEXT_PUBLIC_SITE_URL;
  if (!token || !site) {
    throw new Error(
      'Sin claves de R2 en .env.local hace falta CEIBA_GALLERY_TOKEN y NEXT_PUBLIC_SITE_URL (o GALLERY_SIGNER_URL) para que firme producción.',
    );
  }
  const endpoint = site.includes('/api/') ? site : `${site.replace(/\/+$/, '')}/api/galeria/firmar`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ objects: requested }),
  });
  if (!response.ok) {
    throw new Error(`La firma falló en ${endpoint}: ${response.status} ${await response.text()}`);
  }
  return response.json();
}

/** Sube con la URL firmada, salvo que ya esté arriba con el mismo tamaño. */
export async function put(object: Pending, signed: Signed, publicBaseUrl: string) {
  const head = await fetch(`${publicBaseUrl}/${object.key}`, { method: 'HEAD' }).catch(() => null);
  if (head?.ok && Number(head.headers.get('content-length')) === object.body.length) {
    return 'skipped' as const;
  }
  const response = await fetch(signed.uploadUrl, {
    method: 'PUT',
    headers: signed.headers,
    body: new Uint8Array(object.body),
  });
  if (!response.ok) throw new Error(`${object.key}: ${response.status} ${await response.text()}`);
  return 'uploaded' as const;
}
