import { useEffect, useRef, useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import {
  type BrandLogosConfig,
  type PortfolioCopy,
  type Theme,
} from '../data/portfolioData';
import { TopographicCanvas } from '../webgl/TopographicCanvas';
import { BrandMark } from './BrandLogo';

interface HeroSectionProps {
  copy: PortfolioCopy['hero'];
  brandLogos: BrandLogosConfig;
  theme: Theme;
  reducedMotion: boolean;
  onRequestProposal: () => void;
  onViewProjects: () => void;
}

export function HeroSection({
  copy,
  brandLogos,
  theme,
  reducedMotion,
  onRequestProposal,
  onViewProjects,
}: HeroSectionProps) {
  const [selectedId, setSelectedId] = useState<'web' | 'brand' | 'uiux'>('web');
  const [activeDeliverableIdx, setActiveDeliverableIdx] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [tilt, setTilt] = useState({ rx: 3, ry: -6, gx: 50, gy: 50, active: false });
  const [stagePaused, setStagePaused] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastManualInteractRef = useRef<number>(0);

  const activeSpecialty =
    copy.specialties.find((s) => s.id === selectedId) ?? copy.specialties[0];

  // Typewriter animation whenever specialty or language changes
  useEffect(() => {
    const fullTitle = activeSpecialty.title;
    if (reducedMotion) {
      setTypedLength(fullTitle.length);
      return;
    }

    setTypedLength(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setTypedLength(current);
      if (current >= fullTitle.length) {
        window.clearInterval(timer);
      }
    }, 32);

    return () => window.clearInterval(timer);
  }, [activeSpecialty.title, reducedMotion]);

  // Reset highlighted deliverable on specialty switch
  useEffect(() => {
    setActiveDeliverableIdx(0);
  }, [selectedId]);

  // Auto-loop through deliverables and specialties once typing completes
  useEffect(() => {
    if (reducedMotion || stagePaused) return;
    if (typedLength < activeSpecialty.title.length) return;

    const now = Date.now();
    const cooldownLeft = Math.max(0, 4800 - (now - lastManualInteractRef.current));
    const baseDelay =
      activeDeliverableIdx < activeSpecialty.deliverables.length - 1 ? 1550 : 1900;
    const delay = Math.max(baseDelay, cooldownLeft);

    const timer = window.setTimeout(() => {
      if (activeDeliverableIdx < activeSpecialty.deliverables.length - 1) {
        setActiveDeliverableIdx((prev) => prev + 1);
      } else {
        const order: Array<'web' | 'brand' | 'uiux'> = ['web', 'brand', 'uiux'];
        const nextIdx = (order.indexOf(selectedId) + 1) % order.length;
        setSelectedId(order[nextIdx]);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    reducedMotion,
    stagePaused,
    typedLength,
    activeSpecialty.title.length,
    activeSpecialty.deliverables.length,
    activeDeliverableIdx,
    selectedId,
  ]);

  const displayedTitle = reducedMotion
    ? activeSpecialty.title
    : activeSpecialty.title.slice(0, typedLength);
  const isTyping = !reducedMotion && typedLength < activeSpecialty.title.length;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 16;
    const rx = (0.5 - py) * 12;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 3, ry: -6, gx: 50, gy: 50, active: false });
  };

  return (
    <section
      id="top"
      className="relative min-h-[calc(100dvh-16px)] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Ambient WebGL Topographic Canvas */}
      <TopographicCanvas theme={theme} reducedMotion={reducedMotion} />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Direct Freelance Hierarchy & CTAs */}
          <div data-scroll-focus="exit-only" className="lg:col-span-6 flex flex-col items-start">
            <p
              className="font-mono-tech text-xs font-medium tracking-[0.16em] mb-5 flex items-center gap-2.5"
              style={{ color: 'var(--accent-secondary)' }}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span>{copy.eyebrow}</span>
            </p>

            <h1
              className="display-headline font-extrabold text-[clamp(2.1rem,4vw,3.55rem)] max-w-[19ch] mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.headline}
            </h1>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-[52ch] mb-9"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.subtitle}
            </p>

            {/* Primary CTA + Secondary CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onRequestProposal}
                className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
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
                className="depth-card inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-xl px-5 py-3.5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive 3D Computer Mockup with Typewriter + Interactive Workspace */}
          <div
            data-scroll-focus="exit-only"
            className="lg:col-span-6 flex flex-col gap-5"
            onMouseEnter={() => setStagePaused(true)}
            onMouseLeave={() => setStagePaused(false)}
          >
            <div
              ref={stageRef}
              className="tilt-stage relative"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div
                className="tilt-card relative"
                style={{
                  transform: reducedMotion
                    ? 'none'
                    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
                }}
              >
                {/* 3D Computer Display Lid */}
                <div
                  className="relative overflow-hidden rounded-t-[24px] p-3 sm:p-4"
                  style={{
                    backgroundColor: '#141318',
                    boxShadow:
                      '0 32px 72px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                  }}
                >
                  {/* Camera Notch */}
                  <div className="mb-2.5 flex items-center justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/25" aria-hidden="true" />
                  </div>

                  {/* Interactive Computer Screen Surface */}
                  <div
                    className="relative overflow-hidden rounded-[16px] p-5 sm:p-6"
                    style={{
                      backgroundColor: '#221F28',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                    }}
                  >
                    {/* Dynamic Specular Cursor Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: tilt.active && !reducedMotion ? 1 : 0.35,
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(134, 82, 168, 0.24) 0%, transparent 62%)`,
                      }}
                    />

                    {/* Top Violet / Yellow Architectural Accent Rule */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{
                        background:
                          'linear-gradient(90deg, #8652A8 0%, #8652A8 72%, #FFEC66 72%, #FFEC66 100%)',
                      }}
                    />

                    {/* Mockup Window Header: Dots + Brand Logo + Index */}
                    <div
                      className="relative z-10 flex items-center justify-between gap-3 pb-4 mb-4"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                        </div>
                        <BrandMark brandLogos={brandLogos} theme="dark" size="card" />
                      </div>

                      <span
                        className="rounded-md px-2 py-0.5 font-mono-tech text-[11px] font-semibold"
                        style={{
                          backgroundColor: '#FFEC66',
                          color: '#212121',
                        }}
                      >
                        {activeSpecialty.index}
                      </span>
                    </div>

                    {/* Interactive Screen Specialty Switcher Inside Mockup */}
                    <div className="relative z-10 flex flex-wrap items-center gap-1.5 mb-5">
                      {copy.specialties.map((spec) => {
                        const active = spec.id === selectedId;
                        return (
                          <button
                            key={spec.id}
                            type="button"
                            onClick={() => {
                              lastManualInteractRef.current = Date.now();
                              setSelectedId(spec.id);
                            }}
                            className="rounded-lg px-2.5 py-1 font-mono-tech text-[10px] transition-colors cursor-pointer"
                            style={{
                              backgroundColor: active
                                ? 'rgba(134, 82, 168, 0.85)'
                                : 'rgba(255, 255, 255, 0.05)',
                              color: active ? '#FFEC66' : 'rgba(255, 255, 255, 0.65)',
                            }}
                          >
                            {spec.index} · {spec.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Typewriter Content Area */}
                    <div className="relative z-10 min-h-[215px] flex flex-col justify-between">
                      <div>
                        <p
                          className="font-mono-tech text-[11px] tracking-[0.14em] mb-2"
                          style={{ color: '#FFEC66' }}
                        >
                          {activeSpecialty.codeName}
                        </p>

                        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-3 min-h-[2.4em] sm:min-h-[1.5em]">
                          <span>{displayedTitle}</span>
                          <span
                            aria-hidden="true"
                            className={`inline-block ml-0.5 h-[1em] w-[2px] align-middle bg-[#FFEC66] ${
                              isTyping ? '' : 'animate-caret'
                            }`}
                          />
                        </h2>

                        <p className="text-sm leading-relaxed text-[#C9C4D0] mb-5">
                          {activeSpecialty.description}
                        </p>

                        {/* Interactive Clickable Deliverables Inside the Screen */}
                        <div className="flex flex-wrap items-center gap-2 mb-5">
                          {activeSpecialty.deliverables.map((item, idx) => {
                            const active = activeDeliverableIdx === idx;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  lastManualInteractRef.current = Date.now();
                                  setActiveDeliverableIdx(idx);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer"
                                style={{
                                  backgroundColor: active
                                    ? 'rgba(255, 236, 102, 0.16)'
                                    : 'rgba(255, 255, 255, 0.04)',
                                  color: active ? '#FFEC66' : '#FFFFFF',
                                }}
                              >
                                <MousePointerClick className="h-3 w-3 opacity-80" aria-hidden="true" />
                                <span>{item}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Screen Footer: Tools */}
                      <div
                        className="flex items-center justify-between gap-3 pt-3.5 text-xs font-mono-tech"
                        style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        <span className="text-[#9D96A8]">{activeSpecialty.tools}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3D MacBook Unibody Base & Trackpad Lip */}
                <div
                  aria-hidden="true"
                  className="relative mx-auto h-4 sm:h-5 w-[106%] -ml-[3%] rounded-b-[16px] flex items-center justify-center"
                  style={{
                    background:
                      'linear-gradient(180deg, #43404B 0%, #2C2932 55%, #19181D 100%)',
                    boxShadow: '0 24px 44px -12px rgba(0, 0, 0, 0.85)',
                  }}
                >
                  <span className="h-1.5 w-16 rounded-b-md bg-black/45" />
                </div>
              </div>
            </div>

            {/* External 3-Specialty Selector Below Laptop (Stroke-free Depth) */}
            <div
              role="tablist"
              aria-label="Especialidades"
              className="grid grid-cols-3 gap-1.5 rounded-full p-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {copy.specialties.map((spec) => {
                const isActive = spec.id === selectedId;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      lastManualInteractRef.current = Date.now();
                      setSelectedId(spec.id);
                    }}
                    className="rounded-full px-2.5 py-2 text-center text-xs font-semibold transition-all duration-150 cursor-pointer truncate"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                    }}
                    title={spec.label}
                  >
                    {spec.label}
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
