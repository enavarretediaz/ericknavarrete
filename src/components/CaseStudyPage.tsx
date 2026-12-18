import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { Lang, Theme } from '../data/portfolioData';
import type { AppRoute, CaseStudyCopy } from '../data/internalPagesData';
import { InteractiveDepthCard } from './InteractiveDepthCard';
import { InternalHeroBackdrop } from './InternalHeroBackdrop';
import { CaseShowcaseMockup } from './CaseShowcaseMockup';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyPageProps {
  lang?: Lang;
  theme: Theme;
  data: CaseStudyCopy;
  reducedMotion: boolean;
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
}

const DOCPATH_STATES = ['Default', 'Hover', 'Focus', 'Disabled'] as const;
const LATAM_HUBS = [
  { code: 'BR', name: 'Brasil', pos: 'top-6 left-8' },
  { code: 'CL', name: 'Chile', pos: 'bottom-10 left-6' },
  { code: 'AR', name: 'Argentina', pos: 'bottom-6 right-10' },
  { code: 'CO', name: 'Colombia', pos: 'top-8 right-10' },
  { code: 'MX', name: 'México', pos: 'top-1/2 -translate-y-1/2 right-4' },
];
const ZRSOC_ATOM_LEVELS = ['Átomos', 'Moléculas', 'Organismos'] as const;
const ZRSOC_FORMATS = ['16:9 YouTube', '1:1 Feed', '9:16 Reel'] as const;

