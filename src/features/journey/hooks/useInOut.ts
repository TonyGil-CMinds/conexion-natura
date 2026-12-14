import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * Entrada y salida con GSAP de cada `[data-motion]` del contenedor, al entrar en
 * el viewport y al salir de él, por el lado por el que cruza: lo que sale por
 * arriba se va hacia arriba y vuelve desde arriba al subir.
 *
 * El disparo es un `IntersectionObserver` y no ScrollTrigger: la ruta cambia de
 * alto al abrir una parada, y las posiciones que ScrollTrigger calcula de
 * antemano quedarían viejas sin que nada las refrescara.
 *
 * La banda deja fuera el 22 % de arriba —la barra tapa el primer 11 %, y una
 * salida por debajo de ella no se vería— y el 8 % de abajo.
 *
 * Tipos (`data-motion`):
 * - `rise`: sube o baja con un fundido.
 * - `title`: cada `[data-word]` asoma desde su máscara y cada `[data-chip]` crece girando.
 * - `card`: la tarjeta sube y sus `[data-pop]` saltan al llegar.
 *
 * Solo se anima la opacidad, no `visibility`: un enlace fuera de la pantalla
 * tiene que seguir alcanzándose con el tabulador, y al enfocarlo el navegador lo
 * desplaza a la vista, que es lo que lo hace entrar.
 */

type Kind = 'rise' | 'title' | 'card';
/** De qué lado del viewport está: 1 abajo, -1 arriba. */
type Edge = 1 | -1;
type Unit = { el: HTMLElement; kind: Kind; shown: boolean; away: boolean; motion?: gsap.core.Timeline };

const BAND = { top: 0.22, bottom: 0.08 };
const ROOT_MARGIN = `-${BAND.top * 100}% 0px -${BAND.bottom * 100}% 0px`;
const STAGGER = 0.08;

function parts(unit: Unit) {
  const q = gsap.utils.selector(unit.el);
  return { words: q('[data-word]'), chips: q('[data-chip]'), pops: q('[data-pop]') };
}

/** `gsap.set` avisa en consola si no hay a quién: un `rise` no tiene `[data-pop]`. */
function set(targets: Element[], vars: gsap.TweenVars) {
  if (targets.length) gsap.set(targets, vars);
}

/** La pose de fuera, del lado `edge`. */
function hide(unit: Unit, edge: Edge) {
  const { words, chips, pops } = parts(unit);
  if (unit.kind === 'title') {
    set(words, { yPercent: 140 * edge });
    set(chips, { scale: 0, rotate: 50 * edge });
  } else {
    gsap.set(unit.el, { y: (unit.kind === 'card' ? 64 : 36) * edge, opacity: 0 });
    set(pops, { scale: 0.4, rotate: -24 * edge });
  }
}

function enter(unit: Unit, edge: Edge, delay: number) {
  unit.motion?.kill();
  if (unit.away) hide(unit, edge);
  unit.shown = true;
  unit.away = false;
  const { words, chips, pops } = parts(unit);
  // Lo primero que asoma es lo más cercano al borde por el que entra.
  const from = edge > 0 ? 'start' : 'end';
  const motion = gsap.timeline({ delay });

  if (unit.kind === 'title') {
    motion.to(words, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: { each: 0.07, from } });
    if (chips.length) {
      motion.to(chips, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: { each: 0.1, from } }, 0.22);
    }
  } else {
    motion.to(unit.el, { y: 0, opacity: 1, duration: unit.kind === 'card' ? 0.95 : 0.85, ease: 'power3.out' });
    if (pops.length) motion.to(pops, { scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(1.8)', stagger: 0.06 }, 0.16);
  }
  unit.motion = motion;
}

function leave(unit: Unit, edge: Edge) {
  unit.motion?.kill();
  unit.shown = false;
  const { words, chips, pops } = parts(unit);
  // Se va primero lo que ya está más cerca de salir.
  const from = edge > 0 ? 'end' : 'start';
  const motion = gsap.timeline({ onComplete: () => { unit.away = true; } });

  if (unit.kind === 'title') {
    if (chips.length) {
      motion.to(chips, { scale: 0, rotate: 50 * edge, duration: 0.45, ease: 'power2.in', stagger: { each: 0.05, from } });
    }
    motion.to(words, { yPercent: 140 * edge, duration: 0.55, ease: 'power3.in', stagger: { each: 0.04, from } }, 0.05);
  } else {
    motion.to(unit.el, { y: (unit.kind === 'card' ? 48 : 28) * edge, opacity: 0, duration: 0.5, ease: 'power2.in' });
    if (pops.length) motion.to(pops, { scale: 0.4, rotate: -24 * edge, duration: 0.4, ease: 'power2.in' }, 0);
  }
  unit.motion = motion;
}

export function useInOut(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const units: Unit[] = gsap.utils.toArray<HTMLElement>('[data-motion]', root).map((el) => ({
        el, kind: el.dataset.motion as Kind, shown: true, away: false,
      }));
      const byElement = new Map(units.map((unit) => [unit.el, unit]));
      const middle = (top: number, bottom: number) => (top + bottom) / 2;
      const edgeOf = (rect: DOMRectReadOnly, band?: DOMRectReadOnly | null): Edge =>
        middle(rect.top, rect.bottom) > (band ? middle(band.top, band.bottom)
          : innerHeight * middle(BAND.top, 1 - BAND.bottom)) ? 1 : -1;

      // Lo que ya está en la banda al montar se queda como está: apagarlo y
      // volverlo a encender sería un parpadeo, no una entrada.
      for (const unit of units) {
        const rect = unit.el.getBoundingClientRect();
        if (rect.bottom > innerHeight * BAND.top && rect.top < innerHeight * (1 - BAND.bottom)) continue;
        hide(unit, edgeOf(rect));
        unit.shown = false;
        unit.away = true;
      }

      const observer = new IntersectionObserver((entries) => {
        const arriving: { unit: Unit; edge: Edge }[] = [];
        for (const entry of entries) {
          const unit = byElement.get(entry.target as HTMLElement)!;
          if (entry.isIntersecting === unit.shown) continue;
          const edge = edgeOf(entry.boundingClientRect, entry.rootBounds);
          if (entry.isIntersecting) arriving.push({ unit, edge });
          else leave(unit, edge);
        }
        // Las que llegan a la vez entran escalonadas, empezando por el borde por el que vienen.
        arriving.sort((a, b) => units.indexOf(a.unit) - units.indexOf(b.unit));
        if (arriving[0]?.edge === -1) arriving.reverse();
        arriving.forEach(({ unit, edge }, i) => enter(unit, edge, i * STAGGER));
      }, { rootMargin: ROOT_MARGIN });
      units.forEach((unit) => observer.observe(unit.el));

      return () => {
        observer.disconnect();
        for (const unit of units) {
          unit.motion?.kill();
          const { words, chips, pops } = parts(unit);
          gsap.set([unit.el, ...words, ...chips, ...pops], { clearProps: 'transform,opacity' });
        }
      };
    }, root);

    return () => media.revert();
  }, [scope]);
}
