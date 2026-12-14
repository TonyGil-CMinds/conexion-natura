import type { Dictionary } from '@/i18n';
import { reportHref } from '@/config/reports';

export type Copy = Dictionary['journey'];
export const sections = ['inicio', 'ruta', 'podcast', 'radar'] as const;
export const stops = ['cali', 'cop30', 'lima', 'bogota', 'quito', 'tanusas'] as const;
export type Stop = typeof stops[number];
// Lo que nació en una parada: va en la ruta junto a ella y abre su propia ficha,
// pero no es una parada (ni cuenta en la regla ni en el índice).
export const milestones = { consejo: 'cali' } as const satisfies Record<string, Stop>;
export type Milestone = keyof typeof milestones;
export type Chapter = Stop | Milestone;
export type Story = Chapter | 'about';
export const isMilestone = (key: Chapter): key is Milestone => key in milestones;
export const stopOf = (key: Chapter): Stop => isMilestone(key) ? milestones[key] : key;

export const art = {
  cali: '/hero/CEIBA DIA 1 202518.jpg',
  consejo: '/journey/consejo.webp',
  cop30: '/journey/cop30.webp',
  lima: '/journey/ictc.webp',
  bogota: '/journey/laris/37.webp',
  quito: '/journey/quito.webp',
  tanusas: '/journey/tanusas.webp',
  about: '/journey/foliage.png',
} satisfies Record<Story, string>;

export const materials: Record<Story, Partial<Record<keyof Copy['links'], string>>> = {
  about: { community: 'https://www.naturatech.org/ceiba' },
  cali: {
    report: reportHref('ceiba-cali-2025.pdf'),
    gallery: 'https://www.naturatech.org/galeriaceiba',
    chapters: 'https://youtube.com/playlist?list=PLddyk4m2Zu_Nbx7Y23PZz5HpoLvcKAzOW',
    soundtrack: 'https://youtube.com/playlist?list=PLddyk4m2Zu_N33durnmjtN9sY1xScWkCB',
  },
  consejo: {},
  cop30: { gallery: '/galeria?album=cop30' },
  lima: {},
  bogota: {
    gallery: '/galeria?album=laris', video: 'https://lnkd.in/p/e_E4TYEJ',
    gathering: 'https://regenerativo.org/laris/',
  },
  quito: { gallery: '/galeria?album=quito' },
  tanusas: { gallery: '/galeria?album=tanusas', gathering: '/tanusas', agenda: '/tanusas/agenda' },
};

/**
 * Quienes estuvieron en una parada: su chip lleva retrato, nombre y LinkedIn.
 * Sin retrato, sus iniciales; sin LinkedIn, el chip no enlaza. Cada persona se
 * define una vez y las paradas la citan: varias repiten.
 *
 * Retratos (192 px, cara centrada) en `public/journey/people/`:
 * - Los del podcast (`episodes.ts`), con su misma procedencia.
 * - Delia Barriga: su foto de perfil en fablabs.io.
 * - Beno Juárez: un fotograma de su vídeo del ICTC (`films.lima`).
 * - Juan David Ferreira: la de su ficha en el equipo de Latimpacto.
 * - Edwin Gómez Medrano: la de su entrevista en Forbes Centroamérica (IA-GROS).
 * - Rodrigo Rodríguez (Tornquist): la de su página de autor en Infobae, que
 *   solo existe a 80 px y aquí va ampliada.
 * Las de Delia, Juan David, Edwin y Rodrigo no son de licencia libre: hay que
 * confirmar el permiso.
 *
 * Los LinkedIn se buscaron uno a uno. Sin el suyo: Quetzal Tzab y Rodrigo
 * Rodríguez (Asociación Civil Sustentar). El de Juan David Ferreira sale de su
 * ficha en BIME. El de Edwin Gómez Medrano es el de su nombre completo, Edwin
 * Alexander, que la lista del Consejo confirma como el de IA-GROS.
 *
 * COP30 cita solo a integrantes del Consejo CEIBA (la lista de Mailchimp del
 * Consejo); Lima, a sus ponentes, que pueden no serlo.
 */
export type Person = { name: string; photo?: string; linkedin?: string };

const photo = (id: string) => `/journey/people/${id}.webp`;
const linkedin = (handle: string) => `https://www.linkedin.com/in/${handle}/`;

