'use client';

import { useEffect, useRef, useState } from 'react';
import { journeyBody, journeyCredit, journeyDisplay } from '@/fonts/journey';
import { CeibaWordmark } from '@/components/ui/CeibaWordmark';
import { fill, FillIcon } from '@/components/ui/Fill';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { localePath, type Dictionary, type Locale } from '@/i18n';
import { ease, sections, type Copy, type Stop, type Videos } from '../config/journey';
import { Hero } from './Hero';
import { Icon } from './Icon';
import { Timeline, type RouteHandle } from './Timeline';
import { Footer } from './Footer';
import { Podcast } from './Podcast';
import { Radar } from './Radar';
import s from './Journey.module.css';

/** `videos`: los vídeos de las paradas, que salen de la galería en el servidor. */
type Props = { locale: Locale; copy: Copy; header: Dictionary['header']; videos?: Videos };

export function Journey({ locale, copy, header, videos }: Props) {
  const [active, setActive] = useState<typeof sections[number]>('inicio');
  const [atFooter, setAtFooter] = useState(false);
  const [menu, setMenu] = useState(false);
  const timeline = useRef<RouteHandle>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const other = locale === 'es' ? 'en' : 'es';

  useEffect(() => {
    const nodes = sections.map((id) => document.getElementById(id)!);
    const footer = document.getElementById('ceiba-footer')!;
    // Con una parada abierta el resto de secciones no se pinta: su caja vacía no cuenta.
    const shown = (node: HTMLElement) => node.getClientRects().length > 0;
    const update = () => {
      // El pie es lo último y mide menos que una pantalla: su borde no siempre llega a la barra, así que se
      // da por alcanzado cuando asoma más de la mitad.
      const box = footer.getBoundingClientRect();
      setAtFooter(shown(footer) && window.innerHeight - box.top >= Math.min(box.height, window.innerHeight) * .6);
      let current = 0;
      nodes.forEach((node, i) => { if (shown(node) && node.getBoundingClientRect().top <= 50) current = i; });
      setActive(sections[current]);
    };
    // Abrir o cerrar una parada cambia el alto de la página, a veces sin desplazarla.
    const layout = new ResizeObserver(update);
    update();
    layout.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      layout.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function go(id: typeof sections[number], stop?: Stop) {
    setMenu(false);
    if (id === 'ruta') timeline.current?.navigate(stop);
    else {
      timeline.current?.collapse();
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
    }
    window.history.replaceState(null, '', id === 'inicio' ? location.pathname : '#' + id);
  }

  function navigation(compact = false) {
    return sections.map((id) => (
      <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
        onClick={(event) => { event.preventDefault(); go(id); }}>
        {active === id && !compact && <motion.i layoutId="nav-pill" transition={{ duration: 0.5, ease }} />}
        <span>{copy.nav[id]}</span>
      </a>
    ));
  }

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className={`${s.page} ${journeyDisplay.variable} ${journeyBody.variable} ${journeyCredit.variable}`}>
          <header className={s.bar} data-section={atFooter ? 'podcast' : active} data-footer={atFooter} onKeyDown={(event) => {
            if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus(); }
          }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false); }}>
            <a className={s.brand} href="#inicio" aria-label={`CEIBA · ${header.home}`}
              onClick={(event) => { event.preventDefault(); go('inicio'); }}>
              <CeibaWordmark />
            </a>
            <nav className={s.nav}>{navigation()}</nav>
            <div className={s.actions}>
              <Link href={`/${other}${active === 'inicio' ? '' : '#' + active}`} className={s.lang}
                hrefLang={other} aria-label={header.localeNames[other]}>
                <Icon name="globe" size={17} />{other.toUpperCase()}
              </Link>
              <Link className={`${s.gallery} ${fill}`} href={localePath(locale, '/galeria')}>
                <FillIcon><Icon name="gallery" size={16} /></FillIcon>{copy.gallery}
              </Link>
              <button className={s.burger} ref={menuButton} aria-expanded={menu} type="button"
                aria-label={menu ? header.closeMenu : header.openMenu} onClick={() => setMenu(!menu)}>
                <Icon name={menu ? 'close' : 'menu'} />
              </button>
            </div>
            <AnimatePresence>
              {menu && <motion.nav className={s.mobileNav} initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.32, ease }}>
                {navigation(true)}
              </motion.nav>}
            </AnimatePresence>
          </header>
          <main>
            <Hero copy={copy} onExplore={(id) => go('ruta', id)} />
            <Timeline ref={timeline} copy={copy} locale={locale} videos={videos} />
            <Podcast copy={copy.podcast} />
            <Radar copy={copy.radar} community={copy.links.community} />
          </main>
          <Footer locale={locale} copy={copy} />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
