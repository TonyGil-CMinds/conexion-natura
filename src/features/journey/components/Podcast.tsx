import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type Ref, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import { episodes, type EpisodeId, type Portrait } from '../config/episodes';
import { ease, platforms, type Copy } from '../config/journey';
import { useInOut } from '../hooks/useInOut';
import { Icon } from './Icon';
import { OnAir } from './OnAir';
import { RaicesBadge, RaicesLogo } from './RaicesLogo';
import { SocialIcon } from './SocialIcon';
import { Waveform } from './Waveform';
import s from './Podcast.module.css';

/** El más reciente: el reproductor parte de él y su píldora lleva el aviso. */
const LATEST = episodes.length - 1;

/**
 * El tono de cada píldora, en ciclo, y la mancha que va detrás de la cara: la
 * del otro color, para que la cara no se funda con su píldora.
 */
const tones = ['lime', 'sun', 'clay', 'olive'] as const;
const blobs = { lime: 'sun', sun: 'lime', clay: 'sun', olive: 'lime' } as const;
const blobSize = { lime: [602, 602], sun: [330, 329] } as const;

/** Lo que tarda la cara en volar de la píldora al reproductor, en segundos. */
const FLIGHT = 0.78;
/** Crédito que pide la licencia CC BY-SA del retrato de Silvia Vásquez-Lavado. */
const CREDIT_HREF = 'https://commons.wikimedia.org/wiki/File:SilviaVasquezLavado_Vinson2016_(cropped).jpg';

function clock(value: number) {
  return [Math.floor(value / 60), Math.floor(value % 60)].map((n) => String(n).padStart(2, '0')).join(':');
}

function portraitOf(item: typeof episodes[number]): Portrait | undefined {
  return 'portrait' in item ? item.portrait : undefined;
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Coloca el recorte para que su cuadrado `face` llene el círculo. */
function frame({ width, height, face: [x, y, side] }: Portrait): CSSProperties {
  return {
    width: `${100 / side}%`,
    left: `${(-x / side) * 100}%`,
    top: `${((-y * height) / (side * width)) * 100}%`,
  };
}

function Cutout({ portrait, size }: { portrait?: Portrait; size: number }) {
  return portrait
    ? <Image className={s.portrait} src={portrait.src} alt="" width={portrait.width} height={portrait.height}
      sizes={`${Math.ceil(size / portrait.face[2])}px`} style={frame(portrait)} />
    : <RaicesBadge className={s.mark} />;
}

function Face({ portrait, blob }: { portrait?: Portrait; blob: 'lime' | 'sun' }) {
  const [width, height] = blobSize[blob];
  return (
    <span className={s.face} data-face style={{ '--cookie': `url(/journey/raices/blob-${blob}.svg)` } as CSSProperties}>
      <Image className={s.blob} src={`/journey/raices/blob-${blob}.svg`} alt="" width={width} height={height} />
      <span className={s.sitter}><Cutout portrait={portrait} size={136} /></span>
    </span>
  );
}

/**
 * Las píldoras crecen al acercarse al centro de la pantalla y menguan al
 * alejarse, como en un carrete. Se mide en cada cuadro de scroll y no con
 * ScrollTrigger, por lo mismo que `useInOut`: la ruta cambia de alto al abrir
 * una parada. Se mide el `li`, que no escala, y se escala el botón: si no, la
 * escala se mediría a sí misma.
 */
function useReel(list: RefObject<HTMLOListElement | null>) {
  useLayoutEffect(() => {
    const root = list.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const rows = Array.from(root.children) as HTMLElement[];
      const pills = rows.map((row) => row.firstElementChild as HTMLElement);
      const last = pills.map(() => 1);
      let frame = 0;

      const measure = () => {
        frame = 0;
        // El centro de lo que se ve, bajo la barra fija.
        const middle = innerHeight * 0.55;
        const depth = innerWidth > 800 ? 0.24 : 0.12;
        rows.forEach((row, i) => {
          const box = row.getBoundingClientRect();
          const away = Math.min(1, Math.abs(box.top + box.height / 2 - middle) / (innerHeight * 0.62));
          const scale = Math.round((1 - depth * away * away) * 1000) / 1000;
          if (scale === last[i]) return;
          last[i] = scale;
          gsap.to(pills[i], { scale, duration: 0.6, ease: 'power3.out', overwrite: true });
        });
      };
      const request = () => { frame ||= requestAnimationFrame(measure); };

      measure();
      addEventListener('scroll', request, { passive: true });
      addEventListener('resize', request);
      return () => {
        cancelAnimationFrame(frame);
        removeEventListener('scroll', request);
        removeEventListener('resize', request);
        gsap.killTweensOf(pills);
        gsap.set(pills, { clearProps: 'transform' });
      };
    });

    return () => media.revert();
  }, [list]);
}

