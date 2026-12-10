import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Lang, PortfolioCopy } from '../data/portfolioData';
import { CaseShowcaseMockup } from './CaseShowcaseMockup';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  lang?: Lang;
  copy: PortfolioCopy['projects'];
  caseLabels: {
    docpath: string;
    zrsoc: string;
  };
  reducedMotion: boolean;
  onScrollToPosition: (y: number) => void;
  onOpenCase: (route: '/caso-docpath' | '/caso-zrsoc') => void;
}

export function ProjectsSection({
  lang = 'es',
  copy,
  caseLabels,
  reducedMotion,
  onScrollToPosition,
  onOpenCase,
}: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) {
      scrollTriggerRef.current = null;
      return;
    }

    const layers = layerRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (layers.length < 2) return;

    const ctx = gsap.context(() => {
      layers.forEach((layer, idx) => {
        gsap.set(layer, {
          clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
          zIndex: idx + 1,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${(layers.length - 1) * window.innerHeight * 0.95}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              layers.length - 1,
              Math.max(0, Math.round(self.progress * (layers.length - 1)))
            );
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      for (let i = 1; i < layers.length; i++) {
        tl.to(
          layers[i],
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            duration: 1,
          },
          i - 1
        );
      }
    }, container);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [reducedMotion, copy.items.length]);

  const handleSelectSlide = (index: number) => {
    if (reducedMotion || !scrollTriggerRef.current) {
      setActiveIndex(index);
      return;
    }
    const st = scrollTriggerRef.current;
    const progress = index / Math.max(1, copy.items.length - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    onScrollToPosition(targetY);
  };

  return (
    <section
      id="proyectos"
      aria-label={copy.title}
      style={{ borderTop: '1px solid var(--border-hairline)' }}
    >
      {/* Section Header styled cleanly above the slider */}
      <div className="mx-auto max-w-[1360px] px-4 pt-20 pb-10 sm:px-6 sm:pt-24 sm:pb-12 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-7">
            <p
              className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {copy.kicker}
            </p>
            <h2
              className="section-heading text-3xl sm:text-5xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end gap-3.5">
            <p
              className="text-sm sm:text-base leading-relaxed max-w-[48ch]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenCase('/caso-docpath')}
                className="depth-subsurface rounded-lg px-3 py-1.5 font-mono-tech text-[11px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {caseLabels.docpath} →
              </button>
              <button
                type="button"
                onClick={() => onOpenCase('/caso-zrsoc')}
                className="depth-subsurface rounded-lg px-3 py-1.5 font-mono-tech text-[11px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {caseLabels.zrsoc} →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned 100dvh Slider — Bottom-only layout + dots (no top slide texts) */}
      <div
        ref={containerRef}
        className="relative h-[100dvh] w-full overflow-hidden"
        style={{ backgroundColor: '#18181A' }}
      >
        {copy.items.map((project, idx) => {
          const isVisibleStatic = reducedMotion ? idx === activeIndex : true;
          const caseRoute =
            project.id === 'docpath'
              ? '/caso-docpath'
              : project.id === 'zrsoc'
                ? '/caso-zrsoc'
                : null;
          const caseCtaLabel =
            project.id === 'docpath'
              ? caseLabels.docpath
              : project.id === 'zrsoc'
                ? caseLabels.zrsoc
                : null;

          return (
            <div
              key={project.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              aria-hidden={reducedMotion && idx !== activeIndex}
              className="absolute inset-0 h-full w-full"
              style={{
                display: isVisibleStatic ? 'block' : 'none',
                backgroundColor: '#18181A',
              }}
            >
              {project.id === 'docpath' || project.id === 'zrsoc' ? (
                <>
                  {/* Dark Atmospheric Studio Stage (No Third-Party Logos) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        project.id === 'docpath'
                          ? 'radial-gradient(circle at 72% 28%, rgba(134, 82, 168, 0.34), transparent 52%), radial-gradient(circle at 24% 68%, rgba(38, 55, 138, 0.28), transparent 55%), #14141A'
                          : 'radial-gradient(circle at 74% 26%, rgba(36, 92, 150, 0.36), transparent 52%), radial-gradient(circle at 22% 70%, rgba(244, 213, 141, 0.14), transparent 52%), #111622',
                    }}
                  />

                  {/* Interactive Case Mockup Stage */}
                  <div
                    className={`absolute inset-x-0 top-16 sm:top-20 z-20 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 flex justify-center lg:justify-end ${
                      idx === activeIndex ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div className="w-full max-w-[520px] xl:max-w-[590px] origin-top scale-[0.94] sm:scale-100">
                      <CaseShowcaseMockup
                        variant={project.id}
                        lang={lang}
                        theme="dark"
                        reducedMotion={reducedMotion}
                        mode="slide"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              )}

              {/* Clean Dark Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,17,22,0.06) 0%, rgba(16,17,22,0.16) 44%, rgba(16,17,22,0.90) 76%, rgba(14,15,20,0.97) 100%)',
                }}
              />

              {/* Bottom-Only Narrative & Highlights Frame */}
              <div className="pointer-events-none relative z-30 mx-auto flex h-full max-w-[1360px] flex-col justify-end px-4 pb-24 sm:px-6 sm:pb-16 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-12">
                  {/* Bottom-Left: Kicker + Hint + Huge Title + Description + Direct Case Link */}
                  <div className="lg:col-span-7">
                    <p
                      className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-1.5"
                      style={{ color: '#FFEC66' }}
                    >
                      {project.tag}
                    </p>
                    <p className="text-xs sm:text-sm text-white/70 mb-4">{copy.scrollHint}</p>

                    <h3 className="section-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4">
                      {project.title}
                    </h3>
                    <p className="text-base sm:text-lg leading-relaxed text-white/90 max-w-[54ch]">
                      {project.description}
                    </p>

                    {caseRoute && caseCtaLabel && (
                      <div className="mt-5">
                        <a
                          href={caseRoute}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenCase(caseRoute);
                          }}
                          className="pointer-events-auto inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                          style={{
                            backgroundColor: '#8652A8',
                            color: '#FFFFFF',
                            boxShadow: '0 12px 26px -8px rgba(0, 0, 0, 0.75)',
                          }}
                        >
                          <span>{caseCtaLabel}</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Bottom-Right: Hairline + Yellow Square Bullet List */}
                  <div className="lg:col-span-5 lg:pb-6">
                    <div
                      className="pt-5"
                      style={{ borderTop: '1px solid rgba(255, 255, 255, 0.16)' }}
                    >
                      <ul className="space-y-2.5">
                        {project.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-white/88"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0"
                              style={{ backgroundColor: '#FFEC66' }}
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Bottom-Right Interactive Slide Dots / Step Switcher (Stroke-free Depth) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div className="mx-auto flex max-w-[1360px] items-center justify-end px-4 pb-6 sm:px-6 sm:pb-8 lg:px-10">
            <div
              role="tablist"
              aria-label={copy.title}
              className="pointer-events-auto flex items-center gap-1.5 rounded-xl p-1.5"
              style={{
                backgroundColor: 'rgba(24, 24, 28, 0.88)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                boxShadow:
                  '0 18px 40px -10px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
              }}
            >
              {copy.items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectSlide(idx)}
                    className="whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 font-mono-tech text-xs transition-colors duration-150 cursor-pointer"
                    style={{
                      backgroundColor: isActive ? '#663785' : 'transparent',
                      color: isActive ? '#FFEC66' : 'rgba(255,255,255,0.72)',
                      fontWeight: isActive ? 600 : 400,
                    }}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
