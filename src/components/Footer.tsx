import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import {
  CONTACT_INFO,
  type BrandLogosConfig,
  type Lang,
  type PortfolioCopy,
  type Theme,
} from '../data/portfolioData';
import type { AppRoute, InternalPagesLanguageCopy } from '../data/internalPagesData';
import { BrandMark } from './BrandLogo';

interface FooterProps {
  lang: Lang;
  brandLogos: BrandLogosConfig;
  theme: Theme;
  currentRoute: AppRoute;
  reducedMotion?: boolean;
  footerCopy: PortfolioCopy['footer'];
  routeNavCopy: InternalPagesLanguageCopy['nav'];
  legalLinks: InternalPagesLanguageCopy['footerLegal'];
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
  onScrollTop: () => void;
}

const FOOTER_META_COPY: Record<
  Lang,
  {
    bio: string;
    location: string;
    exploreHeading: string;
    casesHeading: string;
    directHeading: string;
    allProjects: string;
  }
> = {
  es: {
    bio: 'Diseño gráfico, branding, UI/UX y diseño web a medida. Trato directo 1 a 1 desde Oliva para negocios y equipos SaaS.',
    location: 'Oliva, Valencia · España',
    exploreHeading: 'Navegación',
    casesHeading: 'Casos y propuesta',
    directHeading: 'Contacto directo',
    allProjects: 'Proyectos destacados',
  },
  en: {
    bio: 'Graphic design, branding, UI/UX, and custom web design. Direct 1-on-1 collaboration from Oliva for businesses and SaaS teams.',
    location: 'Oliva, Valencia · Spain',
    exploreHeading: 'Navigation',
    casesHeading: 'Cases & proposal',
    directHeading: 'Direct contact',
    allProjects: 'Featured projects',
  },
  ca: {
    bio: 'Disseny gràfic, branding, UI/UX i disseny web a mida. Tracte directe 1 a 1 des d’Oliva per a negocis i equips SaaS.',
    location: 'Oliva, València · Espanya',
    exploreHeading: 'Navegació',
    casesHeading: 'Casos i proposta',
    directHeading: 'Contacte directe',
    allProjects: 'Projectes destacats',
  },
};

