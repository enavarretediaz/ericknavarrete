export interface DeckSlideMeta {
  number: string;
  title: string;
  block: string;
  dark?: boolean;
}

export const DECK_SLIDES_META: DeckSlideMeta[] = [
  { number: '01', title: 'Portada · Diseñador de Marca, Web & UI/UX', block: 'Inicio', dark: true },
  { number: '02', title: '¿Qué aporto cuando me sumo a un equipo?', block: 'Cómo trabajo' },
  { number: '03', title: 'Experiencia diseñando para distintos frentes', block: 'Cómo trabajo' },
  { number: '04', title: 'Lo que aporté en proyectos. Lo que me aportaron', block: 'Cómo trabajo' },
  { number: '05', title: 'No diseño al azar: proceso en 4 pasos', block: 'Cómo trabajo' },
  { number: '06', title: 'DocPath · Contexto y Design System', block: 'Caso DocPath' },
  { number: '07', title: 'DocPath · Solución UI e Impacto', block: 'Caso DocPath' },
  { number: '08', title: 'DocPath · Identidad y Comunicación', block: 'Caso DocPath' },
  { number: '09', title: 'DocPath · Materiales Comerciales e Impacto', block: 'Caso DocPath' },
  { number: '10', title: 'ZRSOC · Contexto y Reto', block: 'Caso ZRSOC' },
  { number: '11', title: 'ZRSOC · Ejecución e Impacto', block: 'Caso ZRSOC' },
  { number: '12', title: 'Sergio Noguerón · Contexto y Reto', block: 'Caso Sergio Noguerón' },
  { number: '13', title: 'Sergio Noguerón · Sistema Editorial e Impacto', block: 'Caso Sergio Noguerón' },
  { number: '14', title: 'Bluni · Producto desde Cero', block: 'Caso Bluni' },
  { number: '15', title: 'Bluni · Ejecución e Impacto', block: 'Caso Bluni' },
  { number: '16', title: 'Gracias. Hablemos sobre tu proyecto', block: 'Contacto', dark: true },
];

export const SLIDE_02_CARDS = [
  {
    kicker: '01 · COMUNICACIÓN',
    title: 'Tengo experiencia técnica y humana',
    body: 'Trabajo de manera autónoma, en equipos grandes, pequeños o por proyectos. Aporto desde el diseño, pero también desde la comunicación fluida y proactiva.',
  },
  {
    kicker: '02 · +10 AÑOS DE OFICIO',
    title: 'Traigo criterio de distintos contextos',
    body: 'Pasé por startup desde cero, agencias, SaaS internacional y muchos años en sector público: leo rápido qué necesita cada equipo y qué es puro ruido.',
  },
  {
    kicker: '03 · IA DIRIGIDA CON CRITERIO',
    title: 'Uso la IA para potenciar mi trabajo, mantengo el criterio',
    body: 'Integro la IA en mi trabajo a diario para explorar, potenciar y acelerar la producción, pero la coherencia pasa siempre por mi criterio.',
  },
] as const;

export const SLIDE_03_FRONTS = [
  {
    index: '01',
    title: 'Marca e identidad',
    body: 'Armé desde cero identidades visuales, guías de estilo y piezas editoriales e impresas pensadas para usarse sin improvisar.',
  },
  {
    index: '02',
    title: 'UI/UX y Design Systems',
    body: 'Ordené interfaces y creé librerías de componentes y tokens en Figma bajo Atomic Design para no empezar de cero cada pantalla.',
  },
  {
    index: '03',
    title: 'Web',
    body: 'Diseñé y publiqué sitios corporativos, landings y plantillas comerciales claros en móvil y autogestionables por mis clientes.',
  },
] as const;

export const SLIDE_03_TOOLS =
  'Figma · WordPress / Elementor Pro · Webflow · Adobe CC (Illustrator, Photoshop, InDesign, After Effects, Premiere) · HubSpot · IA Generativa · HTML · React/Vite · CapCut Pro · Camtasia Studio';

export const SLIDE_04_TIMELINE = [
  {
    period: '2014–2021',
    company: 'Ministerio de Educación – (Argentina)',
    detail:
      'Trabajé 7 años diseñando sistemas de comunicación para 7 programas educativos provinciales y nacionales.',
    learning: 'Me enseñó a ordenar gran volumen para públicos masivos.',
  },
  {
    period: '2018–2022',
    company: 'Mannucia-Paez & Abbagrow',
    detail:
      'Participé en agencias llevando identidades, campañas y webs en WordPress/Elementor multisector.',
    learning: 'Me enseñó a cambiar de rumbo en el día sin bajar calidad.',
  },
  {
    period: '2022–2023',
    company: 'Bluni (Startup)',
    detail:
      'Me sumé al equipo fundador (con personas de Argentina, México y Chile) armando la marca y el producto desde cero.',
    learning: 'Me enseñó a construir un producto real con velocidad.',
  },
  {
    period: '2024–ACTUALIDAD',
    company: 'DocPath & Zulma Reyo School',
    detail:
      'Rediseño UI y Design System SaaS (+20 países) y sistema visual web con IA en escuela internacional.',
    learning: 'Me enseñó a crear sistemas escalables para distintos usos.',
  },
] as const;

export const SLIDE_05_STEPS = [
  {
    num: '01',
    title: '01 · Escucho y pregunto:',
    body: 'Antes de ponerme a diseñar, converso con el cliente o el equipo para entender qué problema real tenemos enfrente, a quién le hablamos y qué necesitamos lograr.',
  },
  {
    num: '02',
    title: '02 · Propongo y valido rápido:',
    body: 'Exploro caminos visuales, apoyándome en IA para probar ideas y muestro avances temprano para alinear criterio antes de avanzar de más.',
  },
  {
    num: '03',
    title: '03 · Itero con feedback claro:',
    body: 'Escucho las devoluciones, ajusto lo que haga falta con criterio y dejo reglas visuales simples para que crear nuevas piezas sea fácil y coherente.',
  },
  {
    num: '04',
    title: '04 · Entrego listo para usar:',
    body: 'Dejo todo ordenado y listo para usar o publicar, asegurándome de que el equipo entienda cómo mantenerlo sin depender de mí para cada cambio mínimo.',
  },
] as const;
