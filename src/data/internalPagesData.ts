export type AppRoute = '/' | '/caso-docpath' | '/caso-zrsoc' | '/trayectoria' | '/contacto';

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

export interface InternalPagesLanguageCopy {
  nav: {
    home: string;
    projectsCases: string;
    allProjectsAnchor: string;
    docpathCase: string;
    zrsocCase: string;
    trajectory: string;
    contact: string;
    ctaProposal: string;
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
      projectsCases: 'Casos',
      allProjectsAnchor: 'Ver proyectos en Home',
      docpathCase: 'Caso DocPath · SaaS UI/UX',
      zrsocCase: 'Caso ZRSOC · Design System',
      trajectory: 'Trayectoria',
      contact: 'Contacto',
      ctaProposal: 'Pide tu propuesta',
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
  },
  en: {
    nav: {
      home: 'Home',
      projectsCases: 'Cases',
      allProjectsAnchor: 'View projects on Home',
      docpathCase: 'DocPath Case · SaaS UI/UX',
      zrsocCase: 'ZRSOC Case · Design System',
      trajectory: 'Trajectory',
      contact: 'Contact',
      ctaProposal: 'Request a proposal',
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
  },
  ca: {
    nav: {
      home: 'Inici',
      projectsCases: 'Casos',
      allProjectsAnchor: 'Veure projectes a l’Inici',
      docpathCase: 'Cas DocPath · SaaS UI/UX',
      zrsocCase: 'Cas ZRSOC · Design System',
      trajectory: 'Trajectòria',
      contact: 'Contacte',
      ctaProposal: 'Demana la teua proposta',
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
  },
};
