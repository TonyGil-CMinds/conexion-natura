import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { journeyBody, journeyCredit, journeyDisplay } from '@/fonts/journey';
import { ease, type Copy, type Video } from '../config/journey';
import { Icon } from './Icon';
import s from './Film.module.css';

type Props = { video: Video; copy: Copy['film'] };
type Layer<V extends Video> = { video: V; copy: Copy['film']; close: () => void };

const clock = (value: number) => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;

/** Tras tanto sin mover el puntero, mientras suena, los controles se apartan. */
const IDLE_MS = 2600;

const layer = `${s.overlay} ${journeyBody.variable} ${journeyCredit.variable} ${journeyDisplay.variable}`;

/**
 * Un vídeo en la ficha: su portada con el botón de reproducir, y al pulsarla el
 * reproductor a pantalla completa: con los controles de CEIBA si es un archivo,
 * con el de YouTube si viene de allí.
 *
 * El reproductor va en un portal al `body`: dentro de la ficha, cualquier
 * `transform` de un ancestro (las entradas de Framer) lo dejaría fijado a él y
 * no a la pantalla. Por eso lleva también las variables de las fuentes.
 */
export function Film({ video, copy }: Props) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button ref={trigger} type="button" className={s.poster} aria-haspopup="dialog" onClick={() => setOpen(true)}
        data-vertical={video.vertical || undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element -- la portada viene de la galería (el bucket, por el mismo dominio) y no pasa por el optimizador */}
        <img src={video.poster} alt="" loading="lazy" decoding="async" />
        <span className={s.cue}><Icon name="play" size={22} /></span>
        <span className={s.label}><span>{copy.watch}</span>{video.title}</span>
      </button>
      {createPortal(
        <AnimatePresence onExitComplete={() => trigger.current?.focus({ preventScroll: true })}>
          {open && ('youtube' in video
            ? <Embed key="player" video={video} copy={copy} close={close} />
            : <Player key="player" video={video} copy={copy} close={close} />)}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

/**
 * Lo que comparten los dos reproductores al abrir: pantalla completa (el clic en
 * la portada todavía cuenta como gesto del usuario, que es lo que pide) y la
 * página quieta debajo. Donde no hay pantalla completa para un elemento
 * (iPhone), la capa fija ya ocupa la vista.
 *
 * Salir de la pantalla completa es cerrar. Pasar a la del propio reproductor de
 * YouTube no lo es: el elemento a pantalla completa cambia, pero sigue habiendo.
 */
function useTakeover(root: RefObject<HTMLDivElement | null>, leave: () => void) {
  useEffect(() => {
    const element = root.current!;
    let entered = false;
    const change = () => {
      if (document.fullscreenElement === element) entered = true;
      else if (entered && !document.fullscreenElement) leave();
    };
    document.addEventListener('fullscreenchange', change);
    element.requestFullscreen?.().catch(() => {});

    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('fullscreenchange', change);
      html.style.overflow = overflow;
    };
  }, [root, leave]);
}

/** El foco no sale del reproductor: Tab da la vuelta entre sus controles. */
function cycleFocus(root: HTMLElement, event: KeyboardEvent) {
  const focusable = Array.from(root.querySelectorAll<HTMLElement>('button, input, iframe'));
  const index = focusable.indexOf(document.activeElement as HTMLElement);
  const next = event.shiftKey ? index - 1 : index + 1;
  focusable[(next + focusable.length) % focusable.length]?.focus();
}

type TopProps = { title: string; copy: Copy['film']; leave: () => void; closer?: RefObject<HTMLButtonElement | null> };

/** El título del vídeo y el botón de cerrar, arriba. */
function Top({ title, copy, leave, closer }: TopProps) {
  return (
    <div className={s.top}>
      <strong>{title}</strong>
      <button ref={closer} type="button" className={s.close} onClick={leave} aria-label={copy.close} title={copy.close}>
        <Icon name="close" size={20} />
      </button>
    </div>
  );
}

/**
 * Un vídeo de YouTube, con su reproductor y sus controles: las condiciones de
 * YouTube no permiten taparlo ni sustituir sus controles por encima, así que
 * ocupa el hueco bajo el título sin que nada le pise. Va por el dominio sin
 * cookies (`youtube-nocookie`) y solo se carga al abrir.
 *
 * Con el foco dentro del vídeo las teclas son de YouTube; Esc sigue cerrando
 * porque sale de la pantalla completa.
 */
function Embed({ video, copy, close }: Layer<Extract<Video, { youtube: string }>>) {
  const root = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const leave = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    close();
  }, [close]);

  useTakeover(root, leave);
  useEffect(() => closer.current?.focus({ preventScroll: true }), []);

  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') leave();
      else if (event.key === 'Tab') cycleFocus(root.current!, event);
      else return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener('keydown', keys, true);
    return () => window.removeEventListener('keydown', keys, true);
  }, [leave]);

  const src = `https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&playsinline=1`;

  return (
    <motion.div ref={root} role="dialog" aria-modal="true" aria-label={video.title} className={layer}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : .35, ease }}>
      <div className={s.embed}>
        <iframe src={src} title={video.title} allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
      </div>
      <Top title={video.title} copy={copy} leave={leave} closer={closer} />
    </motion.div>
  );
}

