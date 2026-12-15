import { AnimatePresence, motion } from 'framer-motion';
import s from './OnAir.module.css';

/**
 * «Al aire»: mientras suena un episodio, el borde de la pantalla se enciende con
 * los colores del podcast, que le dan la vuelta despacio.
 *
 * Es el borde de Apple Intelligence de Skiper UI (skiper86): degradado que gira
 * y un velo desenfocado a 2 px del canto. Allí el velo era opaco y tapaba el
 * contenido; aquí va encima de la página, así que el velo es una máscara que
 * resta, y la capa no recibe el puntero.
 */
export function OnAir({ on }: { on: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.div className={s.glow} aria-hidden="true"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }} />
      )}
    </AnimatePresence>
  );
}
