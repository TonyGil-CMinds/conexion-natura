'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CeibaWordmark } from '@/components/ui/CeibaWordmark';
import { Icon } from '@/features/journey';
import { journeyDisplay } from '@/fonts/journey';
import { localePath, type Locale } from '@/i18n';
import { DOCUMENTS, kindOf, type LegalKind } from '../config/documents';
import s from './LegalBar.module.css';

type Props = {
  locale: Locale;
  /** Rótulo de cada documento: el largo en escritorio, el corto en pantallas estrechas. */
  labels: Record<LegalKind, { title: string; short: string }>;
  documents: string;
  home: string;
  /** Nombre del otro idioma, para el selector. */
  otherName: string;
};

/**
 * Barra de las páginas legales. Vive en el layout raíz y no en la página, como
 * la cabecera del sitio: así sobrevive al paso de un documento al otro y la
 * píldora del seleccionado puede deslizarse entre los dos en vez de aparecer ya
 * pintada. Fuera de esas dos rutas no pinta nada, y como `usePathname` ya tiene
 * la ruta en el render del servidor, tampoco llega al HTML.
 *
 * La píldora se mueve al hacer clic, no al cambiar la ruta: `PageTransition`
 * retiene la navegación mientras funde la página, y esperar a la ruta dejaría
 * la barra quieta todo ese rato.
 */
export function LegalBar({ locale, labels, documents, home, otherName }: Props) {
  const pathname = usePathname();
  const current = kindOf(pathname);
  const [selected, setSelected] = useState(current);
  useEffect(() => setSelected(current), [current]);
  if (!current) return null;

  const other = locale === 'es' ? 'en' : 'es';
  return (
    <header className={`${s.bar} ${journeyDisplay.variable}`}>
      <Link className={s.brand} href={localePath(locale, '/')} aria-label={`CEIBA · ${home}`}>
        <CeibaWordmark />
      </Link>
      <nav className={s.switch} aria-label={documents}>
        {(Object.keys(DOCUMENTS) as LegalKind[]).map((key) => (
          <Link key={key} href={localePath(locale, DOCUMENTS[key])} onClick={() => setSelected(key)}
            aria-current={key === current ? 'page' : undefined} data-selected={key === selected}>
            {key === selected && (
              <motion.i layoutId="legal-pill" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
            )}
            <span className={s.long}>{labels[key].title}</span>
            <span className={s.short}>{labels[key].short}</span>
          </Link>
        ))}
      </nav>
      <Link className={s.lang} href={localePath(other, DOCUMENTS[current])} hrefLang={other} aria-label={otherName}>
        <Icon name="globe" size={17} />{other.toUpperCase()}
      </Link>
    </header>
  );
}
