import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * Entrada de cada `[data-reveal]` del contenedor al llegar a él con el scroll,
 * una sola vez: un documento legal se lee a saltos, y que el texto volviera a
 * esconderse al subir estorbaría. Con `data-reveal="children"` entran sus hijos
 * en cascada en vez del bloque entero.
 *
 * Solo se apaga lo que está por debajo de la pantalla, y en el cuadro siguiente:
 * lo que ya se ve lo anima la carga, en CSS. Apagarlo aquí enseñaría un cuadro
 * con el texto puesto y luego la entrada. Esperar un cuadro deja que el router
 * suba la página antes de medir: al llegar desde el pie de la portada, la
 * página nueva monta con el scroll de la anterior.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const node = root.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = (el: HTMLElement) => (el.dataset.reveal === 'children' ? [...el.children] : [el]);

    // Por proporción visible y no recortando el viewport: lo último del documento vive en su franja de
    // abajo, y con un margen que la excluyera no entraría nunca.
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        watch.unobserve(entry.target);
        gsap.to(targets(entry.target as HTMLElement), {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.05, overwrite: true,
        });
      }
    }, { threshold: 0.12 });

    const frame = requestAnimationFrame(() => {
      for (const el of node.querySelectorAll<HTMLElement>('[data-reveal]')) {
        if (el.getBoundingClientRect().top < innerHeight) continue;
        gsap.set(targets(el), { y: 32, opacity: 0 });
        watch.observe(el);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
    };
  }, [root]);
}
