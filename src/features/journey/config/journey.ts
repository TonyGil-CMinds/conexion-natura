import type { Dictionary } from '@/i18n';
import { reportHref } from '@/config/reports';

export type Copy = Dictionary['journey'];
export const sections = ['inicio', 'ruta', 'podcast', 'radar'] as const;
export const stops = ['cali', 'lima', 'bogota', 'quito', 'tanusas'] as const;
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
  lima: {},
  bogota: {
    gallery: '/galeria?album=laris', video: 'https://lnkd.in/p/e_E4TYEJ',
    gathering: 'https://regenerativo.org/laris/',
  },
  quito: {
    gallery: '/galeria?album=quito', video: 'https://lnkd.in/p/e-aE3Ub5',
    gathering: '/quito', agenda: '/quito/agenda', speakers: '/quito/speakers',
  },
  tanusas: { gallery: '/galeria?album=tanusas', gathering: '/tanusas', agenda: '/tanusas/agenda' },
};

export const platforms = {
  Spotify: 'https://open.spotify.com/show/4CVU6cnk89BtO08F7ZTPnK',
  'Apple Podcasts': 'https://podcasts.apple.com/mx/podcast/somos-ra%C3%ADces/id1870408908',
  YouTube: 'https://www.youtube.com/playlist?list=PLddyk4m2Zu_PBXSGz-HJ37aUMa0kwG3bY',
};

export const ease = [0.22, 1, 0.36, 1] as const;
