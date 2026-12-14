import s from './Timeline.module.css';

// Las hojas, las montañas y las olas son parte del mismo trazo que conecta los encuentros.
const desktop = `M-10 320 C120 303 156 177 310 206 S461 309 511 322
  C543 330 551 310 545 285 C539 261 515 264 507 242 Q509 278 544 280
  C552 294 545 257 562 244 Q579 233 582 217 Q589 256 551 263
  C542 271 575 329 603 342 C766 419 891 125 1097 203
  C1194 240 1176 325 1238 326 L1278 271 L1293 292 L1323 247 L1379 325
  L1356 294 L1344 298 L1334 286 L1324 292 L1310 270 L1275 325
  C1335 340 1403 328 1444 235 S1629 140 1686 251
  C1727 331 1604 401 1607 312 C1610 225 1742 306 1807 355
  S1974 432 2064 348 C2205 211 2283 413 2350 362
  Q2394 322 2424 346 C2383 339 2388 386 2434 352
  Q2477 319 2502 346 C2462 340 2474 384 2515 351
  S2616 206 2695 225 S2877 366 3000 292`;

// Una entrada por lado, en zigzag: el trazo sale bajo cada rótulo y entra en la foto
// siguiente por su canto. Trazado sobre las cajas reales a 390×844; con un hito o una
// parada nueva hay que volver a trazarlo.
const mobile = `M200 -5 C199 21 215 92 196 150 C177 209 92 296 88 346
  C84 396 141 420 170 452 C199 484 234 505 262 540 C290 575 325 627 336 664
  C347 701 342 730 328 760 C314 790 294 806 250 846 C206 886 98 958 66 1000
  C34 1042 44 1067 58 1096 C72 1125 103 1133 150 1176 C197 1219 306 1314 340 1352
  C374 1390 357 1392 354 1406 C351 1420 330 1436 322 1436 C314 1436 301 1413 304 1404
  C307 1395 328 1379 338 1382 C348 1385 365 1400 362 1424 C359 1448 353 1500 318 1528
  C283 1556 192 1559 150 1590 C108 1621 82 1679 66 1716 C50 1753 42 1781 56 1812
  C70 1843 103 1856 150 1900 C197 1944 305 2028 336 2074 C367 2120 354 2145 336 2176
  C318 2207 266 2218 230 2262 C194 2306 133 2397 118 2440 C103 2483 136 2507 139 2520`;

export function RouteLine() {
  return (
    <>
      <svg aria-hidden className={s.line} viewBox="0 0 3000 600" preserveAspectRatio="none">
        <g className={s.wash}>
          <path fill="var(--color-lime)" d="M550 265Q584 263 589 216Q550 229 550 265M543 285Q515 280 512 248Q543 263 543 285" />
          <path fill="var(--journey-mango)" d="M1270 334 1329 257 1387 334Z" />
          <circle cx="1624" cy="326" r="31" fill="var(--journey-pink)" />
          <circle cx="2434" cy="354" r="46" fill="var(--color-blue)" />
        </g>
        <path className={s.ink} d={desktop} pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden className={s.mobileLine} viewBox="0 0 400 2520" preserveAspectRatio="none">
        <path className={s.ink} d={mobile} pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
