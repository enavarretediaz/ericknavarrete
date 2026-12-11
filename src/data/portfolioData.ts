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
    sendingBtn: string;
    submitError: string;
    openMailBtn: string;
    openWhatsappBtn: string;
    resetBtn: string;
  };
  footer: {
    line: string;
    backToTop: string;
  };
}

export const CONTACT_INFO = {
  name: 'Erick Navarrete',
  legalName: 'Enrique Navarrete Díaz',
  nif: 'Z3620217E',
  location: 'Oliva, Valencia',
  email: 'enavarretediaz@gmail.com',
  publicEmail: 'info@ericknavarrete.com',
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
      eyebrow: 'DISEÑO WEB · UI/UX · MARCA',
      headline: 'Soy Erick. Diseño webs a medida y experiencias de usuario claras para tu negocio.',
      subtitle:
        '+10 años uniendo diseño gráfico y UI/UX para crear webs rápidas que explican bien lo que haces. Hablas directamente conmigo.',
      primaryCta: 'Pide tu propuesta',
      secondaryCta: 'Ver proyectos',
      copiedFeedback: '✓ Copiado',
      specialties: [
        {
          id: 'web',
          index: '01',
          label: 'Web & WordPress',
          title: 'Diseño web a medida',
          description:
            'Páginas web rápidas y claras desde el primer segundo, pensadas para crecer con tu negocio.',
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
            'Logotipos, sistemas gráficos y piezas visuales coherentes con tu web.',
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
            'Interfaces limpias, jerarquía visual cuidada y sistemas escalables en Figma.',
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
        'Trabajos donde diseño visual, interfaz y estructura web ordenan el mensaje.',
      scrollHint: 'Desplaza o elige un proyecto',
      items: [
        {
          id: 'docpath',
          index: '01 / 04',
          tag: 'UI & Design System · Suite CCM / CLM',
          title: 'DocPath',
          description:
            'Interfaz y sistema de diseño para una suite empresarial de gestión documental y contratos.',
          highlights: [
            'Sistema modular multi-producto',
            'Jerarquía clara para flujos complejos',
            'Librería escalable en Figma',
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
            'Identidad visual, dirección de arte y Web Design System en Figma bajo Atomic Design.',
          highlights: [
            'Identidad visual multiformato',
            'Web Design System en Figma (Atomic Design)',
            'Coherencia visual entre web y piezas',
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
            'Piezas gráficas, campañas y contenido audiovisual pensados para comunicar con fuerza de marca.',
          highlights: [
            'Piezas de campaña y soporte digital',
            'Contenido audiovisual de marca',
            'Unidad visual en todos los canales',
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
            'Arquitectura visual, UI/UX y WordPress para que tu negocio se entienda rápido y genere contactos.',
          highlights: [
            'Diseño 100 % propio y a medida',
            'WordPress rápido y fácil de escalar',
            'Enfoque en claridad y conversión',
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
          title: 'Diseño web a medida',
          description:
            'Webs corporativas y landings en WordPress pensadas para cargar rápido, explicar bien tu servicio y crecer con tu negocio.',
          tools: ['WordPress', 'Elementor Pro', 'Arquitectura Web'],
          deliverables: 'Web Corporativa · WordPress · Landings',
        },
        {
          id: 'brand-graphic',
          index: '02',
          title: 'Identidad visual y diseño gráfico',
          description:
            'Logotipos, sistemas de marca y piezas digitales o impresas para que tu negocio se vea sólido dentro y fuera de la web.',
          tools: ['Illustrator', 'InDesign', 'Photoshop'],
          deliverables: 'Logotipo · Identidad · Editorial',
        },
        {
          id: 'ui-ux',
          index: '03',
          title: 'Diseño UI/UX e interfaces limpias',
          description:
            'Interfaces claras, jerarquía visual cuidada y sistemas escalables para producto digital, SaaS o plataformas web.',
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
      subtitle: 'Tres etapas conectando diseño gráfico, producto digital y sistemas.',
      blocks: [
        {
          index: '01',
          years: '2014 — 2020',
          tag: 'ETAPA 01 · BASE GRÁFICA',
          title: 'Identidad, editorial y campañas',
          description:
            'Enfoque: sistemas de marca, diseño editorial y campañas en instituciones y agencias. Aporte: criterio gráfico y coherencia en cada pieza.',
          focusLabel: 'Rol: Graphic Designer · Identidad · Editorial',
        },
        {
          index: '02',
          years: '2020 — 2024',
          tag: 'ETAPA 02 · PRODUCTO Y WEB',
          title: 'Interfaces digitales y webs a medida',
          description:
            'Enfoque: paso a producto digital, startups y webs en WordPress. Aporte: jerarquía visual y experiencias pensadas para facilitar el contacto.',
          focusLabel: 'Rol: UI & Web Designer · Startups · WordPress',
        },
        {
          index: '03',
          years: '2024 — ACTUALIDAD',
          tag: 'ETAPA 03 · SISTEMAS E IA',
          title: 'Design Systems e IA aplicada',
          description:
            'Enfoque: arquitectura de componentes en Figma y producción visual asistida por IA. Aporte actual: consistencia y velocidad para equipos SaaS y marcas.',
          focusLabel: 'Aporte actual: Design Systems · Figma · Flujos IA',
        },
      ],
    },
    zone: {
      kicker: 'OLIVA · GANDÍA · LA SAFOR · VALENCIA · REMOTO',
      title: 'Trabajo cerca de ti o en remoto',
      text: 'Colaboro con negocios locales de Oliva, Gandía, La Safor y Valencia, y también con equipos en remoto. Diseñamos a medida desde cero y hablas conmigo durante todo el proceso.',
      primaryCta: 'Pedir presupuesto web',
      secondaryCta: 'Ver proyectos',
      highlights: ['Oliva, Gandía y Valencia', '100 % remoto disponible', 'Contacto directo'],
    },
    contact: {
      eyebrow: 'Propuesta directa',
      title: '¿Hablamos de tu proyecto?',
      subtitle:
        'Cuéntame qué necesitas para tu web, marca o equipo y te respondo directo con los siguientes pasos.',
      includesTitle: 'Qué incluye',
      includesItems: [
        'Revisión inicial de tu web o marca actual',
        'Enfoque práctico adaptado a tu negocio',
        'Presupuesto y plazos claros',
      ],
      includesFooter: 'Menos de un minuto · Respuesta directa',
      stepOf: (step, total) => `Paso ${step} de ${total}`,
      backBtn: 'Atrás',
      nextBtn: 'Siguiente',
      submitBtn: 'Enviar solicitud',
      dataToggle: 'Cómo tratamos tus datos',
      dataNotice:
        'Protección de datos. Responsable: Enrique Navarrete (Erick) / Z3620217E. Finalidad: atender tu consulta, responder a tu solicitud y elaborar, en su caso, un presupuesto. Legitimación: tu consentimiento al enviar el formulario. Destinatarios: no se ceden datos a terceros salvo obligación legal. Derechos: puedes ejercer los derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad escribiendo a info@ericknavarrete.com. Más información en la Política de Privacidad.',
      step1: {
        question: '¿Cómo te llamas?',
        helper: 'Cuatro preguntas rápidas.',
        label: 'Nombre',
        placeholder: 'Ej. Laura Martínez',
        errorRequired: 'Dime tu nombre para continuar.',
      },
      step2: {
        question: '¿Qué tienes en mente?',
        helper: 'Elige una opción y resúmelo en dos líneas.',
        optionPrimary: 'Proyecto web / marca',
        optionSecondary: 'Equipo / colaboración',
        needLabel: 'Tu proyecto o necesidad',
        needPlaceholder: 'A qué te dedicas y qué quieres conseguir.',
        errorNeedRequired: 'Cuéntame brevemente qué necesitas para responderte mejor.',
      },
      step3: {
        question: '¿Dónde te respondo?',
        helper: 'Te contesto directamente a tu correo.',
        emailLabel: 'Email',
        emailPlaceholder: 'nombre@tunegocio.com',
        phoneLabel: 'Teléfono (opcional)',
        phonePlaceholder: '+34 600 00 00 00',
        errorEmailInvalid: 'Introduce un email válido.',
      },
      step4: {
        question: '¿Cómo prefieres que te escriba?',
        helper: 'Último paso.',
        channels: [
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'email', label: 'Email' },
          { id: 'call', label: 'Llamada' },
          { id: 'instagram', label: 'Instagram' },
        ],
        channelNote: '(Si no marcas ninguno, te escribo por email.)',
        privacyLabel: 'He leído y acepto la Política de Privacidad',
        errorPrivacyRequired: 'Marca la Política de Privacidad para continuar.',
      },
      sentTitle: '¡Consulta enviada!',
      sentSubtitle:
        'Ya tengo tu mensaje en mi correo y te responderé pronto. Si quieres agilizarlo, escríbeme por WhatsApp.',
      sendingBtn: 'Enviando...',
      submitError:
        'No se pudo enviar ahora mismo. Puedes reintentar o escribirme por email o WhatsApp.',
      openMailBtn: 'Abrir en email ↗',
      openWhatsappBtn: 'Escribir por WhatsApp ↗',
      resetBtn: 'Enviar otra consulta',
    },
    footer: {
      line: 'Erick Navarrete · Diseño Web, Gráfico y UI/UX · Oliva, Valencia · © 2026',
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
      eyebrow: 'WEB DESIGN · UI/UX · BRAND',
      headline: "I'm Erick. I design custom websites and clear user experiences for your business.",
      subtitle:
        '10+ years combining graphic craft and UI/UX to build fast websites that communicate clearly. Direct collaboration with me.',
      primaryCta: 'Request a proposal',
      secondaryCta: 'View projects',
      copiedFeedback: '✓ Copied',
      specialties: [
        {
          id: 'web',
          index: '01',
          label: 'Web & WordPress',
          title: 'Custom web design',
          description:
            'Fast websites built to grow with your business, clear from second one.',
          deliverables: ['Business Websites', 'Custom WordPress', 'Clear Architecture'],
          tools: 'WordPress · Elementor Pro · Figma',
          codeName: 'CUSTOM WEB',
        },
        {
          id: 'brand',
          index: '02',
          label: 'Brand & Graphic',
          title: 'Visual identity & graphic design',
          description: 'Logotypes, graphic systems, and visual assets aligned with your website.',
          deliverables: ['Logotypes', 'Visual Identity', 'Graphic Assets'],
          tools: 'Illustrator · InDesign · Photoshop',
          codeName: 'BRAND DIRECTION',
        },
        {
          id: 'uiux',
          index: '03',
          label: 'UI/UX & Interfaces',
          title: 'User experience & clean interfaces',
          description: 'Clean interfaces, refined visual hierarchy, and scalable Figma systems.',
          deliverables: ['UI Systems', 'Atomic Design', 'Figma Prototyping'],
          tools: 'Figma · Tokens · Component Libraries',
          codeName: 'UI ARCHITECTURE',
        },
      ],
    },
    projects: {
      kicker: 'FEATURED PROJECTS',
      title: 'Selected projects',
      subtitle: 'Work where visual design, UI clarity, and web structure sharpen the message.',
      scrollHint: 'Scroll or select a project',
      items: [
        {
          id: 'docpath',
          index: '01 / 04',
          tag: 'UI & Design System · CCM / CLM Suite',
          title: 'DocPath',
          description:
            'Interface and design system for an enterprise document and contract management suite.',
          highlights: [
            'Modular multi-product design system',
            'Clear hierarchy for complex workflows',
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
            'Visual identity, digital art direction, and Atomic Design Web System in Figma.',
          highlights: [
            'Multi-format visual identity system',
            'Web Design System in Figma (Atomic Design)',
            'Brand consistency across web and assets',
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
            'Campaigns, graphic collateral, and audiovisual content built for strong brand clarity.',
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
            'Visual architecture, UI/UX design, and WordPress builds made to communicate fast and convert.',
          highlights: [
            '100% bespoke design from scratch',
            'Fast, scalable WordPress builds',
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
          title: 'Custom web design',
          description:
            'Corporate websites and WordPress landings built to load fast, explain your offer clearly, and scale with your business.',
          tools: ['WordPress', 'Elementor Pro', 'Web Architecture'],
          deliverables: 'Corporate Web · WordPress · Landings',
        },
        {
          id: 'brand-graphic',
          index: '02',
          title: 'Visual identity & graphic design',
          description:
            'Logotypes, brand systems, and digital or print collateral so your business looks cohesive everywhere.',
          tools: ['Illustrator', 'InDesign', 'Photoshop'],
          deliverables: 'Logotype · Identity · Editorial',
        },
        {
          id: 'ui-ux',
          index: '03',
          title: 'UI/UX & clean interface design',
          description:
            'Clear interfaces, refined visual hierarchy, and scalable systems for digital products, SaaS, and web platforms.',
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
      subtitle: 'Three stages connecting graphic craft, digital product, and design systems.',
      blocks: [
        {
          index: '01',
          years: '2014 — 2020',
          tag: 'STAGE 01 · GRAPHIC FOUNDATION',
          title: 'Identity, editorial & campaigns',
          description:
            'Focus: brand systems, editorial design, and multi-format campaigns across agencies and public institutions. Contribution: solid visual judgment and brand consistency.',
          focusLabel: 'Role: Graphic Designer · Identity · Editorial',
        },
        {
          index: '02',
          years: '2020 — 2024',
          tag: 'STAGE 02 · DIGITAL PRODUCT & WEB',
          title: 'Digital interfaces & custom websites',
          description:
            'Focus: transitioning into digital products, startups, and custom WordPress builds. Contribution: clear hierarchy and conversion-driven experiences.',
          focusLabel: 'Role: UI & Web Designer · Startups · WordPress',
        },
        {
          index: '03',
          years: '2024 — PRESENT',
          tag: 'STAGE 03 · SYSTEMS & APPLIED AI',
          title: 'Design Systems & AI workflows',
          description:
            'Focus: scalable component architecture in Figma and AI-assisted visual production. Current impact: speed and consistency for SaaS teams and brands.',
          focusLabel: 'Current impact: Design Systems · Figma · AI Workflows',
        },
      ],
    },
    zone: {
      kicker: 'OLIVA · GANDIA · LA SAFOR · VALENCIA · REMOTE',
      title: 'Working locally or remotely',
      text: 'I partner with local businesses in Oliva, Gandia, La Safor, and Valencia, as well as remote teams. Everything is custom-built with direct communication throughout.',
      primaryCta: 'Request a web quote',
      secondaryCta: 'View projects',
      highlights: ['Oliva, Gandia & Valencia', 'Remote worldwide', 'Direct contact'],
    },
    contact: {
      eyebrow: 'Direct proposal',
      title: 'Shall we talk about your project?',
      subtitle:
        'Tell me what you need for your website, brand, or team and I will reply directly with next steps.',
      includesTitle: 'WHAT IS INCLUDED',
      includesItems: [
        'Quick review of your current site or brand',
        'Practical approach tailored to your goals',
        'Clear quote and realistic timeline',
      ],
      includesFooter: 'Under a minute · Direct reply',
      stepOf: (step, total) => `Step ${step} of ${total}`,
      backBtn: 'Back',
      nextBtn: 'Next',
      submitBtn: 'Send request',
      dataToggle: 'How we handle your data',
      dataNotice:
        'Data Protection. Controller: Enrique Navarrete (Erick) / Z3620217E. Purpose: handle your inquiry, reply to your request, and prepare a quote where applicable. Legal basis: your consent upon submitting the form. Recipients: no data shared with third parties unless legally required. Rights: access, rectification, erasure, restriction, objection, and portability by writing to info@ericknavarrete.com. More info in our Privacy Policy.',
      step1: {
        question: "What's your name?",
        helper: 'Four quick questions.',
        label: 'Name',
        placeholder: 'e.g. Laura Martínez',
        errorRequired: 'Please enter your name to continue.',
      },
      step2: {
        question: 'What do you have in mind?',
        helper: 'Pick an option and summarize in two lines.',
        optionPrimary: 'Web / brand project',
        optionSecondary: 'Team / collaboration',
        needLabel: 'Your project or need',
        needPlaceholder: 'What you do and what you want to achieve.',
        errorNeedRequired: 'Briefly share what you need so I can reply accurately.',
      },
      step3: {
        question: 'Where can I reach you?',
        helper: 'I will reply directly to your inbox.',
        emailLabel: 'Email',
        emailPlaceholder: 'name@yourbusiness.com',
        phoneLabel: 'Phone (optional)',
        phonePlaceholder: '+34 600 00 00 00',
        errorEmailInvalid: 'Please enter a valid email address.',
      },
      step4: {
        question: 'How should I reply?',
        helper: 'Final step.',
        channels: [
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'email', label: 'Email' },
          { id: 'call', label: 'Call' },
          { id: 'instagram', label: 'Instagram' },
        ],
        channelNote: '(If none is selected, I will reply by email.)',
        privacyLabel: 'I have read and accept the Privacy Policy',
        errorPrivacyRequired: 'Please accept the Privacy Policy to continue.',
      },
      sentTitle: 'Inquiry sent!',
      sentSubtitle:
        'I have your message in my inbox and will reply soon. You can also reach out on WhatsApp.',
      sendingBtn: 'Sending...',
      submitError:
        'Could not send automatically right now. Try again or reach me via email or WhatsApp.',
      openMailBtn: 'Open in email ↗',
      openWhatsappBtn: 'Message on WhatsApp ↗',
      resetBtn: 'Send another inquiry',
    },
    footer: {
      line: 'Erick Navarrete · Web, Graphic & UI/UX Design · Oliva, Valencia · © 2026',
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
      eyebrow: 'DISSENY WEB · UI/UX · MARCA',
      headline:
        'Soc Erick. Dissenye webs a mida i experiències d’usuari clares per al teu negoci.',
      subtitle:
        '+10 anys unint disseny gràfic i UI/UX per a crear webs ràpides que expliquen bé el que fas. Parles directament amb mi.',
      primaryCta: 'Demana la teua proposta',
      secondaryCta: 'Veure projectes',
      copiedFeedback: '✓ Copiat',
      specialties: [
        {
          id: 'web',
          index: '01',
          label: 'Web & WordPress',
          title: 'Disseny web a mida',
          description:
            'Webs ràpides i clares des del primer segon, pensades per a créixer amb el teu negoci.',
          deliverables: ['Webs Corporatives', 'WordPress a Mida', 'Arquitectura Clara'],
          tools: 'WordPress · Elementor Pro · Figma',
          codeName: 'CUSTOM WEB',
        },
        {
          id: 'brand',
          index: '02',
          label: 'Marca & Gràfic',
          title: 'Identitat visual i disseny gràfic',
          description: 'Logotips, sistemes gràfics i peces visuals coherents amb la teua web.',
          deliverables: ['Logotips', 'Identitat Visual', 'Peces Gràfiques'],
          tools: 'Illustrator · InDesign · Photoshop',
          codeName: 'BRAND DIRECTION',
        },
        {
          id: 'uiux',
          index: '03',
          label: 'UI/UX & Interfícies',
          title: 'Experiència d’usuari i interfícies netes',
          description: 'Interfícies netes, jerarquia visual cuidada i sistemes escalables en Figma.',
          deliverables: ['UI Systems', 'Atomic Design', 'Prototipatge Figma'],
          tools: 'Figma · Tokens · Component Libraries',
          codeName: 'UI ARCHITECTURE',
        },
      ],
    },
    projects: {
      kicker: 'PROJECTES DESTACATS',
      title: 'Projectes seleccionats',
      subtitle: 'Treballs on disseny visual, interfície i estructura web ordenen el missatge.',
      scrollHint: 'Desplaça o tria un projecte',
      items: [
        {
          id: 'docpath',
          index: '01 / 04',
          tag: 'UI & Design System · Suite CCM / CLM',
          title: 'DocPath',
          description:
            'Interfície i sistema de disseny per a una suite empresarial de gestió documental i contractes.',
          highlights: [
            'Sistema modular multiproducte',
            'Jerarquia clara per a fluxos complexos',
            'Llibreria escalable en Figma',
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
            'Identitat visual, direcció d’art i Web Design System en Figma amb Atomic Design.',
          highlights: [
            'Identitat visual multiformat',
            'Web Design System en Figma (Atomic Design)',
            'Coherència visual entre web i peces',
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
            'Peces gràfiques, campanyes i contingut audiovisual pensats per a comunicar amb força de marca.',
          highlights: [
            'Peces de campanya i suport digital',
            'Contingut audiovisual de marca',
            'Unitat visual en tots els canals',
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
            'Arquitectura visual, UI/UX i WordPress perquè el teu negoci s’entenga ràpid i genere contactes.',
          highlights: [
            'Disseny 100 % propi i a mida',
            'WordPress ràpid i fàcil d’escalar',
            'Enfocament en claredat i conversió',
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
          title: 'Disseny web a mida',
          description:
            'Webs corporatives i landings en WordPress pensades per a carregar ràpid, explicar bé el teu servei i créixer.',
          tools: ['WordPress', 'Elementor Pro', 'Arquitectura Web'],
          deliverables: 'Web Corporativa · WordPress · Landings',
        },
        {
          id: 'brand-graphic',
          index: '02',
          title: 'Identitat visual i disseny gràfic',
          description:
            'Logotips, sistemes de marca i peces digitals o impreses perquè el teu negoci es veja sòlid arreu.',
          tools: ['Illustrator', 'InDesign', 'Photoshop'],
          deliverables: 'Logotip · Identitat · Editorial',
        },
        {
          id: 'ui-ux',
          index: '03',
          title: 'Disseny UI/UX i interfícies netes',
          description:
            'Interfícies clares, jerarquia visual cuidada i sistemes escalables per a producte digital, SaaS o plataformes web.',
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
      subtitle: 'Tres etapes connectant disseny gràfic, producte digital i sistemes.',
      blocks: [
        {
          index: '01',
          years: '2014 — 2020',
          tag: 'ETAPA 01 · BASE GRÀFICA',
          title: 'Identitat, editorial i campanyes',
          description:
            'Enfocament: sistemes de marca, disseny editorial i campanyes en institucions i agències. Aportació: criteri gràfic i coherència en cada peça.',
          focusLabel: 'Rol: Graphic Designer · Identitat · Editorial',
        },
        {
          index: '02',
          years: '2020 — 2024',
          tag: 'ETAPA 02 · PRODUCTE I WEB',
          title: 'Interfícies digitals i webs a mida',
          description:
            'Enfocament: pas a producte digital, startups i webs en WordPress. Aportació: jerarquia visual i experiències pensades per a facilitar el contacte.',
          focusLabel: 'Rol: UI & Web Designer · Startups · WordPress',
        },
        {
          index: '03',
          years: '2024 — ACTUALITAT',
          tag: 'ETAPA 03 · SISTEMES I IA',
          title: 'Design Systems i IA aplicada',
          description:
            'Enfocament: arquitectura de components en Figma i producció visual assistida per IA. Aportació actual: consistència i velocitat per a equips SaaS i marques.',
          focusLabel: 'Aportació actual: Design Systems · Figma · Fluxos IA',
        },
      ],
    },
    zone: {
      kicker: 'OLIVA · GANDIA · LA SAFOR · VALÈNCIA · REMOT',
      title: 'Treballe prop teu o en remot',
      text: 'Col·labore amb negocis locals d’Oliva, Gandia, La Safor i València, i també amb equips en remot. Dissenyem a mida des de zero i parles amb mi durant tot el procés.',
      primaryCta: 'Demanar pressupost web',
      secondaryCta: 'Veure projectes',
      highlights: ['Oliva, Gandia i València', '100 % remot disponible', 'Contacte directe'],
    },
    contact: {
      eyebrow: 'Proposta directa',
      title: 'Parlem del teu projecte?',
      subtitle:
        'Explica’m què necessites per a la teua web, marca o equip i et responc directe amb els següents passos.',
      includesTitle: 'QUÈ INCLOU',
      includesItems: [
        'Revisió inicial de la teua web o marca actual',
        'Enfocament pràctic adaptat al teu negoci',
        'Pressupost i terminis clars',
      ],
      includesFooter: 'Menys d’un minut · Resposta directa',
      stepOf: (step, total) => `Pas ${step} de ${total}`,
      backBtn: 'Arrere',
      nextBtn: 'Següent',
      submitBtn: 'Enviar sol·licitud',
      dataToggle: 'Com tractem les teues dades',
      dataNotice:
        'Protecció de dades. Responsable: Enrique Navarrete (Erick) / Z3620217E. Finalitat: atendre la teua consulta, respondre a la sol·licitud i elaborar, si escau, un pressupost. Legitimació: el teu consentiment en enviar el formulari. Destinataris: no se cedeixen dades a tercers llevat d’obligació legal. Drets: accés, rectificació, supressió, limitació, oposició i portabilitat escrivint a info@ericknavarrete.com. Més informació en la Política de Privacitat.',
      step1: {
        question: 'Com et dius?',
        helper: 'Quatre preguntes ràpides.',
        label: 'Nom',
        placeholder: 'Ex. Laura Martínez',
        errorRequired: 'Digues-me el teu nom per a continuar.',
      },
      step2: {
        question: 'Què tens al cap?',
        helper: 'Tria una opció i resumeix-ho en dues línies.',
        optionPrimary: 'Projecte web / marca',
        optionSecondary: 'Equip / col·laboració',
        needLabel: 'El teu projecte o necessitat',
        needPlaceholder: 'A què et dediques i què vols aconseguir.',
        errorNeedRequired: 'Explica’m breument què necessites per a respondre’t millor.',
      },
      step3: {
        question: 'On et responc?',
        helper: 'Et conteste directament al teu correu.',
        emailLabel: 'Email',
        emailPlaceholder: 'nom@elteunegoci.com',
        phoneLabel: 'Telèfon (opcional)',
        phonePlaceholder: '+34 600 00 00 00',
        errorEmailInvalid: 'Introdueix un email vàlid.',
      },
      step4: {
        question: 'Com preferixes que t’escriga?',
        helper: 'Últim pas.',
        channels: [
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'email', label: 'Email' },
          { id: 'call', label: 'Telefonada' },
          { id: 'instagram', label: 'Instagram' },
        ],
        channelNote: '(Si no en marques cap, t’escriga per email.)',
        privacyLabel: 'He llegit i accepte la Política de Privacitat',
        errorPrivacyRequired: 'Marca la Política de Privacitat per a continuar.',
      },
      sentTitle: 'Consulta enviada!',
      sentSubtitle:
        'Ja tinc el teu missatge al meu correu i et respondré prompte. Si vols agilitzar-ho, escriu-me per WhatsApp.',
      sendingBtn: 'Enviant...',
      submitError:
        'No s’ha pogut enviar ara mateix. Pots reintentar-ho o escriure’m per email o WhatsApp.',
      openMailBtn: 'Obrir en email ↗',
      openWhatsappBtn: 'Escriure per WhatsApp ↗',
      resetBtn: 'Enviar una altra consulta',
    },
    footer: {
      line: 'Erick Navarrete · Disseny Web, Gràfic i UI/UX · Oliva, València · © 2026',
      backToTop: 'Pujar',
    },
  },
};
