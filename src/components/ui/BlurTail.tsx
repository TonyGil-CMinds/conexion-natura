import s from './BlurTail.module.css';

/** La última letra o cifra, con lo que la siga (un signo de cierre, un punto). */
const LAST = /([\p{L}\p{N}])([^\p{L}\p{N}]*)$/u;

/**
 * Desenfoca la última letra de un titular, como hace la lámina tipográfica de
 * CEIBA con «Unbounde**d**». Solo para los titulares más importantes de cada
 * página: repartido por todos los títulos deja de ser un acento.
 *
 * La letra va en un `<span>` en línea y no en un `inline-block`: una caja atómica
 * abre un punto de corte delante, y la letra podía saltar sola a la línea
 * siguiente. En línea, el salto sigue siendo el de la palabra entera. El texto
 * no cambia, así que el lector de pantalla y la selección lo leen igual.
 */
export function BlurTail({ children }: { children: string }) {
  const match = LAST.exec(children);
  if (!match) return children;
  return (
    <>
      {children.slice(0, match.index)}
      <span className={s.tail}>{match[1]}</span>
      {match[2]}
    </>
  );
}
