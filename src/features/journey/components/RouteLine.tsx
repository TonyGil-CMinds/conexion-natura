import s from './Timeline.module.css';

// Las hojas, las montañas y las olas son parte del mismo trazo que conecta los encuentros.
const desktop = `M-10 320 C120 303 156 177 310 206 S461 309 511 322
  C543 330 551 310 545 285 C539 261 515 264 507 242 Q509 278 544 280
  C552 294 545 257 562 244 Q579 233 582 217 Q589 256 551 263
  C542 271 575 329 603 342 C700 387 900 425 1080 420
  C1260 415 1391 125 1597 203
  C1694 240 1676 325 1738 326 L1778 271 L1793 292 L1823 247 L1879 325
  L1856 294 L1844 298 L1834 286 L1824 292 L1810 270 L1775 325
  C1835 340 1903 328 1944 235 S2129 140 2186 251
  C2227 331 2104 401 2107 312 C2110 225 2242 306 2307 355
  S2474 432 2564 348 C2705 211 2783 413 2850 362
  Q2894 322 2924 346 C2883 339 2888 386 2934 352
  Q2977 319 3002 346 C2962 340 2974 384 3015 351
  S3116 206 3195 225 S3377 366 3500 292`;

// Una entrada por lado, en zigzag: el trazo sale bajo cada rótulo y entra en la foto
// siguiente por su canto. Trazado sobre las cajas reales a 390×844; con un hito o una
// parada nueva hay que volver a trazarlo.
const mobile = `M200 -5 C199 16 215 69 196 120 C177 172 93 259 88 304
  C83 349 139 367 168 392 C197 417 234 425 262 455 C290 485 325 540 336 572
  C347 605 344 623 330 650 C316 677 294 697 250 735 C206 773 98 840 66 876
  C34 912 44 926 58 952 C72 979 103 995 150 1035 C197 1075 308 1152 338 1190
  C368 1229 345 1241 330 1266 C315 1291 294 1301 250 1340 C206 1379 97 1467 64 1500
  C31 1533 48 1530 50 1540 C52 1550 67 1562 74 1562 C81 1562 91 1545 90 1538
  C89 1531 74 1520 66 1522 C58 1524 38 1532 44 1552 C50 1572 71 1615 104 1640
  C137 1665 201 1671 240 1700 C279 1729 323 1782 338 1814 C353 1846 345 1865 330 1892
  C315 1919 294 1936 250 1975 C206 2014 98 2090 66 2128 C34 2167 44 2179 58 2206
  C72 2233 105 2251 150 2290 C195 2329 332 2402 330 2440 C328 2478 171 2507 139 2520`;

export function RouteLine() {
  return (
    <>
      <svg aria-hidden className={s.line} viewBox="0 0 3500 600" preserveAspectRatio="none">
        <g className={s.wash}>
          <path fill="var(--color-lime)" d="M550 265Q584 263 589 216Q550 229 550 265M543 285Q515 280 512 248Q543 263 543 285" />
          <circle cx="1100" cy="432" r="38" fill="var(--journey-green)" />
          <path fill="var(--journey-mango)" d="M1770 334 1829 257 1887 334Z" />
          <circle cx="2124" cy="326" r="31" fill="var(--journey-pink)" />
          <circle cx="2934" cy="354" r="46" fill="var(--color-blue)" />
        </g>
        <path className={s.ink} d={desktop} pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden className={s.mobileLine} viewBox="0 0 400 2520" preserveAspectRatio="none">
        <path className={s.ink} d={mobile} pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
