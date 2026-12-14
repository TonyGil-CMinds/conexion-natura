import { agendaAppEn } from './tanusas-agenda/en';
import { journeyEn } from './journey/en';
import type { Dictionary } from '../index';

/**
 * Copia en inglés. El tipo sale del diccionario español, así que al añadir una
 * clave allí este archivo deja de compilar hasta traducirla: es el aviso.
 */
export const en: Dictionary = {
  journey: journeyEn,
  meta: {
    siteName: 'CEIBA',
    home: {
      title: 'CEIBA · 2025–2026 Journey',
      description: 'Follow CEIBA from Cali to Tanusas, hear the voices behind Somos Raíces and explore opportunities across Latin America and the Caribbean.',
    },
    agenda: {
      title: 'Agenda',
      description:
        'CEIBA Quito programme: plenaries, panels and activities on October 5, 2026 in Quito.',
    },
    speakers: {
      title: 'Speakers',
      description:
        'The people shaping what comes next: high-level participants and speakers at CEIBA Quito.',
    },
    faq: {
      title: 'FAQ',
      description:
        'Frequently asked questions about CEIBA Quito: date, venue, format, capacity and languages.',
    },
    registration: {
      title: 'Registration',
      description: 'Confirm your attendance at CEIBA Quito.',
    },
    gallery: {
      title: 'Gallery',
      description: 'Relive CEIBA in Bogotá, Quito and Tanusas. View, download and share the photos.',
    },
    quito: {
      title: 'Welcome to Quito',
      description:
        'A night of innovation and investment for biodiversity and the economies of the future. 5 October 2026 at the Jardín Botánico de Quito, closing GET Forum. Limited capacity, by invitation.',
    },
    ecuador: {
      title: 'Registration · Ecuadorian companies',
      description:
        'Confirm your initiative, organisation or company at the Natura500 Night on October 5, 2026 in Quito.',
    },
    terms: {
      title: 'Terms and conditions',
      description: 'Terms for using this site, joining the CEIBA community and receiving the Opportunities Radar.',
    },
    tanusas: {
      title: 'Tanusas Retreat 2026',
      description:
        'CEIBA Council retreat at Tanusas, Puerto Cayo: three days to co-design the Capital Architecture for BioProsperity.',
    },
    privacy: {
      title: 'Privacy notice',
      description: 'What personal data we collect at CEIBA, what we use it for (your image included) and what you can ask of us.',
    },
  },

  nav: {
    agenda: 'Agenda',
    speakers: 'Speakers',
    faq: 'FAQ',
    register: 'Register',
    ariaLabel: 'Main navigation',
  },

  header: {
    home: 'home',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    language: 'Language',
    localeNames: {
      es: 'Spanish',
      en: 'English',
    },
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  hero: {
    dateLabel: 'october 05 2026',
    subtitle: [
      'A Night of Innovation and Investment for',
      'Biodiversity and the Economies of the Future',
    ],
    ctaLabel: 'Registration open',
    ctaNote: 'Limited capacity*',
    countdownLabel: 'CEIBA Quito',
  },

  home: {
    nav: {
      label: 'Main navigation',
      about: 'About',
      agenda: 'Agenda',
      speakers: 'Speakers',
      gallery: 'Gallery',
    },
    hero: {
      wordmarkAlt: 'CEIBA',
      note: ['Relive the', 'best moments'],
      cta: 'View gallery',
    },
  },

  gallery: {
    region: 'Photo gallery',
    overview: 'All photos',
    itemCount: '{n} items',
    video: 'Video',
    albumsLabel: 'Albums',
    albums: {
      laris: 'LARIS',
      quito: 'Quito',
      tanusas: 'Tanusas',
      cop30: 'COP30',
    },
    photoAlt: '{album}, photo {n} of {total}',
    position: '{n} of {total}',
    previous: 'Previous photo',
    next: 'Next photo',
    show: 'Show {photo}',
    download: 'Download',
    share: 'Share',
    shareTitle: 'CEIBA 2026 · {album}',
    linkCopied: 'Link copied',
    shareFailed: 'Could not share',
    home: 'Back to home',
    empty: 'The photos are on their way. Check back soon.',
  },

  footer: {
    farewellLead: 'See you in',
    ctaLabel: 'Register now',
    copyright: 'All rights reserved.',
    legal: {
      terms: 'Terms and conditions',
      privacy: 'Privacy notice',
    },
    partners: {
      led: 'Initiative led by',
      funding: 'Funding partners',
    },
  },

  agenda: {
    empty: 'Agenda in progress',
    intro:
      'An evening to meet the innovations and the people building them, to see why green and blue industries are an economic opportunity for Latin America and the Caribbean, and to have real time to meet, try things, talk and connect.',
    hostLabel: 'Hosted by',
    peopleLabel: 'With',
    dateLabel: 'Oct 5',
    feature: {
      name: 'Premio 2026',
      time: '16:00 - 16:45',
      venue: 'UDLA Arena · Quito, Ecuador',
    },
    searchLabel: 'Search the agenda',
    searchPlaceholder: 'Search...',
    searchEmpty: 'No moment matches your search',
    items: [
      {
        id: 'recorrido',
        time: '18:00 — 18:25',
        title: 'Living tour',
        description:
          'Welcome drink, music, visuals from the territories, products, demos and first connections.',
      },
      {
        id: 'apertura',
        time: '18:30 — 18:37',
        title: 'Opening: why we are here',
        description: 'A welcome from NaturaTech LAC, CEIBA and Natura500.',
        host: {
          name: 'Constanza Gómez Mont',
          role: 'CEO and founder, C Minds; director, NaturaTech LAC',
        },
      },
      {
        id: 'territorio',
        time: '18:40 — 18:45',
        title: 'Prosperity begins in the territory',
        host: { name: 'Constanza Gómez Mont' },
        people: [
          { name: 'Juan Carlos Jintiach', organization: 'Global Alliance of Territorial Communities' },
        ],
      },
      {
        id: 'historias',
        time: '18:47 — 19:17',
        title: 'Natura500 stories',
        description:
          'Three innovators tell their story: what set them on this path, what they dream of achieving and how they relate to nature.',
        host: { name: 'Carlo Angeles' },
      },
      {
        id: 'idea-spark-inversion',
        time: '19:20 — 19:30',
        title: 'Idea Spark: investing in companies that change the story',
        description:
          'What are the new business models for? Which paradigm are we moving through, and how does it look from the investor’s side?',
        host: { name: 'Regina Cervera' },
        people: [
          { name: 'Nathalie Molina Niño', organization: 'BRAVA Investments' },
          { name: 'Israel Pons', organization: 'Angel Nest Lat' },
        ],
      },
      {
        id: 'idea-spark-industria',
        time: '19:32 — 19:42',
        title: 'Idea Spark: from solution to industry',
        host: { name: 'Carolina Proaño', role: 'CEIBA' },
        people: [
          { name: 'Gustavo Manrique', organization: 'Premios Verdes Latam' },
          { name: 'Salah Goss', organization: 'Skoll Foundation' },
        ],
      },
      {
        id: 'continente',
        time: '19:45 — 19:55',
        title: 'The continent we want to live in',
        description:
          'What if Latin America and the Caribbean decided to build the future with —not at the expense of— what is alive?',
        people: [{ name: 'Pablo A. González', organization: 'El Gato y La Caja' }],
      },
      {
        id: 'brindis',
        time: '20:00 — 22:00',
        title: 'Toast and connections cocktail',
      },
    ],
  },

  speakers: {
    listTitle: 'All speakers',
    introHeadline: ['The people shaping', 'what comes next in', 'the future'],
    introNote: 'Meet the high-level participants and speakers',
    introNotePending: 'Speaker reveal coming soon',
    sessionsLabel: 'Sessions',
    items: [
      {
        id: 'constanza-gomez-mont',
        firstName: 'Constanza',
        lastName: 'Gómez Mont',
        role: 'CEO and founder',
        organization: 'C Minds',
        organizationUrl: 'https://www.cminds.co',
        sessions: [
          { id: 'apertura', title: 'Opening: why we are here' },
          { id: 'territorio', title: 'Prosperity begins in the territory' },
        ],
      },
      {
        id: 'juan-carlos-jintiach',
        firstName: 'Juan Carlos',
        lastName: 'Jintiach',
        role: 'Executive secretary',
        organization: 'Global Alliance of Territorial Communities',
        sessions: [{ id: 'territorio', title: 'Prosperity begins in the territory' }],
      },
      {
        id: 'nathalie-molina-nino',
        firstName: 'Nathalie',
        lastName: 'Molina Niño',
        role: 'Founder',
        organization: 'BRAVA Investments',
        sessions: [
          {
            id: 'idea-spark-inversion',
            title: 'Idea Spark: investing in companies that change the story',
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
            title: 'Idea Spark: investing in companies that change the story',
          },
        ],
      },
      {
        id: 'gustavo-manrique',
        firstName: 'Gustavo',
        lastName: 'Manrique',
        role: 'Founder',
        organization: 'Premios Verdes Latam',
        sessions: [{ id: 'idea-spark-industria', title: 'Idea Spark: from solution to industry' }],
      },
      {
        id: 'salah-goss',
        firstName: 'Salah',
        lastName: 'Goss',
        role: 'Chief Program Officer',
        organization: 'Skoll Foundation',
        sessions: [{ id: 'idea-spark-industria', title: 'Idea Spark: from solution to industry' }],
      },
      {
        id: 'pablo-a-gonzalez',
        firstName: 'Pablo A.',
        lastName: 'González',
        role: 'Co-founder',
        organization: 'El Gato y La Caja',
        sessions: [{ id: 'continente', title: 'The continent we want to live in' }],
      },
    ],
  },

  faq: {
    title: 'FAQ',
    items: [
      {
        id: 'cuando',
        question: 'When will the event take place?',
        answer: 'The forum will be held on Monday, October 5, 2026, in Quito, Ecuador.',
      },
      {
        id: 'horario',
        question: 'What are the hours?',
        answer:
          'The event runs from 6:30 PM to 10:00 PM. Attendee check-in opens at 6:00 PM.',
      },
      {
        id: 'organiza',
        question: 'Who organises the event?',
        answer:
          'The forum is organised by NaturaTech LAC, a multi-donor initiative led by C Minds with support from IDB Lab, the Government of France, the Amazon Fund MDTF and Sida/Sweden.',
      },
      {
        id: 'objetivo',
        question: 'What is the goal of the forum?',
        answer:
          'The gathering aims to position the biodiversity, cultural diversity and natural capital of Latin America and the Caribbean as engines of innovation, entrepreneurship, investment and the development of more resilient and regenerative economies.',
      },
      {
        id: 'participantes',
        question: 'Who will take part?',
        answer:
          'The forum brings together representatives from governments, Indigenous communities, startups, development banks, philanthropy, technology and the private sector, creating a cross-sector space for dialogue and building alliances.',
      },
      {
        id: 'formato',
        question: 'What will the format be?',
        answer:
          'An afternoon forum combining high-level plenaries, cross-sector panels, strategic conversations, an award ceremony for outstanding initiatives and a closing cocktail.',
      },
      {
        id: 'publico',
        question: 'Is the event open to the public?',
        answer:
          'Yes. The forum is open to the public, subject to venue capacity and the registration process set by the organisers.',
      },
      {
        id: 'aforo',
        question: 'What attendance is expected?',
        answer: 'Around 150 people are expected to take part.',
      },
      {
        id: 'idiomas',
        question: 'Which languages will be used?',
        answer:
          'Sessions may be held in Spanish and English. Simultaneous interpretation is being considered, though it is not essential for the event to run.',
      },
      {
        id: 'alimentos',
        question: 'Will food and drinks be served?',
        answer:
          'Yes. A welcome coffee break and a closing cocktail are planned, both at the venue.',
      },
      {
        id: 'natura500',
        question: 'What is Natura500 and what is its role during the event?',
        answer:
          'Natura500 is a regional call to identify and showcase companies and initiatives that are part of the nature economy in Latin America and the Caribbean. During the forum the winning initiatives will be recognised in a ceremony, followed by a celebration cocktail.',
      },
      {
        id: 'quito',
        question: 'Why is the event being held in Quito?',
        answer:
          'The gathering aims to position Quito as a regional hub for dialogue, collaboration and innovation around biodiversity, culture and the economies of the future.',
      },
      {
        id: 'cop17',
        question: 'How does the forum relate to COP17?',
        answer:
          'The event is part of the conversations and actions on the road to the COP17 on Biodiversity, to be held in Armenia in October 2026, advancing new alliances, investment models and nature-linked solutions from Latin America and the Caribbean.',
      },
      {
        id: 'get-forum',
        question: 'How does it relate to IDB Lab’s GET Forum?',
        answer:
          'The forum takes place on October 5, 2026, the day before IDB Lab’s GET Forum, creating a complementary space to convene the regional innovation, investment and biodiversity ecosystem in Quito.',
      },
    ],
  },

  registration: {
    join: {
      headlineLine1: 'Join us',
      headlineLine2: 'at natura500 night',
      headlineAccent: 'natura500',
      emailLabel: 'Your email address',
      submit: 'Continue',
      saving: 'One moment...',
      note: 'Limited capacity',
      invalid: 'Enter a valid email',
    },

    choice: {
      step: 'Step 1/3',
      headlineLine1: 'Attend one',
      headlineLine2: 'or both',
      marquee: 'Oceans that connect us',
      awardNote:
        'If you are at GET Forum, join us to celebrate the winners of the NaturaTech LAC 2026 Award.',
      submit: 'Continue',
      needOne: 'Pick at least one to continue',
      selected: 'Selected',
      events: {
        night: 'Natura500 Night',
        award: 'NaturaTech LAC 2026 Award',
      },
      taglines: {
        night: 'A night of innovation and investment for biodiversity and the economies of the future',
        award: 'NaturaTech LAC 2026 Award ceremony',
      },
      scheduleTbc: 'Time to be confirmed',
    },

    details: {
      step: 'Step 2/3',
      stepGuest: 'Step 2/3',
      headlineLine1: 'Secure',
      headlineLine2: 'your spot',
      guestHeadlineLine1: 'Invite',
      guestHeadlineLine2: 'your guest',
      marquee: 'The earth we inhabit',
      fields: {
        name: 'Your name',
        surname: 'Your surname',
        organization: 'Your organization',
        role: 'Your role',
        linkedin: 'LinkedIn',
      },
      guestFields: {
        name: 'Their name',
        email: 'Their email address',
      },
      guestNote: 'We will email them to complete their registration and confirm their place.',
      withCompanion: 'I will bring a guest',
      submit: 'Continue',
      back: 'Back',
      required: 'Fill in the missing details',
      guestSameEmail: "Your guest's email cannot be your own",
      confirm: 'Confirm attendance',
      confirming: 'Confirming',
      failed: 'Could not confirm. Please try again.',
    },

    identity: {
      step: 'One moment',
      headlineLine1: 'Is this',
      headlineLine2: 'you?',
      intro:
        'Your email is not on the guest list, but there is an invitation in the name of:',
      yes: 'Yes, that is me',
      no: 'No, that is not me',
      confirming: 'One moment...',
      failed: 'Could not continue. Please try again.',
    },

    waitlist: {
      title: 'You are on the waiting list',
      body:
        'We have your registration. This gathering has limited capacity and is by invitation, so we will check availability and write to you to confirm whether there is a place.',
      withGuest: 'Your guest is on the list with you.',
      emailNote: 'We have sent you this same notice by email.',
    },
    photo: {
      step: 'Step 3/3',
      headlineLine1: 'Almost',
      headlineLine2: 'there',
      marquee: 'Connections we create',
      intro: 'Upload a photo of your choice to create your virtual card.',
      upload: 'Upload image',
      change: 'Change image',
      removing: 'Removing background',
      adjust: 'Adjust framing',
      cropTitle: 'Adjust your photo',
      cropHint: 'Drag to frame the image',
      cropClose: 'Close editor',
      cropConfirm: 'Use this framing',
      cropZoom: 'Zoom',
      cropHorizontal: 'Horizontal',
      cropVertical: 'Vertical',
      submit: 'Confirm attendance',
      sending: 'Confirming',
      back: 'Back',
      required: 'Upload a photo to continue',
      tooBig: 'That image is over 8 MB. Pick another or make it smaller.',
      notImage: 'That file is not an image.',
      failed: 'We could not confirm. Please try again.',
      edit: {
        step: 'Your badge',
        headlineLine1: 'Change',
        headlineLine2: 'your photo',
        intro: 'Upload the image you want on your virtual card.',
        submit: 'Save image',
        sending: 'Saving',
      },
    },

    welcome: {
      greeting: 'Hello',
      soonIn: 'See you soon at',
      events: {
        night: 'Natura500 Night',
        award: 'Natura500 Awards',
      },
      nextEvent: 'See the other event',
      previousEvent: 'See the previous event',
      scheduleTbc: 'Time to be confirmed',
      dateLabel: 'October 5, 2026',
      addToCalendar: 'Add to my calendar',
      calendarLabel: 'Pick your calendar',
      calendars: {
        google: 'Google Calendar',
        outlook: 'Outlook',
        ics: 'Apple or other (.ics)',
      },
      /** Se completa con el nombre del acto: el título lo compone la pantalla. */
      calendarTitle: 'CEIBA Quito',
      calendarDescription:
        'A night of innovation and investment for biodiversity and the economies of the future.',
      share: 'Share the registration',
      guestLabel: 'Your guest:',
      guestPending: 'Yet to complete their registration',
      guestConfirmed: 'Registration complete',
      editDetails: 'Edit my details',
      shareTitle: 'Natura500 Night · CEIBA Quito',
      shareText: 'Here is the registration for the Natura500 Night: October 5, 2026 in Quito.',
      copied: 'Link copied to clipboard',
      shareFailed: 'Could not share. Copy the link from your browser bar.',
    },
    eyebrowOpen: '5 spots left',
    eyebrowConfirmed: 'You are one of the 100 guests',
    titleVerify: 'Check your details',
    titleEdit: 'Edit your details',
    greeting: 'Hello',
    photoUpload: 'Upload an image',
    photoChange: 'Change image',
    photoRemoving: 'Removing background…',
    cropAdjust: 'Adjust the photo framing',
    fields: {
      name: 'First name',
      surname: 'Last name',
      email: 'Email',
      organization: 'Organisation',
      role: 'Role',
      linkedin: 'LinkedIn (optional)',
    },
    emailSuggestions: 'Email suggestions',
    submit: 'Confirm attendance',
    submitSaving: 'Saving',
    submitUploading: 'Uploading your image',
    save: 'Save changes',
    cancel: 'Cancel',
    confirmedCta: 'Attendance confirmed',
    waitlistCta: 'On the waiting list',
    lookupLink: 'Already registered? Click here',
    lookupTitle: 'Enter the email you registered with',
    lookupSubmit: 'Open my registration',
    lookupLoading: 'Looking up',
    lookupBack: 'Not registered yet? Click here',
    lookupNotFound: 'That email is not registered yet',
    lookupError: 'The email could not be checked. Try again.',
    yourInformation: 'Your details',
    edit: 'Edit my details',
    eventInformation: 'Event details',
    dateLongLabel: 'Monday, October 5, 2026',
    scheduleNote: 'check-in from 4:30 pm',
    addToCalendar: 'Add to my calendar',
    download: 'Download',
    share: 'Share badge',
    shareTitle: 'My CEIBA Quito badge',
    shareText: 'See you in Quito, Ecuador.',
    badgeName: 'Your name',
    badgeSurname: 'Surname',
    badgeOrganization: 'Your organisation',
    badgePreview: 'Badge preview',
    cropTitle: 'Adjust your photo',
    cropHint: 'Drag to frame the image',
    cropClose: 'Close editor',
    cropConfirm: 'Use this framing',
    cropZoom: 'Zoom',
    cropHorizontal: 'Horizontal',
    cropVertical: 'Vertical',
    errors: {
      required: 'This field is required.',
      email: 'Enter a valid email address.',
      photo: 'Upload a photo to generate your badge.',
      photoType: 'Choose an image file.',
      photoPrepare: 'The image could not be prepared.',
      save: 'The registration could not be saved.',
    },
  },

  legal: {
    common: {
      kicker: 'Legal',
      documents: 'Legal documents',
      contents: 'On this page',
      updated: 'Last reviewed:',
      contactTitle: 'Contact',
      controllerLabel: 'Data controller',
      emailLabel: 'Contact email',
      jurisdictionLabel: 'Governing law',
      pending: 'To be confirmed',
    },

    privacy: {
      title: 'Privacy notice',
      short: 'Privacy',
      intro:
        'This notice explains what personal data we collect at CEIBA, what we use it for, where it is stored and what you can ask us to do with it. It is written to be understood without a lawyer.',
      contact:
        'To exercise any of your rights, unsubscribe or ask us to take down an image, write to us. We reply to the same address you write from.',
      sections: [
        {
          id: 'datos',
          title: 'What data we collect',
          body: [
            'When you sign up to CEIBA, to receive the Opportunities Radar or to join the community of practice, we only ask for this:',
          ],
          list: [
            'First and last name.',
            'Email address.',
            'Country.',
            'The organization you work at or collaborate with.',
          ],
        },
        {
          id: 'usos',
          title: 'What we use it for',
          body: [],
          list: [
            'To register you in the CEIBA community and know who is part of it.',
            'To send you the Opportunities Radar, the CEIBA newsletter: funding, jobs, scholarships, events and open calls for people working on biodiversity and natural capital in Latin America and the Caribbean.',
            'To tell you about gatherings, open calls and community news, such as new episodes of Somos Raíces.',
            'To understand which countries and organizations the community comes from, always as aggregate figures, to guide the work of CEIBA and report to those who support it.',
            'To make the people of the community visible through their image, as explained below.',
          ],
        },
        {
          id: 'base',
          title: 'Our legal basis',
          body: [
            'Your consent, which you give when you sign up. Signing up is voluntary, and you can withdraw your consent whenever you like; withdrawing it does not affect what was done with your data while it was in force.',
          ],
          list: [],
        },
        {
          id: 'correos',
          title: 'The emails we send you',
          body: [
            'The Radar and CEIBA news reach the address you signed up with. Every email includes a link to unsubscribe, and you can also ask us to unsubscribe you by writing to us.',
            'Unsubscribing from the emails does not delete your community registration. If you want both, tell us and we will delete that too.',
          ],
          list: [],
        },
        {
          id: 'imagen',
          title: 'Your image',
          body: [
            'CEIBA is a community of practice, and we want the faces of those who work with the territories to be seen. That is why we use photos and videos of its members, taken at CEIBA gatherings or shared by the members themselves, on this site and its gallery, on CEIBA’s social media, on the Somos Raíces podcast and in other outreach materials.',
            'This use is non-commercial: we do not sell the images or license them for third-party advertising. We only put your name and organization next to an image if you gave them to us for that purpose.',
            'If you do not want to appear, or want us to take down an image that is already published, write to us: we remove it from this site and stop using it in new publications. What other people have already shared on their own may be beyond our reach.',
            'We do not apply facial recognition or any other biometric analysis to the images.',
          ],
          list: [],
        },
        {
          id: 'encuentros',
          title: 'If you register for an in-person gathering',
          body: [
            'To attend a CEIBA gathering we may also ask for your job title, your LinkedIn profile and a photo for your badge, plus your companion’s details if you bring someone. We use them to manage capacity, issue your badge, identify you at the entrance and tell you if anything changes, and we keep them for up to twelve months after the gathering.',
            'The badge photo is cropped in your own browser and is used only for the badge: it is not published in the gallery.',
            'If you register a companion, you confirm that you have their permission and have explained this notice to them. Their data is handled just like yours, and they have the same rights.',
          ],
          list: [],
        },
        {
          id: 'proveedores',
          title: 'Where it is stored and who helps us process it',
          body: [
            'We do not run our own servers: we use providers that process the data on our behalf and only for what is described here.',
          ],
          list: [
            'Registrations are stored in a Prisma Postgres database.',
            'Photos, in Cloudflare R2.',
            'Emails are sent through Resend.',
            'The site is served from Vercel.',
            'Their servers may be outside your country, so your data is transferred internationally in order to provide the service.',
          ],
        },
        {
          id: 'plazo',
          title: 'How long we keep it',
          body: [
            'For as long as you remain in the community or subscribed to the Radar. If you unsubscribe from everything or ask us to delete your data, we delete it, except for anything a regulation requires us to keep.',
            'Data from an in-person gathering is kept for up to twelve months after the gathering, so we can answer later questions and account for the event.',
          ],
          list: [],
        },
        {
          id: 'terceros',
          title: 'Who we share it with',
          body: [
            'With no one beyond the providers listed above. We do not sell, rent or hand over your data for advertising, and we do not share your email with other community members, sponsors or partners.',
            'The organizations that drive CEIBA only receive aggregate figures that identify no one. And we would only hand your data to an authority if a regulation required us to.',
          ],
          list: [],
        },
        {
          id: 'derechos',
          title: 'What you can ask of us',
          body: [
            'You can ask for the following at any time by writing to the address at the end of this page. If you feel we have not handled your request properly, you can also turn to the data protection authority in your country.',
          ],
          list: [
            'Access the data we hold about you.',
            'Correct anything that is wrong or incomplete.',
            'Delete your data.',
            'Unsubscribe from the Radar and from community news.',
            'Take down an image you appear in.',
            'Withdraw your consent or object to a specific use of your data.',
          ],
        },
        {
          id: 'navegador',
          title: 'What the site stores in your browser',
          body: [
            'We do not use advertising, tracking or third-party cookies, and we do not measure your browsing with analytics tools.',
            'The only things left in your browser are what the site needs to work: for example, whether you have already seen the intro animation, your registration for a gathering or the draft of a form while you fill it in. None of it leaves your device, and it is cleared when you delete the site’s data.',
            'Somos Raíces episodes play from the platform that hosts the podcast (Spotify for Creators): when you press play, the audio comes from its servers, as on any other site that embeds it.',
          ],
          list: [],
        },
        {
          id: 'cambios',
          title: 'Changes to this notice',
          body: [
            'If we change anything, we update the review date shown above. If the change affects what we use your data for, we will tell you at the address you signed up with.',
          ],
          list: [],
        },
      ],
    },

    terms: {
      title: 'Terms and conditions',
      short: 'Terms',
      intro:
        'These terms govern the use of this site, registration in the CEIBA community and subscription to the Opportunities Radar. By signing up, you accept them.',
      contact: 'If you have questions about these terms, or need anything from the CEIBA team, write to us.',
      sections: [
        {
          id: 'registro',
          title: 'Signing up',
          body: [
            'Signing up to CEIBA and receiving the Radar is free.',
            'The details you give us must be your own and accurate. A registration with false details or someone else’s identity may be removed without notice.',
            'You can unsubscribe whenever you like, from any Radar email or by writing to us.',
          ],
          list: [],
        },
        {
          id: 'radar',
          title: 'The Opportunities Radar',
          body: [
            'The Radar gathers opportunities published by other organizations: funding, jobs, scholarships, events and open calls. We select them with care, but the rules, deadlines and requirements belong to whoever publishes them, and they may change.',
            'Before applying, check them at the source. CEIBA takes no part in the selection and is not responsible for its outcome.',
          ],
          list: [],
        },
        {
          id: 'imagenes',
          title: 'Photography and filming',
          body: [
            'At CEIBA gatherings there may be photography and video recording to make the community visible and share its work. By attending you may appear in those images, which are used as explained in the privacy notice.',
            'If you do not want to appear, tell us in writing before the gathering or when you arrive, and we will take it into account. You can also ask us later to take down an image.',
          ],
          list: [],
        },
        {
          id: 'galeria',
          title: 'Gallery photos',
          body: [
            'You may download and share the gallery photos to talk about CEIBA and its community, crediting CEIBA as the source. They may not be used for commercial purposes, edited in a way that changes their meaning, or used in a way that harms the people who appear in them.',
          ],
          list: [],
        },
        {
          id: 'encuentros',
          title: 'In-person gatherings',
          body: [
            'Capacity at gatherings is limited. Completing the registration does not guarantee your place until you receive confirmation, and the badge we issue is personal and non-transferable.',
            'The organizing team may refuse or withdraw access to anyone who cannot prove their registration, uses someone else’s badge, or behaves in a way that endangers or disturbs other attendees, staff or the venue.',
            'The programme may change up to the day itself. If a gathering changes date, venue or format, we will tell you at the address you registered with.',
          ],
          list: [],
        },
        {
          id: 'propiedad',
          title: 'Site content',
          body: [
            'The texts, images, Somos Raíces episodes, logos and design of this site belong to CEIBA, to the organizations that drive it or to those who have licensed them. You may share the links freely; any other use, such as reproducing content or using the brands, requires written permission.',
          ],
          list: [],
        },
        {
          id: 'enlaces',
          title: 'Links to other sites',
          body: [
            'The site links to third-party pages: podcast platforms, social media, LinkedIn profiles, the calls listed in the Radar and the sites of partner organizations. We do not control their content or their terms, so what happens there is their responsibility.',
          ],
          list: [],
        },
        {
          id: 'responsabilidad',
          title: 'Availability and liability',
          body: [
            'We take care that the site works and that its information is up to date, but we cannot guarantee that it will be available without interruption or free of errors. If you spot one, we appreciate hearing about it.',
            'We are not liable for damage resulting from using the site other than as intended, or for failures beyond our control, such as those of your connection or your device.',
          ],
          list: [],
        },
        {
          id: 'datos',
          title: 'Your personal data',
          body: [
            'How we handle your data and your image is explained in the privacy notice, which forms part of these terms.',
          ],
          list: [],
        },
        {
          id: 'ley',
          title: 'Governing law',
          body: [
            'These terms are governed by the law stated at the end of this page, and any dispute will be submitted to its courts.',
          ],
          list: [],
        },
        {
          id: 'cambios',
          title: 'Changes to these terms',
          body: [
            'We may update them; the review date above says when we last did. If a change is substantive and affects you as a registered member, we will tell you by email.',
          ],
          list: [],
        },
      ],
    },
  },

  tanusas: {
    /** La copia de la agenda como aplicación: avisos, notas y exportación. */
    agendaApp: agendaAppEn,
    nav: {
      label: 'Retreat sections',
      invitation: 'Invitation',
      concept: 'Concept',
      architecture: 'Architecture',
      place: 'Place',
      agenda: 'Agenda',
      rsvp: 'Confirm',
    },

    hero: {
      wordmarkAlt: 'Tanusas',
      headline:
        'Three days to co-design the Capital Architecture for BioProsperity in Latin America and the Caribbean.',
      facts: [
        { label: 'Dates', value: 'October 8 – 10, 2026' },
        { label: 'Place', value: 'Tanusas, Puerto Cayo · Manabí, Ecuador' },
        { label: 'Format', value: 'Residential retreat · 12 – 15 people' },
      ],
      cta: 'See the agenda',
      emailLabel: 'Your email address',
      emailPlaceholder: 'Your email address',
      emailSubmit: 'Continue with this email',
      emailChecking: 'Checking your email',
      emailInvalid: 'Please enter a valid email',
      note: 'Please confirm before September 15*',
      personal: 'Personal invitation',
      partners: {
        initiative: 'An initiative by',
        coled: 'Co-led by',
      },
    },

    invitation: {
      number: '01',
      kicker: 'The invitation',
      title: 'We want you at the table where this gets built',
      body: [
        'After the GET Forum, from October 8 to 10, we will gather at Tanusas, on the coast of Ecuador, a small group of people from the CEIBA Council whose experience, vision and capacity to act we consider essential to take a next step towards BioProsperity in the region.',
        'We want three days away from the usual pace and formats, and to create the conditions to think deeply, question ourselves, build trust and work together.',
        'We are not looking to arrive with all the answers. We are looking for perspectives that put pressure on the assumptions, enrich the architecture and help us turn it into something that can be tested in the territories.',
      ],
      questionLabel: 'We start from one question',
      marquee: 'A living weave',
      pauseMarquee: 'Pause marquee',
      playMarquee: 'Resume marquee',
      question:
        'How can we innovate in the building of prosperity by recognizing the economy as part of a living system, and making it possible for nature, the cultures and the communities that sustain it to prosper together?',
    },

    concept: {
      number: '02',
      kicker: 'The concept',
      title: 'What is a BioProsperity System?',
      body: [
        'The problem is not only that funding for biodiversity is missing: it is that the systems sustaining ecological integrity and socioeconomic prosperity are financed, governed and managed as if they were separate. Capital arrives fragmented and reinforces silos instead of coherence.',
        'We have become very effective at financing production and transactions, and very ineffective at financing the conditions that make prosperity possible.',
        'BioProsperity names a simple conviction: ecological integrity, community wellbeing, cultural continuity and regenerative economic value are not competing goals. They are interdependent outcomes of healthy territorial systems. If resilience is systemic, the ways to finance and govern it must be systemic too.',
        'A BioProsperity System is transition infrastructure: an integrated portfolio of interrelated processes, coordinated and financed together under a 10 to 20 year transformation path, to strengthen the capacity of a biodiverse and biocultural territory to generate, retain and recirculate ecological, social, cultural and economic value across generations.',
      ],
      facts: [
        {
          label: 'Demonstrator scale',
          value:
            '500,000 hectares across biodiversity and culture hotspots, aggregated among the system’s custodial partners.',
        },
        {
          label: 'Horizon',
          value: '10–20 years of a transformation path coordinated and financed as a single portfolio.',
        },
        {
          label: 'Flagship metric · Territorial value retention',
          value:
            'The share of generated value that stays, is reinvested or recirculates within the territory.',
        },
      ],
      dimensionsTitle: 'Five interdependent dimensions',
      dimensionsNote:
        'They are not separate sectors: they work as a coordinated portfolio. None holds up in isolation. Open each one to see what it contains.',
      dimensions: [
        {
          question: '01 · Processes that increase ecological integrity',
          answer:
            'Water function, biodiversity, ecosystem connectivity, soil regeneration and ecosystem health, maintained and expanded as resilience infrastructure.',
        },
        {
          question: '02 · Nature-positive industries and associative value systems',
          answer:
            'Diversified, regenerative economic activity: agroforestry, fisheries, restoration services, nature tourism, value-added processing and emerging bioeconomy.',
        },
        {
          question: '03 · Cultural continuity and biocultural heritage',
          answer:
            'Languages, traditional knowledge and technologies, intergenerational learning, biocultural governance and place-based identities.',
        },
        {
          question: '04 · Community wellbeing and Buen Vivir',
          answer:
            'Communities’ own life plans: food sovereignty, clean water, health and energy, with explicit commitments to child nutrition and gender equity in local governance.',
        },
        {
          question: '05 · Capital flows and territorial connectivity',
          answer:
            'Circulation and coordination of financial, intellectual, social, technological, political and cultural capital between rural and urban territories.',
        },
        {
          question: '↺ · And, cutting across all of them: territorial governance and coordination',
          answer:
            'The articulating mechanism that aligns conservation, economic development, culture and wellbeing into a shared territorial vision.',
        },
      ],
    },

    architecture: {
      number: '03',
      kicker: 'The architecture',
      title: 'The Custodial Capital Architecture',
      body: [
        'The innovation is not a new fund: it is a new way of coordinating capital around the resilience of living systems. Each BioProsperity System works as an integrated portfolio whose performance depends on the health of the whole territory, not on maximizing returns project by project.',
        'It is in early design stages: that is why we are going to Tanusas.',
      ],
      principlesTitle: 'Three principles',
      principles: [
        {
          title: 'Sequencing',
          body: 'Philanthropic and concessional capital opens governance, trust and evidence; as risk comes down, impact, commercial and institutional capital step in.',
        },
        {
          title: 'Stacking',
          body: 'Grants, catalytic capital, concessional finance, impact investment and commercial capital coexist in the same system according to their risk tolerance and expected return.',
        },
        {
          title: 'Diversification',
          body: 'Economic sovereignty grows stronger with complementary sources of value, not with dependence on a single chain or commodity.',
        },
      ],
      functionsTitle: 'Functions of capital',
      functions: [
        {
          question: 'Philanthropic and catalytic',
          answer:
            'Governance, systems mapping, resilience measurement, trust and first risk mitigations.',
        },
        {
          question: 'Performance-linked investment',
          answer:
            'Long-term financing for productive activity and infrastructure, with returns tied to the system’s flows.',
        },
        {
          question: 'Results-based capital',
          answer: 'Recognizes verified ecological performance: biodiversity, carbon, water, soils.',
        },
      ],
      portfolioTitle: 'The portfolio, in three horizons',
      portfolio: [
        {
          question: 'Transition enterprises',
          answer: 'Productive sectors and regenerative industries with short-term revenue and stability.',
        },
        {
          question: 'Emerging nature-positive industries',
          answer:
            'New enterprises and value systems with medium-term growth, diversification and innovation.',
        },
        {
          question: 'Future pipelines',
          answer: 'Research, science and experimentation that build tomorrow’s adaptive capacity.',
        },
      ],
      thesisTitle: 'The investment thesis',
      thesis: [
        'Long-term financial performance depends on the resilience of the ecological, governance and productive systems that sustain economic activity. Regeneration is not a cost of performance: it is its condition.',
        'A second enabling mechanism goes with it: the BioProsperous Value System, multicapital and biocultural, which makes visible the forms of value that sustain resilience without reducing nature or culture to monetary terms.',
      ],
    },

    goals: {
      number: '04',
      kicker: 'What we are after',
      title: 'Leaving Tanusas with three things built',
      intro:
        'We will work on how to finance the resilience of a territory as a whole system: what capital must sustain, which kinds of capital need to meet, in what sequence, how to build portfolios that jointly finance ecological integrity, territorial economies, culture, wellbeing and governance, and which principles should be non-negotiable.',
      outcomes: [
        {
          number: '01',
          title: 'A first Capital Architecture for BioProsperity',
          body: 'Functions, sequence, capital mix and safeguards.',
        },
        {
          number: '02',
          title: 'The decisions to publish the BioProsperity Systems Framework',
          body: 'Structure, authorship, scope and publication path for the framework and its capital architecture.',
        },
        {
          number: '03',
          title: 'A 12-month path to test it',
          body: 'Candidate territories in Latin America and the Caribbean, with first actors, responsibilities and milestones.',
        },
      ],
      planesTitle: 'How we will work · five planes at once',
      planes: [
        {
          title: 'Relational',
          body: 'Trust and bonds able to hold disagreement and long collaboration.',
        },
        {
          title: 'Conceptual',
          body: 'A shared language about value, wellbeing, governance and regeneration.',
        },
        {
          title: 'Strategic',
          body: 'Clarity on architecture, pilots, risks and questions to test.',
        },
        {
          title: 'Practical',
          body: 'Owners, contributions and concrete next steps.',
        },
        {
          title: 'Personal',
          body: 'A renewed connection with nature, the body and the meaning of the work.',
        },
      ],
      format: 'Format: four deep working tables, walks, sea and food from the forest.',
    },

    place: {
      number: '05',
      kicker: 'The place',
      title: 'Tanusas: edible forest, sea and territory',
      body: [
        'Tanusas sits in Puerto Cayo, on the coast of Manabí: a place where the tropical dry forest reaches the sea. We chose this setting because the territory works too: walking, eating and talking there changes the conversation.',
        'Its restaurant Boca Valdivia, by chef Rodrigo Pacheco, cooks from an edible forest planted in that same territory: hundreds of native species, agroforestry and artisanal fishing in dialogue with neighbouring communities. It is, in practice, a living demonstration of bioprosperity and one of our classrooms during these days.',
        'The programme moves between the working table, the forest and the beach: guayusa mornings, a swim in the sea for whoever wants one, observation walks with Rodrigo, and gatherings facing the sunset to think out loud.',
      ],
      locationTitle: 'Location',
      location: [
        { label: 'Venue', value: 'Puerto Cayo · Manabí' },
        { label: 'From Manta', value: '≈ 1 h by car' },
        { label: 'Quito – Manta flight', value: '≈ 55 min' },
        { label: 'Ecosystem', value: 'Tropical dry forest' },
      ],
      closing:
        'Activities include walking the edible forest, gatherings by the sea and dedicated work to build the capital architecture: a curated group, from several countries and perspectives, with the intention of getting to work.',
    },

    agenda: {
      number: '06',
      kicker: 'General agenda',
      title: 'Three days, a different pace',
      days: [
        { key: 'jueves', tab: 'Thursday 8', title: 'Arrival, dinner and opening circle' },
        { key: 'viernes', tab: 'Friday 9', title: 'A full day of working sessions' },
        { key: 'sabado', tab: 'Saturday 10', title: 'Principles, governance and closing' },
      ],
      lugares: {
        fogata: 'Fire pit · Beach',
        salon: 'Main room',
        playa: 'Beach',
        restaurante: 'Restaurant',
        casaPrincipal: 'Departure from the Main House',
        recepcion: 'Departure from reception',
        bv: 'BV',
      },
      moments: {
        llegada: { title: 'Arrival', text: 'Welcome and settling in at Tanusas.' },
        caminar: { title: 'Walk to the venue', text: 'We move together to the dinner space.' },
        cenaJueves: { title: 'Dinner', text: 'The first shared table of the workshop.' },
        raices: {
          title: 'Roots · Fire pit · Opening circle',
          text: 'The territory and the intention: imagining and testing a capital architecture for ecological integrity and BioProsperity. What must change for capital to enable integral, resilient and long-term territorial transformation?',
        },
        amanecer: { title: 'Sunrise', text: 'Optional activity before the working day.' },
        desayunoViernes: { title: 'Breakfast', text: 'At the restaurant.' },
        trasladoSalon: { title: 'Transfer and settling in', text: 'We set up in the main room.' },
        bloque1: {
          title: 'Block 1 · Context',
          text: 'What territorial transformation are we trying to enable? Capital stacking, sequencing and orchestration: exploring a coordination layer that connects capabilities and existing capital without necessarily managing its own fund.',
        },
        bloque2: {
          title: 'Block 2 · From concept to territory',
          text: 'What would an integral architecture have to finance? Integrating the transformation pathway while deploying capital modularly, starting from territorial priorities and the recirculation of value.',
        },
        cafe: { title: 'Coffee', text: 'Break.' },
        cafeTarde: { title: 'Afternoon coffee break', text: 'A coffee break before getting ready for the walk.' },
        bloque3: {
          title: 'Block 3 · The unit of value',
          text: 'What does it mean for capital to have worked? Value retention and recirculation, ecosystem integrity, adaptive capacity, governance, interoperability and reciprocity. Which variables are measurable and can inform capital decisions?',
        },
        bloque4: {
          title: 'Block 4 · From territorial to regional',
          text: 'What gets regionalised and what stays territorial. Sharing infrastructure when it reduces friction or expands capabilities and access to capital, while preserving territorial governance and priorities.',
        },
        comida: { title: 'Lunch', text: 'Long break.' },
        libreViernes: { title: 'Free time', text: 'To breathe before the afternoon block.' },
        bloque5: {
          title: 'Block 5 · Regional architecture',
          text: 'What model is viable to build and test? Identifying existing capabilities, where a new architecture adds value and what it must demonstrate to sustain itself. Who pays for this infrastructure and who maintains it?',
        },
        libreTarde: { title: 'Free', text: 'Time to get ready before the walk.' },
        caminata: {
          title: 'Walk to the trail',
          text: 'Bring insect repellent. We leave for the trail at 17:30 from reception and go straight to dinner afterwards.',
        },
        cenaChef: {
          title: 'Dinner with chef Rodrigo Pacheco',
          text: 'Dinner at BV, from 19:00 to approximately 21:30, by and with chef Rodrigo Pacheco.',
        },
        bloque6: { title: 'Block 6 · Principles', text: 'A conversation at sunrise, on the beach.' },
        desayunoSabado: { title: 'Breakfast', text: 'At the restaurant.' },
        reflexiones: { title: 'Reflections on the previous day', text: 'What settled overnight.' },
        bloque7: {
          title: 'Block 7 · Who coordinates, who decides and who pays?',
          text: 'Governance of the architecture: coordinating without concentrating power. One-minute round: what would have to be true for you to trust, take part or put resources behind this?',
        },
        bloque8: {
          title: 'Block 8 · Twelve-month experiments',
          text: 'Testing regional viability: reduced friction, prepared opportunities, mobilised capital, diverse sources, additionality, territorial value retention and reusable components.',
        },
        siguientes: { title: 'Next steps', text: 'What each of us does coming down the mountain.' },
        cierre: { title: 'Closing', text: 'End of the workshop.' },
      },
      ui: {
        day: 'Day',
        month: 'October',
        activities: 'sessions',
        optional: 'Optional',
        outcome: 'Outcome',
        themes: ['Arriving and opening the circle', 'Building the architecture', 'Deciding and closing'],
        categories: {
          bloque: 'Working session',
          pausa: 'Table',
          traslado: 'Transfer',
          libre: 'Free',
        },
        outcomes: {
          raices: 'One real blocker and one necessary condition per person.',
          bloque1: 'An agreed common problem.',
          bloque2: 'The functions the architecture would have to finance or connect.',
          bloque4: 'Architecture v.01: functions, criteria and three regional capabilities.',
          bloque5: 'The twelve-month MVP and the five-year ambition.',
          bloque6: 'Five to seven principles.',
          bloque8: 'One sheet per experiment, with hypothesis, capital, partner, evidence and a gate.',
        },
      },
      live: {
        badge: 'Live',
        now: 'Now',
        next: 'Up next',
        startsIn: 'Starts in {min} min',
        startsNow: 'Starting now',
        soon: 'Starting in {min} minutes',
        between: 'Break between sessions',
        before: 'The workshop starts on Thursday 8 October at 18:00.',
        after: 'The workshop has ended. Thank you for these three days.',
        soundOn: 'Alerts on',
        soundOff: 'Alert me',
        soundHint: 'Sounds and notifies five minutes before each session.',
        ecuador: 'Ecuador time',
      },
      note: 'General agenda, subject to adjustments. All times are Ecuador time (UTC-5).',
    },

    practical: {
      number: '07',
      kicker: 'The practical side',
      title: 'What accepting this invitation involves',
      items: [
        {
          title: 'Participation',
          body: 'A personal, non-transferable invitation, with active participation across all three days.',
        },
        {
          title: 'Group',
          body: 'Between 12 and 15 people from the CEIBA Council and allies, from multiple countries and perspectives.',
        },
        {
          title: 'Transfers and stay',
          body: 'We coordinate the Quito–Manta flight, road transfers, accommodation and meals at Tanusas.',
        },
        {
          title: 'What to bring',
          body: 'Light and walking clothes, swimwear, sun protection, and a question you really care about.',
        },
      ],
    },

    registration: {
      details: {
        step: 'Step 1/3',
        headlineLine1: 'Save',
        headlineLine2: 'your place',
        intro:
          'We are twelve to fifteen people, so every place counts. We use these details to prepare your arrival and to design the three days.',
        fields: {
          name: 'First name',
          surname: 'Last name',
          organization: 'Organisation',
          role: 'Role',
          city: 'City you fly from',
          shirtSize: 'T-shirt size',
          question: 'A question that really matters to you',
        },
        placeholders: {
          name: 'Your first name',
          surname: 'Your last name',
          organization: 'Where you work',
          role: 'What you do there',
          city: 'Where you fly to Quito from',
          question: 'The one you would bring to the table',
        },
        hints: {
          city: 'We coordinate the Quito–Manta leg together.',
          question: 'It feeds into the design of the retreat conversations.',
          shirtSize: 'It will be waiting for you at Tanusas on day one.',
        },
        submit: 'Continue',
        required: 'Please complete the highlighted fields',
      },

      diet: {
        step: 'Step 2/3',
        headlineLine1: 'How we',
        headlineLine2: 'look after you',
        intro:
          'We eat together all three days and the kitchen is prepared around what you tell us. Tick everything that applies.',
        options: {
          none: 'No restrictions',
          vegetarian: 'Vegetarian',
          vegan: 'Vegan',
          glutenFree: 'Gluten free',
          lactoseFree: 'Lactose free',
          allergy: 'Food allergy',
          health: 'Health condition',
        },
        descriptions: {
          none: 'I eat everything',
          vegetarian: 'No meat or fish',
          vegan: 'Nothing of animal origin',
          glutenFree: 'Coeliac or intolerant',
          lactoseFree: 'Lactose intolerant',
          allergy: 'Tell us what to, below',
          health: 'Something we should know',
        },
        notesLabel: 'Tell us the details',
        notesPlaceholder: 'What you are allergic to, or what we should bear in mind',
        notesRequired: 'Please tell us the details of what you ticked',
        needOne: 'Tick at least one option',
        selected: 'Selected',
        submit: 'Continue',
        back: 'Back',
      },

      done: {
        greeting: 'Hello',
        greetingFallback: 'Your place is saved',
        body:
          'We will write to coordinate the Quito–Manta flight and transfers, and to send you the detailed agenda with the pre-reading materials.',
        emailLabel: 'Email',
        retreatLabel: 'Retreat',
        retreatValue: 'Oct 8 – 10, 2026 · Tanusas',
        dietLabel: 'At the table',
        shirtLabel: 'Size',
        edit: 'Edit my registration',
        addToCalendar: 'Add to my calendar',
        calendarLabel: 'Choose your calendar',
        calendars: {
          google: 'Google Calendar',
          outlook: 'Outlook',
          ics: 'Download .ics',
        },
        calendarTitle: 'CEIBA Retreat · Tanusas',
        calendarDescription:
          'Three days to co-design the Capital Architecture for BioProsperity in Latin America and the Caribbean.',
        card: 'See my badge',
        cardTitle: 'Your retreat badge',
        cardFlip: 'Flip the card',
        cardClose: 'Close',
        preparing: 'Preparing your badge',
        download: 'Download',
        share: 'Share',
        shareTitle: 'CEIBA Retreat · Tanusas 2026',
        shareText: 'See you at Tanusas, October 8 – 10, 2026.',
        shared: 'Badge shared',
        copied: 'Link copied',
        shareFailed: 'Could not share. Download it and share it yourself.',
      },

      failed: 'We could not save your registration. Please try again.',
    },

    closing: {
      quote: 'New economies are being woven from the forests, the coasts and the communities.',
      invite: 'It would give us enormous joy to build this next step with you.',
      cta: 'Confirm my place',
      partners:
        'NaturaTech LAC is an initiative driven by IDB Lab and co-led by C Minds, with the support of Sweden, the Government of France, Climate Collective and the CEIBA Council network.',
      credit: 'CEIBA Council · NaturaTech LAC',
    },
  },

  ecuador: {
    join: {
      headlineLine1: 'Join us',
      headlineLine2: 'at natura500 night',
      /** Tramo de la segunda línea que va en lima. Debe aparecer tal cual en ella. */
      headlineAccent: 'natura500',
      emailLabel: 'Your email address',
      submit: 'Continue',
      saving: 'One moment...',
      note: 'Around 120 places, by invitation',
      invalid: 'Enter a valid email',
    },

    closed: {
      headlineLine1: 'Registration',
      headlineLine2: 'is closed',
      body: 'The Natura500 Night is now full for companies and initiatives from Ecuador. Thank you for the interest: the response went well beyond the places available.',
      note: 'If you already registered, your place is still held and you received the confirmation by email. There is nothing else you need to do.',
      agenda: 'See the agenda',
      contact: 'Write to us if you have questions',
    },

    registration: {
      details: {
        step: 'Step 1/3',
        headlineLine1: 'Confirm',
        headlineLine2: 'your place',
        intro:
          'The Natura500 Night is on October 5, 2026 at the Jardín Botánico de Quito, alongside GET Forum. We use these details to hold your place.',
        fields: {
          fullName: 'Full name',
          organization: 'Initiative, organisation or company',
          guestName: "Your guest's name",
          guestEmail: "Your guest's email",
        },
        placeholders: {
          fullName: 'First and last name',
          organization: 'Who you represent',
          guestName: 'First and last name',
          guestEmail: 'name@example.com',
        },
        guestQuestion: 'Would you bring a guest?',
        guestYes: 'Yes',
        guestNo: 'No',
        guestInvalid: "Enter a valid email for your guest",
        submit: 'Continue',
        required: 'Complete the fields marked',
      },

      participation: {
        step: 'Step 2/3',
        headlineLine1: 'How',
        headlineLine2: 'you want in',
        intro:
          'The cocktail holds around 120 people, from a curated guest list. If you would also like to show something, tell us here.',
        groupLabel: 'How you would like to take part',
        options: {
          attendee: 'As an attendee',
          table: 'Attendee and with a table',
        },
        descriptions: {
          attendee:
            'You come to the night: to listen, talk and meet the ecosystem.',
          table:
            'You also request a space (a table) to present your products or services. Subject to availability and free of charge.',
        },
        selected: 'Selected',
        pitchLabel: 'What you would like to present',
        pitchPlaceholder: 'The product, service or solution, in two or three lines',
        pitchHint: 'This is what we read when assigning the available spaces.',
        pitchRequired: 'Tell us what you would present',
        needOne: 'Choose how you want to take part',
        submit: 'Confirm participation',
        confirming: 'Confirming',
        failed: 'Could not confirm. Please try again.',
        back: 'Back',
      },

      done: {
        greeting: 'Thank you',
        greetingFallback: 'We got your answer',
        body:
          'We have received your answer. We will send you the details of the gathering shortly and, if you requested a table, confirmation that your space is available.',
        signature: 'The NaturaTech LAC team',
        emailLabel: 'Email',
        eventLabel: 'Event',
        eventValue: 'Natura500 Night · Oct 5, 2026',
        participationLabel: 'Taking part',
        guestLabel: 'Guest',
        edit: 'Edit my registration',
        addToCalendar: 'Add to my calendar',
        calendarLabel: 'Pick your calendar',
        calendars: {
          google: 'Google Calendar',
          outlook: 'Outlook',
          ics: 'Download .ics',
        },
        calendarTitle: 'Natura500 Night · Quito',
        calendarDescription:
          'A night of innovation and investment for biodiversity and the economies of the future, at the Jardín Botánico de Quito.',
        share: 'Share the registration',
        shareTitle: 'Natura500 Night · Quito 2026',
        shareText: 'Here is the registration for the Natura500 Night: October 5, 2026 in Quito.',
        copied: 'Link copied',
        shareFailed: 'Could not share. Copy the link from your browser bar.',
      },

      failed: 'Could not save your registration. Please try again.',
    },
  },

  quito: {
    nav: {
      label: 'Quito navigation',
      about: 'About',
      agenda: 'Agenda',
      speakers: 'Speakers',
      register: 'Register',
    },

    join: {
      cta: 'Register now',
      emailLabel: 'Your email address',
      emailPlaceholder: 'Your email address',
      emailSubmit: 'Continue',
      emailChecking: 'Checking...',
      emailInvalid: 'Enter a valid email',
    },

    hero: {
      wordmarkAlt: 'CEIBA',
      claimAlt: 'Welcome to Quito',
      ctaLabel: 'Register now',
      ctaNote: 'Limited capacity',
      countdownLabel: 'Days to Conexión500',
    },

    about: {
      kicker: 'A Side Event of the GET FORUM 2026',
      title: 'Building the conditions around innovative solutions',
      body:
        'Quito will be a key moment to make visible what is already emerging, and to connect those solutions with the regional ecosystem of entrepreneurship, investment and development that GET Forum will bring together.',
      marquee: 'A weave',
      pauseMarquee: 'Pause the ribbon',
      playMarquee: 'Resume the ribbon',
    },

    forum: {
      kicker: 'As part of GET Forum',
      title: 'We will gather leaders',
      body:
        'A cross-sector gathering with the people making green and blue industries possible in Latin America and the Caribbean. An evening to discover their initiatives, exchange experiences and connect entrepreneurship, investment, industry and nature.',
      ctaLabel: 'See full agenda',
      captions: {
        stories: 'Stories',
        ventures: 'Bioventures',
        flavors: 'Local flavours',
      },
    },

    registration: {
      step: 'Step 1/2',
      stepGuest: 'Step 2/2',
      eventName: 'CEIBA - Welcome to Quito',
      shareTitle: 'CEIBA - Welcome to Quito',
      shareText:
        'Here is the registration for CEIBA - Welcome to Quito: 5 October 2026 in Quito.',
    },

    agenda: {
      items: [
        {
          id: 'recorrido',
          time: '18:30 — 19:00',
          title: 'Living tour',
          description:
            'Welcome drink, music, visuals from the territories, products, demos and first connections.',
        },
        {
          id: 'bienvenida',
          time: '19:00 — 19:10',
          title: 'Welcome from the host organisations',
          description:
            'A welcome from NaturaTech LAC, CEIBA, Natura500, Latimpacto, Red de Impacto Latam and IMPAQTO.',
        },
        {
          id: 'fireside',
          time: '19:10 — 19:40',
          title: 'Fireside chat',
          description:
            'One question about the industry each of them represents. With Natura500, Latimpacto, Red de Impacto Latam and IMPAQTO.',
          host: { name: 'Constanza Gómez Mont' },
        },
        {
          id: 'coctel',
          time: '19:40 — 22:00',
          title: 'Cocktail and connections',
        },
      ],
    },

    footer: {
      farewellLead: 'See you in',
      ctaLabel: 'Register now',
      hostsTitle: 'Meet the host organisations',
      partnerGroups: {
        through: 'Through',
        support: 'With the support of',
      },

      legal: {
        terms: 'Terms and conditions',
        privacy: 'Privacy notice',
      },
    },
  },
};
