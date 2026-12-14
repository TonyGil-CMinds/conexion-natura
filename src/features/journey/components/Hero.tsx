import Image from 'next/image';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { art, ease, materials, type Copy, type Stop } from '../config/journey';
import { Icon } from './Icon';
import s from './Hero.module.css';
import { fill, FillIcon } from '@/components/ui/Fill';

const frames = [
  { id: 'cali', src: art.cali },
  { id: 'quito', src: '/journey/stage.webp' },
  { id: 'bogota', src: '/journey/laris/52.webp' },
  { id: 'tanusas', src: '/journey/guide.webp' },
] as const;

type Props = { copy: Copy; onExplore: (id?: Stop) => void };

export function Hero({ copy, onExplore }: Props) {
  const hero = useRef<HTMLElement>(null);
  const visible = useInView(hero, { amount: .2 });
  const reduced = useReducedMotion();
  const [about, setAbout] = useState(false);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [current, setCurrent] = useState(0);
  const auto = playing ?? !reduced;
  const slide = (by: number) => setCurrent((i) => (i + by + frames.length) % frames.length);
  const selected = frames[current].id;
  const stop = copy.stops[selected];
  const [start, verb, secondLine] = copy.headline;

  return (
    <section ref={hero} id="inicio" className={s.hero} aria-label="CEIBA">
      <h1 aria-label={copy.headline.join(' ')}>
        <span className={s.row}>
          <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: .85, ease }}>
            {start.split(/(ó)/).map((part, i) =>
              part === 'ó' ? <span key={i} className={s.accent}>{part}</span> : part)}{' '}
            <motion.span aria-hidden="true" className={s.bloom}
              initial={{ width: 0 }} animate={{ width: '.85em' }}
              transition={{ delay: reduced ? 0 : 1.05, duration: reduced ? 0 : .68, ease: [.32, 1.42, .46, 1] }}>
              <motion.span initial={{ scale: 0, rotate: -65 }} animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: reduced ? 0 : 1.14, type: 'spring', stiffness: 205, damping: 15 }}>
                <Image src="/journey/rosa.svg" alt="" width={74} height={74} priority />
              </motion.span>
            </motion.span>{verb}
          </motion.span>
        </span>
        <span className={s.row}>
          <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: .85, delay: .12, ease }}>
            {secondLine}
          </motion.span>
        </span>
      </h1>
      <motion.div className={s.actions} initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .2, ease }}>
        <button className={fill} onClick={() => onExplore()}>
          {copy.explore}<FillIcon><Icon name="down" size={18} /></FillIcon>
        </button>
        <button className={fill} aria-expanded={about} aria-controls="community" onClick={() => setAbout(!about)}>
          {copy.about}<FillIcon><Icon name={about ? 'close' : 'plus'} size={17} /></FillIcon>
        </button>
      </motion.div>
      <div id="community">
        <AnimatePresence>
          {about && <motion.div className={s.about} initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ ease, duration: reduced ? 0 : .65 }}>
            <h2>{copy.intro}</h2>
            <div>
              {copy.community.map((p) => <p key={p}>{p}</p>)}
              <a href={materials.about.community} target="_blank" rel="noreferrer">
                {copy.links.community}<Icon name="external" size={16} />
              </a>
            </div>
          </motion.div>}
        </AnimatePresence>
      </div>
      <div className={s.photos} role="group" aria-label={copy.photos} data-running={auto && visible && !about}>
        <div className={s.frames} aria-hidden="true">
          {frames.map(({ id, src }, i) => {
            const slot = (i - current + frames.length) % frames.length;
            return (
              <motion.div key={id} className={s.frame} data-slot={slot} layout
                initial={{ opacity: 0, y: 72 }} animate={{ opacity: slot === 2 ? 0 : 1, y: 0 }}
                transition={{ layout: { duration: .9, ease }, opacity: { duration: .45 },
                  y: { duration: 1.08, delay: slot === 0 ? .24 : .37, ease } }}>
                <Image src={src} alt="" fill sizes="(max-width: 740px) 65vw, 32vw" priority={i !== 2} />
              </motion.div>
            );
          })}
        </div>
        <div className={s.meter} aria-hidden="true">
          {frames.map(({ id }, i) => <span key={id} data-done={i < current}>
            {i === current && <i onAnimationEnd={() => slide(1)} />}
          </span>)}
        </div>
        <div className={s.controls}>
          <button className={s.caption} onClick={() => onExplore(selected)}>
            <motion.span key={selected} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .5, ease }}>
              <b>CEIBA {stop.place}</b> <span>{stop.date.slice(-4)}</span>
            </motion.span>
            <Icon name="external" size={17} />
          </button>
          <div>
            <button className={fill} aria-label={copy.previousPhoto} onClick={() => slide(-1)}>
              <FillIcon><Icon name="prev" size={18} /></FillIcon>
            </button>
            <button className={fill} aria-label={auto ? copy.podcast.pause : copy.podcast.play} onClick={() => setPlaying(!auto)}>
              <FillIcon><Icon name={auto ? 'pause' : 'play'} size={15} /></FillIcon>
            </button>
            <button className={fill} aria-label={copy.nextPhoto} onClick={() => slide(1)}>
              <FillIcon><Icon name="next" size={18} /></FillIcon>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