/**
 * La mancha del disco gira como un vinilo mientras suena. No se para en seco:
 * se anima la velocidad del giro, que arranca y frena con inercia. `still` gira
 * al revés a la par, y así se queda quieto dentro de lo que gira: es la luz del
 * degradado del dock, que no debe dar vueltas con la silueta.
 */
function useSpin(target: RefObject<HTMLElement | null>, playing: boolean, still?: RefObject<HTMLElement | null>) {
  const spin = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const turn = { duration: 16, ease: 'none' };
      const timeline = gsap.timeline({ repeat: -1 }).to(target.current, { rotation: '+=360', ...turn }, 0);
      if (still?.current) timeline.to(still.current, { rotation: '-=360', ...turn }, 0);
      spin.current = timeline.timeScale(0);
      return () => { spin.current = null; };
    });
    return () => media.revert();
  }, [target, still]);

  useEffect(() => {
    if (spin.current) gsap.to(spin.current, { timeScale: playing ? 1 : 0, duration: playing ? 1.4 : 1, ease: 'power2.inOut', overwrite: true });
  }, [playing]);
}

/**
 * La cara de la píldora vuela hasta el disco del reproductor: un clon fijo sobre
 * todo, que se mueve en arco —`x` e `y` con curvas distintas— mientras crece o
 * mengua al tamaño del disco. Va al primer disco que esté a la vista (el del
 * reproductor o el del dock) y solo si la píldora también lo está.
 * Devuelve si hay vuelo, para que el disco espere a que aterrice.
 */
