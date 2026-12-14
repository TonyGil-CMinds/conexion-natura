/**
 * Retrato recortado (PNG con transparencia) y su encuadre en el círculo de la
 * píldora: `face` es el cuadrado de la cara, con `x` en fracción del ancho, `y`
 * en fracción del alto y el lado en fracción del ancho. Una `y` negativa deja
 * aire sobre la cabeza cuando el recorte llega al canto de la foto.
 */
export type Portrait = {
  src: string;
  width: number;
  height: number;
  face: readonly [x: number, y: number, side: number];
};

/*
 * Retratos: los recortes de las piezas de Somos Raíces en Figma (MARCAS › CEIBA).
 * Los que faltaban se recortaron aquí desde fotos públicas:
 * - Josefina Klinger: dominio público, Departamento de Estado de EE. UU.
 *   (Wikimedia Commons, International Women of Courage 2022).
 * - Silvia Vásquez-Lavado: «Curlysil», CC BY-SA 4.0 (Wikimedia Commons). Pide
 *   crédito: va en `podcast.credits`, y el recorte hereda la licencia.
 * - Constanza Gómez Mont: su foto de autora en Unite.AI.
 * - WarīNkwī Flores: su foto de ponente en Trellis.
 * Las dos últimas no son de licencia libre: hay que confirmar el permiso.
 * Sin retrato, la píldora lleva la insignia del podcast.
 */
const portraits = {
  'gomez-mont': { src: '/journey/raices/constanza-gomez-mont.png', width: 341, height: 341, face: [0.1, -0.02, 0.8] },
  klinger: { src: '/journey/raices/josefina-klinger.png', width: 332, height: 332, face: [0.02, -0.06, 0.96] },
  koupermann: { src: '/journey/raices/joel-koupermann.png', width: 385, height: 901, face: [0.02, -0.04, 0.96] },
  'vasquez-lavado': { src: '/journey/raices/silvia-vasquez-lavado.png', width: 1000, height: 1251, face: [0.1, 0.02, 0.8] },
  flores: { src: '/journey/raices/warinkwi-flores.png', width: 800, height: 728, face: [0.18, -0.05, 0.7] },
  cabnal: { src: '/journey/raices/lola-cabnal.png', width: 1290, height: 1935, face: [0.22, 0.2, 0.55] },
  tzab: { src: '/journey/raices/quetzal-tzab.png', width: 1372, height: 772, face: [0.28, 0, 0.42] },
  mcbreen: { src: '/journey/raices/james-mcbreen.png', width: 827, height: 752, face: [0.12, 0, 0.7] },
} satisfies Record<string, Portrait>;

// Fuente del catálogo de Somos Raíces: https://anchor.fm/s/10de6c1d0/podcast/rss
// `id` es la clave del cargo de cada voz en el diccionario (`podcast.roles`).
export const episodes = [
  {
    id: 'gomez-mont', title: 'Somos Raíces', guest: 'Constanza Gómez Mont', duration: '01:56', portrait: portraits['gomez-mont'],
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/114459743/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-0-23%2F416712406-44100-2-459c4a40f99d.mp3',
  },
  {
    id: 'klinger', title: 'Con el Mar en el Corazón', guest: 'Josefina Klinger', duration: '22:12', portrait: portraits.klinger,
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/114460381/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-0-23%2F416715084-44100-2-0426263aea781.mp3',
  },
  {
    id: 'koupermann', title: 'Ser Semillas Hasta Volvernos Ceibas', guest: 'Joel Koupermann', duration: '18:19', portrait: portraits.koupermann,
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/114743174/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-0-29%2F417088621-44100-2-8a549523a3e4d.mp3',
  },
  {
    id: 'vasquez-lavado', title: 'El Poder Reparador de la Naturaleza', guest: 'Silvia Vásquez-Lavado', duration: '19:34',
    portrait: portraits['vasquez-lavado'],
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/115150274/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-1-7%2F417630912-44100-2-f828bdfc1f7e2.mp3',
  },
  {
    id: 'flores', title: 'Identidad, dignidad y soberanía de los datos', guest: 'WarīNkwī Flores', duration: '37:34',
    portrait: portraits.flores,
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/116102410/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-1-26%2F418899917-44100-2-bef819d9b9101.mp3',
  },
  {
    id: 'cabnal', title: 'Liderazgo y Educación Territorial', guest: 'Lola Cabnal', duration: '19:41', portrait: portraits.cabnal,
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/118945327/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-3-23%2F422728566-44100-2-02bda6f6529c.mp3',
  },
  {
    id: 'tzab', title: 'La Certeza Territorial Indígena', guest: 'Quetzal Tzab', duration: '21:09', portrait: portraits.tzab,
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/119305756/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-3-30%2F423229546-44100-2-4c5b96f8985f8.mp3',
  },
  {
    id: 'mcbreen', title: 'Innovando sin Tecnosolucionismo', guest: 'James McBreen', duration: '20:55', portrait: portraits.mcbreen,
    src: 'https://anchor.fm/s/10de6c1d0/podcast/play/119660176/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-4-7%2F423714327-44100-2-ba9f162f9837c.mp3',
  },
] as const satisfies readonly { id: string; title: string; guest: string; duration: string; src: string; portrait?: Portrait }[];

export type EpisodeId = typeof episodes[number]['id'];
