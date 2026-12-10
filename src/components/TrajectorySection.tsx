import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PortfolioCopy } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface TrajectorySectionProps {
  copy: PortfolioCopy['trajectory'];
  fullTrajectoryLabel: string;
  reducedMotion: boolean;
  onOpenFullTrajectory: () => void;
}

const GLYPHS = ['Aa', 'ƎR', 'Grid'];

export function TrajectorySection({
  copy,
  fullTrajectoryLabel,
  reducedMotion,
  onOpenFullTrajectory,
}: TrajectorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeStep, setActiveStep] = useState(0);
  const [glyphIdx, setGlyphIdx] = useState(0);
  const [activeLayer, setActiveLayer] = useState(1);
  const [selectedArtboard, setSelectedArtboard] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [clickRipple, setClickRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const progressLine = progressLineRef.current;
    if (!section || !progressLine || reducedMotion) return;

    const steps = stepRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (steps.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );

      steps.forEach((stepEl, idx) => {
        gsap.fromTo(
          stepEl,
          { opacity: 0.22, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stepEl,
              start: 'top 74%',
              end: 'bottom 45%',
              onEnter: () => setActiveStep(idx),
              onEnterBack: () => setActiveStep(idx),
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Auto-cycle interactive stage specimens in a loop when not hovered
  useEffect(() => {
    if (reducedMotion || stagePaused) return;
    const id = window.setInterval(() => {
      if (activeStep === 0) {
        setGlyphIdx((g) => (g + 1) % GLYPHS.length);
      } else if (activeStep === 1) {
        setActiveLayer((l) => (l + 1) % 3);
      } else if (activeStep === 2) {
        setSelectedArtboard((a) => (a + 1) % 3);
      }
    }, 2300);
    return () => window.clearInterval(id);
  }, [reducedMotion, stagePaused, activeStep]);

  const scrollToStep = (idx: number) => {
    setActiveStep(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  const handleStageCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setClickRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now(),
    });
  };

  const activeBlock = copy.blocks[activeStep] ?? copy.blocks[0];

  return (
    <section
      id="trayectoria"
      ref={sectionRef}
      className="py-24 sm:py-32"
      style={{ borderTop: '1px solid var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Top Heading + Interactive Stage Pills (Stroke-free depth) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <h2
              className="section-heading text-3xl sm:text-5xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.title}
            </h2>
            <p
              className="text-base sm:text-lg leading-relaxed max-w-[56ch] mb-5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.subtitle}
            </p>
            <a
              href="/trayectoria"
              onClick={(e) => {
                e.preventDefault();
                onOpenFullTrajectory();
              }}
              className="depth-subsurface inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              style={{ color: 'var(--accent-secondary)' }}
            >
              <span>{fullTrajectoryLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full p-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {copy.blocks.map((block, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={block.index}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    className="rounded-full px-3.5 py-1.5 font-mono-tech text-xs transition-colors duration-200 cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                    }}
                  >
                    {block.index} · {block.years}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Column Open Scrollytelling Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Open Scroll-Revealed Journey Path (Zero Cards) */}
          <div className="lg:col-span-6 relative pl-8 sm:pl-14">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2.5 sm:left-4 w-[2px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />

            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2.5 sm:left-4 w-[2px] origin-top"
              style={{
                background: 'linear-gradient(180deg, var(--accent) 0%, var(--accent-secondary) 100%)',
              }}
            />

            <div className="space-y-16 sm:space-y-24">
              {copy.blocks.map((block, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={block.index}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveStep(idx)}
                    className="relative pb-12 sm:pb-16 transition-opacity duration-300"
                    style={{
                      borderBottom:
                        idx < copy.blocks.length - 1
                          ? '1px solid var(--border-hairline)'
                          : 'none',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-label={`${block.index} ${block.title}`}
                      className="absolute -left-[29px] sm:-left-[45px] top-3 flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-secondary)' : 'var(--bg)',
                        boxShadow: isActive
                          ? '0 0 0 5px var(--accent-soft), 0 0 18px var(--accent)'
                          : '0 0 0 2px var(--border-strong)',
                        transform: isActive ? 'scale(1.25)' : 'scale(1)',
                      }}
                    />

                    <div className="flex flex-wrap items-baseline gap-4 mb-3">
                      <span
                        className="section-heading text-3xl sm:text-4xl font-extrabold transition-colors duration-300"
                        style={{
                          color: isActive ? 'var(--accent-secondary)' : 'var(--text-muted)',
                        }}
                      >
                        {block.years}
                      </span>
                      <span
                        className="font-mono-tech text-[11px] tracking-[0.14em]"
                        style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
                      >
                        {block.index} · {block.tag}
                      </span>
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl font-bold tracking-tight mb-3"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {block.title}
                    </h3>

                    <p
                      className="text-base sm:text-lg leading-relaxed max-w-[54ch] mb-4"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {block.description}
                    </p>

                    <p
                      className="font-mono-tech text-xs"
                      style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
                    >
                      {block.focusLabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Interactive & Animated Visual Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative flex flex-col items-center justify-center py-4 sm:py-8">
              {/* Ambient Violet Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-80 w-80 rounded-full opacity-25 blur-3xl transition-all duration-700"
                style={{
                  background:
                    activeStep === 2
                      ? 'radial-gradient(circle, rgba(134,82,168,0.5) 0%, rgba(255,236,102,0.18) 55%, transparent 100%)'
                      : 'radial-gradient(circle, var(--accent) 0%, transparent 72%)',
                }}
              />

              <div
                onClick={handleStageCanvasClick}
                onMouseEnter={() => setStagePaused(true)}
                onMouseLeave={() => setStagePaused(false)}
                className="relative w-full max-w-[480px] h-[340px] sm:h-[360px] flex items-center justify-center select-none overflow-hidden rounded-[28px]"
              >
                {/* Interactive Click Ripple Feedback */}
                {clickRipple && !reducedMotion && (
                  <span
                    key={clickRipple.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute z-30 h-8 w-8 rounded-full border-2 border-[#FFEC66]/70 animate-ripple-ping"
                    style={{ left: clickRipple.x, top: clickRipple.y }}
                  />
                )}

                {/* STAGE 01: Interactive Animated Brand Orbit (Click badge to cycle glyph) */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                  style={{
                    opacity: activeStep === 0 ? 1 : 0,
                    transform: activeStep === 0 ? 'scale(1)' : 'scale(0.92)',
                    pointerEvents: activeStep === 0 ? 'auto' : 'none',
                  }}
                >
                  <div className="relative h-72 w-72 flex items-center justify-center">
                    <div
                      className={`absolute inset-0 rounded-full border border-dashed ${
                        reducedMotion ? '' : 'animate-orbit-slow'
                      }`}
                      style={{ borderColor: 'rgba(255, 236, 102, 0.4)' }}
                    />
                    <div
                      className="absolute inset-7 rounded-full"
                      style={{
                        backgroundColor: 'var(--surface)',
                        boxShadow: 'var(--shadow-card-lg)',
                      }}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGlyphIdx((g) => (g + 1) % GLYPHS.length);
                      }}
                      title="Click para alternar"
                      className={`relative z-10 h-32 w-32 rounded-3xl flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                        reducedMotion ? '' : 'animate-float-gentle'
                      }`}
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent) 0%, #4E2769 100%)',
                        boxShadow: '0 24px 48px -12px rgba(102, 55, 133, 0.72)',
                      }}
                    >
                      <span className="section-heading text-4xl font-extrabold text-[#FFEC66]">
                        {GLYPHS[glyphIdx]}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label="Cambiar símbolo visual"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGlyphIdx((g) => (g + 1) % GLYPHS.length);
                      }}
                      className="absolute top-6 right-10 h-9 w-9 rounded-full transition-transform duration-200 hover:scale-125 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-secondary)',
                        boxShadow: '0 10px 24px rgba(255, 236, 102, 0.45)',
                      }}
                    />
                  </div>
                </div>

                {/* STAGE 02: Interactive Floating Isometric Design System Planes */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                  style={{
                    opacity: activeStep === 1 ? 1 : 0,
                    transform: activeStep === 1 ? 'scale(1)' : 'scale(0.92)',
                    pointerEvents: activeStep === 1 ? 'auto' : 'none',
                  }}
                >
                  <div className="relative h-80 w-80 flex items-center justify-center">
                    {/* Layer 0 (Tokens) */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveLayer(0);
                      }}
                      className={`absolute w-56 h-36 rounded-2xl p-4 flex flex-col justify-between text-left transition-all duration-300 cursor-pointer ${
                        reducedMotion ? '' : 'animate-float-gentle'
                      }`}
                      style={{
                        backgroundColor: 'var(--surface)',
                        boxShadow: 'var(--shadow-card)',
                        transform:
                          activeLayer === 0
                            ? 'translate(-6px, -46px) rotate(-2deg) scale(1.06)'
                            : 'translate(-22px, -48px) rotate(-6deg) scale(0.98)',
                        zIndex: activeLayer === 0 ? 25 : 10,
                      }}
                    >
                      <span
                        className="font-mono-tech text-[10px]"
                        style={{ color: 'var(--accent-secondary)' }}
                      >
                        01 / TOKENS
                      </span>
                      <div className="flex gap-2">
                        <span className="h-3 w-14 rounded-full bg-[#8652A8]" />
                        <span className="h-3 w-9 rounded-full bg-[#FFEC66]" />
                      </div>
                    </button>

                    {/* Layer 1 (Design System) */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveLayer(1);
                      }}
                      className="absolute w-60 h-40 rounded-2xl p-5 flex flex-col justify-between text-left transition-all duration-300 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--surface-elevated)',
                        boxShadow: 'var(--shadow-card-lg)',
                        transform:
                          activeLayer === 1
                            ? 'translate(10px, 6px) rotate(1deg) scale(1.06)'
                            : 'translate(18px, 12px) rotate(3deg) scale(0.98)',
                        zIndex: activeLayer === 1 ? 25 : 15,
                      }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span
                          className="font-mono-tech text-[10px]"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          02 / DESIGN SYSTEM
                        </span>
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: 'var(--accent-secondary)' }}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2 w-full">
                        <div
                          className="h-10 rounded-lg"
                          style={{ backgroundColor: 'var(--border-hairline)' }}
                        />
                        <div className="h-10 rounded-lg bg-[#8652A8]/85" />
                        <div
                          className="h-10 rounded-lg"
                          style={{ backgroundColor: 'var(--accent-secondary-soft)' }}
                        />
                      </div>
                    </button>

                    {/* Layer 2 (Web / Growth) */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveLayer(2);
                      }}
                      className="absolute bottom-6 left-6 rounded-xl px-4 py-2.5 font-mono-tech text-xs font-semibold transition-all duration-300 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: '#FFEC66',
                        boxShadow: '0 16px 32px -8px rgba(0, 0, 0, 0.72)',
                        transform: activeLayer === 2 ? 'scale(1.08)' : 'scale(1)',
                        zIndex: activeLayer === 2 ? 25 : 20,
                      }}
                    >
                      UI/UX · WordPress → Growth
                    </button>
                  </div>
                </div>

                {/* STAGE 03: "Un click diseñando" — Live Interactive Figma Artboards + Designing Cursor */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                  style={{
                    opacity: activeStep === 2 ? 1 : 0,
                    transform: activeStep === 2 ? 'scale(1)' : 'scale(0.92)',
                    pointerEvents: activeStep === 2 ? 'auto' : 'none',
                  }}
                >
                  <div className="relative h-[300px] w-full max-w-[430px]">
                    {/* Floating Artboard 1 — landing.fig */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArtboard(0);
                      }}
                      className={`absolute top-2 left-2 w-[196px] rounded-xl p-3 text-left transition-all duration-300 cursor-pointer ${
                        reducedMotion ? '' : 'animate-float-gentle'
                      }`}
                      style={{
                        backgroundColor: '#1B1922',
                        boxShadow:
                          selectedArtboard === 0
                            ? '0 22px 44px -10px rgba(102,55,133,0.72), 0 0 0 2px #8652A8'
                            : 'var(--shadow-card)',
                        transform: 'rotate(-1.5deg)',
                      }}
                    >
                      <div className="flex items-center gap-1.5 pb-2 mb-2.5 border-b border-white/10">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                        <span className="ml-1 font-mono-tech text-[9px] text-white/45">
                          landing.fig
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-2 w-4/5 rounded bg-white/85" />
                        <div className="h-1.5 w-2/3 rounded bg-white/30" />
                        <div className="mt-2 grid grid-cols-2 gap-1.5">
                          <div className="h-5 rounded bg-[#8652A8]" />
                          <div className="h-5 rounded bg-[#FFEC66]/20" />
                        </div>
                      </div>
                    </button>

                    {/* Floating Artboard 2 — sistema-ui.fig */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArtboard(1);
                      }}
                      className={`absolute top-6 right-2 w-[184px] rounded-xl p-3 text-left transition-all duration-300 cursor-pointer ${
                        reducedMotion ? '' : 'animate-float-gentle'
                      }`}
                      style={{
                        backgroundColor: '#1B1922',
                        animationDelay: '-1.8s',
                        boxShadow:
                          selectedArtboard === 1
                            ? '0 22px 44px -10px rgba(102,55,133,0.72), 0 0 0 2px #FFEC66'
                            : 'var(--shadow-card)',
                        transform: 'rotate(1.5deg)',
                      }}
                    >
                      <div className="flex items-center gap-1.5 pb-2 mb-2.5 border-b border-white/10">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                        <span className="ml-1 font-mono-tech text-[9px] text-white/45">
                          sistema-ui.fig
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 items-end h-12">
                        <div className="h-6 rounded bg-[#8652A8]/55" />
                        <div className="h-10 rounded bg-[#8652A8]" />
                        <div className="h-8 rounded bg-[#FFEC66]" />
                      </div>
                    </button>

                    {/* Floating Artboard 3 — marca.fig */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArtboard(2);
                      }}
                      className={`absolute bottom-3 left-14 sm:left-24 w-[212px] rounded-xl p-3 text-left transition-all duration-300 cursor-pointer ${
                        reducedMotion ? '' : 'animate-float-gentle'
                      }`}
                      style={{
                        backgroundColor: '#25212D',
                        animationDelay: '-3.1s',
                        boxShadow:
                          selectedArtboard === 2
                            ? '0 22px 44px -10px rgba(102,55,133,0.72), 0 0 0 2px #8652A8'
                            : 'var(--shadow-card-lg)',
                        transform: 'rotate(-0.8deg)',
                      }}
                    >
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                        <span className="font-mono-tech text-[9px] text-[#FFEC66]">
                          en-vivo · 1:1 directo
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#FFEC66]" />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="space-y-1 flex-1">
                          <div className="h-2 w-full rounded bg-white/80" />
                          <div className="h-1.5 w-3/4 rounded bg-white/35" />
                        </div>
                        <span className="rounded-md bg-[#8652A8] px-2 py-1 font-mono-tech text-[9px] font-semibold text-white">
                          Publicar
                        </span>
                      </div>
                    </button>

                    {/* Animated Designing Cursor "Erick N." + Click Ripple */}
                    {!reducedMotion && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 z-20 animate-cursor-design"
                      >
                        <span className="absolute -left-2 -top-2 h-6 w-6 rounded-full border border-[#FFEC66]/60 animate-ripple-ping" />
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="drop-shadow-md"
                        >
                          <path
                            d="M3 2L17 9.5L10.5 11.5L8 18L3 2Z"
                            fill="#FFEC66"
                            stroke="#212121"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span
                          className="ml-4 -mt-1 inline-block rounded-md px-2 py-0.5 font-mono-tech text-[9px] font-bold shadow-lg"
                          style={{
                            backgroundColor: '#663785',
                            color: '#FFFFFF',
                          }}
                        >
                          Erick N.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Interactive Stage Dots & Caption Below Visual */}
              <div className="mt-3 flex flex-col items-center gap-2.5 text-center">
                <div className="flex items-center gap-1.5">
                  {copy.blocks.map((block, idx) => {
                    const active = activeStep === idx;
                    return (
                      <button
                        key={block.index}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className="rounded-full px-2.5 py-1 font-mono-tech text-[11px] transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                          color: active ? '#FFEC66' : 'var(--text-secondary)',
                        }}
                      >
                        {block.index}
                      </button>
                    );
                  })}
                </div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {activeBlock.focusLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
