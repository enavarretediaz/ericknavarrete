export type AppRoute =
  | '/'
  | '/webs'
  | '/caso-docpath'
  | '/caso-zrsoc'
  | '/trayectoria'
  | '/contacto'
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
    title: 'Erick Navarrete | Diseñador Web y Gráfico en Oliva y Gandía · UI/UX',
    description:
      'Erick Navarrete: diseñador web, diseñador gráfico y UX/UI con +10 años de experiencia. Webs a medida y marca para negocios en Oliva, Gandía, La Safor y Valencia.',
  },
  en: {
    title: 'Erick Navarrete | Web & Graphic Designer in Oliva & Gandia · UI/UX',
    description:
      'Erick Navarrete: web, graphic, and UI/UX designer with +10 years of experience. Custom websites and brand systems for businesses in Oliva, Gandia, Valencia, and remote.',
  },
  ca: {
    title: 'Erick Navarrete | Dissenyador Web i Gràfic a Oliva i Gandia · UI/UX',
    description:
      'Erick Navarrete: dissenyador web, dissenyador gràfic i UX/UI amb +10 anys d’experiència. Webs a mida i marca per a negocis a Oliva, Gandia, La Safor i València.',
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
      viewCaseDocpath: 'Ver caso completo: DocPath',
      viewCaseZrsoc: 'Ver caso completo: ZRSOC',
      viewFullTrajectory: 'Ver mi trayectoria completa',
    },
    docpath: {
      slug: '/caso-docpath',
      seo: {
        title: 'Caso DocPath | Rediseño UI/UX de Suite SaaS B2B y Materiales Comerciales',
        description:
          'Descubre cómo lideré el rediseño de la interfaz de la suite SaaS CCM/CLM de DocPath, la creación de su Design System en Figma y el soporte visual comercial en LATAM.',
      },
      backHome: 'Volver a Inicio',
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
        'Diseño de interfaz de usuario, construcción de Design System escalable en Figma y desarrollo de piezas de captación comercial para software empresarial presente en más de 20 países.',
      heroImage: '/assets/aistudio/01_DocPath_f2335acd.jpeg',
      heroImageAlt: 'Rediseño UI/UX y Design System modular para la suite SaaS DocPath',
      contextTitle: 'Contexto',
      contextText:
        'DocPath es una compañía multinacional especializada en soluciones de software para la gestión de documentos empresariales (CCM/CLM), operando en más de 20 países y dando servicio a grandes instituciones bancarias, aseguradoras y corporaciones. Durante mi gestión como UX/UI Designer & Graphic Designer (Sept. 2024 – Nov. 2025), me integré para impulsar la modernización visual de sus productos digitales y la profesionalización de su presencia en canales de venta digital dentro del marco de su transición hacia un modelo SaaS.',
      challengeTitle: 'El Reto',
      challengeText:
        'El software contaba con una arquitectura robusta y años de validación en el mercado, pero su interfaz visual necesitaba actualizarse a los estándares de las aplicaciones web modernas y la comunicación visual estaba fragmentada entre landings, folletos y presentaciones comerciales durante la expansión a nuevos mercados.',
      whatIDidTitle: 'Qué Hice',
      whatIDidItems: [
        {
          index: '01',
          title: 'Rediseño UI y Sistema de Diseño en Figma',
          description:
            'Lideré la reestructuración visual completa de la suite de aplicaciones web de DocPath; construí un Design System modular en Figma basado en componentes reutilizables, variantes complejas, estados interactivos y tokens de diseño (color, tipografía, espaciado); documenté el hand-off para desarrollo frontend.',
          tags: ['Figma', 'Design Tokens', 'Component Variants', 'Hand-off Frontend'],
        },
        {
          index: '02',
          title: 'Ecosistema de Ventas y Materiales Comerciales',
          description:
            'Diseñé e implementé landing pages orientadas a la conversión de leads B2B, one-pagers, brochures técnicos, infografías y presentaciones ejecutivas, además de plantillas escalables en HubSpot (tras capacitación oficial de 5 semanas impartida por el equipo de HubSpot en 2025).',
          tags: ['Landing Pages B2B', 'HubSpot Templates', 'One-pagers & Brochures'],
        },
        {
          index: '03',
          title: 'Producción Visual con IA',
          description:
            'Integré herramientas de IA generativa (Gemini, Leonardo AI) junto con Envato Pro para agilizar activos visuales y material publicitario manteniendo coherencia visual y calidad corporativa.',
          tags: ['Gemini', 'Leonardo AI', 'Envato Pro'],
        },
      ],
      impactTitle: 'Impacto y Resultados Reales',
      impactItems: [
        {
          label: 'Desarrollo Frontend',
          value: 'Iteración ágil',
          detail:
            'Reducción drástica en tiempos de iteración gráfica gracias al Design System documentado en Figma.',
        },
        {
          label: 'Escalabilidad UI',
          value: 'Suite homogénea',
          detail:
            'Consistencia visual homogénea entre módulos de la suite SaaS durante su transición digital.',
        },
        {
          label: 'Conversión Comercial',
          value: '5 contratos LATAM',
          detail:
            'Acompañamiento gráfico en el cierre de 5 contratos con grandes empresas en LATAM (Brasil, Chile, Argentina, Colombia y México) en menos de un año.',
        },
        {
          label: 'Captación de Leads',
          value: 'Flujo HubSpot',
          detail:
            'Flujo constante de prospectos cualificados mediante nuevas plantillas web y emails optimizados en HubSpot.',
        },
      ],
      ctaTitle: '¿Tu producto SaaS necesita una interfaz clara y escalable?',
      ctaSubtitle:
        'Diseños que conectan la complejidad técnica con la claridad visual que necesitan tus clientes.',
      ctaPrimary: 'Trabajemos en tu proyecto',
      ctaSecondary: 'Ver mi trayectoria completa',
    },
    zrsoc: {
      slug: '/caso-zrsoc',
      seo: {
        title: 'Caso ZRSOC | Web Design System, UI/UX e Identidad Digital',
        description:
          'Arquitectura de diseño web y desarrollo de un Web Design System en Figma basado en Atomic Design para Zulma Reyo School of Consciousness.',
      },
      backHome: 'Volver a Inicio',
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
        'Estructuración visual escalable, diseño UI/UX de plataforma web y producción de activos gráficos de alta consistencia para una institución educativa internacional.',
      heroImage: '/assets/aistudio/02_ZRSOC_31dca381.jpeg',
      heroImageAlt: 'Web Design System en Figma bajo Atomic Design e identidad digital para ZRSOC',
      contextTitle: 'Contexto',
      contextText:
        'Zulma Reyo School of Consciousness (Alquimia Interior) es una institución internacional dedicada a la enseñanza y divulgación de programas de desarrollo personal y conocimiento intuitivo avanzado. Desde noviembre de 2025 hasta la actualidad, trabajo como Graphic Designer & UX/UI Designer, liderando la definición gráfica, el sistema web y la coherencia visual de la institución en sus distintas plataformas digitales.',
      challengeTitle: 'El Reto',
      challengeText:
        'La escuela manejaba un volumen creciente de contenido formativo, eventos y publicaciones digitales sin una estructura de diseño unificada que permitiera publicar nuevas páginas web, carteles y recursos digitales con rapidez sin perder sofisticación estética ni autonomía del equipo de contenidos.',
      whatIDidTitle: 'Qué Hice',
      whatIDidItems: [
        {
          index: '01',
          title: 'Web Design System en Figma (Atomic Design)',
          description:
            'Diseñé desde cero el Web Design System aplicando Atomic Design; definí foundations (tipografías jerárquicas, paletas cromáticas armónicas, escalas de espaciado y grids adaptativos para escritorio y móvil); creé la biblioteca de componentes reutilizables desde átomos (botones, inputs, iconos) y moléculas (tarjetas de curso, testimonios) hasta organismos complejos (secciones hero, tablas de programas, footers).',
          tags: ['Atomic Design', 'Foundations', 'Átomos · Moléculas · Organismos'],
        },
        {
          index: '02',
          title: 'Dirección Visual Digital e Interfaz Web',
          description:
            'Establecí pautas formales para la maquetación de nuevas secciones de la web institucional y unifiqué el estilo visual entre interfaz web y materiales complementarios (dossiers en PDF, portadas de módulos formativos y presentaciones).',
          tags: ['Maquetación Web', 'Dossiers PDF', 'Presentaciones'],
        },
        {
          index: '03',
          title: 'Optimización de Contenidos y Gráficos con IA',
          description:
            'Implementé un flujo optimizado para redes sociales y YouTube con plantillas y miniaturas (thumbnails), integrando IA generativa (ChatGPT, Gemini, Canva AI, Adobe Firefly) manteniendo la identidad de marca.',
          tags: ['YouTube Thumbnails', 'ChatGPT & Gemini', 'Adobe Firefly'],
        },
      ],
      impactTitle: 'Impacto y Valor Aportado',
      impactItems: [
        {
          label: 'Infraestructura Web',
          value: 'Escalable',
          detail:
            'Infraestructura escalable para crear nuevas páginas y landings formativas en menos tiempo.',
        },
        {
          label: 'Consistencia Global',
          value: 'Multi-plataforma',
          detail:
            'Coherencia de marca entre web oficial, materiales de estudio y canales externos.',
        },
        {
          label: 'Velocidad de Lanzamiento',
          value: 'Producción ágil',
          detail:
            'Producción agilizada ante lanzamientos de cursos o eventos globales.',
        },
      ],
      ctaTitle: '¿Buscando elevar la presencia digital e interfaz de tu marca?',
      ctaSubtitle:
        'Construyo sistemas visuales que garantizan coherencia, elegancia y velocidad de trabajo.',
      ctaPrimary: 'Iniciar una conversación',
      ctaSecondary: 'Explorar mi perfil profesional',
    },
    trajectoryPage: {
      seo: {
        title: 'Trayectoria Profesional | Erick Navarrete — Visual & UI Designer',
        description:
          'Perfil profesional, historia laboral y stack técnico de Erick Navarrete (+10 años de experiencia). Diseñador UI/UX y Gráfico disponible para equipos y proyectos.',
      },
      backHome: 'Volver a Inicio',
      eyebrow: 'PERFIL PROFESIONAL · +10 AÑOS DE EXPERIENCIA',
      h1: 'Trayectoria & Perfil Profesional',
      subtitle:
        'Erick Navarrete — Graphic, Visual & UI Designer. +10 años transformando complejidad visual en interfaces claras, marcas sólidas y sistemas de diseño escalables.',
      availabilityTitle: 'Disponibilidad y Perfil',
      availabilityItems: [
        {
          label: 'Ubicación y disponibilidad',
          value: 'Residencia en España (Oliva / Gandía / Valencia / Palma de Mallorca).',
        },
        {
          label: 'Modalidad',
          value:
            'Remoto, Híbrido o Presencial. Abierto a movilidad y reubicación por proyecto o posición.',
        },
        {
          label: 'Colaboración',
          value:
            'Incorporación a equipos de producto, departamentos de diseño o agencias digitales, y también disponible para proyectos independientes seleccionados.',
        },
      ],
      valueTitle: 'Lo Que Aporto a Tu Equipo Desde El Día 1',
      valueItems: [
        {
          index: '01',
          title: 'Criterio Visual y Autonomía',
          description:
            '+10 años resolviendo comunicación gráfica y diseño de interfaz con decisiones fundamentadas sin supervisión constante.',
        },
        {
          index: '02',
          title: 'Sistemas Escalables en Figma',
          description:
            'Bibliotecas de componentes ordenadas, accesibles y documentadas con Atomic Design y Design Tokens para acelerar el trabajo con diseño y desarrollo.',
        },
        {
          index: '03',
          title: 'Comunicación Fluida Cross-Team',
          description:
            'Experiencia directa con desarrolladores frontend/backend, marketing, copywriters y product owners. Cero fricción entre diseño y producción.',
        },
        {
          index: '04',
          title: 'Idiomas',
          description: 'Español nativo + Inglés B2 para entornos internacionales.',
        },
      ],
      experienceTitle: 'Experiencia Profesional Completa',
      experienceItems: [
        {
          index: '01',
          company: 'Zulma Reyo School of Consciousness - Alquimia Interior',
          role: 'Graphic Designer & UX/UI Designer',
          period: 'Nov. 2025 – Actualidad',
          location: 'España · Remoto',
          summary:
            'Diseño de Web Design System en Figma bajo Atomic Design, pautas de maquetación web y comunicación institucional, y piezas/miniaturas para redes y YouTube con ChatGPT, Gemini, Canva AI y Firefly.',
          highlights: ['Web Design System (Atomic Design)', 'Dirección Visual Web', 'YouTube & IA'],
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
            'Liderazgo del rediseño UI/UX de suite CCM/CLM en transición SaaS, Design System en Figma, landings/one-pagers/brochures para expansión en LATAM (acompañando el cierre de 5 contratos con grandes corporaciones) y plantillas de email en HubSpot (capacitación oficial de 5 semanas en 2025).',
          highlights: [
            'Rediseño Suite CCM/CLM',
            '5 contratos en LATAM',
            'HubSpot Certified Training 2025',
          ],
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
            'Webs y landing pages en WordPress y Elementor Pro, identidades de marca, manuales gráficos y piezas para redes y performance marketing.',
          highlights: ['WordPress & Elementor Pro', 'Identidades de Marca', 'Performance Marketing'],
        },
        {
          index: '04',
          company: 'Bluni Startup',
          role: 'Founding Team Member & UI/Graphic Designer',
          period: '2022 – 2023',
          location: 'Argentina, México y Chile · Remoto',
          summary:
            'Miembro fundador (equity) en equipo multidisciplinar de 10 personas; diseño UI de plataforma digital, arquitectura de marca y pitch deck para inversores y socios.',
          highlights: ['Equity Founding Team', 'UI de Plataforma Digital', 'Pitch Deck Inversores'],
        },
        {
          index: '05',
          company: 'Mannucia-Paez Agencia de Marketing',
          role: 'Graphic Designer',
          period: '2018 – 2022',
          location: 'Argentina',
          summary:
            'Campañas gráficas impresas y digitales, identidades visuales, logotipos y gestión integral de proyectos desde concepto hasta entrega final.',
          highlights: ['Campañas 360°', 'Logotipos e Identidad', 'Gestión Integral'],
        },
        {
          index: '06',
          company: 'Dirección General de Escuelas — Gobierno de Mendoza',
          role: 'Graphic Designer',
          period: '2014 – 2021',
          location: 'Argentina',
          summary:
            'Comunicación visual de 7 programas educativos provinciales y nacionales, materiales pedagógicos, institucionales, editoriales y campañas públicas en coordinación con equipos multidisciplinares.',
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
          detail: 'Base académica sólida en comunicación visual, tipografía y diseño editorial.',
        },
        {
          title: 'Capacitación oficial HubSpot Email Marketing & Templates',
          institution: 'Equipo oficial de HubSpot · 5 semanas (2025)',
          detail: 'Implementación escalable de plantillas, módulos editables y flujos de captación.',
        },
        {
          title: 'Formación continua en UI/UX, Design Systems, Frontend Básico y Product Design',
          institution: 'Platzi',
          detail: 'Actualización constante en sistemas de diseño, producto digital y bases web.',
        },
      ],
      ctaTitle: '¿Crees que mi perfil encaja con lo que tu equipo necesita?',
      ctaSubtitle:
        'Estoy listo para aportar criterio visual, velocidad de ejecución y diseño escalable a tu empresa o proyecto.',
      ctaDownloadCv: 'Descargar CV Completo en PDF',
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
          'Diseño webs limpias, rápidas y a medida para negocios en España para que entiendan qué haces en segundos y te contacten sin dudar.',
      },
      backHome: 'Volver al portfolio',
      eyebrow: 'DISEÑO WEB PARA NEGOCIOS · ESPAÑA',
      h1: 'Si tu web está mal hecha, se van a tu competencia.',
      subtitle:
        'Cuando alguien entra a evaluar tu negocio y encuentra confusión, lentitud o un diseño anticuado, cierra la pestaña y le escribe a otro. Diseño webs limpias, rápidas y pensadas para que entiendan qué haces en segundos y te contacten sin dudar.',
      heroWhatsappCta: 'Hablar por WhatsApp',
      heroFormCta: 'Pedir propuesta web',
      heroHighlights: ['Diseño 100 % a medida', 'Rápida en móvil', 'Trato directo'],
      browserShowcase: {
        domain: 'tunegocio.es',
        tabLegacy: 'Web actual ❌',
        tabRedesigned: 'Web renovada ✓',
        deviceDesktop: 'Desktop',
        deviceMobile: 'Móvil',
        footerHint:
          'Haz clic arriba para comparar cómo ve tu cliente una web confusa frente a una web clara.',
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
          body: 'Somos una organización multidisciplinar con amplia experiencia que ofrece todo tipo de soluciones integrales adaptadas a cada cliente, trabajando con dedicación, excelencia corporativa y mejora continua en múltiples sectores y especialidades desde hace años.',
          buriedCta: 'Enviar consulta',
          alertTag: '⚠ Tarda en cargar · No queda claro qué vendes · Sin botón claro en móvil',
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
      costSubtitle:
        'Cada punto de fricción en tu página reduce las probabilidades de que un cliente real te llame o te escriba.',
      costBlocks: [
        {
          title: '01 · Pierdes confianza en 3 segundos',
          description:
            'Antes de llamarte, el cliente te compara en Google con otros 3 negocios. Una web vieja o desordenada transmite abandono aunque tu servicio sea excelente.',
          scenarioTag: 'PRIMERA IMPRESIÓN',
          scenarioDetail:
            'El visitante decide si confía en tu marca antes de leer el segundo párrafo.',
        },
        {
          title: '02 · Pierdes visitas desde el móvil',
          description:
            'Más del 70 % de tus clientes entran desde el teléfono. Si tienen que hacer zoom, esperar a que cargue o buscar dónde escribirte, se van.',
          scenarioTag: 'EXPERIENCIA MÓVIL',
          scenarioDetail:
            'Un botón tapado o un menú roto en smartphone corta la consulta al instante.',
        },
        {
          title: '03 · Pierdes consultas frente a quien comunica mejor',
          description:
            'No siempre gana el mejor negocio, sino el que explica más claro qué hace, para quién y cuál es el siguiente paso.',
          scenarioTag: 'CLARIDAD COMERCIAL',
          scenarioDetail:
            'Quien ordena mejor su propuesta convierte más visitas en presupuestos reales.',
        },
      ],
      processEyebrow: '02 · CÓMO LO RESOLVEMOS',
      processTitle: 'Una web clara, rápida y lista para captar clientes',
      processSubtitle:
        'Selecciona cada fase para ver cómo transformamos tu web paso a paso dentro del mockup interactivo.',
      processSteps: [
        {
          tabLabel: '01 · Mensaje',
          title: '01 · Ordenamos tu mensaje y estructura',
          description:
            'Definimos qué ofreces, qué te diferencia y qué acción quieres que haga el visitante al entrar.',
          mockupHeader: 'FASE 01 · ARQUITECTURA DE MENSAJE',
          mockupUrl: 'tunegocio.es/estructura',
          mockupBadge: 'WIREFRAME CLARO',
          interactiveItems: [
            {
              id: 'hook',
              label: 'Titular directo',
              detail: 'Qué haces y qué problema resuelves en una sola frase legible arriba.',
            },
            {
              id: 'proof',
              label: 'Diferencial real',
              detail: 'Por qué elegirte frente a otras opciones sin palabras vacías.',
            },
            {
              id: 'cta',
              label: 'Único objetivo',
              detail: 'Un botón claro para pedir cita, presupuesto o hablar por WhatsApp.',
            },
          ],
          previewHeadline: 'Tu servicio explicado en 5 segundos, sin rodeos.',
          previewSubcopy:
            'Estructura ordenada para que el cliente sepa qué contrata antes de hacer scroll.',
          previewAction: 'Validar arquitectura',
        },
        {
          tabLabel: '02 · Diseño UI',
          title: '02 · Diseñamos a medida con criterio UI',
          description:
            'Sin plantillas pesadas ni relleno: jerarquía visual limpia, tipografía legible y adaptación real a móvil y escritorio.',
          mockupHeader: 'FASE 02 · SISTEMA VISUAL EN FIGMA',
          mockupUrl: 'tunegocio.es/diseno-ui',
          mockupBadge: 'UI A MEDIDA',
          interactiveItems: [
            {
              id: 'type',
              label: 'Tipografía legible',
              detail: 'Contraste AA/AAA y tamaños pensados para leer cómodo en móvil.',
            },
            {
              id: 'grid',
              label: 'Jerarquía visual',
              detail: 'Bloques respirados que guían la vista directamente hacia el contacto.',
            },
            {
              id: 'mobile',
              label: 'Responsive real',
              detail: 'Adaptación exacta a pantallas pequeñas sin elementos cortados.',
            },
          ],
          previewHeadline: 'Imagen sólida que proyecta el nivel real de tu trabajo.',
          previewSubcopy:
            'Estética propia coherente con tu marca, limpia en escritorio y ágil en teléfono.',
          previewAction: 'Revisar vista UI',
        },
        {
          tabLabel: '03 · Publicación',
          title: '03 · Publicamos con contacto directo y RGPD',
          description:
            'Botones listos a WhatsApp, email y formulario funcional, velocidad optimizada y base legal limpia.',
          mockupHeader: 'FASE 03 · LANZAMIENTO Y CAPTACIÓN',
          mockupUrl: 'tunegocio.es/publicada',
          mockupBadge: 'LISTA PARA CONVERTIR',
          interactiveItems: [
            {
              id: 'wa',
              label: 'WhatsApp & Email',
              detail: 'Accesos en 1 clic con mensaje preparado para evitar consultas vacías.',
            },
            {
              id: 'speed',
              label: 'Carga ligera',
              detail: 'Sin scripts pesados ni banners molestos innecesarios.',
            },
            {
              id: 'rgpd',
              label: 'RGPD limpio',
              detail: 'Textos legales claros y dominio registrado siempre a tu nombre.',
            },
          ],
          previewHeadline: 'Web rápida en marcha, tuya al 100 % y sin permanencias.',
          previewSubcopy:
            'Lista para recibir consultas desde el móvil o desde campañas desde el primer día.',
          previewAction: 'Probar contacto directo',
        },
      ],
      mobileSearch: {
        eyebrow: '03 · BÚSQUEDA MÓVIL · DECISIÓN RÁPIDA',
        title: 'Tu cliente te busca en el móvil. Si el recorrido falla, se va con otro.',
        subtitle:
          'Alrededor del 73 % de las búsquedas locales empiezan en el móvil, el 84 % consulta online antes de decidir a quién llamar o visitar y el 75 % elige en menos de 30 minutos.',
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
          webHeadline: 'Atención profesional sin esperas en España',
          webSubcopy: 'Explica qué haces en segundos y muestra tu botón de contacto arriba.',
          webPrimaryBtn: 'Pedir cita / consulta',
          webSecondaryBtn: 'WhatsApp directo',
          confirmTitle: 'Cita / consulta enviada',
          confirmDetail:
            'Tu cliente completa la solicitud en segundos desde el teléfono y recibe confirmación inmediata.',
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
          errorDetail:
            'Textos diminutos, error de carga o ningún botón visible para pedir cita desde el teléfono.',
          errorTag: 'Fricción crítica ✕',
          errorActionBtn: 'Salir y volver a Google',
          lostTitle: 'El usuario vuelve a Google y elige otro',
          lostDetail:
            'En menos de 30 segundos cierra tu ficha y escribe a la siguiente opción que sí tiene web clara.',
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
        card2Subtitle: 'Que es desde donde te buscan.',
        card2CallBtn: 'Llamar',
        card2WhatsappBtn: 'WhatsApp',
        card3Title: 'WhatsApp y formulario.',
        card3Subtitle: 'Que te escriban sin buscar tu número.',
        card3ChatMsg: 'Hola, quería pedir cita para el jueves por la tarde.',
        card3FormLabel: 'Formulario de tu web',
        card3FormMsg: 'Hola, quería pedir presupuesto para reformar el baño.',
        card4Title: 'Dominio a tu nombre.',
        card4Subtitle: 'Registro a tu nombre desde el primer día y gestión clara de renovación.',
        card4Domain: 'tunegocio.com',
        card4OwnerLabel: 'Titular:',
        card4OwnerValue: 'Tu negocio',
        card4PropertyLabel: 'Propiedad:',
        card4PropertyValue: '100 % tuya desde el día 1',
        card5Title: 'Conectada con Google.',
        card5Subtitle: 'SEO básico y tu ficha de Google Business apuntando a la web.',
        card5BusinessName: 'Taller Martín · Abierto',
        card5Status: 'Google Business · Enlazado',
        card5Actions: ['Sitio web', 'Cómo llegar', 'Llamar'],
        card6Title: 'Legal desde el primer día.',
        card6Subtitle: 'Aviso legal y política de privacidad con tus datos reales.',
        card6Docs: ['Aviso legal', 'Política de privacidad'],
        card6Note: 'Sin cookies analíticas ni rastreadores de terceros.',
        card7Title: 'Sin cookies.',
        card7Subtitle: 'No necesita aviso invasivo y carga al instante.',
        card7Row1: '🔒 La conexión es segura',
        card7Row2: '🍪 Cookies: 0 en uso',
        card8Title: 'Publicación comprobada.',
        card8Subtitle: 'Antes de entregártela, revisamos en vivo que todo funciona.',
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
              'Cuando tienes mucho trabajo, una web bien producida ordena cómo presentas lo que haces y filtra mejor las consultas: explica tu propuesta con claridad sin que tengas que repetir lo mismo una y otra vez, y deja una base lista para cuando quieras impulsar nuevas campañas o servicios.',
          },
          {
            question: 'Ya tengo web.',
            answer:
              'Tener una web montada no siempre significa que esté bien producida ni al día. Podemos revisar lo que ya existe para detectar piezas desactualizadas, incoherencias visuales o secciones que convenga rehacer o ordenar desde cero sin perder lo que sí te sirve.',
          },
          {
            question: '¿Y si después de publicar quiero hacer cambios o añadir algo?',
            answer:
              'Una vez terminada la producción inicial, puedes pedir ajustes puntuales, nuevas secciones o mejoras visuales cuando lo necesites. Si solo son retoques menores o puntuales, se cotizan o resuelven según el caso; si implican ampliar la estructura o añadir bloques nuevos, se planifican como una nueva etapa de producción.',
          },
          {
            question: '¿Y si no me gusta la demo?',
            answer:
              'Durante la producción trabajamos por etapas para ir validando el rumbo antes de cerrar cada bloque. Si en la propuesta o demo inicial hay algo que no encaja con lo que esperabas, revisamos los ajustes acordados dentro del proceso para acercarlo al resultado buscado.',
          },
          {
            question: '¿Cuánto tarda?',
            answer:
              'El plazo depende del alcance de la web, la cantidad de pantallas o secciones y la rapidez con la que tengamos los textos, imágenes o referencias aprobadas. Una landing o web de presentación acotada suele avanzar en pocas semanas cuando el material base está claro desde el principio.',
          },
          {
            question: '¿Qué necesito para empezar?',
            answer:
              'Para arrancar la producción solo necesitamos tener claro el objetivo de la web, los apartados o servicios principales que quieres mostrar, tus textos o ideas base, tu logotipo/colores (si ya existen) y los enlaces o canales de contacto que quieras integrar.',
          },
          {
            question: '¿La web es mía?',
            answer:
              'Sí. El dominio se registra a tu nombre desde el primer día y, si en algún momento decides irte, te entregamos una copia íntegra de la web.',
          },
          {
            question: '¿Hay permanencia?',
            answer:
              'No hay permanencias forzadas para mantener la web una vez entregada. Cada etapa de producción se acuerda de forma clara y, si más adelante quieres ampliar secciones o hacer cambios puntuales, se abordan por separado según lo que necesites.',
          },
          {
            question: '¿Por qué mi web no lleva aviso de cookies?',
            answer:
              'En la producción solo incorporamos lo que la web realmente necesita para funcionar. Si el sitio no instala cookies analíticas, publicitarias ni scripts de seguimiento de terceros, no requiere un banner de cookies y la interfaz queda más limpia.',
          },
          {
            question: '¿Sale vuestra marca en mi web?',
            answer:
              'El diseño y la producción giran en torno a tu marca para que sea la protagonista de toda la página. Si en algún momento se incluye una pequeña mención de autoría o crédito discreto, siempre se acuerda contigo y nunca compite con tu identidad.',
          },
        ],
      },
      formEyebrow: '06 · PROPUESTA WEB',
      formTitle: 'Cuéntame qué necesitas',
      formSubtitle:
        'Déjame tus datos o pega el enlace de tu web actual para revisarla y prepararte una propuesta directa.',
      formNameLabel: 'Tu nombre',
      formNamePlaceholder: 'Ej. Laura Martínez',
      formEmailLabel: 'Tu email',
      formEmailPlaceholder: 'nombre@tunegocio.com',
      formTypeLabel: '¿Qué tipo de web buscas?',
      formTypes: ['Landing Page', 'Web Corporativa', 'Rediseño Web', 'A medida'],
      formNeedLabel: '¿Qué necesitas? (o enlace de tu web actual para revisarla)',
      formNeedPlaceholder: 'Cuéntame tu negocio, objetivo o pega tu URL actual.',
      formSubmitBtn: 'Pedir propuesta web',
      formErrorRequired: 'Por favor, completa tu nombre y qué necesitas para continuar.',
      formErrorEmail: 'Introduce un email válido para poder responderte.',
      formSentTitle: '¡Solicitud web enviada!',
      formSentSubtitle:
        'He recibido tu consulta en mi correo y te responderé directamente con los siguientes pasos. También tienes WhatsApp directo abajo.',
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
            'Titular: Enrique Navarrete Díaz · NIF: Z3620217E · Domicilio profesional: Oliva, Valencia (España) · [Dirección postal completa si procede añadirla].',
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
            'La base jurídica que legitima el tratamiento es tu consentimiento expreso como interesado (artículo 6.1.a del RGPD), otorgado mediante la marcación de la casilla de aceptación de la Política de Privacidad y el envío voluntario de tu consulta o mensaje directo.',
          ],
        },
        {
          title: '4. Conservación de los datos',
          paragraphs: [
            'Los datos se conservarán durante el tiempo estrictamente necesario para responder a tu consulta, gestionar la comunicación o mantener la relación profesional derivada, y posteriormente bloqueados durante los plazos legalmente exigibles para atender posibles responsabilidades ([p. ej., hasta 12 meses para consultas no contratadas]).',
          ],
        },
        {
          title: '5. Destinatarios y encargados de tratamiento',
          paragraphs: [
            'No se ceden ni comunican datos personales a terceros, salvo obligación legal expresa.',
            'Para el funcionamiento técnico del sitio web y la recepción de comunicaciones pueden intervenir proveedores tecnológicos que actúan como encargados del tratamiento bajo garantías adecuadas de seguridad y privacidad ([proveedor de alojamiento web / infraestructura, p. ej. Vercel, y servicio de correo electrónico utilizado por el titular]).',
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
          title: '7. Uso de cookies',
          paragraphs: [
            'Este sitio web no utiliza cookies publicitarias, de perfilado ni de rastreo de terceros. Las preferencias visuales locales de idioma y tema (modo claro/oscuro) funcionan de forma estrictamente local en tu sesión de navegador sin seguimiento personal.',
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
      viewCaseDocpath: 'View full case: DocPath',
      viewCaseZrsoc: 'View full case: ZRSOC',
      viewFullTrajectory: 'View full trajectory',
    },
    docpath: {
      slug: '/caso-docpath',
      seo: {
        title: 'DocPath Case Study | B2B SaaS UI/UX Redesign & Sales Collateral',
        description:
          'How I led the UI/UX redesign of DocPath’s enterprise CCM/CLM SaaS suite, built its Figma Design System, and supported LATAM B2B commercial expansion.',
      },
      backHome: 'Back to Home',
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
        'User interface architecture, scalable Figma Design System, and commercial lead-generation assets for enterprise software operating across 20+ countries.',
      heroImage: '/assets/aistudio/01_DocPath_f2335acd.jpeg',
      heroImageAlt: 'Modular UI/UX redesign and Design System for DocPath SaaS suite',
      contextTitle: 'Context',
      contextText:
        'DocPath is a multinational company specializing in enterprise document management software (CCM/CLM), operating in over 20 countries for major banks, insurers, and corporations. As UX/UI & Graphic Designer (Sept. 2024 – Nov. 2025), I joined to drive the visual modernization of its digital products and professionalize its commercial channels during its SaaS transition.',
      challengeTitle: 'The Challenge',
      challengeText:
        'The software had robust engineering and years of market validation, yet its visual interface needed upgrading to modern web application standards while visual communication across landing pages, brochures, and sales decks was fragmented during expansion into new markets.',
      whatIDidTitle: 'What I Did',
      whatIDidItems: [
        {
          index: '01',
          title: 'UI Redesign & Figma Design System',
          description:
            'Led the full visual restructuring of DocPath’s web suite; built a modular Figma Design System with reusable components, complex variants, interactive states, and design tokens; documented hand-off for frontend engineering.',
          tags: ['Figma', 'Design Tokens', 'Component Variants', 'Frontend Hand-off'],
        },
        {
          index: '02',
          title: 'Sales Ecosystem & Commercial Collateral',
          description:
            'Designed and shipped B2B lead-generation landing pages, one-pagers, technical brochures, infographics, and executive decks, plus scalable HubSpot templates following a 5-week official HubSpot training in 2025.',
          tags: ['B2B Landings', 'HubSpot Templates', 'One-pagers & Brochures'],
        },
        {
          index: '03',
          title: 'AI-Assisted Visual Production',
          description:
            'Integrated generative AI tools (Gemini, Leonardo AI) alongside Envato Pro to accelerate visual assets and advertising campaigns with consistent enterprise polish.',
          tags: ['Gemini', 'Leonardo AI', 'Envato Pro'],
        },
      ],
      impactTitle: 'Impact & Real Results',
      impactItems: [
        {
          label: 'Frontend Velocity',
          value: 'Faster cycles',
          detail:
            'Sharp reduction in UI iteration time thanks to the documented Figma Design System.',
        },
        {
          label: 'UI Scalability',
          value: 'Unified suite',
          detail:
            'Consistent visual language across SaaS suite modules throughout its digital transition.',
        },
        {
          label: 'Sales Conversion',
          value: '5 LATAM deals',
          detail:
            'Visual & commercial support in closing 5 enterprise contracts across LATAM (Brazil, Chile, Argentina, Colombia, Mexico) in under a year.',
        },
        {
          label: 'Lead Generation',
          value: 'HubSpot flow',
          detail:
            'Steady pipeline of qualified leads through optimized HubSpot web templates and email flows.',
        },
      ],
      ctaTitle: 'Does your SaaS product need a clear, scalable interface?',
      ctaSubtitle:
        'Design work that bridges technical complexity with the visual clarity your customers expect.',
      ctaPrimary: "Let's work on your project",
      ctaSecondary: 'View full trajectory',
    },
    zrsoc: {
      slug: '/caso-zrsoc',
      seo: {
        title: 'ZRSOC Case Study | Web Design System, UI/UX & Digital Identity',
        description:
          'Web design architecture and Atomic Design Figma Web Design System for Zulma Reyo School of Consciousness.',
      },
      backHome: 'Back to Home',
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
        'Scalable visual architecture, platform UI/UX design, and high-consistency graphic production for an international educational institution.',
      heroImage: '/assets/aistudio/02_ZRSOC_31dca381.jpeg',
      heroImageAlt: 'Atomic Design Figma Web Design System and digital identity for ZRSOC',
      contextTitle: 'Context',
      contextText:
        'Zulma Reyo School of Consciousness (Alquimia Interior) is an international institution dedicated to personal development and advanced intuitive education. Since November 2025, I lead its graphic definition, web system, and cross-platform visual consistency as Graphic & UX/UI Designer.',
      challengeTitle: 'The Challenge',
      challengeText:
        'The school managed a growing volume of educational content, global events, and digital publications without a unified design system enabling fast page launches while preserving aesthetic sophistication and team autonomy.',
      whatIDidTitle: 'What I Did',
      whatIDidItems: [
        {
          index: '01',
          title: 'Web Design System in Figma (Atomic Design)',
          description:
            'Built the Web Design System from the ground up using Atomic Design; defined foundations (type hierarchy, color palettes, spacing scales, desktop/mobile grids) and reusable component libraries from atoms and molecules to complex page organisms.',
          tags: ['Atomic Design', 'Foundations', 'Atoms · Molecules · Organisms'],
        },
        {
          index: '02',
          title: 'Digital Art Direction & Web Interface',
          description:
            'Defined layout standards for new institutional web sections and unified visual styling across web UI, PDF dossiers, module covers, and presentations.',
          tags: ['Web Layouts', 'PDF Dossiers', 'Presentations'],
        },
        {
          index: '03',
          title: 'AI-Enhanced Social & YouTube Content',
          description:
            'Implemented a streamlined workflow for social media and YouTube templates/thumbnails integrating ChatGPT, Gemini, Canva AI, and Adobe Firefly on brand.',
          tags: ['YouTube Thumbnails', 'ChatGPT & Gemini', 'Adobe Firefly'],
        },
      ],
      impactTitle: 'Impact & Value Delivered',
      impactItems: [
        {
          label: 'Web Infrastructure',
          value: 'Scalable',
          detail: 'Scalable foundation to ship new landing pages and program portals faster.',
        },
        {
          label: 'Brand Coherence',
          value: 'Cross-channel',
          detail: 'Unified visual identity across official website, courseware, and external channels.',
        },
        {
          label: 'Launch Speed',
          value: 'Agile output',
          detail: 'Accelerated asset production for global course releases and live events.',
        },
      ],
      ctaTitle: 'Looking to elevate your brand’s digital presence and interface?',
      ctaSubtitle:
        'I build visual systems that guarantee consistency, elegance, and execution speed.',
      ctaPrimary: 'Start a conversation',
      ctaSecondary: 'Explore my full profile',
    },
    trajectoryPage: {
      seo: {
        title: 'Professional Trajectory | Erick Navarrete — Visual & UI Designer',
        description:
          'Career timeline, full work history, and technical stack of Erick Navarrete (+10 years experience). Available for product teams and select projects.',
      },
      backHome: 'Back to Home',
      eyebrow: 'PROFESSIONAL PROFILE · +10 YEARS EXPERIENCE',
      h1: 'Trajectory & Professional Profile',
      subtitle:
        'Erick Navarrete — Graphic, Visual & UI Designer. +10 years turning visual complexity into clear interfaces, strong brands, and scalable design systems.',
      availabilityTitle: 'Availability & Profile',
      availabilityItems: [
        {
          label: 'Location & availability',
          value: 'Based in Spain (Oliva / Gandia / Valencia / Palma de Mallorca).',
        },
        {
          label: 'Work mode',
          value: 'Remote, Hybrid, or On-site. Open to relocation for the right project or role.',
        },
        {
          label: 'Collaboration',
          value:
            'Joining product teams, design departments, or digital agencies, and available for select independent projects.',
        },
      ],
      valueTitle: 'What I Bring to Your Team From Day 1',
      valueItems: [
        {
          index: '01',
          title: 'Visual Craft & Autonomy',
          description:
            '+10 years solving graphic communication and UI challenges with sound visual judgment without constant supervision.',
        },
        {
          index: '02',
          title: 'Scalable Figma Systems',
          description:
            'Clean, accessible, documented component libraries powered by Atomic Design and Design Tokens.',
        },
        {
          index: '03',
          title: 'Smooth Cross-Team Communication',
          description:
            'Direct collaboration experience with frontend/backend devs, marketing, copywriters, and product owners.',
        },
        {
          index: '04',
          title: 'Languages',
          description: 'Native Spanish + English B2 for international work environments.',
        },
      ],
      experienceTitle: 'Full Work Experience',
      experienceItems: [
        {
          index: '01',
          company: 'Zulma Reyo School of Consciousness - Alquimia Interior',
          role: 'Graphic Designer & UX/UI Designer',
          period: 'Nov. 2025 – Present',
          location: 'Spain · Remote',
          summary:
            'Web Design System in Figma using Atomic Design, web layout standards, institutional materials, and YouTube/social assets powered by ChatGPT, Gemini, Canva AI, and Firefly.',
          highlights: ['Web Design System (Atomic Design)', 'Digital Art Direction', 'YouTube & AI'],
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
            'Led UI/UX redesign of the CCM/CLM SaaS suite, Figma Design System, LATAM expansion landing pages/brochures (supporting 5 enterprise deal closures), and HubSpot email templates.',
          highlights: ['CCM/CLM Suite Redesign', '5 LATAM Enterprise Deals', 'HubSpot Training 2025'],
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
            'Custom WordPress & Elementor Pro websites and landing pages, brand identities, brand books, and performance marketing visuals.',
          highlights: ['WordPress & Elementor Pro', 'Brand Identities', 'Performance Marketing'],
        },
        {
          index: '04',
          company: 'Bluni Startup',
          role: 'Founding Team Member & UI/Graphic Designer',
          period: '2022 – 2023',
          location: 'Argentina, Mexico & Chile · Remote',
          summary:
            'Equity founding team member in a 10-person multidisciplinary team; platform UI design, brand architecture, and investor pitch deck.',
          highlights: ['Equity Founding Team', 'Platform UI Design', 'Investor Pitch Deck'],
        },
        {
          index: '05',
          company: 'Mannucia-Paez Marketing Agency',
          role: 'Graphic Designer',
          period: '2018 – 2022',
          location: 'Argentina',
          summary:
            'Print and digital campaigns, visual identities, logotypes, and end-to-end creative execution.',
          highlights: ['360° Campaigns', 'Logotypes & Brand', 'End-to-End Delivery'],
        },
        {
          index: '06',
          company: 'Dirección General de Escuelas — Government of Mendoza',
          role: 'Graphic Designer',
          period: '2014 – 2021',
          location: 'Argentina',
          summary:
            'Visual communication across 7 provincial and national educational programs, editorial materials, and public campaigns.',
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
          detail: 'Core foundation in visual communication, typography, and editorial craft.',
        },
        {
          title: 'Official HubSpot Email Marketing & Templates Training',
          institution: 'HubSpot Official Team · 5 weeks (2025)',
          detail: 'Scalable template engineering and conversion-focused email design.',
        },
        {
          title: 'Continuous Training in UI/UX, Design Systems, Frontend Basics & Product Design',
          institution: 'Platzi',
          detail: 'Ongoing specialization in design systems and digital product craft.',
        },
      ],
      ctaTitle: 'Think my profile fits what your team needs?',
      ctaSubtitle:
        'I am ready to bring visual craft, execution speed, and scalable design to your company or project.',
      ctaDownloadCv: 'Download Full CV (PDF)',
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
          'Clean, fast, custom websites for businesses in Spain so visitors understand what you offer in seconds and reach out without hesitation.',
      },
      backHome: 'Back to portfolio',
      eyebrow: 'BUSINESS WEB DESIGN · SPAIN',
      h1: 'If your website is poorly built, they leave for your competitor.',
      subtitle:
        'When a potential client visits your site and finds clutter, slow speeds, or an outdated layout, they close the tab and message someone else. I design fast, clear websites built so visitors grasp what you do in seconds and contact you with confidence.',
      heroWhatsappCta: 'Chat on WhatsApp',
      heroFormCta: 'Request a web proposal',
      heroHighlights: ['100% custom design', 'Fast on mobile', 'Direct 1-on-1 collaboration'],
      browserShowcase: {
        domain: 'yourbusiness.es',
        tabLegacy: 'Current site ❌',
        tabRedesigned: 'Redesigned site ✓',
        deviceDesktop: 'Desktop',
        deviceMobile: 'Mobile',
        footerHint:
          'Click above to compare how your customer experiences a cluttered site versus a clear one.',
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
          body: 'We are a well-established multidisciplinary organization offering all kinds of holistic solutions tailored to each client, working with dedication, corporate excellence, and continuous improvement across multiple sectors for many years.',
          buriedCta: 'Submit inquiry',
          alertTag: '⚠ Slow to load · Unclear offer · No clear mobile CTA',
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
      costSubtitle:
        'Every point of friction on your page lowers the odds of a qualified client reaching out.',
      costBlocks: [
        {
          title: '01 · You lose trust in 3 seconds',
          description:
            'Before calling, clients compare you on Google with 3 other businesses. An outdated or messy site signals neglect even when your actual service is great.',
          scenarioTag: 'FIRST IMPRESSION',
          scenarioDetail:
            'Visitors decide whether they trust your brand before reading the second paragraph.',
        },
        {
          title: '02 · You lose mobile visitors',
          description:
            'Over 70% of your potential clients browse from their phone. If they have to pinch-zoom, wait for pages to load, or hunt for contact info, they leave.',
          scenarioTag: 'MOBILE EXPERIENCE',
          scenarioDetail:
            'A hidden button or broken smartphone menu stops inquiries on the spot.',
        },
        {
          title: '03 · You lose leads to clearer communicators',
          description:
            'The best business does not always win—the one that explains most clearly what it does, who it helps, and what the next step is wins.',
          scenarioTag: 'OFFER CLARITY',
          scenarioDetail:
            'Businesses with structured messaging turn far more visits into real inquiries.',
        },
      ],
      processEyebrow: '02 · HOW WE FIX IT',
      processTitle: 'A clear, fast website built to capture inquiries',
      processSubtitle:
        'Select each stage to preview how we transform your website step by step inside the interactive mockup.',
      processSteps: [
        {
          tabLabel: '01 · Message',
          title: '01 · We clarify your message and structure',
          description:
            'We define what you offer, what sets you apart, and the exact action visitors should take when they land.',
          mockupHeader: 'STAGE 01 · MESSAGE ARCHITECTURE',
          mockupUrl: 'yourbusiness.es/structure',
          mockupBadge: 'CLEAR WIREFRAME',
          interactiveItems: [
            {
              id: 'hook',
              label: 'Direct headline',
              detail: 'What you do and which problem you solve in one crisp line above the fold.',
            },
            {
              id: 'proof',
              label: 'Real differentiator',
              detail: 'Why clients should pick you without generic empty filler.',
            },
            {
              id: 'cta',
              label: 'Single clear action',
              detail: 'A visible button to book, request a quote, or chat on WhatsApp.',
            },
          ],
          previewHeadline: 'Your service explained in 5 seconds, with zero guesswork.',
          previewSubcopy:
            'Structured layout so clients know what they are hiring before they even scroll.',
          previewAction: 'Validate structure',
        },
        {
          tabLabel: '02 · UI Design',
          title: '02 · Custom UI design with real craft',
          description:
            'Zero bloated templates or filler: clean visual hierarchy, crisp typography, and true mobile & desktop polish.',
          mockupHeader: 'STAGE 02 · FIGMA VISUAL SYSTEM',
          mockupUrl: 'yourbusiness.es/ui-design',
          mockupBadge: 'BESPOKE UI',
          interactiveItems: [
            {
              id: 'type',
              label: 'Readable type',
              detail: 'AA/AAA contrast and comfortable sizing tuned for smartphone screens.',
            },
            {
              id: 'grid',
              label: 'Visual hierarchy',
              detail: 'Clean spacing that naturally leads eyes straight to your CTA.',
            },
            {
              id: 'mobile',
              label: 'True responsive',
              detail: 'Accurate adaptation on small viewports without cut-off buttons.',
            },
          ],
          previewHeadline: 'A cohesive visual look that reflects the quality of your work.',
          previewSubcopy:
            'Tailored design aligned with your brand—sharp on desktop and effortless on mobile.',
          previewAction: 'Inspect UI layer',
        },
        {
          tabLabel: '03 · Launch',
          title: '03 · Launched with direct contact & GDPR',
          description:
            'Ready-to-tap WhatsApp, email, and working forms, fast loading speeds, and a clean legal foundation.',
          mockupHeader: 'STAGE 03 · LAUNCH & LEAD CAPTURE',
          mockupUrl: 'yourbusiness.es/live',
          mockupBadge: 'READY TO CONVERT',
          interactiveItems: [
            {
              id: 'wa',
              label: 'WhatsApp & Email',
              detail: 'One-tap contact with pre-filled context so leads come in qualified.',
            },
            {
              id: 'speed',
              label: 'Lightweight load',
              detail: 'No bloated scripts or intrusive unnecessary popups slowing down visits.',
            },
            {
              id: 'rgpd',
              label: 'Clean GDPR',
              detail: 'Compliant privacy notices and domain ownership always under your name.',
            },
          ],
          previewHeadline: 'Fast website live, 100% yours, with zero lock-in contracts.',
          previewSubcopy:
            'Ready to turn mobile searches and campaigns into direct client conversations.',
          previewAction: 'Test direct contact',
        },
      ],
      mobileSearch: {
        eyebrow: '03 · MOBILE SEARCH · FAST DECISION',
        title: 'Your client searches on mobile. If the journey breaks, they pick someone else.',
        subtitle:
          'Around 73% of local searches start on a smartphone, 84% check online before deciding who to call or visit, and 75% choose in under 30 minutes.',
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
          webHeadline: 'Professional service without delays in Spain',
          webSubcopy: 'Explains what you offer in seconds with your booking CTA front and center.',
          webPrimaryBtn: 'Book appointment',
          webSecondaryBtn: 'Direct WhatsApp',
          confirmTitle: 'Booking / inquiry sent',
          confirmDetail:
            'Your customer completes the request in seconds on their phone and gets instant confirmation.',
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
          errorDetail:
            'Tiny unreadable text, loading stalls, or no clear button to book from a phone.',
          errorTag: 'Critical friction ✕',
          errorActionBtn: 'Back to Google',
          lostTitle: 'User goes back to Google and picks another',
          lostDetail:
            'In under 30 seconds they close your listing and tap the next business with a clear mobile site.',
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
        card2Subtitle: 'Because that is where clients search for you.',
        card2CallBtn: 'Call',
        card2WhatsappBtn: 'WhatsApp',
        card3Title: 'WhatsApp & contact form.',
        card3Subtitle: 'Let clients message you without hunting for your number.',
        card3ChatMsg: 'Hi, I would like to book an appointment for Thursday afternoon.',
        card3FormLabel: 'Your website form',
        card3FormMsg: 'Hi, I would like a quote to renovate our bathroom.',
        card4Title: 'Domain in your name.',
        card4Subtitle: 'Registered under your name from day one with transparent renewal management.',
        card4Domain: 'yourbusiness.com',
        card4OwnerLabel: 'Owner:',
        card4OwnerValue: 'Your business',
        card4PropertyLabel: 'Ownership:',
        card4PropertyValue: '100% yours from day 1',
        card5Title: 'Connected to Google.',
        card5Subtitle: 'Foundational SEO and your Google Business profile pointing straight to your site.',
        card5BusinessName: 'Taller Martín · Open',
        card5Status: 'Google Business · Linked',
        card5Actions: ['Website', 'Directions', 'Call'],
        card6Title: 'Legally compliant from day one.',
        card6Subtitle: 'Legal notice and privacy policy tailored with your real business details.',
        card6Docs: ['Legal notice', 'Privacy policy'],
        card6Note: 'Zero tracking cookies or third-party ad scripts.',
        card7Title: 'Cookie-free.',
        card7Subtitle: 'No intrusive cookie banners and instant loading speed.',
        card7Row1: '🔒 Connection is secure',
        card7Row2: '🍪 Cookies: 0 in use',
        card8Title: 'Live launch verification.',
        card8Subtitle: 'Before handing it over, we test every flow live together.',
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
              'When your schedule is full, a well-crafted website organizes how you present what you do and filters inquiries better: it explains your offer clearly without forcing you to repeat the same details, and gives you a solid foundation whenever you want to promote new services or campaigns.',
          },
          {
            question: 'I already have a website.',
            answer:
              'Having a website online does not always mean it is well built or up to date. We can audit what you currently have to spot outdated content, visual inconsistencies, or sections worth rebuilding from scratch without losing what already works.',
          },
          {
            question: 'What if I want to make changes or add sections after launch?',
            answer:
              'Once initial production is complete, you can request targeted tweaks, new sections, or visual improvements whenever you need them. Minor adjustments are scoped simply case by case, while expanding structure or adding major blocks is planned cleanly as a new stage.',
          },
          {
            question: 'What if I do not like the initial demo?',
            answer:
              'We work in clear stages so direction is validated before locking each block. If something in the initial proposal or demo misses what you envisioned, we review the agreed adjustments within the process to bring it aligned with your expectations.',
          },
          {
            question: 'How long does it take?',
            answer:
              'Timeline depends on website scope, number of sections, and how quickly copy, photos, or feedback are approved. A focused landing page or core business website typically moves forward in just a few weeks once base materials are clear.',
          },
          {
            question: 'What do I need to get started?',
            answer:
              'To kick off production we simply need your main goal for the site, the key services or sections you want to highlight, base notes or copy ideas, your logo/brand colors (if you already have them), and the contact channels you want connected.',
          },
          {
            question: 'Do I own the website?',
            answer:
              'Yes. Your domain is registered directly under your name from day one, and if you ever choose to move elsewhere, you receive a complete copy of your website.',
          },
          {
            question: 'Is there any lock-in contract?',
            answer:
              'There are zero forced lock-in periods after delivery. Each production stage is agreed transparently upfront, and any future additions or targeted updates are handled separately whenever you need them.',
          },
          {
            question: 'Why does my website not need a cookie banner?',
            answer:
              'We only include what your website genuinely needs to run fast and convert leads. When a site sets zero analytics, ad, or third-party tracking cookies, no cookie popup is required and the interface stays clean.',
          },
          {
            question: 'Will your branding appear on my website?',
            answer:
              'Design and production revolve around your brand so it stays front and center across the entire site. Any subtle design credit is only included if mutually agreed and never competes with your identity.',
          },
        ],
      },
      formEyebrow: '06 · WEB PROPOSAL',
      formTitle: 'Tell me what you need',
      formSubtitle:
        'Share your details or paste your current website URL so I can review it and send a direct proposal.',
      formNameLabel: 'Your name',
      formNamePlaceholder: 'e.g. Laura Martínez',
      formEmailLabel: 'Your email',
      formEmailPlaceholder: 'name@yourbusiness.com',
      formTypeLabel: 'What kind of website are you looking for?',
      formTypes: ['Landing Page', 'Corporate Website', 'Website Redesign', 'Custom Build'],
      formNeedLabel: 'What do you need? (or link to your current website for review)',
      formNeedPlaceholder: 'Briefly describe your business, goal, or paste your current URL.',
      formSubmitBtn: 'Request web proposal',
      formErrorRequired: 'Please enter your name and project details to continue.',
      formErrorEmail: 'Please enter a valid email address.',
      formSentTitle: 'Web inquiry sent!',
      formSentSubtitle:
        'I have received your inquiry in my inbox and will reply directly soon. Direct WhatsApp is also available below.',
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
            'Website: ericknavarrete.com (Erick Navarrete).',
            'Owner: Enrique Navarrete Díaz · Tax ID (NIF): Z3620217E · Professional Location: Oliva, Valencia (Spain) · [Full street address if applicable].',
            'Contact Email: info@ericknavarrete.com / enavarretediaz@gmail.com · Activity: Graphic Design, Branding, UI/UX & Custom Web Design services.',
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
            'Personal data provided via contact forms, email, or direct messaging is used solely to reply to your inquiry, assess your project, and prepare a tailored quote.',
          ],
        },
        {
          title: '3. Legal Basis',
          paragraphs: [
            'Processing is based on your explicit consent (Article 6.1.a GDPR) provided by checking the Privacy Policy box and voluntarily submitting your inquiry.',
          ],
        },
        {
          title: '4. Data Retention',
          paragraphs: [
            'Data is kept only as long as necessary to address your inquiry or professional relationship and comply with applicable legal obligations ([e.g., up to 12 months for inquiries that do not lead to engagement]).',
          ],
        },
        {
          title: '5. Recipients & Technical Processors',
          paragraphs: [
            'Personal data is never sold or shared with third parties unless required by law. Essential technical hosting and email providers may process communications strictly under GDPR safeguards ([hosting/email infrastructure provider, e.g., Vercel / Google Workspace]).',
          ],
        },
        {
          title: '6. Your Rights',
          paragraphs: [
            'You may exercise your rights of access, rectification, erasure, restriction, objection, and portability by writing to info@ericknavarrete.com or enavarretediaz@gmail.com, and you may lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).',
          ],
        },
        {
          title: '7. Cookies',
          paragraphs: [
            'This website uses no advertising, profiling, or third-party tracking cookies. Language and theme preferences operate strictly locally in your browser.',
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
      viewCaseDocpath: 'Veure cas complet: DocPath',
      viewCaseZrsoc: 'Veure cas complet: ZRSOC',
      viewFullTrajectory: 'Veure la meua trajectòria completa',
    },
    docpath: {
      slug: '/caso-docpath',
      seo: {
        title: 'Cas DocPath | Redisseny UI/UX de Suite SaaS B2B i Materials Comercials',
        description:
          'Descobreix com vaig liderar el redisseny de la interfície de la suite SaaS CCM/CLM de DocPath, el seu Design System en Figma i el suport visual comercial a LATAM.',
      },
      backHome: 'Tornar a l’Inici',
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
        'Disseny d’interfície d’usuari, construcció de Design System escalable en Figma i peces de captació comercial per a programari empresarial present en més de 20 països.',
      heroImage: '/assets/aistudio/01_DocPath_f2335acd.jpeg',
      heroImageAlt: 'Redisseny UI/UX i Design System modular per a la suite SaaS DocPath',
      contextTitle: 'Context',
      contextText:
        'DocPath és una companyia multinacional especialitzada en solucions de programari per a la gestió documental empresarial (CCM/CLM), operant en més de 20 països per a grans bancs, asseguradores i corporacions. Com a UX/UI Designer & Graphic Designer (Set. 2024 – Nov. 2025), em vaig integrar per impulsar la modernització visual dels seus productes digitals dins la transició cap a un model SaaS.',
      challengeTitle: 'El Repte',
      challengeText:
        'El programari comptava amb una arquitectura robusta, però la seua interfície necessitava actualitzar-se als estàndards web moderns i la comunicació visual estava fragmentada entre landings, fullets i presentacions comercials durant l’expansió a nous mercats.',
      whatIDidTitle: 'Què Vaig Fer',
      whatIDidItems: [
        {
          index: '01',
          title: 'Redisseny UI i Sistema de Disseny en Figma',
          description:
            'Vaig liderar la reestructuració visual completa de la suite web de DocPath amb un Design System modular en Figma basat en components reutilitzables, variants complexes, estats interactius i tokens de disseny, documentant el hand-off per a frontend.',
          tags: ['Figma', 'Design Tokens', 'Component Variants', 'Hand-off Frontend'],
        },
        {
          index: '02',
          title: 'Ecosistema de Vendes i Materials Comercials',
          description:
            'Vaig dissenyar landing pages orientades a conversió B2B, one-pagers, brochures tècnics, infografies, presentacions executives i plantilles escalables en HubSpot (després de la capacitació oficial de 5 setmanes el 2025).',
          tags: ['Landing Pages B2B', 'HubSpot Templates', 'One-pagers & Brochures'],
        },
        {
          index: '03',
          title: 'Producció Visual amb IA',
          description:
            'Vaig integrar eines d’IA generativa (Gemini, Leonardo AI) juntament amb Envato Pro per agilitzar actius visuals i material publicitari.',
          tags: ['Gemini', 'Leonardo AI', 'Envato Pro'],
        },
      ],
      impactTitle: 'Impacte i Resultats Reals',
      impactItems: [
        {
          label: 'Desenvolupament Frontend',
          value: 'Iteració àgil',
          detail:
            'Reducció dràstica en temps d’iteració gràfica gràcies al Design System documentat en Figma.',
        },
        {
          label: 'Escalabilitat UI',
          value: 'Suite homogènia',
          detail: 'Consistència visual homogènia entre mòduls de la suite SaaS.',
        },
        {
          label: 'Conversió Comercial',
          value: '5 contractes LATAM',
          detail:
            'Acompanyament gràfic en el tancament de 5 contractes amb grans empreses a LATAM (Brasil, Xile, Argentina, Colòmbia i Mèxic) en menys d’un any.',
        },
        {
          label: 'Captació de Leads',
          value: 'Flux HubSpot',
          detail:
            'Flux constant de prospectes qualificats mitjançant noves plantilles web i emails optimitzats en HubSpot.',
        },
      ],
      ctaTitle: 'El teu producte SaaS necessita una interfície clara i escalable?',
      ctaSubtitle:
        'Dissenys que connecten la complexitat tècnica amb la claredat visual que necessiten els teus clients.',
      ctaPrimary: 'Treballem en el teu projecte',
      ctaSecondary: 'Veure la meua trajectòria completa',
    },
    zrsoc: {
      slug: '/caso-zrsoc',
      seo: {
        title: 'Cas ZRSOC | Web Design System, UI/UX i Identitat Digital',
        description:
          'Arquitectura de disseny web i desenvolupament d’un Web Design System en Figma basat en Atomic Design per a Zulma Reyo School of Consciousness.',
      },
      backHome: 'Tornar a l’Inici',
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
        'Estructuració visual escalable, disseny UI/UX de plataforma web i producció d’actius gràfics d’alta consistència per a una institució educativa internacional.',
      heroImage: '/assets/aistudio/02_ZRSOC_31dca381.jpeg',
      heroImageAlt: 'Web Design System en Figma amb Atomic Design i identitat digital per a ZRSOC',
      contextTitle: 'Context',
      contextText:
        'Zulma Reyo School of Consciousness (Alquimia Interior) és una institució internacional dedicada a programes de desenvolupament personal i coneixement intuïtiu avançat. Des de novembre de 2025 fins a l’actualitat, treballe com a Graphic Designer & UX/UI Designer liderant el sistema web i la coherència visual digital.',
      challengeTitle: 'El Repte',
      challengeText:
        'L’escola gestionava un volum creixent de contingut formatiu, esdeveniments i publicacions digitals sense una estructura de disseny unificada que permetera publicar noves pàgines i recursos amb rapidesa.',
      whatIDidTitle: 'Què Vaig Fer',
      whatIDidItems: [
        {
          index: '01',
          title: 'Web Design System en Figma (Atomic Design)',
          description:
            'Vaig dissenyar des de zero el Web Design System aplicant Atomic Design; foundations (tipografies, paletes, espaiat i grids) i biblioteca completa des d’àtoms i molècules fins a organismes complexos.',
          tags: ['Atomic Design', 'Foundations', 'Àtoms · Molècules · Organismes'],
        },
        {
          index: '02',
          title: 'Direcció Visual Digital i Interfície Web',
          description:
            'Vaig establir pautes formals de maquetació web i vaig unificar l’estil visual entre interfície web, dossiers en PDF, portades de mòduls i presentacions.',
          tags: ['Maquetació Web', 'Dossiers PDF', 'Presentacions'],
        },
        {
          index: '03',
          title: 'Optimització de Continguts i Gràfics amb IA',
          description:
            'Vaig implementar un flux optimitzat per a xarxes socials i YouTube amb plantilles i miniatures integrant ChatGPT, Gemini, Canva AI i Adobe Firefly.',
          tags: ['YouTube Thumbnails', 'ChatGPT & Gemini', 'Adobe Firefly'],
        },
      ],
      impactTitle: 'Impacte i Valor Aportat',
      impactItems: [
        {
          label: 'Infraestructura Web',
          value: 'Escalable',
          detail: 'Infraestructura escalable per a crear noves pàgines i landings en menys temps.',
        },
        {
          label: 'Coherència de Marca',
          value: 'Multiplataforma',
          detail: 'Coherència de marca entre web oficial, materials d’estudi i canals externs.',
        },
        {
          label: 'Velocitat de Llançament',
          value: 'Producció àgil',
          detail: 'Producció agilitzada davant llançaments de cursos o esdeveniments globals.',
        },
      ],
      ctaTitle: 'Busques elevar la presència digital i interfície de la teua marca?',
      ctaSubtitle:
        'Construïsc sistemes visuals que garanteixen coherència, elegància i velocitat de treball.',
      ctaPrimary: 'Iniciar una conversa',
      ctaSecondary: 'Explorar el meu perfil professional',
    },
    trajectoryPage: {
      seo: {
        title: 'Trajectòria Professional | Erick Navarrete — Visual & UI Designer',
        description:
          'Perfil professional, història laboral i stack tècnic d’Erick Navarrete (+10 anys d’experiència). Dissenyador UI/UX i Gràfic disponible per a equips i projectes.',
      },
      backHome: 'Tornar a l’Inici',
      eyebrow: 'PERFIL PROFESSIONAL · +10 ANYS D’EXPERIÈNCIA',
      h1: 'Trajectòria & Perfil Professional',
      subtitle:
        'Erick Navarrete — Graphic, Visual & UI Designer. +10 anys transformant complexitat visual en interfícies clares, marques sòlides i sistemes de disseny escalables.',
      availabilityTitle: 'Disponibilitat i Perfil',
      availabilityItems: [
        {
          label: 'Ubicació i disponibilitat',
          value: 'Residència a Espanya (Oliva / Gandia / València / Palma de Mallorca).',
        },
        {
          label: 'Modalitat',
          value: 'Remot, Híbrid o Presencial. Obert a mobilitat i reubicació per projecte o posició.',
        },
        {
          label: 'Col·laboració',
          value:
            'Incorporació a equips de producte, departaments de disseny o agències digitals, i disponible per a projectes independents seleccionats.',
        },
      ],
      valueTitle: 'El Que Aporte al Teu Equip Des del Dia 1',
      valueItems: [
        {
          index: '01',
          title: 'Criteri Visual i Autonomia',
          description:
            '+10 anys resolent comunicació gràfica i disseny d’interfície amb decisions fonamentades sense supervisió constant.',
        },
        {
          index: '02',
          title: 'Sistemes Escalables en Figma',
          description:
            'Llibreries de components ordenades, accessibles i documentades amb Atomic Design i Design Tokens.',
        },
        {
          index: '03',
          title: 'Comunicació Fluida Cross-Team',
          description:
            'Experiència directa amb desenvolupadors frontend/backend, màrqueting, copywriters i product owners.',
        },
        {
          index: '04',
          title: 'Idiomes',
          description: 'Espanyol nadiu + Anglès B2 per a entorns internacionals.',
        },
      ],
      experienceTitle: 'Experiència Professional Completa',
      experienceItems: [
        {
          index: '01',
          company: 'Zulma Reyo School of Consciousness - Alquimia Interior',
          role: 'Graphic Designer & UX/UI Designer',
          period: 'Nov. 2025 – Actualitat',
          location: 'Espanya · Remot',
          summary:
            'Disseny de Web Design System en Figma sota Atomic Design, pautes de maquetació web i peces/miniatures per a xarxes i YouTube amb ChatGPT, Gemini, Canva AI i Firefly.',
          highlights: ['Web Design System (Atomic Design)', 'Direcció Visual Web', 'YouTube & IA'],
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
            'Lideratge del redisseny UI/UX de suite CCM/CLM en transició SaaS, Design System en Figma, materials per a expansió a LATAM (5 contractes amb grans corporacions) i plantilles en HubSpot.',
          highlights: ['Redisseny Suite CCM/CLM', '5 contractes a LATAM', 'HubSpot Training 2025'],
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
            'Webs i landing pages en WordPress i Elementor Pro, identitats de marca, manuals gràfics i peces per a xarxes i performance marketing.',
          highlights: ['WordPress & Elementor Pro', 'Identitats de Marca', 'Performance Marketing'],
        },
        {
          index: '04',
          company: 'Bluni Startup',
          role: 'Founding Team Member & UI/Graphic Designer',
          period: '2022 – 2023',
          location: 'Argentina, Mèxic i Xile · Remot',
          summary:
            'Membre fundador (equity) en equip multidisciplinari de 10 persones; disseny UI de plataforma digital, arquitectura de marca i pitch deck per a inversors.',
          highlights: ['Equity Founding Team', 'UI de Plataforma Digital', 'Pitch Deck Inversors'],
        },
        {
          index: '05',
          company: 'Mannucia-Paez Agència de Màrqueting',
          role: 'Graphic Designer',
          period: '2018 – 2022',
          location: 'Argentina',
          summary:
            'Campanyes gràfiques impreses i digitals, identitats visuals, logotips i gestió integral de projectes.',
          highlights: ['Campanyes 360°', 'Logotips i Identitat', 'Gestió Integral'],
        },
        {
          index: '06',
          company: 'Dirección General de Escuelas — Govern de Mendoza',
          role: 'Graphic Designer',
          period: '2014 – 2021',
          location: 'Argentina',
          summary:
            'Comunicació visual de 7 programes educatius provincials i nacionals, materials pedagògics, editorials i campanyes públiques.',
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
          detail: 'Base acadèmica sòlida en comunicació visual, tipografia i disseny editorial.',
        },
        {
          title: 'Capacitació oficial HubSpot Email Marketing & Templates',
          institution: 'Equip oficial de HubSpot · 5 setmanes (2025)',
          detail: 'Implementació escalable de plantilles i fluxos de captació.',
        },
        {
          title: 'Formació contínua en UI/UX, Design Systems, Frontend Bàsic i Product Design',
          institution: 'Platzi',
          detail: 'Actualització constant en sistemes de disseny i producte digital.',
        },
      ],
      ctaTitle: 'Creus que el meu perfil encaixa amb el que el teu equip necessita?',
      ctaSubtitle:
        'Estic preparat per aportar criteri visual, velocitat d’execució i disseny escalable a la teua empresa o projecte.',
      ctaDownloadCv: 'Descarregar CV Complet en PDF',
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
          'Dissenye webs netes, ràpides i a mida per a negocis a Espanya perquè entenguen què fas en segons i et contacten sense dubtar.',
      },
      backHome: 'Tornar al portfolio',
      eyebrow: 'DISSENY WEB PER A NEGOCIS · ESPANYA',
      h1: 'Si la teua web està mal feta, se’n van a la teua competència.',
      subtitle:
        'Quan algú entra a avaluar el teu negoci i troba confusió, lentitud o un disseny antiquat, tanca la pestanya i li escriu a un altre. Dissenye webs netes, ràpides i pensades perquè entenguen què fas en segons i et contacten sense dubtar.',
      heroWhatsappCta: 'Parlar per WhatsApp',
      heroFormCta: 'Demanar proposta web',
      heroHighlights: ['Disseny 100 % a mida', 'Ràpida en mòbil', 'Tracte directe'],
      browserShowcase: {
        domain: 'elteunegoci.es',
        tabLegacy: 'Web actual ❌',
        tabRedesigned: 'Web renovada ✓',
        deviceDesktop: 'Desktop',
        deviceMobile: 'Mòbil',
        footerHint:
          'Fes clic amunt per a comparar com veu el teu client una web confusa enfront d’una web clara.',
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
          body: 'Som una organització multidisciplinària amb àmplia experiència que ofereix tota classe de solucions integrals adaptades a cada client, treballant amb dedicació, excel·lència corporativa i millora contínua en múltiples sectors des de fa anys.',
          buriedCta: 'Enviar consulta',
          alertTag: '⚠ Tarda a carregar · No queda clar què vens · Sense botó clar en mòbil',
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
      costSubtitle:
        'Cada punt de fricció a la teua pàgina redueix les probabilitats que un client real et telefone o t’escriga.',
      costBlocks: [
        {
          title: '01 · Perds confiança en 3 segons',
          description:
            'Abans de telefonar-te, el client et compara a Google amb 3 negocis més. Una web vella o desordenada transmet abandó encara que el teu servei siga excel·lent.',
          scenarioTag: 'PRIMERA IMPRESSIÓ',
          scenarioDetail:
            'El visitant decideix si confia en la teua marca abans de llegir el segon paràgraf.',
        },
        {
          title: '02 · Perds visites des del mòbil',
          description:
            'Més del 70 % dels teus clients entren des del telèfon. Si han de fer zoom, esperar que carregue o buscar on escriure’t, se’n van.',
          scenarioTag: 'EXPERIÈNCIA MÒBIL',
          scenarioDetail:
            'Un botó tapat o un menú trencat en smartphone talla la consulta a l’instant.',
        },
        {
          title: '03 · Perds consultes davant qui comunica millor',
          description:
            'No sempre guanya el millor negoci, sinó el que explica més clar què fa, per a qui i quin és el següent pas.',
          scenarioTag: 'CLAREDAT COMERCIAL',
          scenarioDetail:
            'Qui ordena millor la seua proposta converteix més visites en pressupostos reals.',
        },
      ],
      processEyebrow: '02 · COM HO RESOLGUEM',
      processTitle: 'Una web clara, ràpida i llesta per a captar clients',
      processSubtitle:
        'Selecciona cada fase per a veure com transformem la teua web pas a pas dins del mockup interactiu.',
      processSteps: [
        {
          tabLabel: '01 · Missatge',
          title: '01 · Ordenem el teu missatge i estructura',
          description:
            'Definim què ofereixes, què et diferencia i quina acció vols que faça el visitant en entrar.',
          mockupHeader: 'FASE 01 · ARQUITECTURA DE MISSATGE',
          mockupUrl: 'elteunegoci.es/estructura',
          mockupBadge: 'WIREFRAME CLAR',
          interactiveItems: [
            {
              id: 'hook',
              label: 'Titular directe',
              detail: 'Què fas i quin problema resols en una sola frase llegible amunt.',
            },
            {
              id: 'proof',
              label: 'Diferencial real',
              detail: 'Per què triar-te davant d’altres opcions sense paraules buides.',
            },
            {
              id: 'cta',
              label: 'Únic objectiu',
              detail: 'Un botó clar per a demanar cita, pressupost o parlar per WhatsApp.',
            },
          ],
          previewHeadline: 'El teu servei explicat en 5 segons, sense marrades.',
          previewSubcopy:
            'Estructura ordenada perquè el client sàpia què contracta abans de fer scroll.',
          previewAction: 'Validar arquitectura',
        },
        {
          tabLabel: '02 · Disseny UI',
          title: '02 · Dissenyem a mida amb criteri UI',
          description:
            'Sense plantilles pesades ni farciment: jerarquia visual neta, tipografia llegible i adaptació real a mòbil i escriptori.',
          mockupHeader: 'FASE 02 · SISTEMA VISUAL EN FIGMA',
          mockupUrl: 'elteunegoci.es/disseny-ui',
          mockupBadge: 'UI A MIDA',
          interactiveItems: [
            {
              id: 'type',
              label: 'Tipografia llegible',
              detail: 'Contrast AA/AAA i mides pensades per a llegir còmode en mòbil.',
            },
            {
              id: 'grid',
              label: 'Jerarquia visual',
              detail: 'Blocs respirats que guien la vista directament cap al contacte.',
            },
            {
              id: 'mobile',
              label: 'Responsive real',
              detail: 'Adaptació exacta a pantalles xicotetes sense elements tallats.',
            },
          ],
          previewHeadline: 'Imatge sòlida que projecta el nivell real de la teua faena.',
          previewSubcopy:
            'Estètica pròpia coherent amb la teua marca, neta en escriptori i àgil en telèfon.',
          previewAction: 'Revisar vista UI',
        },
        {
          tabLabel: '03 · Publicació',
          title: '03 · Publiquem amb contacte directe i RGPD',
          description:
            'Botons llestos a WhatsApp, email i formulari funcional, velocitat optimitzada i base legal neta.',
          mockupHeader: 'FASE 03 · LLANÇAMENT I CAPTACIÓ',
          mockupUrl: 'elteunegoci.es/publicada',
          mockupBadge: 'LLESTA PER A CONVERTIR',
          interactiveItems: [
            {
              id: 'wa',
              label: 'WhatsApp & Email',
              detail: 'Accessos en 1 clic amb missatge preparat per a evitar consultes buides.',
            },
            {
              id: 'speed',
              label: 'Càrrega lleugera',
              detail: 'Sense scripts pesats ni bàners molestos innecessaris.',
            },
            {
              id: 'rgpd',
              label: 'RGPD net',
              detail: 'Textos legals clars i domini registrat sempre al teu nom.',
            },
          ],
          previewHeadline: 'Web ràpida en marxa, teua al 100 % i sense permanències.',
          previewSubcopy:
            'Llista per a rebre consultes des del mòbil o des de campanyes des del primer dia.',
          previewAction: 'Provar contacte directe',
        },
      ],
      mobileSearch: {
        eyebrow: '03 · CERCA MÒBIL · DECISIÓ RÀPIDA',
        title: 'El teu client et busca al mòbil. Si el recorregut falla, se’n va amb un altre.',
        subtitle:
          'Al voltant del 73 % de les cerques locals comencen al mòbil, el 84 % consulta en línia abans de decidir a qui telefonar o visitar i el 75 % tria en menys de 30 minuts.',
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
          webHeadline: 'Atenció professional sense esperes a Espanya',
          webSubcopy: 'Explica què fas en segons i mostra el botó de contacte amunt.',
          webPrimaryBtn: 'Demanar cita / consulta',
          webSecondaryBtn: 'WhatsApp directe',
          confirmTitle: 'Cita / consulta enviada',
          confirmDetail:
            'El teu client completa la sol·licitud en segons des del telèfon i rep confirmació immediata.',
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
          errorDetail:
            'Textos diminuts, error de càrrega o cap botó visible per a demanar cita des del telèfon.',
          errorTag: 'Fricció crítica ✕',
          errorActionBtn: 'Eixir i tornar a Google',
          lostTitle: 'L’usuari torna a Google i tria un altre',
          lostDetail:
            'En menys de 30 segons tanca la teua fitxa i escriu a la següent opció que sí que té web clara.',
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
        card2Subtitle: 'Que és des d’on et busquen.',
        card2CallBtn: 'Telefonar',
        card2WhatsappBtn: 'WhatsApp',
        card3Title: 'WhatsApp i formulari.',
        card3Subtitle: 'Que t’escriguen sense buscar el teu número.',
        card3ChatMsg: 'Hola, volia demanar cita per a dijous de vesprada.',
        card3FormLabel: 'Formulari de la teua web',
        card3FormMsg: 'Hola, volia demanar pressupost per a reformar el bany.',
        card4Title: 'Domini al teu nom.',
        card4Subtitle: 'Registre al teu nom des del primer dia i gestió clara de renovació.',
        card4Domain: 'elteunegoci.com',
        card4OwnerLabel: 'Titular:',
        card4OwnerValue: 'El teu negoci',
        card4PropertyLabel: 'Propietat:',
        card4PropertyValue: '100 % teua des del dia 1',
        card5Title: 'Connectada amb Google.',
        card5Subtitle: 'SEO bàsic i la teua fitxa de Google Business apuntant a la web.',
        card5BusinessName: 'Taller Martín · Obert',
        card5Status: 'Google Business · Enllaçat',
        card5Actions: ['Lloc web', 'Com arribar-hi', 'Telefonar'],
        card6Title: 'Legal des del primer dia.',
        card6Subtitle: 'Avís legal i política de privacitat amb les teues dades reals.',
        card6Docs: ['Avís legal', 'Política de privacitat'],
        card6Note: 'Sense cookies analítiques ni rastrejadors de tercers.',
        card7Title: 'Sense cookies.',
        card7Subtitle: 'No necessita avís invasiu i carrega a l’instant.',
        card7Row1: '🔒 La connexió és segura',
        card7Row2: '🍪 Cookies: 0 en ús',
        card8Title: 'Publicació comprovada.',
        card8Subtitle: 'Abans d’entregar-te-la, revisem en viu que tot funciona.',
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
              'Quan tens molta faena, una web ben produïda ordena com presentes el que fas i filtra millor les consultes: explica la teua proposta amb claredat sense haver de repetir el mateix una vegada i una altra, i deixa una base preparada per a impulsar noves campanyes o serveis.',
          },
          {
            question: 'Ja tinc web.',
            answer:
              'Tenir una web muntada no sempre vol dir que estiga ben produïda ni al dia. Podem revisar el que ja existeix per a detectar peces desactualitzades, incoherències visuals o seccions que convinga refer o ordenar des de zero sense perdre el que sí que et serveix.',
          },
          {
            question: 'I si després de publicar vull fer canvis o afegir alguna cosa?',
            answer:
              'Una vegada acabada la producció inicial, pots demanar ajustos puntuals, noves seccions o millores visuals quan ho necessites. Si només són retocs menors o puntuals, es pressuposten o resolen segons el cas; si impliquen ampliar l’estructura o afegir blocs nous, es planifiquen com una nova etapa.',
          },
          {
            question: 'I si no m’agrada la demo?',
            answer:
              'Durant la producció treballem per etapes per a anar validant el rumb abans de tancar cada bloc. Si en la proposta o demo inicial hi ha alguna cosa que no encaixa amb el que esperaves, revisem els ajustos acordats dins del procés per a acostar-ho al resultat buscat.',
          },
          {
            question: 'Quant tarda?',
            answer:
              'El termini depén de l’abast de la web, la quantitat de pantalles o seccions i la rapidesa amb què tinguem els textos, imatges o referències aprovades. Una landing o web de presentació acotada sol avançar en poques setmanes quan el material base està clar des del principi.',
          },
          {
            question: 'Què necessite per a començar?',
            answer:
              'Per a arrancar la producció només necessitem tenir clar l’objectiu de la web, els apartats o serveis principals que vols mostrar, els teus textos o idees base, el teu logotip/colors (si ja existeixen) i els enllaços o canals de contacte que vulgues integrar.',
          },
          {
            question: 'La web és meua?',
            answer:
              'Sí. El domini es registra al teu nom des del primer dia i, si en algun moment decideixes marxar, t’entreguem una còpia íntegra de la web.',
          },
          {
            question: 'Hi ha permanència?',
            answer:
              'No hi ha permanències forçades per a mantindre la web una vegada entregada. Cada etapa de producció s’acorda de manera clara i, si més avant vols ampliar seccions o fer canvis puntuals, s’aborden per separat segons el que necessites.',
          },
          {
            question: 'Per què la meua web no porta avís de cookies?',
            answer:
              'En la producció només incorporem allò que la web realment necessita per a funcionar. Si el lloc no instal·la cookies analítiques, publicitàries ni scripts de seguiment de tercers, no requereix un bàner de cookies i la interfície queda més neta.',
          },
          {
            question: 'Ix la vostra marca a la meua web?',
            answer:
              'El disseny i la producció giren entorn de la teua marca perquè siga la protagonista de tota la pàgina. Si en algun moment s’hi inclou una xicoteta menció d’autoria o crèdit discret, sempre s’acorda amb tu i mai competeix amb la teua identitat.',
          },
        ],
      },
      formEyebrow: '06 · PROPOSTA WEB',
      formTitle: 'Conta’m què necessites',
      formSubtitle:
        'Deixa les teues dades o enganxa l’enllaç de la teua web actual per a revisar-la i preparar-te una proposta directa.',
      formNameLabel: 'El teu nom',
      formNamePlaceholder: 'Ex. Laura Martínez',
      formEmailLabel: 'El teu email',
      formEmailPlaceholder: 'nom@elteunegoci.com',
      formTypeLabel: 'Quin tipus de web busques?',
      formTypes: ['Landing Page', 'Web Corporativa', 'Redisseny Web', 'A mida'],
      formNeedLabel: 'Què necessites? (o enllaç de la teua web actual per a revisar-la)',
      formNeedPlaceholder: 'Explica’m el teu negoci, objectiu o enganxa la teua URL actual.',
      formSubmitBtn: 'Demanar proposta web',
      formErrorRequired: 'Per favor, completa el teu nom i què necessites.',
      formErrorEmail: 'Introdueix un email vàlid.',
      formSentTitle: 'Sol·licitud web enviada!',
      formSentSubtitle:
        'He rebut la teua consulta al meu correu i et respondré directament molt prompte. També tens WhatsApp directe avall.',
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
            'Titular: Enrique Navarrete Díaz · NIF: Z3620217E · Domicili professional: Oliva, València (Espanya) · [Adreça postal completa si escau].',
            'Correu electrònic de contacte: info@ericknavarrete.com / enavarretediaz@gmail.com · Activitat: Disseny gràfic, branding, disseny UI/UX i disseny web a mida.',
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
            'Responsable: Enrique Navarrete Díaz (Erick Navarrete) · NIF: Z3620217E · Localitat: Oliva, València.',
            'Correu de contacte: info@ericknavarrete.com (o enavarretediaz@gmail.com).',
          ],
        },
        {
          title: '2. Finalitat del tractament',
          paragraphs: [
            'Atendre la teua consulta, respondre a la sol·licitud i elaborar, si escau, un pressupost personalitzat.',
          ],
        },
        {
          title: '3. Legitimació',
          paragraphs: [
            'El teu consentiment exprés en marcar la casella d’acceptació de la Política de Privacitat i enviar la consulta (art. 6.1.a RGPD).',
          ],
        },
        {
          title: '4. Conservació de les dades',
          paragraphs: [
            'Durant el temps necessari per a gestionar la consulta o relació professional i complir obligacions legals ([p. ex., fins a 12 mesos per a consultes no contractades]).',
          ],
        },
        {
          title: '5. Destinataris',
          paragraphs: [
            'No se cedeixen dades a tercers llevat d’obligació legal, sense perjudici dels proveïdors tècnics d’allotjament o correu estrictament necessaris ([proveïdor d’allotjament / correu]).',
          ],
        },
        {
          title: '6. Drets de l’usuari',
          paragraphs: [
            'Pots exercir els drets d’accés, rectificació, supressió, limitació, oposició i portabilitat escrivint a info@ericknavarrete.com, i reclamar davant l’AEPD (www.aepd.es).',
          ],
        },
        {
          title: '7. Ús de cookies',
          paragraphs: [
            'Aquest lloc web no utilitza cookies publicitàries ni de rastreig de tercers.',
          ],
        },
      ],
    },
  },
};
