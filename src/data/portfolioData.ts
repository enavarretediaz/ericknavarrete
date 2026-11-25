const imgDocpath = '/assets/aistudio/01_DocPath_f2335acd.jpeg';
const imgZrsoc = '/assets/aistudio/02_ZRSOC_31dca381.jpeg';
const imgAbbagrow = '/assets/aistudio/03_Abbagrow_a4422247.jpeg';
const imgWebDesign = '/assets/aistudio/04_Web_ca8e3238.jpeg';

export type Lang = 'es' | 'en' | 'ca';
export type Theme = 'light' | 'dark';

export interface BrandLogosConfig {
  mainLogoLightUrl: string;
  mainLogoDarkUrl: string;
}

export interface HeroCardSpecialty {
  id: 'web' | 'uiux' | 'brand';
  index: string;
  label: string;
  title: string;
  description: string;
  deliverables: string[];
  tools: string;
  codeName: string;
}

export interface ProjectCaseItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ServiceCardItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tools: string[];
  deliverables: string;
}

export interface TrajectoryBlockItem {
  index: string;
  years: string;
  tag: string;
  title: string;
  description: string;
  focusLabel: string;
}

export interface PortfolioCopy {
  nav: {
    projects: string;
    services: string;
    trajectory: string;
    zone: string;
    contact: string;
    ctaProposal: string;
    openMenu: string;
    closeMenu: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    copiedFeedback: string;
    specialties: HeroCardSpecialty[];
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    scrollHint: string;
    items: [ProjectCaseItem, ProjectCaseItem, ProjectCaseItem, ProjectCaseItem];
  };
  services: {
    title: string;
    items: [ServiceCardItem, ServiceCardItem, ServiceCardItem];
    macbookLabel: string;
    macbookTabs: string[];
    macbookHeadline: string;
    macbookSub: string;
    macbookBtn: string;
  };
  trajectory: {
    title: string;
    subtitle: string;
    blocks: [TrajectoryBlockItem, TrajectoryBlockItem, TrajectoryBlockItem];
  };
  zone: {
    kicker: string;
    title: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    includesTitle: string;
    includesItems: string[];
    includesFooter: string;
    stepOf: (step: number, total: number) => string;
    backBtn: string;
    nextBtn: string;
    submitBtn: string;
    dataToggle: string;
    dataNotice: string;
    step1: {
      question: string;
      helper: string;
      label: string;
      placeholder: string;
      errorRequired: string;
    };
    step2: {
      question: string;
      helper: string;
      optionPrimary: string;
      optionSecondary: string;
      needLabel: string;
      needPlaceholder: string;
      errorNeedRequired: string;
    };
    step3: {
      question: string;
      helper: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      errorEmailInvalid: string;
    };
    step4: {
      question: string;
      helper: string;
      channels: { id: string; label: string }[];
      channelNote: string;
      privacyLabel: string;
      errorPrivacyRequired: string;
    };
    sentTitle: string;
    sentSubtitle: string;
    openMailBtn: string;
    resetBtn: string;
  };
  footer: {
    line: string;
    backToTop: string;
  };
}

export const CONTACT_INFO = {
  name: 'Erick Navarrete',
  email: 'enavarretediaz@gmail.com',
  whatsappUrl: 'https://wa.me/34672959785',
  behanceUrl: 'https://www.behance.net/enavarrete',
  linkedinUrl: 'https://www.linkedin.com/in/enavarretediaz',
} as const;

