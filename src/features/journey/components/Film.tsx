import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { journeyBody, journeyCredit, journeyDisplay } from '@/fonts/journey';
import { ease, type Copy, type Video } from '../config/journey';
import { Icon } from './Icon';
import s from './Film.module.css';

type Props = { video: Video; copy: Copy['film'] };

const clock = (value: number) => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;

/** Tras tanto sin mover el puntero, mientras suena, los controles se apartan. */
const IDLE_MS = 2600;

/**
 * Un vídeo en la ficha: su portada con el botón de reproducir, y al pulsarla el
 * reproductor a pantalla completa con los controles de CEIBA.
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
          {open && <Player key="player" video={video} copy={copy} close={close} />}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

function Player({ video, copy, close }: Props & { close: () => void }) {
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

  /**
   * Pantalla completa y reproducción al abrir: el clic en la portada todavía
   * cuenta como gesto del usuario, que es lo que piden las dos. Donde no hay
   * pantalla completa para un elemento (iPhone), la capa fija ya ocupa la vista.
   * Salir de ella con Esc es cerrar el vídeo.
   */
  useEffect(() => {
    const element = root.current!;
    let entered = false;
    const change = () => {
      if (document.fullscreenElement === element) entered = true;
      else if (entered) leave();
    };
    document.addEventListener('fullscreenchange', change);
    element.requestFullscreen?.().catch(() => {});
    media.current!.play().catch(() => setPlaying(false));
    playButton.current?.focus({ preventScroll: true });

    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('fullscreenchange', change);
      html.style.overflow = overflow;
      clearTimeout(timer.current);
    };
  }, [leave]);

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
      } else if (event.key === 'Tab') {
        const focusable = Array.from(root.current!.querySelectorAll<HTMLElement>('button, input'));
        const index = focusable.indexOf(document.activeElement as HTMLElement);
        const next = event.shiftKey ? index - 1 : index + 1;
        focusable[(next + focusable.length) % focusable.length]?.focus();
      } else return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener('keydown', keys, true);
    return () => window.removeEventListener('keydown', keys, true);
  }, [leave, toggle, wake]);

  return (
    <motion.div ref={root} role="dialog" aria-modal="true" aria-label={video.title}
      className={`${s.overlay} ${journeyBody.variable} ${journeyCredit.variable} ${journeyDisplay.variable}`}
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
      <div className={s.top}>
        <strong>{video.title}</strong>
        <button type="button" className={s.close} onClick={leave} aria-label={copy.close} title={copy.close}>
          <Icon name="close" size={20} />
        </button>
      </div>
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