export function Footer({
  lang,
  brandLogos,
  theme,
  currentRoute,
  reducedMotion = false,
  footerCopy,
  routeNavCopy,
  legalLinks,
  onNavigateRoute,
  onScrollTop,
}: FooterProps) {
  const meta = FOOTER_META_COPY[lang];
  const isDarkTheme = theme === 'dark';
  const [pointerGlow, setPointerGlow] = useState({ x: 50, y: 40, active: false });

  const navItems: { label: string; route: AppRoute }[] = [
    { label: routeNavCopy.home, route: '/' },
    { label: routeNavCopy.webs, route: '/webs' },
    { label: routeNavCopy.trajectory, route: '/trayectoria' },
    { label: routeNavCopy.contact, route: '/contacto' },
  ];

  const caseItems: { label: string; route: AppRoute }[] = [
    { label: routeNavCopy.docpathCase, route: '/caso-docpath' },
    { label: routeNavCopy.zrsocCase, route: '/caso-zrsoc' },
  ];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setPointerGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <footer
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerGlow((prev) => ({ ...prev, active: false }))}
      className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-20 sm:pb-12 text-white"
      style={{
        background: isDarkTheme
          ? 'linear-gradient(180deg, rgba(11, 11, 15, 0.72) 0%, rgba(10, 10, 14, 0.96) 28%, #09090D 100%)'
          : 'linear-gradient(180deg, #121218 0%, #0B0B10 100%)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      {/* Travelling Hairline Glint on Top Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] overflow-hidden"
      >
        {!reducedMotion && (
          <div
            className="h-full w-full animate-footer-sweep"
            style={{
              background:
                'linear-gradient(90deg, transparent 32%, rgba(134, 82, 168, 0.72) 48%, rgba(255, 236, 102, 0.65) 52%, transparent 68%)',
            }}
          />
        )}
      </div>

      {/* Whisper-Quiet Studio Ambient Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft Fading Architectural Dot Grid */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 92%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 92%)',
          }}
        />

        {/* Gentle Drifting Violet Glow */}
        <div
          className={`absolute -bottom-24 -left-16 h-64 w-[420px] rounded-full blur-3xl ${
            reducedMotion ? '' : 'animate-footer-aura'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(134, 82, 168, 0.16) 0%, rgba(102, 55, 133, 0.05) 55%, transparent 75%)',
          }}
        />

        {/* Soft Secondary Warm Accent Edge */}
        <div
          className="absolute -top-20 right-[6%] h-52 w-80 rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 236, 102, 0.055) 0%, rgba(134, 82, 168, 0.07) 52%, transparent 76%)',
          }}
        />

        {/* Interactive Cursor Spotlight */}
        {!reducedMotion && (
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: pointerGlow.active ? 1 : 0,
              background: `radial-gradient(460px circle at ${pointerGlow.x}% ${pointerGlow.y}%, rgba(134, 82, 168, 0.11), rgba(255, 236, 102, 0.035) 42%, transparent 72%)`,
            }}
          />
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Main Editorial Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column + Attached Speech-Bubble PNG Logo */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex items-start gap-5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute('/');
                }}
                className="shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                aria-label="Erick Navarrete"
              >
                <BrandMark brandLogos={brandLogos} theme={theme} size="footer" />
              </a>

              <div className="space-y-2 max-w-[34ch]">
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'rgba(255, 255, 255, 0.76)' }}
                >
                  {meta.bio}
                </p>
                <p
                  className="font-mono-tech text-xs"
                  style={{ color: 'rgba(255, 255, 255, 0.48)' }}
                >
                  {meta.location}
                </p>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-2.5">
              <p
                className="font-mono-tech text-[11px] font-medium tracking-[0.1em]"
                style={{ color: 'rgba(255, 255, 255, 0.46)' }}
              >
                {meta.directHeading}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                <a
                  href={`mailto:${CONTACT_INFO.publicEmail}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-white transition-colors hover:text-[#FFEC66]"
                >
                  <Mail className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  <span>{CONTACT_INFO.publicEmail}</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-white/70 transition-colors hover:text-[#FFEC66]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-white/70 transition-colors hover:text-[#FFEC66]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-white/70 transition-colors hover:text-[#FFEC66]"
                >
                  <span>Behance</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Primary Site Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p
              className="font-mono-tech text-[11px] font-medium tracking-[0.1em]"
              style={{ color: 'rgba(255, 255, 255, 0.46)' }}
            >
              {meta.exploreHeading}
            </p>
            <nav aria-label={meta.exploreHeading} className="flex flex-col items-start gap-2.5">
              {navItems.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute(item.route);
                    }}
                    className="editorial-link text-sm font-medium whitespace-nowrap transition-colors hover:text-white"
                    style={{
                      color: isActive ? '#FFEC66' : 'rgba(255, 255, 255, 0.72)',
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/#proyectos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute('/', 'proyectos');
                }}
                className="editorial-link text-sm font-medium whitespace-nowrap transition-colors hover:text-white"
                style={{ color: 'rgba(255, 255, 255, 0.72)' }}
              >
                {meta.allProjects}
              </a>
            </nav>
          </div>

          {/* Column 3: Case Studies & Direct Proposal Action */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p
                className="font-mono-tech text-[11px] font-medium tracking-[0.1em]"
                style={{ color: 'rgba(255, 255, 255, 0.46)' }}
              >
                {meta.casesHeading}
              </p>
              <nav aria-label={meta.casesHeading} className="flex flex-col items-start gap-2.5">
                {caseItems.map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <a
                      key={item.route}
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateRoute(item.route);
                      }}
                      className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:text-white"
                      style={{
                        color: isActive ? '#FFEC66' : 'rgba(255, 255, 255, 0.72)',
                      }}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigateRoute('/contacto')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-5 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                style={{
                  backgroundColor: '#8652A8',
                  boxShadow: '0 14px 30px -10px rgba(0, 0, 0, 0.8)',
                }}
              >
                <span>{routeNavCopy.ctaProposal}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scroll-to-Top Bar */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <p className="font-mono-tech text-xs text-white/70">{footerCopy.line}</p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-[11px] text-white/50"
            >
              <Link
                to="/aviso-legal"
                className="transition-colors hover:text-[#FFEC66] underline underline-offset-2 whitespace-nowrap"
              >
                {legalLinks.legalNotice}
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                to="/politica-privacidad"
                className="transition-colors hover:text-[#FFEC66] underline underline-offset-2 whitespace-nowrap"
              >
                {legalLinks.privacyPolicy}
              </Link>
            </nav>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-white/[0.11] cursor-pointer"
          >
            <span>{footerCopy.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
