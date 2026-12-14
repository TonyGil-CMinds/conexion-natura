import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import { localePath, type Locale } from '@/i18n';
import { platforms, type Copy } from '../config/journey';
import s from './Footer.module.css';

/**
 * Redes del pie, en el orden del diseño. Los iconos son los SVG de Figma con su
 * color propio, por eso van como imagen y no como máscara. WhatsApp aún no tiene
 * enlace: mientras sea `null` sale como `<a>` sin `href`, un marcador que se ve
 * pero no navega.
 */
const social: { name: string; icon: string; href: string | null }[] = [
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@NaturaTechLAC/featured' },
  { name: 'WhatsApp', icon: 'whatsapp', href: null },
  { name: 'Apple Podcasts', icon: 'apple-podcasts', href: platforms['Apple Podcasts'] },
  { name: 'Spotify', icon: 'spotify', href: platforms.Spotify },
];

// Logos de los socios a 10× su medida de Figma. Cada uno trae ya su filete a la derecha.
const marks = [
  ['bidlab', 'BID Lab', 1493, 358], ['cminds', 'C Minds', 1476, 358],
  ['flag', '', 407, 261], ['sverige', 'Sverige', 538, 300], ['separator', '', 358, 13],
  ['france', 'France', 943, 386], ['amazonia', 'Amazonía Siempre', 612, 358],
  ['climate', 'Climate Collective', 1078, 358], ['bid', 'BID', 692, 261],
] as const;

type Props = { copy: Copy; locale: Locale };

export function Footer({ copy, locale }: Props) {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = hero.current!;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // El estado de reposo es el de Figma y lo pinta el CSS: la entrada solo parte de él, así que si
      // el script falla el pie se ve entero.
      // Corta: los enlaces de abajo están a la vista antes de medio segundo.
      const motion = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1 } })
        .from('.' + s.scenery, { yPercent: -6, scale: 1.1, duration: 1.5 }, 0)
        .from('.' + s.bird, { yPercent: 14, duration: 1.3 }, 0)
        .from('.' + s.letters, { yPercent: 30, opacity: 0 }, .05)
        .from('.' + s.partners + ' > *', { y: 14, opacity: 0, stagger: .03, duration: .7 }, .2)
        .from('.' + s.lower, { y: 10, opacity: 0, duration: .7 }, .3);
      // Con un observador y no con el evento de scroll: un salto al final, o la página cambiando de
      // alto sin desplazarse, no emiten scroll, y el pie se quedaba en su estado de partida.
      const shown = (box: DOMRect) =>
        Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0) >= node.offsetHeight * .25;
      // Si ya asoma al montar, se queda como está: animarlo enseñaría el final y luego la entrada.
      if (shown(node.getBoundingClientRect())) motion.progress(1);
      const watch = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= .25) motion.play();
        // Solo puede salir por abajo, al volver arriba: fuera de la vista, se rearma sin que se vea.
        else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) motion.pause(0);
      }, { threshold: [0, .25] });
      watch.observe(node);
      const pan = gsap.quickTo('.' + s.scene, 'x', { duration: 1.1, ease: 'power3.out' });
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') pan((e.clientX / node.clientWidth - .5) * 19);
      };
      node.addEventListener('pointermove', move);
      return () => {
        watch.disconnect();
        node.removeEventListener('pointermove', move);
      };
    }, node);
    return () => media.revert();
  }, []);

  return (
    <footer id="ceiba-footer" ref={hero} className={s.hero}>
      <div className={s.scenery}>
        <div className={s.scene}>
          <div className={s.frame}>
            {/*
              * El fondo de Figma es un SVG con nueve desenfoques gaussianos y ruido
              * (`_assets-src/journey/footer-backdrop.svg`). El navegador lo rasterizaba
              * a casi 3000 px en cada repintado, y el parallax repinta a cada movimiento
              * del ratón: el pie iba a tirones. Es todo degradado liso —el ruido queda
              * bajo el desenfoque—, así que va rasterizado a 1/6 con sharp: 30 KB, y al
              * ampliarlo no cambia ni un nivel de color de media.
              */}
            <div className={s.backdrop}>
              <Image src="/journey/footer/backdrop.webp" alt="" width={382} height={518} unoptimized />
            </div>
            <Image src="/journey/footer/ceiba.svg" alt="CEIBA" width={1195} height={332} className={s.letters} />
            <div className={s.bird}>
              <Image src="/journey/hummingbird.png" alt="" width={1080} height={566} unoptimized />
            </div>
          </div>
        </div>
      </div>
      <Image src="/journey/footer/band.png" alt="" width={1024} height={168} className={s.band} />
      <div className={s.partners} role="group" aria-label={copy.partners}>
        {marks.map(([id, alt, width, height]) =>
          <Image key={id} src={`/journey/${id}.svg`} width={width} height={height} alt={alt} />)}
      </div>
      <div className={s.lower}>
        <p className={s.rights}>{copy.rights}</p>
        <nav aria-label={copy.social}>
          {social.map(({ name, icon, href }) => {
            const image = <Image src={`/journey/footer/${icon}.svg`} width={19} height={19} alt="" />;
            return href
              ? <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{image}</a>
              // Sin enlace todavía: se ve, pero ni navega ni se anuncia.
              : <a key={name} aria-hidden="true">{image}</a>;
          })}
        </nav>
        <div className={s.legal}>
          <Link href={localePath(locale, '/terminos')}>{copy.legal}</Link>
          <Link href={localePath(locale, '/privacidad')}>{copy.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
