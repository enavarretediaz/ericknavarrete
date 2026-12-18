import { useEffect, useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import type { PortfolioCopy } from '../data/portfolioData';

interface LocalFocusSectionProps {
  copy: PortfolioCopy['zone'];
  onRequestWebQuote: () => void;
  onViewProjects: () => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_MODES: {
  id: ViewportMode;
  label: string;
  dim: string;
  widthClass: string;
}[] = [
  { id: 'desktop', label: 'PC', dim: '1440px', widthClass: 'w-full max-w-[390px]' },
  { id: 'tablet', label: 'Tablet', dim: '768px', widthClass: 'w-[250px]' },
  { id: 'mobile', label: 'Mobile', dim: '390px', widthClass: 'w-[162px]' },
];

export function LocalFocusSection({
  copy,
  onRequestWebQuote,
  onViewProjects,
}: LocalFocusSectionProps) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (hovered) return;
    const order: ViewportMode[] = ['desktop', 'tablet', 'mobile'];
    const id = window.setInterval(() => {
      setViewport((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 2600);
    return () => window.clearInterval(id);
  }, [hovered]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x: px, y: py });
  };

  const activeConfig = VIEWPORT_MODES.find((v) => v.id === viewport) ?? VIEWPORT_MODES[0];

  return (
    <section
      id="zona"
      className="py-20 sm:py-24"
      style={{ borderTop: '1px solid var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Stroke-Free Depth Elevated Surface */}
        <div
          data-scroll-focus="full"
          className="depth-card-lg relative overflow-hidden rounded-[26px] p-7 sm:p-11 lg:p-14"
        >
          {/* Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-10 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: 'var(--accent)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Dual CTAs */}
            <div className="lg:col-span-7">
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-4"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {copy.kicker}
              </p>

              <h2
                className="section-heading text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 max-w-[28ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.title}
              </h2>

              <p
                className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-[64ch] mb-6"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.text}
              </p>

              <div
                className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono-tech text-xs mb-8"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < copy.highlights.length - 1 && (
                      <span style={{ color: 'var(--accent-secondary)' }} aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onRequestWebQuote}
                  className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  {copy.primaryCta}
                </button>

                <button
                  type="button"
                  onClick={onViewProjects}
                  className="depth-subsurface inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-xl px-6 py-3.5 text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {copy.secondaryCta}
                </button>
              </div>
            </div>

            {/* Right Interactive Hover-Reactive Responsive Adaptation Stage (PC -> Tablet -> Mobile) */}
            <div className="lg:col-span-5">
              <div
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => {
                  setHovered(false);
                  setPointer({ x: 50, y: 50 });
                }}
                onPointerMove={handlePointerMove}
                className="depth-subsurface relative rounded-[24px] p-5 sm:p-6 overflow-hidden transition-transform duration-300"
              >
                {/* Hover-Reactive Radial Ambient Spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: hovered ? 1 : 0.35,
                    background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(134, 82, 168, 0.28) 0%, rgba(255, 236, 102, 0.08) 36%, transparent 70%)`,
                  }}
                />

                {/* Top Device Switcher (Hover or Click to Morph Viewport) */}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
                  <div
                    className="flex items-center gap-1.5 rounded-full p-1"
                    style={{ backgroundColor: 'var(--bg)' }}
                  >
                    {VIEWPORT_MODES.map((mode) => {
                      const active = viewport === mode.id;
                      const Icon =
                        mode.id === 'desktop'
                          ? Monitor
                          : mode.id === 'tablet'
                            ? Tablet
                            : Smartphone;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onMouseEnter={() => setViewport(mode.id)}
                          onClick={() => setViewport(mode.id)}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[11px] transition-all duration-200 cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent)' : 'transparent',
                            color: active ? '#FFEC66' : 'var(--text-secondary)',
                          }}
                        >
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          <span>{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {activeConfig.dim}
                  </span>
                </div>

                {/* Morphing Responsive Preview Frame */}
                <div className="relative z-10 flex h-[228px] items-center justify-center">
                  <div
                    className={`${activeConfig.widthClass} rounded-[18px] p-3.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
                    style={{
                      backgroundColor: '#1B1A20',
                      boxShadow: hovered
                        ? '0 26px 52px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.12)'
                        : '0 18px 36px -12px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255,255,255,0.07)',
                      transform: hovered
                        ? `perspective(900px) rotateY(${(pointer.x - 50) * 0.14}deg) rotateX(${(50 - pointer.y) * 0.12}deg)`
                        : 'perspective(900px) rotateY(0deg) rotateX(0deg)',
                    }}
                  >
                    {/* Browser / Device Top Bar */}
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#FFEC66]" />
                        <span className="h-2 w-2 rounded-full bg-[#8652A8]" />
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                      </div>
                      <span className="h-1.5 w-10 rounded-full bg-white/20" />
                    </div>

                    {/* Adaptive Mini Hero Block */}
                    <div
                      className={`rounded-xl p-3 mb-2.5 transition-all duration-500 ${
                        viewport === 'desktop'
                          ? 'flex items-center justify-between gap-3'
                          : 'space-y-2'
                      }`}
                      style={{ backgroundColor: 'rgba(134, 82, 168, 0.22)' }}
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="h-2 w-3/4 rounded-full bg-white/85" />
                        <div className="h-1.5 w-1/2 rounded-full bg-white/40" />
                      </div>
                      <div
                        className="h-5 w-14 shrink-0 rounded-md flex items-center justify-center font-mono-tech text-[8px] font-bold"
                        style={{ backgroundColor: '#FFEC66', color: '#212121' }}
                      >
                        CTA
                      </div>
                    </div>

                    {/* Adaptive Grid: 3 cols on PC -> 2 cols on Tablet -> 1 col stack on Mobile */}
                    <div
                      className={`grid gap-2 transition-all duration-500 ${
                        viewport === 'desktop'
                          ? 'grid-cols-3'
                          : viewport === 'tablet'
                            ? 'grid-cols-2'
                            : 'grid-cols-1'
                      }`}
                    >
                      {[0, 1, 2].map((item) => {
                        if (viewport === 'mobile' && item === 2) return null;
                        if (viewport === 'tablet' && item === 2) return null;
                        return (
                          <div
                            key={item}
                            className="rounded-lg p-2.5 bg-white/[0.05] space-y-1.5 transition-all duration-500"
                          >
                            <div
                              className="h-1.5 w-5 rounded-full"
                              style={{
                                backgroundColor: item === 1 ? '#FFEC66' : '#8652A8',
                              }}
                            />
                            <div className="h-1.5 w-full rounded bg-white/45" />
                            <div className="h-1.5 w-2/3 rounded bg-white/20" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
