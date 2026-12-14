import { agendaAppEs } from './tanusas-agenda/es';
import { journeyEs } from './journey/es';
/**
 * Copia en español. Es el diccionario de referencia: el tipo `Dictionary` sale de
 * aquí, así que al añadir una clave el inglés deja de compilar hasta traducirla.
 *
 * Solo vive aquí lo que depende del idioma. Lo que no —fechas numéricas, semillas
 * del mosaico, rutas de imagen, enlaces, horas en UTC— se queda en `src/config`.
 */
export const es = {
  journey: journeyEs,
  meta: {
    /** Sufijo de los títulos de página. */
    siteName: 'CEIBA',
    home: {
      title: 'CEIBA · Ruta 2025–2026',
      description: 'De Cali a Tanusas, recorre los encuentros de CEIBA en América Latina y el Caribe, escucha Somos Raíces y explora el Radar de oportunidades.',
    },
    agenda: {
      title: 'Agenda',
      description:
        'Programa de CEIBA Quito: plenarias, paneles y actividades del 5 de octubre de 2026 en Quito.',
    },
    speakers: {
      title: 'Ponentes',
      description:
        'Quienes dan forma a lo que viene: participantes y ponentes de alto nivel de CEIBA Quito.',
    },
    faq: {
      title: 'Preguntas Frecuentes',
      description:
        'Preguntas frecuentes sobre CEIBA Quito: fecha, sede, formato, aforo e idiomas.',
    },
    registration: {
      title: 'Registro',
      description: 'Confirma tu asistencia a CEIBA Quito.',
    },
    gallery: {
      title: 'Galería',
      description: 'Revive CEIBA en Bogotá, Quito y Tanusas. Mira, descarga y comparte las fotos.',
    },
    quito: {
      title: 'Welcome to Quito',
      /**
       * Es lo que se lee al compartir el enlace, así que dice las cuatro cosas
       * que deciden si alguien abre: qué es, cuándo, dónde y por qué ahí. El
       * cupo va al final porque es lo que mueve a pulsar, no lo que explica.
       */
      description:
        'Una noche de innovación e inversión para la biodiversidad y las economías del futuro. 5 de octubre de 2026 en el Jardín Botánico de Quito, al cierre del GET Forum. Aforo limitado, por invitación.',
    },
    ecuador: {
      title: 'Registro · Empresas de Ecuador',
      description:
        'Confirma la participación de tu iniciativa, organización o empresa en la Natura500 Night del 5 de octubre de 2026 en Quito.',
    },
    terms: {
      title: 'Términos y condiciones',
      description: 'Condiciones de uso del sitio, del registro en la comunidad CEIBA y del Radar de Oportunidades.',
    },
    tanusas: {
      title: 'Retiro Tanusas 2026',
      description:
        'Retiro del Consejo CEIBA en Tanusas, Puerto Cayo: tres días para co-diseñar la Arquitectura de Capital para la BioProsperidad.',
    },
    privacy: {
      title: 'Aviso de privacidad',
      description: 'Qué datos personales recogemos en CEIBA, para qué los usamos —también tu imagen— y qué puedes pedirnos.',
    },
  },

  nav: {
    agenda: 'Agenda',
    speakers: 'Ponentes',
    faq: 'FAQ',
    register: 'Regístrate',
    /** Rótulo del menú para lectores de pantalla. */
    ariaLabel: 'Navegación principal',
  },

  header: {
    home: 'inicio',
    themeToLight: 'Activar tema claro',
    themeToDark: 'Activar tema oscuro',
    language: 'Idioma',
    /**
     * Nombres largos de los idiomas, para el selector del menú móvil. En la
     * cabecera de escritorio siguen siendo las siglas: ahí no hay sitio.
     */
    localeNames: {
      es: 'Español',
      en: 'Inglés',
    },
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },

  hero: {
    dateLabel: '05 octubre 2026',
    /** Por líneas: el salto es decisión de diseño, no del navegador. */
    subtitle: [
      'Noche de Innovación e Inversión para la',
      'Biodiversidad y las Economías del Futuro',
    ],
    ctaLabel: 'Registro abierto',
    ctaNote: 'Cupo limitado*',
    countdownLabel: 'CEIBA Quito',
  },

  /**
   * La portada desde que el acto pasó: lleva la piel de Quito y su llamada ya no
   * es el registro, sino la galería.
   */
  home: {
    nav: {
      label: 'Navegación principal',
      about: 'Acerca de',
      agenda: 'Agenda',
      speakers: 'Speakers',
      gallery: 'Galería',
    },
    hero: {
      /** El rótulo va como imagen: es un logotipo, no texto compuesto. */
      wordmarkAlt: 'CEIBA',
      /** Por líneas: el salto es decisión de diseño, no del navegador. */
      note: ['Revive los', 'mejores momentos'],
      cta: 'Ver galería',
    },
  },

  /**
   * La galería. Las plantillas llevan huecos entre llaves que rellena quien pinta:
   * `{album}`, `{photo}`, `{n}` y `{total}`.
   */
  gallery: {
    /** Nombre accesible del visor. */
    region: 'Galería de fotos',
    overview: 'Todas las fotos',
    itemCount: '{n} elementos',
    video: 'Video',
    albumsLabel: 'Álbumes',
    albums: {
      laris: 'LARIS',
      quito: 'Quito',
      tanusas: 'Tanusas',
      cop30: 'COP30',
    },
    photoAlt: '{album}, foto {n} de {total}',
    position: '{n} de {total}',
    previous: 'Foto anterior',
    next: 'Foto siguiente',
    show: 'Ver {photo}',
    download: 'Descargar',
    share: 'Compartir',
    /** Lo que acompaña a la foto al compartirla. */
    shareTitle: 'CEIBA 2026 · {album}',
    linkCopied: 'Enlace copiado',
    shareFailed: 'No se pudo compartir',
    home: 'Volver al inicio',
    empty: 'Las fotos están llegando. Vuelve en un rato.',
  },

  footer: {
    farewellLead: 'Nos vemos en',
    ctaLabel: 'Regístrate ahora',
    copyright: 'Todos los derechos reservados.',
    legal: {
      terms: 'Términos y condiciones',
      privacy: 'Aviso de privacidad',
    },
    partners: {
      led: 'Iniciativa liderada por',
      funding: 'Socios financiadores',
    },
  },

  agenda: {
    /** Sale cuando `items` está vacío: la lista puede volver a estar en obras. */
    empty: 'Agenda en construcción',
    intro:
      'Una tarde-noche para conocer innovaciones y a quienes las están construyendo, entender por qué las industrias verdes y azules son una oportunidad económica para América Latina y el Caribe, y tener tiempo real para encontrarse, probar, conversar y conectar.',
    /** Rótulos de las dos funciones dentro de un momento. */
    hostLabel: 'Presenta',
    peopleLabel: 'Participan',
    /**
     * Distintivo de la fecha, sobre la lista. Es copia y no dato: la fecha vive
     * en `SITE.event.date`, pero cómo se abrevia un mes cambia con el idioma.
     */
    dateLabel: '5 oct',
    /**
     * La fila que abre el programa: el Premio, que ocurre antes de que empiece
     * la noche y en otra sede. El nombre no se traduce; la sede y la franja sí
     * viven aquí, como las de los demás momentos.
     */
    feature: {
      name: 'Premio 2026',
      time: '16:00 - 16:45',
      venue: 'UDLA Arena · Quito, Ecuador',
    },
    /** Buscador del programa. */
    searchLabel: 'Buscar en la agenda',
    searchPlaceholder: 'Buscar...',
    searchEmpty: 'Ningún momento coincide con la búsqueda',
    /**
     * Programa preliminar, transcrito del documento de la organización. Los
     * momentos cuyo presentador o intervención está por decidir van sin nombres:
     * publicar una opción como si estuviera confirmada es peor que no ponerla.
     */
    items: [
      {
        id: 'recorrido',
        time: '18:00 — 18:25',
        title: 'Recorrido vivo',
        description:
          'Bebida de bienvenida, música, visuales territoriales, productos, demostraciones y primeras conexiones.',
      },
      {
        id: 'apertura',
        time: '18:30 — 18:37',
        title: 'Apertura: por qué estamos aquí',
        description: 'Bienvenida desde NaturaTech LAC, CEIBA y Natura500.',
        host: {
          name: 'Constanza Gómez Mont',
          role: 'CEO y fundadora, C Minds; directora, NaturaTech LAC',
        },
      },
      {
        id: 'territorio',
        time: '18:40 — 18:45',
        title: 'La prosperidad comienza en el territorio',
        host: { name: 'Constanza Gómez Mont' },
        people: [
          { name: 'Juan Carlos Jintiach', organization: 'Global Alliance of Territorial Communities' },
        ],
      },
      {
        id: 'historias',
        time: '18:47 — 19:17',
        title: 'Historias Natura500',
        description:
          'Tres innovadores cuentan su historia: qué les llevó a iniciar este camino, qué sueñan lograr y cómo es su relación con la naturaleza.',
        host: { name: 'Carlo Angeles' },
      },
      {
        id: 'idea-spark-inversion',
        time: '19:20 — 19:30',
        title: 'Idea Spark: invertir en empresas que cambian la historia',
        description:
          '¿Cuál es el propósito de los nuevos modelos de negocio? ¿Qué paradigma estamos transitando y cómo se vive desde el lado del inversionista?',
        host: { name: 'Regina Cervera' },
        people: [
          { name: 'Nathalie Molina Niño', organization: 'BRAVA Investments' },
          { name: 'Israel Pons', organization: 'Angel Nest Lat' },
        ],
      },
      {
        id: 'idea-spark-industria',
        time: '19:32 — 19:42',
        title: 'Idea Spark: de solución a industria',
        host: { name: 'Carolina Proaño', role: 'CEIBA' },
        people: [
          { name: 'Gustavo Manrique', organization: 'Premios Verdes Latam' },
          { name: 'Salah Goss', organization: 'Skoll Foundation' },
        ],
      },
      {
        id: 'continente',
        time: '19:45 — 19:55',
        title: 'El continente que queremos habitar',
        description:
          '¿Qué pasaría si América Latina y el Caribe decidieran construir el futuro con —y no a costa de— lo que está vivo?',
        people: [{ name: 'Pablo A. González', organization: 'El Gato y La Caja' }],
      },
      {
        id: 'brindis',
        time: '20:00 — 22:00',
        title: 'Brindis y cóctel de conexiones',
      },
    ],
  },

  speakers: {
    listTitle: 'Todos los ponentes',
    introHeadline: ['Quienes dan forma', 'a lo que viene en', 'el futuro'],
    introNote: 'Conoce la lista de participantes y ponentes de alto nivel',
    /** Mientras la lista no se enseña. La hoja lo pone en versales. */
    introNotePending: 'Revelación de speakers en breve',
    sessionsLabel: 'Sesiones',
    /**
     * Del programa de la organización. Solo entran quienes constan con cargo y
     * organización: inventarle un título a una persona real es peor que no
     * listarla. Cuando llegue el endpoint, este bloque sale de los diccionarios.
     */
    items: [
      {
        id: 'constanza-gomez-mont',
        firstName: 'Constanza',
        lastName: 'Gómez Mont',
        // Solo una afiliación: la ficha tiene un cargo y una organización, y
        // metiendo las dos quedaba «NaturaTech LAC, C Minds». Su dirección de
        // NaturaTech LAC consta en la agenda, donde el crédito sí cabe entero.
        role: 'CEO y fundadora',
        organization: 'C Minds',
        organizationUrl: 'https://www.cminds.co',
        sessions: [
          { id: 'apertura', title: 'Apertura: por qué estamos aquí' },
          { id: 'territorio', title: 'La prosperidad comienza en el territorio' },
        ],
      },
      {
        id: 'juan-carlos-jintiach',
        firstName: 'Juan Carlos',
        lastName: 'Jintiach',
        role: 'Secretario ejecutivo',
        organization: 'Global Alliance of Territorial Communities',
        sessions: [{ id: 'territorio', title: 'La prosperidad comienza en el territorio' }],
      },
      {
        id: 'nathalie-molina-nino',
        firstName: 'Nathalie',
        lastName: 'Molina Niño',
        role: 'Fundadora',
        organization: 'BRAVA Investments',
        sessions: [
          {
            id: 'idea-spark-inversion',
            title: 'Idea Spark: invertir en empresas que cambian la historia',
          },
        ],
      },
      {
        id: 'israel-pons',
        firstName: 'Israel',
        lastName: 'Pons',
        role: 'CEO',
        organization: 'Angel Nest Lat',
        sessions: [
          {
            id: 'idea-spark-inversion',
            title: 'Idea Spark: invertir en empresas que cambian la historia',
          },
        ],
      },
      {
        id: 'gustavo-manrique',
        firstName: 'Gustavo',
        lastName: 'Manrique',
        role: 'Fundador',
        organization: 'Premios Verdes Latam',
        sessions: [{ id: 'idea-spark-industria', title: 'Idea Spark: de solución a industria' }],
      },
      {
        id: 'salah-goss',
        firstName: 'Salah',
        lastName: 'Goss',
        role: 'Chief Program Officer',
        organization: 'Skoll Foundation',
        sessions: [{ id: 'idea-spark-industria', title: 'Idea Spark: de solución a industria' }],
      },
      {
        id: 'pablo-a-gonzalez',
        firstName: 'Pablo A.',
        lastName: 'González',
        role: 'Cofundador',
        organization: 'El Gato y La Caja',
        sessions: [{ id: 'continente', title: 'El continente que queremos habitar' }],
      },
    ],
  },

  faq: {
    title: 'FAQ',
    items: [
      {
        id: 'cuando',
        question: '¿Cuándo se realizará el evento?',
        answer: 'El foro se llevará a cabo el lunes 5 de octubre de 2026, en Quito, Ecuador.',
      },
      {
        id: 'horario',
        question: '¿Cuál será el horario?',
        answer:
          'El evento tendrá lugar de 6:30 PM a 10:00 PM. El registro de asistentes comenzará a partir de las 6:00 PM.',
      },
      {
        id: 'organiza',
        question: '¿Quién organiza el evento?',
        answer:
          'El foro es organizado por NaturaTech LAC, iniciativa multi-donante liderada por C Minds, con apoyo del BID Lab, el Gobierno de Francia, el Fondo Amazónico MDTF y Sida/Suecia.',
      },
      {
        id: 'objetivo',
        question: '¿Cuál es el objetivo del foro?',
        answer:
          'El encuentro busca posicionar la biodiversidad, la diversidad cultural y el capital natural de América Latina y el Caribe como motores de innovación, emprendimiento, inversión y desarrollo de economías más resilientes y regenerativas.',
      },
      {
        id: 'participantes',
        question: '¿Quiénes participarán?',
        answer:
          'El foro reunirá a representantes de gobiernos, comunidades indígenas, emprendimientos, banca de desarrollo, filantropía, tecnología y sector privado, generando un espacio multisectorial para el diálogo y la construcción de alianzas.',
      },
      {
        id: 'formato',
        question: '¿Cuál será el formato del evento?',
        answer:
          'Será un foro de tarde que combinará plenarias de alto nivel, paneles multisectoriales, conversaciones estratégicas, un acto de reconocimiento a iniciativas destacadas y un cóctel de cierre.',
      },
      {
        id: 'publico',
        question: '¿El evento está abierto al público?',
        answer:
          'Sí. El foro será abierto al público, sujeto al aforo y al proceso de registro establecido por la organización.',
      },
      {
        id: 'aforo',
        question: '¿Cuál es el aforo esperado?',
        answer: 'Se espera la participación de aproximadamente 150 personas.',
      },
      {
        id: 'idiomas',
        question: '¿En qué idiomas se desarrollará?',
        answer:
          'Las actividades podrán realizarse en español e inglés. Se contempla la posibilidad de contar con traducción simultánea, aunque no es un requisito indispensable para el desarrollo del evento.',
      },
      {
        id: 'alimentos',
        question: '¿Habrá alimentos y bebidas?',
        answer:
          'Sí. Se contempla un coffee break de bienvenida y un cóctel de cierre, ambos dentro del venue.',
      },
      {
        id: 'natura500',
        question: '¿Qué es Natura500 y qué papel tendrá durante el evento?',
        answer:
          'Natura500 es una convocatoria regional enfocada en identificar y visibilizar empresas e iniciativas que forman parte de la economía de la naturaleza en América Latina y el Caribe. Durante el foro se realizará un acto de reconocimiento a las iniciativas ganadoras, seguido de un cóctel de celebración.',
      },
      {
        id: 'quito',
        question: '¿Por qué se realiza el evento en Quito?',
        answer:
          'El encuentro busca posicionar a Quito como un nodo regional para el diálogo, la colaboración y la innovación alrededor de la biodiversidad, la cultura y las economías del futuro.',
      },
      {
        id: 'cop17',
        question: '¿Cómo se relaciona el foro con la COP17?',
        answer:
          'El evento forma parte de las conversaciones y acciones en el camino hacia la COP17 de Biodiversidad, que se celebrará en Armenia en octubre de 2026, promoviendo desde América Latina y el Caribe nuevas alianzas, modelos de inversión y soluciones vinculadas con la naturaleza.',
      },
      {
        id: 'get-forum',
        question: '¿Cómo se relaciona con el GET Forum del BID Lab?',
        answer:
          'El foro se realizará el 5 de octubre de 2026, un día antes del GET Forum del BID Lab, creando un espacio complementario para reunir al ecosistema regional de innovación, inversión y biodiversidad en Quito.',
      },
    ],
  },

  registration: {
    /**
     * Primera pantalla del registro: el titular grande y la captura del correo.
     *
     * El titular va en dos líneas porque el salto es decisión de diseño. Los
     * iconos sustituyen a las letras «o» en el orden en que aparecen, así que
     * al traducir basta con que la frase tenga alguna.
     */
    join: {
      headlineLine1: 'Acompáñanos',
      headlineLine2: 'en natura500 night',
      /** Tramo de la segunda línea que va en lima. Debe aparecer tal cual en ella. */
      headlineAccent: 'natura500',
      emailLabel: 'Tu correo electrónico',
      submit: 'Continuar',
      saving: 'Espera un momento...',
      note: 'Cupo limitado',
      invalid: 'Escribe un correo válido',
    },

    /**
     * Segundo paso: a cuál de los dos actos del día se asiste. La elección es
     * múltiple, y el titular lo dice —«uno o los dos»— porque unas tarjetas con
     * marca de verificación se leen igual de bien como si fueran excluyentes.
     */
    choice: {
      step: 'Paso 1/3',
      headlineLine1: 'Asiste a uno',
      headlineLine2: 'o a los dos',
      marquee: 'Océanos que nos conectan',
      awardNote:
        'Si participas en GET Forum te invitamos a celebrar a los ganadores del Premio NaturaTech LAC 2026.',
      submit: 'Continuar',
      needOne: 'Elige al menos uno para continuar',
      selected: 'Seleccionado',
      events: {
        night: 'Natura500 Night',
        award: 'Premio NaturaTech LAC 2026',
      },
      /** De qué va cada acto, dentro de su tarjeta. */
      taglines: {
        night: 'Noche de innovación e inversión para la biodiversidad y las economías del futuro',
        award: 'Premiación del Premio NaturaTech LAC 2026',
      },
      /** La premiación aún no tiene hora confirmada. */
      scheduleTbc: 'Horario por confirmar',
    },

    /**
     * Tercer paso: los datos de quien se registra y, si viene acompañado, los de
     * su acompañante en una segunda pasada por la misma pantalla. De ahí que
     * haya dos juegos de rótulos: los mismos campos, pero hablando de otra
     * persona.
     */
    details: {
      step: 'Paso 2/3',
      stepGuest: 'Paso 2/3',
      headlineLine1: 'Garantiza',
      headlineLine2: 'tu lugar',
      guestHeadlineLine1: 'Invita a',
      guestHeadlineLine2: 'tu acompañante',
      marquee: 'La tierra que habitamos',
      fields: {
        name: 'Tu nombre',
        surname: 'Tu apellido',
        organization: 'Tu organización',
        role: 'Tu rol',
        linkedin: 'LinkedIn',
      },
      /**
       * Del invitado solo se piden dos datos: los demás los pondrá esa persona
       * desde el enlace que le llega, que es quien los sabe de verdad.
       */
      guestFields: {
        name: 'Su nombre',
        email: 'Su correo electrónico',
      },
      guestNote:
        'Le enviaremos un correo para que complete su registro y confirme su asistencia.',
      withCompanion: 'Asistiré con acompañante',
      submit: 'Continuar',
      back: 'Volver',
      required: 'Completa los datos que faltan',
      /** Un correo es un registro: invitarse a uno mismo no es posible. */
      guestSameEmail: 'El correo de tu acompañante no puede ser el tuyo',
      /**
       * El rótulo cuando esta pantalla es la última —sin acompañante— y pulsar
       * confirma el registro en vez de pasar a otro paso.
       */
      confirm: 'Confirmar asistencia',
      confirming: 'Confirmando',
      failed: 'No se pudo confirmar. Inténtalo de nuevo.',
    },

    /**
     * «¿Eres tú?»: sale cuando el correo no está en la lista de preregistro
     * pero el nombre y la organización coinciden con una invitación.
     */
    identity: {
      step: 'Un momento',
      headlineLine1: '¿Eres',
      headlineLine2: 'tú?',
      intro:
        'Tu correo no aparece en la lista de invitados, pero hay una invitación a nombre de:',
      yes: 'Sí, soy yo',
      no: 'No, no soy yo',
      confirming: 'Un momento...',
      failed: 'No se pudo continuar. Inténtalo de nuevo.',
    },

    /**
     * Lista de espera: quien se registra y no está en el preregistro. El
     * aforo va por invitación, así que su lugar depende de que haya sitio.
     */
    waitlist: {
      title: 'Estás en lista de espera',
      body:
        'Recibimos tu registro. El aforo de este encuentro es limitado y por invitación, así que revisaremos la disponibilidad y te escribiremos para confirmarte si hay lugar.',
      /** Se añade cuando además viene acompañado: son dos lugares. */
      withGuest: 'Tu acompañante queda en la lista contigo.',
      emailNote: 'Te enviamos este mismo aviso por correo.',
    },
    /** Último paso: la fotografía de la credencial y la confirmación. */
    photo: {
      step: 'Paso 3/3',
      headlineLine1: 'Ya casi',
      headlineLine2: 'terminamos',
      marquee: 'Conexiones que creamos',
      intro: 'Sube una fotografía de tu preferencia para crear tu tarjeta virtual.',
      upload: 'Subir imagen',
      change: 'Cambiar imagen',
      /** Mientras el modelo recorta la silueta. Es lo más lento del paso. */
      removing: 'Quitando fondo',
      adjust: 'Ajustar encuadre',
      /** Editor de encuadre, que se abre solo al elegir la imagen. */
      cropTitle: 'Ajusta tu fotografía',
      cropHint: 'Arrastra para encuadrar la imagen',
      cropClose: 'Cerrar editor',
      cropConfirm: 'Usar este encuadre',
      cropZoom: 'Zoom',
      cropHorizontal: 'Horizontal',
      cropVertical: 'Vertical',
      submit: 'Confirmar asistencia',
      sending: 'Confirmando',
      back: 'Volver',
      /** La fotografía es obligatoria: es la cara de la credencial. */
      required: 'Sube una fotografía para continuar',
      tooBig: 'La imagen pesa más de 8 MB. Elige otra o hazla más pequeña.',
      notImage: 'Ese archivo no es una imagen.',
      failed: 'No se pudo confirmar. Inténtalo de nuevo.',
      /**
       * La misma pantalla, usada para cambiar el retrato de un registro que ya
       * existe: solo cambian los rótulos.
       */
      edit: {
        step: 'Tu credencial',
        headlineLine1: 'Cambia',
        headlineLine2: 'tu fotografía',
        intro: 'Sube la imagen que quieres que salga en tu tarjeta virtual.',
        submit: 'Guardar imagen',
        sending: 'Guardando',
      },
    },

    /**
     * Pantalla final: el registro ya está guardado.
     *
     * Es también la vista de reposo de `/registro` —quien vuelve más tarde llega
     * aquí—, así que la copia no habla de «acabas de registrarte» sino del
     * evento: la fecha, el sitio y la tarjeta.
     */
    welcome: {
      greeting: 'Hola',
      /** Se completa con el nombre del acto que se está mirando. */
      soonIn: '¡Nos vemos pronto en',
      /** Nombres de los dos actos, como se anuncian aquí. */
      events: {
        night: 'Natura500 Night',
        award: 'Premiación Natura500',
      },
      /** Paso de un acto al otro, para quien va a los dos. */
      nextEvent: 'Ver el otro evento',
      previousEvent: 'Ver el evento anterior',
      /** La premiación aún no tiene hora ni sala confirmadas. */
      scheduleTbc: 'Horario por confirmar',
      /** Para lectores de pantalla: la fecha grande va en bloques sin sentido. */
      dateLabel: '5 de octubre de 2026',
      addToCalendar: 'Añadir a mi calendario',
      calendarLabel: 'Elige tu calendario',
      calendars: {
        google: 'Google Calendar',
        outlook: 'Outlook',
        ics: 'Apple u otro (.ics)',
      },
      /** Lo que se escribe en el evento del calendario. */
      /** Se completa con el nombre del acto: el título lo compone la pantalla. */
      calendarTitle: 'CEIBA Quito',
      calendarDescription:
        'Noche de Innovación e Inversión para la Biodiversidad y las Economías del Futuro.',
      /**
       * Compartir el **enlace del registro**, no una imagen: desde que no se
       * pide fotografía no hay credencial, y lo que sirve repartir es la
       * puerta para que otra persona se inscriba.
       */
      share: 'Compartir el registro',
      /** Con la credencial sin retrato, poner uno es lo que falta por hacer. */
      /** Cómo va el invitado, en la pantalla de quien lo invitó. */
      guestLabel: 'Tu invitado:',
      guestPending: 'Pendiente de completar su registro',
      guestConfirmed: 'Registro completado',
      editDetails: 'Editar mis datos',
      shareTitle: 'Natura500 Night · CEIBA Quito',
      shareText: 'Te comparto el registro de la Natura500 Night: 5 de octubre de 2026 en Quito.',
      copied: 'Enlace copiado al portapapeles',
      shareFailed: 'No se pudo compartir. Copia el enlace de la barra del navegador.',
    },
    eyebrowOpen: 'Quedan: 5 lugares',
    eyebrowConfirmed: 'Eres uno de los 100 invitados',
    titleVerify: 'Verifica tu información',
    titleEdit: 'Edita tu información',
    greeting: 'Hola',
    photoUpload: 'Cargar una imagen',
    photoChange: 'Cambiar imagen',
    photoRemoving: 'Quitando fondo…',
    cropAdjust: 'Ajustar encuadre de la fotografía',
    fields: {
      name: 'Nombre',
      surname: 'Apellido',
      email: 'Correo',
      organization: 'Organización',
      role: 'Rol',
      linkedin: 'LinkedIn (opcional)',
    },
    emailSuggestions: 'Sugerencias de correo',
    submit: 'Confirmar asistencia',
    submitSaving: 'Guardando',
    submitUploading: 'Subiendo tu imagen',
    save: 'Guardar cambios',
    cancel: 'Cancelar',
    confirmedCta: 'Asistencia confirmada',
    /** Quien está en lista de espera: su lugar todavía no está. */
    waitlistCta: 'En lista de espera',
    /** Acceso para quien ya se registró. */
    lookupLink: '¿Ya te has registrado? Haz click aquí',
    lookupTitle: 'Añade tu correo previamente confirmado',
    /**
     * El diseño decía «enviar enlace de acceso», pero no se manda ningún enlace:
     * se consulta el correo y se muestra el registro. El rótulo dice lo que hace.
     */
    lookupSubmit: 'Acceder a mi registro',
    lookupLoading: 'Buscando',
    lookupBack: '¿Aún no te registras? Haz click aquí',
    lookupNotFound: 'Ese correo no está registrado todavía',
    lookupError: 'No se pudo comprobar el correo. Inténtalo de nuevo.',
    yourInformation: 'Tu información',
    edit: 'Editar mis datos',
    eventInformation: 'Información del evento',
    dateLongLabel: 'Lunes 5 de octubre de 2026',
    scheduleNote: 'con registro desde las 4:30 pm',
    addToCalendar: 'Añadir a mi calendario',
    download: 'Descargar',
    share: 'Compartir credencial',
    shareTitle: 'Mi credencial CEIBA Quito',
    shareText: 'Nos vemos en Quito, Ecuador.',
    badgeName: 'Tu nombre',
    badgeSurname: 'Apellido',
    badgeOrganization: 'Tu organización',
    badgePreview: 'Vista previa de credencial',
    cropTitle: 'Ajusta tu fotografía',
    cropHint: 'Arrastra para encuadrar la imagen',
    cropClose: 'Cerrar editor',
    cropConfirm: 'Usar este encuadre',
    cropZoom: 'Zoom',
    cropHorizontal: 'Horizontal',
    cropVertical: 'Vertical',
    errors: {
      required: 'Este dato es obligatorio.',
      email: 'Escribe un correo válido.',
      photo: 'Sube una fotografía para generar tu credencial.',
      photoType: 'Elige un archivo de imagen.',
      photoPrepare: 'No se pudo preparar la imagen.',
      save: 'No se pudo guardar el registro.',
    },
  },

  /**
   * Páginas legales. Redacción de partida, hecha con lo que el sitio hace de
   * verdad: los datos que pide el registro, dónde acaban y con qué proveedores.
   * Lo que no se puede saber leyendo el código —razón social, correo de
   * contacto, jurisdicción— vive vacío en `src/config/legal.ts` y sale marcado
   * en la página. **Falta que lo revise asesoría legal antes de publicar.**
   */
  legal: {
    /** Rótulos que comparten los dos documentos. */
    common: {
      /** Antetítulo de las dos páginas. */
      kicker: 'Legal',
      /** Nombre accesible de la píldora que cambia de un documento al otro. */
      documents: 'Documentos legales',
      /** Índice de apartados. */
      contents: 'En esta página',
      updated: 'Última revisión:',
      contactTitle: 'Contacto',
      controllerLabel: 'Responsable del tratamiento',
      emailLabel: 'Correo de contacto',
      jurisdictionLabel: 'Ley aplicable',
      /** Sale donde falta un dato por definir. */
      pending: 'Por definir',
    },

    privacy: {
      title: 'Aviso de privacidad',
      /** En la barra, en pantallas estrechas. */
      short: 'Privacidad',
      intro:
        'Este aviso explica qué datos personales recogemos en CEIBA, para qué los usamos, dónde se guardan y qué puedes pedirnos que hagamos con ellos. Está escrito para que se entienda sin ser abogado.',
      contact:
        'Para ejercer cualquiera de tus derechos, darte de baja o pedirnos que retiremos una imagen, escríbenos. Te contestamos a la misma dirección desde la que nos escribas.',
      sections: [
        {
          id: 'datos',
          title: 'Qué datos recogemos',
          body: [
            'Cuando te registras en CEIBA, para recibir el Radar de Oportunidades o sumarte a la comunidad de práctica, te pedimos solo esto:',
          ],
          list: [
            'Nombre y apellido.',
            'Correo electrónico.',
            'País.',
            'Organización en la que trabajas o con la que colaboras.',
          ],
        },
        {
          id: 'usos',
          title: 'Para qué los usamos',
          body: [],
          list: [
            'Registrarte en la comunidad CEIBA y saber quién forma parte de ella.',
            'Enviarte el Radar de Oportunidades, el boletín de CEIBA: financiamiento, empleos, becas, eventos y convocatorias para quienes trabajan en biodiversidad y capital natural en América Latina y el Caribe.',
            'Avisarte de encuentros, convocatorias y novedades de la comunidad, como los nuevos episodios de Somos Raíces.',
            'Conocer de qué países y organizaciones viene la comunidad, siempre en cifras de conjunto, para orientar el trabajo de CEIBA y rendir cuentas a quienes lo apoyan.',
            'Visibilizar a las personas de la comunidad con su imagen, como se explica más abajo.',
          ],
        },
        {
          id: 'base',
          title: 'Con qué base los tratamos',
          body: [
            'Con tu consentimiento, que das al registrarte. Registrarte es voluntario, y puedes retirar tu consentimiento cuando quieras; retirarlo no afecta a lo que se hizo con tus datos mientras estaba vigente.',
          ],
          list: [],
        },
        {
          id: 'correos',
          title: 'Los correos que te enviamos',
          body: [
            'El Radar y las novedades de CEIBA llegan al correo con el que te registraste. Cada envío trae un enlace para darte de baja, y también puedes pedirla escribiéndonos.',
            'Darte de baja de los correos no borra tu registro en la comunidad. Si quieres las dos cosas, dínoslo y lo borramos también.',
          ],
          list: [],
        },
        {
          id: 'imagen',
          title: 'Tu imagen',
          body: [
            'CEIBA es una comunidad de práctica, y queremos que se vean los rostros de quienes trabajan con los territorios. Por eso usamos fotografías y vídeos de sus miembros, tomados en los encuentros de CEIBA o compartidos por ellos mismos, en este sitio y su galería, en las redes sociales de CEIBA, en el podcast Somos Raíces y en otros materiales de difusión.',
            'Ese uso no tiene fines comerciales: no vendemos las imágenes ni las cedemos para publicidad de terceros. Junto a una imagen solo ponemos tu nombre y tu organización si nos los has dado para eso.',
            'Si no quieres aparecer, o quieres que retiremos una imagen ya publicada, escríbenos: la quitamos de este sitio y dejamos de usarla en publicaciones nuevas. Lo que otras personas ya hayan compartido por su cuenta puede quedar fuera de nuestro alcance.',
            'No aplicamos reconocimiento facial ni ningún otro análisis biométrico a las imágenes.',
          ],
          list: [],
        },
        {
          id: 'encuentros',
          title: 'Si te registras a un encuentro presencial',
          body: [
            'Para asistir a un encuentro de CEIBA podemos pedirte además tu cargo, tu perfil de LinkedIn y una fotografía para la credencial, y los datos de tu acompañante si vienes con alguien. Los usamos para gestionar el aforo, emitir tu credencial, identificarte en el acceso y avisarte si algo cambia, y los conservamos hasta doce meses después del encuentro.',
            'La fotografía de la credencial se recorta en tu propio navegador y solo sirve para la credencial: no se publica en la galería.',
            'Si registras a un acompañante, nos confirmas que cuentas con su permiso y que le has explicado este aviso. Sus datos se tratan igual que los tuyos, y tiene los mismos derechos.',
          ],
          list: [],
        },
        {
          id: 'proveedores',
          title: 'Dónde se guardan y quién nos ayuda a tratarlos',
          body: [
            'No tenemos servidores propios: usamos proveedores que tratan los datos por encargo nuestro y solo para lo que se describe aquí.',
          ],
          list: [
            'Los registros se guardan en una base de datos de Prisma Postgres.',
            'Las fotografías, en Cloudflare R2.',
            'Los correos salen por Resend.',
            'El sitio se sirve desde Vercel.',
            'Sus servidores pueden estar fuera de tu país, así que tus datos se transfieren internacionalmente para poder prestarte el servicio.',
          ],
        },
        {
          id: 'plazo',
          title: 'Cuánto tiempo los conservamos',
          body: [
            'Mientras sigas en la comunidad o suscrito al Radar. Si te das de baja de todo o nos pides que borremos tus datos, los eliminamos, salvo lo que una norma nos obligue a guardar.',
            'Los datos de un encuentro presencial se conservan hasta doce meses después del encuentro, para atender consultas posteriores y rendir cuentas de la convocatoria.',
          ],
          list: [],
        },
        {
          id: 'terceros',
          title: 'Con quién los compartimos',
          body: [
            'Con nadie más allá de los proveedores citados. No vendemos, alquilamos ni cedemos tus datos para publicidad, y no compartimos tu correo con otros miembros de la comunidad, con patrocinadores ni con socios.',
            'A las organizaciones que impulsan CEIBA solo les damos cifras de conjunto, que no identifican a nadie. Y solo entregaríamos tus datos a una autoridad si una norma nos obligara a hacerlo.',
          ],
          list: [],
        },
        {
          id: 'derechos',
          title: 'Qué puedes pedirnos',
          body: [
            'Puedes pedirnos lo siguiente en cualquier momento, escribiendo a la dirección del final de esta página. Si crees que no hemos atendido bien tu petición, también puedes acudir a la autoridad de protección de datos de tu país.',
          ],
          list: [
            'Acceder a los datos que tenemos sobre ti.',
            'Corregir lo que esté mal o incompleto.',
            'Eliminar tus datos.',
            'Darte de baja del Radar y de las novedades.',
            'Retirar una imagen en la que aparezcas.',
            'Retirar tu consentimiento u oponerte a un uso concreto de tus datos.',
          ],
        },
        {
          id: 'navegador',
          title: 'Qué guarda el sitio en tu navegador',
          body: [
            'No usamos cookies de publicidad, de seguimiento ni de terceros, y no medimos tu navegación con herramientas de analítica.',
            'Lo único que queda en tu navegador es lo que hace falta para que el sitio funcione: por ejemplo, si ya viste la animación de entrada, tu registro a un encuentro o el borrador de un formulario mientras lo completas. Nada de eso sale de tu equipo, y se borra al vaciar los datos del sitio.',
            'Los episodios de Somos Raíces se escuchan desde la plataforma que aloja el podcast (Spotify for Creators): al darle a reproducir, el audio llega desde sus servidores, como en cualquier otro sitio que lo inserte.',
          ],
          list: [],
        },
        {
          id: 'cambios',
          title: 'Cambios en este aviso',
          body: [
            'Si cambiamos algo, actualizamos la fecha de revisión que aparece arriba. Si el cambio afecta a para qué usamos tus datos, te avisaremos al correo con el que te registraste.',
          ],
          list: [],
        },
      ],
    },

    terms: {
      title: 'Términos y condiciones',
      short: 'Términos',
      intro:
        'Estas condiciones rigen el uso de este sitio, el registro en la comunidad CEIBA y la suscripción al Radar de Oportunidades. Al registrarte las aceptas.',
      contact:
        'Si tienes dudas sobre estas condiciones, o necesitas algo del equipo de CEIBA, escríbenos.',
      sections: [
        {
          id: 'registro',
          title: 'El registro',
          body: [
            'Registrarte en CEIBA y recibir el Radar es gratuito.',
            'Los datos que nos des tienen que ser tuyos y ser ciertos. Un registro con datos falsos o con la identidad de otra persona puede darse de baja sin aviso.',
            'Puedes darte de baja cuando quieras, desde cualquier correo del Radar o escribiéndonos.',
          ],
          list: [],
        },
        {
          id: 'radar',
          title: 'El Radar de Oportunidades',
          body: [
            'El Radar reúne oportunidades que publican otras organizaciones: financiamiento, empleos, becas, eventos y convocatorias. Las seleccionamos con cuidado, pero las bases, los plazos y los requisitos son de quien las publica, y pueden cambiar.',
            'Antes de postular, compruébalos en la fuente. CEIBA no interviene en la selección ni responde de sus resultados.',
          ],
          list: [],
        },
        {
          id: 'imagenes',
          title: 'Fotografía y grabación',
          body: [
            'En los encuentros de CEIBA puede haber fotografía y grabación de vídeo para visibilizar a la comunidad y difundir su trabajo. Al asistir es posible que aparezcas en esas imágenes, que se usan como explica el aviso de privacidad.',
            'Si no quieres aparecer, dínoslo por escrito antes del encuentro o al llegar, y lo tendremos en cuenta. También puedes pedirnos después que retiremos una imagen.',
          ],
          list: [],
        },
        {
          id: 'galeria',
          title: 'Las fotos de la galería',
          body: [
            'Puedes descargar y compartir las fotos de la galería para hablar de CEIBA y de su comunidad, citando a CEIBA como fuente. No pueden usarse con fines comerciales, ni editarse de forma que cambie su sentido, ni de una manera que perjudique a quienes aparecen en ellas.',
          ],
          list: [],
        },
        {
          id: 'encuentros',
          title: 'Los encuentros presenciales',
          body: [
            'El aforo de los encuentros es limitado. Completar el registro no garantiza tu lugar hasta que recibas la confirmación, y la credencial que emitimos es personal e intransferible.',
            'El equipo organizador puede negar o retirar el acceso a quien no pueda acreditar su registro, use una credencial ajena o tenga un comportamiento que ponga en riesgo o incomode al resto de asistentes, al personal o a la sede.',
            'El programa puede cambiar hasta el mismo día. Si un encuentro cambia de fecha, de sede o de formato, te avisaremos al correo con el que te registraste.',
          ],
          list: [],
        },
        {
          id: 'propiedad',
          title: 'Contenidos del sitio',
          body: [
            'Los textos, las imágenes, los episodios de Somos Raíces, los logotipos y el diseño de este sitio pertenecen a CEIBA, a las organizaciones que lo impulsan o a quienes se los han cedido. Puedes compartir los enlaces libremente; para cualquier otro uso, como reproducir contenidos o usar las marcas, hace falta permiso por escrito.',
          ],
          list: [],
        },
        {
          id: 'enlaces',
          title: 'Enlaces a otros sitios',
          body: [
            'El sitio enlaza a páginas de terceros: plataformas de podcast, redes sociales, perfiles de LinkedIn, las convocatorias del Radar o los sitios de las organizaciones socias. No controlamos su contenido ni sus condiciones, así que lo que allí ocurra es responsabilidad suya.',
          ],
          list: [],
        },
        {
          id: 'responsabilidad',
          title: 'Disponibilidad y responsabilidad',
          body: [
            'Ponemos cuidado en que el sitio funcione y en que la información esté al día, pero no podemos garantizar que esté disponible sin interrupciones ni que no contenga errores. Si detectas uno, agradecemos el aviso.',
            'No respondemos de los daños derivados de un uso del sitio distinto del previsto, ni de fallos ajenos a nosotros como los de tu conexión o tu equipo.',
          ],
          list: [],
        },
        {
          id: 'datos',
          title: 'Tus datos personales',
          body: [
            'Cómo tratamos tus datos y tu imagen se explica en el aviso de privacidad, que forma parte de estas condiciones.',
          ],
          list: [],
        },
        {
          id: 'ley',
          title: 'Ley aplicable',
          body: [
            'Estas condiciones se rigen por la legislación que se indica al final de esta página, y cualquier controversia se someterá a sus tribunales.',
          ],
          list: [],
        },
        {
          id: 'cambios',
          title: 'Cambios en estas condiciones',
          body: [
            'Podemos actualizarlas; la fecha de revisión de arriba dice cuándo se hizo la última vez. Si el cambio es de fondo y te afecta como persona registrada, te avisaremos por correo.',
          ],
          list: [],
        },
      ],
    },
  },

  /**
   * Micropágina del retiro del Consejo CEIBA en Tanusas (`/tanusas`).
   *
   * Es una invitación, no una página de producto: el texto es largo a propósito
   * porque quien la recibe tiene que poder decidir con lo que lee. Está
   * transcrito del documento de la organización; lo que no depende del idioma
   * —fechas, sede, aforo, imágenes— vive en `src/config/tanusas.ts`.
   */
  tanusas: {
    /** La copia de la agenda como aplicación: avisos, notas y exportación. */
    agendaApp: agendaAppEs,
    /** Navegación de la propia página: son anclas, no rutas. */
    nav: {
      /** Nombre accesible del bloque. No es una de las anclas. */
      label: 'Secciones del retiro',
      invitation: 'Invitación',
      concept: 'Concepto',
      architecture: 'Arquitectura',
      place: 'Lugar',
      agenda: 'Agenda',
      rsvp: 'Confirmar',
    },

    hero: {
      /** Nombre del rótulo, para quien no ve la imagen. */
      wordmarkAlt: 'Tanusas',
      /**
       * Fecha y sede, en una línea sobre el rótulo. Son las mismas de `facts`,
       * de donde se componen al pintar: un solo sitio donde corregirlas.
       */
      headline:
        'Tres días para co-diseñar la Arquitectura de Capital para la BioProsperidad en América Latina y el Caribe.',
      /** Los tres datos de cabecera, en el orden del diseño. */
      facts: [
        { label: 'Fechas', value: '8 – 10 de octubre de 2026' },
        { label: 'Lugar', value: 'Tanusas, Puerto Cayo · Manabí, Ecuador' },
        { label: 'Formato', value: 'Retiro residencial · 12 – 15 personas' },
      ],
      cta: 'Ver agenda',
      /** El campo en que se convierte el botón al pulsarlo. */
      emailLabel: 'Tu correo electrónico',
      emailPlaceholder: 'Tu correo electrónico',
      emailSubmit: 'Continuar con este correo',
      /** Mientras se comprueba si ese correo ya tiene registro. */
      emailChecking: 'Comprobando tu correo',
      emailInvalid: 'Escribe un correo válido',
      note: 'Confirmación antes del 15 de septiembre*',
      personal: 'Invitación personal',
      /** Rótulos de los dos logotipos del pie del hero. */
      partners: {
        initiative: 'Una iniciativa de',
        coled: 'Co-liderada por',
      },
    },

    invitation: {
      number: '01',
      kicker: 'La invitación',
      title: 'Te queremos en la mesa donde esto se construye',
      body: [
        'Después del GET Forum, del 8 al 10 de octubre, reuniremos en Tanusas, en la costa de Ecuador, a un grupo pequeño de personas del Consejo CEIBA cuya experiencia, visión y capacidad de acción consideramos fundamentales para dar un siguiente paso hacia la BioProsperidad en la región.',
        'Queremos alejarnos durante tres días del ritmo y los formatos habituales, y crear las condiciones para pensar profundamente, cuestionarnos, construir confianza y trabajar de forma colaborativa.',
        'No buscamos llegar con todas las respuestas. Buscamos perspectivas que tensionen los supuestos, enriquezcan la arquitectura y nos ayuden a convertirla en algo que pueda ponerse a prueba en los territorios.',
      ],
      questionLabel: 'Partimos de una pregunta',
      marquee: 'Un tejido',
      pauseMarquee: 'Pausar marquesina',
      playMarquee: 'Reanudar marquesina',
      question:
        '¿Cómo podemos innovar en la construcción de prosperidad reconociendo a la economía como parte de un sistema vivo, y haciendo posible que la naturaleza, las culturas y las comunidades que la sostienen prosperen conjuntamente?',
    },

    concept: {
      number: '02',
      kicker: 'El concepto',
      title: '¿Qué es un Sistema de BioProsperidad?',
      body: [
        'El problema no es solo que falte financiamiento para la biodiversidad: es que los sistemas que sostienen la integridad ecológica y la prosperidad socioeconómica se financian, gobiernan y gestionan como si fueran separados. El capital llega fragmentado y refuerza silos en lugar de coherencia.',
        'Nos hemos vuelto muy eficaces financiando producción y transacciones, y muy poco eficaces financiando las condiciones que hacen posible la prosperidad.',
        'BioProsperidad nombra una convicción simple: la integridad ecológica, el bienestar comunitario, la continuidad cultural y el valor económico regenerativo no son objetivos que compiten. Son resultados interdependientes de sistemas territoriales sanos. Si la resiliencia es sistémica, las vías para financiarla y gobernarla también deben serlo.',
        'Un Sistema de BioProsperidad es una infraestructura de transición: un portafolio integrado de procesos interrelacionados, coordinados y financiados juntos bajo una ruta de transformación de 10 a 20 años, para fortalecer la capacidad de un territorio biodiverso y biocultural de generar, retener y recircular valor ecológico, social, cultural y económico entre generaciones.',
      ],
      facts: [
        {
          label: 'Escala del demostrador',
          value:
            '500.000 hectáreas en hotspots de biodiversidad y cultura, agregadas entre los socios custodios del sistema.',
        },
        {
          label: 'Horizonte',
          value:
            '10–20 años de ruta de transformación coordinada y financiada como un solo portafolio.',
        },
        {
          label: 'Métrica insignia · Retención de valor territorial',
          value:
            'La proporción del valor generado que permanece, se reinvierte o recircula dentro del territorio.',
        },
      ],
      dimensionsTitle: 'Cinco dimensiones interdependientes',
      dimensionsNote:
        'No son sectores separados: funcionan como un portafolio coordinado. Ninguna se sostiene en aislamiento. Abre cada una para ver qué contiene.',
      dimensions: [
        {
          question: '01 · Procesos que aumentan la integridad ecológica',
          answer:
            'Función hídrica, biodiversidad, conectividad de ecosistemas, regeneración de suelos y salud ecosistémica, mantenidas y ampliadas como infraestructura de resiliencia.',
        },
        {
          question: '02 · Industrias nature-positive y sistemas asociativos de valor',
          answer:
            'Actividad económica diversificada y regenerativa: agroforestería, pesca, servicios de restauración, turismo de naturaleza, procesamiento con valor agregado y bioeconomía emergente.',
        },
        {
          question: '03 · Continuidad cultural y patrimonio biocultural',
          answer:
            'Lenguas, conocimientos y tecnologías tradicionales, aprendizaje intergeneracional, gobernanza biocultural e identidades ligadas al lugar.',
        },
        {
          question: '04 · Bienestar comunitario y Buen Vivir',
          answer:
            'Planes de vida propios: soberanía alimentaria, agua limpia, salud y energía, con compromisos explícitos con la nutrición infantil y la equidad de género en la gobernanza local.',
        },
        {
          question: '05 · Flujos de capital y conectividad territorial',
          answer:
            'Circulación y coordinación de capital financiero, intelectual, social, tecnológico, político y cultural entre territorios rurales y urbanos.',
        },
        {
          question: '↺ · Y, atravesando todas: gobernanza y coordinación territorial',
          answer:
            'El mecanismo articulador que alinea conservación, desarrollo económico, cultura y bienestar en una visión territorial compartida.',
        },
      ],
    },

    architecture: {
      number: '03',
      kicker: 'La arquitectura',
      title: 'La Arquitectura de Capital de Custodia',
      body: [
        'La innovación no es un fondo nuevo: es una forma nueva de coordinar capital alrededor de la resiliencia de sistemas vivos. Cada Sistema de BioProsperidad funciona como un portafolio integrado cuyo desempeño depende de la salud del territorio completo, no de maximizar retornos proyecto por proyecto.',
        'Está en etapas tempranas de diseño: por eso vamos a Tanusas.',
      ],
      principlesTitle: 'Tres principios',
      principles: [
        {
          title: 'Secuenciación',
          body: 'Lo filantrópico y concesional abre gobernanza, confianza y evidencia; a medida que baja el riesgo entra capital de impacto, comercial e institucional.',
        },
        {
          title: 'Stacking',
          body: 'Donaciones, capital catalítico, finanzas concesionales, inversión de impacto y capital comercial coexisten en un mismo sistema según su tolerancia al riesgo y su retorno esperado.',
        },
        {
          title: 'Diversificación',
          body: 'La soberanía económica se fortalece con fuentes de valor complementarias, no con dependencia de una sola cadena o commodity.',
        },
      ],
      functionsTitle: 'Funciones del capital',
      functions: [
        {
          question: 'Filantrópico y catalítico',
          answer:
            'Gobernanza, mapeo de sistemas, medición de resiliencia, confianza y primeras mitigaciones de riesgo.',
        },
        {
          question: 'Inversión ligada a desempeño',
          answer:
            'Financiamiento de largo plazo para actividad productiva e infraestructura, con retornos atados a flujos del sistema.',
        },
        {
          question: 'Capital basado en resultados',
          answer: 'Reconoce desempeño ecológico verificado: biodiversidad, carbono, agua, suelos.',
        },
      ],
      portfolioTitle: 'El portafolio, en tres tiempos',
      portfolio: [
        {
          question: 'Empresas de transición',
          answer:
            'Sectores productivos e industrias regenerativas con ingresos y estabilidad de corto plazo.',
        },
        {
          question: 'Industrias nature-positive emergentes',
          answer:
            'Nuevas empresas y sistemas de valor con crecimiento, diversificación e innovación a mediano plazo.',
        },
        {
          question: 'Pipelines de futuro',
          answer:
            'Investigación, ciencia y experimentación que crean la capacidad adaptativa de mañana.',
        },
      ],
      thesisTitle: 'La tesis de inversión',
      thesis: [
        'El desempeño financiero de largo plazo depende de la resiliencia de los sistemas ecológicos, de gobernanza y productivos que sostienen la actividad económica. La regeneración no es un costo del desempeño: es su condición.',
        'Un segundo mecanismo habilitante la acompaña: el Sistema de Valor BioPróspero, multicapital y biocultural, que hace visibles las formas de valor que sostienen la resiliencia sin reducir la naturaleza ni la cultura a términos monetarios.',
      ],
    },

    goals: {
      number: '04',
      kicker: 'Qué buscamos',
      title: 'Salir de Tanusas con tres cosas construidas',
      intro:
        'Trabajaremos sobre cómo financiar la resiliencia de un territorio como un sistema completo: qué debe sostener el capital, qué tipos de capital necesitan encontrarse, en qué secuencia, cómo construir portafolios que financien conjuntamente integridad ecológica, economías territoriales, cultura, bienestar y gobernanza, y qué principios deberían ser no negociables.',
      outcomes: [
        {
          number: '01',
          title: 'Una primera Arquitectura de Capital para la BioProsperidad',
          body: 'Funciones, secuencia, combinación de capitales y salvaguardas.',
        },
        {
          number: '02',
          title: 'Las decisiones para publicar el Marco de Sistemas de BioProsperidad',
          body: 'Estructura, autoría, alcance y ruta de publicación del marco y su arquitectura de capital.',
        },
        {
          number: '03',
          title: 'Una ruta de 12 meses para ponerla a prueba',
          body: 'Territorios candidatos en América Latina y el Caribe, con primeros actores, responsabilidades e hitos.',
        },
      ],
      planesTitle: 'Cómo trabajaremos · cinco planos al mismo tiempo',
      planes: [
        {
          title: 'Relacional',
          body: 'Confianza y vínculos capaces de sostener desacuerdos y colaboración larga.',
        },
        {
          title: 'Conceptual',
          body: 'Un lenguaje compartido sobre valor, bienestar, gobernanza y regeneración.',
        },
        {
          title: 'Estratégico',
          body: 'Claridad sobre arquitectura, pilotos, riesgos y preguntas por probar.',
        },
        {
          title: 'Práctico',
          body: 'Responsables, contribuciones y próximos pasos concretos.',
        },
        {
          title: 'Personal',
          body: 'Una conexión renovada con la naturaleza, el cuerpo y el sentido del trabajo.',
        },
      ],
      format: 'Formato: cuatro mesas de trabajo profundo, caminatas, mar y comida del bosque.',
    },

    place: {
      number: '05',
      kicker: 'El lugar',
      title: 'Tanusas: bosque comestible, mar y territorio',
      body: [
        'Tanusas está en Puerto Cayo, en la costa de Manabí: un lugar donde el bosque seco tropical llega hasta el mar. Es el escenario que elegimos porque el territorio también trabaja: caminar, comer y conversar allí cambia la conversación.',
        'Su restaurante Boca Valdivia, del chef Rodrigo Pacheco, cocina desde un bosque comestible sembrado en el mismo territorio: cientos de especies nativas, agroforestería y pesca artesanal en diálogo con las comunidades vecinas. Es, en la práctica, una demostración viva de bioprosperidad y una de nuestras aulas durante estos días.',
        'El programa se mueve entre la mesa de trabajo, el bosque y la playa: mañanas de guayusa, baño en el mar para quien quiera, caminatas de observación con Rodrigo, y encuentros frente al atardecer para pensar en voz alta.',
      ],
      locationTitle: 'Ubicación',
      location: [
        { label: 'Sede', value: 'Puerto Cayo · Manabí' },
        { label: 'Desde Manta', value: '≈ 1 h en auto' },
        { label: 'Vuelo Quito – Manta', value: '≈ 55 min' },
        { label: 'Ecosistema', value: 'Bosque seco tropical' },
      ],
      closing:
        'Las actividades incluyen caminar el bosque comestible, encuentros frente al mar y trabajo dedicado a construir la arquitectura de capital: un grupo curado, de varios países y perspectivas, con la intención de poner manos a la obra.',
    },

    agenda: {
      number: '06',
      kicker: 'Agenda general',
      title: 'Tres días, un ritmo distinto',
      /**
       * Las horas **no están aquí**: viven en `src/config/tanusas-schedule.ts`,
       * porque una hora no se traduce. Lo que cambia con el idioma es cómo se
       * llama cada momento, y es lo que queda en `moments`, buscado por la
       * misma clave que usa la configuración.
       */
      days: [
        { key: 'jueves', tab: 'Jueves 8', title: 'Llegada, cena y apertura del círculo' },
        { key: 'viernes', tab: 'Viernes 9', title: 'Día completo de mesas de trabajo' },
        { key: 'sabado', tab: 'Sábado 10', title: 'Principios, gobernanza y cierre' },
      ],
      /** Dónde ocurre cada cosa, cuando el sitio importa. */
      lugares: {
        fogata: 'Fogata · Playa',
        salon: 'Salón',
        playa: 'Playa',
        restaurante: 'Restaurante',
        casaPrincipal: 'Salida desde la Casa Principal',
        recepcion: 'Salida desde recepción',
        bv: 'BV',
      },
      moments: {
        llegada: { title: 'Llegada', text: 'Recepción y acomodo en Tanusas.' },
        caminar: { title: 'Caminata al espacio', text: 'Nos movemos juntas y juntos al lugar de la cena.' },
        cenaJueves: { title: 'Cena', text: 'Primera mesa compartida del taller.' },
        raices: {
          title: 'Raíces · Fogata · Apertura del círculo',
          text: 'El territorio y la intención: imaginar y probar una arquitectura de capital para la integridad ecológica y la BioProsperidad. ¿Qué tendría que cambiar para que el capital habilite transformaciones territoriales integrales, resilientes y de largo plazo?',
        },
        amanecer: { title: 'Amanecer', text: 'Actividad opcional antes del día de trabajo.' },
        desayunoViernes: { title: 'Desayuno', text: 'En el restaurante.' },
        trasladoSalon: { title: 'Traslado y acomodo', text: 'Nos instalamos en el salón.' },
        bloque1: {
          title: 'Bloque 1 · Contexto',
          text: '¿Qué transformación territorial estamos tratando de habilitar? Combinación, secuenciación y orquestación de capital: explorar una capa de coordinación que conecte capacidades y capital existente, sin necesariamente administrar un fondo propio.',
        },
        bloque2: {
          title: 'Bloque 2 · Del concepto al territorio',
          text: '¿Qué tendría que financiar una arquitectura integral? Integrar la trayectoria de transformación, aunque el capital se despliegue modularmente, partiendo de las prioridades del territorio y de la recirculación del valor.',
        },
        cafe: { title: 'Café', text: 'Pausa.' },
        cafeTarde: { title: 'Coffee break de la tarde', text: 'Pausa para tomar café antes de prepararnos para la caminata.' },
        bloque3: {
          title: 'Bloque 3 · La unidad de valor',
          text: '¿Qué significa que el capital haya funcionado? Retención y recirculación de valor, integridad ecosistémica, capacidad adaptativa, gobernanza, interoperabilidad y reciprocidad. ¿Qué variables son medibles y pueden orientar decisiones de capital?',
        },
        bloque4: {
          title: 'Bloque 4 · De lo territorial a lo regional',
          text: 'Qué se regionaliza y qué permanece territorial. Compartir infraestructura cuando reduzca fricción o amplíe capacidades y acceso a capital, sin desplazar la gobernanza ni las prioridades del territorio.',
        },
        comida: { title: 'Comida', text: 'Pausa larga.' },
        libreViernes: { title: 'Tiempo libre', text: 'Para respirar antes del bloque de la tarde.' },
        bloque5: {
          title: 'Bloque 5 · Arquitectura regional',
          text: '¿Qué modelo es viable construir y probar? Identificar capacidades existentes, dónde una nueva arquitectura aportaría valor y qué debe demostrar para sostenerse. ¿Quién paga por esta infraestructura y quién la mantiene?',
        },
        libreTarde: { title: 'Libre', text: 'Tiempo para prepararse antes de la caminata.' },
        caminata: {
          title: 'Caminata al sendero',
          text: 'Lleva repelente. Salimos al sendero a las 17:30 desde recepción. Al terminar, vamos directo a la cena.',
        },
        cenaChef: {
          title: 'Cena con el chef Rodrigo Pacheco',
          text: 'Cena en BV, de 19:00 a 21:30 aproximadamente, por y con el chef Rodrigo Pacheco.',
        },
        bloque6: { title: 'Bloque 6 · Principios', text: 'Una conversación al amanecer, en la playa.' },
        desayunoSabado: { title: 'Desayuno', text: 'En el restaurante.' },
        reflexiones: { title: 'Reflexiones del día anterior', text: 'Qué se asentó durante la noche.' },
        bloque7: {
          title: 'Bloque 7 · ¿Quién coordina, quién decide y quién paga?',
          text: 'Gobernanza de la arquitectura: coordinar sin concentrar poder. Ronda de un minuto: ¿qué tendría que ser verdad para que confiaras, participaras o pusieras recursos detrás de esto?',
        },
        bloque8: {
          title: 'Bloque 8 · Experimentos de doce meses',
          text: 'Prueba de viabilidad regional: fricción reducida, oportunidades preparadas, capital movilizado, diversidad de fuentes, adicionalidad, retención de valor territorial y componentes reutilizables.',
        },
        siguientes: { title: 'Siguientes pasos', text: 'Qué hace cada quien al bajar de la montaña.' },
        cierre: { title: 'Cierre', text: 'Fin del taller.' },
      },
      /**
       * Rótulos de la propia agenda: lo que no es ni un momento ni una hora,
       * sino la manera de presentarlos. Va aparte de `moments` porque son
       * palabras de la interfaz y no contenido del programa.
       */
      ui: {
        day: 'Día',
        month: 'Octubre',
        activities: 'momentos',
        optional: 'Opcional',
        outcome: 'Resultado',
        /** Una línea por día, en el orden de las pestañas. */
        themes: ['Llegar y abrir el círculo', 'Construir la arquitectura', 'Decidir y cerrar'],
        /** Qué clase de momento es cada fila. */
        categories: {
          bloque: 'Trabajo',
          pausa: 'Mesa',
          traslado: 'Traslado',
          libre: 'Libre',
        },
        /**
         * Con qué se sale de cada bloque. Solo los tienen los momentos de
         * trabajo: una cena no produce un entregable, y poner uno sería
         * inventarlo.
         */
        outcomes: {
          raices: 'Un bloqueo real y una condición necesaria por persona.',
          bloque1: 'Un problema común acordado.',
          bloque2: 'Las funciones que la arquitectura tendría que financiar o conectar.',
          bloque4: 'Arquitectura v.01: funciones, criterios y tres capacidades regionales.',
          bloque5: 'El MVP de doce meses y la ambición a cinco años.',
          bloque6: 'De cinco a siete principios.',
          bloque8: 'Una ficha por experimento, con hipótesis, capital, socio, evidencia y gate.',
        },
      },
      /** La tira de «en directo» del principio de la página. */
      live: {
        badge: 'En vivo',
        now: 'Ahora',
        next: 'A continuación',
        startsIn: 'Empieza en {min} min',
        startsNow: 'Empieza ya',
        soon: 'En {min} minutos empieza',
        between: 'Pausa entre momentos',
        before: 'El taller empieza el jueves 8 de octubre a las 18:00.',
        after: 'El taller ha terminado. Gracias por estos tres días.',
        soundOn: 'Avisos activados',
        soundOff: 'Avisarme',
        soundHint: 'Suena y avisa cinco minutos antes de cada momento.',
        ecuador: 'Hora de Ecuador',
      },
      note: 'Agenda general y sujeta a ajustes. Las horas son de Ecuador (UTC-5).',
    },

    practical: {
      number: '07',
      kicker: 'Lo práctico',
      title: 'Qué implica aceptar esta invitación',
      items: [
        {
          title: 'Participación',
          body: 'Invitación personal y no transferible, con participación activa durante los tres días completos.',
        },
        {
          title: 'Grupo',
          body: 'Entre 12 y 15 personas del Consejo CEIBA y aliados, de múltiples países y perspectivas.',
        },
        {
          title: 'Traslados y estadía',
          body: 'Coordinamos el vuelo Quito–Manta, los traslados terrestres, el alojamiento y la alimentación en Tanusas.',
        },
        {
          title: 'Qué traer',
          body: 'Ropa ligera y de caminata, traje de baño, protección solar, y una pregunta que te importe de verdad.',
        },
      ],
    },

    /**
     * Registro del retiro, en tres pasos: datos, restricciones y fotografía.
     * El paso de la fotografía reutiliza el del registro de Quito, así que su
     * copia vive en `registration.photo` y no aquí.
     */
    registration: {
      details: {
        step: 'Paso 1/3',
        headlineLine1: 'Reserva',
        headlineLine2: 'tu lugar',
        intro:
          'Somos entre doce y quince personas, así que cada lugar cuenta. Con estos datos preparamos tu llegada y el diseño de los tres días.',
        fields: {
          name: 'Nombre',
          surname: 'Apellido',
          organization: 'Organización',
          role: 'Rol',
          city: 'Ciudad de origen del vuelo',
          question: 'Una pregunta que te importe de verdad',
          shirtSize: 'Talla de playera',
        },
        placeholders: {
          name: 'Tu nombre',
          surname: 'Tu apellido',
          organization: 'Dónde trabajas',
          role: 'Qué haces ahí',
          city: 'Desde dónde vuelas a Quito',
          question: 'La que traerías a la mesa',
        },
        /** Por qué se pide cada uno de los dos campos que no son obvios. */
        hints: {
          city: 'Coordinamos juntos el tramo Quito–Manta.',
          question: 'Entra en el diseño de las conversaciones del retiro.',
          shirtSize: 'Te espera en Tanusas el primer día.',
        },
        submit: 'Continuar',
        required: 'Completa los datos marcados',
      },

      diet: {
        step: 'Paso 2/3',
        headlineLine1: 'Cómo',
        headlineLine2: 'te cuidamos',
        intro:
          'Comemos juntos las tres jornadas y la cocina se prepara con lo que nos digas. Marca todo lo que aplique.',
        options: {
          none: 'Sin restricciones',
          vegetarian: 'Vegetariana',
          vegan: 'Vegana',
          glutenFree: 'Sin gluten',
          lactoseFree: 'Sin lactosa',
          allergy: 'Alergia alimentaria',
          health: 'Condición de salud',
        },
        descriptions: {
          none: 'Como de todo',
          vegetarian: 'Sin carne ni pescado',
          vegan: 'Sin nada de origen animal',
          glutenFree: 'Celiaquía o intolerancia',
          lactoseFree: 'Intolerancia a la lactosa',
          allergy: 'Cuéntanos a qué, abajo',
          health: 'Algo que debamos saber',
        },
        notesLabel: 'Cuéntanos los detalles',
        notesPlaceholder: 'A qué eres alérgico, o qué debemos tener en cuenta',
        notesRequired: 'Cuéntanos los detalles de lo que marcaste',
        needOne: 'Marca al menos una opción',
        selected: 'Elegido',
        submit: 'Continuar',
        back: 'Volver',
      },

      done: {
        greeting: 'Hola',
        greetingFallback: 'Tu lugar queda reservado',
        body:
          'Te escribiremos para coordinar el vuelo Quito–Manta, los traslados y enviarte la agenda detallada con los materiales de lectura previa.',
        emailLabel: 'Correo',
        retreatLabel: 'Retiro',
        retreatValue: '8 – 10 oct 2026 · Tanusas',
        dietLabel: 'En la mesa',
        shirtLabel: 'Talla',
        edit: 'Editar mi registro',
        /** Calendario: se elige plataforma, no se impone el .ics. */
        addToCalendar: 'Añadir a mi calendario',
        calendarLabel: 'Elige tu calendario',
        calendars: {
          google: 'Google Calendar',
          outlook: 'Outlook',
          ics: 'Descargar .ics',
        },
        calendarTitle: 'Retiro CEIBA · Tanusas',
        calendarDescription:
          'Tres días para co-diseñar la Arquitectura de Capital para la BioProsperidad en América Latina y el Caribe.',
        /** La credencial. */
        card: 'Ver mi credencial',
        cardTitle: 'Tu credencial del retiro',
        cardFlip: 'Gira la tarjeta',
        cardClose: 'Cerrar',
        preparing: 'Preparando tu credencial',
        download: 'Descargar',
        share: 'Compartir',
        shareTitle: 'Retiro CEIBA · Tanusas 2026',
        shareText: 'Nos vemos en Tanusas del 8 al 10 de octubre de 2026.',
        shared: 'Credencial compartida',
        copied: 'Enlace copiado',
        shareFailed: 'No se pudo compartir. Descárgala y compártela tú.',
      },

      failed: 'No se pudo guardar el registro. Inténtalo de nuevo.',
    },

    closing: {
      quote:
        'Nuevas economías se están tejiendo desde las selvas, las costas y las comunidades.',
      invite: 'Nos daría muchísima alegría construir este siguiente paso contigo.',
      cta: 'Confirmar mi lugar',
      partners:
        'NaturaTech LAC es una iniciativa impulsada por BID Lab y co-liderada por C Minds, con el apoyo de Suecia, el Gobierno de Francia, Climate Collective y la red del Consejo CEIBA.',
      credit: 'Consejo CEIBA · NaturaTech LAC',
    },
  },

  /**
   * Registro de empresas e iniciativas de Ecuador a la Natura500 Night.
   *
   * Es otro registro al **mismo acto** que `/registro`, con otras preguntas: no
   * se elige entre dos actos —solo está la noche— y en cambio se pregunta cómo
   * se quiere estar en ella, porque el aforo del cóctel es limitado y los
   * espacios para presentar se asignan leyendo lo que cada quien propone.
   *
   * El paso de la fotografía reutiliza el del registro de Quito, así que su
   * copia vive en `registration.photo` y no aquí.
   */
  ecuador: {
    /**
     * Primera pantalla: el titular grande y la captura del correo. Es el mismo
     * componente que el de `/registro`, así que la copia tiene su misma forma:
     * los iconos sustituyen a las letras «o» en el orden en que aparecen.
     */
    join: {
      headlineLine1: 'Acompáñanos',
      headlineLine2: 'en natura500 night',
      /** Tramo de la segunda línea que va en lima. Debe aparecer tal cual en ella. */
      headlineAccent: 'natura500',
      emailLabel: 'Tu correo electrónico',
      submit: 'Continuar',
      saving: 'Espera un momento...',
      note: 'Aforo aproximado de 120 personas, por invitación',
      invalid: 'Escribe un correo válido',
    },

    /**
     * Lo que se ve cuando el registro ya no admite gente (`ECUADOR.isOpen`).
     * Sustituye al formulario entero, así que dice las tres cosas que hacen
     * falta: que está cerrado, que quien ya se registró conserva su lugar, y a
     * dónde ir ahora.
     */
    closed: {
      headlineLine1: 'El registro',
      headlineLine2: 'está cerrado',
      body: 'Hemos completado el aforo de la Noche Natura500 para empresas e iniciativas de Ecuador. Gracias por el interés: la respuesta superó con mucho los lugares disponibles.',
      note: 'Si ya te registraste, tu lugar sigue reservado y recibiste la confirmación por correo. No hace falta que hagas nada más.',
      agenda: 'Ver la agenda',
      contact: 'Escríbenos si tienes dudas',
    },

    registration: {
      details: {
        step: 'Paso 1/3',
        headlineLine1: 'Confirma',
        headlineLine2: 'tu participación',
        intro:
          'La Noche Natura500 es el 5 de octubre de 2026 en el Jardín Botánico de Quito, en el marco de GET Forum. Con estos datos reservamos tu lugar.',
        fields: {
          fullName: 'Nombre completo',
          organization: 'Iniciativa, organización o empresa',
          guestName: 'Nombre de tu acompañante',
          guestEmail: 'Correo de tu acompañante',
        },
        placeholders: {
          fullName: 'Nombre y apellidos',
          organization: 'A quién representas',
          guestName: 'Nombre y apellidos',
          guestEmail: 'correo@ejemplo.com',
        },
        /** La pregunta del acompañante, con sus dos respuestas. */
        guestQuestion: '¿Irías con un acompañante?',
        guestYes: 'Sí',
        guestNo: 'No',
        guestInvalid: 'Escribe un correo válido para tu acompañante',
        submit: 'Continuar',
        required: 'Completa los datos marcados',
      },

      participation: {
        step: 'Paso 2/3',
        headlineLine1: 'Cómo',
        headlineLine2: 'quieres estar',
        intro:
          'El aforo del cóctel es de unas 120 personas, de una lista curada por invitación. Si además quieres presentar algo, cuéntanoslo aquí.',
        /** Rótulo del grupo de radios, para el lector de pantalla. */
        groupLabel: 'Cómo deseas participar',
        options: {
          attendee: 'Como asistente',
          table: 'Asistente y con mesa',
        },
        descriptions: {
          attendee:
            'Vienes a la noche: a escuchar, conversar y encontrarte con el ecosistema.',
          table:
            'Además solicitas un espacio (mesa) para presentar tus productos o servicios. Sujeto a disponibilidad y sin costo.',
        },
        selected: 'Elegido',
        pitchLabel: 'Qué te gustaría presentar',
        pitchPlaceholder: 'El producto, servicio o solución, en dos o tres líneas',
        pitchHint: 'Es lo que leemos para asignar los espacios disponibles.',
        pitchRequired: 'Cuéntanos qué presentarías',
        needOne: 'Elige cómo quieres participar',
        submit: 'Confirmar participación',
        confirming: 'Confirmando',
        failed: 'No se pudo confirmar. Inténtalo de nuevo.',
        back: 'Volver',
      },

      done: {
        greeting: 'Gracias',
        greetingFallback: 'Recibimos tu respuesta',
        body:
          'Hemos recibido tu respuesta. Próximamente te enviaremos los detalles del encuentro y, en caso de haber solicitado una mesa, la confirmación de disponibilidad de tu espacio.',
        /** Quién firma el acuse, como en el formulario original. */
        signature: 'El equipo de NaturaTech LAC',
        emailLabel: 'Correo',
        eventLabel: 'Evento',
        eventValue: 'Natura500 Night · 5 oct 2026',
        participationLabel: 'Participación',
        guestLabel: 'Acompañante',
        edit: 'Editar mi registro',
        /** Calendario: se elige plataforma, no se impone el .ics. */
        addToCalendar: 'Añadir a mi calendario',
        calendarLabel: 'Elige tu calendario',
        calendars: {
          google: 'Google Calendar',
          outlook: 'Outlook',
          ics: 'Descargar .ics',
        },
        calendarTitle: 'Natura500 Night · Quito',
        calendarDescription:
          'Noche de innovación e inversión para la biodiversidad y las economías del futuro, en el Jardín Botánico de Quito.',
        /** La credencial. */
        /** Se comparte el enlace del registro, no una imagen. */
        share: 'Compartir el registro',
        shareTitle: 'Natura500 Night · Quito 2026',
        shareText: 'Te comparto el registro de la Natura500 Night: 5 de octubre de 2026 en Quito.',
        copied: 'Enlace copiado',
        shareFailed: 'No se pudo compartir. Copia el enlace de la barra del navegador.',
      },

      failed: 'No se pudo guardar el registro. Inténtalo de nuevo.',
    },
  },
  /**
   * Sección `/quito`: otra puerta al mismo acto, con su propia piel. Lo que no
   * depende del idioma —assets, rutas, semillas— vive en `src/config/quito.ts`.
   */
  quito: {
    nav: {
      label: 'Navegación de Quito',
      about: 'Acerca de',
      agenda: 'Agenda',
      speakers: 'Speakers',
      register: 'Regístrate',
    },

    /**
     * El botón que se convierte en el campo del correo. Es la única puerta al
     * registro de esta sección: aquí no hay pantalla que pida el correo, así que
     * el rótulo del botón y el del campo viven juntos.
     */
    join: {
      cta: 'Regístrate ahora',
      emailLabel: 'Tu correo electrónico',
      emailPlaceholder: 'Tu correo electrónico',
      emailSubmit: 'Continuar',
      emailChecking: 'Comprobando...',
      emailInvalid: 'Escribe un correo válido',
    },

    hero: {
      /** Los dos rótulos van como imagen: son logotipos, no texto compuesto. */
      wordmarkAlt: 'CEIBA',
      claimAlt: 'Welcome to Quito',
      ctaLabel: 'Regístrate ahora',
      ctaNote: 'Cupo limitado',
      countdownLabel: 'Días para Conexión500',
    },

    about: {
      kicker: 'Un Side Event del GET FORUM 2026',
      title: 'Construir las condiciones alrededor de las soluciones innovadoras',
      body:
        'Quito será un momento importante para hacer visible lo que ya está emergiendo y conectar esas soluciones con el ecosistema regional de emprendimiento, inversión y desarrollo que reunirá GET Forum.',
      marquee: 'Un tejido',
      pauseMarquee: 'Pausar la cinta',
      playMarquee: 'Reanudar la cinta',
    },

    forum: {
      kicker: 'En el marco del GET Forum',
      title: 'Reuniremos a líderes',
      body:
        'Un encuentro multisectorial con las personas que hacen posibles las industrias verdes y azules en América Latina y el Caribe. Una noche para conocer sus iniciativas, intercambiar experiencias y conectar emprendimiento, inversión, industria y naturaleza.',
      ctaLabel: 'Ver agenda completa',
      /** Un rótulo por imagen; las claves son las de `QUITO.forum`. */
      captions: {
        stories: 'Historias',
        ventures: 'Bioemprendimientos',
        flavors: 'Sabores locales',
      },
    },

    /**
     * El registro de esta sección.
     *
     * Es el mismo registro que el del sitio —misma tabla, mismo correo, mismo
     * portero contra la lista de preregistro— y aquí solo vive lo que se dice
     * distinto: el acto se anuncia con el nombre de esta puerta.
     */
    registration: {
      /** Un paso menos que en /registro: aquí no se elige acto. */
      step: 'Paso 1/2',
      stepGuest: 'Paso 2/2',
      eventName: 'CEIBA - Welcome to Quito',
      shareTitle: 'CEIBA - Welcome to Quito',
      shareText:
        'Te comparto el registro de CEIBA - Welcome to Quito: 5 de octubre de 2026 en Quito.',
    },

    /**
     * El programa de esta sección.
     *
     * Es **otro** que el de `/agenda`: aquella publica el programa largo y esta
     * el que cerró la organización para la noche, con cuatro momentos. Van por
     * separado a propósito —lo decidió el equipo— y por eso aquí tampoco entra
     * la fila del Premio, que abre el otro.
     *
     * Lo que no cambia —los rótulos de las funciones, la fecha del distintivo,
     * el buscador— se sigue leyendo de `agenda`: son la misma pieza y traducirla
     * dos veces es tener dos sitios donde corregir una errata.
     */
    agenda: {
      items: [
        {
          id: 'recorrido',
          time: '18:30 — 19:00',
          title: 'Recorrido vivo',
          description:
            'Bebida de bienvenida, música, visuales territoriales, productos, demostraciones y primeras conexiones.',
        },
        {
          id: 'bienvenida',
          time: '19:00 — 19:10',
          title: 'Bienvenida de las organizaciones anfitrionas',
          description:
            'Bienvenida desde NaturaTech LAC, CEIBA, Natura500, Latimpacto, Red de Impacto Latam e IMPAQTO.',
        },
        {
          /**
           * Quienes intervienen van nombrados por su organización y no por su
           * nombre: el documento todavía dice «emprendedor de Natura500» y
           * publicar un nombre sin confirmar es peor que no ponerlo.
           */
          id: 'fireside',
          time: '19:10 — 19:40',
          title: 'Fireside chat',
          description:
            'Una pregunta sobre la industria que cada quien representa. Participan Natura500, Latimpacto, Red de Impacto Latam e IMPAQTO.',
          host: { name: 'Constanza Gómez Mont' },
        },
        {
          id: 'coctel',
          time: '19:40 — 22:00',
          title: 'Cóctel y conexiones',
        },
      ],
    },

    footer: {
      farewellLead: 'Nos vemos en',
      ctaLabel: 'Regístrate ahora',
      /**
       * El rótulo de los socios va partido porque el glifo cae **entre** las dos
       * palabras de la segunda línea, y eso no se puede dejar al reflujo.
       */
      hostsTitle: 'Conoce a las organizaciones anfitrionas',
      /**
       * El papel de cada grupo de logotipos. El de las anfitrionas no está
       * porque ya lo dice `hostsTitle`, justo encima: ponerlo sería decirlo dos
       * veces seguidas.
       */
      partnerGroups: {
        through: 'A través de',
        support: 'Con el apoyo de',
      },

      legal: {
        terms: 'Términos y condiciones',
        privacy: 'Aviso de privacidad',
      },
    },
  },
} as const;
