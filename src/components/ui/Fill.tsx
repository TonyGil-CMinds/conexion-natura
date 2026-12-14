import type { ReactNode } from 'react';
import s from './Fill.module.css';

/**
 * Botón que se rellena en círculo desde su icono al pasar el puntero, y rebota
 * al pulsarlo. Se suma a la clase del botón (`${s.cta} ${fill}`); el botón dice
 * con qué color se rellena y en qué color queda el texto (`--fill`,
 * `--fill-ink`). El icono va dentro de `FillIcon`, que es de donde nace el
 * círculo: en un botón redondo, sin texto, nace del centro.
 *
 * El rebote usa la propiedad `scale` y no `transform`: algunos de estos botones
 * entran con GSAP, que escribe el `transform`, y así no se pisan.
 */
export const fill = s.fill;

/** El icono del botón: de él nace el relleno, y reaparece girando al pasar el puntero. */
export function FillIcon({ children }: { children: ReactNode }) {
  return <span className={s.icon} data-fill-icon="">{children}</span>;
}