function Player({ video, copy, close }: Layer<Extract<Video, { src: string }>>) {
  const root = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const seeker = useRef<HTMLInputElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState({ current: 0, duration: 0 });
  const [idle, setIdle] = useState(false);
  const reduced = useReducedMotion();

  const wake = useCallback(() => {
    setIdle(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIdle(true), IDLE_MS);
  }, []);

  /** Se calla y suelta la pantalla completa en el acto; el fundido de salida va después. */
  const leave = useCallback(() => {
    media.current?.pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    close();
  }, [close]);

  const toggle = useCallback(() => {
    const element = media.current!;
    if (element.paused || element.ended) element.play().catch(() => setPlaying(false));
    else element.pause();
    wake();
  }, [wake]);

  useTakeover(root, leave);

  // Suena al abrir: el clic en la portada sigue valiendo como gesto para `play()`.
  useEffect(() => {
    media.current!.play().catch(() => setPlaying(false));
    playButton.current?.focus({ preventScroll: true });
    return () => clearTimeout(timer.current);
  }, []);

  // La barra avanza con el reloj de GSAP y no con `timeupdate`, que llega a saltos.
  useEffect(() => {
    const tick = () => {
      const element = media.current;
      if (!element) return;
      const progress = element.duration ? element.currentTime / element.duration : 0;
      track.current?.style.setProperty('--progress', String(progress));
      if (seeker.current && document.activeElement !== seeker.current) seeker.current.value = String(element.currentTime);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  /**
   * Teclado del reproductor. Va en captura y no deja pasar lo que atiende: la
   * ficha también cierra con Esc, y cerraría con el vídeo.
   */
  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      const element = media.current!;
      const onControl = event.target instanceof Element ? event.target.closest('button, input') : null;
      wake();
      if (event.key === 'Escape') leave();
      else if (event.key === 'k' || (event.key === ' ' && !onControl)) toggle();
      else if (event.key === 'm') element.muted = !element.muted;
      else if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && !onControl?.matches('input')) {
        element.currentTime = Math.max(0, element.currentTime + (event.key === 'ArrowLeft' ? -5 : 5));
      } else if (event.key === 'Tab') cycleFocus(root.current!, event);
      else return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener('keydown', keys, true);
    return () => window.removeEventListener('keydown', keys, true);
  }, [leave, toggle, wake]);

  return (
    <motion.div ref={root} role="dialog" aria-modal="true" aria-label={video.title} className={layer}
      data-idle={idle && playing} onPointerMove={wake} onPointerDown={wake}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : .35, ease }}>
      <video ref={media} className={s.video} src={video.src} poster={video.poster} playsInline preload="auto"
        onClick={toggle}
        onPlay={() => { setPlaying(true); wake(); }}
        onPause={() => setPlaying(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        onLoadedMetadata={(event) => setTime({ current: 0, duration: event.currentTarget.duration })}
        onTimeUpdate={(event) => {
          const current = Math.floor(event.currentTarget.currentTime);
          setTime((before) => (before.current === current ? before : { ...before, current }));
        }} />
      <Top title={video.title} copy={copy} leave={leave} />
      <div className={s.bar}>
        <button ref={playButton} type="button" className={s.play} onClick={toggle} aria-label={playing ? copy.pause : copy.play}>
          <Icon name={playing ? 'pause' : 'play'} size={17} />
        </button>
        <span className={s.time}>{clock(time.current)}</span>
        <div ref={track} className={s.track}>
          <i className={s.knob} />
          <input ref={seeker} type="range" min={0} max={time.duration || 0} step="0.1" defaultValue={0}
            aria-label={copy.seek} aria-valuetext={clock(time.current)}
            onInput={(event) => { media.current!.currentTime = event.currentTarget.valueAsNumber; }} />
        </div>
        <span className={s.time}>{clock(time.duration)}</span>
        <button type="button" className={s.sound} aria-label={muted ? copy.unmute : copy.mute}
          onClick={() => { media.current!.muted = !media.current!.muted; }}>
          <Icon name={muted ? 'muted' : 'sound'} size={20} />
        </button>
      </div>
    </motion.div>
  );
}
