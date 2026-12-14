import Image from 'next/image';
import { Fragment, useImperativeHandle, useRef, useState, type Ref } from 'react';
import gsap from 'gsap';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { Locale } from '@/i18n';
import { art, ease, isMilestone, milestones, stopOf, stops, type Chapter, type Copy, type Stop, type Videos } from '../config/journey';
import { useRouteScroll } from '../hooks/useRouteScroll';
import { Details } from './Details';
import { RouteLine } from './RouteLine';
import { Icon } from './Icon';
import s from './Timeline.module.css';

export type RouteHandle = { navigate: (stop?: Stop) => void; collapse: () => void };
type Props = { copy: Copy; locale: Locale; ref: Ref<RouteHandle>; videos?: Videos };
const last = stops.length - 1;

export function Timeline({ copy, locale, ref, videos }: Props) {
  const [story, setStory] = useState<Chapter | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const { route, viewport, track, finale, slider, active, move, sync, range } = useRouteScroll(!!story);
  const drag = useRef<{ x: number; offset: number; moved: boolean } | null>(null);
  const previous = useRef({ progress: 0, width: 0, offset: 0 });
  const reduced = useReducedMotion();

  useImperativeHandle(ref, () => ({
    navigate(stop) {
      if (story) flushSync(() => setStory(null));
      setIndexOpen(false);
      move(stop ? stops.indexOf(stop) : 0);
    },
    // Con una parada abierta el resto de la página está oculto: hay que cerrarla antes de ir a otra sección.
    collapse() {
      if (story) flushSync(() => setStory(null));
      setIndexOpen(false);
    },
  }));

  function goToPodcast(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById('podcast')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    window.history.replaceState(null, '', '#podcast');
  }

  function scrub(clientX: number) {
    if (!drag.current || !slider.current) return;
    const { left, width } = slider.current.getBoundingClientRect();
    const progress = (clientX - left - drag.current.offset) / width;
    if (Math.abs(drag.current.x - clientX) > 3) drag.current.moved = true;
    if (drag.current.moved) move(Math.max(0, Math.min(1, progress)) * stops.length, true);
  }

  // Una entrada enfocada con el teclado antes de que la ruta llegue a ella: la ruta va hasta su parada.
  function reach(event: React.FocusEvent<HTMLElement>, index: number) {
    if (event.currentTarget.matches(':focus-visible') && !event.currentTarget.hasAttribute('data-visible')) move(index, true);
  }

  function change(next: Chapter | null) {
    const area = route.current!;
    const key = next || story;
    // Los hitos no llevan `data-stop`: `useRouteScroll` cuenta esos nodos como paradas.
    const trigger = track.current!.querySelector<HTMLButtonElement>(`[data-stop="${key}"], [data-milestone="${key}"]`)!;
    const photo = trigger.querySelector<HTMLElement>('[data-photo]')!;
    if (next) {
      const offset = -area.getBoundingClientRect().top;
      const distance = range();
      previous.current = { offset, progress: distance ? offset / distance : 0, width: window.innerWidth };
    }
    const update = () => {
      flushSync(() => { setIndexOpen(false); setStory(next); });
      const top = window.scrollY + area.getBoundingClientRect().top;
      if (next) {
        window.scrollTo({ top, behavior: 'instant' });
        area.querySelector<HTMLElement>('article button')?.focus({ preventScroll: true });
      } else {
        const { width, offset, progress } = previous.current;
        const distance = range();
        if (width !== window.innerWidth) move(stops.indexOf(stopOf(story!)), true);
        else window.scrollTo({ top: top + (distance ? distance * progress : offset), behavior: 'instant' });
        sync.current();
        trigger.setAttribute('data-visible', '');
        trigger.focus({ preventScroll: true });
      }
    };

    if (reduced) return update();
    if (!document.startViewTransition) {
      const cover = () => area.querySelector<HTMLElement>('[data-cover]')!;
      const from = (next ? photo : cover()).getBoundingClientRect();
      update();
      const target = next ? cover() : photo;
      const to = target.getBoundingClientRect();
      gsap.from(target, {
        x: from.left - to.left, y: from.top - to.top, scaleX: from.width / to.width,
        scaleY: from.height / to.height, transformOrigin: 'top left', duration: .74,
        ease: 'power3.out', clearProps: 'transform,transformOrigin',
      });
      return;
    }
    photo.style.viewTransitionName = 'ceiba-photo';
    const transition = document.startViewTransition(update);
    transition.finished.finally(() => photo.style.removeProperty('view-transition-name'));
  }

  const current = copy.stops[stops[Math.min(active, last)]];
  // La regla salta por años: el de 2026 lleva a su primera parada.
  const later = stops.findIndex((id) => copy.stops[id].date.endsWith('2026'));
  return (
    <section className={s.route} id="ruta" ref={route} aria-label={copy.nav.ruta} data-expanded={!!story}>
      <div className={s.viewport} ref={viewport} hidden={!!story}>
        <div className={s.year}>
          <motion.span key={current.date.slice(-4)} initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }} transition={{ duration: .4, ease }}>
            {current.date.slice(-4)}
          </motion.span>
        </div>
        <div className={s.canvas}>
          <div ref={track} className={s.map}>
            <RouteLine />
            {stops.map((id, i) => {
              const stop = copy.stops[id];
              return (
                <Fragment key={id}>
                  <button type="button" data-stop={id} data-entry="" className={s.entry}
                    aria-label={copy.open + ' · ' + stop.place + ', ' + stop.event}
                    onClick={() => change(id)} onFocus={(event) => reach(event, i)}>
                    <span className={s.picture} data-photo="">
                      <Image fill src={art[id]} sizes="(max-width: 800px) 80vw, 38vw" alt="" />
                    </span>
                    <span className={s.caption}>
                      <span><strong>{stop.place}</strong> · {stop.date}<br />{stop.event}</span>
                      <i><Icon name="plus" size={16} /></i>
                    </span>
                  </button>
                  {i === 0 && <a href="#podcast" onFocus={(event) => reach(event, 0)}
                    className={s.podcast} data-entry="" onClick={goToPodcast}>
                    <span className={s.picture}><Image src="/journey/podcast.jpg" fill sizes="160px" alt="" /></span>
                    <span className={s.caption}><span>{copy.birth}</span><i><Icon name="wave" size={15} /></i></span>
                  </a>}
                  {id === milestones.consejo && <button type="button" data-milestone="consejo" data-entry=""
                    className={s.entry} aria-label={copy.open + ' · ' + copy.milestones.consejo.caption}
                    onClick={() => change('consejo')} onFocus={(event) => reach(event, i)}>
                    <span className={s.picture} data-photo="">
                      <Image fill src={art.consejo} sizes="(max-width: 800px) 60vw, 14vw" alt="" />
                    </span>
                    <span className={s.caption}>
                      <span>{copy.milestones.consejo.caption}</span>
                      <i><Icon name="plus" size={16} /></i>
                    </span>
                  </button>}
                </Fragment>
              );
            })}
            <div className={s.finale} ref={finale} tabIndex={-1} aria-labelledby="ceiba-2027">
              <svg className={s.arrow} aria-hidden viewBox="0 0 1400 600" preserveAspectRatio="none">
                <path d="M-1 293 C65 256 151 369 275 343 L251 326 Q258 323 275 343 L254 359"
                  pathLength="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className={s.down} aria-hidden viewBox="0 0 400 180" preserveAspectRatio="none">
                <path d="M139 0 C164 58 233 31 200 168 L187 145 Q187 141 200 168 L220 151"
                  pathLength="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className={s.pollen} aria-hidden>
                {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
              </div>
              <div className={s.goodbye}>
                {/* Cubao no trae «¡»: se dibuja con su «!» girado, y el título se anuncia entero. */}
                <h2 id="ceiba-2027" aria-label={copy.finale}>
                  {copy.finale.split(/(¡)/).map((part, i) =>
                    part === '¡' ? <span key={i} className={s.flip} aria-hidden="true">!</span> : part)}
                </h2>
                <p>{copy.untilThen}{' '}
                  <a href="#podcast" onClick={goToPodcast} onFocus={(event) => {
                    if (event.currentTarget.matches(':focus-visible') && !finale.current?.hasAttribute('data-arrived')) {
                      move(stops.length, true);
                    }
                  }}>{copy.podcast.title}</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={s.controls}>
          <AnimatePresence>
            {indexOpen && <motion.div id="route-index" className={s.index} initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: .34, ease }}>
              {stops.map((id, i) => (
                <button key={id} aria-current={active === i ? 'step' : undefined}
                  onClick={() => { setIndexOpen(false); move(i); }}>{copy.stops[id].place}</button>
              ))}
              <button aria-current={active > last ? 'step' : undefined}
                onClick={() => { setIndexOpen(false); move(stops.length); }}>CEIBA 2027</button>
            </motion.div>}
          </AnimatePresence>
          <div className={s.ruler}>
            <button data-current={active < later} onClick={() => move(0)}>2025</button>
            <div className={s.dots}>
              <input ref={slider} type="range" min={0} max={stops.length} step=".01" defaultValue={0}
                aria-label={copy.nav.ruta} aria-valuetext={active > last ? copy.finale : current.place + ' ' + current.date}
                onInput={(event) => move(event.currentTarget.valueAsNumber, true)} />
              <div className={s.thumb} onPointerDown={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                drag.current = { x: event.clientX, offset: event.clientX - rect.left - rect.width / 2, moved: false };
                (event.target as Element).setPointerCapture(event.pointerId);
              }} onPointerMove={(event) => {
                if (event.buttons === 1) scrub(event.clientX);
              }} onPointerCancel={() => { drag.current = null; }}
                onClickCapture={(event) => {
                  if (drag.current?.moved && event.detail) event.stopPropagation();
                  drag.current = null;
                }}>
                <button aria-label={copy.previous} onClick={() => active > 0 && move(active - 1)} aria-disabled={!active}>
                  <Icon name="prev" size={17} />
                </button>
                <button aria-label={copy.next} onClick={() => active <= last && move(active + 1)} aria-disabled={active > last}>
                  <Icon name="next" size={17} />
                </button>
              </div>
            </div>
            <button data-current={active >= later} onClick={() => move(later)}>2026</button>
          </div>
          <button className={s.grid} aria-expanded={indexOpen} aria-label={copy.index}
            onClick={() => setIndexOpen(!indexOpen)}>
            {indexOpen ? <Icon name="close" /> : <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              {[4, 12, 20].map((y) => [4, 12, 20].map((x) => <circle key={x + '-' + y} cx={x} cy={y} r="2" />))}
            </svg>}
          </button>
        </div>
      </div>
      {story && <Details story={story} copy={copy} locale={locale} close={() => change(null)}
        video={isMilestone(story) ? undefined : videos?.[story]} />}
    </section>
  );
}
