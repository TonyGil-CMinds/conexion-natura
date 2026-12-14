import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { localePath, type Locale } from '@/i18n';
import { art, crews, ease, isMilestone, materials, stopOf, type Chapter, type Copy, type Person, type Video } from '../config/journey';
import { Film } from './Film';
import { Icon } from './Icon';
import { SocialIcon } from './SocialIcon';
import s from './Details.module.css';
import { fill, FillIcon } from '@/components/ui/Fill';

type Props = { locale: Locale; story: Chapter; copy: Copy; close: () => void; video?: Video };

// La foto de en medio. El Consejo no la lleva: su única foto ya es la portada.
const extra: Partial<Record<Chapter, string>> = {
  cali: '/journey/podcast.jpg',
  cop30: '/journey/cop30-red.webp',
  lima: '/journey/foliage.png',
  bogota: '/journey/laris/49.webp',
  quito: '/journey/get.webp',
  tanusas: '/journey/evening.webp',
};

export function Details({ locale, story, copy, close, video }: Props) {
  // Un hito toma lugar y fecha de su parada; título y texto son suyos.
  const where = copy.stops[stopOf(story)];
  const stop = isMilestone(story) ? copy.milestones[story] : copy.stops[story];
  const [first, ...rest] = stop.paragraphs;
  const links = Object.entries(materials[story]);
  const crew = isMilestone(story) ? undefined : crews[story];
  const reduced = useReducedMotion();
  const cover = useRef<HTMLSpanElement>(null);
  const [coverInView, setCoverInView] = useState(true);

  // El botón de cerrar se va cuando la portada sale de la vista. La barra de
  // arriba la tapa, así que cuenta como fuera: su alto es el relleno de la ficha.
  useEffect(() => {
    const element = cover.current!;
    const bar = parseFloat(getComputedStyle(element.closest('article')!).paddingTop) || 0;
    const observer = new IntersectionObserver(([entry]) => setCoverInView(entry.isIntersecting),
      { rootMargin: `-${bar}px 0px 0px 0px` });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      const bounds = document.getElementById('ruta')?.getBoundingClientRect();
      if (event.key === 'Escape' && bounds && bounds.top <= 1 && bounds.bottom > 0) close();
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [close]);

  return (
    <article className={s.detail} aria-labelledby="story-title">
      <button className={s.close} type="button" onClick={close} aria-label={copy.collapse} title={copy.collapse}
        data-hidden={!coverInView}>
        <Icon name="collapse" size={24} />
      </button>
      <div className={s.banner}>
        <svg aria-hidden viewBox="0 0 1440 450" preserveAspectRatio="none">
          <path d="M-40 278Q306 494 714 215T1480 101" vectorEffect="non-scaling-stroke" />
        </svg>
        <span ref={cover} className={s.cover} data-cover="">
          <Image fill sizes="(max-width: 800px) 80vw, 38vw" alt={isMilestone(story) ? copy.milestones[story].alt : ''} src={art[story]} loading="eager" />
        </span>
        <a href="#story-body" aria-label={copy.open} onClick={(event) => {
          event.preventDefault();
          document.getElementById('story-body')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
        }}><Icon name="down" size={52} /></a>
      </div>
      <motion.div className={s.body} id="story-body" initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }} transition={{ ease, duration: reduced ? 0 : .68, delay: reduced ? 0 : .16 }}>
        <span>{where.place} · {where.country} · {where.date}</span>
        <h2 id="story-title">{stop.title}</h2>
        <p>{first}</p>
        {extra[story] && <motion.div className={s.extra} data-story={story} initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease }} viewport={{ once: true }}>
          <Image src={extra[story]} fill alt={story === 'quito' ? 'GET Forum' : story === 'cali' ? copy.podcast.title : ''}
            sizes="(max-width: 640px) 85vw, 560px" />
        </motion.div>}
        {rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {/* El vídeo va tras el texto del encuentro que cuenta (en Quito, el cóctel del Jardín Botánico). */}
        {video && <Film video={video} copy={copy.film} />}
        {crew && <div className={s.people}>
          <strong>{copy.crews[crew.label]}</strong>
          <ul>{crew.people.map((person) => <li key={person.name}><Chip person={person} /></li>)}</ul>
        </div>}
        {links.length > 0 && <div className={s.links}>
          {links.map(([key, href]) => {
            const label = copy.links[key as keyof Copy['links']];
            const icon = href.includes('lnkd.in') ? 'LinkedIn' : href.includes('youtube.com') ? 'YouTube' : '';
            const content = <>{icon && <SocialIcon name={icon} />}{label}<FillIcon><Icon name="external" size={15} /></FillIcon></>;
            return href.startsWith('https:') || href.endsWith('.pdf') ?
              <a key={key} className={fill} href={href} target="_blank" rel="noreferrer">{content}</a> :
              <Link key={key} className={fill} href={localePath(locale, href)}>{content}</Link>;
          })}
        </div>}
        <button className={s.back} type="button" onClick={close} aria-label={copy.collapse} title={copy.collapse}>
          <Icon name="collapse" size={24} />
        </button>
      </motion.div>
    </article>
  );
}

/** Retrato, nombre y LinkedIn: el chip entero enlaza al perfil, y su icono es de donde nace el relleno. */
function Chip({ person: { name, photo, linkedin } }: { person: Person }) {
  const content = <>
    <span className={s.avatar} aria-hidden="true">
      {photo ? <Image src={photo} alt="" width={96} height={96} /> : name.split(' ').slice(0, 2).map((word) => word[0]).join('')}
    </span>
    {name}
    {linkedin && <FillIcon><SocialIcon name="LinkedIn" size={15} /></FillIcon>}
  </>;
  return linkedin
    ? <a className={`${s.chip} ${fill}`} href={linkedin} target="_blank" rel="noreferrer" aria-label={`${name} · LinkedIn`}>{content}</a>
    : <span className={s.chip}>{content}</span>;
}