export const PORTFOLIO_DATA: Record<Lang, PortfolioCopy> = {
  es: {
    nav: {
      projects: 'Proyectos',
      services: 'Servicios',
      trajectory: 'Trayectoria',
      zone: 'Zona',
      contact: 'Contacto',
      ctaProposal: 'Pide tu propuesta',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      themeLight: 'Cambiar a modo claro',
      themeDark: 'Cambiar a modo oscuro',
    },
    hero: {
      eyebrow: 'OLIVA · GANDÍA · REMOTO',
      headline:
        'Soy Erick. Diseño webs a medida y experiencias UI/UX para hacer crecer marcas y negocios.',
      subtitle:
        'Más de 10 años uniendo diseño gráfico, criterio visual y UI/UX (con foco en UI) para crear páginas web que funcionan y representan bien a tu marca. Hablas directamente conmigo.',
      primaryCta: 'Pide tu propuesta',
      secondaryCta: 'Ver proyectos',
      copiedFeedback: '✓ Copiado',
      specialties: [
        {
          id: 'web',
          index: '01',
          label: 'Web & WordPress',
          title: 'Diseño web profesional a medida',
          description:
            'Páginas web pensadas para crecer con tu negocio, claras desde el primer segundo y sin plantillas vacías.',
          deliverables: ['Webs Corporativas', 'WordPress a Medida', 'Arquitectura Clara'],
          tools: 'WordPress · Elementor Pro · Figma',
          codeName: 'CUSTOM WEB',
        },
        {
          id: 'brand',
          index: '02',
          label: 'Marca & Gráfico',
          title: 'Identidad visual y diseño gráfico',
          description:
            'Logotipos, sistemas gráficos y piezas visuales coherentes con tu web para marcas personales y negocios.',
          deliverables: ['Logotipos', 'Identidad Visual', 'Piezas Gráficas'],
          tools: 'Illustrator · InDesign · Photoshop',
          codeName: 'BRAND DIRECTION',
        },
        {
          id: 'uiux',
          index: '03',
          label: 'UI/UX & Interfaces',
          title: 'Experiencia de usuario e interfaces limpias',
          description:
            'Interfaces limpias, jerarquía visual cuidada y sistemas escalables para que el usuario entienda tu propuesta y actúe.',
          deliverables: ['UI Systems', 'Atomic Design', 'Prototipado Figma'],
          tools: 'Figma · Tokens · Component Libraries',
          codeName: 'UI ARCHITECTURE',
        },
      ],
    },
    projects: {
      kicker: 'PROYECTOS DESTACADOS',
      title: 'Proyectos seleccionados',
      subtitle:
        'Trabajos donde el diseño visual, la interfaz y la estructura web ayudan a comunicar mejor y crecer.',
      scrollHint: 'Desplaza o selecciona un hito',
      items: [
        {
          id: 'docpath',
          index: '01 / 04',
          tag: 'UI & Design System · Suite CCM / CLM',
          title: 'DocPath',
          description:
            'Interfaz y sistema de diseño para una suite de productos de gestión documental y contratos. Enfoque en claridad de interfaz, consistencia visual y escalabilidad.',
          highlights: [
            'Sistema de diseño modular multi-producto',
            'Jerarquía clara para flujos documentales complejos',
            'Librería de componentes escalable en Figma',
          ],
          imageUrl: imgDocpath,
          imageAlt: 'Interfaz y sistema de diseño modular para DocPath',
        },
        {
          id: 'zrsoc',
          index: '02 / 04',
          tag: 'Identidad Visual & Web Design System',
          title: 'ZRSOC',
          description:
            'Sistemas de identidad visual y web design system en Figma con dirección de arte digital para adaptarse a distintos formatos y necesidades de marca.',
          highlights: [
            'Sistemas de identidad visual multiformato',
            'Web Design System en Figma (Atomic Design)',
            'Dirección de arte digital y coherencia visual',
          ],
          imageUrl: imgZrsoc,
          imageAlt: 'Dirección de arte e identidad visual modular para ZRSOC',
        },
        {
          id: 'abbagrow',
          index: '03 / 04',
          tag: 'Campañas & Contenido Visual',
          title: 'Abbagrow',
          description:
            'Piezas visuales, campañas y contenido digital/audiovisual pensados para dar fuerza de marca y comunicar con claridad.',
          highlights: [
            'Piezas gráficas de campaña y soporte digital',
            'Contenido audiovisual orientado a marca',
            'Consistencia visual en todos los canales',
          ],
          imageUrl: imgAbbagrow,
          imageAlt: 'Piezas de marca y contenido visual para Abbagrow',
        },
        {
          id: 'web-design',
          index: '04 / 04',
          tag: 'Arquitectura Visual & WordPress',
          title: 'Diseño web',
          description:
            'Arquitectura visual, diseño UI/UX y webs en WordPress orientadas a que el negocio se entienda rápido, transmita nivel y genere contactos.',
          highlights: [
            'Webs a medida sin plantillas genéricas',
            'WordPress limpio, rápido y fácil de escalar',
            'Estructura orientada a claridad y conversión',
          ],
          imageUrl: imgWebDesign,
          imageAlt: 'Arquitectura web UI/UX modular para clientes',
        },
      ],
    },
    services: {
      title: 'En qué puedo ayudarte',
      items: [
        {
          id: 'web-custom',
          index: '01',
          title: 'Diseño web profesional a medida',
          description:
            'Páginas web pensadas para crecer con tu negocio —incluyendo proyectos de diseñador web WordPress en Oliva y diseño web en Gandía y Oliva— sin plantillas vacías.',
          tools: ['WordPress', 'Elementor Pro', 'Arquitectura Web'],
          deliverables: 'Oliva · Gandía · Remoto',
        },
        {
          id: 'brand-graphic',
          index: '02',
          title: 'Identidad visual, marca y diseño gráfico',
          description:
            'Logotipos, sistemas gráficos y piezas visuales —desde identidad visual para marca personal en Valencia hasta diseño de marca y logotipo en Gandía y diseño gráfico en Oliva, Gandía y La Safor— coherentes con tu web.',
          tools: ['Illustrator', 'InDesign', 'Photoshop'],
          deliverables: 'Oliva · Gandía · La Safor · Valencia',
        },
        {
          id: 'ui-ux',
          index: '03',
          title: 'Diseño orientado a la experiencia de usuario y a interfaces limpias',
          description:
            'Interfaces limpias, jerarquía visual cuidada y recorridos claros para que el usuario entienda tu propuesta y actúe.',
          tools: ['Figma', 'Atomic Design', 'Design Systems'],
          deliverables: 'Producto Digital · Web · SaaS',
        },
      ],
      macbookLabel: 'PREVIEW INTERACTIVA · WEB A MEDIDA',
      macbookTabs: ['Inicio', 'Servicios', 'Contacto'],
      macbookHeadline: 'Tu marca clara desde el primer segundo.',
      macbookSub: 'Estructura rápida, diseño propio y conversión real.',
      macbookBtn: 'Solicitar propuesta',
    },
    trajectory: {
      title: 'Trayectoria',
      subtitle: 'Un recorrido continuo uniendo criterio visual, marca y producto digital.',
      blocks: [
        {
          index: '01',
          years: '2014 — 2020',
          tag: 'FUNDACIÓN VISUAL',
          title: '+10 años de trayectoria',
          description:
            'Empecé construyendo bases sólidas en diseño gráfico, identidad y dirección visual, y fui evolucionando hacia interfaces UI/UX y diseño web.',
          focusLabel: 'Identidad · Editorial · Dirección Visual',
        },
        {
          index: '02',
          years: '2020 — 2024',
          tag: 'ESCALA DIGITAL & UI',
          title: 'De la estética al crecimiento del negocio',
          description:
            'Hoy enfoco mi trabajo en soluciones web y visuales que ayuden a marcas y negocios a verse mejor, diferenciarse y captar clientes.',
          focusLabel: 'Design Systems · UI/UX · WordPress',
        },
        {
          index: '03',
          years: 'ACTUALIDAD',
          tag: 'COLABORACIÓN DIRECTA',
          title: 'Disponible para proyectos y colaboraciones',
          description:
            'Trabajo en Oliva, Gandía, La Safor, Valencia y en remoto; abierto a proyectos de marcas y negocios y también a propuestas de equipo.',
          focusLabel: 'Oliva · Gandía · La Safor · Valencia · Remoto',
        },
      ],
    },
    zone: {
      kicker: 'OLIVA · GANDÍA · LA SAFOR · VALENCIA · REMOTO',
      title: 'Diseño web y diseño gráfico en Oliva, Gandía, La Safor y Valencia',
      text: 'Trabajo con marcas, profesionales y negocios locales que buscan destacar con una web rápida, clara y bien diseñada. Si necesitas un diseñador web en Oliva, un diseñador web en Gandía o un diseñador gráfico en La Safor o Valencia, hablas directamente conmigo desde el primer minuto, sin intermediarios ni plantillas genéricas.',
      primaryCta: 'Pedir presupuesto web',
      secondaryCta: 'Ver proyectos',
      highlights: ['Trato directo 1 a 1', 'Sin plantillas genéricas', 'Enfoque local y remoto'],
    },
    contact: {
      eyebrow: 'Propuesta directa · Sin compromiso',
      title: '¿Hablamos de tu proyecto?',
      subtitle:
        'Tanto si buscas un diseñador web o diseñador gráfico en Oliva, Gandía, La Safor o Valencia como si necesitas un diseñador UX/UI freelance o una propuesta de equipo, cuéntame tu caso y te respondo directo.',
      includesTitle: 'QUÉ INCLUYE',
      includesItems: [
        'Revisión inicial de tu web o identidad de marca actual.',
        'Enfoque claro adaptado a tu negocio en Oliva, Gandía, Valencia o remoto.',
        'Propuesta económica y plazos detallados sin intermediarios.',
      ],
      includesFooter: 'Tardas un minuto · Sin intermediarios · Respuesta directa',
      stepOf: (step, total) => `Paso ${step} de ${total}`,
      backBtn: 'Atrás',
      nextBtn: 'Siguiente',
      submitBtn: 'Enviar solicitud',
      dataToggle: 'Cómo tratamos tus datos',
      dataNotice:
        'Responsable: Erick Navarrete (enavarretediaz@gmail.com). Uso exclusivo para responder a tu consulta y preparar tu propuesta. Sin cesión de datos a terceros.',
      step1: {
        question: '¿Cómo te llamas?',
        helper: 'Son cuatro preguntas. Tardas menos de un minuto.',
        label: 'Nombre',
        placeholder: 'Ej. Laura Martínez',
        errorRequired: 'Por favor, dime tu nombre para continuar.',
      },
      step2: {
        question: '¿Qué tipo de proyecto tienes en mente?',
        helper: 'Elige una opción y cuéntame brevemente qué necesitas.',
        optionPrimary: 'Proyecto web / marca',
        optionSecondary: 'Propuesta de equipo / colaboración',
        needLabel: 'Tu proyecto o necesidad',
        needPlaceholder: 'A qué te dedicas y qué te gustaría conseguir. Con dos líneas basta.',
        errorNeedRequired: 'Cuéntame brevemente qué necesitas para preparar tu respuesta.',
      },
      step3: {
        question: '¿Dónde te localizo?',
        helper: 'Te responderé directamente sin intermediarios.',
        emailLabel: 'Email',
        emailPlaceholder: 'nombre@tunegocio.com',
        phoneLabel: 'Teléfono (opcional)',
        phonePlaceholder: '+34 600 00 00 00',
        errorEmailInvalid: 'Introduce un email válido para poder responderte.',
      },
      step4: {
        question: '¿Cómo prefieres que te conteste?',
        helper: 'Último paso antes de enviar tu consulta.',
        channels: [
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'email', label: 'Email' },
          { id: 'call', label: 'Llamada' },
          { id: 'instagram', label: 'Instagram' },
        ],
        channelNote: '(Si no marcas ninguna, te respondo por email.)',
        privacyLabel: 'Acepto que uses estos datos únicamente para responder a mi solicitud.',
        errorPrivacyRequired: 'Marca la casilla para confirmar el envío de tu consulta.',
      },
      sentTitle: '¡Solicitud lista para enviar!',
      sentSubtitle:
        'Pulsa abajo para abrir tu gestor de correo con todos los datos listos, o escríbeme directo por WhatsApp.',
      openMailBtn: 'Enviar por email ahora ↗',
      resetBtn: 'Volver a editar',
    },
    footer: {
      line: 'Erick Navarrete · Diseñador gráfico, web y UX/UI en Oliva, Gandía y Valencia · © 2026',
      backToTop: 'Subir',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      services: 'Services',
      trajectory: 'Trajectory',
      zone: 'Location',
      contact: 'Contact',
      ctaProposal: 'Request a proposal',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      themeLight: 'Switch to light mode',
      themeDark: 'Switch to dark mode',
    },
    hero: {
      eyebrow: 'OLIVA · GANDIA · REMOTE',
      headline:
        "I'm Erick. I design custom websites and UI/UX experiences to help brands and businesses grow.",
      subtitle:
        'Over 10 years combining graphic design, visual craft, and UI/UX (with a strong UI focus) to build websites that work and represent your brand properly. You speak directly with me.',
      primaryCta: 'Request a proposal',
      secondaryCta: 'View projects',
      copiedFeedback: '✓ Copied',
      specialties: [
        {
          id: 'web',
          index: '01',
          label: 'Web & WordPress',
          title: 'Custom professional web design',
          description:
            'Websites built to grow with your business, clear from the first second and with zero empty templates.',
          deliverables: ['Business Websites', 'Custom WordPress', 'Clear Architecture'],
          tools: 'WordPress · Elementor Pro · Figma',
          codeName: 'CUSTOM WEB',
        },
        {
          id: 'brand',
          index: '02',
          label: 'Brand & Graphic',
          title: 'Visual identity & graphic design',
          description:
            'Logotypes, graphic systems, and visual assets aligned with your website for personal brands and businesses.',
          deliverables: ['Logotypes', 'Visual Identity', 'Graphic Assets'],
          tools: 'Illustrator · InDesign · Photoshop',
          codeName: 'BRAND DIRECTION',
        },
        {
          id: 'uiux',
          index: '03',
          label: 'UI/UX & Interfaces',
          title: 'User experience & clean interface design',
          description:
            'Clean interfaces, refined visual hierarchy, and scalable design systems so visitors understand your offer and act.',
          deliverables: ['UI Systems', 'Atomic Design', 'Figma Prototyping'],
          tools: 'Figma · Tokens · Component Libraries',
          codeName: 'UI ARCHITECTURE',
        },
      ],
    },
    projects: {
      kicker: 'FEATURED PROJECTS',
      title: 'Selected projects',
      subtitle:
        'Work where visual design, interface clarity, and web structure help brands communicate better and grow.',
      scrollHint: 'Scroll or select a milestone',
      items: [
        {
          id: 'docpath',
          index: '01 / 04',
          tag: 'UI & Design System · CCM / CLM Suite',
          title: 'DocPath',
          description:
            'Interface and design system for an enterprise document management and contracts product suite. Focused on interface clarity, visual consistency, and scalability.',
          highlights: [
            'Modular multi-product design system',
            'Clear hierarchy for complex document workflows',
            'Scalable Figma component library',
          ],
          imageUrl: imgDocpath,
          imageAlt: 'Modular interface and design system for DocPath',
        },
        {
          id: 'zrsoc',
          index: '02 / 04',
          tag: 'Visual Identity & Web Design System',
          title: 'ZRSOC',
          description:
            'Visual identity systems and web design system in Figma with digital art direction built to adapt across formats and brand needs.',
          highlights: [
            'Multi-format visual identity systems',
            'Web Design System in Figma (Atomic Design)',
            'Digital art direction and brand consistency',
          ],
          imageUrl: imgZrsoc,
          imageAlt: 'Digital art direction and modular visual identity for ZRSOC',
        },
        {
          id: 'abbagrow',
          index: '03 / 04',
          tag: 'Campaigns & Visual Content',
          title: 'Abbagrow',
          description:
            'Visual assets, campaigns, and digital/audiovisual content designed to strengthen brand presence and communicate with clarity.',
          highlights: [
            'Campaign visuals and digital collateral',
            'Brand-focused audiovisual content',
            'Visual consistency across channels',
          ],
          imageUrl: imgAbbagrow,
          imageAlt: 'Brand stationery and visual assets for Abbagrow',
        },
        {
          id: 'web-design',
          index: '04 / 04',
          tag: 'Visual Architecture & WordPress',
          title: 'Web Design',
          description:
            'Visual architecture, UI/UX design, and WordPress websites built so your business is understood fast, projects quality, and generates leads.',
          highlights: [
            'Bespoke websites with zero generic templates',
            'Clean, fast, scalable WordPress builds',
            'Structure built for clarity and conversion',
          ],
          imageUrl: imgWebDesign,
          imageAlt: 'Modular web UI/UX architecture for clients',
        },
      ],
    },
    services: {
      title: 'How I can help you',
      items: [
        {
          id: 'web-custom',
          index: '01',
          title: 'Custom professional web design',
          description:
            'Websites built to grow with your business — including custom WordPress web design in Oliva and Gandia — with zero empty templates.',
          tools: ['WordPress', 'Elementor Pro', 'Web Architecture'],
          deliverables: 'Oliva · Gandia · Remote',
        },
        {
          id: 'brand-graphic',
          index: '02',
          title: 'Visual Identity, Brand & Graphic Design',
          description:
            'Logotypes, graphic systems, and visual assets — from personal brand identity in Valencia to brand design in Gandia, Oliva, and La Safor — aligned with your website.',
          tools: ['Illustrator', 'InDesign', 'Photoshop'],
          deliverables: 'Oliva · Gandia · La Safor · Valencia',
        },
        {
          id: 'ui-ux',
          index: '03',
          title: 'User experience & clean interface design',
          description:
            'Clean interfaces, refined visual hierarchy, and clear user journeys so visitors understand your offer and take action.',
          tools: ['Figma', 'Atomic Design', 'Design Systems'],
          deliverables: 'Digital Product · Web · SaaS',
        },
      ],
      macbookLabel: 'INTERACTIVE PREVIEW · CUSTOM WEB',
      macbookTabs: ['Home', 'Services', 'Contact'],
      macbookHeadline: 'Your brand, clear from second one.',
      macbookSub: 'Fast structure, bespoke design, real conversion.',
      macbookBtn: 'Request proposal',
    },
    trajectory: {
      title: 'Trajectory',
      subtitle: 'A continuous journey connecting visual craft, brand identity, and digital product.',
      blocks: [
        {
          index: '01',
          years: '2014 — 2020',
          tag: 'VISUAL FOUNDATION',
          title: '+10 years of experience',
          description:
            'I started by building strong foundations in graphic design, brand identity, and visual direction, evolving into UI/UX interfaces and web design.',
          focusLabel: 'Identity · Editorial · Visual Direction',
        },
        {
          index: '02',
          years: '2020 — 2024',
          tag: 'DIGITAL & UI SCALE',
          title: 'From aesthetics to business growth',
          description:
            'Today I focus on web and visual solutions that help brands and businesses look sharper, stand out, and win clients.',
          focusLabel: 'Design Systems · UI/UX · WordPress',
        },
        {
          index: '03',
          years: 'PRESENT',
          tag: 'DIRECT COLLABORATION',
          title: 'Available for projects & collaborations',
          description:
            'Working across Oliva, Gandia, La Safor, Valencia, and remotely; open to brand/business projects as well as team collaborations.',
          focusLabel: 'Oliva · Gandia · La Safor · Valencia · Remote',
        },
      ],
    },
    zone: {
      kicker: 'OLIVA · GANDIA · LA SAFOR · VALENCIA · REMOTE',
      title: 'Web design & graphic design in Oliva, Gandia, La Safor & Valencia',
      text: 'I work with brands, professionals, and local businesses looking to stand out with a fast, clear, well-crafted website. Whether you need a web designer in Oliva or Gandia or a graphic designer in La Safor or Valencia, you speak directly with me from day one — no middlemen, no generic templates.',
      primaryCta: 'Request a web quote',
      secondaryCta: 'View projects',
      highlights: ['Direct 1-on-1 collaboration', 'Zero generic templates', 'Local & remote'],
    },
    contact: {
      eyebrow: 'Direct proposal · No obligation',
      title: 'Shall we talk about your project?',
      subtitle:
        'Whether you are looking for a web or graphic designer in Oliva, Gandia, La Safor, or Valencia, or need a freelance UX/UI designer or team collaboration, tell me about your case and I will reply directly.',
      includesTitle: 'WHAT IS INCLUDED',
      includesItems: [
        'Initial review of your current website or brand identity.',
        'Clear approach tailored to your business in Oliva, Gandia, Valencia, or remote.',
        'Detailed quote and timeline with zero middlemen.',
      ],
      includesFooter: 'Takes one minute · No middlemen · Direct reply',
      stepOf: (step, total) => `Step ${step} of ${total}`,
      backBtn: 'Back',
      nextBtn: 'Next',
      submitBtn: 'Send request',
      dataToggle: 'How we handle your data',
      dataNotice:
        'Controller: Erick Navarrete (enavarretediaz@gmail.com). Used solely to reply to your inquiry and prepare your proposal. No third-party sharing.',
      step1: {
        question: "What's your name?",
        helper: 'Four quick questions. Takes less than a minute.',
        label: 'Name',
        placeholder: 'e.g. Laura Martínez',
        errorRequired: 'Please enter your name to continue.',
      },
      step2: {
        question: 'What type of project do you have in mind?',
        helper: 'Choose an option and tell me briefly what you need.',
        optionPrimary: 'Web / brand project',
        optionSecondary: 'Team role / collaboration',
        needLabel: 'Your project or need',
        needPlaceholder: 'What you do and what you want to achieve. Two lines are enough.',
        errorNeedRequired: 'Briefly share what you need so I can prepare a useful reply.',
      },
      step3: {
        question: 'Where can I reach you?',
        helper: 'I will reply directly with no middlemen.',
        emailLabel: 'Email',
        emailPlaceholder: 'name@yourbusiness.com',
        phoneLabel: 'Phone (optional)',
        phonePlaceholder: '+34 600 00 00 00',
        errorEmailInvalid: 'Please enter a valid email address.',
      },
      step4: {
        question: 'How would you prefer me to reply?',
        helper: 'Final step before sending your inquiry.',
        channels: [
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'email', label: 'Email' },
          { id: 'call', label: 'Call' },
          { id: 'instagram', label: 'Instagram' },
        ],
        channelNote: '(If none is selected, I will reply by email.)',
        privacyLabel: 'I agree that you use these details solely to reply to my inquiry.',
        errorPrivacyRequired: 'Please check the box to confirm your inquiry.',
      },
      sentTitle: 'Inquiry ready to send!',
      sentSubtitle:
        'Click below to open your email client with everything pre-filled, or message me directly on WhatsApp.',
      openMailBtn: 'Send via email now ↗',
      resetBtn: 'Edit inquiry',
    },
    footer: {
      line: 'Erick Navarrete · Graphic, Web & UX/UI Designer in Oliva, Gandia & Valencia · © 2026',
      backToTop: 'Top',
    },
  },
  ca: {
    nav: {
      projects: 'Projectes',
      services: 'Serveis',
      trajectory: 'Trajectòria',
      zone: 'Zona',
      contact: 'Contacte',
      ctaProposal: 'Demana la teua proposta',
      openMenu: 'Obrir menú',
      closeMenu: 'Tancar menú',
      themeLight: 'Canviar a mode clar',
      themeDark: 'Canviar a mode fosc',
    },
    hero: {
      eyebrow: 'OLIVA · GANDIA · REMOT',
      headline:
        'Soc Erick. Dissenye webs a mida i experiències UI/UX per a fer créixer marques i negocis.',
      subtitle:
        'Més de 10 anys unint disseny gràfic, criteri visual i UI/UX (amb focus en UI) per a crear pàgines web que funcionen i representen bé la teua marca. Parles directament amb mi.',
      primaryCta: 'Demana la teua proposta',
      secondaryCta: 'Veure projectes',
      copiedFeedback: '✓ Copiat',
      specialties: [
        {
          id: 'web',
          index: '01',
          label: 'Web & WordPress',
          title: 'Disseny web professional a mida',
          description:
            'Pàgines web pensades per a créixer amb el teu negoci, clares des del primer segon i sense plantilles buides.',
          deliverables: ['Webs Corporatives', 'WordPress a Mida', 'Arquitectura Clara'],
          tools: 'WordPress · Elementor Pro · Figma',
          codeName: 'CUSTOM WEB',
        },
        {
          id: 'brand',
          index: '02',
          label: 'Marca & Gràfic',
          title: 'Identitat visual i disseny gràfic',
          description:
            'Logotips, sistemes gràfics i peces visuals coherents amb la teua web per a marques personals i negocis.',
          deliverables: ['Logotips', 'Identitat Visual', 'Peces Gràfiques'],
          tools: 'Illustrator · InDesign · Photoshop',
          codeName: 'BRAND DIRECTION',
        },
        {
          id: 'uiux',
          index: '03',
          label: 'UI/UX & Interfícies',
          title: 'Experiència d’usuari i interfícies netes',
          description:
            'Interfícies netes, jerarquia visual cuidada i sistemes escalables perquè l’usuari entenga la teua proposta i actue.',
          deliverables: ['UI Systems', 'Atomic Design', 'Prototipatge Figma'],
          tools: 'Figma · Tokens · Component Libraries',
          codeName: 'UI ARCHITECTURE',
        },
      ],
    },
    projects: {
      kicker: 'PROJECTES DESTACATS',
      title: 'Projectes seleccionats',
      subtitle:
        'Treballs on el disseny visual, la interfície i l’estructura web ajuden a comunicar millor i créixer.',
      scrollHint: 'Desplaça o selecciona un fita',
      items: [
        {
          id: 'docpath',
          index: '01 / 04',
          tag: 'UI & Design System · Suite CCM / CLM',
          title: 'DocPath',
          description:
            'Interfície i sistema de disseny per a una suite de productes de gestió documental i contractes. Enfocament en claredat d’interfície, consistència visual i escalabilitat.',
          highlights: [
            'Sistema de disseny modular multiproducte',
            'Jerarquia clara per a fluxos documentals complexos',
            'Llibreria de components escalable en Figma',
          ],
          imageUrl: imgDocpath,
          imageAlt: 'Interfície i sistema de disseny modular per a DocPath',
        },
        {
          id: 'zrsoc',
          index: '02 / 04',
          tag: 'Identitat Visual & Web Design System',
          title: 'ZRSOC',
          description:
            'Sistemes d’identitat visual i web design system en Figma amb direcció d’art digital per a adaptar-se a diferents formats i necessitats de marca.',
          highlights: [
            'Sistemes d’identitat visual multiformat',
            'Web Design System en Figma (Atomic Design)',
            'Direcció d’art digital i coherència visual',
          ],
          imageUrl: imgZrsoc,
          imageAlt: 'Direcció d’art i identitat visual modular per a ZRSOC',
        },
        {
          id: 'abbagrow',
          index: '03 / 04',
          tag: 'Campanyes & Contingut Visual',
          title: 'Abbagrow',
          description:
            'Peces visuals, campanyes i contingut digital/audiovisual pensats per a donar força de marca i comunicar amb claredat.',
          highlights: [
            'Peces gràfiques de campanya i suport digital',
            'Contingut audiovisual orientat a marca',
            'Consistència visual en tots els canals',
          ],
          imageUrl: imgAbbagrow,
          imageAlt: 'Peces de marca i contingut visual per a Abbagrow',
        },
        {
          id: 'web-design',
          index: '04 / 04',
          tag: 'Arquitectura Visual & WordPress',
          title: 'Disseny web',
          description:
            'Arquitectura visual, disseny UI/UX i webs en WordPress orientades al fet que el negoci s’entenga ràpid, transmeta nivell i genere contactes.',
          highlights: [
            'Webs a mida sense plantilles genèriques',
            'WordPress net, ràpid i fàcil d’escalar',
            'Estructura orientada a claredat i conversió',
          ],
          imageUrl: imgWebDesign,
          imageAlt: 'Arquitectura web UI/UX modular per a clients',
        },
      ],
    },
    services: {
      title: 'En què puc ajudar-te',
      items: [
        {
          id: 'web-custom',
          index: '01',
          title: 'Disseny web professional a mida',
          description:
            'Pàgines web pensades per a créixer amb el teu negoci —incloent projectes de dissenyador web WordPress a Oliva i disseny web a Gandia i Oliva— sense plantilles buides.',
          tools: ['WordPress', 'Elementor Pro', 'Arquitectura Web'],
          deliverables: 'Oliva · Gandia · Remot',
        },
        {
          id: 'brand-graphic',
          index: '02',
          title: 'Identitat visual, marca i disseny gràfic',
          description:
            'Logotips, sistemes gràfics i peces visuals —des d’identitat visual per a marca personal a València fins a disseny de marca i logotip a Gandia i disseny gràfic a Oliva, Gandia i La Safor— coherents amb la teua web.',
          tools: ['Illustrator', 'InDesign', 'Photoshop'],
          deliverables: 'Oliva · Gandia · La Safor · València',
        },
        {
          id: 'ui-ux',
          index: '03',
          title: 'Disseny orientat a l’experiència d’usuari i a interfícies netes',
          description:
            'Interfícies netes, jerarquia visual cuidada i recorreguts clars perquè l’usuari entenga la teua proposta i actue.',
          tools: ['Figma', 'Atomic Design', 'Design Systems'],
          deliverables: 'Producte Digital · Web · SaaS',
        },
      ],
      macbookLabel: 'VISTA PRÈVIA INTERACTIVA · WEB A MIDA',
      macbookTabs: ['Inici', 'Serveis', 'Contacte'],
      macbookHeadline: 'La teua marca clara des del primer segon.',
      macbookSub: 'Estructura ràpida, disseny propi i conversió real.',
      macbookBtn: 'Sol·licitar proposta',
    },
    trajectory: {
      title: 'Trajectòria',
      subtitle: 'Un recorregut continu unint criteri visual, marca i producte digital.',
      blocks: [
        {
          index: '01',
          years: '2014 — 2020',
          tag: 'FONAMENT VISUAL',
          title: '+10 anys de trajectòria',
          description:
            'Vaig començar construint bases sòlides en disseny gràfic, identitat i direcció visual, i vaig anar evolucionant cap a interfícies UI/UX i disseny web.',
          focusLabel: 'Identitat · Editorial · Direcció Visual',
        },
        {
          index: '02',
          years: '2020 — 2024',
          tag: 'ESCALA DIGITAL & UI',
          title: 'De l’estètica al creixement del negoci',
          description:
            'Hui enfoque el meu treball en solucions web i visuals que ajuden marques i negocis a veure’s millor, diferenciar-se i captar clients.',
          focusLabel: 'Design Systems · UI/UX · WordPress',
        },
        {
          index: '03',
          years: 'ACTUALITAT',
          tag: 'COL·LABORACIÓ DIRECTA',
          title: 'Disponible per a projectes i col·laboracions',
          description:
            'Treballe a Oliva, Gandia, La Safor, València i en remot; obert a projectes de marques i negocis i també a propostes d’equip.',
          focusLabel: 'Oliva · Gandia · La Safor · València · Remot',
        },
      ],
    },
    zone: {
      kicker: 'OLIVA · GANDIA · LA SAFOR · VALÈNCIA · REMOT',
      title: 'Disseny web i disseny gràfic a Oliva, Gandia, La Safor i València',
      text: 'Treballe amb marques, professionals i negocis locals que busquen destacar amb una web ràpida, clara i ben dissenyada. Si necessites un dissenyador web a Oliva, un dissenyador web a Gandia o un dissenyador gràfic a La Safor o València, parles directament amb mi des del primer minut, sense intermediaris ni plantilles genèriques.',
      primaryCta: 'Demanar pressupost web',
      secondaryCta: 'Veure projectes',
      highlights: ['Tracte directe 1 a 1', 'Sense plantilles genèriques', 'Enfocament local i remot'],
    },
    contact: {
      eyebrow: 'Proposta directa · Sense compromís',
      title: 'Parlem del teu projecte?',
      subtitle:
        'Tant si busques un dissenyador web o dissenyador gràfic a Oliva, Gandia, La Safor o València com si necessites un dissenyador UX/UI freelance o una proposta d’equip, conta’m el teu cas i et responga directe.',
      includesTitle: 'QUÈ INCLOU',
      includesItems: [
        'Revisió inicial de la teua web o identitat de marca actual.',
        'Enfocament clar adaptat al teu negoci a Oliva, Gandia, València o remot.',
        'Proposta econòmica i terminis detallats sense intermediaris.',
      ],
      includesFooter: 'Tardes un minut · Sense intermediaris · Resposta directa',
      stepOf: (step, total) => `Pas ${step} de ${total}`,
      backBtn: 'Arrere',
      nextBtn: 'Següent',
      submitBtn: 'Enviar sol·licitud',
      dataToggle: 'Com tractem les teues dades',
      dataNotice:
        'Responsable: Erick Navarrete (enavarretediaz@gmail.com). Ús exclusiu per a respondre a la teua consulta i preparar la teua proposta. Sense cessió de dades a tercers.',
      step1: {
        question: 'Com et dius?',
        helper: 'Són quatre preguntes. Tardes menys d’un minut.',
        label: 'Nom',
        placeholder: 'Ex. Laura Martínez',
        errorRequired: 'Per favor, digues-me el teu nom per a continuar.',
      },
      step2: {
        question: 'Quin tipus de projecte tens al cap?',
        helper: 'Tria una opció i conta’m breument què necessites.',
        optionPrimary: 'Projecte web / marca',
        optionSecondary: 'Proposta d’equip / col·laboració',
        needLabel: 'El teu projecte o necessitat',
        needPlaceholder: 'A què et dediques i què t’agradaria aconseguir. Amb dues línies n’hi ha prou.',
        errorNeedRequired: 'Conta’m breument què necessites per a preparar la resposta.',
      },
      step3: {
        question: 'On et localitze?',
        helper: 'Et respondré directament sense intermediaris.',
        emailLabel: 'Email',
        emailPlaceholder: 'nom@elteunegoci.com',
        phoneLabel: 'Telèfon (opcional)',
        phonePlaceholder: '+34 600 00 00 00',
        errorEmailInvalid: 'Introdueix un email vàlid per a poder respondre’t.',
      },
      step4: {
        question: 'Com preferixes que et conteste?',
        helper: 'Últim pas abans d’enviar la teua consulta.',
        channels: [
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'email', label: 'Email' },
          { id: 'call', label: 'Telefonada' },
          { id: 'instagram', label: 'Instagram' },
        ],
        channelNote: '(Si no en marques cap, et responga per email.)',
        privacyLabel: 'Accepte que uses aquestes dades únicament per a respondre a la meua sol·licitud.',
        errorPrivacyRequired: 'Marca la casella per a confirmar l’enviament de la consulta.',
      },
      sentTitle: 'Sol·licitud llesta per a enviar!',
      sentSubtitle:
        'Prem avall per a obrir el teu gestor de correu amb totes les dades llestes, o escriu-me directe per WhatsApp.',
      openMailBtn: 'Enviar per email ara ↗',
      resetBtn: 'Tornar a editar',
    },
    footer: {
      line: 'Erick Navarrete · Dissenyador gràfic, web i UX/UI a Oliva, Gandia i València · © 2026',
      backToTop: 'Pujar',
    },
  },
};
