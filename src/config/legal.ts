/**
 * Datos de las páginas legales que **no** dependen del idioma: quién responde,
 * cómo contactar y desde cuándo rige el texto. La redacción vive en los
 * diccionarios.
 *
 * Lo que está vacío sale marcado en la página como pendiente, a la vista y en
 * los dos idiomas. Es a propósito: un aviso de privacidad sin responsable ni
 * canal de contacto no sirve, y prefiero que se note antes de publicar a que
 * pase inadvertido —o, peor, que aquí figure una dirección inventada a la que
 * nadie contesta—.
 */

export const LEGAL = {
  /**
   * Quién trata los datos. Nombre de la entidad tal y como debe constar, no la
   * marca del evento.
   *
   * TODO(equipo): poner la razón social que corresponda.
   */
  controller: '',
  /**
   * Dirección de contacto para ejercer derechos y para dudas legales. Es el buzón
   * del equipo que ya figura en los registros de Tanusas y Ecuador.
   *
   * TODO(equipo): confirmar que es el buzón que atiende estas peticiones.
   */
  contactEmail: 'hola@naturatech.org',
  /**
   * Jurisdicción que rige los términos. La comunidad es regional y sus
   * encuentros cambian de país: la decide quién organiza, así que se deja
   * para confirmar.
   *
   * TODO(equipo): confirmar con asesoría legal.
   */
  jurisdiction: '',
  /**
   * Última revisión, en ISO. Se pinta con el formato de cada idioma, así que va
   * aquí y no en la copia: una fecha escrita dos veces se corrige a medias.
   */
  updatedAt: '2026-12-14',
  /**
   * Cuánto se conservan los datos de un encuentro presencial tras el acto, en
   * meses. El texto lo dice en palabras («doce meses»): si cambia, hay que
   * cambiarlo también en los dos diccionarios.
   */
  retentionMonths: 12,
} as const;
