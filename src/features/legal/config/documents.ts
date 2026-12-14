/** Los dos documentos legales y su ruta. Los slugs no se traducen. */
export const DOCUMENTS = { privacy: '/privacidad', terms: '/terminos' } as const;
export type LegalKind = keyof typeof DOCUMENTS;

/** Qué documento es la ruta (`/es/terminos` → `terms`), o `null` si no es una de las dos. */
export function kindOf(pathname: string): LegalKind | null {
  const slug = `/${pathname.split('/').filter(Boolean)[1] ?? ''}`;
  const match = (Object.keys(DOCUMENTS) as LegalKind[]).find((key) => DOCUMENTS[key] === slug);
  return match ?? null;
}