const people = {
  gomezMont: { name: 'Constanza Gómez Mont', photo: photo('constanza-gomez-mont'), linkedin: linkedin('constanzagomezmont') },
  klinger: { name: 'Josefina Klinger', photo: photo('josefina-klinger'), linkedin: linkedin('josefina-klinger-4aab69194') },
  rodriguez: { name: 'Rodrigo Rodríguez', photo: photo('rodrigo-rodriguez') },
  cabnal: { name: 'Lola Cabnal', photo: photo('lola-cabnal'), linkedin: linkedin('lola-cabnal-17063660') },
  ferreira: { name: 'Juan David Ferreira', photo: photo('juan-david-ferreira'), linkedin: linkedin('juan-david-ferreira-8a6526117') },
  gomezMedrano: {
    name: 'Edwin Gómez Medrano', photo: photo('edwin-gomez-medrano'),
    linkedin: linkedin('edwin-alexander-g%C3%B3mez-medrano-978426213'),
  },
  flores: { name: 'WarīNkwī Flores', photo: photo('warinkwi-flores'), linkedin: linkedin('wariflores') },
  tzab: { name: 'Quetzal Tzab', photo: photo('quetzal-tzab') },
  juarez: { name: 'Beno Juárez', photo: photo('beno-juarez'), linkedin: linkedin('benojuarez') },
  barriga: { name: 'Delia Barriga', photo: photo('delia-barriga'), linkedin: linkedin('deliabarriga') },
} satisfies Record<string, Person>;

/** `label` es la clave de su rótulo en el diccionario (`crews`). */
export type Crew = { label: 'speakers' | 'voices'; people: Person[] };

export const crews: Partial<Record<Stop, Crew>> = {
  // Quienes del Consejo estuvieron en las dos sesiones de la Zona Verde, sin repetir.
  cop30: {
    label: 'voices',
    people: [people.gomezMont, people.klinger, people.rodriguez, people.cabnal, people.ferreira,
      people.gomezMedrano, people.flores],
  },
  lima: {
    label: 'speakers',
    people: [people.cabnal, people.flores, people.tzab, people.juarez, people.barriga],
  },
};

export const platforms = {
  Spotify: 'https://open.spotify.com/show/4CVU6cnk89BtO08F7ZTPnK',
  'Apple Podcasts': 'https://podcasts.apple.com/mx/podcast/somos-ra%C3%ADces/id1870408908',
  YouTube: 'https://www.youtube.com/playlist?list=PLddyk4m2Zu_PBXSGz-HJ37aUMa0kwG3bY',
};

export const ease = [0.22, 1, 0.36, 1] as const;

/**
 * El vídeo de una parada, que junta `page.tsx`: de la galería (en producción
 * del bucket, en local de `public/img`) o de `films`. La ficha enseña su
 * portada y lo abre a pantalla completa (`Film`); `vertical` la pone en vertical.
 *
 * Es un archivo (`src`), que suena con los controles de CEIBA, o un vídeo de
 * YouTube (`youtube`, su id), que suena en el reproductor de YouTube dentro de
 * la misma capa: sus condiciones no dejan taparlo ni manejarlo por encima.
 */
export type Footage = ({ src: string } | { youtube: string }) & { poster: string; vertical?: boolean };
export type Video = Footage & { title: string };
export type Videos = Partial<Record<Stop, Video>>;

/**
 * Los vídeos que no salen de la galería. Los archivos viven en
 * `public/journey/film`, recodificados para la web (720 × 1280, H.264, unos
 * 8 MB); la portada de uno de YouTube es su miniatura, guardada aquí para no
 * pedirle nada a YouTube hasta que se pulse. Su título va en el diccionario
 * (`film.titles`) y `page.tsx` los junta con los de la galería.
 */
export const films = {
  // El recap de Cali en el canal de NaturaTech («Sueños de un colibrí»).
  cali: { youtube: 'RWM2R4UhTDE', poster: '/journey/film/ceiba-cali-recap.webp' },
  // Beno Juárez (REGEN) en el ICTC. Su portada es el fotograma del segundo 4.
  lima: { src: '/journey/film/ictc-beno-juarez.mp4', poster: '/journey/film/ictc-beno-juarez.webp', vertical: true },
} satisfies Partial<Record<Stop, Footage>>;
