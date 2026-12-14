import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import s from './Waveform.module.css';

/** Medidas en píxeles de pantalla: el SVG va sin `viewBox`, a 1:1. */
const HEIGHT = 28;
const MIDDLE = HEIGHT / 2;
const STROKE = 4;
const WAVELENGTH = 30;
const AMPLITUDE = 3.6;
/** Hueco entre la onda, el tirador y la pista, como en el deslizador de Material 3. */
const GAP = 5;
/** Ciclos por segundo que avanza la onda mientras suena. */
const SPEED = 0.85;
const TAU = Math.PI * 2;

type Props = {
  audio: RefObject<HTMLAudioElement | null>;
  playing: boolean;
  duration: number;
  elapsed: number;
  label: string;
  valueText: string;
  onSeek: (time: number) => void;
};

/**
 * Progreso ondulado a la manera de Material 3: lo escuchado es una onda que
 * avanza mientras suena y se aplana en pausa; lo que falta, una línea recta con
 * el punto de parada al final. El dibujo sale del `currentTime` del audio en cada
 * cuadro (GSAP ticker), no de `timeupdate`, que llega a saltos de un cuarto de
 * segundo. Encima va un `input range` transparente: teclado, lector de pantalla y
 * arrastre son los del navegador.
 */
export function Waveform({ audio, playing, duration, elapsed, label, valueText, onSeek }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const wave = useRef<SVGPathElement>(null);
  const track = useRef<SVGPathElement>(null);
  const thumb = useRef<SVGLineElement>(null);
  /** 0: plana; 1: onda entera. */
  const swell = useRef({ value: 0 });

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(swell.current, playing && !calm
      ? { value: 1, duration: 1.1, ease: 'elastic.out(1, 0.45)', overwrite: true }
      : { value: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
  }, [playing]);

  useLayoutEffect(() => {
    const box = svg.current!;
    let width = box.getBoundingClientRect().width;
    let shown = 0;
    let phase = 0;
    let last = '';
    const resize = new ResizeObserver(([entry]) => { width = entry.contentRect.width; });
    resize.observe(box);

    const draw = (_time: number, delta: number) => {
      const player = audio.current;
      const total = player && Number.isFinite(player.duration) ? player.duration : 0;
      const target = player && total > 0 ? Math.min(1, player.currentTime / total) : 0;
      // Inercia corta: suaviza los saltos sin quedarse atrás al arrastrar.
      shown += (target - shown) * Math.min(1, delta / 90);
      const swollen = swell.current.value;
      const amplitude = AMPLITUDE * swollen;
      phase = (phase + (delta / 1000) * SPEED * TAU * Math.min(1, Math.abs(swollen))) % TAU;

      const start = STROKE / 2;
      const end = Math.max(start, width - STROKE / 2);
      const head = start + shown * (end - start);
      const crest = (x: number) => (MIDDLE + amplitude * Math.sin((x / WAVELENGTH) * TAU - phase)).toFixed(2);
      const waveEnd = head - GAP - STROKE / 2;
      let played = '';
      if (waveEnd > start) {
        played = `M${start} ${crest(start)}`;
        for (let x = start + 2; x < waveEnd; x += 2) played += `L${x} ${crest(x)}`;
        played += `L${waveEnd.toFixed(1)} ${crest(waveEnd)}`;
      }
      const restStart = head + GAP + STROKE / 2;
      const rest = restStart < end ? `M${restStart.toFixed(1)} ${MIDDLE}L${end} ${MIDDLE}` : '';
      const x = head.toFixed(1);
      const frame = played + rest + x;
      if (frame === last) return;
      last = frame;
      wave.current!.setAttribute('d', played);
      track.current!.setAttribute('d', rest);
      thumb.current!.setAttribute('x1', x);
      thumb.current!.setAttribute('x2', x);
    };

    gsap.ticker.add(draw);
    return () => {
      gsap.ticker.remove(draw);
      resize.disconnect();
    };
  }, [audio]);

  return (
    <div className={s.wave}>
      <svg ref={svg} className={s.svg} height={HEIGHT} aria-hidden="true">
        <path ref={track} className={s.rest} />
        <path ref={wave} className={s.played} />
        <circle className={s.stop} cx="100%" cy={MIDDLE} r={STROKE / 2} transform={`translate(${-STROKE / 2} 0)`} />
        <line ref={thumb} className={s.thumb} x1={STROKE / 2} x2={STROKE / 2} y1={MIDDLE - 8} y2={MIDDLE + 8} />
      </svg>
      <input type="range" min="0" max={duration || 1} step="any" disabled={!duration} value={elapsed}
        aria-label={label} aria-valuetext={valueText} onChange={(event) => onSeek(event.target.valueAsNumber)} />
    </div>
  );
}
