import Image from 'next/image';
import Link from 'next/link';
import { localePath, type Locale } from '@/i18n';
import { DOCUMENTS, type LegalKind } from '../config/documents';
import s from './LegalFooter.module.css';

/**
 * Los socios, en el orden y la medida de la fila de Figma del pie de la ruta
 * (`journey/components/Footer.tsx`), pero en su versión oscura para el crema:
 * `public/journey/partners-dark/` son esos mismos SVG con el gris claro pasado
 * a `--color-dark`. Cada uno trae su filete a la derecha.
 */
const marks = [
  ['bidlab', 'BID Lab', 1493, 358], ['cminds', 'C Minds', 1476, 358],
  ['flag', '', 407, 261], ['sverige', 'Sverige', 538, 300], ['separator', '', 358, 13],
  ['france', 'France', 943, 386], ['amazonia', 'Amazonía Siempre', 612, 358],
  ['climate', 'Climate Collective', 1078, 358], ['bid', 'BID', 692, 261],
] as const;

type Props = {
  locale: Locale;
  kind: LegalKind;
  copy: { partners: string; rights: string };
  titles: Record<LegalKind, string>;
};

/** Pie de las páginas legales: los socios y una línea con los derechos y los dos documentos. */
export function LegalFooter({ locale, kind, copy, titles }: Props) {
  return (
    <footer className={s.footer}>
      <div className={s.partners} role="group" aria-label={copy.partners} data-reveal="children">
        {marks.map(([id, alt, width, height]) => (
          <Image key={id} src={`/journey/partners-dark/${id}.svg`} width={width} height={height} alt={alt} />
        ))}
      </div>
      <div className={s.lower} data-reveal>
        <p>{copy.rights}</p>
        {/* Sin `<nav>`: la barra ya es la región de navegación entre los dos documentos, y dos con el
            mismo nombre confunden al lector de pantalla. */}
        <div className={s.links}>
          {(Object.keys(DOCUMENTS) as LegalKind[]).map((key) => (
            <Link key={key} href={localePath(locale, DOCUMENTS[key])} aria-current={key === kind ? 'page' : undefined}>
              {titles[key]}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
