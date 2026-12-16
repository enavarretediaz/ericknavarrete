import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Layers,
  List,
  MessageCircle,
  Palette,
  Printer,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { AppRoute } from '../data/internalPagesData';
import { CONTACT_INFO } from '../data/portfolioData';
import {
  DECK_SLIDES_META,
  SLIDE_02_CARDS,
  SLIDE_03_FRONTS,
  SLIDE_03_TOOLS,
  SLIDE_04_TIMELINE,
  SLIDE_05_STEPS,
} from '../data/deckData';
import {
  BluniDualPlatformMockup,
  BluniFigmaWorkspace,
  DocpathBeforeAfterLogin,
  DocpathCommercialGallery,
  DocpathIdentityTokens,
  DocpathSystemBrowser,
  HeroDeckVisualStack,
  NogueronAulaBrowser,
  NogueronEditorialSuite,
  ProcessLiveMockup,
  ZrsocBrowserOverview,
  ZrsocLiveHomeMockup,
} from '../components/DeckMockups';
import { InternalHeroBackdrop } from '../components/InternalHeroBackdrop';

gsap.registerPlugin(ScrollTrigger);

interface DeckPageProps {
  reducedMotion: boolean;
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
}

const TOTAL_CHAPTERS = DECK_SLIDES_META.length;

function formatNum(index: number) {
  return String(index + 1).padStart(2, '0');
}

