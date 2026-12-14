import Image from 'next/image';
import { Fragment, useRef } from 'react';
import { materials, type Copy } from '../config/journey';
import { useInOut } from '../hooks/useInOut';
import { Icon } from './Icon';
import s from './Radar.module.css';
import { fill, FillIcon } from '@/components/ui/Fill';

/** El icono de cada bloque del boletín, en el orden de `copy.items`. */
const icons = ['rosa', 'weave', 'diamond'] as const;

/**
 * Las fichas que se intercalan en el titular. Van por nombre dentro de la copia
 * (`Radar {radar} de…`) porque el orden de las palabras cambia con el idioma, y
 * la del radar tiene que ir junto a la palabra «Radar».
 */
const chips = {
  radar: { className: s.scope, children: <i /> },
  stack: { className: s.stack, children: <><i /><i /><i /></> },
  badge: {
    className: s.badge,
    children: icons.map((id) => <Image key={id} src={`/journey/${id}.svg`} width={74} height={74} alt="" />),
  },
};

type Chip = keyof typeof chips;
type Token = { word: string } | { chip: Chip };
const isChip = (name: string): name is Chip => name in chips;

/** Palabras y fichas del titular, en orden: `{nombre}` es una ficha. Una ficha desconocida se omite. */
function tokens(title: string): Token[] {
  return Array.from(title.matchAll(/\{(\w+)\}|[^\s{}]+/g)).flatMap(([word, chip]): Token[] =>
    chip === undefined ? [{ word }] : isChip(chip) ? [{ chip }] : []);
}

type Props = { copy: Copy['radar']; community: string };

export function Radar({ copy, community }: Props) {
  const root = useRef<HTMLElement>(null);
  useInOut(root);

  return (
    <section ref={root} className={s.radar} id="radar" aria-labelledby="radar-title">
      <div className={s.intro}>
        <span className={s.eyebrow} data-motion="rise">{copy.label}</span>
        <h2 id="radar-title" data-motion="title">
          {tokens(copy.title).map((token, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              {'chip' in token
                ? <span className={`${s.chip} ${chips[token.chip].className}`} aria-hidden="true" data-chip="">
                  {chips[token.chip].children}
                </span>
                : <span className={s.word}><span data-word="">{token.word}</span></span>}
            </Fragment>
          ))}
        </h2>
        <p data-motion="rise">{copy.intro}</p>
        {/* La entrada (GSAP) va en el envoltorio: GSAP fija `scale: none` en lo que anima, y el rebote
            del botón al pulsarlo es justo esa propiedad. */}
        <div data-motion="rise">
          <a className={`${s.cta} ${fill}`} href={materials.about.community} target="_blank" rel="noreferrer">
            {community} <FillIcon><Icon name="external" size={17} /></FillIcon>
          </a>
        </div>
      </div>
      <div className={s.contents}>
        <p className={s.statement} data-motion="rise">{copy.contents}</p>
        <ol className={s.cards}>
          {copy.items.map((item, i) => (
            <li key={item.title} data-motion="card">
              <span className={s.thumb} data-pop="">
                <Image src={`/journey/${icons[i]}.svg`} width={74} height={74} alt="" />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <span className={s.index} data-pop="" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
