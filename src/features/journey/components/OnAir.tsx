import { AnimatePresence, motion } from 'framer-motion';
import s from './OnAir.module.css';

/**
 * «Al aire»: mientras suena un episodio, el borde de la pantalla se enciende con
 * los colores del podcast, que le dan la vuelta despacio.
 *
 * Parte del borde de Apple Intelligence de Skiper UI (skiper86), pero aquel
 * tapaba el contenido con un velo opaco desenfocado y aquí va encima de la
 * página: la luz sale de una máscara que solo deja ver los cantos, no recibe el
 * puntero, y lo que gira es un `transform`, sin repintar en cada cuadro.
 */
export function OnAir({ on }: { on: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.div className={s.glow} aria-hidden="true"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}>
          <span className={s.spin} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
