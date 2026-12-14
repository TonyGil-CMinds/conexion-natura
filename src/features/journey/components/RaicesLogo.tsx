import Image from 'next/image';
import type { CSSProperties } from 'react';
import s from './RaicesLogo.module.css';

/**
 * Las once letras del logo de Somos Raíces, en la caja de 327 × 254 de sus piezas
 * en Figma (`inset` arriba, derecha, abajo, izquierda, en %). Cada letra va como
 * máscara para que tome el color del texto: el archivo trae el tinta de la pieza,
 * que sobre el fondo oscuro de la ruta no se vería.
 */
const letters = [
  '0 83.51% 47.49% 0', '0 64.69% 44.5% 18.83%', '0.39% 38.77% 51% 38.77%',
  '0 18.83% 70.48% 64.69%', '0 0 62.74% 83.51%', '60.45% 82.45% 0.33% 0.9%',
  '70.8% 63.62% 0.29% 19.55%', '49.68% 51.58% 0.39% 38.94%', '50.85% 35.31% 0 48.29%',
  '44.83% 18.49% 0.79% 67.46%', '47.3% 0.38% 0 83.13%',
];

/** El brote de la insignia, dentro de su rombo. */
const sprout = [
  '52.67% 49.93% 15.9% 12.08%', '21.28% 49.91% 47.3% 12.11%',
  '52.64% 13.38% 15.94% 48.63%', '21.24% 13.36% 47.33% 48.66%',
];

/** La insignia del podcast: el brote sobre el rombo amarillo, con sus colores de origen. */
export function RaicesBadge({ className }: { className?: string }) {
  return (
    <span className={`${s.badge} ${className ?? ''}`} aria-hidden="true">
      <span>
        <i><Image src="/journey/raices/badge.svg" alt="" width={50} height={47} /></i>
        {sprout.map((inset, i) => (
          <i key={inset} style={{ inset }}>
            <Image src={`/journey/raices/sprout-${i + 1}.svg`} alt="" width={19} height={15} />
          </i>
        ))}
      </span>
    </span>
  );
}

/** Logo de Somos Raíces con su insignia. Es decorativo: el nombre lo pone quien lo usa. */
export function RaicesLogo({ className }: { className?: string }) {
  return (
    <span className={`${s.logo} ${className ?? ''}`} aria-hidden="true">
      {letters.map((inset, i) => (
        <i key={inset} style={{ inset, '--glyph': `url(/journey/raices/logo-${String(i + 1).padStart(2, '0')}.svg)` } as CSSProperties} />
      ))}
      <RaicesBadge className={s.corner} />
    </span>
  );
}