function ThreadNode({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="hidden md:flex absolute -left-[25px] top-1.5 h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300"
      style={{
        borderColor: active ? '#FFEC66' : 'rgba(134,82,168,0.55)',
        backgroundColor: active ? '#663785' : '#141218',
        boxShadow: active ? '0 0 16px rgba(255, 236, 102, 0.55)' : 'none',
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
        style={{ backgroundColor: active ? '#FFEC66' : 'rgba(255,255,255,0.35)' }}
      />
    </span>
  );
}

function ImpactHighlightCard({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-[#8652A8]/45 bg-[#1B1824]/95 p-4 sm:p-5 shadow-[0_22px_48px_-18px_rgba(0,0,0,0.75)]">
      <p className="font-mono-tech text-[10px] font-medium tracking-[0.14em] text-[#FFEC66] mb-1.5">
        IMPACTO REAL
      </p>
      <p className="text-xs sm:text-sm leading-relaxed text-white/90">{text}</p>
    </div>
  );
}

const DOCPATH_BEATS = [
  {
    index: 5,
    id: 'deck-beat-06',
    tab: '01 · Design System',
    eyebrow: 'SAAS EMPRESARIAL (CCM/CLM) · SEP 2024 – NOV 2025',
    title: 'DocPath — Rediseñar una interfaz para una suite de productos vendidos en +20 países',
    body: 'Empecé a trabajar en la compañía con un reto claro: habían renovado su identidad visual, pero sus productos seguían viéndose y comunicando con la anterior. Punto de partida: crear un diseño que unificara una suite de productos complementarios con más de 30 años en el mercado usados por bancos, supermercados y grandes empresas en más de 20 países.',
    impact: null as string | null,
    renderVisual: () => <DocpathSystemBrowser />,
  },
  {
    index: 6,
    id: 'deck-beat-07',
    tab: '02 · Antes vs. Después',
    eyebrow: 'SOLUCIÓN UI E IMPACTO · PODIUM LOGIN',
    title: 'Sistema atómico en Figma y rediseño colaborativo con CTO y desarrollo',
    body: 'Lideré el proceso de rediseño colaborando activamente con el CTO y su equipo. Investigué la experiencia de usuarios y rediseñé un sistema compuesto por átomos escalables en Figma con tokens y guías numeradas.',
    impact:
      'Una interfaz intuitiva, clara y con experiencia de usuario creada a partir de un sistema que redujo un 50% el tiempo de iteración en la producción y actualización del producto.',
    renderVisual: () => <DocpathBeforeAfterLogin />,
  },
  {
    index: 7,
    id: 'deck-beat-08',
    tab: '03 · Identidad +30 años',
    eyebrow: 'IDENTIDAD VISUAL & COMUNICACIÓN',
    title: 'DocPath — Aplicar una identidad moderna y renovada, en un producto con +30 años',
    body: 'DocPath nació en 1992 y necesitaba comunicar con una identidad visual que representara un producto tecnológico SaaS, ordenando documentos corporativos y Social Media con criterio y sistema.',
    impact: null as string | null,
    renderVisual: () => <DocpathIdentityTokens />,
  },
  {
    index: 8,
    id: 'deck-beat-09',
    tab: '04 · Materiales B2B',
    eyebrow: 'ECOSISTEMA COMERCIAL + IA GENERATIVA',
    title: 'Materiales de ventas, presentaciones y documentación listos para escalar',
    body: 'Rediseñé materiales de ventas, presentaciones de producto, comunicaciones con partners y clientes potenciales, brochures, vídeos y documentación comercial, apoyándome en IA generativa para potenciar calidad y velocidad de entrega.',
    impact:
      'Una identidad coherente y lista para escalar en todos sus canales comerciales y digitales.',
    renderVisual: () => <DocpathCommercialGallery />,
  },
];

const ECOSYSTEM_BEATS = [
  {
    index: 9,
    id: 'deck-beat-10',
    tab: 'ZRSOC · Sistema',
    eyebrow: 'IDENTIDAD DIGITAL & SISTEMA WEB · NOV 2025 – ACTUALIDAD',
    title: 'ZRSOC — Una identidad visual y un ecosistema digital coherentes',
    body: 'Construir una nueva identidad visual aplicable a canales digitales, materiales físicos y piezas audiovisuales para proyectar la escuela hacia el futuro consolidando el legado de Zulma Reyo sin perder calidez ni humanidad, renovando su sitio web (zrsoc.com).',
    impact: null as string | null,
    renderVisual: () => <ZrsocBrowserOverview />,
  },
  {
    index: 10,
    id: 'deck-beat-11',
    tab: 'ZRSOC · Web',
    eyebrow: 'ZRSOC · EJECUCIÓN E IMPACTO',
    title: 'Unificación visual de toda la escuela en web, redes y editorial',
    body: 'Definí criterios de identidad visual digital y editorial, construí un sistema de diseño con plantillas y retículas para redes sociales que aceleró la producción, e integré todo su material audiovisual, libros, historia y legado en un sitio web completo.',
    impact:
      'Unificación visual de toda la escuela en web, redes y editorial, logrando comunicar un mensaje contemporáneo y cercano sin perder la esencia de su fundadora.',
    renderVisual: () => <ZrsocLiveHomeMockup />,
  },
  {
    index: 11,
    id: 'deck-beat-12',
    tab: 'Noguerón · Aula',
    eyebrow: 'EDUCACIÓN & COMUNIDAD DIGITAL • CASO ABBAGROW · 2023 – 2024',
    title: 'Sergio Noguerón — Crear una identidad que acompañe su mensaje y comunidad',
    body: 'Estructurar y ordenar su ecosistema digital desde cero (web, comunidad, sala en vivo y biblioteca) concibiendo una identidad personal madura y profesional para el filósofo, escritor y fundador de “La Academia”.',
    impact: null as string | null,
    renderVisual: () => <NogueronAulaBrowser />,
  },
  {
    index: 12,
    id: 'deck-beat-13',
    tab: 'Noguerón · Libros',
    eyebrow: 'SERGIO NOGUERÓN · SISTEMA EDITORIAL',
    title: 'Web rediseñada, universo editorial de libros y redes sociales unificadas',
    body: 'Rediseñé su web completamente, desarrollé el universo editorial de sus libros y guías prácticas (como El Espacio Abierto) y unifiqué sus redes sociales mediante un sistema versátil.',
    impact:
      'Una marca personal madura y coherente que acompaña el crecimiento de su comunidad y facilita la conexión con nuevos alumnos.',
    renderVisual: () => <NogueronEditorialSuite />,
  },
  {
    index: 13,
    id: 'deck-beat-14',
    tab: 'Bluni · Figma',
    eyebrow: 'FOUNDING PRODUCT & UX/UI DESIGNER • Startup · 2022–2023',
    title: 'Bluni — Diseñar desde cero un producto digital de eventos y ticketing',
    body: 'Construir simultáneamente la identidad de marca y la experiencia completa UX/UI desde fase cero para resolver la fricción en compra de entradas y gestión de eventos.',
    impact: null as string | null,
    renderVisual: () => <BluniFigmaWorkspace />,
  },
  {
    index: 14,
    id: 'deck-beat-15',
    tab: 'Bluni · MVP',
    eyebrow: 'BLUNI · EJECUCIÓN E IMPACTO LATAM',
    title: 'Arquitectura, user flows y checkout ágil validado en eventos reales',
    body: 'Diseñé arquitectura de información y user flows (exploración, tickets, checkout), creé el sistema de componentes en Figma y trabajé junto a desarrollo y negocio en un equipo de Argentina, México y Chile.',
    impact:
      'Lanzamiento del MVP funcional con una identidad sólida y un proceso de compra ágil, validado en eventos reales en Latinoamérica sin fricciones operativas.',
    renderVisual: () => <BluniDualPlatformMockup />,
  },
];

export function DeckPage({ reducedMotion, onNavigateRoute }: DeckPageProps) {
  const [activeBeat, setActiveBeat] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.06);
  const [indexOpen, setIndexOpen] = useState(false);

  const [activeTimelineIdx, setActiveTimelineIdx] = useState(3);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [processPaused, setProcessPaused] = useState(false);

  const [docpathStageIdx, setDocpathStageIdx] = useState(0);
  const [ecosystemStageIdx, setEcosystemStageIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const threadFillRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const scrollToBeat = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_CHAPTERS - 1, idx));
      const targetId = `deck-beat-${formatNum(clamped)}`;
      const el = document.getElementById(targetId);
      setIndexOpen(false);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    },
    [reducedMotion]
  );

  const scrollToElementId = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      setIndexOpen(false);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion]
  );

  // Auto-advance Process canvas steps gently unless hovered/paused
  useEffect(() => {
    if (reducedMotion || processPaused) return;
    const timer = window.setInterval(() => {
      setActiveProcessIdx((prev) => (prev + 1) % SLIDE_05_STEPS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [reducedMotion, processPaused]);

  // Continuous Single-Thread Scrollytelling Sync + ScrollReveal Microanimations
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Top progress + glowing story spine scrub
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = Math.max(0.03, Math.min(1, self.progress));
          setScrollProgress(p);
          if (threadFillRef.current) {
            gsap.set(threadFillRef.current, { scaleY: p });
          }
        },
      });

      // Reveal microanimations along the thread
      if (!reducedMotion) {
        const reveals = gsap.utils.toArray<HTMLElement>('.story-reveal');
        reveals.forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: node,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      }

      // Sync active beat + sticky mockup showcase indices
      DECK_SLIDES_META.forEach((_, idx) => {
        const beatEl = document.getElementById(`deck-beat-${formatNum(idx)}`);
        if (!beatEl) return;

        ScrollTrigger.create({
          trigger: beatEl,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            setActiveBeat(idx);
            if (idx >= 5 && idx <= 8) setDocpathStageIdx(idx - 5);
            if (idx >= 9 && idx <= 14) setEcosystemStageIdx(idx - 9);
          },
          onEnterBack: () => {
            setActiveBeat(idx);
            if (idx >= 5 && idx <= 8) setDocpathStageIdx(idx - 5);
            if (idx >= 9 && idx <= 14) setEcosystemStageIdx(idx - 9);
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Keyboard chapter stepping + Escape closes menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName ?? '';
      if (e.key === 'Escape') {
        setIndexOpen(false);
        return;
      }
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToBeat(activeBeat + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToBeat(activeBeat - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBeat, scrollToBeat]);

  // Close index dropdown on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndexOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTACT_INFO.email).catch(() => undefined);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const activeDocpath = DOCPATH_BEATS[docpathStageIdx] ?? DOCPATH_BEATS[0];
  const activeEcosystem = ECOSYSTEM_BEATS[ecosystemStageIdx] ?? ECOSYSTEM_BEATS[0];
  const currentMeta = DECK_SLIDES_META[activeBeat] ?? DECK_SLIDES_META[0];

  return (
    <>
      {/* SEAMLESS SINGLE-THREAD VISUAL STORYTELLING DECK */}
      <div
        ref={pageRef}
        className="print:hidden relative min-h-screen bg-[#141218] text-white selection:bg-[#663785] selection:text-white"
      >
        {/* Single Unified Animated Studio Background Fixed Across Entire Story */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <InternalHeroBackdrop theme="dark" reducedMotion={reducedMotion} />
        </div>

        {/* Floating Minimal HUD Header */}
        <header className="fixed top-0 inset-x-0 z-40">
          {/* Scrubbed Continuous Progress Thread Top Line */}
          <div className="h-[3px] w-full bg-white/10">
            <div
              className="h-full transition-[width] duration-150"
              style={{
                width: `${scrollProgress * 100}%`,
                background: 'linear-gradient(90deg, #663785 0%, #8652A8 60%, #FFEC66 100%)',
              }}
            />
          </div>

          <div
            className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-8 backdrop-blur-md"
            style={{
              backgroundColor: 'rgba(20, 18, 24, 0.72)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.05] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-white/85 whitespace-nowrap transition-colors hover:border-[#FFEC66]/55 hover:text-[#FFEC66] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Volver a ericknavarrete.com</span>
              <span className="sm:hidden">Web</span>
            </button>

            <div className="flex items-center gap-2">
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  aria-expanded={indexOpen}
                  onClick={() => setIndexOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#FFEC66] whitespace-nowrap transition-colors hover:bg-white/[0.1] cursor-pointer"
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Índice ({formatNum(activeBeat)} / {TOTAL_CHAPTERS})
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      indexOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {indexOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-72 sm:w-80 max-h-[70dvh] overflow-y-auto rounded-2xl border border-[#2C2836] bg-[#181620]/95 p-2 text-white shadow-[0_26px_60px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl z-50"
                  >
                    {DECK_SLIDES_META.map((item, idx) => {
                      const active = idx === activeBeat;
                      return (
                        <button
                          key={item.number}
                          type="button"
                          role="menuitem"
                          onClick={() => scrollToBeat(idx)}
                          className="w-full text-left rounded-xl px-3 py-2 transition-colors flex items-start gap-2.5 cursor-pointer hover:bg-white/[0.06]"
                          style={{
                            backgroundColor: active ? '#663785' : undefined,
                          }}
                        >
                          <span
                            className="font-mono-tech text-[11px] font-semibold shrink-0 mt-0.5"
                            style={{ color: active ? '#FFEC66' : 'rgba(255,255,255,0.5)' }}
                          >
                            {item.number}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">{item.title}</p>
                            <p className="font-mono-tech text-[9px] text-white/55">{item.block}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#663785] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-[#FFEC66]" aria-hidden="true" />
                <span className="hidden sm:inline">Guardar PDF / Imprimir</span>
                <span className="sm:hidden">PDF</span>
              </button>
            </div>
          </div>
        </header>

        {/* MAIN STORYTELLING THREAD CONTAINER */}
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 pt-24 pb-32 sm:px-8 lg:px-10">
          {/* Glowing Vertical Story Thread Spine */}
          <div className="relative md:pl-10">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-3 top-6 bottom-12 w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
            >
              <div
                ref={threadFillRef}
                className="h-full w-full origin-top rounded-full"
                style={{
                  transform: 'scaleY(0.04)',
                  background:
                    'linear-gradient(180deg, #663785 0%, #8652A8 55%, #FFEC66 100%)',
                  boxShadow: '0 0 14px rgba(134, 82, 168, 0.7)',
                }}
              />
            </div>

            {/* ================================================================= */}
            {/* BEAT 01 · PORTADA & APERTURA VISUAL                               */}
            {/* ================================================================= */}
            <section
              id="deck-beat-01"
              className="relative min-h-[82svh] flex flex-col justify-center pb-20 sm:pb-28"
            >
              <ThreadNode active={activeBeat === 0} />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <p className="story-reveal font-mono-tech text-xs font-medium tracking-[0.16em] text-[#FFEC66]">
                    ESPAÑA · 2026 · Erick Navarrete — Deck - Portfolio
                  </p>
                  <h1 className="story-reveal display-headline text-4xl sm:text-5xl lg:text-[3.85rem] font-extrabold text-white leading-[1.03]">
                    Diseñador de Marca, Web &amp; UI/UX
                  </h1>
                  <p className="story-reveal text-base sm:text-lg leading-relaxed text-white/78 max-w-[58ch]">
                    Diseñé para SaaS, Startups, Compañías, Gobiernos y ONG’s. Combino más de 10 años
                    de oficio en diseño con el uso diario de IA para trabajar rápido sin perder
                    criterio.
                  </p>

                  {/* 3 Metric / Pillar Cards */}
                  <div className="story-reveal grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                    {[
                      { metric: '+10 Años', detail: 'Diseñando para distintos proyectos' },
                      { metric: '+30 Proyectos', detail: 'En SaaS, Startups y Marcas corporativas' },
                      { metric: 'IA + Criterio', detail: 'Potencio mi trabajo con la IA' },
                    ].map((item, idx) => (
                      <div
                        key={item.metric}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <p
                          className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1"
                          style={{ color: idx === 2 ? '#FFEC66' : '#FFFFFF' }}
                        >
                          {item.metric}
                        </p>
                        <p className="text-xs text-white/70">{item.detail}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quick Story Thread Jumps */}
                  <div className="story-reveal flex flex-wrap items-center gap-2.5 pt-2">
                    {[
                      { label: '01 · Cómo trabajo', target: 'deck-beat-02' },
                      { label: '02 · Mi Experiencia Diseñando', target: 'deck-beat-06' },
                      { label: '03 · Contacto', target: 'deck-beat-16' },
                    ].map((jump) => (
                      <button
                        key={jump.label}
                        type="button"
                        onClick={() => scrollToElementId(jump.target)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/14 bg-white/[0.05] px-3.5 py-2 font-mono-tech text-[11px] font-medium text-white/85 transition-colors hover:border-[#FFEC66]/60 hover:text-[#FFEC66] cursor-pointer whitespace-nowrap"
                      >
                        <span>{jump.label}</span>
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Interactive Layered Preview Stack */}
                <div className="story-reveal lg:col-span-5">
                  <HeroDeckVisualStack onJumpToCase={scrollToElementId} />
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEAT 02 · QUÉ APORTO CUANDO ME SUMO A UN EQUIPO                   */}
            {/* ================================================================= */}
            <section id="deck-beat-02" className="relative py-20 sm:py-24">
              <ThreadNode active={activeBeat === 1} />

              <div className="space-y-8">
                <div className="story-reveal space-y-3 max-w-3xl">
                  <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                    Erick Navarrete – Diseñador de Marca, Web &amp; UX/UI
                  </p>
                  <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                    ¿Qué aporto cuando me sumo a un equipo?
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {SLIDE_02_CARDS.map((card, idx) => (
                    <div
                      key={card.kicker}
                      className={`story-reveal rounded-2xl p-6 flex flex-col justify-between gap-5 border transition-all duration-200 hover:-translate-y-1 ${
                        idx === 1
                          ? 'border-[#8652A8]/60 bg-[#1B1824]/95 shadow-[0_26px_54px_-20px_rgba(102,55,133,0.45)]'
                          : 'border-white/10 bg-white/[0.04] backdrop-blur-sm'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono-tech text-[11px] font-medium tracking-[0.12em]"
                            style={{ color: idx === 1 ? '#FFEC66' : '#B892D6' }}
                          >
                            {card.kicker}
                          </span>
                          {idx === 0 ? (
                            <Layers className="h-4 w-4 text-white/40" aria-hidden="true" />
                          ) : idx === 1 ? (
                            <Palette className="h-4 w-4 text-[#FFEC66]" aria-hidden="true" />
                          ) : (
                            <Sparkles className="h-4 w-4 text-white/40" aria-hidden="true" />
                          )}
                        </div>
                        <h3 className="text-xl font-bold leading-snug text-white">{card.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-white/75">{card.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEAT 03 · EXPERIENCIA EN DISTINTOS FRENTES + HERRAMIENTAS         */}
            {/* ================================================================= */}
            <section id="deck-beat-03" className="relative py-20 sm:py-24">
              <ThreadNode active={activeBeat === 2} />

              <div className="space-y-8">
                <div className="story-reveal space-y-2.5 max-w-3xl">
                  <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                    02 · CAPACIDADES Y PRODUCCIÓN
                  </p>
                  <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                    Experiencia diseñando para distintos frentes
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {SLIDE_03_FRONTS.map((item, idx) => (
                    <div
                      key={item.index}
                      className="story-reveal rounded-2xl border border-white/10 bg-white/[0.04] p-6 flex flex-col justify-between gap-5 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div className="space-y-3">
                        {/* Subtle Micro-Visual Header */}
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <span className="font-mono-tech text-xs font-semibold text-[#FFEC66]">
                            {item.index}
                          </span>
                          {idx === 0 ? (
                            <div className="flex gap-1" aria-hidden="true">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#663785]" />
                              <span className="h-2.5 w-2.5 rounded-full bg-[#FFEC66]" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                            </div>
                          ) : idx === 1 ? (
                            <span className="font-mono-tech text-[9px] text-white/50">
                              ATOMIC DESIGN
                            </span>
                          ) : (
                            <span className="font-mono-tech text-[9px] text-[#4EC97A]">
                              RESPONSIVE
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-extrabold text-white">{item.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-white/75">{item.body}</p>
                    </div>
                  ))}
                </div>

                {/* Highlighted Dark Tools Bar */}
                <div className="story-reveal rounded-2xl border border-[#8652A8]/40 bg-[#1B1824]/95 p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium tracking-[0.14em] text-[#FFEC66] shrink-0 whitespace-nowrap">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>HERRAMIENTAS</span>
                  </span>
                  <p className="font-mono-tech text-xs leading-relaxed text-white/85">
                    {SLIDE_03_TOOLS}
                  </p>
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEAT 04 · TRAYECTORIA EN LÍNEA DE TIEMPO INTERACTIVA              */}
            {/* ================================================================= */}
            <section id="deck-beat-04" className="relative py-20 sm:py-24">
              <ThreadNode active={activeBeat === 3} />

              <div className="space-y-8">
                <div className="story-reveal space-y-2.5 max-w-3xl">
                  <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                    03 · RECORRIDO PROFESIONAL · 2014–ACTUALIDAD
                  </p>
                  <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                    Lo que aporté en proyectos. Lo que me aportaron
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {SLIDE_04_TIMELINE.map((stage, idx) => {
                    const active = activeTimelineIdx === idx;
                    return (
                      <button
                        key={stage.period}
                        type="button"
                        onClick={() => setActiveTimelineIdx(idx)}
                        className={`story-reveal text-left rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer ${
                          active
                            ? 'bg-[#1B1824] border-[#FFEC66]/65 shadow-[0_22px_48px_-16px_rgba(102,55,133,0.48)] -translate-y-1'
                            : 'bg-white/[0.04] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <span
                            className="block font-mono-tech text-[11px] font-semibold tracking-[0.1em]"
                            style={{ color: active ? '#FFEC66' : '#B892D6' }}
                          >
                            {stage.period}
                          </span>
                          <h3 className="text-base font-extrabold leading-snug text-white">
                            {stage.company}
                          </h3>
                          <p className="text-xs leading-relaxed text-white/75">{stage.detail}</p>
                        </div>

                        <div className="pt-3 border-t border-white/10 text-[11px] leading-snug">
                          <span className="font-semibold text-[#FFEC66]">Aprendizaje: </span>
                          <span className="text-white/85">{stage.learning}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEAT 05 · PROCESO CON CANVAS EN VIVO                              */}
            {/* ================================================================= */}
            <section
              id="deck-beat-05"
              onMouseEnter={() => setProcessPaused(true)}
              onMouseLeave={() => setProcessPaused(false)}
              className="relative py-20 sm:py-24"
            >
              <ThreadNode active={activeBeat === 4} />

              <div className="space-y-8">
                <div className="story-reveal space-y-2.5 max-w-4xl">
                  <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                    04 · METODOLOGÍA DE TRABAJO
                  </p>
                  <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white">
                    No diseño al azar: escucho, ordeno y construyo sistemas que duran
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {SLIDE_05_STEPS.map((step, idx) => {
                      const active = activeProcessIdx === idx;
                      return (
                        <button
                          key={step.num}
                          type="button"
                          onClick={() => setActiveProcessIdx(idx)}
                          className={`story-reveal text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer space-y-2 ${
                            active
                              ? 'bg-[#1B1824] border-[#FFEC66]/65 shadow-[0_18px_40px_-14px_rgba(102,55,133,0.45)]'
                              : 'bg-white/[0.04] border-white/10 hover:border-white/25'
                          }`}
                        >
                          <h3
                            className="text-sm sm:text-base font-extrabold"
                            style={{ color: active ? '#FFEC66' : '#FFFFFF' }}
                          >
                            {step.title}
                          </h3>
                          <p className="text-xs leading-relaxed text-white/75">{step.body}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Micro-Animated Process Canvas */}
                  <div className="story-reveal lg:col-span-6">
                    <ProcessLiveMockup
                      activeStep={activeProcessIdx}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEATS 06–09 · SCROLLYTELLING STICKY: CASO DOCPATH                 */}
            {/* ================================================================= */}
            <section className="relative py-20 sm:py-28 border-t border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Scrolling Narrative Beats */}
                <div className="lg:col-span-5 space-y-20 lg:space-y-32">
                  {DOCPATH_BEATS.map((beat, idx) => {
                    const isCurrent = docpathStageIdx === idx;
                    return (
                      <div
                        key={beat.id}
                        id={beat.id}
                        className={`relative space-y-4 transition-opacity duration-300 ${
                          isCurrent ? 'opacity-100' : 'lg:opacity-55 hover:lg:opacity-90'
                        }`}
                      >
                        <ThreadNode active={activeBeat === beat.index} />
                        <p className="story-reveal font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[#FFEC66]">
                          {beat.eyebrow}
                        </p>
                        <h2 className="story-reveal section-heading text-2xl sm:text-3xl font-extrabold text-white leading-[1.14]">
                          {beat.title}
                        </h2>
                        <p className="story-reveal text-sm sm:text-[15px] leading-relaxed text-white/78">
                          {beat.body}
                        </p>
                        {beat.impact && (
                          <div className="story-reveal pt-1">
                            <ImpactHighlightCard text={beat.impact} />
                          </div>
                        )}

                        {/* Mobile-Only Inline Mockup (keeps exact cascade on phones) */}
                        <div className="lg:hidden pt-3">{beat.renderVisual()}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Sticky Stage: Morphs & Layers Mockups as you Scroll */}
                <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] tracking-[0.12em] text-white/55">
                      CASO 01 · DOCPATH ({formatNum(docpathStageIdx)} / 04)
                    </span>
                    <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
                      {DOCPATH_BEATS.map((beat, idx) => {
                        const active = docpathStageIdx === idx;
                        return (
                          <button
                            key={beat.id}
                            type="button"
                            onClick={() => {
                              setDocpathStageIdx(idx);
                              scrollToElementId(beat.id);
                            }}
                            className="rounded-lg px-2.5 py-1 font-mono-tech text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                            style={{
                              backgroundColor: active ? '#663785' : 'transparent',
                              color: active ? '#FFEC66' : 'rgba(255,255,255,0.65)',
                            }}
                          >
                            {beat.tab}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div key={activeDocpath.id} className="animate-prototype-enter">
                    {activeDocpath.renderVisual()}
                  </div>
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEATS 10–15 · SCROLLYTELLING STICKY: ZRSOC · NOGUERÓN · BLUNI     */}
            {/* ================================================================= */}
            <section className="relative py-20 sm:py-28 border-t border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Scrolling Narrative Beats */}
                <div className="lg:col-span-5 space-y-20 lg:space-y-32">
                  {ECOSYSTEM_BEATS.map((beat, idx) => {
                    const isCurrent = ecosystemStageIdx === idx;
                    return (
                      <div
                        key={beat.id}
                        id={beat.id}
                        className={`relative space-y-4 transition-opacity duration-300 ${
                          isCurrent ? 'opacity-100' : 'lg:opacity-55 hover:lg:opacity-90'
                        }`}
                      >
                        <ThreadNode active={activeBeat === beat.index} />
                        <p className="story-reveal font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[#FFEC66]">
                          {beat.eyebrow}
                        </p>
                        <h2 className="story-reveal section-heading text-2xl sm:text-3xl font-extrabold text-white leading-[1.14]">
                          {beat.title}
                        </h2>
                        <p className="story-reveal text-sm sm:text-[15px] leading-relaxed text-white/78">
                          {beat.body}
                        </p>
                        {beat.impact && (
                          <div className="story-reveal pt-1">
                            <ImpactHighlightCard text={beat.impact} />
                          </div>
                        )}

                        {/* Mobile-Only Inline Mockup */}
                        <div className="lg:hidden pt-3">{beat.renderVisual()}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Sticky Stage: Morphs smoothly across ZRSOC → Noguerón → Bluni */}
                <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] tracking-[0.12em] text-white/55">
                      CASOS 02–04 · ECOSISTEMA ({formatNum(ecosystemStageIdx)} / 06)
                    </span>
                    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
                      {ECOSYSTEM_BEATS.map((beat, idx) => {
                        const active = ecosystemStageIdx === idx;
                        return (
                          <button
                            key={beat.id}
                            type="button"
                            onClick={() => {
                              setEcosystemStageIdx(idx);
                              scrollToElementId(beat.id);
                            }}
                            className="rounded-lg px-2 py-1 font-mono-tech text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                            style={{
                              backgroundColor: active ? '#663785' : 'transparent',
                              color: active ? '#FFEC66' : 'rgba(255,255,255,0.65)',
                            }}
                          >
                            {beat.tab}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div key={activeEcosystem.id} className="animate-prototype-enter">
                    {activeEcosystem.renderVisual()}
                  </div>
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* BEAT 16 · CIERRE Y CONTACTO                                       */}
            {/* ================================================================= */}
            <section
              id="deck-beat-16"
              className="relative py-24 sm:py-32 border-t border-white/10"
            >
              <ThreadNode active={activeBeat === 15} />

              <div className="max-w-4xl space-y-8">
                <div className="story-reveal space-y-4">
                  <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#FFEC66]">
                    · ESPAÑA ·
                  </p>
                  <h2 className="display-headline text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
                    Gracias. Hablemos sobre tu proyecto
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-white/78 max-w-[60ch]">
                    Tengo disponibilidad inmediata y me adapto tanto a sumarme a un equipo (remoto,
                    híbrido o presencial en España) como a colaborar por proyectos cerrados.
                  </p>
                </div>

                {/* Primary Contact Buttons */}
                <div className="story-reveal flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#FFEC66] px-5 py-3.5 text-xs sm:text-sm font-bold text-[#141218] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                        <span>Copiado: {CONTACT_INFO.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{CONTACT_INFO.email}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#663785] px-5 py-3.5 text-xs sm:text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FFEC66]" aria-hidden="true" />
                    <span>WhatsApp · +34 672 959 785</span>
                    <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
                  </a>
                </div>

                {/* External Links & Scroll Top */}
                <div className="story-reveal pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 font-mono-tech text-xs text-white/75">
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('/')}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#FFEC66] cursor-pointer"
                    >
                      <span>ericknavarrete.com</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </button>
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#FFEC66]"
                    >
                      <span>LinkedIn (/in/enavarretediaz)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </a>
                    <a
                      href={CONTACT_INFO.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#FFEC66]"
                    >
                      <span>Behance (/enavarrete)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToBeat(0)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/14 bg-white/[0.05] px-4 py-2 font-mono-tech text-xs text-white/85 transition-colors hover:border-[#FFEC66]/55 hover:text-[#FFEC66] cursor-pointer"
                  >
                    <span>Volver al inicio</span>
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Bottom-Right Floating Chapter Stepper */}
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 pb-4 sm:px-8 sm:pb-5">
            <span className="hidden sm:inline font-mono-tech text-[11px] text-white/45">
              {currentMeta.block} · {formatNum(activeBeat)} / {TOTAL_CHAPTERS}
            </span>

            <div className="pointer-events-auto ml-auto flex items-center gap-1.5 rounded-xl border border-white/14 bg-[#181620]/88 p-1 shadow-xl backdrop-blur-md">
              <button
                type="button"
                onClick={() => scrollToBeat(activeBeat - 1)}
                disabled={activeBeat === 0}
                aria-label="Bloque anterior"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-mono-tech text-xs font-medium text-white transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-default"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToBeat(activeBeat + 1)}
                disabled={activeBeat === TOTAL_CHAPTERS - 1}
                aria-label="Siguiente bloque"
                className="inline-flex items-center gap-1 rounded-lg bg-[#663785] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#FFEC66] transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-default"
              >
                <span>Siguiente</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* FULL 16-PAGE 16:9 HORIZONTAL PDF EXPORT (PRINT ONLY)              */}
      {/* ================================================================= */}
      <div className="hidden print:block">
        {DECK_SLIDES_META.map((slideMeta, idx) => (
          <section
            key={slideMeta.number}
            className="deck-print-slide relative flex flex-col justify-between p-10 bg-[#141218] text-white"
          >
            <div className="flex-1 flex flex-col justify-center">
              {idx === 0 && (
                <div className="space-y-6">
                  <p className="font-mono-tech text-xs tracking-[0.16em] text-[#FFEC66]">
                    ESPAÑA · 2026 · Erick Navarrete — Deck - Portfolio
                  </p>
                  <h1 className="display-headline text-5xl font-extrabold">
                    Diseñador de Marca, Web &amp; UI/UX
                  </h1>
                  <p className="text-lg text-white/80 max-w-[60ch]">
                    Diseñé para SaaS, Startups, Compañías, Gobiernos y ONG’s. Combino más de 10 años
                    de oficio en diseño con el uso diario de IA para trabajar rápido sin perder
                    criterio.
                  </p>
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                      <p className="text-2xl font-extrabold">+10 Años</p>
                      <p className="text-xs text-white/70">Diseñando para distintos proyectos</p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                      <p className="text-2xl font-extrabold">+30 Proyectos</p>
                      <p className="text-xs text-white/70">
                        En SaaS, Startups y Marcas corporativas
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                      <p className="text-2xl font-extrabold text-[#FFEC66]">IA + Criterio</p>
                      <p className="text-xs text-white/70">Potencio mi trabajo con la IA</p>
                    </div>
                  </div>
                </div>
              )}

              {idx === 1 && (
                <div className="space-y-6">
                  <p className="font-mono-tech text-xs text-[#FFEC66]">
                    Erick Navarrete – Diseñador de Marca, Web &amp; UX/UI
                  </p>
                  <h2 className="text-4xl font-extrabold">
                    ¿Qué aporto cuando me sumo a un equipo?
                  </h2>
                  <div className="grid grid-cols-3 gap-5">
                    {SLIDE_02_CARDS.map((c) => (
                      <div
                        key={c.kicker}
                        className="rounded-2xl border border-white/15 bg-[#1B1824] p-5 space-y-2"
                      >
                        <p className="font-mono-tech text-[10px] text-[#FFEC66]">{c.kicker}</p>
                        <h3 className="text-lg font-bold">{c.title}</h3>
                        <p className="text-xs text-white/80 leading-relaxed">{c.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {idx === 2 && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-extrabold">
                    Experiencia diseñando para distintos frentes
                  </h2>
                  <div className="grid grid-cols-3 gap-5">
                    {SLIDE_03_FRONTS.map((f) => (
                      <div
                        key={f.index}
                        className="rounded-2xl border border-white/15 bg-[#1B1824] p-5 space-y-2"
                      >
                        <span className="font-mono-tech text-xs text-[#FFEC66]">{f.index}</span>
                        <h3 className="text-xl font-bold">{f.title}</h3>
                        <p className="text-xs text-white/80 leading-relaxed">{f.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-white/15 bg-[#1B1824] p-4 font-mono-tech text-xs text-white/85">
                    <span className="text-[#FFEC66] mr-2">● HERRAMIENTAS:</span>
                    {SLIDE_03_TOOLS}
                  </div>
                </div>
              )}

              {idx === 3 && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-extrabold">
                    Lo que aporté en proyectos. Lo que me aportaron
                  </h2>
                  <div className="grid grid-cols-4 gap-4">
                    {SLIDE_04_TIMELINE.map((st) => (
                      <div
                        key={st.period}
                        className="rounded-2xl border border-white/15 bg-[#1B1824] p-4 space-y-2"
                      >
                        <span className="font-mono-tech text-[10px] text-[#FFEC66]">
                          {st.period}
                        </span>
                        <h3 className="text-sm font-bold">{st.company}</h3>
                        <p className="text-xs text-white/75">{st.detail}</p>
                        <p className="text-[11px] text-[#FFEC66] pt-2 border-t border-white/10">
                          {st.learning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {idx === 4 && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-extrabold">
                    No diseño al azar: escucho, ordeno y construyo sistemas que duran
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {SLIDE_05_STEPS.map((st) => (
                      <div
                        key={st.num}
                        className="rounded-2xl border border-white/15 bg-[#1B1824] p-5 space-y-2"
                      >
                        <h3 className="text-base font-bold text-[#FFEC66]">{st.title}</h3>
                        <p className="text-xs text-white/80 leading-relaxed">{st.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {idx >= 5 && idx <= 8 && (
                <div className="grid grid-cols-12 gap-8 items-center">
                  <div className="col-span-5 space-y-4">
                    <p className="font-mono-tech text-[11px] text-[#FFEC66]">
                      {DOCPATH_BEATS[idx - 5].eyebrow}
                    </p>
                    <h2 className="text-3xl font-extrabold">{DOCPATH_BEATS[idx - 5].title}</h2>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {DOCPATH_BEATS[idx - 5].body}
                    </p>
                    {DOCPATH_BEATS[idx - 5].impact && (
                      <ImpactHighlightCard text={DOCPATH_BEATS[idx - 5].impact!} />
                    )}
                  </div>
                  <div className="col-span-7">{DOCPATH_BEATS[idx - 5].renderVisual()}</div>
                </div>
              )}

              {idx >= 9 && idx <= 14 && (
                <div className="grid grid-cols-12 gap-8 items-center">
                  <div className="col-span-5 space-y-4">
                    <p className="font-mono-tech text-[11px] text-[#FFEC66]">
                      {ECOSYSTEM_BEATS[idx - 9].eyebrow}
                    </p>
                    <h2 className="text-3xl font-extrabold">{ECOSYSTEM_BEATS[idx - 9].title}</h2>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {ECOSYSTEM_BEATS[idx - 9].body}
                    </p>
                    {ECOSYSTEM_BEATS[idx - 9].impact && (
                      <ImpactHighlightCard text={ECOSYSTEM_BEATS[idx - 9].impact!} />
                    )}
                  </div>
                  <div className="col-span-7">{ECOSYSTEM_BEATS[idx - 9].renderVisual()}</div>
                </div>
              )}

              {idx === 15 && (
                <div className="space-y-6 max-w-3xl">
                  <p className="font-mono-tech text-xs text-[#FFEC66]">· ESPAÑA ·</p>
                  <h2 className="display-headline text-5xl font-extrabold">
                    Gracias. Hablemos sobre tu proyecto
                  </h2>
                  <p className="text-lg text-white/80">
                    Tengo disponibilidad inmediata y me adapto tanto a sumarme a un equipo (remoto,
                    híbrido o presencial en España) como a colaborar por proyectos cerrados.
                  </p>
                  <p className="font-mono-tech text-sm text-[#FFEC66]">
                    {CONTACT_INFO.email} · WhatsApp +34 672 959 785 · ericknavarrete.com
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] text-white/50">
              <span>ericknavarrete.com · Deck - Portfolio 2026</span>
              <span>
                {slideMeta.number} / {TOTAL_CHAPTERS}
              </span>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
