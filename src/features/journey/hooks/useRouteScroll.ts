import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { stops } from '../config/journey';

const last = stops.length - 1;
const clamp = gsap.utils.clamp(0, 1);

// En el diseño vertical, el redondeo de las alturas puede dejar un píxel de diferencia.
function horizontalRange(area: HTMLElement, stage: HTMLElement, strip: HTMLElement) {
  if (strip.offsetWidth <= stage.clientWidth) return 0;
  return Math.max(0, area.offsetHeight - stage.offsetHeight);
}

// El cierre ocupa una pantalla completa después del tramo con las cinco ciudades.
function cityFraction(stage: HTMLElement, strip: HTMLElement) {
  return strip.offsetWidth ? 1 - stage.clientWidth / strip.offsetWidth : 0;
}

export function useRouteScroll(expanded: boolean) {
  const route = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const finale = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const sync = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);

  const move = useCallback((index: number, instant = false) => {
    const area = route.current!;
    const strip = track.current!;
    const stage = viewport.current!;
    const height = horizontalRange(area, stage, strip);
    const target = index > last ? finale.current! : strip.querySelector<HTMLElement>('[data-stop="' + stops[Math.round(index)] + '"]')!;
    const cities = cityFraction(stage, strip);
    const fraction = cities * clamp(index / last) + (1 - cities) * clamp(index - last);
    const offset = height ? height * fraction : target.getBoundingClientRect().top
      - area.getBoundingClientRect().top - (window.innerHeight - target.offsetHeight) / 2;
    const top = window.scrollY + area.getBoundingClientRect().top + (index === 0 ? 0 : offset);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: instant || reduce ? 'instant' : 'smooth' });
    if (instant) sync.current();
  }, []);

  useLayoutEffect(() => {
    if (expanded) return;
    const area = route.current!;
    const stage = viewport.current!;
    const strip = track.current!;
    const end = finale.current!;
    const nodes = Array.from(strip.querySelectorAll<HTMLElement>('[data-stop]'));
    const entries = Array.from(strip.querySelectorAll<HTMLElement>('[data-entry]'));
    const media = gsap.matchMedia();
    media.add({ all: 'all', reduce: '(prefers-reduced-motion: reduce)' }, (context) => {
      const reduced = context.conditions!.reduce;
      const state = { position: 0, tip: 0 };
      let anchors: { node: HTMLElement; x: number; y: number; bottom: number }[] = [];
      const translate = gsap.quickSetter(strip, 'x', 'px');
      let range = 0, distance = 0, height = 0, width = 0, mapHeight = 0, mapTop = 0;
      let centers: number[] = [];

      function render() {
        const travel = range ? distance * clamp(state.position / range) : 0;
        const p = distance > width ? clamp(travel / (distance - width)) : 0;
        translate(-travel);
        // El trazo sigue al desplazamiento con inercia propia. Cada hito espera a que llegue la línea.
        const entry = clamp(1 + state.tip / (height * .85));
        const tip = range ? Math.max(travel + width * .58 * entry, distance * clamp(state.tip / range) + width * entry)
          : state.tip + height * .75 - mapTop;
        const ink = range ? tip / distance : tip / mapHeight;
        const closing = range ? (travel - distance + width) / width : (tip - mapHeight) / (height * .65);
        area.style.setProperty('--finish', String(reduced ? 1 : clamp(closing * 1.7)));
        end.toggleAttribute('data-arrived', closing > .42);
        area.toggleAttribute('data-ending', closing > .6);
        strip.style.setProperty('--draw', String(reduced ? 1 : clamp(ink)));
        for (const { node, x, y, bottom } of anchors) {
          const visible = range ? x > travel - width * .02 && x < tip && bottom > state.position - range
            : y < tip && bottom > state.position + height * .14;
          node.toggleAttribute('data-visible', reduced || visible);
        }
        const step = last * p + clamp(closing);
        area.style.setProperty('--progress', String(step / stops.length));
        if (slider.current) slider.current.value = String(step);
        const current = range ? Math.round(p * last) : centers.filter((c) => c <= state.position + height * .55).length - 1;
        setActive(closing > .6 ? stops.length : Math.max(0, current));
      }

      const scrub = gsap.quickTo(state, 'position', { duration: .55, ease: 'power3.out', onUpdate: render });
      const draw = gsap.quickTo(state, 'tip', { duration: 1.04, ease: 'power2.out', onUpdate: render });
      const update = (immediate = false) => {
        const position = gsap.utils.clamp(-height, area.offsetHeight, -area.getBoundingClientRect().top);
        if (immediate || reduced) {
          scrub.tween.pause();
          draw.tween.pause();
          state.tip = state.position = position;
          render();
        } else {
          scrub(position);
          draw(position);
        }
      };
      const measure = () => {
        range = horizontalRange(area, stage, strip);
        height = window.innerHeight;
        width = stage.clientWidth;
        distance = strip.offsetWidth;
        mapHeight = range ? strip.offsetHeight : end.offsetTop;
        mapTop = strip.offsetTop;
        centers = nodes.map((node) => mapTop + node.offsetTop + node.offsetHeight / 2);
        anchors = entries.map((node) => ({
          node,
          x: node.offsetLeft,
          y: node.offsetTop + node.offsetHeight * .24,
          bottom: mapTop + node.offsetTop + node.offsetHeight * (range ? .5 : 1),
        }));
        update(true);
      };
      sync.current = () => update(true);
      const scroll = () => update();
      const resize = new ResizeObserver(measure);
      resize.observe(stage);
      resize.observe(strip);
      measure();

      function wheel(event: WheelEvent) {
        if (!range || event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        const { top, bottom } = area.getBoundingClientRect();
        if (top > 1 || bottom < stage.clientHeight - 1) return;
        event.preventDefault();
        window.scrollBy({ top: event.deltaX, behavior: 'instant' });
      }
      function arrows(event: KeyboardEvent) {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !range) return;
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        const top = area.getBoundingClientRect().top;
        if (top > 1 || top < -range - 1) return;
        const cities = cityFraction(stage, strip);
        const progress = -top / range;
        const current = progress > cities + (1 - cities) * .6 ? stops.length : Math.round(clamp(progress / cities) * last);
        const index = gsap.utils.clamp(0, stops.length, current + (event.key === 'ArrowLeft' ? -1 : 1));
        event.preventDefault();
        move(index);
        if (strip.contains(document.activeElement)) (nodes[index] ?? end).focus({ preventScroll: true });
      }
      window.addEventListener('scroll', scroll, { passive: true });
      window.addEventListener('keydown', arrows);
      stage.addEventListener('wheel', wheel, { passive: false });
      return () => {
        sync.current = () => {};
        resize.disconnect();
        stage.removeEventListener('wheel', wheel);
        window.removeEventListener('scroll', scroll);
        window.removeEventListener('keydown', arrows);
      };
    });
    return () => media.revert();
  }, [move, expanded]);

  const range = () => horizontalRange(route.current!, viewport.current!, track.current!);
  return { route, viewport, track, finale, slider, active, move, sync, range };
}
