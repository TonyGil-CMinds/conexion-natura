'use client';

import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

/**
 * Lo único de cliente del documento: el contenedor que hace entrar sus
 * `[data-reveal]` con el scroll. El contenido llega ya pintado del servidor.
 */
export function Reveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  return <div ref={root} className={className}>{children}</div>;
}
