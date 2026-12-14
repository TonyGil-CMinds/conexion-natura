import Image from 'next/image';
import s from './Mosaic.module.css';

// Ventanas del motivo de transición de Figma, en el lienzo original de 1280 × 832.
// [x, y, ancho, alto, ancho de la imagen, alto de la imagen, origen x, origen y].
const tiles = [
  [494.58, 69.29, 99.64, 100.31, 300, 200, -99.74, -27.51],
  [789.46, 364.16, 101.66, 101.66, 300, 200, -50.16, -28.2],
  [493.91, 660.38, 100.31, 100.31, 278, 176.68, -73.49, -17.28],
  [789.46, 757.32, 100.31, 103.68, 100, 100, 0, 0],
  [93.34, 352.72, 100.31, 100.31, 278, 176.68, -76.26, -48.28],
  [891.11, 364.16, 100.31, 100.31, 161.35, 242, -26.65, -32.08],
  [891.11, 166.91, 100.31, 100.31, 300, 200.02, -86.09, -32.82],
  [1185.98, 562.09, 100.31, 100.31, 300, 200.02, -83.5, -32.39],
  [-6.29, 155.46, 100.31, 100.31, 300, 200.02, -91.86, -43.15],
  [388.89, 354.06, 107.04, 112.43, 414.78, 276.55, -234.05, -20.68],
];

export function Mosaic() {
  return (
    <div className={s.mosaic} aria-hidden="true">
      <div>
        {[10, 11, 12, 13].map((i) => <Image key={i} src={`/journey/mosaic/${i}.svg`} alt="" width={496} height={495} />)}
        {tiles.map(([x, y, w, h, width, height, left, top], i) => (
          <span key={i} style={{ left: x / 12.8 + '%', top: y / 8.32 + '%', width: w / 12.8 + '%', height: h / 8.32 + '%' }}>
            <Image src={`/journey/mosaic/${i}.webp`} alt="" width={540} height={360} unoptimized
              style={{ width: width + '%', height: height + '%', left: left + '%', top: top + '%' }} />
          </span>
        ))}
      </div>
    </div>
  );
}
