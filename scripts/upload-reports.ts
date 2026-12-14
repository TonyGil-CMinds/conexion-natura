/**
 * Sube los informes en PDF a R2 (`src/config/reports.ts`).
 *
 *   npm run informes:subir        # solo lista lo que subiría
 *   npm run informes:subir:send   # sube de verdad
 *
 * Lee `public/informes/*.pdf`, ignorada en git, y sube cada uno a
 * `informes/<archivo>` para verse en el navegador (`inline`), no para
 * descargarse. Los nombres, en minúsculas y sin espacios: la firma no admite
 * otros. Firma como la galería (`r2-upload.ts`), y lo que ya está arriba con el
 * mismo tamaño se salta.
 */
import { config } from 'dotenv';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { REPORTS } from '../src/config/reports';
import { mb, put, sign, type Pending } from './r2-upload';

config({ path: ['.env.local', '.env'], quiet: true });

const shouldSend = process.argv.includes('--send');

/** Un día, como las fotos: un informe corregido se sube con el mismo nombre. */
const CACHE_REPORT = 'public, max-age=86400';

async function main() {
  const files = (await readdir(REPORTS.source)).filter((file) => file.toLowerCase().endsWith('.pdf'));
  if (!files.length) {
    console.log(`No hay PDF en ${REPORTS.source}.`);
    return;
  }

  const objects: Pending[] = await Promise.all(
    files.map(async (file) => ({
      key: `${REPORTS.prefix}/${file}`,
      contentType: 'application/pdf',
      cacheControl: CACHE_REPORT,
      contentDisposition: `inline; filename="${file}"`,
      body: await readFile(path.join(REPORTS.source, file)),
    })),
  );
  for (const object of objects) console.log(`  ${object.key} (${mb(object.body.length)})`);

  if (!shouldSend) {
    console.log('\nNo se subió nada. Usa `npm run informes:subir:send` para subirlos.');
    return;
  }

  const { publicBaseUrl, uploads } = await sign(objects);
  const byKey = new Map(uploads.map((upload) => [upload.key, upload]));
  for (const object of objects) {
    const result = await put(object, byKey.get(object.key)!, publicBaseUrl);
    console.log(`  ${result === 'skipped' ? '= ya estaba' : '↑ subido'}: ${publicBaseUrl}/${object.key}`);
  }
}

main().catch((error) => {
  console.error('\n❌', error instanceof Error ? error.message : error);
  process.exit(1);
});