function fly(source: HTMLElement | null | undefined, targets: (HTMLElement | null)[]) {
  if (!source || calm()) return false;
  const seen = (box: DOMRect) => box.bottom > 0 && box.top < innerHeight && box.width > 0;
  const from = source.getBoundingClientRect();
  const target = targets.find((node) => node && seen(node.getBoundingClientRect()));
  if (!target || !seen(from)) return false;
  const to = target.getBoundingClientRect();

  // El clon lleva su galleta en línea (`--cookie`): no depende de la píldora de la que sale.
  const ghost = source.cloneNode(true) as HTMLElement;
  ghost.removeAttribute('data-face');
  Object.assign(ghost.style, {
    position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`,
    margin: '0', zIndex: 'calc(var(--z-header) + 1)', pointerEvents: 'none',
  });
  document.body.append(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  gsap.timeline({ onComplete: () => ghost.remove() })
    .to(ghost, { x: dx, duration: FLIGHT, ease: 'power3.inOut' }, 0)
    .to(ghost, { y: dy, duration: FLIGHT, ease: 'back.in(1.6)' }, 0)
    .to(ghost, { scale: to.width / from.width, duration: FLIGHT, ease: 'power2.inOut' }, 0)
    .to(ghost, { rotation: dx < 0 ? -18 : 18, duration: FLIGHT / 2, ease: 'sine.out', yoyo: true, repeat: 1 }, 0)
    .to(ghost, { opacity: 0, duration: 0.14, ease: 'none' }, FLIGHT - 0.08);
  // El disco acusa el golpe al llegar.
  gsap.fromTo(target, { scale: 1 }, { scale: 0.9, duration: 0.12, ease: 'power2.in', delay: FLIGHT - 0.1, yoyo: true, repeat: 1, overwrite: true,
    onComplete: () => { gsap.fromTo(target, { scale: 0.96 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.35)', overwrite: true, clearProps: 'transform' }); } });
  return true;
}

/** Marquesina del dock: píxeles por segundo y pausa con el principio del título a la vista. */
const MARQUEE_SPEED = 42;
const MARQUEE_REST = 1.4;

/**
 * En el dock el título no cabe, y cortado con puntos suspensivos no se entiende:
 * pasa de derecha a izquierda a velocidad constante, con una segunda copia para
 * que la vuelta no tenga costura, y se detiene un momento cada vez que el
 * principio vuelve a su sitio. Si cabe, o con movimiento reducido, se queda
 * quieto (cortado). El estado lo marca `data-moving`, escrito aquí y no por React.
 */
function Marquee({ text, lang }: { text: string; lang?: string }) {
  const frame = useRef<HTMLElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const box = frame.current;
    const track = line.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!box || !track || !first) return;
    let tween: gsap.core.Tween | undefined;
    const measure = () => {
      tween?.kill();
      gsap.set(track, { x: 0 });
      box.dataset.moving = 'true';
      const width = first.offsetWidth;
      if (width <= box.clientWidth || calm()) {
        box.dataset.moving = 'false';
        return;
      }
      const run = width + parseFloat(getComputedStyle(track).columnGap);
      tween = gsap.fromTo(track, { x: 0 }, {
        x: -run, duration: run / MARQUEE_SPEED, ease: 'none',
        repeat: -1, delay: MARQUEE_REST, repeatDelay: MARQUEE_REST,
      });
    };
    measure();
    // La fuente puede llegar después y cambiar el ancho del título.
    let live = true;
    document.fonts.ready.then(() => { if (live) measure(); });
    addEventListener('resize', measure);
    return () => { live = false; removeEventListener('resize', measure); tween?.kill(); };
  }, [text]);
  return (
    <strong ref={frame} className={s.marquee} lang={lang} title={text}>
      <span ref={line}>
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </strong>
  );
}

type DiscProps = {
  ref?: Ref<HTMLButtonElement>;
  id: EpisodeId;
  portrait?: Portrait;
  playing: boolean;
  landing: number;
  label: string;
  className?: string;
  /** La galleta en degradado, como en el dock del diseño, en vez de lima plana. */
  tinted?: boolean;
  onClick: () => void;
};

/**
 * El disco: la cara de quien habla sobre la mancha, que gira mientras suena. La
 * cara nueva entra con un muelle cuando aterriza la que vuela desde la píldora
 * (`landing`); el icono de reproducir y pausar gira al cambiar.
 */
function Disc({ ref, id, portrait, playing, landing, label, className, tinted, onClick }: DiscProps) {
  const orbit = useRef<HTMLSpanElement>(null);
  const paint = useRef<HTMLSpanElement>(null);
  useSpin(orbit, playing, paint);
  return (
    <button ref={ref} type="button" className={`${s.disc} ${className ?? ''}`} data-playing={playing}
      aria-label={label} onClick={onClick}>
      <span className={s.lens}>
        <span ref={orbit} className={`${s.orbit} ${tinted ? s.tinted : ''}`}>
          {tinted
            ? <span ref={paint} className={s.paint} />
            : <Image className={s.blob} src="/journey/raices/blob-lime.svg" alt="" width={602} height={602} />}
        </span>
        <AnimatePresence initial={false}>
          <motion.span key={id} className={s.sitter}
            initial={{ opacity: 0, scale: 0.55, y: '22%' }}
            animate={{ opacity: 1, scale: 1, y: '0%', transition: { type: 'spring', stiffness: 420, damping: 19, delay: landing } }}
            exit={{ opacity: 0, scale: 0.7, y: '-12%', transition: { duration: 0.22, ease } }}>
            <Cutout portrait={portrait} size={84} />
          </motion.span>
        </AnimatePresence>
      </span>
      <span className={s.cue}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={playing ? 'pause' : 'play'} initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.4, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3, ease }}>
            <Icon name={playing ? 'pause' : 'play'} size={16} />
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

export function Podcast({ copy }: { copy: Copy['podcast'] }) {
  const root = useRef<HTMLElement>(null);
  const reel = useRef<HTMLOListElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLButtonElement>(null);
  const dockDisc = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState<number>(LATEST);
  /** Si ya sonó algo y el reproductor está a la vista: de eso cuelga el dock. */
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(true);
  /** Lo que espera la cara nueva del disco: el vuelo, si lo hay. */
  const [landing, setLanding] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const episode = episodes[index];
  const portrait = portraitOf(episode);
  const roles: Partial<Record<EpisodeId, string>> = copy.roles;
  const role = roles[episode.id];

  useInOut(root);
  useReel(reel);

  // El dock aparece cuando el reproductor sale de la pantalla con algo sonando o a medias.
  useEffect(() => {
    const node = player.current!;
    const watch = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  function toggle(i: number) {
    const sound = audio.current!;
    if (i === index && !sound.paused) {
      sound.pause();
      return;
    }
    setFailed(false);
    if (sound.src !== episodes[i].src) {
      const source = reel.current?.children[i]?.querySelector<HTMLElement>('[data-face]');
      const flying = i !== index && fly(source, [disc.current, dockDisc.current]);
      sound.src = episodes[i].src;
      setLanding(flying ? FLIGHT - 0.06 : 0);
      setElapsed(0);
      setDuration(0);
      setIndex(i);
    }
    sound.play().catch((error) => { if (error.name !== 'AbortError') setFailed(true); });
  }

  function close() {
    audio.current!.pause();
    setStarted(false);
  }

  function seek(time: number) {
    audio.current!.currentTime = time;
    setElapsed(time);
  }

  return (
    <section id="podcast" ref={root} className={s.podcast} aria-labelledby="podcast-title">
      {/* Entra entera: va fija, y por separado el rótulo de arriba quedaría siempre fuera de la banda de `useInOut`. */}
      <div className={s.intro} data-motion="rise">
        <span className={s.label}>{copy.label}</span>
        <h2 id="podcast-title" className={s.title}>
          <span className={s.hidden}>{copy.title}</span>
          <RaicesLogo className={s.logo} />
        </h2>
        <p>{copy.text}</p>
        <div className={s.platforms}>
          {Object.entries(platforms).map(([label, href]) =>
            <a key={label} href={href} target="_blank" rel="noreferrer">
              <SocialIcon name={label} />{label}
            </a>)}
        </div>
        <div ref={player} className={s.player} data-playing={playing}>
          <audio ref={audio} preload="none" onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
            onPlaying={() => { setPlaying(true); setStarted(true); }} onPause={() => setPlaying(false)}
            onError={() => { setPlaying(false); setFailed(true); }} />
          <Disc ref={disc} id={episode.id} portrait={portrait} playing={playing} landing={landing}
            label={playing ? copy.pause : copy.play} onClick={() => toggle(index)} />
          <div className={s.now}>
            <AnimatePresence initial={false} mode="wait">
              <motion.div key={episode.id} className={s.caption}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.45, ease, delay: landing * 0.5 } }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)', transition: { duration: 0.2, ease } }}>
                <strong lang={index ? 'es' : undefined}>{index ? episode.title : copy.prologue}</strong>
                <span className={s.credit}>{episode.guest}{role && <> · {role}</>}</span>
              </motion.div>
            </AnimatePresence>
            <div className={s.seek}>
              <span>{clock(elapsed)}</span>
              <Waveform audio={audio} playing={playing} duration={duration} elapsed={elapsed}
                label={copy.seek} valueText={clock(elapsed)} onSeek={seek} />
              <span>{duration ? clock(duration) : episode.duration}</span>
            </div>
          </div>
        </div>
        {failed && <p className={s.alert} role="alert">{copy.failed}</p>}
        <a className={s.credits} href={CREDIT_HREF} target="_blank" rel="noreferrer">{copy.credit}</a>
      </div>
      <OnAir on={playing} />
      <AnimatePresence>
        {started && !inView && (
          <motion.div className={s.dock} role="region" aria-label={copy.player} data-playing={playing}
            initial={{ y: '140%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '140%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            <Disc ref={dockDisc} id={episode.id} portrait={portrait} playing={playing} landing={landing}
              className={s.small} tinted label={playing ? copy.pause : copy.play} onClick={() => toggle(index)} />
            <div className={s.now}>
              <Marquee text={index ? episode.title : copy.prologue} lang={index ? 'es' : undefined} />
              <div className={s.seek}>
                <Waveform audio={audio} playing={playing} duration={duration} elapsed={elapsed}
                  label={copy.seek} valueText={clock(elapsed)} onSeek={seek} />
                <span>{duration ? clock(duration) : episode.duration}</span>
              </div>
            </div>
            <button type="button" className={s.close} aria-label={copy.close} onClick={close}>
              <Icon name="close" size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <ol ref={reel} className={s.reel} aria-label={copy.episodes}>
        {episodes.map((item, i) => {
          const selected = i === index;
          const tone = tones[i % tones.length];
          return (
            <li key={item.id} data-motion="card" data-tone={tone}>
              <button type="button" aria-current={selected ? 'true' : undefined} data-playing={selected && playing}
                onClick={() => toggle(i)}>
                <Face portrait={portraitOf(item)} blob={blobs[tone]} />
                <span className={s.copy}>
                  {i === LATEST && <span className={s.chip}>{copy.latest}</span>}
                  <strong lang={i ? 'es' : undefined}>{i ? item.title : copy.prologue}</strong>
                  <span className={s.guest}>{item.guest} <span>· {item.duration}</span></span>
                </span>
                <span className={s.play}>
                  {selected && playing
                    ? <span className={s.bars} aria-hidden="true"><i /><i /><i /><i /></span>
                    : <Icon name="play" size={18} />}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
