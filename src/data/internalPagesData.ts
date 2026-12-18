export type AppRoute =
  | '/'
  | '/webs'
  | '/caso-docpath'
  | '/caso-zrsoc'
  | '/trayectoria'
  | '/contacto'
  | '/deck'
  | '/tuwebrapido'
  | '/aviso-legal'
  | '/politica-privacidad';

export interface RouteSeoMeta {
  title: string;
  description: string;
}

export interface CaseSectionBlock {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface CaseImpactItem {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudyCopy {
  slug: '/caso-docpath' | '/caso-zrsoc';
  seo: RouteSeoMeta;
  backHome: string;
  otherCaseLabel: string;
  otherCaseRoute: '/caso-docpath' | '/caso-zrsoc';
  eyebrow: string;
  metaChips: string[];
  h1: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  contextTitle: string;
  contextText: string;
  challengeTitle: string;
  challengeText: string;
  whatIDidTitle: string;
  whatIDidItems: CaseSectionBlock[];
  impactTitle: string;
  impactItems: CaseImpactItem[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface CareerExperienceItem {
  index: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  caseLink?: {
    label: string;
    route: '/caso-docpath' | '/caso-zrsoc';
  };
}

export interface TrajectoryPageCopy {
  seo: RouteSeoMeta;
  backHome: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  availabilityTitle: string;
  availabilityItems: { label: string; value: string }[];
  valueTitle: string;
  valueItems: { index: string; title: string; description: string }[];
  experienceTitle: string;
  experienceItems: CareerExperienceItem[];
  stackTitle: string;
  stackGroups: { category: string; items: string[] }[];
  educationTitle: string;
  educationItems: { title: string; institution: string; detail: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaDownloadCv: string;
  ctaEmail: string;
  ctaLinkedin: string;
  ctaFormLink: string;
}

export interface ContactPageCopy {
  seo: RouteSeoMeta;
  backHome: string;
  browserUrl: string;
  modeBrowser: string;
  modePc: string;
}

export interface WebsBrowserComparisonData {
  domain: string;
  tabLegacy: string;
  tabRedesigned: string;
  deviceDesktop: string;
  deviceMobile: string;
  footerHint: string;
  legacy: {
    brand: string;
    navItems: string[];
    headline: string;
    body: string;
    buriedCta: string;
    alertTag: string;
  };
  redesigned: {
    brand: string;
    topCta: string;
    trustBadge: string;
    headline: string;
    services: {
      title: string;
      detail: string;
    }[];
    socialProof: string;
    whatsappCta: string;
    appointmentCta: string;
  };
}

export interface WebsProcessInteractiveStep {
  tabLabel: string;
  title: string;
  description: string;
  mockupHeader: string;
  mockupUrl: string;
  mockupBadge: string;
  interactiveItems: {
    id: string;
    label: string;
    detail: string;
  }[];
  previewHeadline: string;
  previewSubcopy: string;
  previewAction: string;
}

export interface WebsMobileSearchData {
  eyebrow: string;
  title: string;
  subtitle: string;
  metrics: {
    value: string;
    label: string;
  }[];
  journeyGoodLabel: string;
  journeyBadLabel: string;
  stepPrefix: string;
  nextStepLabel: string;
  replayLabel: string;
  goodSteps: {
    tab: string;
    searchQuery: string;
    businessName: string;
    rating: string;
    snippet: string;
    actionBtn: string;
    webBadge: string;
    webHeadline: string;
    webSubcopy: string;
    webPrimaryBtn: string;
    webSecondaryBtn: string;
    confirmTitle: string;
    confirmDetail: string;
    confirmBadge: string;
  };
  badSteps: {
    tab: string;
    searchQuery: string;
    businessName: string;
    rating: string;
    snippet: string;
    actionBtn: string;
    errorTitle: string;
    errorDetail: string;
    errorTag: string;
    errorActionBtn: string;
    lostTitle: string;
    lostDetail: string;
    competitorName: string;
    lostBadge: string;
  };
}

export interface WebsBentoData {
  eyebrow: string;
  title: string;
  card1Title: string;
  card1Subtitle: string;
  card1Pills: string[];
  card1FooterLabel: string;
  card2Title: string;
  card2Subtitle: string;
  card2CallBtn: string;
  card2WhatsappBtn: string;
  card3Title: string;
  card3Subtitle: string;
  card3ChatMsg: string;
  card3FormLabel: string;
  card3FormMsg: string;
  card4Title: string;
  card4Subtitle: string;
  card4Domain: string;
  card4OwnerLabel: string;
  card4OwnerValue: string;
  card4PropertyLabel: string;
  card4PropertyValue: string;
  card5Title: string;
  card5Subtitle: string;
  card5BusinessName: string;
  card5Status: string;
  card5Actions: [string, string, string];
  card6Title: string;
  card6Subtitle: string;
  card6Docs: [string, string];
  card6Note: string;
  card7Title: string;
  card7Subtitle: string;
  card7Row1: string;
  card7Row2: string;
  card8Title: string;
  card8Subtitle: string;
  card8Checks: [string, string, string, string];
}

export interface WebsFaqItem {
  question: string;
  answer: string;
}

export interface WebsFaqData {
  eyebrow: string;
  title: string;
  items: WebsFaqItem[];
}

export interface WebsPageCopy {
  seo: RouteSeoMeta;
  backHome: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  heroWhatsappCta: string;
  heroFormCta: string;
  heroHighlights: string[];
  browserShowcase: WebsBrowserComparisonData;
  costEyebrow: string;
  costTitle: string;
  costSubtitle: string;
  costBlocks: {
    title: string;
    description: string;
    scenarioTag: string;
    scenarioDetail: string;
  }[];
  processEyebrow: string;
  processTitle: string;
  processSubtitle: string;
  processSteps: WebsProcessInteractiveStep[];
  mobileSearch: WebsMobileSearchData;
  bento: WebsBentoData;
  faq: WebsFaqData;
  formEyebrow: string;
  formTitle: string;
  formSubtitle: string;
  formNameLabel: string;
  formNamePlaceholder: string;
  formEmailLabel: string;
  formEmailPlaceholder: string;
  formTypeLabel: string;
  formTypes: string[];
  formNeedLabel: string;
  formNeedPlaceholder: string;
  formSubmitBtn: string;
  formErrorRequired: string;
  formErrorEmail: string;
  formSentTitle: string;
  formSentSubtitle: string;
}

export interface LegalPageSection {
  title: string;
  paragraphs: string[];
}

export interface LegalPageCopy {
  seo: RouteSeoMeta;
  backHome: string;
  eyebrow: string;
  h1: string;
  updatedLabel: string;
  intro: string;
  sections: LegalPageSection[];
}

export interface InternalPagesLanguageCopy {
  nav: {
    home: string;
    webs: string;
    projectsCases: string;
    allProjectsAnchor: string;
    docpathCase: string;
    zrsocCase: string;
    trajectory: string;
    contact: string;
    ctaProposal: string;
  };
  footerLegal: {
    legalNotice: string;
    privacyPolicy: string;
  };
  homeLinks: {
    viewCaseDocpath: string;
    viewCaseZrsoc: string;
    viewFullTrajectory: string;
  };
  docpath: CaseStudyCopy;
  zrsoc: CaseStudyCopy;
  trajectoryPage: TrajectoryPageCopy;
  contactPage: ContactPageCopy;
  websPage: WebsPageCopy;
  legalNoticePage: LegalPageCopy;
  privacyPolicyPage: LegalPageCopy;
}

export const HOME_SEO: Record<'es' | 'en' | 'ca', RouteSeoMeta> = {
  es: {
    title: 'Erick Navarrete | Diseñador Web y UI/UX en Oliva y Gandía',
    description:
      'Erick Navarrete: diseñador web, gráfico y UX/UI con +10 años de experiencia. Webs a medida y sistemas visuales en Oliva, Gandía, Valencia y remoto.',
  },
  en: {
    title: 'Erick Navarrete | Web & UI/UX Designer in Oliva & Gandia',
    description:
      'Erick Navarrete: web, graphic, and UI/UX designer with +10 years experience. Custom websites and visual systems in Oliva, Gandia, Valencia, and remote.',
  },
  ca: {
    title: 'Erick Navarrete | Dissenyador Web i UI/UX a Oliva i Gandia',
    description:
      'Erick Navarrete: dissenyador web, gràfic i UX/UI amb +10 anys d’experiència. Webs a mida i sistemes visuals a Oliva, Gandia, València i remot.',
  },
};

export const INTERNAL_PAGES_DATA: Record<'es' | 'en' | 'ca', InternalPagesLanguageCopy> = {
  es: {
    nav: {
      home: 'Inicio',
      webs: 'Webs',
      projectsCases: 'Casos',
      allProjectsAnchor: 'Ver proyectos en Home',
      docpathCase: 'Caso DocPath · SaaS UI/UX',
      zrsocCase: 'Caso ZRSOC · Design System',
      trajectory: 'Trayectoria',
      contact: 'Contacto',
      ctaProposal: 'Pide tu propuesta',
    },
    footerLegal: {
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Política de Privacidad',
    },
    homeLinks: {
      viewCaseDocpath: 'Ver caso DocPath',
      viewCaseZrsoc: 'Ver caso ZRSOC',
      viewFullTrajectory: 'Ver trayectoria completa',
    },
    docpath: {
      slug: '/caso-docpath',
      seo: {
        title: 'Caso DocPath | Rediseño UI/UX de Suite SaaS B2B',
        description:
          'Rediseño de interfaz de la suite SaaS CCM/CLM de DocPath, Design System en Figma y soporte comercial en LATAM.',
      },
      backHome: 'Volver al inicio',
      otherCaseLabel: 'Siguiente caso: ZRSOC',
      otherCaseRoute: '/caso-zrsoc',
      eyebrow: 'CASO DE ESTUDIO · SAAS B2B · +20 PAÍSES',
      metaChips: [
        'UX/UI Designer & Graphic Designer',
        'Sept. 2024 – Nov. 2025',
        'Suite CCM / CLM',
        'Figma · HubSpot · IA',
      ],
      h1: 'Rediseño UI/UX y Sistema Visual para Suite SaaS B2B',
      subtitle:
        'Interfaz de producto, Design System en Figma y piezas comerciales para software B2B activo en más de 20 países.',
      heroImage: '/assets/aistudio/01_DocPath_f2335acd.jpeg',
      heroImageAlt: 'Rediseño UI/UX y Design System modular para la suite SaaS DocPath',
      contextTitle: 'Contexto',
      contextText:
        'DocPath desarrolla software empresarial de gestión documental (CCM/CLM) en +20 países para banca, seguros y grandes corporaciones. Entre sept. 2024 y nov. 2025 me sumé como UX/UI & Graphic Designer para modernizar sus interfaces y reforzar sus canales de venta en plena transición a SaaS.',
      challengeTitle: 'El Reto',
      challengeText:
        'El software tenía una base técnica sólida, pero su interfaz estaba desactualizada y las piezas comerciales (landings, folletos y presentaciones) estaban dispersas durante la apertura de nuevos mercados.',
      whatIDidTitle: 'Qué Hice',
      whatIDidItems: [
        {
          index: '01',
          title: 'Rediseño UI y Sistema de Diseño en Figma',
          description:
            'Reestructuré la suite web con un Design System modular en Figma: componentes, variantes, estados interactivos, tokens y hand-off documentado para frontend.',
          tags: ['Figma', 'Design Tokens', 'Component Variants', 'Hand-off Frontend'],
        },
        {
          index: '02',
          title: 'Ecosistema de Ventas y Materiales Comerciales',
          description:
            'Diseñé landings B2B, one-pagers, brochures técnicos, infografías, decks ejecutivos y plantillas en HubSpot tras completar su formación oficial de 5 semanas en 2025.',
          tags: ['Landing Pages B2B', 'HubSpot Templates', 'One-pagers & Brochures'],
        },
        {
          index: '03',
          title: 'Producción Visual con IA',
          description:
            'Integré Gemini y Leonardo AI junto con Envato Pro para agilizar recursos visuales y campañas manteniendo coherencia corporativa.',
          tags: ['Gemini', 'Leonardo AI', 'Envato Pro'],
        },
      ],
      impactTitle: 'Impacto y Resultados Reales',
      impactItems: [
        {
          label: 'Desarrollo Frontend',
          value: 'Iteración ágil',
          detail: 'Menos tiempo entre diseño y código gracias al sistema documentado en Figma.',
        },
        {
          label: 'Escalabilidad UI',
          value: 'Suite homogénea',
          detail: 'Criterio visual unificado entre todos los módulos de la suite SaaS.',
        },
        {
          label: 'Conversión Comercial',
          value: '5 contratos LATAM',
          detail:
            'Soporte gráfico en el cierre de 5 contratos corporativos en Brasil, Chile, Argentina, Colombia y México.',
        },
        {
          label: 'Captación de Leads',
          value: 'Flujo HubSpot',
          detail: 'Captación continua mediante plantillas web y emails optimizados en HubSpot.',
        },
      ],
      ctaTitle: '¿Tu producto SaaS necesita una interfaz clara y escalable?',
      ctaSubtitle: 'Diseño claro para traducir producto complejo en valor visible.',
      ctaPrimary: 'Trabajemos en tu proyecto',
      ctaSecondary: 'Ver trayectoria completa',
    },
    zrsoc: {
      slug: '/caso-zrsoc',
      seo: {
        title: 'Caso ZRSOC | Web Design System, UI/UX e Identidad Digital',
        description:
          'Web Design System en Figma con Atomic Design e identidad digital para Zulma Reyo School of Consciousness.',
      },
      backHome: 'Volver al inicio',
      otherCaseLabel: 'Caso anterior: DocPath',
      otherCaseRoute: '/caso-docpath',
      eyebrow: 'CASO DE ESTUDIO · WEB DESIGN SYSTEM · ATOMIC DESIGN',
      metaChips: [
        'Graphic Designer & UX/UI Designer',
        'Nov. 2025 – Actualidad',
        'Institución Internacional',
        'Figma · Atomic Design · IA',
      ],
      h1: 'Web Design System e Identidad Digital para ZRSOC',
      subtitle:
        'Sistema visual escalable en Figma, UI/UX web y piezas gráficas consistentes para una institución educativa internacional.',
      heroImage: '/assets/aistudio/02_ZRSOC_31dca381.jpeg',
      heroImageAlt: 'Web Design System en Figma bajo Atomic Design e identidad digital para ZRSOC',
      contextTitle: 'Contexto',
      contextText:
        'Zulma Reyo School of Consciousness (Alquimia Interior) imparte programas internacionales de desarrollo personal. Desde noviembre de 2025 lidero como Graphic & UX/UI Designer su sistema web y la coherencia gráfica de sus plataformas.',
      challengeTitle: 'El Reto',
      challengeText:
        'El volumen de cursos, eventos y publicaciones crecía rápido sin un sistema unificado que permitiera lanzar páginas y piezas con agilidad sin perder consistencia visual.',
      whatIDidTitle: 'Qué Hice',
      whatIDidItems: [
        {
          index: '01',
          title: 'Web Design System en Figma (Atomic Design)',
          description:
            'Creé desde cero el sistema web en Figma con Atomic Design: foundations (tipografía, color, espaciado, grids) y librería escalable de átomos, moléculas y organismos.',
          tags: ['Atomic Design', 'Foundations', 'Átomos · Moléculas · Organismos'],
        },
        {
          index: '02',
          title: 'Dirección Visual Digital e Interfaz Web',
          description:
            'Definí pautas de maquetación para nuevas secciones web y alineé el lenguaje visual en dossiers PDF, portadas de módulos y presentaciones.',
          tags: ['Maquetación Web', 'Dossiers PDF', 'Presentaciones'],
        },
        {
          index: '03',
          title: 'Optimización de Contenidos y Gráficos con IA',
          description:
            'Monté un flujo ágil para redes y miniaturas de YouTube apoyado en ChatGPT, Gemini, Canva AI y Adobe Firefly.',
          tags: ['YouTube Thumbnails', 'ChatGPT & Gemini', 'Adobe Firefly'],
        },
      ],
      impactTitle: 'Impacto y Valor Aportado',
      impactItems: [
        {
          label: 'Infraestructura Web',
          value: 'Escalable',
          detail: 'Base modular para publicar nuevas páginas y landings en mucho menos tiempo.',
        },
        {
          label: 'Consistencia Global',
          value: 'Multi-plataforma',
          detail: 'Identidad coherente entre web oficial, materiales de estudio y canales externos.',
        },
        {
          label: 'Velocidad de Lanzamiento',
          value: 'Producción ágil',
          detail: 'Ritmo constante para lanzamientos de cursos y eventos globales.',
        },
      ],
      ctaTitle: '¿Quieres ordenar la presencia digital de tu marca?',
      ctaSubtitle: 'Construyo sistemas visuales que dan coherencia y velocidad de trabajo.',
      ctaPrimary: 'Iniciar una conversación',
      ctaSecondary: 'Ver trayectoria completa',
    },
    trajectoryPage: {
      seo: {
        title: 'Trayectoria Profesional | Erick Navarrete — Visual & UI Designer',
        description:
          'Experiencia profesional, etapas y stack de Erick Navarrete (+10 años). Diseñador UI/UX y Gráfico disponible para equipos y proyectos.',
      },
      backHome: 'Volver al inicio',
      eyebrow: 'TRAYECTORIA Y CRITERIO · ESPAÑA',
      h1: 'Trayectoria y Perfil',
      subtitle:
        'Erick Navarrete — Graphic, Visual & UI Designer. +10 años ordenando interfaces claras, marcas y sistemas de diseño escalables.',
      availabilityTitle: 'Disponibilidad y Perfil',
      availabilityItems: [
        {
          label: 'Ubicación',
          value: 'España (Oliva, Gandía, Valencia y Palma de Mallorca).',
        },
        {
          label: 'Modalidad',
          value: 'Remoto, híbrido o presencial. Abierto a movilidad.',
        },
        {
          label: 'Colaboración',
          value: 'Equipos de producto, diseño o agencias, y proyectos independientes.',
        },
      ],
      valueTitle: 'Lo Que Aporto Desde El Día 1',
      valueItems: [
        {
          index: '01',
          title: 'Criterio y Autonomía',
          description:
            '+10 años resolviendo marca e interfaz con decisiones claras y sin supervisión constante.',
        },
        {
          index: '02',
          title: 'Sistemas en Figma',
          description:
            'Componentes ordenados con Atomic Design y tokens listos para diseño y desarrollo.',
        },
        {
          index: '03',
          title: 'Trabajo Cross-Team',
          description:
            'Coordinación diaria con desarrollo, marketing, copy y producto sin fricciones.',
        },
        {
          index: '04',
          title: 'Idiomas',
          description: 'Español nativo · Inglés B2 para entornos internacionales.',
        },
      ],
      experienceTitle: 'Experiencia por Etapas',
      experienceItems: [
        {
          index: '01',
          company: 'Zulma Reyo School of Consciousness - Alquimia Interior',
          role: 'Graphic Designer & UX/UI Designer',
          period: 'Nov. 2025 – Actualidad',
          location: 'España · Remoto',
          summary:
            'Enfoque: Web Design System en Figma (Atomic Design) y dirección visual institucional. · Aporte: Maquetación web, dossiers PDF y piezas para redes/YouTube con ChatGPT, Gemini, Canva AI y Firefly.',
          highlights: ['Web Design System', 'Dirección Visual Web', 'YouTube & IA'],
          caseLink: {
            label: 'Ver caso ZRSOC',
            route: '/caso-zrsoc',
          },
        },
        {
          index: '02',
          company: 'DocPath SaaS',
          role: 'UX/UI Designer & Graphic Designer',
          period: 'Sept. 2024 – Nov. 2025',
          location: 'España',
          summary:
            'Enfoque: Rediseño UI/UX de suite CCM/CLM y Design System en Figma. · Aporte: Landings, brochures y plantillas HubSpot (formación oficial 2025), acompañando el cierre de 5 contratos en LATAM.',
          highlights: ['Suite CCM/CLM', '5 contratos LATAM', 'HubSpot 2025'],
          caseLink: {
            label: 'Ver caso DocPath',
            route: '/caso-docpath',
          },
        },
        {
          index: '03',
          company: 'Abbagrow Agencia de Marketing Digital',
          role: 'Graphic Designer & Web Designer',
          period: 'Nov. 2023 – Sept. 2024',
          location: 'España',
          summary:
            'Enfoque: Diseño web en WordPress y Elementor Pro e identidad visual. · Aporte: Landings, manuales de marca y piezas para campañas de performance marketing.',
          highlights: ['WordPress & Elementor Pro', 'Identidades de Marca', 'Performance'],
        },
        {
          index: '04',
          company: 'Bluni Startup',
          role: 'Founding Team Member & UI/Graphic Designer',
          period: '2022 – 2023',
          location: 'Argentina, México y Chile · Remoto',
          summary:
            'Enfoque: Diseño UI de plataforma digital y arquitectura de marca (equipo fundador con equity). · Aporte: Producto trabajado en equipo de 10 personas y pitch deck para inversores.',
          highlights: ['Equity Founding Team', 'UI Plataforma', 'Pitch Deck'],
        },
        {
          index: '05',
          company: 'Mannucia-Paez Agencia de Marketing',
          role: 'Graphic Designer',
          period: '2018 – 2022',
          location: 'Argentina',
          summary:
            'Enfoque: Campañas impresas y digitales, branding y logotipos. · Aporte: Dirección y entrega integral de piezas desde el concepto hasta producción final.',
          highlights: ['Campañas 360°', 'Identidad Visual', 'Entrega Integral'],
        },
        {
          index: '06',
          company: 'Dirección General de Escuelas — Gobierno de Mendoza',
          role: 'Graphic Designer',
          period: '2014 – 2021',
          location: 'Argentina',
          summary:
            'Enfoque: Comunicación visual para 7 programas educativos provinciales y nacionales. · Aporte: Diseño editorial, material pedagógico y campañas públicas en equipo multidisciplinar.',
          highlights: ['7 Programas Educativos', 'Diseño Editorial', 'Campañas Públicas'],
        },
      ],
      stackTitle: 'Stack Técnico, Metodologías y Formación',
      stackGroups: [
        {
          category: 'UI/UX',
          items: [
            'Figma (Design Systems, Atomic Design & Tokens)',
            'Wireframing & Prototyping',
            'Arquitectura de Información & Hand-off',
          ],
        },
        {
          category: 'Branding & Graphic',
          items: [
            'Adobe Creative Suite: Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign & Maquetación Editorial',
          ],
        },
        {
          category: 'Desarrollo, Marketing & IA',
          items: [
            'WordPress + Elementor Pro',
            'HubSpot (Email Marketing & Templates)',
            'IA: Gemini, ChatGPT, Adobe Firefly',
            'Metodologías Agile / Scrum / Sprints',
          ],
        },
      ],
      educationTitle: 'Formación',
      educationItems: [
        {
          title: 'Tecnicatura Superior en Diseño Gráfico',
          institution: 'Instituto Superior Manuel Belgrano, Mendoza',
          detail: 'Base en comunicación visual, tipografía y diseño editorial.',
        },
        {
          title: 'Capacitación oficial HubSpot Email Marketing & Templates',
          institution: 'Equipo oficial de HubSpot · 5 semanas (2025)',
          detail: 'Plantillas modulares y flujos de captación en HubSpot.',
        },
        {
          title: 'Formación continua en UI/UX, Design Systems, Frontend Básico y Product Design',
          institution: 'Platzi',
          detail: 'Actualización continua en sistemas de diseño y producto digital.',
        },
      ],
      ctaTitle: '¿Mi perfil encaja con lo que tu equipo necesita?',
      ctaSubtitle: 'Listo para sumar criterio visual, ritmo y sistemas claros a tu proyecto.',
      ctaDownloadCv: 'Descargar CV en PDF',
      ctaEmail: 'Contactar por Email',
      ctaLinkedin: 'LinkedIn',
      ctaFormLink: 'Ir al formulario rápido',
    },
    contactPage: {
      seo: {
        title: 'Contacto | Erick Navarrete — Diseñador Web y UI/UX',
        description:
          'Cuéntame qué necesitas en 4 pasos y te preparo una propuesta clara sin compromiso.',
      },
      backHome: 'Volver a Inicio',
      browserUrl: 'ericknavarrete.es/contacto',
      modeBrowser: 'Navegador',
      modePc: 'PC / MacBook',
    },
    websPage: {
      seo: {
        title: 'Diseño Web para Negocios en España | Erick Navarrete',
        description:
          'Webs limpias, rápidas y a medida para que entiendan qué haces en segundos y te contacten sin dudar.',
      },
      backHome: 'Volver al inicio',
      eyebrow: 'DISEÑO WEB PARA NEGOCIOS · ESPAÑA',
      h1: 'Si tu web está mal hecha, se van a tu competencia.',
      subtitle:
        'Si alguien entra a tu negocio y encuentra lentitud o desorden, cierra la pestaña y escribe a otro. Diseño webs rápidas y claras para que entiendan qué haces en segundos.',
      heroWhatsappCta: 'Hablar por WhatsApp',
      heroFormCta: 'Pedir propuesta web',
      heroHighlights: ['Diseño a medida', 'Rápida en móvil', 'Trato directo'],
      browserShowcase: {
        domain: 'tunegocio.es',
        tabLegacy: 'Web actual ❌',
        tabRedesigned: 'Web renovada ✓',
        deviceDesktop: 'Desktop',
        deviceMobile: 'Móvil',
        footerHint:
          'Haz clic arriba para comparar una web confusa frente a una web clara.',
        legacy: {
          brand: 'EMPRESA S.L.',
          navItems: [
            'Inicio',
            'Empresa',
            'Historia',
            'Misión',
            'Galería',
            'Blog',
            'Noticias',
            'Contacto',
          ],
          headline: 'Bienvenidos a nuestra página oficial — Calidad y compromiso desde 2008',
          body: 'Somos una organización multidisciplinar con amplia experiencia que ofrece todo tipo de soluciones integrales adaptadas a cada cliente, trabajando con dedicación, excelencia corporativa y mejora continua desde hace años.',
          buriedCta: 'Enviar consulta',
          alertTag: '⚠ Lenta · Oferta confusa · Sin CTA claro en móvil',
        },
        redesigned: {
          brand: 'Tu Negocio',
          topCta: 'Pedir cita',
          trustBadge: 'ESPAÑA · ATENCIÓN DIRECTA',
          headline: 'Soluciones profesionales para tu hogar o empresa, sin esperas',
          services: [
            {
              title: 'Diagnóstico claro',
              detail: 'Explicación directa desde el minuto uno.',
            },
            {
              title: 'Presupuesto cerrado',
              detail: 'Plazos reales sin letra pequeña.',
            },
            {
              title: 'Soporte 1 a 1',
              detail: 'Contacto inmediato por WhatsApp.',
            },
          ],
          socialProof: '★★★★★ 4,9 · Respuesta en menos de 24 h',
          whatsappCta: 'WhatsApp',
          appointmentCta: 'Pedir cita',
        },
      },
      costEyebrow: '01 · EL COSTE DE UNA WEB DESCUIDADA',
      costTitle: 'No es solo estética: es dinero que se escapa cada semana',
      costSubtitle: 'Cada traba en tu página reduce las llamadas y consultas reales.',
      costBlocks: [
        {
          title: '01 · Pierdes confianza en 3 segundos',
          description:
            'El cliente te compara en Google con otros 3 negocios. Una web vieja o desordenada transmite abandono aunque trabajes bien.',
          scenarioTag: 'PRIMERA IMPRESIÓN',
          scenarioDetail: 'Quien entra decide si confía en tu negocio antes de leer el segundo párrafo.',
        },
        {
          title: '02 · Pierdes visitas desde el móvil',
          description:
            'Más del 70 % entra desde el teléfono. Si tienen que hacer zoom o buscar dónde escribirte, se van.',
          scenarioTag: 'EXPERIENCIA MÓVIL',
          scenarioDetail: 'Un botón oculto o un menú roto en móvil frena la consulta al instante.',
        },
        {
          title: '03 · Pierdes consultas frente a quien comunica mejor',
          description:
            'No siempre gana el mejor servicio, sino el que explica más claro qué hace y cuál es el siguiente paso.',
          scenarioTag: 'CLARIDAD COMERCIAL',
          scenarioDetail: 'Una propuesta ordenada convierte más visitas en presupuestos reales.',
        },
      ],
      processEyebrow: '02 · CÓMO LO RESOLVEMOS',
      processTitle: 'Una web clara, rápida y lista para captar clientes',
      processSubtitle: 'Pulsa cada fase para ver cómo pasa tu web del desorden a captar clientes.',
      processSteps: [
        {
          tabLabel: '01 · Mensaje',
          title: '01 · Ordenamos tu mensaje y estructura',
          description: 'Definimos qué ofreces, qué te diferencia y qué acción quieres que haga quien entra.',
          mockupHeader: 'FASE 01 · ARQUITECTURA DE MENSAJE',
          mockupUrl: 'tunegocio.es/estructura',
          mockupBadge: 'WIREFRAME CLARO',
          interactiveItems: [
            {
              id: 'hook',
              label: 'Titular directo',
              detail: 'Qué haces y qué resuelves en una sola frase arriba.',
            },
            {
              id: 'proof',
              label: 'Diferencial real',
              detail: 'Motivos concretos para elegirte sin relleno.',
            },
            {
              id: 'cta',
              label: 'Único objetivo',
              detail: 'Botón visible para pedir cita, presupuesto o WhatsApp.',
            },
          ],
          previewHeadline: 'Tu servicio explicado en 5 segundos, sin rodeos.',
          previewSubcopy: 'Estructura clara para saber qué contratan antes de hacer scroll.',
          previewAction: 'Validar arquitectura',
        },
        {
          tabLabel: '02 · Diseño UI',
          title: '02 · Diseñamos a medida con criterio UI',
          description:
            'Jerarquía visual limpia, tipografía legible y adaptación real a móvil y escritorio.',
          mockupHeader: 'FASE 02 · SISTEMA VISUAL EN FIGMA',
          mockupUrl: 'tunegocio.es/diseno-ui',
          mockupBadge: 'UI A MEDIDA',
          interactiveItems: [
            {
              id: 'type',
              label: 'Tipografía legible',
              detail: 'Contraste AA/AAA y tamaños cómodos en móvil.',
            },
            {
              id: 'grid',
              label: 'Jerarquía visual',
              detail: 'Bloques limpios que llevan la vista directo al contacto.',
            },
            {
              id: 'mobile',
              label: 'Responsive real',
              detail: 'Ajuste exacto en pantallas pequeñas sin cortes.',
            },
          ],
          previewHeadline: 'Imagen sólida a la altura real de tu trabajo.',
          previewSubcopy: 'Estética coherente con tu marca, ágil en teléfono y ordenador.',
          previewAction: 'Revisar vista UI',
        },
        {
          tabLabel: '03 · Publicación',
          title: '03 · Publicamos con contacto directo y RGPD',
          description: 'WhatsApp, email y formulario listos, carga rápida y base legal al día.',
          mockupHeader: 'FASE 03 · LANZAMIENTO Y CAPTACIÓN',
          mockupUrl: 'tunegocio.es/publicada',
          mockupBadge: 'LISTA PARA CONVERTIR',
          interactiveItems: [
            {
              id: 'wa',
              label: 'WhatsApp & Email',
              detail: 'Acceso en 1 clic con mensaje prellenado.',
            },
            {
              id: 'speed',
              label: 'Carga ligera',
              detail: 'Sin scripts pesados ni banners molestos.',
            },
            {
              id: 'rgpd',
              label: 'RGPD limpio',
              detail: 'Textos legales claros y dominio a tu nombre.',
            },
          ],
          previewHeadline: 'Web rápida en marcha, 100 % tuya y sin permanencias.',
          previewSubcopy: 'Lista para recibir consultas desde el primer día.',
          previewAction: 'Probar contacto directo',
        },
      ],
      mobileSearch: {
        eyebrow: '03 · BÚSQUEDA MÓVIL · DECISIÓN RÁPIDA',
        title: 'Tu cliente te busca en el móvil. Si el recorrido falla, se va con otro.',
        subtitle:
          'El 73 % de las búsquedas locales empiezan en el móvil, el 84 % revisa online antes de llamar y el 75 % decide en menos de 30 minutos.',
        metrics: [
          { value: '73 %', label: 'búsquedas locales en móvil' },
          { value: '84 %', label: 'consulta online antes de ir' },
          { value: '< 30 min', label: 'tiempo habitual de decisión' },
        ],
        journeyGoodLabel: 'Web clara y cita ✓',
        journeyBadLabel: 'Sin web o rota ✕',
        stepPrefix: 'Paso',
        nextStepLabel: 'Siguiente paso',
        replayLabel: 'Volver al inicio',
        goodSteps: {
          tab: 'Resultado móvil',
          searchQuery: 'servicio profesional cerca de mí',
          businessName: 'Tu Negocio · España',
          rating: '4,9 ★★★★★ (128 reseñas)',
          snippet: 'Web verificada · Respuesta rápida y cita online.',
          actionBtn: 'Abrir web en el móvil',
          webBadge: 'MÓVIL OPTIMIZADO · CARGA RÁPIDA',
          webHeadline: 'Atención profesional sin esperas',
          webSubcopy: 'Explica qué haces en segundos y muestra el contacto arriba.',
          webPrimaryBtn: 'Pedir cita / consulta',
          webSecondaryBtn: 'WhatsApp directo',
          confirmTitle: 'Cita / consulta enviada',
          confirmDetail: 'El cliente envía su solicitud desde el móvil en segundos.',
          confirmBadge: 'Consulta captada ✓',
        },
        badSteps: {
          tab: 'Resultado móvil',
          searchQuery: 'servicio profesional cerca de mí',
          businessName: 'Negocio Con Web Descuidada',
          rating: '4,2 ★★★★☆',
          snippet: 'Sin enlace claro o página antigua sin adaptar.',
          actionBtn: 'Intentar abrir web',
          errorTitle: 'La web tarda o se ve cortada en móvil',
          errorDetail: 'Textos diminutos, carga lenta y ningún botón visible para contactar.',
          errorTag: 'Fricción crítica ✕',
          errorActionBtn: 'Salir y volver a Google',
          lostTitle: 'El usuario vuelve a Google y elige otro',
          lostDetail: 'En 30 segundos cierra tu ficha y escribe a la siguiente opción.',
          competitorName: 'Competencia · Web clara y cita en 1 clic',
          lostBadge: 'Cliente perdido ✕',
        },
      },
      bento: {
        eyebrow: '04 · TODO EN ORDEN DESDE EL DÍA UNO',
        title: 'Qué incluye.',
        card1Title: 'Diseño a medida.',
        card1Subtitle: 'Presentación, servicios, trabajos, reseñas y contacto.',
        card1Pills: ['Peluquería Lucía', 'Taller Martín', 'Reformas Pérez'],
        card1FooterLabel: 'Ejemplos de demo',
        card2Title: 'Hecha para el móvil.',
        card2Subtitle: 'Desde donde te buscan tus clientes.',
        card2CallBtn: 'Llamar',
        card2WhatsappBtn: 'WhatsApp',
        card3Title: 'WhatsApp y formulario.',
        card3Subtitle: 'Para que escriban sin buscar tu número.',
        card3ChatMsg: 'Hola, quería pedir cita para el jueves por la tarde.',
        card3FormLabel: 'Formulario de tu web',
        card3FormMsg: 'Hola, quería pedir presupuesto para reformar el baño.',
        card4Title: 'Dominio a tu nombre.',
        card4Subtitle: 'Registrado a tu nombre desde el primer día.',
        card4Domain: 'tunegocio.com',
        card4OwnerLabel: 'Titular:',
        card4OwnerValue: 'Tu negocio',
        card4PropertyLabel: 'Propiedad:',
        card4PropertyValue: '100 % tuya desde el día 1',
        card5Title: 'Conectada con Google.',
        card5Subtitle: 'SEO base y ficha de Google Business apuntando a la web.',
        card5BusinessName: 'Taller Martín · Abierto',
        card5Status: 'Google Business · Enlazado',
        card5Actions: ['Sitio web', 'Cómo llegar', 'Llamar'],
        card6Title: 'Legal desde el primer día.',
        card6Subtitle: 'Aviso legal y política de privacidad con tus datos reales.',
        card6Docs: ['Aviso legal', 'Política de privacidad'],
        card6Note: 'Sin cookies analíticas ni rastreadores de terceros.',
        card7Title: 'Sin cookies.',
        card7Subtitle: 'Sin banners invasivos y carga instantánea.',
        card7Row1: '🔒 La conexión es segura',
        card7Row2: '🍪 Cookies: 0 en uso',
        card8Title: 'Publicación comprobada.',
        card8Subtitle: 'Revisamos contigo en vivo que todo funciona.',
        card8Checks: [
          'En el móvil y en el ordenador',
          'Botón de WhatsApp',
          'Formulario',
          'Textos legales',
        ],
      },
      faq: {
        eyebrow: 'Dudas habituales',
        title: 'Lo que nos preguntan.',
        items: [
          {
            question: 'Tengo mucho trabajo, ¿para qué quiero una web?',
            answer:
              'Precisamente para ordenar lo que ofreces, filtrar consultas y no repetir siempre lo mismo. Además deja lista una base sólida para futuras campañas.',
          },
          {
            question: 'Ya tengo web.',
            answer:
              'Podemos auditar la actual para detectar partes anticuadas o confusas y rehacer lo que frena consultas sin perder lo que sí funciona.',
          },
          {
            question: '¿Y si después de publicar quiero hacer cambios o añadir algo?',
            answer:
              'Puedes pedir ajustes puntuales o nuevas secciones cuando lo necesites; los retoques menores se resuelven rápido y las ampliaciones se presupuestan aparte.',
          },
          {
            question: '¿Y si no me gusta la demo?',
            answer:
              'Validamos cada etapa antes de cerrarla. Si algo de la propuesta inicial no encaja, lo ajustamos dentro del proceso antes de publicar.',
          },
          {
            question: '¿Cuánto tarda?',
            answer:
              'Depende del alcance y de la rapidez con que tengamos textos y referencias. Una landing o web de presentación suele quedar lista en pocas semanas.',
          },
          {
            question: '¿Qué necesito para empezar?',
            answer:
              'Objetivo principal, servicios que quieres mostrar, notas o textos base, tu logo (si existe) y los canales de contacto a conectar.',
          },
          {
            question: '¿La web es mía?',
            answer:
              'Sí. El dominio se registra a tu nombre desde el día uno y, si decides cambiar de proveedor, te llevas una copia íntegra.',
          },
          {
            question: '¿Hay permanencia?',
            answer:
              'Ninguna. Una vez entregada la web es tuya y cualquier mejora futura se acuerda por separado si la pides.',
          },
          {
            question: '¿Por qué mi web no lleva aviso de cookies?',
            answer:
              'Porque no instala cookies publicitarias ni rastreadores de terceros. Al usar solo lo necesario para funcionar, la navegación queda limpia.',
          },
          {
            question: '¿Sale vuestra marca en mi web?',
            answer:
              'Tu marca es la protagonista total de la página. Cualquier crédito discreto al pie solo se añade si tú estás de acuerdo.',
          },
        ],
      },
      formEyebrow: '06 · PROPUESTA WEB',
      formTitle: 'Cuéntame qué necesitas',
      formSubtitle: 'Déjame tus datos o pega el enlace de tu web actual y te envío una propuesta directa.',
      formNameLabel: 'Tu nombre',
      formNamePlaceholder: 'Ej. Laura Martínez',
      formEmailLabel: 'Tu email',
      formEmailPlaceholder: 'nombre@tunegocio.com',
      formTypeLabel: '¿Qué tipo de web buscas?',
      formTypes: ['Landing Page', 'Web Corporativa', 'Rediseño Web', 'A medida'],
      formNeedLabel: '¿Qué necesitas? (o enlace de tu web actual)',
      formNeedPlaceholder: 'Cuéntame tu negocio, objetivo o pega tu URL actual.',
      formSubmitBtn: 'Pedir propuesta web',
      formErrorRequired: 'Por favor, completa tu nombre y qué necesitas para continuar.',
      formErrorEmail: 'Introduce un email válido para poder responderte.',
      formSentTitle: '¡Solicitud web enviada!',
      formSentSubtitle:
        'He recibido tu consulta y te responderé pronto. También tienes WhatsApp directo abajo.',
    },
    legalNoticePage: {
      seo: {
        title: 'Aviso Legal | Erick Navarrete',
        description:
          'Aviso Legal e información identificativa de Erick Navarrete (Enrique Navarrete Díaz) conforme a la LSSI-CE.',
      },
      backHome: 'Volver al inicio',
      eyebrow: 'INFORMACIÓN LEGAL · LSSI-CE',
      h1: 'Aviso Legal',
      updatedLabel: 'Última actualización: 2026',
      intro:
        'En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se facilitan a continuación los datos identificativos del titular del presente sitio web.',
      sections: [
        {
          title: '1. Titularidad del sitio web y datos identificativos',
          paragraphs: [
            'Sitio web: ericknavarrete.com (marca profesional Erick Navarrete).',
            'Titular: Enrique Navarrete Díaz · NIF: Z3620217E · Domicilio profesional: Oliva, Valencia (España) · CP: 46780.',
            'Correo electrónico de contacto: info@ericknavarrete.com / enavarretediaz@gmail.com · Actividad profesional: Servicios de diseño gráfico, branding, diseño UI/UX y diseño web a medida.',
          ],
        },
        {
          title: '2. Objeto y condiciones de uso',
          paragraphs: [
            'El presente sitio web tiene por objeto mostrar el portafolio profesional de Erick Navarrete, casos de estudio de diseño UI/UX y branding, información sobre servicios de diseño web y canales de contacto directo para la solicitud de presupuestos o colaboraciones profesionales.',
            'El acceso y navegación por este sitio atribuyen la condición de usuario e implican la aceptación plena de las presentes condiciones de uso. El usuario se compromete a hacer un uso adecuado, lícito y respetuoso de los contenidos y formularios disponibles.',
          ],
        },
        {
          title: '3. Propiedad intelectual e industrial',
          paragraphs: [
            'Todos los contenidos de este sitio web —incluyendo a título enunciativo diseños gráficos, logotipos propios, interfaces, maquetación, textos, código fuente y estructura visual— son titularidad de Enrique Navarrete Díaz o cuentan con autorización para su exhibición en portafolio profesional, y están protegidos por la normativa vigente de propiedad intelectual e industrial.',
            'Las marcas, nombres comerciales o logotipos de clientes mostrados en casos de estudio pertenecen a sus respectivos titulares y se muestran exclusivamente con fines informativos para ilustrar trabajos realizados. Queda prohibida la reproducción, distribución o transformación total o parcial de los contenidos sin autorización previa y por escrito.',
          ],
        },
        {
          title: '4. Exclusión de responsabilidad y enlaces externos',
          paragraphs: [
            'El titular no garantiza la ausencia total de interrupciones técnicas ni se responsabiliza de posibles daños derivados de interferencias externas, fallos de red o uso indebido por parte de terceros. Los enlaces externos (como Behance, LinkedIn o WhatsApp) dirigen a plataformas de terceros ajenas al control del titular.',
          ],
        },
        {
          title: '5. Legislación aplicable y jurisdicción',
          paragraphs: [
            'El presente Aviso Legal se rige íntegramente por la legislación española. Para la resolución de cualquier conflicto que pudiera derivarse del acceso o uso del sitio web, las partes se someterán a los Juzgados y Tribunales competentes conforme a la normativa española vigente.',
          ],
        },
      ],
    },
    privacyPolicyPage: {
      seo: {
        title: 'Política de Privacidad | Erick Navarrete',
        description:
          'Política de Privacidad y tratamiento de datos personales de Erick Navarrete (Enrique Navarrete Díaz) conforme al RGPD y la LOPDGDD.',
      },
      backHome: 'Volver al inicio',
      eyebrow: 'PROTECCIÓN DE DATOS · RGPD & LOPDGDD',
      h1: 'Política de Privacidad',
      updatedLabel: 'Última actualización: 2026',
      intro:
        'La presente Política de Privacidad describe cómo se tratan los datos personales facilitados a través de ericknavarrete.com, de conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
      sections: [
        {
          title: '1. Responsable del tratamiento',
          paragraphs: [
            'Responsable: Enrique Navarrete Díaz (Erick Navarrete) · NIF: Z3620217E · Localidad: Oliva, Valencia (España).',
            'Correo de contacto para privacidad y ejercicio de derechos: info@ericknavarrete.com (también disponible en enavarretediaz@gmail.com).',
          ],
        },
        {
          title: '2. Finalidad del tratamiento',
          paragraphs: [
            'Los datos personales proporcionados a través de los formularios de contacto, correo electrónico o mensajería directa (nombre, correo electrónico, teléfono opcional y descripción del proyecto o consulta) se tratan exclusivamente para atender tu solicitud, responder a tu consulta y, en su caso, elaborar y enviarte un presupuesto o propuesta profesional personalizada.',
            'No se utilizan tus datos para envíos publicitarios masivos ni para elaborar perfiles comerciales automatizados.',
          ],
        },
        {
          title: '3. Legitimación',
          paragraphs: [
            'La base jurídica que legitima el tratamiento es la aplicación de medidas precontractuales a petición del interesado (artículo 6.1.b del RGPD) para gestionar tu consulta o presupuesto, así como tu consentimiento expreso (artículo 6.1.a del RGPD), otorgado mediante la marcación de la casilla de aceptación de esta Política de Privacidad y el envío voluntario de tus datos.',
          ],
        },
        {
          title: '4. Conservación de los datos',
          paragraphs: [
            'Los datos se conservarán durante el tiempo estrictamente necesario para responder a tu consulta, gestionar la comunicación o mantener la relación profesional derivada, y posteriormente bloqueados durante los plazos legalmente exigibles para atender posibles responsabilidades.',
          ],
        },
        {
          title: '5. Destinatarios, encargados del tratamiento y transferencias internacionales',
          paragraphs: [
            'No se ceden ni comunican datos personales a terceros, salvo obligación legal expresa.',
            'Para el funcionamiento técnico del sitio web y la recepción de comunicaciones intervienen proveedores tecnológicos que actúan como encargados del tratamiento bajo garantías adecuadas de seguridad y privacidad, incluido el servicio técnico Web3Forms —utilizado exclusivamente para retransmitir de forma segura los datos de los formularios hacia el correo electrónico del titular— y el proveedor de alojamiento web y correo electrónico.',
            'En caso de que la infraestructura técnica de Web3Forms o de los proveedores tecnológicos implique el tratamiento o tránsito de datos fuera del Espacio Económico Europeo, dicho tratamiento se realiza al amparo de las garantías adecuadas previstas en el RGPD (como cláusulas contractuales tipo aprobadas por la Comisión Europea o marcos de adecuación vigentes).',
          ],
        },
        {
          title: '6. Derechos del usuario',
          paragraphs: [
            'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad de tus datos escribiendo un correo electrónico a info@ericknavarrete.com o enavarretediaz@gmail.com indicando tu solicitud.',
            'Asimismo, si consideras que el tratamiento no se ajusta a la normativa vigente, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD, www.aepd.es).',
          ],
        },
        {
          title: '7. Uso de cookies y almacenamiento local',
          paragraphs: [
            'Este sitio web no utiliza cookies publicitarias, analíticas, de perfilado ni de rastreo de terceros. Las preferencias visuales locales de idioma y tema (modo claro/oscuro) funcionan de forma estrictamente local en tu navegador (mediante almacenamiento técnico necesario para la sesión) sin realizar seguimiento personal.',
          ],
        },
      ],
    },
  },
  en: {
    nav: {
      home: 'Home',
      webs: 'Web Design',
      projectsCases: 'Cases',
      allProjectsAnchor: 'View projects on Home',
      docpathCase: 'DocPath Case · SaaS UI/UX',
      zrsocCase: 'ZRSOC Case · Design System',
      trajectory: 'Trajectory',
      contact: 'Contact',
      ctaProposal: 'Request a proposal',
    },
    footerLegal: {
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
    },
    homeLinks: {
      viewCaseDocpath: 'View DocPath case',
      viewCaseZrsoc: 'View ZRSOC case',
      viewFullTrajectory: 'View full trajectory',
    },
    docpath: {
      slug: '/caso-docpath',
      seo: {
        title: 'DocPath Case Study | B2B SaaS UI/UX Redesign',
        description:
          'UI/UX redesign of DocPath’s enterprise CCM/CLM SaaS suite, Figma Design System, and LATAM sales support.',
      },
      backHome: 'Back to home',
      otherCaseLabel: 'Next case: ZRSOC',
      otherCaseRoute: '/caso-zrsoc',
      eyebrow: 'CASE STUDY · B2B SAAS · +20 COUNTRIES',
      metaChips: [
        'UX/UI Designer & Graphic Designer',
        'Sept. 2024 – Nov. 2025',
        'CCM / CLM Suite',
        'Figma · HubSpot · AI',
      ],
      h1: 'UI/UX Redesign & Visual System for a B2B SaaS Suite',
      subtitle:
        'Product interface, Figma Design System, and sales collateral for enterprise software active in 20+ countries.',
      heroImage: '/assets/aistudio/01_DocPath_f2335acd.jpeg',
      heroImageAlt: 'Modular UI/UX redesign and Design System for DocPath SaaS suite',
      contextTitle: 'Context',
      contextText:
        'DocPath builds enterprise document software (CCM/CLM) used across 20+ countries by banks, insurers, and major corporations. Between Sept. 2024 and Nov. 2025, I joined as UX/UI & Graphic Designer to modernize its product UI and commercial channels during its SaaS transition.',
      challengeTitle: 'The Challenge',
      challengeText:
        'The platform had solid engineering, yet its interface felt dated and sales assets across landing pages, brochures, and decks were fragmented during market expansion.',
      whatIDidTitle: 'What I Did',
      whatIDidItems: [
        {
          index: '01',
          title: 'UI Redesign & Figma Design System',
          description:
            'Restructured the web suite with a modular Figma Design System: reusable components, interactive states, tokens, and clean frontend hand-off.',
          tags: ['Figma', 'Design Tokens', 'Component Variants', 'Frontend Hand-off'],
        },
        {
          index: '02',
          title: 'Sales Ecosystem & Commercial Collateral',
          description:
            'Designed B2B landing pages, one-pagers, technical brochures, infographics, sales decks, and scalable HubSpot templates after official 5-week HubSpot training in 2025.',
          tags: ['B2B Landings', 'HubSpot Templates', 'One-pagers & Brochures'],
        },
        {
          index: '03',
          title: 'AI-Assisted Visual Production',
          description:
            'Combined Gemini and Leonardo AI with Envato Pro to speed up campaign visuals while keeping brand consistency.',
          tags: ['Gemini', 'Leonardo AI', 'Envato Pro'],
        },
      ],
      impactTitle: 'Impact & Real Results',
      impactItems: [
        {
          label: 'Frontend Velocity',
          value: 'Faster cycles',
          detail: 'Shorter design-to-dev handoff cycles backed by the documented Figma system.',
        },
        {
          label: 'UI Scalability',
          value: 'Unified suite',
          detail: 'Consistent interface patterns across all SaaS suite modules.',
        },
        {
          label: 'Sales Conversion',
          value: '5 LATAM deals',
          detail:
            'Visual and commercial support closing 5 enterprise contracts across Brazil, Chile, Argentina, Colombia, and Mexico.',
        },
        {
          label: 'Lead Generation',
          value: 'HubSpot flow',
          detail: 'Steady qualified lead capture via optimized HubSpot web templates and emails.',
        },
      ],
      ctaTitle: 'Does your SaaS product need a clear, scalable interface?',
      ctaSubtitle: 'Clear design translating technical products into visible value.',
      ctaPrimary: "Let's work on your project",
      ctaSecondary: 'View full trajectory',
    },
    zrsoc: {
      slug: '/caso-zrsoc',
      seo: {
        title: 'ZRSOC Case Study | Web Design System, UI/UX & Digital Identity',
        description:
          'Atomic Design Figma Web Design System and digital identity for Zulma Reyo School of Consciousness.',
      },
      backHome: 'Back to home',
      otherCaseLabel: 'Previous case: DocPath',
      otherCaseRoute: '/caso-docpath',
      eyebrow: 'CASE STUDY · WEB DESIGN SYSTEM · ATOMIC DESIGN',
      metaChips: [
        'Graphic Designer & UX/UI Designer',
        'Nov. 2025 – Present',
        'International Institution',
        'Figma · Atomic Design · AI',
      ],
      h1: 'Web Design System & Digital Identity for ZRSOC',
      subtitle:
        'Scalable Figma visual system, platform UI/UX, and consistent graphics for an international educational institution.',
      heroImage: '/assets/aistudio/02_ZRSOC_31dca381.jpeg',
      heroImageAlt: 'Atomic Design Figma Web Design System and digital identity for ZRSOC',
      contextTitle: 'Context',
      contextText:
        'Zulma Reyo School of Consciousness (Alquimia Interior) delivers international personal development programs. Since November 2025, I lead its web system and cross-platform visual consistency as Graphic & UX/UI Designer.',
      challengeTitle: 'The Challenge',
      challengeText:
        'Courses, events, and digital materials were growing fast without a unified system to ship new pages and assets quickly on brand.',
      whatIDidTitle: 'What I Did',
      whatIDidItems: [
        {
          index: '01',
          title: 'Web Design System in Figma (Atomic Design)',
          description:
            'Built the Web Design System from scratch with Atomic Design: foundations (type, colors, spacing, grids) and reusable atoms, molecules, and page organisms.',
          tags: ['Atomic Design', 'Foundations', 'Atoms · Molecules · Organisms'],
        },
        {
          index: '02',
          title: 'Digital Art Direction & Web Interface',
          description:
            'Set layout standards for new web sections and unified visual styling across web UI, PDF dossiers, module covers, and decks.',
          tags: ['Web Layouts', 'PDF Dossiers', 'Presentations'],
        },
        {
          index: '03',
          title: 'AI-Enhanced Social & YouTube Content',
          description:
            'Built an agile workflow for social templates and YouTube thumbnails using ChatGPT, Gemini, Canva AI, and Adobe Firefly.',
          tags: ['YouTube Thumbnails', 'ChatGPT & Gemini', 'Adobe Firefly'],
        },
      ],
      impactTitle: 'Impact & Value Delivered',
      impactItems: [
        {
          label: 'Web Infrastructure',
          value: 'Scalable',
          detail: 'Modular base to launch new landing pages and portals much faster.',
        },
        {
          label: 'Brand Coherence',
          value: 'Cross-channel',
          detail: 'Unified visual style across website, study materials, and external channels.',
        },
        {
          label: 'Launch Speed',
          value: 'Agile output',
          detail: 'Consistent delivery pace for global course launches and events.',
        },
      ],
      ctaTitle: 'Looking to organize your brand’s digital presence?',
      ctaSubtitle: 'I build visual systems designed for consistency and execution speed.',
      ctaPrimary: 'Start a conversation',
      ctaSecondary: 'View full trajectory',
    },
    trajectoryPage: {
      seo: {
        title: 'Professional Trajectory | Erick Navarrete — Visual & UI Designer',
        description:
          'Work history, stages, and technical stack of Erick Navarrete (+10 years experience). Available for product teams and select projects.',
      },
      backHome: 'Back to home',
      eyebrow: 'TRAJECTORY & CRAFT · SPAIN',
      h1: 'Trajectory & Profile',
      subtitle:
        'Erick Navarrete — Graphic, Visual & UI Designer. +10 years turning visual complexity into clear interfaces, strong brands, and scalable design systems.',
      availabilityTitle: 'Availability & Profile',
      availabilityItems: [
        {
          label: 'Location',
          value: 'Spain (Oliva, Gandia, Valencia & Palma de Mallorca).',
        },
        {
          label: 'Work mode',
          value: 'Remote, hybrid, or on-site. Open to relocation.',
        },
        {
          label: 'Collaboration',
          value: 'Product teams, design departments, agencies, and select projects.',
        },
      ],
      valueTitle: 'What I Bring From Day 1',
      valueItems: [
        {
          index: '01',
          title: 'Craft & Autonomy',
          description:
            '+10 years solving brand and UI challenges with clear decisions and minimal hand-holding.',
        },
        {
          index: '02',
          title: 'Figma Systems',
          description:
            'Clean component libraries built with Atomic Design and tokens for design and dev teams.',
        },
        {
          index: '03',
          title: 'Cross-Team Flow',
          description:
            'Daily alignment with engineers, marketing, copywriters, and product owners.',
        },
        {
          index: '04',
          title: 'Languages',
          description: 'Native Spanish · English B2 for international teams.',
        },
      ],
      experienceTitle: 'Experience by Stage',
      experienceItems: [
        {
          index: '01',
          company: 'Zulma Reyo School of Consciousness - Alquimia Interior',
          role: 'Graphic Designer & UX/UI Designer',
          period: 'Nov. 2025 – Present',
          location: 'Spain · Remote',
          summary:
            'Focus: Figma Web Design System (Atomic Design) and institutional art direction. · Contribution: Web layouts, PDF dossiers, and YouTube/social graphics with ChatGPT, Gemini, Canva AI & Firefly.',
          highlights: ['Web Design System', 'Digital Art Direction', 'YouTube & AI'],
          caseLink: {
            label: 'View ZRSOC case',
            route: '/caso-zrsoc',
          },
        },
        {
          index: '02',
          company: 'DocPath SaaS',
          role: 'UX/UI Designer & Graphic Designer',
          period: 'Sept. 2024 – Nov. 2025',
          location: 'Spain',
          summary:
            'Focus: UI/UX redesign of CCM/CLM SaaS suite and Figma Design System. · Contribution: LATAM landing pages, brochures, and HubSpot templates (2025 certified training), supporting 5 enterprise deals.',
          highlights: ['CCM/CLM Suite', '5 LATAM Deals', 'HubSpot 2025'],
          caseLink: {
            label: 'View DocPath case',
            route: '/caso-docpath',
          },
        },
        {
          index: '03',
          company: 'Abbagrow Digital Marketing Agency',
          role: 'Graphic Designer & Web Designer',
          period: 'Nov. 2023 – Sept. 2024',
          location: 'Spain',
          summary:
            'Focus: Custom WordPress & Elementor Pro sites and brand identity. · Contribution: Landing pages, brand guidelines, and performance campaign creatives.',
          highlights: ['WordPress & Elementor Pro', 'Brand Identities', 'Performance'],
        },
        {
          index: '04',
          company: 'Bluni Startup',
          role: 'Founding Team Member & UI/Graphic Designer',
          period: '2022 – 2023',
          location: 'Argentina, Mexico & Chile · Remote',
          summary:
            'Focus: Platform UI design and brand architecture (equity founding team). · Contribution: Product work in a 10-person team plus investor pitch deck.',
          highlights: ['Equity Founding Team', 'Platform UI', 'Pitch Deck'],
        },
        {
          index: '05',
          company: 'Mannucia-Paez Marketing Agency',
          role: 'Graphic Designer',
          period: '2018 – 2022',
          location: 'Argentina',
          summary:
            'Focus: Print/digital campaigns, branding, and logotypes. · Contribution: End-to-end execution from initial concept to final delivery.',
          highlights: ['360° Campaigns', 'Visual Identity', 'End-to-End Delivery'],
        },
        {
          index: '06',
          company: 'Dirección General de Escuelas — Government of Mendoza',
          role: 'Graphic Designer',
          period: '2014 – 2021',
          location: 'Argentina',
          summary:
            'Focus: Visual communication across 7 provincial and national education programs. · Contribution: Editorial materials, educational kits, and public campaigns.',
          highlights: ['7 Educational Programs', 'Editorial Design', 'Public Campaigns'],
        },
      ],
      stackTitle: 'Technical Stack, Methodologies & Education',
      stackGroups: [
        {
          category: 'UI/UX',
          items: [
            'Figma (Design Systems, Atomic Design & Tokens)',
            'Wireframing & Prototyping',
            'Information Architecture & Dev Hand-off',
          ],
        },
        {
          category: 'Branding & Graphic',
          items: [
            'Adobe Creative Suite: Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign & Editorial Layout',
          ],
        },
        {
          category: 'Development, Marketing & AI',
          items: [
            'WordPress + Elementor Pro',
            'HubSpot (Email Marketing & Templates)',
            'AI: Gemini, ChatGPT, Adobe Firefly',
            'Agile / Scrum / Sprints',
          ],
        },
      ],
      educationTitle: 'Education & Training',
      educationItems: [
        {
          title: 'Higher Technician Degree in Graphic Design',
          institution: 'Instituto Superior Manuel Belgrano, Mendoza',
          detail: 'Foundation in visual communication, typography, and editorial craft.',
        },
        {
          title: 'Official HubSpot Email Marketing & Templates Training',
          institution: 'HubSpot Official Team · 5 weeks (2025)',
          detail: 'Modular HubSpot templates and lead-capture flows.',
        },
        {
          title: 'Continuous Training in UI/UX, Design Systems, Frontend Basics & Product Design',
          institution: 'Platzi',
          detail: 'Ongoing specialization in design systems and digital product.',
        },
      ],
      ctaTitle: 'Think my profile fits what your team needs?',
      ctaSubtitle: 'Ready to bring visual craft, speed, and clear design systems to your project.',
      ctaDownloadCv: 'Download CV (PDF)',
      ctaEmail: 'Contact via Email',
      ctaLinkedin: 'LinkedIn',
      ctaFormLink: 'Go to quick form',
    },
    contactPage: {
      seo: {
        title: 'Contact | Erick Navarrete — Web & UI/UX Designer',
        description:
          'Tell me what you need in 4 quick steps and I will prepare a clear proposal with no obligation.',
      },
      backHome: 'Back to Home',
      browserUrl: 'ericknavarrete.es/contact',
      modeBrowser: 'Browser',
      modePc: 'PC / MacBook',
    },
    websPage: {
      seo: {
        title: 'Business Web Design in Spain | Erick Navarrete',
        description:
          'Clean, fast, custom websites so visitors understand what you offer in seconds and reach out with confidence.',
      },
      backHome: 'Back to home',
      eyebrow: 'BUSINESS WEB DESIGN · SPAIN',
      h1: 'If your website is poorly built, they leave for your competitor.',
      subtitle:
        'When visitors hit slow speeds or clutter, they close the tab and message someone else. I build fast, clear sites so people grasp what you do in seconds.',
      heroWhatsappCta: 'Chat on WhatsApp',
      heroFormCta: 'Request a web proposal',
      heroHighlights: ['Custom design', 'Fast on mobile', 'Direct collaboration'],
      browserShowcase: {
        domain: 'yourbusiness.es',
        tabLegacy: 'Current site ❌',
        tabRedesigned: 'Redesigned site ✓',
        deviceDesktop: 'Desktop',
        deviceMobile: 'Mobile',
        footerHint:
          'Click above to compare a cluttered site versus a clear one.',
        legacy: {
          brand: 'COMPANY LTD.',
          navItems: [
            'Home',
            'Company',
            'History',
            'Mission',
            'Gallery',
            'Blog',
            'News',
            'Contact',
          ],
          headline: 'Welcome to our official website — Quality and commitment since 2008',
          body: 'We are an established multidisciplinary organization offering holistic solutions tailored to each client with corporate excellence and continuous improvement for many years.',
          buriedCta: 'Submit inquiry',
          alertTag: '⚠ Slow load · Unclear offer · No visible mobile CTA',
        },
        redesigned: {
          brand: 'Your Business',
          topCta: 'Book a call',
          trustBadge: 'SPAIN · DIRECT SERVICE',
          headline: 'Professional solutions for your home or company, without the wait',
          services: [
            {
              title: 'Clear diagnosis',
              detail: 'Straightforward scope from minute one.',
            },
            {
              title: 'Fixed quote',
              detail: 'Realistic timelines with zero fine print.',
            },
            {
              title: '1-on-1 support',
              detail: 'Direct contact via WhatsApp.',
            },
          ],
          socialProof: '★★★★★ 4.9 · Reply in under 24 hrs',
          whatsappCta: 'WhatsApp',
          appointmentCta: 'Book a call',
        },
      },
      costEyebrow: '01 · THE COST OF A NEGLECTED WEBSITE',
      costTitle: 'It is not just aesthetics: it is revenue slipping away every week',
      costSubtitle: 'Every point of friction costs real calls and inquiries.',
      costBlocks: [
        {
          title: '01 · You lose trust in 3 seconds',
          description:
            'Clients compare you on Google against 3 other options. A dated or messy site looks neglected even when your work is great.',
          scenarioTag: 'FIRST IMPRESSION',
          scenarioDetail: 'Visitors decide if they trust you before reading the second paragraph.',
        },
        {
          title: '02 · You lose mobile visitors',
          description:
            'Over 70% browse from their phone. If they have to pinch-zoom or hunt for your contact button, they leave.',
          scenarioTag: 'MOBILE EXPERIENCE',
          scenarioDetail: 'A hidden button or broken smartphone menu kills inquiries on the spot.',
        },
        {
          title: '03 · You lose leads to clearer communicators',
          description:
            'The best business does not always win—the one that explains most clearly what it does and what to do next wins.',
          scenarioTag: 'OFFER CLARITY',
          scenarioDetail: 'Clear messaging turns far more visits into actual quote requests.',
        },
      ],
      processEyebrow: '02 · HOW WE FIX IT',
      processTitle: 'A clear, fast website built to capture inquiries',
      processSubtitle: 'Click each stage to preview how your site goes from messy to client-ready.',
      processSteps: [
        {
          tabLabel: '01 · Message',
          title: '01 · We clarify your message and structure',
          description: 'We define what you offer, what sets you apart, and the main action to take.',
          mockupHeader: 'STAGE 01 · MESSAGE ARCHITECTURE',
          mockupUrl: 'yourbusiness.es/structure',
          mockupBadge: 'CLEAR WIREFRAME',
          interactiveItems: [
            {
              id: 'hook',
              label: 'Direct headline',
              detail: 'What you do and solve in one clear line above the fold.',
            },
            {
              id: 'proof',
              label: 'Real differentiator',
              detail: 'Concrete reasons to pick you without generic filler.',
            },
            {
              id: 'cta',
              label: 'Single clear action',
              detail: 'Visible button to book, request a quote, or chat on WhatsApp.',
            },
          ],
          previewHeadline: 'Your service explained in 5 seconds, with zero guesswork.',
          previewSubcopy: 'Clear structure so visitors know what you offer before scrolling.',
          previewAction: 'Validate structure',
        },
        {
          tabLabel: '02 · UI Design',
          title: '02 · Custom UI design with real craft',
          description: 'Clean hierarchy, crisp typography, and true mobile & desktop polish.',
          mockupHeader: 'STAGE 02 · FIGMA VISUAL SYSTEM',
          mockupUrl: 'yourbusiness.es/ui-design',
          mockupBadge: 'BESPOKE UI',
          interactiveItems: [
            {
              id: 'type',
              label: 'Readable type',
              detail: 'AA/AAA contrast and comfortable sizes on smartphone screens.',
            },
            {
              id: 'grid',
              label: 'Visual hierarchy',
              detail: 'Clean blocks guiding eyes naturally toward your CTA.',
            },
            {
              id: 'mobile',
              label: 'True responsive',
              detail: 'Exact fit on small screens with zero clipped elements.',
            },
          ],
          previewHeadline: 'A cohesive visual look matching the quality of your work.',
          previewSubcopy: 'Custom brand aesthetics—sharp on desktop, effortless on mobile.',
          previewAction: 'Inspect UI layer',
        },
        {
          tabLabel: '03 · Launch',
          title: '03 · Launched with direct contact & GDPR',
          description: 'Ready-to-tap WhatsApp, email, forms, fast load speeds, and clean legal setup.',
          mockupHeader: 'STAGE 03 · LAUNCH & LEAD CAPTURE',
          mockupUrl: 'yourbusiness.es/live',
          mockupBadge: 'READY TO CONVERT',
          interactiveItems: [
            {
              id: 'wa',
              label: 'WhatsApp & Email',
              detail: 'One-tap contact with pre-filled context.',
            },
            {
              id: 'speed',
              label: 'Lightweight load',
              detail: 'No bloated scripts or annoying popups.',
            },
            {
              id: 'rgpd',
              label: 'Clean GDPR',
              detail: 'Clear legal pages and domain registered under your name.',
            },
          ],
          previewHeadline: 'Fast website live, 100% yours, with zero lock-in contracts.',
          previewSubcopy: 'Ready to capture real inquiries from day one.',
          previewAction: 'Test direct contact',
        },
      ],
      mobileSearch: {
        eyebrow: '03 · MOBILE SEARCH · FAST DECISION',
        title: 'Your client searches on mobile. If the journey breaks, they pick someone else.',
        subtitle:
          '73% of local searches start on mobile, 84% check online before calling, and 75% decide in under 30 minutes.',
        metrics: [
          { value: '73 %', label: 'local searches on mobile' },
          { value: '84 %', label: 'check online before visiting' },
          { value: '< 30 min', label: 'typical decision window' },
        ],
        journeyGoodLabel: 'Clear site & booking ✓',
        journeyBadLabel: 'Missing or broken site ✕',
        stepPrefix: 'Step',
        nextStepLabel: 'Next step',
        replayLabel: 'Restart flow',
        goodSteps: {
          tab: 'Mobile search',
          searchQuery: 'trusted local service near me',
          businessName: 'Your Business · Spain',
          rating: '4.9 ★★★★★ (128 reviews)',
          snippet: 'Verified website · Fast reply and online booking.',
          actionBtn: 'Open mobile site',
          webBadge: 'MOBILE-READY · FAST LOAD',
          webHeadline: 'Professional service without delays',
          webSubcopy: 'Explains what you offer in seconds with a top booking button.',
          webPrimaryBtn: 'Book appointment',
          webSecondaryBtn: 'Direct WhatsApp',
          confirmTitle: 'Booking / inquiry sent',
          confirmDetail: 'Your customer submits the request from their phone in seconds.',
          confirmBadge: 'Lead captured ✓',
        },
        badSteps: {
          tab: 'Mobile search',
          searchQuery: 'trusted local service near me',
          businessName: 'Business With Broken Site',
          rating: '4.2 ★★★★☆',
          snippet: 'No clear website or outdated page unsuited for phones.',
          actionBtn: 'Try opening site',
          errorTitle: 'Site loads slowly or breaks on mobile',
          errorDetail: 'Tiny text, stalled loading, and no visible button to book.',
          errorTag: 'Critical friction ✕',
          errorActionBtn: 'Back to Google',
          lostTitle: 'User goes back to Google and picks another',
          lostDetail: 'In 30 seconds they close your listing and pick the next clear site.',
          competitorName: 'Competitor · Clear site & 1-click booking',
          lostBadge: 'Lead lost ✕',
        },
      },
      bento: {
        eyebrow: '04 · EVERYTHING IN PLACE FROM DAY ONE',
        title: 'What is included.',
        card1Title: 'Custom design.',
        card1Subtitle: 'Overview, services, work showcase, reviews, and direct contact.',
        card1Pills: ['Peluquería Lucía', 'Taller Martín', 'Reformas Pérez'],
        card1FooterLabel: 'Demo examples',
        card2Title: 'Built for mobile.',
        card2Subtitle: 'Where clients actually search for you.',
        card2CallBtn: 'Call',
        card2WhatsappBtn: 'WhatsApp',
        card3Title: 'WhatsApp & contact form.',
        card3Subtitle: 'Let clients message you without hunting for your number.',
        card3ChatMsg: 'Hi, I would like to book an appointment for Thursday afternoon.',
        card3FormLabel: 'Your website form',
        card3FormMsg: 'Hi, I would like a quote to renovate our bathroom.',
        card4Title: 'Domain in your name.',
        card4Subtitle: 'Registered under your name from day one.',
        card4Domain: 'yourbusiness.com',
        card4OwnerLabel: 'Owner:',
        card4OwnerValue: 'Your business',
        card4PropertyLabel: 'Ownership:',
        card4PropertyValue: '100% yours from day 1',
        card5Title: 'Connected to Google.',
        card5Subtitle: 'Foundational SEO and Google Business pointing to your site.',
        card5BusinessName: 'Taller Martín · Open',
        card5Status: 'Google Business · Linked',
        card5Actions: ['Website', 'Directions', 'Call'],
        card6Title: 'Legally compliant from day one.',
        card6Subtitle: 'Legal notice and privacy policy with your real business details.',
        card6Docs: ['Legal notice', 'Privacy policy'],
        card6Note: 'Zero tracking cookies or third-party ad scripts.',
        card7Title: 'Cookie-free.',
        card7Subtitle: 'No intrusive banners and instant loading speed.',
        card7Row1: '🔒 Connection is secure',
        card7Row2: '🍪 Cookies: 0 in use',
        card8Title: 'Live launch verification.',
        card8Subtitle: 'We test every flow live together before handover.',
        card8Checks: [
          'On mobile and desktop',
          'WhatsApp button',
          'Contact form',
          'Legal pages',
        ],
      },
      faq: {
        eyebrow: 'Common questions',
        title: 'What clients usually ask.',
        items: [
          {
            question: 'I already have plenty of work—why do I need a website?',
            answer:
              'Precisely to organize what you offer, filter out poor-fit inquiries, and stop repeating the same basics while keeping a ready base for future campaigns.',
          },
          {
            question: 'I already have a website.',
            answer:
              'We can audit what you have to spot outdated sections or friction and rebuild what hurts leads without discarding what works.',
          },
          {
            question: 'What if I want to make changes or add sections after launch?',
            answer:
              'You can request targeted tweaks or new sections anytime; small fixes are handled quickly and larger expansions are scoped separately.',
          },
          {
            question: 'What if I do not like the initial demo?',
            answer:
              'We validate each stage before locking it. If anything misses the mark early on, we adjust it within the process before launch.',
          },
          {
            question: 'How long does it take?',
            answer:
              'It depends on scope and feedback speed. A focused landing page or business site usually comes together in just a few weeks.',
          },
          {
            question: 'What do I need to get started?',
            answer:
              'Your main goal, key services to feature, rough notes or copy, your logo (if you have one), and your contact channels.',
          },
          {
            question: 'Do I own the website?',
            answer:
              'Yes. Your domain is registered in your name from day one, and if you ever move providers, you get a complete copy of the site.',
          },
          {
            question: 'Is there any lock-in contract?',
            answer:
              'Zero lock-in. Once delivered, the site is yours and any future updates are agreed separately only if you ask for them.',
          },
          {
            question: 'Why does my website not need a cookie banner?',
            answer:
              'Because it sets zero ad, analytics, or third-party tracking cookies—keeping only essentials makes the experience cleaner.',
          },
          {
            question: 'Will your branding appear on my website?',
            answer:
              'Your brand stays front and center everywhere. A subtle footer credit is only added if you explicitly agree.',
          },
        ],
      },
      formEyebrow: '06 · WEB PROPOSAL',
      formTitle: 'Tell me what you need',
      formSubtitle: 'Share your details or paste your current URL and I will send a direct proposal.',
      formNameLabel: 'Your name',
      formNamePlaceholder: 'e.g. Laura Martínez',
      formEmailLabel: 'Your email',
      formEmailPlaceholder: 'name@yourbusiness.com',
      formTypeLabel: 'What kind of website are you looking for?',
      formTypes: ['Landing Page', 'Corporate Website', 'Website Redesign', 'Custom Build'],
      formNeedLabel: 'What do you need? (or link to your current website)',
      formNeedPlaceholder: 'Briefly describe your business, goal, or paste your current URL.',
      formSubmitBtn: 'Request web proposal',
      formErrorRequired: 'Please enter your name and project details to continue.',
      formErrorEmail: 'Please enter a valid email address.',
      formSentTitle: 'Web inquiry sent!',
      formSentSubtitle:
        'I have received your inquiry and will reply soon. Direct WhatsApp is also available below.',
    },
    legalNoticePage: {
      seo: {
        title: 'Legal Notice | Erick Navarrete',
        description:
          'Legal Notice and identifying information for Erick Navarrete (Enrique Navarrete Díaz) under Spanish LSSI-CE.',
      },
      backHome: 'Back to Home',
      eyebrow: 'LEGAL INFORMATION · LSSI-CE',
      h1: 'Legal Notice',
      updatedLabel: 'Last updated: 2026',
      intro:
        'In compliance with Article 10 of Spanish Law 34/2002 (LSSI-CE), the identifying details of the website owner are provided below.',
      sections: [
        {
          title: '1. Website Ownership & Identifying Details',
          paragraphs: [
            'Website: ericknavarrete.com (professional brand Erick Navarrete).',
            'Owner: Enrique Navarrete Díaz · Tax ID (NIF): Z3620217E · Professional Location: Oliva, Valencia (Spain) · Postal Code: 46780.',
            'Contact Email: info@ericknavarrete.com / enavarretediaz@gmail.com · Activity: Graphic design, branding, UI/UX design & custom web design services.',
          ],
        },
        {
          title: '2. Purpose & Terms of Use',
          paragraphs: [
            'This website showcases the professional portfolio of Erick Navarrete, UI/UX and branding case studies, web design services, and direct contact channels for project quotes or team collaborations.',
            'Accessing this site implies acceptance of these terms of use and a commitment to lawful, respectful use of its content and forms.',
          ],
        },
        {
          title: '3. Intellectual & Industrial Property',
          paragraphs: [
            'All graphic designs, layouts, interfaces, copy, source code, and brand assets created by the owner are protected by applicable intellectual property laws. Client trademarks displayed in case studies remain the property of their respective owners and are shown solely as portfolio work.',
          ],
        },
        {
          title: '4. Liability & External Links',
          paragraphs: [
            'The owner is not liable for temporary technical interruptions or third-party external platforms linked from this website (such as Behance, LinkedIn, or WhatsApp).',
          ],
        },
        {
          title: '5. Applicable Law & Jurisdiction',
          paragraphs: [
            'This Legal Notice is governed by Spanish law, and any dispute shall be submitted to the competent courts in Spain.',
          ],
        },
      ],
    },
    privacyPolicyPage: {
      seo: {
        title: 'Privacy Policy | Erick Navarrete',
        description:
          'Privacy Policy and personal data processing notice for Erick Navarrete (Enrique Navarrete Díaz) under GDPR and Spanish LOPDGDD.',
      },
      backHome: 'Back to Home',
      eyebrow: 'DATA PROTECTION · GDPR & LOPDGDD',
      h1: 'Privacy Policy',
      updatedLabel: 'Last updated: 2026',
      intro:
        'This Privacy Policy explains how personal data shared via ericknavarrete.com is handled in accordance with Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).',
      sections: [
        {
          title: '1. Data Controller',
          paragraphs: [
            'Controller: Enrique Navarrete Díaz (Erick Navarrete) · NIF: Z3620217E · Location: Oliva, Valencia (Spain).',
            'Privacy Contact: info@ericknavarrete.com (also reachable at enavarretediaz@gmail.com).',
          ],
        },
        {
          title: '2. Purpose of Processing',
          paragraphs: [
            'Personal data provided via contact forms, email, or direct messaging (name, email, optional phone, and project or inquiry details) is processed solely to handle your request, answer your inquiry, and, where applicable, prepare and send you a tailored quote or professional proposal.',
            'Your data is never used for bulk marketing communications or automated commercial profiling.',
          ],
        },
        {
          title: '3. Legal Basis',
          paragraphs: [
            'Processing is based on taking pre-contractual steps at the request of the data subject (Article 6.1.b GDPR) to handle your inquiry or quote, as well as your explicit consent (Article 6.1.a GDPR) provided by checking the Privacy Policy acceptance box and voluntarily submitting your data.',
          ],
        },
        {
          title: '4. Data Retention',
          paragraphs: [
            'Data is kept strictly for the time necessary to respond to your inquiry, manage communications, or maintain any resulting professional relationship, and thereafter blocked for the statutory periods required to address potential legal liabilities.',
          ],
        },
        {
          title: '5. Recipients, Processors & International Transfers',
          paragraphs: [
            'Personal data is never sold or disclosed to third parties unless required by law.',
            'For the technical operation of the website and communication delivery, technology providers act as data processors under appropriate security and privacy safeguards, including the technical service Web3Forms—used solely to securely relay form submissions to the owner’s email address—and the web hosting and email provider.',
            'Where the technical infrastructure of Web3Forms or technology providers involves processing or transit of data outside the European Economic Area, such processing takes place under appropriate GDPR safeguards (such as European Commission Standard Contractual Clauses or applicable adequacy frameworks).',
          ],
        },
        {
          title: '6. Your Rights',
          paragraphs: [
            'You may exercise your rights of access, rectification, erasure, restriction of processing, objection, and portability at any time by writing to info@ericknavarrete.com or enavarretediaz@gmail.com.',
            'Likewise, if you believe that processing does not comply with applicable regulations, you have the right to lodge a complaint with the Spanish Data Protection Agency (AEPD, www.aepd.es).',
          ],
        },
        {
          title: '7. Cookies & Local Storage',
          paragraphs: [
            'This website uses no advertising, analytics, profiling, or third-party tracking cookies. Local visual preferences for language and theme (light/dark mode) operate strictly locally in your browser (using technical storage necessary for the session) without personal tracking.',
          ],
        },
      ],
    },
  },
  ca: {
    nav: {
      home: 'Inici',
      webs: 'Webs',
      projectsCases: 'Casos',
      allProjectsAnchor: 'Veure projectes a l’Inici',
      docpathCase: 'Cas DocPath · SaaS UI/UX',
      zrsocCase: 'Cas ZRSOC · Design System',
      trajectory: 'Trajectòria',
      contact: 'Contacte',
      ctaProposal: 'Demana la teua proposta',
    },
    footerLegal: {
      legalNotice: 'Avís Legal',
      privacyPolicy: 'Política de Privacitat',
    },
    homeLinks: {
      viewCaseDocpath: 'Veure cas DocPath',
      viewCaseZrsoc: 'Veure cas ZRSOC',
      viewFullTrajectory: 'Veure trajectòria completa',
    },
    docpath: {
      slug: '/caso-docpath',
      seo: {
        title: 'Cas DocPath | Redisseny UI/UX de Suite SaaS B2B',
        description:
          'Redisseny d’interfície de la suite SaaS CCM/CLM de DocPath, Design System en Figma i suport comercial a LATAM.',
      },
      backHome: 'Tornar a l’inici',
      otherCaseLabel: 'Següent cas: ZRSOC',
      otherCaseRoute: '/caso-zrsoc',
      eyebrow: 'CAS D’ESTUDI · SAAS B2B · +20 PAÏSOS',
      metaChips: [
        'UX/UI Designer & Graphic Designer',
        'Set. 2024 – Nov. 2025',
        'Suite CCM / CLM',
        'Figma · HubSpot · IA',
      ],
      h1: 'Redisseny UI/UX i Sistema Visual per a Suite SaaS B2B',
      subtitle:
        'Interfície de producte, Design System en Figma i peces comercials per a programari B2B actiu en més de 20 països.',
      heroImage: '/assets/aistudio/01_DocPath_f2335acd.jpeg',
      heroImageAlt: 'Redisseny UI/UX i Design System modular per a la suite SaaS DocPath',
      contextTitle: 'Context',
      contextText:
        'DocPath desenvolupa programari empresarial de gestió documental (CCM/CLM) en +20 països per a banca, assegurances i grans corporacions. Entre set. 2024 i nov. 2025 em vaig sumar com a UX/UI & Graphic Designer per modernitzar les seues interfícies i canals comercials en plena transició a SaaS.',
      challengeTitle: 'El Repte',
      challengeText:
        'El programari tenia una base tècnica sòlida, però la seua interfície estava desactualitzada i el material comercial (landings, fullets i presentacions) estava dispers en plena expansió internacional.',
      whatIDidTitle: 'Què Vaig Fer',
      whatIDidItems: [
        {
          index: '01',
          title: 'Redisseny UI i Sistema de Disseny en Figma',
          description:
            'Vaig reestructurar la suite web amb un Design System modular en Figma: components, variants, estats interactius, tokens i hand-off documentat per a frontend.',
          tags: ['Figma', 'Design Tokens', 'Component Variants', 'Hand-off Frontend'],
        },
        {
          index: '02',
          title: 'Ecosistema de Vendes i Materials Comercials',
          description:
            'Vaig dissenyar landings B2B, one-pagers, brochures tècnics, infografies, decks executius i plantilles en HubSpot després de completar la seua formació oficial de 5 setmanes el 2025.',
          tags: ['Landing Pages B2B', 'HubSpot Templates', 'One-pagers & Brochures'],
        },
        {
          index: '03',
          title: 'Producció Visual amb IA',
          description:
            'Vaig integrar Gemini i Leonardo AI juntament amb Envato Pro per agilitzar recursos visuals i campanyes mantenint coherència corporativa.',
          tags: ['Gemini', 'Leonardo AI', 'Envato Pro'],
        },
      ],
      impactTitle: 'Impacte i Resultats Reals',
      impactItems: [
        {
          label: 'Desenvolupament Frontend',
          value: 'Iteració àgil',
          detail: 'Menys temps entre disseny i codi gràcies al sistema documentat en Figma.',
        },
        {
          label: 'Escalabilitat UI',
          value: 'Suite homogènia',
          detail: 'Criteri visual unificat entre tots els mòduls de la suite SaaS.',
        },
        {
          label: 'Conversió Comercial',
          value: '5 contractes LATAM',
          detail:
            'Suport gràfic en el tancament de 5 contractes corporatius a Brasil, Xile, Argentina, Colòmbia i Mèxic.',
        },
        {
          label: 'Captació de Leads',
          value: 'Flux HubSpot',
          detail: 'Captació contínua mitjançant plantilles web i emails optimitzats en HubSpot.',
        },
      ],
      ctaTitle: 'El teu producte SaaS necessita una interfície clara i escalable?',
      ctaSubtitle: 'Disseny clar per a traduir producte tècnic en valor visible.',
      ctaPrimary: 'Treballem en el teu projecte',
      ctaSecondary: 'Veure trajectòria completa',
    },
    zrsoc: {
      slug: '/caso-zrsoc',
      seo: {
        title: 'Cas ZRSOC | Web Design System, UI/UX i Identitat Digital',
        description:
          'Web Design System en Figma amb Atomic Design i identitat digital per a Zulma Reyo School of Consciousness.',
      },
      backHome: 'Tornar a l’inici',
      otherCaseLabel: 'Cas anterior: DocPath',
      otherCaseRoute: '/caso-docpath',
      eyebrow: 'CAS D’ESTUDI · WEB DESIGN SYSTEM · ATOMIC DESIGN',
      metaChips: [
        'Graphic Designer & UX/UI Designer',
        'Nov. 2025 – Actualitat',
        'Institució Internacional',
        'Figma · Atomic Design · IA',
      ],
      h1: 'Web Design System i Identitat Digital per a ZRSOC',
      subtitle:
        'Sistema visual escalable en Figma, UI/UX web i peces gràfiques consistents per a una institució educativa internacional.',
      heroImage: '/assets/aistudio/02_ZRSOC_31dca381.jpeg',
      heroImageAlt: 'Web Design System en Figma amb Atomic Design i identitat digital per a ZRSOC',
      contextTitle: 'Context',
      contextText:
        'Zulma Reyo School of Consciousness (Alquimia Interior) imparteix programes internacionals de desenvolupament personal. Des de novembre de 2025 lidere com a Graphic & UX/UI Designer el seu sistema web i la coherència gràfica entre canals.',
      challengeTitle: 'El Repte',
      challengeText:
        'El volum de cursos, esdeveniments i publicacions creixia ràpid sense un sistema unificat que permetera llançar pàgines i peces amb agilitat i estil propi.',
      whatIDidTitle: 'Què Vaig Fer',
      whatIDidItems: [
        {
          index: '01',
          title: 'Web Design System en Figma (Atomic Design)',
          description:
            'Vaig crear des de zero el sistema web en Figma amb Atomic Design: foundations (tipografia, color, espaiat, grids) i llibreria escalable d’àtoms, molècules i organismes.',
          tags: ['Atomic Design', 'Foundations', 'Àtoms · Molècules · Organismes'],
        },
        {
          index: '02',
          title: 'Direcció Visual Digital i Interfície Web',
          description:
            'Vaig definir pautes de maquetació per a noves seccions web i vaig alinear el llenguatge visual en dossiers PDF, portades de mòduls i presentacions.',
          tags: ['Maquetació Web', 'Dossiers PDF', 'Presentacions'],
        },
        {
          index: '03',
          title: 'Optimització de Continguts i Gràfics amb IA',
          description:
            'Vaig muntar un flux àgil per a xarxes i miniatures de YouTube recolzat en ChatGPT, Gemini, Canva AI i Adobe Firefly.',
          tags: ['YouTube Thumbnails', 'ChatGPT & Gemini', 'Adobe Firefly'],
        },
      ],
      impactTitle: 'Impacte i Valor Aportat',
      impactItems: [
        {
          label: 'Infraestructura Web',
          value: 'Escalable',
          detail: 'Base modular per a publicar noves pàgines i landings en molt menys temps.',
        },
        {
          label: 'Coherència de Marca',
          value: 'Multiplataforma',
          detail: 'Identitat coherent entre web oficial, materials d’estudi i canals externs.',
        },
        {
          label: 'Velocitat de Llançament',
          value: 'Producció àgil',
          detail: 'Ritme constant per a llançaments de cursos i esdeveniments globals.',
        },
      ],
      ctaTitle: 'Vols ordenar la presència digital de la teua marca?',
      ctaSubtitle: 'Construïsc sistemes visuals que donen coherència i velocitat de treball.',
      ctaPrimary: 'Iniciar una conversa',
      ctaSecondary: 'Veure trajectòria completa',
    },
    trajectoryPage: {
      seo: {
        title: 'Trajectòria Professional | Erick Navarrete — Visual & UI Designer',
        description:
          'Experiència professional, etapes i stack d’Erick Navarrete (+10 anys). Dissenyador UI/UX i Gràfic disponible per a equips i projectes.',
      },
      backHome: 'Tornar a l’inici',
      eyebrow: 'TRAJECTÒRIA I CRITERI · ESPANYA',
      h1: 'Trajectòria i Perfil',
      subtitle:
        'Erick Navarrete — Graphic, Visual & UI Designer. +10 anys ordenant interfícies clares, marques i sistemes de disseny escalables.',
      availabilityTitle: 'Disponibilitat i Perfil',
      availabilityItems: [
        {
          label: 'Ubicació',
          value: 'Espanya (Oliva, Gandia, València i Palma de Mallorca).',
        },
        {
          label: 'Modalitat',
          value: 'Remot, híbrid o presencial. Obert a mobilitat.',
        },
        {
          label: 'Col·laboració',
          value: 'Equips de producte, disseny o agències, i projectes independents.',
        },
      ],
      valueTitle: 'El Que Aporte Des del Dia 1',
      valueItems: [
        {
          index: '01',
          title: 'Criteri i Autonomia',
          description:
            '+10 anys resolent marca i interfície amb decisions clares i sense supervisió constant.',
        },
        {
          index: '02',
          title: 'Sistemes en Figma',
          description:
            'Components ordenats amb Atomic Design i tokens llestos per a disseny i desenvolupament.',
        },
        {
          index: '03',
          title: 'Treball Cross-Team',
          description:
            'Coordinació diària amb desenvolupament, màrqueting, copy i producte sense friccions.',
        },
        {
          index: '04',
          title: 'Idiomes',
          description: 'Espanyol nadiu · Anglès B2 per a entorns internacionals.',
        },
      ],
      experienceTitle: 'Experiència per Etapes',
      experienceItems: [
        {
          index: '01',
          company: 'Zulma Reyo School of Consciousness - Alquimia Interior',
          role: 'Graphic Designer & UX/UI Designer',
          period: 'Nov. 2025 – Actualitat',
          location: 'Espanya · Remot',
          summary:
            'Enfocament: Web Design System en Figma (Atomic Design) i direcció visual institucional. · Aportació: Maquetació web, dossiers PDF i peces per a xarxes/YouTube amb ChatGPT, Gemini, Canva AI i Firefly.',
          highlights: ['Web Design System', 'Direcció Visual Web', 'YouTube & IA'],
          caseLink: {
            label: 'Veure cas ZRSOC',
            route: '/caso-zrsoc',
          },
        },
        {
          index: '02',
          company: 'DocPath SaaS',
          role: 'UX/UI Designer & Graphic Designer',
          period: 'Set. 2024 – Nov. 2025',
          location: 'Espanya',
          summary:
            'Enfocament: Redisseny UI/UX de suite CCM/CLM i Design System en Figma. · Aportació: Landings, brochures i plantilles HubSpot (formació oficial 2025), acompanyant el tancament de 5 contractes a LATAM.',
          highlights: ['Suite CCM/CLM', '5 contractes LATAM', 'HubSpot 2025'],
          caseLink: {
            label: 'Veure cas DocPath',
            route: '/caso-docpath',
          },
        },
        {
          index: '03',
          company: 'Abbagrow Agència de Màrqueting Digital',
          role: 'Graphic Designer & Web Designer',
          period: 'Nov. 2023 – Set. 2024',
          location: 'Espanya',
          summary:
            'Enfocament: Disseny web en WordPress i Elementor Pro i identitat visual. · Aportació: Landings, manuals de marca i peces per a campanyes de performance marketing.',
          highlights: ['WordPress & Elementor Pro', 'Identitats de Marca', 'Performance'],
        },
        {
          index: '04',
          company: 'Bluni Startup',
          role: 'Founding Team Member & UI/Graphic Designer',
          period: '2022 – 2023',
          location: 'Argentina, Mèxic i Xile · Remot',
          summary:
            'Enfocament: Disseny UI de plataforma digital i arquitectura de marca (equip fundador amb equity). · Aportació: Producte treballat en equip de 10 persones i pitch deck per a inversors.',
          highlights: ['Equity Founding Team', 'UI Plataforma', 'Pitch Deck'],
        },
        {
          index: '05',
          company: 'Mannucia-Paez Agència de Màrqueting',
          role: 'Graphic Designer',
          period: '2018 – 2022',
          location: 'Argentina',
          summary:
            'Enfocament: Campanyes impreses i digitals, branding i logotips. · Aportació: Direcció i entrega integral de peces des del concepte fins a producció final.',
          highlights: ['Campanyes 360°', 'Identitat Visual', 'Entrega Integral'],
        },
        {
          index: '06',
          company: 'Dirección General de Escuelas — Govern de Mendoza',
          role: 'Graphic Designer',
          period: '2014 – 2021',
          location: 'Argentina',
          summary:
            'Enfocament: Comunicació visual per a 7 programes educatius provincials i nacionals. · Aportació: Disseny editorial, material pedagògic i campanyes públiques en equip multidisciplinari.',
          highlights: ['7 Programes Educatius', 'Disseny Editorial', 'Campanyes Públiques'],
        },
      ],
      stackTitle: 'Stack Tècnic, Metodologies i Formació',
      stackGroups: [
        {
          category: 'UI/UX',
          items: [
            'Figma (Design Systems, Atomic Design & Tokens)',
            'Wireframing & Prototyping',
            'Arquitectura d’Informació & Hand-off',
          ],
        },
        {
          category: 'Branding & Graphic',
          items: [
            'Adobe Creative Suite: Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign & Maquetació Editorial',
          ],
        },
        {
          category: 'Desenvolupament, Màrqueting & IA',
          items: [
            'WordPress + Elementor Pro',
            'HubSpot (Email Marketing & Templates)',
            'IA: Gemini, ChatGPT, Adobe Firefly',
            'Metodologies Agile / Scrum / Sprints',
          ],
        },
      ],
      educationTitle: 'Formació',
      educationItems: [
        {
          title: 'Tecnicatura Superior en Disseny Gràfic',
          institution: 'Instituto Superior Manuel Belgrano, Mendoza',
          detail: 'Base en comunicació visual, tipografia i disseny editorial.',
        },
        {
          title: 'Capacitació oficial HubSpot Email Marketing & Templates',
          institution: 'Equip oficial de HubSpot · 5 setmanes (2025)',
          detail: 'Plantilles modulars i fluxos de captació en HubSpot.',
        },
        {
          title: 'Formació contínua en UI/UX, Design Systems, Frontend Bàsic i Product Design',
          institution: 'Platzi',
          detail: 'Actualització contínua en sistemes de disseny i producte digital.',
        },
      ],
      ctaTitle: 'El meu perfil encaixa amb el que el teu equip necessita?',
      ctaSubtitle: 'Preparat per a sumar criteri visual, ritme i sistemes clars al teu projecte.',
      ctaDownloadCv: 'Descarregar CV en PDF',
      ctaEmail: 'Contactar per Email',
      ctaLinkedin: 'LinkedIn',
      ctaFormLink: 'Anar al formulari ràpid',
    },
    contactPage: {
      seo: {
        title: 'Contacte | Erick Navarrete — Dissenyador Web i UI/UX',
        description:
          'Explica’m què necessites en 4 passos i et prepare una proposta clara sense compromís.',
      },
      backHome: 'Tornar a l’Inici',
      browserUrl: 'ericknavarrete.es/contacte',
      modeBrowser: 'Navegador',
      modePc: 'PC / MacBook',
    },
    websPage: {
      seo: {
        title: 'Disseny Web per a Negocis a Espanya | Erick Navarrete',
        description:
          'Webs netes, ràpides i a mida perquè entenguen què fas en segons i et contacten sense dubtar.',
      },
      backHome: 'Tornar a l’inici',
      eyebrow: 'DISSENY WEB PER A NEGOCIS · ESPANYA',
      h1: 'Si la teua web està mal feta, se’n van a la teua competència.',
      subtitle:
        'Si algú entra al teu negoci i troba lentitud o desordre, tanca la pestanya i escriu a un altre. Dissenye webs ràpides i clares perquè entenguen què fas en segons.',
      heroWhatsappCta: 'Parlar per WhatsApp',
      heroFormCta: 'Demanar proposta web',
      heroHighlights: ['Disseny a mida', 'Ràpida en mòbil', 'Tracte directe'],
      browserShowcase: {
        domain: 'elteunegoci.es',
        tabLegacy: 'Web actual ❌',
        tabRedesigned: 'Web renovada ✓',
        deviceDesktop: 'Desktop',
        deviceMobile: 'Mòbil',
        footerHint:
          'Fes clic amunt per a comparar una web confusa enfront d’una web clara.',
        legacy: {
          brand: 'EMPRESA S.L.',
          navItems: [
            'Inici',
            'Empresa',
            'Història',
            'Missió',
            'Galeria',
            'Blog',
            'Notícies',
            'Contacte',
          ],
          headline: 'Benvinguts a la nostra pàgina oficial — Qualitat i compromís des de 2008',
          body: 'Som una organització multidisciplinària amb àmplia experiència que ofereix tota classe de solucions integrals adaptades a cada client amb excel·lència corporativa i millora contínua des de fa anys.',
          buriedCta: 'Enviar consulta',
          alertTag: '⚠ Lenta · Oferta confusa · Sense CTA clar en mòbil',
        },
        redesigned: {
          brand: 'El Teu Negoci',
          topCta: 'Demanar cita',
          trustBadge: 'ESPANYA · ATENCIÓ DIRECTA',
          headline: 'Solucions professionals per a la teua llar o empresa, sense esperes',
          services: [
            {
              title: 'Diagnòstic clar',
              detail: 'Explicació directa des del minut u.',
            },
            {
              title: 'Pressupost tancat',
              detail: 'Terminis reals sense lletra xicoteta.',
            },
            {
              title: 'Suport 1 a 1',
              detail: 'Contacte immediat per WhatsApp.',
            },
          ],
          socialProof: '★★★★★ 4,9 · Resposta en menys de 24 h',
          whatsappCta: 'WhatsApp',
          appointmentCta: 'Demanar cita',
        },
      },
      costEyebrow: '01 · EL COST D’UNA WEB DESCUIDADA',
      costTitle: 'No és només estètica: són diners que s’escapen cada setmana',
      costSubtitle: 'Cada trava a la teua pàgina redueix les telefonades i consultes reals.',
      costBlocks: [
        {
          title: '01 · Perds confiança en 3 segons',
          description:
            'El client et compara a Google amb 3 negocis més. Una web vella o desordenada transmet abandó encara que treballes bé.',
          scenarioTag: 'PRIMERA IMPRESSIÓ',
          scenarioDetail: 'Qui entra decideix si confia en el teu negoci abans de llegir el segon paràgraf.',
        },
        {
          title: '02 · Perds visites des del mòbil',
          description:
            'Més del 70 % entra des del telèfon. Si han de fer zoom o buscar on escriure’t, se’n van.',
          scenarioTag: 'EXPERIÈNCIA MÒBIL',
          scenarioDetail: 'Un botó ocult o un menú trencat en mòbil frena la consulta a l’instant.',
        },
        {
          title: '03 · Perds consultes davant qui comunica millor',
          description:
            'No sempre guanya el millor servei, sinó el que explica més clar què fa i quin és el següent pas.',
          scenarioTag: 'CLAREDAT COMERCIAL',
          scenarioDetail: 'Una proposta ordenada converteix més visites en pressupostos reals.',
        },
      ],
      processEyebrow: '02 · COM HO RESOLGUEM',
      processTitle: 'Una web clara, ràpida i llesta per a captar clients',
      processSubtitle: 'Prem cada fase per a veure com passa la teua web del desordre a captar clients.',
      processSteps: [
        {
          tabLabel: '01 · Missatge',
          title: '01 · Ordenem el teu missatge i estructura',
          description: 'Definim què ofereixes, què et diferencia i quina acció vols que faça qui entra.',
          mockupHeader: 'FASE 01 · ARQUITECTURA DE MISSATGE',
          mockupUrl: 'elteunegoci.es/estructura',
          mockupBadge: 'WIREFRAME CLAR',
          interactiveItems: [
            {
              id: 'hook',
              label: 'Titular directe',
              detail: 'Què fas i què resols en una sola frase amunt.',
            },
            {
              id: 'proof',
              label: 'Diferencial real',
              detail: 'Motius concrets per a triar-te sense farciment.',
            },
            {
              id: 'cta',
              label: 'Únic objectiu',
              detail: 'Botó visible per a demanar cita, pressupost o WhatsApp.',
            },
          ],
          previewHeadline: 'El teu servei explicat en 5 segons, sense marrades.',
          previewSubcopy: 'Estructura clara per a saber què contracten abans de fer scroll.',
          previewAction: 'Validar arquitectura',
        },
        {
          tabLabel: '02 · Disseny UI',
          title: '02 · Dissenyem a mida amb criteri UI',
          description:
            'Jerarquia visual neta, tipografia llegible i adaptació real a mòbil i escriptori.',
          mockupHeader: 'FASE 02 · SISTEMA VISUAL EN FIGMA',
          mockupUrl: 'elteunegoci.es/disseny-ui',
          mockupBadge: 'UI A MIDA',
          interactiveItems: [
            {
              id: 'type',
              label: 'Tipografia llegible',
              detail: 'Contrast AA/AAA i mides còmodes en mòbil.',
            },
            {
              id: 'grid',
              label: 'Jerarquia visual',
              detail: 'Blocs nets que porten la vista directe al contacte.',
            },
            {
              id: 'mobile',
              label: 'Responsive real',
              detail: 'Ajust exacte en pantalles xicotetes sense talls.',
            },
          ],
          previewHeadline: 'Imatge sòlida a l’altura real de la teua faena.',
          previewSubcopy: 'Estètica coherent amb la teua marca, àgil en telèfon i ordinador.',
          previewAction: 'Revisar vista UI',
        },
        {
          tabLabel: '03 · Publicació',
          title: '03 · Publiquem amb contacte directe i RGPD',
          description: 'WhatsApp, email i formulari llestos, càrrega ràpida i base legal al dia.',
          mockupHeader: 'FASE 03 · LLANÇAMENT I CAPTACIÓ',
          mockupUrl: 'elteunegoci.es/publicada',
          mockupBadge: 'LLESTA PER A CONVERTIR',
          interactiveItems: [
            {
              id: 'wa',
              label: 'WhatsApp & Email',
              detail: 'Accés en 1 clic amb missatge preparat.',
            },
            {
              id: 'speed',
              label: 'Càrrega lleugera',
              detail: 'Sense scripts pesats ni bàners molestos.',
            },
            {
              id: 'rgpd',
              label: 'RGPD net',
              detail: 'Textos legals clars i domini al teu nom.',
            },
          ],
          previewHeadline: 'Web ràpida en marxa, 100 % teua i sense permanències.',
          previewSubcopy: 'Llista per a rebre consultes des del primer dia.',
          previewAction: 'Provar contacte directe',
        },
      ],
      mobileSearch: {
        eyebrow: '03 · CERCA MÒBIL · DECISIÓ RÀPIDA',
        title: 'El teu client et busca al mòbil. Si el recorregut falla, se’n va amb un altre.',
        subtitle:
          'El 73 % de les cerques locals comencen al mòbil, el 84 % revisa online abans de telefonar i el 75 % decideix en menys de 30 minuts.',
        metrics: [
          { value: '73 %', label: 'cerques locals en mòbil' },
          { value: '84 %', label: 'consulta online abans d’anar' },
          { value: '< 30 min', label: 'temps habitual de decisió' },
        ],
        journeyGoodLabel: 'Web clara i cita ✓',
        journeyBadLabel: 'Sense web o trencada ✕',
        stepPrefix: 'Pas',
        nextStepLabel: 'Següent pas',
        replayLabel: 'Tornar a l’inici',
        goodSteps: {
          tab: 'Resultat mòbil',
          searchQuery: 'servei professional prop de mi',
          businessName: 'El Teu Negoci · Espanya',
          rating: '4,9 ★★★★★ (128 ressenyes)',
          snippet: 'Web verificada · Resposta ràpida i cita online.',
          actionBtn: 'Obrir web al mòbil',
          webBadge: 'MÒBIL OPTIMITZAT · CÀRREGA RÀPIDA',
          webHeadline: 'Atenció professional sense esperes',
          webSubcopy: 'Explica què fas en segons i mostra el contacte amunt.',
          webPrimaryBtn: 'Demanar cita / consulta',
          webSecondaryBtn: 'WhatsApp directe',
          confirmTitle: 'Cita / consulta enviada',
          confirmDetail: 'El client envia la seua sol·licitud des del mòbil en segons.',
          confirmBadge: 'Consulta captada ✓',
        },
        badSteps: {
          tab: 'Resultat mòbil',
          searchQuery: 'servei professional prop de mi',
          businessName: 'Negoci Amb Web Descuidada',
          rating: '4,2 ★★★★☆',
          snippet: 'Sense enllaç clar o pàgina antiga sense adaptar.',
          actionBtn: 'Intentar obrir web',
          errorTitle: 'La web tarda o es veu tallada en mòbil',
          errorDetail: 'Textos diminuts, càrrega lenta i cap botó visible per a contactar.',
          errorTag: 'Fricció crítica ✕',
          errorActionBtn: 'Eixir i tornar a Google',
          lostTitle: 'L’usuari torna a Google i tria un altre',
          lostDetail: 'En 30 segons tanca la teua fitxa i escriu a la següent opció.',
          competitorName: 'Competència · Web clara i cita en 1 clic',
          lostBadge: 'Client perdut ✕',
        },
      },
      bento: {
        eyebrow: '04 · TOT EN ORDRE DES DEL PRIMER DIA',
        title: 'Què inclou.',
        card1Title: 'Disseny a mida.',
        card1Subtitle: 'Presentació, serveis, treballs, ressenyes i contacte.',
        card1Pills: ['Peluquería Lucía', 'Taller Martín', 'Reformas Pérez'],
        card1FooterLabel: 'Exemples de demo',
        card2Title: 'Feta per al mòbil.',
        card2Subtitle: 'Des d’on et busquen els teus clients.',
        card2CallBtn: 'Telefonar',
        card2WhatsappBtn: 'WhatsApp',
        card3Title: 'WhatsApp i formulari.',
        card3Subtitle: 'Perquè escriguen sense buscar el teu número.',
        card3ChatMsg: 'Hola, volia demanar cita per a dijous de vesprada.',
        card3FormLabel: 'Formulari de la teua web',
        card3FormMsg: 'Hola, volia demanar pressupost per a reformar el bany.',
        card4Title: 'Domini al teu nom.',
        card4Subtitle: 'Registrat al teu nom des del primer dia.',
        card4Domain: 'elteunegoci.com',
        card4OwnerLabel: 'Titular:',
        card4OwnerValue: 'El teu negoci',
        card4PropertyLabel: 'Propietat:',
        card4PropertyValue: '100 % teua des del dia 1',
        card5Title: 'Connectada amb Google.',
        card5Subtitle: 'SEO base i fitxa de Google Business apuntant a la web.',
        card5BusinessName: 'Taller Martín · Obert',
        card5Status: 'Google Business · Enllaçat',
        card5Actions: ['Lloc web', 'Com arribar-hi', 'Telefonar'],
        card6Title: 'Legal des del primer dia.',
        card6Subtitle: 'Avís legal i política de privacitat amb les teues dades reals.',
        card6Docs: ['Avís legal', 'Política de privacitat'],
        card6Note: 'Sense cookies analítiques ni rastrejadors de tercers.',
        card7Title: 'Sense cookies.',
        card7Subtitle: 'Sense bàners invasius i càrrega instantània.',
        card7Row1: '🔒 La connexió és segura',
        card7Row2: '🍪 Cookies: 0 en ús',
        card8Title: 'Publicació comprovada.',
        card8Subtitle: 'Revisem amb tu en viu que tot funciona.',
        card8Checks: [
          'En el mòbil i en l’ordinador',
          'Botó de WhatsApp',
          'Formulari',
          'Textos legals',
        ],
      },
      faq: {
        eyebrow: 'Dubtes habituals',
        title: 'El que ens pregunten.',
        items: [
          {
            question: 'Tinc molta faena, per a què vull una web?',
            answer:
              'Precisament per a ordenar el que ofereixes, filtrar consultes i no repetir sempre el mateix. A més deixa llesta una base sòlida per a futures campanyes.',
          },
          {
            question: 'Ja tinc web.',
            answer:
              'Podem auditar l’actual per a detectar parts antiquades o confuses i refer el que frena consultes sense perdre el que sí que funciona.',
          },
          {
            question: 'I si després de publicar vull fer canvis o afegir alguna cosa?',
            answer:
              'Pots demanar ajustos puntuals o noves seccions quan ho necessites; els retocs menors es resolen ràpid i les ampliacions es pressuposten a banda.',
          },
          {
            question: 'I si no m’agrada la demo?',
            answer:
              'Validem cada etapa abans de tancar-la. Si alguna cosa de la proposta inicial no encaixa, l’ajustem dins del procés abans de publicar.',
          },
          {
            question: 'Quant tarda?',
            answer:
              'Depén de l’abast i de la rapidesa amb què tinguem textos i referències. Una landing o web de presentació sol quedar llesta en poques setmanes.',
          },
          {
            question: 'Què necessite per a començar?',
            answer:
              'Objectiu principal, serveis que vols mostrar, notes o textos base, el teu logo (si existeix) i els canals de contacte a connectar.',
          },
          {
            question: 'La web és meua?',
            answer:
              'Sí. El domini es registra al teu nom des del dia u i, si decideixes canviar de proveïdor, t’emportes una còpia íntegra.',
          },
          {
            question: 'Hi ha permanència?',
            answer:
              'Cap. Una vegada entregada la web és teua i qualsevol millora futura s’acorda per separat si la demanes.',
          },
          {
            question: 'Per què la meua web no porta avís de cookies?',
            answer:
              'Perquè no instal·la cookies publicitàries ni rastrejadors de tercers. En usar només allò necessari per a funcionar, la navegació queda neta.',
          },
          {
            question: 'Ix la vostra marca a la meua web?',
            answer:
              'La teua marca és la protagonista total de la pàgina. Qualsevol crèdit discret al peu només s’hi afig si tu estàs d’acord.',
          },
        ],
      },
      formEyebrow: '06 · PROPOSTA WEB',
      formTitle: 'Conta’m què necessites',
      formSubtitle: 'Deixa les teues dades o enganxa l’enllaç de la teua web actual i t’envie una proposta directa.',
      formNameLabel: 'El teu nom',
      formNamePlaceholder: 'Ex. Laura Martínez',
      formEmailLabel: 'El teu email',
      formEmailPlaceholder: 'nom@elteunegoci.com',
      formTypeLabel: 'Quin tipus de web busques?',
      formTypes: ['Landing Page', 'Web Corporativa', 'Redisseny Web', 'A mida'],
      formNeedLabel: 'Què necessites? (o enllaç de la teua web actual)',
      formNeedPlaceholder: 'Explica’m el teu negoci, objectiu o enganxa la teua URL actual.',
      formSubmitBtn: 'Demanar proposta web',
      formErrorRequired: 'Per favor, completa el teu nom i què necessites.',
      formErrorEmail: 'Introdueix un email vàlid.',
      formSentTitle: 'Sol·licitud web enviada!',
      formSentSubtitle:
        'He rebut la teua consulta i et respondré prompte. També tens WhatsApp directe avall.',
    },
    legalNoticePage: {
      seo: {
        title: 'Avís Legal | Erick Navarrete',
        description:
          'Avís Legal i informació identificativa d’Erick Navarrete (Enrique Navarrete Díaz) conforme a la LSSI-CE.',
      },
      backHome: 'Tornar a l’inici',
      eyebrow: 'INFORMACIÓ LEGAL · LSSI-CE',
      h1: 'Avís Legal',
      updatedLabel: 'Última actualització: 2026',
      intro:
        'En compliment de l’article 10 de la Llei 34/2002 (LSSI-CE), es faciliten les dades identificatives del titular del present lloc web.',
      sections: [
        {
          title: '1. Titularitat del lloc web i dades identificatives',
          paragraphs: [
            'Lloc web: ericknavarrete.com (marca professional Erick Navarrete).',
            'Titular: Enrique Navarrete Díaz · NIF: Z3620217E · Domicili professional: Oliva, València (Espanya) · CP: 46780.',
            'Correu electrònic de contacte: info@ericknavarrete.com / enavarretediaz@gmail.com · Activitat professional: Serveis de disseny gràfic, branding, disseny UI/UX i disseny web a mida.',
          ],
        },
        {
          title: '2. Objecte i condicions d’ús',
          paragraphs: [
            'Aquest lloc web mostra el portafoli professional d’Erick Navarrete, casos d’estudi i serveis de disseny web, així com vies de contacte directe per a pressupostos o col·laboracions.',
          ],
        },
        {
          title: '3. Propietat intel·lectual i industrial',
          paragraphs: [
            'Tots els dissenys, textos, interfícies i codi propi són titularitat d’Enrique Navarrete Díaz i estan protegits per la normativa vigent. Les marques mostrades als casos d’estudi pertanyen als seus respectius titulars.',
          ],
        },
        {
          title: '4. Exclusió de responsabilitat',
          paragraphs: [
            'El titular no es responsabilitza d’interrupcions tècniques alienes ni del contingut de plataformes externes enllaçades.',
          ],
        },
        {
          title: '5. Legislació aplicable',
          paragraphs: [
            'Aquest Avís Legal es regeix per la legislació espanyola i els jutjats i tribunals competents.',
          ],
        },
      ],
    },
    privacyPolicyPage: {
      seo: {
        title: 'Política de Privacitat | Erick Navarrete',
        description:
          'Política de Privacitat d’Erick Navarrete (Enrique Navarrete Díaz) conforme al RGPD i la LOPDGDD.',
      },
      backHome: 'Tornar a l’inici',
      eyebrow: 'PROTECCIÓ DE DADES · RGPD & LOPDGDD',
      h1: 'Política de Privacitat',
      updatedLabel: 'Última actualització: 2026',
      intro:
        'Aquesta Política de Privacitat informa sobre el tractament de les dades personals facilitades a través d’ericknavarrete.com, d’acord amb el RGPD i la LOPDGDD.',
      sections: [
        {
          title: '1. Responsable del tractament',
          paragraphs: [
            'Responsable: Enrique Navarrete Díaz (Erick Navarrete) · NIF: Z3620217E · Localitat: Oliva, València (Espanya).',
            'Correu de contacte per a privacitat i exercici de drets: info@ericknavarrete.com (també disponible a enavarretediaz@gmail.com).',
          ],
        },
        {
          title: '2. Finalitat del tractament',
          paragraphs: [
            'Les dades personals facilitades a través dels formularis de contacte, correu electrònic o missatgeria directa (nom, correu electrònic, telèfon opcional i descripció del projecte o consulta) es tracten exclusivament per a atendre la teua sol·licitud, respondre a la teua consulta i, si escau, elaborar i enviar-te un pressupost o proposta professional personalitzada.',
            'No s’utilitzen les teues dades per a enviaments publicitaris massius ni per a elaborar perfils comercials automatitzats.',
          ],
        },
        {
          title: '3. Legitimació',
          paragraphs: [
            'La base jurídica que legitima el tractament és l’aplicació de mesures precontractuals a petició de la persona interessada (article 6.1.b del RGPD) per a gestionar la teua consulta o pressupost, així com el teu consentiment exprés (article 6.1.a del RGPD), atorgat en marcar la casella d’acceptació d’aquesta Política de Privacitat i enviar voluntàriament les teues dades.',
          ],
        },
        {
          title: '4. Conservació de les dades',
          paragraphs: [
            'Les dades es conservaran durant el temps estrictament necessari per a respondre a la teua consulta, gestionar la comunicació o mantindre la relació professional derivada, i posteriorment bloquejades durant els terminis legalment exigibles per a atendre possibles responsabilitats.',
          ],
        },
        {
          title: '5. Destinataris, encarregats del tractament i transferències internacionals',
          paragraphs: [
            'No se cedeixen ni comuniquen dades personals a tercers, llevat d’obligació legal expressa.',
            'Per al funcionament tècnic del lloc web i la recepció de comunicacions intervenen proveïdors tecnològics que actuen com a encarregats del tractament sota garanties adequades de seguretat i privacitat, inclòs el servei tècnic Web3Forms —utilitzat exclusivament per a retransmetre de manera segura les dades dels formularis cap al correu electrònic del titular— i el proveïdor d’allotjament web i correu electrònic.',
            'En cas que la infraestructura tècnica de Web3Forms o dels proveïdors tecnològics implique el tractament o trànsit de dades fora de l’Espai Econòmic Europeu, aquest tractament es realitza a l’empara de les garanties adequades previstes en el RGPD (com clàusules contractuals tipus aprovades per la Comissió Europea o marcs d’adequació vigents).',
          ],
        },
        {
          title: '6. Drets de l’usuari',
          paragraphs: [
            'Pots exercir en qualsevol moment els teus drets d’accés, rectificació, supressió, limitació del tractament, oposició i portabilitat de les teues dades escrivint un correu electrònic a info@ericknavarrete.com o enavarretediaz@gmail.com indicant la teua sol·licitud.',
            'Així mateix, si consideres que el tractament no s’ajusta a la normativa vigent, tens dret a presentar una reclamació davant l’Agència Espanyola de Protecció de Dades (AEPD, www.aepd.es).',
          ],
        },
        {
          title: '7. Ús de cookies i emmagatzematge local',
          paragraphs: [
            'Aquest lloc web no utilitza cookies publicitàries, analítiques, de perfilatge ni de rastreig de tercers. Les preferències visuals locals d’idioma i tema (mode clar/fosc) funcionen de manera estrictament local al teu navegador (mitjançant emmagatzematge tècnic necessari per a la sessió) sense fer seguiment personal.',
          ],
        },
      ],
    },
  },
};