export function CaseStudyPage({
  lang = 'es',
  theme,
  data,
  reducedMotion,
  onNavigateRoute,
}: CaseStudyPageProps) {
  const isDarkTheme = theme === 'dark';
  const [activePillar, setActivePillar] = useState(0);
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  // Interactive decorative widget states
  const [uiStateIdx, setUiStateIdx] = useState(0);
  const [activeLatamIdx, setActiveLatamIdx] = useState(0);
  const [aiLayerIdx, setAiLayerIdx] = useState(1);
  const [atomIdx, setAtomIdx] = useState(1);
  const [gridColumns, setGridColumns] = useState<12 | 4>(12);
  const [formatIdx, setFormatIdx] = useState(0);
  const [stageRipple, setStageRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const [pillarsPaused, setPillarsPaused] = useState(false);

  const pageRef = useRef<HTMLElement | null>(null);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);
  const lastManualAtRef = useRef<number>(0);

  const isDocpath = data.slug === '/caso-docpath';

  useEffect(() => {
    setActivePillar(0);
    setUiStateIdx(0);
    setActiveLatamIdx(0);
    setAiLayerIdx(0);
    setAtomIdx(0);
    setGridColumns(12);
    setFormatIdx(0);
  }, [data.slug]);

  // Auto-loop through every pillar prototype and all of its interactive sub-states
  useEffect(() => {
    if (reducedMotion || pillarsPaused) return;

    const now = Date.now();
    const cooldownLeft = Math.max(0, 4600 - (now - lastManualAtRef.current));
    const delay = Math.max(1850, cooldownLeft);

    const timer = window.setTimeout(() => {
      if (isDocpath) {
        if (activePillar === 0) {
          if (uiStateIdx < DOCPATH_STATES.length - 1) {
            setUiStateIdx((s) => s + 1);
          } else {
            setActivePillar(1);
            setActiveLatamIdx(0);
          }
        } else if (activePillar === 1) {
          if (activeLatamIdx < LATAM_HUBS.length - 1) {
            setActiveLatamIdx((i) => i + 1);
          } else {
            setActivePillar(2);
            setAiLayerIdx(0);
          }
        } else {
          if (aiLayerIdx < 2) {
            setAiLayerIdx((i) => i + 1);
          } else {
            setActivePillar(0);
            setUiStateIdx(0);
          }
        }
      } else {
        if (activePillar === 0) {
          if (atomIdx < ZRSOC_ATOM_LEVELS.length - 1) {
            setAtomIdx((a) => a + 1);
          } else {
            setActivePillar(1);
            setGridColumns(12);
          }
        } else if (activePillar === 1) {
          if (gridColumns === 12) {
            setGridColumns(4);
          } else {
            setActivePillar(2);
            setFormatIdx(0);
          }
        } else {
          if (formatIdx < ZRSOC_FORMATS.length - 1) {
            setFormatIdx((f) => f + 1);
          } else {
            setActivePillar(0);
            setAtomIdx(0);
          }
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    reducedMotion,
    pillarsPaused,
    isDocpath,
    activePillar,
    uiStateIdx,
    activeLatamIdx,
    aiLayerIdx,
    atomIdx,
    gridColumns,
    formatIdx,
  ]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-hero-stagger',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.case-hero-media',
        { opacity: 0, scale: 0.96, y: 26 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.85,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.case-context-block',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.case-context-section',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.case-pillar-row',
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.62,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.case-pillars-section',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.case-impact-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.case-impact-strip',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.case-cta-band',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.case-cta-band',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [data.slug, reducedMotion]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !heroVisualRef.current) return;
    const rect = heroVisualRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHeroTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleStageRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setStageRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now(),
    });
  };

  const currentUiState = DOCPATH_STATES[uiStateIdx];

  return (
    <article ref={pageRef} className="pb-24 sm:pb-28">
      {/* HERO UNIFICADO DE CASO DE ESTUDIO */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[78svh] flex flex-col justify-center">
        <InternalHeroBackdrop theme={theme} reducedMotion={reducedMotion} />

        <div className="relative z-10 mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-10">
          {/* Top Breadcrumb Navigation */}
          <div className="case-hero-stagger flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className={`group depth-subsurface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
                isDarkTheme ? 'border-white/10' : 'border-black/10'
              }`}
              style={{ color: 'var(--text-primary)' }}
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{data.backHome}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateRoute(data.otherCaseRoute)}
              className="group inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:text-[var(--accent-secondary)] cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>{data.otherCaseLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Hero Block 12-Col Asymmetric Split */}
          <header
            data-scroll-focus="exit-only"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6">
              <p
                className="case-hero-stagger font-mono-tech text-xs font-medium tracking-[0.14em] mb-5"
                style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}
              >
                {data.eyebrow}
              </p>

              <h1
                className="case-hero-stagger display-headline text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-extrabold mb-6 max-w-[18ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.h1}
              </h1>

              <p
                className="case-hero-stagger text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.subtitle}
              </p>

              {/* Ordered Unboxed Metadata Footer Strip */}
              <div
                className="case-hero-stagger grid grid-cols-2 gap-x-6 gap-y-3 pt-6 font-mono-tech text-xs"
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                {data.metaChips.map((chip, idx) => (
                  <div key={chip} className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          idx === 0
                            ? isDarkTheme
                              ? '#FFEC66'
                              : '#663785'
                            : 'var(--accent)',
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className="truncate"
                      style={{ color: idx === 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                    >
                      {chip}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Case Mockup Stage */}
            <div className="lg:col-span-6 tilt-stage case-hero-media relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[36px] blur-3xl"
                style={{
                  opacity: isDarkTheme ? 0.34 : 0.18,
                  background: isDocpath
                    ? 'radial-gradient(circle at 60% 40%, #8652A8 0%, #663785 45%, transparent 72%)'
                    : 'radial-gradient(circle at 60% 40%, #245C96 0%, #F4D58D 45%, transparent 72%)',
                }}
              />

              <div
                ref={heroVisualRef}
                onPointerMove={handleHeroPointerMove}
                onPointerLeave={() =>
                  setHeroTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
                }
                className="tilt-card relative"
                style={{
                  transform: reducedMotion
                    ? 'none'
                    : `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                }}
              >
                <CaseShowcaseMockup
                  variant={isDocpath ? 'docpath' : 'zrsoc'}
                  lang={lang}
                  theme={theme}
                  reducedMotion={reducedMotion}
                  mode="hero"
                />
                <div
                  className="mt-3 flex items-center justify-between gap-3 px-1 font-mono-tech text-[11px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span className="truncate">{data.heroImageAlt}</span>
                  <span
                    className="shrink-0"
                    style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}
                  >
                    {data.metaChips[1]}
                  </span>
                </div>
              </div>
            </div>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
        {/* 01 Contexto & 02 El Reto — Open Editorial Split (Zero Cards) */}
        <section
          data-scroll-focus="exit-only"
          className="case-context-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 py-14 sm:py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="case-context-block lg:col-span-6">
            <p
              className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
              style={{ color: 'var(--accent-secondary)' }}
            >
              01 · {data.contextTitle.toUpperCase()}
            </p>
            <h2
              className="section-heading text-2xl sm:text-3xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {data.contextTitle}
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {data.contextText}
            </p>
          </div>

          <div
            className="case-context-block lg:col-span-6 lg:pl-10"
            style={{ borderLeft: '1px solid var(--border-hairline)' }}
          >
            <div className="flex items-center justify-between mb-3">
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em]"
                style={{ color: 'var(--accent-secondary)' }}
              >
                02 · {data.challengeTitle.toUpperCase()}
              </p>
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${reducedMotion ? '' : 'animate-pulse'}`}
                style={{ backgroundColor: 'var(--accent-secondary)' }}
              />
            </div>
            <h2
              className="section-heading text-2xl sm:text-3xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {data.challengeTitle}
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {data.challengeText}
            </p>
          </div>
        </section>

        {/* 03 Qué Hice — Interactive Open Index + Live Interactive Stage (Zero Cards) */}
        <section
          className="case-pillars-section py-14 sm:py-18"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div
            data-scroll-focus="exit-only"
            className="flex flex-wrap items-end justify-between gap-4 mb-12"
          >
            <div>
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
                style={{ color: 'var(--accent-secondary)' }}
              >
                03 · EJECUCIÓN Y SISTEMA
              </p>
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.whatIDidTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 rounded-full p-1 depth-subsurface">
              {data.whatIDidItems.map((item, idx) => {
                const active = activePillar === idx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => {
                      lastManualAtRef.current = Date.now();
                      setActivePillar(idx);
                    }}
                    className="rounded-full px-3.5 py-1 font-mono-tech text-xs transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? '#FFEC66' : 'var(--text-secondary)',
                    }}
                  >
                    {item.index}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            onMouseEnter={() => setPillarsPaused(true)}
            onMouseLeave={() => setPillarsPaused(false)}
          >
            {/* Left Open Interactive Rows (Zero Cards) */}
            <div data-scroll-focus="exit-only" className="lg:col-span-6 space-y-2">
              {data.whatIDidItems.map((item, idx) => {
                const active = activePillar === idx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => {
                      lastManualAtRef.current = Date.now();
                      setActivePillar(idx);
                    }}
                    onMouseEnter={() => setActivePillar(idx)}
                    className="case-pillar-row group w-full text-left py-6 transition-all duration-300 cursor-pointer"
                    style={{
                      borderBottom: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <div className="flex items-baseline gap-4">
                        <span
                          className="font-mono-tech text-sm font-bold transition-colors duration-200"
                          style={{
                            color: active ? 'var(--accent-secondary)' : 'var(--text-muted)',
                          }}
                        >
                          {item.index}
                        </span>
                        <h3
                          className="text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-200"
                          style={{
                            color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                          }}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <Layers
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          active && !reducedMotion ? 'scale-110 rotate-6' : ''
                        }`}
                        style={{
                          color: active ? 'var(--accent-secondary)' : 'var(--text-muted)',
                        }}
                        aria-hidden="true"
                      />
                    </div>

                    <p
                      className="text-sm leading-relaxed pl-8 sm:pl-9 mb-3 transition-opacity duration-200"
                      style={{
                        color: 'var(--text-secondary)',
                        opacity: active ? 1 : 0.72,
                      }}
                    >
                      {item.description}
                    </p>

                    <div
                      className="pl-8 sm:pl-9 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-[11px]"
                      style={{ color: active ? 'var(--accent-secondary)' : 'var(--text-muted)' }}
                    >
                      {item.tags.map((tag, tIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2.5">
                          <span>{tag}</span>
                          {tIdx < item.tags.length - 1 && <span aria-hidden="true">·</span>}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Decorative Visual Playground (Open Floating Space) */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div
                onClick={handleStageRipple}
                className="relative h-[360px] sm:h-[390px] w-full flex items-center justify-center overflow-hidden rounded-[28px] select-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(134, 82, 168, 0.16) 0%, transparent 72%)',
                }}
              >
                {/* Decorative Rotating Orbit Ring */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-72 w-72 rounded-full border border-dashed opacity-25 ${
                    reducedMotion ? '' : 'animate-orbit-slow'
                  }`}
                  style={{ borderColor: 'var(--accent-secondary)' }}
                />

                {/* Click Ripple */}
                {stageRipple && !reducedMotion && (
                  <span
                    key={stageRipple.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute z-30 h-8 w-8 rounded-full border-2 border-[#FFEC66]/70 animate-ripple-ping"
                    style={{ left: stageRipple.x, top: stageRipple.y }}
                  />
                )}

                {isDocpath ? (
                  <>
                    {/* DOCPATH PILLAR 01: Interactive Figma Component States */}
                    {activePillar === 0 && (
                      <div
                        key="docpath-p0"
                        className="relative z-10 flex flex-col items-center gap-6 px-6 text-center animate-prototype-enter"
                      >
                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                          {DOCPATH_STATES.map((st, idx) => (
                            <button
                              key={st}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                lastManualAtRef.current = Date.now();
                                setUiStateIdx(idx);
                              }}
                              className="rounded-full px-3 py-1 font-mono-tech text-[11px] transition-colors cursor-pointer"
                              style={{
                                backgroundColor:
                                  uiStateIdx === idx ? 'var(--accent)' : 'var(--surface)',
                                color:
                                  uiStateIdx === idx ? '#FFEC66' : 'var(--text-secondary)',
                              }}
                            >
                              {st}
                            </button>
                          ))}
                        </div>

                        <div
                          className={`flex items-center gap-4 rounded-2xl px-7 py-5 transition-all duration-300 ${
                            reducedMotion ? '' : 'animate-float-gentle'
                          }`}
                          style={{
                            backgroundColor: 'var(--surface-elevated)',
                            boxShadow: 'var(--shadow-card-lg)',
                          }}
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUiStateIdx((s) => (s + 1) % DOCPATH_STATES.length);
                            }}
                            className="rounded-lg px-5 py-2.5 text-xs font-bold transition-all duration-200 cursor-pointer"
                            style={{
                              backgroundColor:
                                currentUiState === 'Disabled'
                                  ? 'rgba(255,255,255,0.08)'
                                  : currentUiState === 'Hover'
                                    ? '#9A66BD'
                                    : '#8652A8',
                              color:
                                currentUiState === 'Disabled' ? 'rgba(255,255,255,0.35)' : '#FFFFFF',
                              boxShadow:
                                currentUiState === 'Focus'
                                  ? '0 0 0 3px #FFEC66'
                                  : currentUiState === 'Hover'
                                    ? '0 14px 28px -8px rgba(134,82,168,0.85)'
                                    : 'none',
                              transform:
                                currentUiState === 'Hover' && !reducedMotion
                                  ? 'translateY(-2px)'
                                  : 'none',
                            }}
                          >
                            DocPath CTA · {currentUiState}
                          </button>

                          <div className="flex gap-1.5">
                            <span className="h-6 w-6 rounded-md bg-[#8652A8]" />
                            <span className="h-6 w-6 rounded-md bg-[#FFEC66]" />
                          </div>
                        </div>

                        <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          Click en los estados para previsualizar el Design System
                        </p>
                      </div>
                    )}

                    {/* DOCPATH PILLAR 02: Interactive LATAM HubSpot Constellation */}
                    {activePillar === 1 && (
                      <div
                        key="docpath-p1"
                        className="relative z-10 h-full w-full flex items-center justify-center animate-prototype-enter"
                      >
                        {LATAM_HUBS.map((hub, idx) => {
                          const selected = activeLatamIdx === idx;
                          return (
                            <button
                              key={hub.code}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                lastManualAtRef.current = Date.now();
                                setActiveLatamIdx(idx);
                              }}
                              className={`absolute ${hub.pos} rounded-full px-3.5 py-2 font-mono-tech text-xs font-bold transition-all duration-300 cursor-pointer`}
                              style={{
                                backgroundColor: selected ? '#FFEC66' : 'var(--surface)',
                                color: selected ? '#212121' : 'var(--text-primary)',
                                boxShadow: selected
                                  ? '0 0 28px rgba(255,236,102,0.55)'
                                  : 'var(--shadow-card)',
                                transform: selected && !reducedMotion ? 'scale(1.14)' : 'scale(1)',
                              }}
                            >
                              {hub.code} · {hub.name}
                            </button>
                          );
                        })}

                        <div
                          className={`flex h-28 w-28 flex-col items-center justify-center rounded-full text-center ${
                            reducedMotion ? '' : 'animate-float-gentle'
                          }`}
                          style={{
                            background: 'linear-gradient(135deg, var(--accent) 0%, #4E2769 100%)',
                            boxShadow: '0 22px 48px -10px rgba(102,55,133,0.75)',
                          }}
                        >
                          <span className="font-mono-tech text-[10px] text-[#FFEC66]">HUBSPOT</span>
                          <span className="text-lg font-extrabold text-white">5 Deals</span>
                        </div>
                      </div>
                    )}

                    {/* DOCPATH PILLAR 03: Interactive AI Visual Pipeline */}
                    {activePillar === 2 && (
                      <div
                        key="docpath-p2"
                        className="relative z-10 flex flex-col items-center gap-5 px-6 animate-prototype-enter"
                      >
                        <div className="relative flex items-center justify-center h-44 w-72">
                          {['Gemini Concept', 'Leonardo AI', 'Envato Brand Polish'].map(
                            (label, idx) => {
                              const active = aiLayerIdx === idx;
                              return (
                                <button
                                  key={label}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    lastManualAtRef.current = Date.now();
                                    setAiLayerIdx(idx);
                                  }}
                                  className="absolute w-52 rounded-xl px-4 py-3.5 text-left font-mono-tech text-xs font-semibold transition-all duration-300 cursor-pointer"
                                  style={{
                                    backgroundColor: active
                                      ? 'var(--accent)'
                                      : 'var(--surface-elevated)',
                                    color: active ? '#FFEC66' : 'var(--text-primary)',
                                    boxShadow: 'var(--shadow-card-lg)',
                                    transform: `translate(${(idx - 1) * 18}px, ${
                                      (idx - 1) * 26
                                    }px) rotate(${(idx - 1) * 3}deg) scale(${
                                      active ? 1.07 : 0.96
                                    })`,
                                    zIndex: active ? 25 : 10 + idx,
                                  }}
                                >
                                  <div className="flex items-center justify-between">
                                    <span>0{idx + 1} · {label}</span>
                                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                                  </div>
                                </button>
                              );
                            }
                          )}
                        </div>
                        <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          Click en las capas para alternar el flujo visual con IA
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {/* ZRSOC PILLAR 01: Interactive Atomic Design Explorer */}
                    {activePillar === 0 && (
                      <div
                        key="zrsoc-p0"
                        className="relative z-10 flex flex-col items-center gap-5 px-6 text-center animate-prototype-enter"
                      >
                        <div className="flex items-center gap-1.5">
                          {ZRSOC_ATOM_LEVELS.map((lvl, idx) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                lastManualAtRef.current = Date.now();
                                setAtomIdx(idx);
                              }}
                              className="rounded-full px-3.5 py-1 font-mono-tech text-[11px] transition-colors cursor-pointer"
                              style={{
                                backgroundColor:
                                  atomIdx === idx ? 'var(--accent)' : 'var(--surface)',
                                color: atomIdx === idx ? '#FFEC66' : 'var(--text-secondary)',
                              }}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>

                        <div
                          className={`rounded-2xl p-6 transition-all duration-300 ${
                            reducedMotion ? '' : 'animate-float-gentle'
                          }`}
                          style={{
                            backgroundColor: 'var(--surface-elevated)',
                            boxShadow: 'var(--shadow-card-lg)',
                          }}
                        >
                          {atomIdx === 0 && (
                            <div className="flex items-center gap-3">
                              <span
                                className="h-8 w-8 rounded-full"
                                style={{ backgroundColor: 'var(--accent-secondary)' }}
                              />
                              <span className="h-8 w-20 rounded-lg bg-[#8652A8]" />
                              <span
                                className="font-mono-tech text-xs"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                Aa · Tokens
                              </span>
                            </div>
                          )}
                          {atomIdx === 1 && (
                            <div className="w-52 space-y-2.5 text-left">
                              <div
                                className="h-2.5 w-24 rounded"
                                style={{ backgroundColor: 'var(--accent-secondary)' }}
                              />
                              <div
                                className="h-2 w-44 rounded"
                                style={{ backgroundColor: 'var(--text-muted)' }}
                              />
                              <div className="h-7 w-28 rounded-md bg-[#8652A8]" />
                            </div>
                          )}
                          {atomIdx === 2 && (
                            <div className="grid grid-cols-3 gap-2 w-56">
                              <div className="col-span-3 h-5 rounded bg-[#8652A8]/80" />
                              <div
                                className="h-12 rounded"
                                style={{ backgroundColor: 'var(--border-hairline)' }}
                              />
                              <div
                                className="h-12 rounded"
                                style={{ backgroundColor: 'var(--border-hairline)' }}
                              />
                              <div
                                className="h-12 rounded"
                                style={{ backgroundColor: 'var(--accent-secondary-soft)' }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* ZRSOC PILLAR 02: Interactive Grid & Layout Harmony */}
                    {activePillar === 1 && (
                      <div
                        key="zrsoc-p1"
                        className="relative z-10 flex flex-col items-center gap-5 px-6 animate-prototype-enter"
                      >
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              lastManualAtRef.current = Date.now();
                              setGridColumns(12);
                            }}
                            className="rounded-full px-3 py-1 font-mono-tech text-[11px] cursor-pointer"
                            style={{
                              backgroundColor:
                                gridColumns === 12 ? 'var(--accent)' : 'var(--surface)',
                              color: gridColumns === 12 ? '#FFEC66' : 'var(--text-secondary)',
                            }}
                          >
                            12 Col Desktop
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              lastManualAtRef.current = Date.now();
                              setGridColumns(4);
                            }}
                            className="rounded-full px-3 py-1 font-mono-tech text-[11px] cursor-pointer"
                            style={{
                              backgroundColor:
                                gridColumns === 4 ? 'var(--accent)' : 'var(--surface)',
                              color: gridColumns === 4 ? '#FFEC66' : 'var(--text-secondary)',
                            }}
                          >
                            4 Col Mobile
                          </button>
                        </div>

                        <div
                          className={`grid gap-1.5 rounded-2xl p-4 transition-all duration-300 ${
                            gridColumns === 12 ? 'w-64 grid-cols-6' : 'w-40 grid-cols-4'
                          }`}
                          style={{
                            backgroundColor: 'var(--surface-elevated)',
                            boxShadow: 'var(--shadow-card-lg)',
                          }}
                        >
                          {Array.from({ length: gridColumns === 12 ? 12 : 8 }).map((_, i) => (
                            <div
                              key={i}
                              className="h-8 rounded transition-colors duration-300"
                              style={{
                                backgroundColor:
                                  i % 3 === 0 ? 'rgba(134,82,168,0.55)' : 'rgba(255,236,102,0.18)',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* ZRSOC PILLAR 03: Interactive YouTube & Social Format Composer */}
                    {activePillar === 2 && (
                      <div
                        key="zrsoc-p2"
                        className="relative z-10 flex flex-col items-center gap-5 px-6 animate-prototype-enter"
                      >
                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                          {ZRSOC_FORMATS.map((fmt, idx) => (
                            <button
                              key={fmt}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                lastManualAtRef.current = Date.now();
                                setFormatIdx(idx);
                              }}
                              className="rounded-full px-3 py-1 font-mono-tech text-[11px] cursor-pointer"
                              style={{
                                backgroundColor:
                                  formatIdx === idx ? 'var(--accent)' : 'var(--surface)',
                                color: formatIdx === idx ? '#FFEC66' : 'var(--text-secondary)',
                              }}
                            >
                              {fmt}
                            </button>
                          ))}
                        </div>

                        <div
                          className="flex items-center justify-center rounded-2xl p-4 transition-all duration-300"
                          style={{
                            width: formatIdx === 0 ? '240px' : formatIdx === 1 ? '170px' : '128px',
                            height: formatIdx === 0 ? '140px' : formatIdx === 1 ? '170px' : '195px',
                            background: 'linear-gradient(135deg, var(--accent) 0%, #312042 100%)',
                            boxShadow: 'var(--shadow-card-lg)',
                          }}
                        >
                          <span className="font-mono-tech text-xs font-bold text-[#FFEC66]">
                            {ZRSOC_FORMATS[formatIdx]}
                          </span>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* Animated Designing Cursor ("Erick N.") */}
                {!reducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 z-20 animate-cursor-design"
                  >
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M3 2L17 9.5L10.5 11.5L8 18L3 2Z"
                        fill="#FFEC66"
                        stroke="#212121"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      className="ml-3 -mt-1 inline-block rounded px-1.5 py-0.5 font-mono-tech text-[9px] font-bold"
                      style={{ backgroundColor: '#663785', color: '#FFFFFF' }}
                    >
                      Erick N.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 04 Impacto y Resultados — Open Architectural Metric Strip (Zero Cards) */}
        <section
          data-scroll-focus="exit-only"
          className="case-impact-strip py-14 sm:py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <p
            className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
            style={{ color: 'var(--accent-secondary)' }}
          >
            04 · RESULTADOS
          </p>
          <h2
            className="section-heading text-2xl sm:text-4xl font-bold mb-10"
            style={{ color: 'var(--text-primary)' }}
          >
            {data.impactTitle}
          </h2>

          <div
            className={`grid grid-cols-1 gap-8 ${
              data.impactItems.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
            }`}
          >
            {data.impactItems.map((metric) => (
              <div
                key={metric.label}
                className="case-impact-item pt-5"
                style={{ borderTop: '1px solid var(--border-strong)' }}
              >
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-wider block mb-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {metric.label}
                </span>
                <p
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  {metric.value}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Final — Interactive Depth Card with Hover Glow & Micro-Animations */}
        <section data-scroll-focus="exit-only" className="pt-8">
          <InteractiveDepthCard
            reducedMotion={reducedMotion}
            className="case-cta-band p-8 sm:p-12 lg:p-14"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full opacity-25 blur-3xl transition-transform duration-500 group-hover:scale-110 ${
                reducedMotion ? '' : 'animate-float-gentle'
              }`}
              style={{ backgroundColor: 'var(--accent)' }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <h2
                  className="section-heading text-2xl sm:text-4xl font-bold mb-4 max-w-[24ch]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.ctaTitle}
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed max-w-[54ch]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.ctaSubtitle}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/contacto')}
                  className="group/btn inline-flex w-full sm:w-auto lg:w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <span>{data.ctaPrimary}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateRoute('/trayectoria')}
                  className="group/btn depth-subsurface inline-flex w-full sm:w-auto lg:w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{data.ctaSecondary}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </InteractiveDepthCard>
        </section>
      </div>
    </article>
  );
}
