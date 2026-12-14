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
  lima: '/journey/crown.png',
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
 * - Beno Juárez: la foto del artículo de Make sobre él (2014). LinkedIn no deja
 *   leer sus perfiles a un cliente automático: su foto de allí hay que bajarla a mano.
 * Las dos últimas no son de licencia libre: hay que confirmar el permiso.
 *
 * Los LinkedIn se buscaron uno a uno. Sin el suyo: Daning Montaño, Quetzal
 * Tzab, Rodrigo Rodríguez (Asociación Civil Sustentar) y Juan David Ferreira
 * (Latimpacto). El de Edwin Gómez Medrano es el de su nombre completo, Edwin
 * Alexander, que la lista del Consejo confirma como el de IA-GROS.
 *
 * COP30 cita solo a integrantes del Consejo CEIBA (la lista de Mailchimp del
 * Consejo); Lima, a sus ponentes, que pueden no serlo: Daning Montaño no lo es.
 */
export type Person = { name: string; photo?: string; linkedin?: string };

const photo = (id: string) => `/journey/people/${id}.webp`;
const linkedin = (handle: string) => `https://www.linkedin.com/in/${handle}/`;

const people = {
  gomezMont: { name: 'Constanza Gómez Mont', photo: photo('constanza-gomez-mont'), linkedin: linkedin('constanzagomezmont') },
  klinger: { name: 'Josefina Klinger', photo: photo('josefina-klinger'), linkedin: linkedin('josefina-klinger-4aab69194') },
  rodriguez: { name: 'Rodrigo Rodríguez' },
  cabnal: { name: 'Lola Cabnal', photo: photo('lola-cabnal'), linkedin: linkedin('lola-cabnal-17063660') },
  ferreira: { name: 'Juan David Ferreira' },
  buenadicha: { name: 'César Buenadicha', linkedin: linkedin('c%C3%A9sar-buenadicha-0521a810') },
  gomezMedrano: { name: 'Edwin Gómez Medrano', linkedin: linkedin('edwin-alexander-g%C3%B3mez-medrano-978426213') },
  flores: { name: 'WarīNkwī Flores', photo: photo('warinkwi-flores'), linkedin: linkedin('wariflores') },
  montano: { name: 'Daning Montaño' },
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
      people.buenadicha, people.gomezMedrano, people.flores],
  },
  lima: {
    label: 'speakers',
    people: [people.cabnal, people.flores, people.montano, people.tzab, people.juarez, people.barriga],
  },
};

export const platforms = {
  Spotify: 'https://open.spotify.com/show/4CVU6cnk89BtO08F7ZTPnK',
  'Apple Podcasts': 'https://podcasts.apple.com/mx/podcast/somos-ra%C3%ADces/id1870408908',
  YouTube: 'https://www.youtube.com/playlist?list=PLddyk4m2Zu_PBXSGz-HJ37aUMa0kwG3bY',
};

export const ease = [0.22, 1, 0.36, 1] as const;

/**
 * El vídeo de una parada, sacado de la galería (`page.tsx`): en producción del
 * bucket, en local de `public/img`. La ficha enseña su portada y lo abre a
 * pantalla completa (`Film`).
 */
export type Video = { src: string; poster: string; title: string };
export type Videos = Partial<Record<Stop, Video>>;
