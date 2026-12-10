import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PortfolioCopy, Theme } from '../data/portfolioData';
import { AmbientShaderCanvas } from '../webgl/AmbientShaderCanvas';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  copy: PortfolioCopy['services'];
  theme: Theme;
  reducedMotion: boolean;
  onRequestProposal: () => void;
}

export function ServicesSection({
  copy,
  theme,
  reducedMotion,
  onRequestProposal,
}: ServicesSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [macTab, setMacTab] = useState(0);
  const [uiFlowActive, setUiFlowActive] = useState(1);
  const [macPaused, setMacPaused] = useState(false);
  const [uiFlowPaused, setUiFlowPaused] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null);
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Subtle auto-cycle for interactive browser preview when motion allowed and not hovered
  useEffect(() => {
    if (reducedMotion || macPaused) return;
    const id = window.setInterval(() => {
      setMacTab((prev) => (prev + 1) % 3);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reducedMotion, macPaused]);

  // Subtle auto-cycle for UI flow states when motion allowed and not hovered
  useEffect(() => {
    if (reducedMotion || uiFlowPaused) return;
    const id = window.setInterval(() => {
      setUiFlowActive((prev) => (prev + 1) % 3);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reducedMotion, uiFlowPaused]);

  const [serviceWeb, serviceBrand, serviceUi] = copy.items;

  return (
    <section
      id="servicios"
      className="py-20 sm:py-28"
      style={{ borderTop: '1px solid var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 sm:mb-14">
          <h2
            className="section-heading text-3xl sm:text-4xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {copy.title}
          </h2>
        </div>

        {/* Row 1: Full-width Featured Card 01 | Row 2: Card 02 + Card 03 side by side */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* Card 01: Full Width — Diseño web profesional a medida + Interactive Browser Interface */}
          <article
            ref={(el) => {
              cardRefs.current[0] = el;
            }}
            className="depth-card-lg group relative overflow-hidden lg:col-span-12 rounded-[24px] p-6 sm:p-10 lg:p-12 lg:min-h-[420px] flex items-center transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Subtle Ambient Radial Violet Lift */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
              style={{ backgroundColor: 'var(--accent)' }}
            />

            <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div
                    className="flex items-center justify-between pb-4 mb-6 font-mono-tech text-xs"
                    style={{
                      borderBottom: '1px solid var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span style={{ color: 'var(--accent-secondary)' }}>{serviceWeb.index}</span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight mb-4"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {serviceWeb.title}
                  </h3>

                  <p
                    className="text-sm sm:text-base lg:text-[17px] leading-relaxed mb-8 max-w-[56ch]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {serviceWeb.description}
                  </p>
                </div>

                <div
                  className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono-tech text-xs"
                  style={{
                    borderTop: '1px solid var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {serviceWeb.tools.map((tool, i) => (
                    <span key={tool} className="inline-flex items-center gap-3">
                      <span>{tool}</span>
                      {i < serviceWeb.tools.length - 1 && (
                        <span style={{ color: 'var(--accent-secondary)' }} aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Interactive Browser / Explorer Window (No Laptop Hardware) */}
              <div
                className="lg:col-span-6"
                onMouseEnter={() => setMacPaused(true)}
                onMouseLeave={() => setMacPaused(false)}
              >
                <div
                  className="mx-auto max-w-[560px] rounded-[18px] overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]"
                  style={{
                    backgroundColor: '#1E1C24',
                    boxShadow:
                      '0 28px 60px -16px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {/* Browser Chrome / Explorer Top Bar */}
                  <div
                    className="flex items-center justify-between gap-3 px-4 py-3"
                    style={{
                      backgroundColor: '#17151C',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                    </div>

                    <div
                      className="flex-1 max-w-[230px] rounded-md px-3 py-1 text-center font-mono-tech text-[10px] text-white/55 truncate"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                    >
                      ericknavarrete.es
                    </div>

                    <span className="hidden sm:inline-block font-mono-tech text-[9px] tracking-wider text-white/40">
                      {copy.macbookLabel}
                    </span>
                  </div>

                  {/* Interactive Browser Viewport Content */}
                  <div className="p-5 sm:p-6">
                    {/* Mini Website Navbar */}
                    <div className="flex items-center justify-between gap-2 pb-3.5 mb-5 border-b border-white/10">
                      <span className="h-2 w-12 rounded-full bg-white/80" />
                      <div className="flex items-center gap-1.5">
                        {copy.macbookTabs.map((tab, idx) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setMacTab(idx)}
                            className="rounded-md px-2.5 py-1 font-mono-tech text-[10px] transition-colors cursor-pointer"
                            style={{
                              backgroundColor:
                                macTab === idx ? '#8652A8' : 'rgba(255,255,255,0.06)',
                              color: macTab === idx ? '#FFFFFF' : 'rgba(255,255,255,0.68)',
                            }}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Taller Dynamic Explorer Canvas */}
                    <div
                      key={macTab}
                      className="min-h-[188px] flex flex-col justify-between animate-prototype-enter"
                    >
                      {macTab === 0 && (
                        <div className="space-y-3.5 py-1">
                          <span className="inline-block font-mono-tech text-[10px] tracking-[0.12em] text-[#FFEC66] font-semibold">
                            WEB A MEDIDA
                          </span>
                          <p className="text-base sm:text-lg font-bold leading-snug text-white">
                            {copy.macbookHeadline}
                          </p>
                          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                            {copy.macbookSub}
                          </p>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={onRequestProposal}
                              className="inline-flex items-center rounded-lg px-3.5 py-2 text-xs font-semibold bg-[#8652A8] text-white hover:opacity-90 cursor-pointer"
                            >
                              {copy.macbookBtn} →
                            </button>
                          </div>
                        </div>
                      )}

                      {macTab === 1 && (
                        <div className="grid grid-cols-3 gap-3 py-2">
                          {[0, 1, 2].map((col) => (
                            <div
                              key={col}
                              className="rounded-xl p-3 bg-white/[0.05] min-h-[136px] flex flex-col justify-between"
                              style={{
                                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                              }}
                            >
                              <div
                                className="h-1.5 w-7 rounded-full mb-3"
                                style={{
                                  backgroundColor: col === 1 ? '#FFEC66' : '#8652A8',
                                }}
                              />
                              <div className="space-y-2">
                                <div className="h-2 w-full rounded bg-white/80" />
                                <div className="h-1.5 w-4/5 rounded bg-white/30" />
                                <div className="h-1.5 w-3/5 rounded bg-white/25" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {macTab === 2 && (
                        <div className="space-y-3.5 py-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="h-9 rounded-lg bg-white/[0.06] px-3 flex items-center text-[11px] font-mono-tech text-white/55">
                              nombre@negocio.com
                            </div>
                            <div className="h-9 rounded-lg bg-[#FFEC66]/12 px-3 flex items-center text-[11px] font-mono-tech text-[#FFEC66]">
                              +34 600 000 000
                            </div>
                          </div>
                          <div className="h-12 rounded-lg bg-white/[0.04] px-3 flex items-center text-[11px] text-white/40">
                            Web corporativa · WordPress a medida
                          </div>
                          <button
                            type="button"
                            onClick={onRequestProposal}
                            className="w-full h-9 rounded-lg bg-[#8652A8] flex items-center justify-center text-xs font-semibold text-white cursor-pointer"
                          >
                            {copy.macbookBtn} →
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 02: Bottom Left — Identidad visual, marca y diseño gráfico */}
          <article
            ref={(el) => {
              cardRefs.current[1] = el;
            }}
            className="depth-card-lg group lg:col-span-6 flex flex-col justify-between rounded-[24px] p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              <div
                className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 font-mono-tech text-xs"
                style={{
                  borderBottom: '1px solid var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ color: 'var(--accent-secondary)' }}>{serviceBrand.index}</span>
              </div>

              <h3
                className="text-2xl sm:text-[26px] font-bold tracking-tight mb-3"
                style={{ color: 'var(--text-primary)' }}
              >
                {serviceBrand.title}
              </h3>

              <p
                className="text-sm sm:text-base leading-relaxed mb-7"
                style={{ color: 'var(--text-secondary)' }}
              >
                {serviceBrand.description}
              </p>

              {/* Animated Geometric Brand Specimen (Stroke-free Depth Subsurface) */}
              <div
                aria-hidden="true"
                className="depth-subsurface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 mb-7 transition-transform duration-300 group-hover:scale-[1.015]"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0">
                    <div
                      className="absolute inset-0 rounded-full border transition-transform duration-500 group-hover:rotate-45"
                      style={{ borderColor: 'var(--accent-secondary)', borderStyle: 'dashed' }}
                    />
                    <div
                      className="absolute inset-2 rounded-lg transition-transform duration-500 group-hover:scale-90"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <div
                      className="absolute bottom-1 right-1 h-4 w-4 rounded-full"
                      style={{ backgroundColor: 'var(--accent-secondary)' }}
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 font-mono-tech text-[11px]">
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Aa · System Grid
                    </span>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      Logotipo · Color · Tipografía
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className="h-6 w-6 rounded-full shadow-md"
                    style={{ backgroundColor: '#8652A8' }}
                  />
                  <span
                    className="h-6 w-6 rounded-full shadow-md"
                    style={{ backgroundColor: '#FFEC66' }}
                  />
                </div>
              </div>
            </div>

            <div
              className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono-tech text-xs"
              style={{
                borderTop: '1px solid var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {serviceBrand.tools.map((tool, i) => (
                <span key={tool} className="inline-flex items-center gap-3">
                  <span>{tool}</span>
                  {i < serviceBrand.tools.length - 1 && (
                    <span style={{ color: 'var(--accent-secondary)' }} aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </article>

          {/* Card 03: Bottom Right — Diseño orientado a la experiencia de usuario y a interfaces limpias */}
          <article
            ref={(el) => {
              cardRefs.current[2] = el;
            }}
            className="depth-card-lg group relative overflow-hidden lg:col-span-6 flex flex-col justify-between rounded-[24px] p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1"
          >
            <AmbientShaderCanvas theme={theme} reducedMotion={reducedMotion} />

            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div
                  className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 font-mono-tech text-xs"
                  style={{
                    borderBottom: '1px solid var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{ color: 'var(--accent-secondary)' }}>{serviceUi.index}</span>
                </div>

                <h3
                  className="text-2xl sm:text-[26px] font-bold tracking-tight mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {serviceUi.title}
                </h3>

                <p
                  className="text-sm sm:text-base leading-relaxed mb-7"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {serviceUi.description}
                </p>

                {/* Animated Interactive UI Flow States (Stroke-free Depth Subsurface) */}
                <div
                  onMouseEnter={() => setUiFlowPaused(true)}
                  onMouseLeave={() => setUiFlowPaused(false)}
                  className="depth-subsurface rounded-2xl p-3.5 sm:p-4 grid grid-cols-3 gap-2 mb-7"
                >
                  {['Wireframe', 'UI System', 'Prototype'].map((label, idx) => {
                    const active = uiFlowActive === idx;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setUiFlowActive(idx)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 font-mono-tech text-[11px] transition-all duration-200 cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'rgba(255,255,255,0.03)',
                          color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                          boxShadow: active
                            ? '0 10px 22px -8px rgba(102, 55, 133, 0.7)'
                            : 'none',
                        }}
                      >
                        <span className="truncate">{label}</span>
                        <span
                          className="h-1.5 w-1.5 rounded-full shrink-0 ml-1"
                          style={{
                            backgroundColor: active
                              ? 'var(--accent-secondary)'
                              : 'var(--text-muted)',
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono-tech text-xs"
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                {serviceUi.tools.map((tool, i) => (
                  <span key={tool} className="inline-flex items-center gap-3">
                    <span>{tool}</span>
                    {i < serviceUi.tools.length - 1 && (
                      <span style={{ color: 'var(--accent-secondary)' }} aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
