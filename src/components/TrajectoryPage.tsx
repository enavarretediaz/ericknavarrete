import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { CONTACT_INFO, type Lang, type Theme } from '../data/portfolioData';
import type { AppRoute, TrajectoryPageCopy } from '../data/internalPagesData';
import { InteractiveDepthCard } from './InteractiveDepthCard';
import { InternalHeroBackdrop } from './InternalHeroBackdrop';

const CV_PDF_PATH = '/assets/aistudio/Resume_Erick_2026_Visual_CV_40d2bb47.pdf';
const CV_DOWNLOAD_FILENAME = 'Resume_Erick_2026_Visual_CV.pdf';

gsap.registerPlugin(ScrollTrigger);

interface TrajectoryPageProps {
  lang: Lang;
  theme: Theme;
  data: TrajectoryPageCopy;
  reducedMotion: boolean;
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
}

const LOCATIONS = ['Oliva / Gandía', 'Valencia', 'Palma', 'Remoto'] as const;

const TRAJECTORY_HERO_META: Record<
  Lang,
  {
    contactCta: string;
  }
> = {
  es: {
    contactCta: 'Contactar',
  },
  en: {
    contactCta: 'Get in touch',
  },
  ca: {
    contactCta: 'Contactar',
  },
};

export function TrajectoryPage({
  lang,
  theme,
  data,
  reducedMotion,
  onNavigateRoute,
}: TrajectoryPageProps) {
  const isDarkTheme = theme === 'dark';
  const heroMeta = TRAJECTORY_HERO_META[lang];
  const [downloadedFeedback, setDownloadedFeedback] = useState(false);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const [activeLocationIdx, setActiveLocationIdx] = useState(0);
  const [activeStackFilter, setActiveStackFilter] = useState<number | 'all'>('all');
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const pageRef = useRef<HTMLElement | null>(null);
  const timelineWrapperRef = useRef<HTMLDivElement | null>(null);
  const railProgressRef = useRef<HTMLDivElement | null>(null);
  const roleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.traj-hero-stagger',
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
        '.traj-value-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.traj-value-strip',
            start: 'top 82%',
            once: true,
          },
        }
      );

      if (timelineWrapperRef.current && railProgressRef.current) {
        gsap.fromTo(
          railProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineWrapperRef.current,
              start: 'top 70%',
              end: 'bottom 75%',
              scrub: 0.35,
            },
          }
        );
      }

      roleRefs.current.forEach((roleEl, idx) => {
        if (!roleEl) return;
        gsap.fromTo(
          roleEl,
          { opacity: 0.32, x: -14, y: 18 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.62,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: roleEl,
              start: 'top 78%',
              end: 'bottom 45%',
              onEnter: () => setActiveRoleIndex(idx),
              onEnterBack: () => setActiveRoleIndex(idx),
            },
          }
        );
      });

      gsap.fromTo(
        '.traj-stack-col',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.traj-stack-section',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.traj-edu-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.traj-edu-strip',
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.traj-cta-band',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.traj-cta-band',
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleDownloadCv = () => {
    setDownloadedFeedback(true);
    window.setTimeout(() => setDownloadedFeedback(false), 2600);
  };

  const scrollToRole = (idx: number) => {
    setActiveRoleIndex(idx);
    const el = roleRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  const visibleStackGroups =
    activeStackFilter === 'all'
      ? data.stackGroups
      : [data.stackGroups[activeStackFilter]].filter(Boolean);

  return (
    <article ref={pageRef} className="pb-24 sm:pb-28">
      {/* HERO UNIFICADO DE TRAYECTORIA */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[78svh] flex flex-col justify-center">
        <InternalHeroBackdrop theme={theme} reducedMotion={reducedMotion} />

        <div className="relative z-10 mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-10">
          {/* Top Action Strip */}
          <div className="traj-hero-stagger mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4">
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
          </div>

          {/* Hero 12-Col Asymmetric Split */}
          <header
            data-scroll-focus="exit-only"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6">
              <p
                className="traj-hero-stagger font-mono-tech text-xs font-medium tracking-[0.14em] mb-5"
                style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}
              >
                {data.eyebrow}
              </p>

              <h1
                className="traj-hero-stagger display-headline text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-extrabold mb-6 max-w-[16ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.h1}
              </h1>

              <p
                className="traj-hero-stagger text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.subtitle}
              </p>

              <div className="traj-hero-stagger flex flex-wrap items-center gap-3">
                <a
                  href={CV_PDF_PATH}
                  download={CV_DOWNLOAD_FILENAME}
                  onClick={handleDownloadCv}
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  {downloadedFeedback ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{data.ctaDownloadCv}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigateRoute('/contacto')}
                  className={`group depth-subsurface inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
                    isDarkTheme ? 'border-white/10' : 'border-black/10'
                  }`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{heroMeta.contactCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Right Elevated Frame: Availability & Interactive Location Selector */}
            <div className="traj-hero-stagger lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-[36px] blur-3xl"
                style={{
                  opacity: isDarkTheme ? 0.34 : 0.18,
                  background:
                    'radial-gradient(circle at 60% 40%, #8652A8 0%, #663785 45%, transparent 72%)',
                }}
              />

              <div
                className={`depth-card-lg relative z-10 rounded-2xl border p-6 sm:p-8 ${
                  isDarkTheme ? 'border-white/10' : 'border-black/10'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4"
                      style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}
                      aria-hidden="true"
                    />
                    <h2
                      className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase"
                      style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}
                    >
                      {data.availabilityTitle}
                    </h2>
                  </div>

                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: isDarkTheme ? '#FFEC66' : '#663785' }}
                    aria-hidden="true"
                  />
                </div>

                {/* Interactive Location Selector */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {LOCATIONS.map((loc, idx) => {
                    const selected = activeLocationIdx === idx;
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setActiveLocationIdx(idx)}
                        className="rounded-full px-3 py-1 font-mono-tech text-[11px] transition-all duration-200 cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? 'var(--accent)'
                            : isDarkTheme
                              ? 'rgba(255,255,255,0.05)'
                              : 'rgba(102,55,133,0.07)',
                          color: selected ? '#FFEC66' : 'var(--text-secondary)',
                        }}
                      >
                        {loc}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  {data.availabilityItems.map((item) => (
                    <div
                      key={item.label}
                      className="pb-3.5 last:pb-0 last:border-b-0"
                      style={{ borderBottom: '1px solid var(--border-hairline)' }}
                    >
                      <p
                        className="font-mono-tech text-[11px] mb-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
        {/* 01 · Valor Inmediato — Open Typographic Strip (Zero Cards) */}
        <section
          data-scroll-focus="exit-only"
          className="traj-value-strip py-14 sm:py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <p
            className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
            style={{ color: 'var(--accent-secondary)' }}
          >
            01 · VALOR INMEDIATO
          </p>
          <h2
            className="section-heading text-2xl sm:text-4xl font-bold mb-10"
            style={{ color: 'var(--text-primary)' }}
          >
            {data.valueTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.valueItems.map((item) => (
              <div
                key={item.index}
                className="traj-value-item pt-5 transition-transform duration-200 hover:-translate-y-0.5"
                style={{ borderTop: '1px solid var(--border-strong)' }}
              >
                <span
                  className="inline-block font-mono-tech text-sm font-bold mb-3"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  {item.index}
                </span>
                <h3
                  className="text-lg font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 02 · Experiencia Profesional Completa — Open Timeline Rows + Scrubbed Rail (Zero Cards) */}
        <section
          data-scroll-focus="exit-only"
          className="py-14 sm:py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
                style={{ color: 'var(--accent-secondary)' }}
              >
                02 · HISTORIAL LABORAL
              </p>
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.experienceTitle}
              </h2>
            </div>

            {/* Interactive Stage Selector Across the 6 Roles */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-full p-1 depth-subsurface">
              {data.experienceItems.map((exp, idx) => {
                const isActive = activeRoleIndex === idx;
                return (
                  <button
                    key={exp.index}
                    type="button"
                    onClick={() => scrollToRole(idx)}
                    className="rounded-full px-3 py-1 font-mono-tech text-[11px] transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? '#FFEC66' : 'var(--text-secondary)',
                    }}
                  >
                    {exp.index}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={timelineWrapperRef} className="relative pl-7 sm:pl-12">
            {/* Base Timeline Track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 sm:left-3.5 w-[2px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />

            {/* Scrubbed Active Gradient Timeline Rail */}
            <div
              ref={railProgressRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 sm:left-3.5 w-[2px] origin-top"
              style={{
                background:
                  'linear-gradient(180deg, var(--accent) 0%, var(--accent-secondary) 100%)',
              }}
            />

            <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {data.experienceItems.map((exp, idx) => {
                const isActive = activeRoleIndex === idx;
                return (
                  <div
                    key={exp.index}
                    ref={(el) => {
                      roleRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveRoleIndex(idx)}
                    className="relative py-9 sm:py-11 first:pt-2"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {/* Animated Rail Marker */}
                    <button
                      type="button"
                      onClick={() => scrollToRole(idx)}
                      aria-label={`${exp.index} ${exp.company}`}
                      className="absolute -left-[25px] sm:-left-[39px] top-10 first:top-3 h-4 w-4 rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-secondary)' : 'var(--bg)',
                        boxShadow: isActive
                          ? '0 0 0 4px var(--bg), 0 0 18px var(--accent)'
                          : '0 0 0 2px var(--border-strong)',
                        transform: isActive && !reducedMotion ? 'scale(1.25)' : 'scale(1)',
                      }}
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-4">
                        <span
                          className="font-mono-tech text-xs font-semibold block mb-1 transition-colors duration-200"
                          style={{
                            color: isActive ? 'var(--accent-secondary)' : 'var(--text-muted)',
                          }}
                        >
                          {exp.period}
                        </span>
                        <span
                          className="font-mono-tech text-[11px] block mb-2.5"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {exp.location}
                        </span>
                        <h3
                          className="text-xl sm:text-2xl font-bold tracking-tight"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {exp.company}
                        </h3>
                        <p
                          className="text-sm font-medium mt-1"
                          style={{ color: 'var(--accent)' }}
                        >
                          {exp.role}
                        </p>
                      </div>

                      <div className="lg:col-span-8 flex flex-col justify-between gap-4">
                        <p
                          className="text-sm sm:text-base leading-relaxed max-w-[68ch]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {exp.summary}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <div
                            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {exp.highlights.map((hl, hlIdx) => (
                              <span key={hl} className="inline-flex items-center gap-3">
                                <span style={{ color: isActive ? 'var(--text-primary)' : undefined }}>
                                  {hl}
                                </span>
                                {hlIdx < exp.highlights.length - 1 && (
                                  <span
                                    style={{ color: 'var(--accent-secondary)' }}
                                    aria-hidden="true"
                                  >
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>

                          {exp.caseLink && (
                            <button
                              type="button"
                              onClick={() => onNavigateRoute(exp.caseLink!.route)}
                              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                              style={{
                                backgroundColor: 'var(--accent)',
                                color: 'var(--accent-contrast)',
                              }}
                            >
                              <span>{exp.caseLink.label}</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 · Stack Técnico, Metodologías y Formación — Interactive Filter Matrix (Zero Cards) */}
        <section
          data-scroll-focus="exit-only"
          className="traj-stack-section py-14 sm:py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
                style={{ color: 'var(--accent-secondary)' }}
              >
                03 · HERRAMIENTAS & FORMACIÓN
              </p>
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.stackTitle}
              </h2>
            </div>

            {/* Interactive Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-full p-1 depth-subsurface">
              <button
                type="button"
                onClick={() => setActiveStackFilter('all')}
                className="rounded-full px-3.5 py-1 font-mono-tech text-[11px] transition-colors cursor-pointer"
                style={{
                  backgroundColor: activeStackFilter === 'all' ? 'var(--accent)' : 'transparent',
                  color: activeStackFilter === 'all' ? '#FFEC66' : 'var(--text-secondary)',
                }}
              >
                Todo
              </button>
              {data.stackGroups.map((grp, idx) => (
                <button
                  key={grp.category}
                  type="button"
                  onClick={() => setActiveStackFilter(idx)}
                  className="rounded-full px-3.5 py-1 font-mono-tech text-[11px] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: activeStackFilter === idx ? 'var(--accent)' : 'transparent',
                    color: activeStackFilter === idx ? '#FFEC66' : 'var(--text-secondary)',
                  }}
                >
                  {grp.category}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-8 mb-14 ${
              visibleStackGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
            }`}
          >
            {visibleStackGroups.map((group) => (
              <div
                key={group.category}
                className="traj-stack-col pt-5"
                style={{ borderTop: '1px solid var(--border-strong)' }}
              >
                <h3
                  className="font-mono-tech text-xs font-semibold tracking-[0.12em] mb-4"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => {
                    const isFocused = selectedTool === item;
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => setSelectedTool(isFocused ? null : item)}
                          className="flex items-start gap-2.5 text-left text-sm leading-snug transition-transform duration-150 hover:translate-x-1 cursor-pointer"
                          style={{
                            color: isFocused ? 'var(--accent-secondary)' : 'var(--text-primary)',
                          }}
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 transition-transform duration-200"
                            style={{
                              backgroundColor: isFocused
                                ? 'var(--accent-secondary)'
                                : 'var(--accent)',
                              transform: isFocused && !reducedMotion ? 'scale(1.4)' : 'scale(1)',
                            }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <h3
            className="font-mono-tech text-xs font-semibold tracking-[0.14em] mb-6"
            style={{ color: 'var(--text-muted)' }}
          >
            {data.educationTitle.toUpperCase()}
          </h3>

          <div className="traj-edu-strip grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.educationItems.map((edu) => (
              <div
                key={edu.title}
                className="traj-edu-item pt-4"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                <p
                  className="font-mono-tech text-[11px] mb-2"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  {edu.institution}
                </p>
                <h4
                  className="text-base font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {edu.title}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Final — Interactive Depth Card with Hover Glow & Micro-Animations */}
        <section data-scroll-focus="exit-only" className="pt-8">
          <InteractiveDepthCard
            reducedMotion={reducedMotion}
            className="traj-cta-band p-8 sm:p-12 lg:p-14"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full opacity-25 blur-3xl transition-transform duration-500 group-hover:scale-110 ${
                reducedMotion ? '' : 'animate-float-gentle'
              }`}
              style={{ backgroundColor: 'var(--accent)' }}
            />

            <div className="relative z-10 max-w-[78ch]">
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.ctaTitle}
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed mb-8 max-w-[60ch]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.ctaSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CV_PDF_PATH}
                  download={CV_DOWNLOAD_FILENAME}
                  onClick={handleDownloadCv}
                  className="group/btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  {downloadedFeedback ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Download
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-y-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>{data.ctaDownloadCv}</span>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="depth-subsurface inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {data.ctaEmail} ({CONTACT_INFO.email})
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn depth-subsurface inline-flex items-center gap-1.5 rounded-xl px-5 py-3.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{data.ctaLinkedin}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigateRoute('/contacto')}
                  className="group/btn inline-flex items-center gap-1.5 px-3 py-2 font-mono-tech text-xs transition-colors hover:text-[var(--accent-secondary)] cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>{data.ctaFormLink}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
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
