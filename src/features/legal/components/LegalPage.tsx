import { Fragment, type CSSProperties } from 'react';
import { BlurTail } from '@/components/ui/BlurTail';
import { LEGAL } from '@/config/legal';
import { journeyDisplay } from '@/fonts/journey';
import type { Dictionary, Locale } from '@/i18n';
import type { LegalKind } from '../config/documents';
import { LegalFooter } from './LegalFooter';
import { Reveal } from './Reveal';
import s from './LegalPage.module.css';

type Props = {
  locale: Locale;
  kind: LegalKind;
  legal: Dictionary['legal'];
  /** Del pie de la ruta: el rótulo de los socios y la línea de derechos. */
  footer: { partners: string; rights: string };
};

/** «‹‹» del antetítulo, el mismo de la lámina tipográfica. */
function Chevrons() {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="3.4"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2 4 7l5 5M18 2l-5 5 5 5" />
    </svg>
  );
}

/** Índice de cascada para el CSS (`--i`). */
const order = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * El titular palabra a palabra: cada una entra desenfocada y se enfoca, salvo la
 * última letra, que se queda desenfocada (`BlurTail`).
 */
function Headline({ text }: { text: string }) {
  const words = text.split(' ');
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className={s.word} style={order(i)}>{i === words.length - 1 ? <BlurTail>{word}</BlurTail> : word}</span>
    </Fragment>
  ));
}

/**
 * Página legal con la piel de la lámina tipográfica de CEIBA: fondo crema,
 * titulares en verde y todo lo demás en el oscuro de los párrafos, en Unbounded;
 * Cubao para las cifras y las frases cortas.
 *
 * Aviso de privacidad y términos comparten página porque comparten forma: solo
 * cambia el texto, que llega del diccionario. Un documento legal se lee a
 * saltos, buscando el apartado que hace falta, así que lleva índice y cada
 * apartado su ancla. La barra no va aquí sino en el layout raíz (`LegalBar`).
 *
 * Entradas: lo que se ve al cargar entra en CSS, en cascada (`--i`); lo que
 * queda debajo entra con el scroll (`Reveal`).
 *
 * Lo que falte en `LEGAL` sale marcado como pendiente en vez de omitido: un dato
 * que desaparece en silencio no se echa de menos.
 */
export function LegalPage({ locale, kind, legal, footer }: Props) {
  const { common } = legal;
  const copy = legal[kind];
  const updated = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${LEGAL.updatedAt}T00:00:00Z`));
  const number = (index: number) => String(index + 1).padStart(2, '0');
  const pending = <em className={s.pending}>{common.pending}</em>;

  return (
    <Reveal className={`${s.page} ${journeyDisplay.variable}`}>
      <main className={s.main}>
        <header className={s.head}>
          <p className={s.kicker}><Chevrons />{common.kicker}</p>
          <h1 className={s.title}><Headline text={copy.title} /></h1>
          <p className={s.updated}>
            {common.updated} <time dateTime={LEGAL.updatedAt}>{updated}</time>
          </p>
          <p className={s.intro}>{copy.intro}</p>
        </header>

        <div className={s.body}>
          {/* El filete de la columna es el de la lámina: va en la columna, que llega hasta abajo, y no en
              el índice, que es pegajoso y mide lo que su lista. */}
          <aside className={s.aside}>
            <nav className={s.toc} aria-label={common.contents}>
              <p className={s.tocLabel}>{common.contents}</p>
              <ol>
                {copy.sections.map((section, index) => (
                  <li key={section.id} style={order(index)}>
                    <a href={`#${section.id}`}><span>{number(index)}</span>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <ol className={s.sections}>
            {copy.sections.map((section, index) => (
              <li key={section.id} id={section.id} className={s.section} data-reveal>
                <h2><span className={s.number} aria-hidden="true">{number(index)}</span>{section.title}</h2>
                {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.list.length > 0 && (
                  <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <section className={s.contact} aria-labelledby="legal-contact" data-reveal>
          <div>
            <h2 id="legal-contact">{common.contactTitle}</h2>
            <p>{copy.contact}</p>
          </div>
          <dl>
            <div>
              <dt>{common.controllerLabel}</dt>
              <dd>{LEGAL.controller || pending}</dd>
            </div>
            <div>
              <dt>{common.emailLabel}</dt>
              <dd>{LEGAL.contactEmail ? <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> : pending}</dd>
            </div>
            <div>
              <dt>{common.jurisdictionLabel}</dt>
              <dd>{LEGAL.jurisdiction || pending}</dd>
            </div>
          </dl>
        </section>
      </main>

      <LegalFooter locale={locale} kind={kind} copy={footer}
        titles={{ privacy: legal.privacy.title, terms: legal.terms.title }} />
    </Reveal>
  );
}
